import { spawnSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { Pool } from 'pg';
import { afterAll, beforeAll, beforeEach, describe, expect, it } from 'vitest';
import { assertSessionClearSchema, sessionClearSchemaProblems } from '../server/utils/session-clear-schema';

describe('session-clear schema gate without a reachable database', () => {
  it('reports rather than blocking startup', async () => {
    const reports: string[] = [];
    const pool = { query: async () => { throw Object.assign(Error('synthetic-secret-detail'), { code: 'ECONNREFUSED' }); } } as any;
    expect(await assertSessionClearSchema(pool, m => reports.push(m), 2, 1, 50)).toBe(false);
    expect(reports).toEqual(['Session-clear schema could not be verified; case routes remain fail-closed']);
  });

  it.each(['28000', '28P01', '3D000', '42501', '25006', '08004', undefined])(
    'rejects denied or unknown errors without exposing details (%s)', async code => {
      const pool = { query: async () => { throw Object.assign(Error('synthetic-secret-detail'), {code}); } } as any;
      await expect(assertSessionClearSchema(pool, () => {}, 1)).rejects.toThrow(/^Session-clear database access or schema check failed$/);
    });

  it('gives up on a stalled query', async () => {
    const pool = { query: () => new Promise(() => {}) } as any;
    expect(await assertSessionClearSchema(pool, () => {}, 1, 1, 20)).toBe(false);
  });
});

const available = ['initdb', 'pg_ctl'].every(tool => spawnSync(tool, ['--version']).status === 0);

describe.skipIf(!available)('session-clear schema gate on PostgreSQL', () => {
  const root = mkdtempSync(join(tmpdir(), 'od-schema-'));
  const data = join(root, 'data');
  const port = 30000 + (process.pid % 10000);
  const migration = readFileSync('migrations/0006_session_clear.sql', 'utf8');
  let admin: Pool;

  beforeAll(() => {
    for (const [tool, args] of [
      ['initdb', ['-D', data, '-A', 'trust', '-U', 'odprivacy', '--no-locale', '--encoding=UTF8']],
      ['pg_ctl', ['-D', data, '-o', `-k ${root} -p ${port} -c listen_addresses=''`, '-l', join(root, 'pg.log'), '-w', 'start']],
    ] as const) {
      if (spawnSync(tool, args, { stdio: 'ignore' }).status !== 0) throw Error(tool + ' failed');
    }
    admin = new Pool({ host: root, port, user: 'odprivacy', database: 'postgres' });
  }, 120000);

  beforeEach(async () => {
    await admin.query('DROP TABLE IF EXISTS session_clear_barriers, session_clear_workers, session_clear_tickets');
    await admin.query(migration);
  });

  afterAll(async () => {
    await admin?.end();
    spawnSync('pg_ctl', ['-D', data, '-m', 'immediate', 'stop'], { stdio: 'ignore' });
    rmSync(root, { recursive: true, force: true });
  });

  it('accepts the migration', async () => {
    expect(await sessionClearSchemaProblems(admin)).toEqual([]);
    expect(await assertSessionClearSchema(admin, () => {})).toBe(true);
  });

  it.each([
    ['DROP INDEX session_clear_owner; CREATE UNIQUE INDEX session_clear_owner ON session_clear_tickets(owner_tag)', 'unexpected constraint'],
    ['ALTER TABLE session_clear_tickets ADD UNIQUE(case_tag)', 'unexpected constraint'],
    ['ALTER TABLE session_clear_tickets ADD CHECK (false)', 'unexpected constraint'],
    ['ALTER TABLE session_clear_tickets ADD FOREIGN KEY (worker) REFERENCES session_clear_workers(worker)', 'unexpected constraint'],
    ['ALTER TABLE session_clear_tickets ENABLE ROW LEVEL SECURITY', 'row-level security'],
    ['ALTER TABLE session_clear_barriers DROP CONSTRAINT session_clear_barriers_pkey, ADD PRIMARY KEY(owner_tag) DEFERRABLE', 'primary key session_clear_barriers'],
    ['DROP INDEX session_clear_owner; CREATE INDEX session_clear_owner ON session_clear_tickets(case_tag)', 'missing index session_clear_owner'],
    ['DROP INDEX session_clear_owner; CREATE INDEX session_clear_owner ON session_clear_barriers(owner_tag)', 'missing index session_clear_owner'],
    ['DROP INDEX session_clear_worker; CREATE INDEX session_clear_worker ON session_clear_tickets(worker) WHERE acknowledged', 'missing index session_clear_worker'],
    ['DROP TABLE session_clear_tickets', 'missing table session_clear_tickets'],
    ['ALTER TABLE session_clear_tickets DROP COLUMN parent_case', 'column session_clear_tickets.parent_case'],
    ['ALTER TABLE session_clear_tickets ALTER COLUMN case_tag SET NOT NULL', 'column session_clear_tickets.case_tag'],
    ['ALTER TABLE session_clear_tickets ALTER COLUMN revoked DROP DEFAULT', 'default session_clear_tickets.revoked'],
    ['ALTER TABLE session_clear_barriers DROP CONSTRAINT session_clear_barriers_pkey', 'primary key session_clear_barriers'],
    ['ALTER TABLE session_clear_workers ADD COLUMN extra text NOT NULL', 'column session_clear_workers.extra'],
    ['DROP INDEX session_clear_owner', 'missing index session_clear_owner'],
  ])('blocks startup after %s', async (change, problem) => {
    await admin.query(change);
    await expect(assertSessionClearSchema(admin, () => {})).rejects.toThrow(problem);
  });

  it.each([['missing_role', 'postgres'], ['odprivacy', 'missing_database']])(
    'blocks rejected connections for %s / %s', async (user, database) => {
      const invalid = new Pool({host: root, port, user, database});
      try {
        await expect(assertSessionClearSchema(invalid, () => {}, 1)).rejects.toThrow('database access');
      } finally { await invalid.end(); }
    });

  it('blocks a read-only session even when table grants allow writes', async () => {
    const limited = new Pool({host: root, port, user: 'odprivacy', database: 'postgres', options: '-c default_transaction_read_only=on'});
    try {
      await expect(assertSessionClearSchema(limited, () => {})).rejects.toThrow('read-only');
    } finally { await limited.end(); }
  });

  it('blocks a role without write permission', async () => {
    await admin.query('DROP ROLE IF EXISTS reader');
    await admin.query('CREATE ROLE reader LOGIN');
    await admin.query('GRANT SELECT ON session_clear_barriers, session_clear_workers, session_clear_tickets TO reader');
    const limited = new Pool({ host: root, port, user: 'reader', database: 'postgres' });
    try {
      expect(await sessionClearSchemaProblems(limited)).toContain('permissions session_clear_tickets');
      await admin.query('REVOKE USAGE ON SCHEMA public FROM PUBLIC');
      await expect(assertSessionClearSchema(limited, () => {})).rejects.toThrow('permissions public');
    } finally {
      await admin.query('GRANT USAGE ON SCHEMA public TO PUBLIC');
      await limited.end();
      await admin.query('DROP OWNED BY reader');
      await admin.query('DROP ROLE reader');
    }
  });
});
