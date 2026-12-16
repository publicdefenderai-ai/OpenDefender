import { SessionClear } from '../server/utils/session-clear';
import { CALIFORNIA_CANONICAL_RECORDS } from '../shared/california-authority';
import { fork, type ChildProcess } from 'node:child_process';
import { once } from 'node:events';
import { readFileSync } from 'node:fs';
import { randomBytes } from 'node:crypto';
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
      const notice = await supported.json();
      expect(notice.privacyNotice.anthropicRetention).toMatch(/generally.*30 days.*exceptions.*safety.*legal/);
      const first = await create(a);
      const cookie = first.cookie!;
      expect(cookie).toMatch(/^od.sid=/);
      const second = await create(b, cookie);
      expect(second.cookie).toBeUndefined();
      const foreign = await create(b);
      const path = 'legal-guidance/' + first.id;
      expect((await call(b,'session/clear',foreign.cookie,'POST',{ sessionId: first.id })).status).toBe(503);
      expect((await call(a,'session/' + first.id,cookie.slice(0,-2)+'!!','DELETE')).status).toBe(403);
      expect((await call(b,'case-feedback',cookie,'POST',{ sessionId:first.id, caseId:'example',
        caseName:'Sample', jurisdiction:'CA', isHelpful:true })).status).toBe(200);
      expect((await call(b,'privacy-consent',cookie,'POST',{ sessionId:first.id,
        consentType:'ai', consentVersion:'1', granted:true })).status).toBe(200);
      expect((await call(b,'guidance/flag',cookie,'POST',{ sessionIdHash:first.id, flagReason:'unclear' })).status).toBe(200);
      expect(await inspect({ related: first.id },1)).toEqual([1,1,1]);
      expect((await call(a,path,cookie)).status).toBe(200);
      expect((await call(b,'session/' + first.id,foreign.cookie,'DELETE')).ok).toBe(false);
      expect((await call(a,path,cookie)).status).toBe(200);
      expect((await call(b,'session/' + first.id,cookie,'DELETE')).status).toBe(200);
      expect(await inspect({ read: first.id })).toBe(false);
      expect(await inspect({ related: first.id },1)).toEqual([0,0,0]);
      // Retry on the original worker, as can happen after a lost response.
      expect((await call(a,'session/' + first.id,cookie,'DELETE')).status).toBe(200);
      expect((await call(b,'guidance/flag',cookie,'POST',{ sessionIdHash:first.id, flagReason:'unclear' })).status).toBe(503);
      expect((await call(a,path,cookie)).status).toBe(404);
      expect((await call(b,'legal-guidance/' + second.id,cookie)).status).toBe(200);
      const third = await create(a,cookie);
      expect((await call(b,'session/clear',cookie,'POST')).status).toBe(200);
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
      // Block the first purge, then register a case after the snapshot.
      const local = new SessionClear(pool, 'synthetic-test-secret');
      local.close();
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
    } finally {
      for (const child of workers) child.kill();
      await pool.end();
      await admin.query('DROP DATABASE IF EXISTS ' + database + ' WITH (FORCE)');
      await admin.end();
    }
  }, 60000);
});
