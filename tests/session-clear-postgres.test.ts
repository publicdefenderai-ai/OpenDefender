import { SessionClear, RegistrationCleared } from '../server/utils/session-clear';
import { CALIFORNIA_CANONICAL_RECORDS } from '../shared/california-authority';
import { fork, type ChildProcess } from 'node:child_process';
import { request } from 'node:http';
import { once } from 'node:events';
import { readFileSync } from 'node:fs';
import { createHmac, randomBytes } from 'node:crypto';
import { Pool } from 'pg';
import { describe, expect, it } from 'vitest';

// Explicit opt-in. Never use the application's DATABASE_URL. Create an empty,
// random test database on a local cluster and remove only that database.
const localSocket = process.env.OD_TEST_PG_SOCKET;
describe.skipIf(!localSocket)('cross-process session removal', () => {
  it('requires confirmation from the owner for individual and browser-wide removal', async () => {
    if (!localSocket?.startsWith('/')) throw Error('Requires a local PostgreSQL socket directory');
    const database = 'od_clear_' + randomBytes(8).toString('hex');
    const url = (name: string) => 'postgresql://odprivacy@localhost/' + name +
      '?host=' + encodeURIComponent(localSocket) + '&port=' + Number(process.env.OD_TEST_PG_PORT ?? 5432);
    const admin = new Pool({ connectionString: url('postgres') });
    const pool = new Pool({ connectionString: url(database) });
    const workers: ChildProcess[] = [];
    async function worker() {
      const child = fork('tests/helpers/session-clear-worker.ts', [], {
        execArgv: ['--import', 'tsx'],
        env: { PATH: process.env.PATH, NODE_ENV: 'test', RELEASE_CHECK: 'true', RELEASE_CHECK_AUTHORITY_SELECTABLE_CHARGE_IDS: JSON.stringify(CALIFORNIA_CANONICAL_RECORDS.filter(r => r.selectable).map(r => r.canonicalId)), DATABASE_URL: url(database) },
      });
      workers.push(child);
      const [{ port }] = await once(child, 'message');
      return 'http://127.0.0.1:' + port;
    }
    async function inspect(message: object, workerIndex = 0) {
      workers[workerIndex].send(message);
      return (await once(workers[workerIndex], 'message'))[0];
    }
    try {
      await admin.query('CREATE DATABASE ' + database);
      await pool.query(readFileSync('migrations/0006_session_clear.sql','utf8'));
      const [a,b] = await Promise.all([worker(), worker()]);
      const call = (host: string, path: string, cookie = '', method = 'GET', body = {}) =>
        fetch(host + '/api/' + path, { method, headers: { Cookie: cookie, 'Content-Type': 'application/json' },
          body: method === 'GET' ? undefined : JSON.stringify(body) });
      const create = async (host: string, cookie = '') => {
        const response = await call(host, 'legal-guidance/rules', cookie, 'POST',
          { jurisdiction: 'CA', charges: [], caseStage: 'arraignment' });
        expect(response.status).toBe(200);
        return { id: (await response.json()).sessionId, cookie: response.headers.get('set-cookie')?.split(';')[0] };
      };
      const supported = await call(a, 'document-summary/supported-types');
      const unused = supported.headers.get('set-cookie')!.split(';')[0];
      const empty = await call(b,'session/clear',unused,'POST');
      expect(empty.status).toBe(404);
      expect(await empty.json()).toEqual({ success:false, code:'NO_ACTIVE_RECORDS' });
      // Headers arrive on A before B clears an empty browser. Completing
      // the body afterwards cannot turn it into a post-clear request.
      const startedOnA = once(workers[0], 'message');
      const slow = request(a + '/api/legal-guidance/rules', { method: 'POST', headers: {
        Cookie: unused, 'Content-Type': 'application/json', 'X-Test-Slow-Body': '1',
      } });
      const finished = once(slow, 'response');
      slow.flushHeaders();
      expect((await startedOnA)[0]).toBe('headers received');
      expect((await call(b, 'session/clear', unused, 'POST')).status).toBe(404);
      slow.end(JSON.stringify({ jurisdiction: 'CA', charges: [], caseStage: 'arraignment' }));
      const [lateResponse] = await finished;
      let responseBody = '';
      for await (const chunk of lateResponse) responseBody += chunk;
      expect(lateResponse.statusCode).toBe(409);
      expect(JSON.parse(responseBody)).toEqual({ success:false, code:'SESSION_EXPIRED' });
      const noCookie = await call(a,'session/clear','','POST');
      expect(noCookie.status).toBe(404);
      expect((await noCookie.json()).code).toBe('NO_ACTIVE_RECORDS');
      const notice = await supported.json();
      expect(notice.privacyNotice.anthropicRetention).toMatch(/generally.*30 days.*exceptions.*safety.*legal/);
      const first = await create(a);
      const cookie = first.cookie!;
      expect(cookie).toMatch(/^od.sid=/);
      const second = await create(b, cookie);
      expect(second.cookie).toBeUndefined();
      const foreign = await create(b);
      const path = 'legal-guidance/' + first.id;
      const other = await create(a);
      expect((await call(a,'session/clear',other.cookie,'POST',{ sessionId: first.id })).status).toBe(200);
      expect(await inspect({ read: other.id })).toBe(false);
      expect(await inspect({ read: first.id })).toBe(true);
      expect((await call(a,'session/' + first.id,cookie.slice(0,-2)+'!!','DELETE')).status).toBe(404);
      expect((await call(b,'case-feedback',cookie,'POST',{ sessionId:first.id, caseId:'example',
        caseName:'Sample', jurisdiction:'CA', isHelpful:true })).status).toBe(200);
      const feedbackPath = 'case-feedback/session/' + first.id;
      expect((await call(b,feedbackPath,cookie)).status).toBe(200);
      expect((await call(b,feedbackPath,foreign.cookie)).status).toBe(404);
      expect((await call(b,'privacy-consent',cookie,'POST',{ sessionId:first.id,
        consentType:'ai', consentVersion:'1', granted:true })).status).toBe(200);
      expect((await call(b,'guidance/flag',cookie,'POST',{ sessionIdHash:first.id, flagReason:'unclear' })).status).toBe(200);
      expect(await inspect({ related: first.id },1)).toEqual([1,1,1]);
      expect((await call(a,path,cookie)).status).toBe(200);
      for(const id of [first.id, 'missing']){
        const denied=await call(b,'session/'+id,foreign.cookie,'DELETE');
        expect(denied.status).toBe(404);
        expect(await denied.json()).toEqual({success:false,code:'NO_ACTIVE_RECORDS'});
      }
      expect((await call(a,path,cookie)).status).toBe(200);
      expect((await call(b,'session/' + first.id,cookie,'DELETE')).status).toBe(200);
      expect((await call(b,feedbackPath,cookie)).status).toBe(404);
      expect(await inspect({ read: first.id })).toBe(false);
      expect(await inspect({ related: first.id },1)).toEqual([0,0,0]);
      // Retry on the original worker, as can happen after a lost response.
      expect((await call(a,'session/' + first.id,cookie,'DELETE')).status).toBe(200);
      expect((await call(b,'guidance/flag',cookie,'POST',{ sessionIdHash:first.id, flagReason:'unclear' })).status).toBe(404);
      expect((await call(a,path,cookie)).status).toBe(404);
      expect((await call(b,'legal-guidance/' + second.id,cookie)).status).toBe(200);
      // Once acknowledged records have been collected there is no proof of a
      // prior case. Use the same no-active-records result as any unknown ID.
      await pool.query('DELETE FROM public.session_clear_tickets WHERE acknowledged');
      expect((await call(a,'session/' + first.id,cookie,'DELETE')).status).toBe(404);
      const third = await create(a,cookie);
      expect((await call(b,'session/clear',cookie,'POST',{sessionId:first.id})).status).toBe(200);
      expect(await inspect({ read: third.id })).toBe(false);
      expect((await call(b,'legal-guidance/' + second.id,cookie)).status).toBe(404);
      expect((await call(b,'legal-guidance/' + foreign.id,foreign.cookie)).status).toBe(200);
      const last = await create(a,cookie);
      await inspect({ pause:true });
      const timeout = await call(b,'session/clear',cookie,'POST');
      expect(timeout.status).toBe(503);
      expect((await timeout.json()).success).toBe(false);
      expect(await inspect({ read: last.id })).toBe(true);
      expect((await call(a,'legal-guidance/' + last.id,cookie)).status).toBe(404);
      await inspect({ drain:true });
      expect(await inspect({ read: last.id })).toBe(false);
      expect((await call(b,'session/clear',cookie,'POST')).status).toBe(200);
      const records = JSON.stringify((await pool.query('SELECT * FROM public.session_clear_tickets')).rows);
      for (const privateValue of [cookie,last.id,foreign.id,'arraignment']) expect(records).not.toContain(privateValue);
      // Kill a real owner process. Advance only its lease, leaving six-hour
      // tickets intact, then retry through a new server with the same cookie.
      const stopped = await create(a);
      const exit = once(workers[0], 'exit');
      workers[0].kill('SIGKILL');
      await exit;
      const successor = await worker();
      const workerTag = new SessionClear(pool, 'synthetic-worker-test-secret');
      const stoppedTag = workerTag['tag']('case', stopped.id);
      await workerTag.close();
      const advanced = await pool.query(
        'UPDATE public.session_clear_workers SET lease_until=clock_timestamp() WHERE worker IN (SELECT worker FROM public.session_clear_tickets WHERE case_tag=$1)', [stoppedTag]);
      expect(advanced.rowCount).toBe(1);
      expect((await call(successor,'session/clear',stopped.cookie,'POST')).status).toBe(200);

      // A case created near the end of the signed lifetime must not get a new six hours.
      const deadline = Date.now() + 600_000;
      const owner = 'od1-' + deadline + '-' + randomBytes(24).toString('hex');
      const signature = createHmac('sha256','synthetic-worker-test-secret')
        .update(owner).digest('base64').replace(/=+$/, '');
      const lateCookie = 'od.sid=' + encodeURIComponent('s:' + owner + '.' + signature);
      const late = await create(successor, lateCookie);
      const data = await (await call(successor,'legal-guidance/' + late.id,lateCookie)).json();
      expect(Date.parse(data.case.expiresAt)).toBe(deadline);
      const record = (await pool.query('SELECT expires_at, worker FROM public.session_clear_tickets WHERE case_tag=$1',
        [workerTag['tag']('case',late.id)])).rows[0];
      expect(record.expires_at.getTime()).toBe(deadline);
      const shutdown = once(workers[2], 'exit');
      workers[2].kill('SIGTERM');
      expect(await shutdown).toEqual([0, null]);
      expect((await pool.query('SELECT 1 FROM public.session_clear_workers WHERE worker=$1',[record.worker])).rowCount).toBe(0);

      // Block the first purge, then register a case after the snapshot.
      const local = new SessionClear(pool, 'synthetic-test-secret');
      clearInterval(local['timer']);
      // A registration which was already pending at clear must not survive.
      const pendingCase=await local.register('newOwner','unsaved',async()=>{},false,performance.now(),true);
      expect(await local.ownsLiveCase('newOwner','unsaved')).toBe(false);
      expect(await local.register('newOwner','unsaved',async()=>{},true)).toBeNull();
      expect(await local.confirmSaved(pendingCase!,'newOwner','wrong')).toBe(false);
      expect(await local.confirmSaved(pendingCase!,'newOwner','unsaved')).toBe(true);
      expect(await local.ownsLiveCase('newOwner','unsaved')).toBe(true);
      await local.clear('newOwner');
      const waiting = local.register('racing','waiting',async () => {});
      const clearing = local.clear('racing');
      await expect(waiting).rejects.toBeInstanceOf(RegistrationCleared);
      expect(await clearing).toBe('empty');
      const lock = await pool.connect();
      try {
        await lock.query('BEGIN');
        await lock.query('SELECT pg_advisory_xact_lock(hashtextextended($1,0))', [local['tag']('browser','locked')]);
        await expect(local.register('locked','late',async () => {})).rejects.toThrow('Clear in progress');
        await expect(local.clear('locked')).rejects.toMatchObject({ code: '55P03' });
      } finally {
        await lock.query('ROLLBACK');
        lock.release();
      }
      let signal!: () => void;
      let release!: () => void;
      const entered = new Promise<void>(resolve => { signal = resolve; });
      const wait = new Promise<void>(resolve => { release = resolve; });
      await local.register('owner','old',async () => { signal(); await wait; });
      const pending = local.clear('owner');
      await entered;
      const newer = await local.register('owner','new',async () => {});
      release();
      expect(await pending).toBe(true);
      expect(await local.active(newer!)).toBe(true);
      let fail = true;
      await local.register('owner','retry',async () => { if (fail) throw Error('cleanup failed'); });
      await expect(local.clear('owner','retry')).rejects.toThrow('cleanup failed');
      fail = false;
      expect(await local.clear('owner','retry')).toBe(true);

      let failing = true;
      const bad = await local.register('fail','expired',async () => { if (failing) throw Error('expired'); });
      local['local'].get(bad!)!.expires = Date.now() - 1;
      const alsoBad = await local.register('fail','revoked',async () => { if (failing) throw Error('revoked'); });
      let purged = false;
      const good = await local.register('other','good',async () => { purged = true; });
      await pool.query('UPDATE public.session_clear_tickets SET revoked=true WHERE ticket=ANY($1::uuid[])',[[alsoBad,good]]);
      await local.drain();
      expect(purged).toBe(true);
      expect((await pool.query('SELECT count(*) FROM public.session_clear_tickets WHERE ticket=ANY($1::uuid[]) AND acknowledged',[[bad,alsoBad]])).rows[0].count).toBe('0');
      failing = false;
      await local.drain();
      expect(await local.clear('fail')).toBe(true);

      const replacement = new SessionClear(pool, 'synthetic-test-secret');
      try {
        const started = performance.now();
        expect(await replacement.clear('remoteRace')).toBe('empty');
        await expect(local.register('remoteRace','late',async () => {},false,started)).rejects.toBeInstanceOf(RegistrationCleared);
        const next = await local.register('remoteRace','new',async () => {});
        expect(await local.active(next!)).toBe(true);
        const workerId = local['worker'];
        await local.close();
        expect((await pool.query('SELECT 1 FROM public.session_clear_workers WHERE worker=$1',[workerId])).rowCount).toBe(0);
        expect(await replacement.clear('owner')).toBe(true);
        expect(await replacement.clear('owner','missing')).toBe('empty');
        // Simulate a crash by expiring a paused worker's lease on the database clock.
        const old = new SessionClear(pool, 'synthetic-test-secret');
        clearInterval(old['timer']);
        let removed = false;
        const before = await old.register('crash','before',async () => { removed = true; });
        await pool.query("UPDATE public.session_clear_workers SET lease_until=clock_timestamp()-interval '1 second' WHERE worker=$1",[old['worker']]);
        expect(await old.active(before!)).toBe(false);
        expect(await replacement.register('crash','before',async () => {},true)).toBeNull();
        expect(await replacement.clear('crash')).toBe(true);
        old['nextBeat'] = 0;
        await expect(old.drain()).rejects.toThrow('Worker lease unavailable');
        expect(removed).toBe(true);
        expect(await old.active(before!)).toBe(false);
        const after = await old.register('crash','after',async () => {});
        expect(await old.active(after!)).toBe(true);
        await old.close();
      } finally {
        await replacement.close();
      }
    } finally {
      for (const child of workers) if (child.exitCode === null && !child.signalCode) child.kill();
      await pool.end();
      await admin.query('DROP DATABASE IF EXISTS ' + database + ' WITH (FORCE)');
      await admin.end();
    }
  }, 60000);
});
