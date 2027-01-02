import { fork, spawnSync, type ChildProcess } from 'node:child_process';
import { once } from 'node:events';
import { mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { connect, createServer, type Socket } from 'node:net';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { setTimeout as sleep } from 'node:timers/promises';
import { Pool } from 'pg';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { CALIFORNIA_CANONICAL_RECORDS } from '../shared/california-authority';

// Self-contained: a throwaway cluster on a private socket. Never DATABASE_URL.
const available = ['initdb', 'pg_ctl'].every(tool => spawnSync(tool, ['--version']).status === 0);

describe.skipIf(!available)('database disconnects do not end the server', () => {
  const root = mkdtempSync(join(tmpdir(), 'od-db-'));
  const data = join(root, 'data');
  const port = 40000 + (process.pid % 10000);
  const secretPassword = 'synthetic-db-password-never-logged';
  const sockets = new Set<Socket>();
  let offline = false;
  let stalled = false;
  let interruptClear = false;
  // The application reaches PostgreSQL only through this proxy.
  const proxy = createServer(client => {
    if (offline) return void client.destroy();
    const upstream = connect(join(root, '.s.PGSQL.' + port));
    for (const socket of [client, upstream]) {
      sockets.add(socket);
      socket.on('error', () => {});
      socket.on('close', () => { sockets.delete(socket); client.destroy(); upstream.destroy(); });
    }
    // Let PostgreSQL acquire the browser lock, then withhold the response.
    // The upstream connection stays open even after the web client times out.
    client.on('data', chunk => {
      if (interruptClear && chunk.includes('SELECT pg_advisory_xact_lock(')) {
        interruptClear = false;
        upstream.pause();
        client.pause();
      }
    });
    client.pipe(upstream).pipe(client);
    if (stalled) { client.pause(); upstream.pause(); }
  });
  let admin: Pool;
  let worker: ChildProcess;
  let host = '';
  let output = '';

  const run = (tool: string, args: string[]) => {
    const result = spawnSync(tool, args, { stdio: 'ignore' });
    if (result.status !== 0) throw Error(tool + ' failed');
  };
  const goOffline = () => { offline = true; for (const socket of sockets) socket.destroy(); };
  const dropConnections = async () => {
    const result = await admin.query(`SELECT pg_terminate_backend(pid) FROM pg_stat_activity
      WHERE datname='postgres' AND application_name='od-app'`);
    await sleep(250);
    return result.rowCount ?? 0;
  };
  const call = async (path: string, cookie = '', method = 'GET', body: object = {}) => {
    const response = await fetch(host + '/api/' + path, { method, signal: AbortSignal.timeout(15000),
      headers: { Cookie: cookie, 'Content-Type': 'application/json' },
      body: method === 'GET' ? undefined : JSON.stringify(body) });
    return { status: response.status, body: await response.json(),
      cookie: response.headers.get('set-cookie')?.split(';')[0] };
  };
  const create = (cookie = '') => call('legal-guidance/rules', cookie, 'POST',
    { jurisdiction: 'CA', charges: [], caseStage: 'arraignment' });
  const alive = () => worker.exitCode === null && worker.signalCode === null;

  beforeAll(async () => {
    run('initdb', ['-D', data, '-A', 'trust', '-U', 'odprivacy', '--no-locale', '--encoding=UTF8']);
    run('pg_ctl', ['-D', data, '-o', `-k ${root} -p ${port} -c listen_addresses=''`,
      '-l', join(root, 'postgres.log'), '-w', 'start']);
    admin = new Pool({ host: root, port, user: 'odprivacy', database: 'postgres' });
    await admin.query(readFileSync('migrations/0006_session_clear.sql', 'utf8'));
    await new Promise<void>(resolve => proxy.listen(0, '127.0.0.1', resolve));
    const proxyPort = (proxy.address() as { port: number }).port;
    worker = fork('tests/helpers/session-clear-worker.ts', [], {
      execArgv: ['--import', 'tsx'], stdio: ['ignore', 'pipe', 'pipe', 'ipc'],
      env: { PATH: process.env.PATH, NODE_ENV: 'test', RELEASE_CHECK: 'true',
        RELEASE_CHECK_AUTHORITY_SELECTABLE_CHARGE_IDS: JSON.stringify(
          CALIFORNIA_CANONICAL_RECORDS.filter(r => r.selectable).map(r => r.canonicalId)),
        DATABASE_URL: `postgresql://odprivacy:${secretPassword}@127.0.0.1:${proxyPort}/postgres?application_name=od-app` },
    });
    worker.stdout!.on('data', chunk => { output += chunk; });
    worker.stderr!.on('data', chunk => { output += chunk; });
    const [address] = await Promise.race([once(worker, 'message'),
      once(worker, 'exit').then(() => { throw Error('worker exited during start:\n' + output.slice(-2000)); })]);
    host = 'http://127.0.0.1:' + address.port;
  }, 120000);

  afterAll(async () => {
    worker?.kill('SIGKILL');
    goOffline();
    proxy.close();
    await admin?.end().catch(() => {});
    spawnSync('pg_ctl', ['-D', data, '-m', 'immediate', 'stop'], { stdio: 'ignore' });
    rmSync(root, { recursive: true, force: true });
  });

  it('survives idle connection failures and reconnects without losing cases', async () => {
    const first = await create();
    expect(first.status).toBe(200);
    for (let round = 0; round < 3; round++) {
      expect(await dropConnections()).toBeGreaterThan(0);
      expect(alive()).toBe(true);
      expect((await call('legal-guidance/' + first.body.sessionId, first.cookie)).status).toBe(200);
    }
  }, 30000);

  it('survives a connection lost in the middle of a transaction', async () => {
    const existing = await create();
    // Hold the registration insert so its connection is checked out, then kill it.
    const blocker = await admin.connect();
    try {
      await blocker.query('BEGIN');
      await blocker.query('LOCK TABLE public.session_clear_tickets IN ACCESS EXCLUSIVE MODE');
      const pending = create();
      let waiting = 0;
      for (let i = 0; i < 100 && !waiting; i++) {
        waiting = (await admin.query(`SELECT count(*)::int AS n FROM pg_stat_activity
          WHERE application_name='od-app' AND wait_event_type='Lock'`)).rows[0].n;
        if (!waiting) await sleep(10);
      }
      expect(waiting).toBeGreaterThan(0);
      await dropConnections();
      const result = await pending;
      expect(result.status).toBe(503);
      expect(result.body.code).toBe('SESSION_UNAVAILABLE');
    } finally {
      await blocker.query('ROLLBACK');
      blocker.release();
    }
    expect(alive()).toBe(true);
    expect((await call('legal-guidance/' + existing.body.sessionId, existing.cookie)).status).toBe(200);
    expect((await create()).status).toBe(200);
  }, 30000);

  it('keeps serving after a failed query and never reports it as success', async () => {
    const existing = await create();
    await admin.query('ALTER TABLE public.session_clear_tickets RENAME TO session_clear_tickets_hidden');
    try {
      expect((await create()).status).toBe(503);
      const clear = await call('session/clear', existing.cookie, 'POST');
      expect(clear.status).toBe(503);
      expect(clear.body.success).toBe(false);
    } finally {
      await admin.query('ALTER TABLE public.session_clear_tickets_hidden RENAME TO session_clear_tickets');
    }
    expect(alive()).toBe(true);
    expect((await call('session/clear', existing.cookie, 'POST')).status).toBe(200);
  }, 30000);

  it('refuses creation and confirmation during an outage, then recovers', async () => {
    const kept = await create();
    const cleared = await create();
    goOffline();
    try {
      expect((await create()).body.code).toBe('SESSION_UNAVAILABLE');
      const clear = await call('session/clear', cleared.cookie, 'POST');
      expect(clear.status).toBe(503);
      expect(clear.body.success).toBe(false);
      expect((await call('legal-guidance/' + kept.body.sessionId, kept.cookie)).status).not.toBe(200);
      expect(alive()).toBe(true);
    } finally {
      offline = false;
    }
    expect((await call('legal-guidance/' + kept.body.sessionId, kept.cookie)).status).toBe(200);
    // Local access stays blocked even after a failed clear. Retrying
    // still needs the database's acknowledgement.
    expect((await call('legal-guidance/' + cleared.body.sessionId, cleared.cookie)).status).not.toBe(200);
    expect((await call('session/clear', cleared.cookie, 'POST')).status).toBe(200);
    expect((await call('legal-guidance/' + cleared.body.sessionId, cleared.cookie)).status).toBe(404);
    expect((await create()).status).toBe(200);
  }, 30000);

  it('bounds stalled queries and handshakes and releases saturated slots', async () => {
    const kept = await create();
    const removed = await create(kept.cookie);
    const path = 'legal-guidance/' + kept.body.sessionId;
    const target = 'session/' + removed.body.sessionId;
    const started = performance.now();
    stalled = true;
    for (const socket of sockets) socket.pause();
    try {
      // Existing connections cannot return a query. New ones accept TCP
      // but never finish the protocol handshake. Exceed the ten-slot pool.
      const [clear, registration, read] = await Promise.all([
        call(target, kept.cookie, 'DELETE'), create(),
        call(path, kept.cookie),
      ]);
      expect(clear.status).toBe(503);
      expect(clear.body.success).toBe(false);
      expect(registration.body.code).toBe('SESSION_UNAVAILABLE');
      expect(registration.status).toBe(503);
      expect(read.status).not.toBe(200);
      expect(read.status).not.toBe(429);
      const saturated = once(worker, 'message');
      worker.send({ saturate: true });
      expect((await saturated)[0]).toEqual(Array(12).fill('rejected'));
      expect(performance.now() - started).toBeLessThan(12000);
    } finally {
      // Previously stalled sockets stay stalled. Recovery must use new ones.
      stalled = false;
    }
    expect((await call(path, kept.cookie)).status).toBe(200);
    expect((await call('legal-guidance/' + removed.body.sessionId, kept.cookie)).status).not.toBe(200);
    expect((await call(target, kept.cookie, 'DELETE')).status).toBe(200);
    expect((await call(path, kept.cookie)).status).toBe(200);
    // A checkout can race the last timed-out connection leaving the pool.
    const first = await create();
    if (first.status === 503) {
      expect(first.body.code).toBe('SESSION_UNAVAILABLE');
      await sleep(3200);
      expect((await create()).status).toBe(200);
    } else {
      expect(first.status).toBe(200);
    }
  }, 35000);

  it('releases an abandoned deletion lock on the database before retry', async () => {
    const existing = await create();
    expect(existing.status).toBe(200);
    interruptClear = true;
    try {
      const pending = call('session/clear', existing.cookie, 'POST');
      await expect.poll(async () => (await admin.query(
        `SELECT count(*)::int AS n FROM pg_stat_activity
          WHERE application_name='od-app' AND state='idle in transaction'
          AND query LIKE 'SELECT pg_advisory_xact_lock(%'`)).rows[0].n,
        {timeout: 2500, interval: 50}).toBe(1);
      const first = await pending;
      expect(first.status).toBe(503);
      expect(first.body.success).toBe(false);
      expect((await call('session/clear', existing.cookie, 'POST')).status).toBe(200);
      expect((await call('legal-guidance/' + existing.body.sessionId, existing.cookie)).status).toBe(404);
    } finally {
      interruptClear = false;
    }
  }, 25000);

  it('discards cases only after the safety lease lapses in an extended outage', async () => {
    const stale = await create();
    goOffline();
    try {
      await sleep(85000);
      expect(alive()).toBe(true);
    } finally {
      offline = false;
    }
    // Deletion could not be coordinated for longer than the lease, so the
    // case is gone by design. The process and new cases are unaffected.
    expect((await call('legal-guidance/' + stale.body.sessionId, stale.cookie)).status).toBe(404);
    const fresh = await create();
    expect(fresh.status).toBe(200);
    expect((await call('legal-guidance/' + fresh.body.sessionId, fresh.cookie)).status).toBe(200);
  }, 120000);

  it('logs fixed labels without connection details or case data', () => {
    for (const value of [secretPassword, 'od-app', 'terminating connection', 'session_clear_', 'arraignment', 'od.sid']) {
      expect(output).not.toContain(value);
    }
  });
});
