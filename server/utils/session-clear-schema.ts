import type { Pool } from 'pg';

// Must match migrations/0006_session_clear.sql and shared/schema.ts.
// name: [type, not null]
const TABLES: Record<string, { key: string; columns: Record<string, [string, boolean]> }> = {
  session_clear_barriers: { key: 'owner_tag', columns: {
    owner_tag: ['text', true], cleared_at: ['timestamp with time zone', true], expires_at: ['timestamp with time zone', true] } },
  session_clear_workers: { key: 'worker', columns: {
    worker: ['uuid', true], lease_until: ['timestamp with time zone', true] } },
  session_clear_tickets: { key: 'ticket', columns: {
    ticket: ['uuid', true], worker: ['uuid', true], owner_tag: ['text', true], case_tag: ['text', false],
    parent_case: ['boolean', true], acknowledged: ['boolean', true], revoked: ['boolean', true],
    expires_at: ['timestamp with time zone', true] } },
};
const DEFAULT_FALSE = ['session_clear_tickets.acknowledged', 'session_clear_tickets.revoked'];
const INDEXES = ['session_clear_barrier_expiry', 'session_clear_owner', 'session_clear_worker', 'session_clear_expiry'];

/** Read-only catalog inspection. Returns what is absent or incompatible. */
export async function sessionClearSchemaProblems(pool: Pick<Pool, 'query'>): Promise<string[]> {
  const problems: string[] = [];
  for (const [table, expected] of Object.entries(TABLES)) {
    const columns = await pool.query(
      `SELECT a.attname AS name, format_type(a.atttypid, a.atttypmod) AS type, a.attnotnull AS required,
              pg_get_expr(d.adbin, d.adrelid) AS fallback
         FROM pg_attribute a LEFT JOIN pg_attrdef d ON d.adrelid=a.attrelid AND d.adnum=a.attnum
        WHERE a.attrelid=to_regclass($1) AND a.attnum > 0 AND NOT a.attisdropped`, ['public.' + table]);
    if (!columns.rows.length) { problems.push('missing table ' + table); continue; }
    const actual = new Map(columns.rows.map(row => [row.name, row]));
    for (const [name, [type, required]] of Object.entries(expected.columns)) {
      const column = actual.get(name);
      if (!column || column.type !== type || column.required !== required) problems.push(`column ${table}.${name}`);
      else if (DEFAULT_FALSE.includes(`${table}.${name}`) && column.fallback !== 'false') problems.push(`default ${table}.${name}`);
    }
    for (const row of columns.rows) {
      if (!(row.name in expected.columns) && row.required && row.fallback === null) problems.push(`column ${table}.${row.name}`);
    }
    const key = await pool.query(
      `SELECT string_agg(a.attname, ',') AS columns FROM pg_index i
         JOIN pg_attribute a ON a.attrelid=i.indrelid AND a.attnum=ANY(i.indkey)
        WHERE i.indrelid=to_regclass($1) AND i.indisprimary`, ['public.' + table]);
    if (key.rows[0]?.columns !== expected.key) problems.push('primary key ' + table);
    const grants = await pool.query(
      `SELECT bool_and(has_table_privilege(to_regclass($1), privilege)) AS allowed
         FROM unnest(ARRAY['SELECT','INSERT','UPDATE','DELETE']) AS privilege`, ['public.' + table]);
    if (!grants.rows[0]?.allowed) problems.push('permissions ' + table);
  }
  for (const index of INDEXES) {
    const found = await pool.query(
      'SELECT 1 FROM pg_index WHERE indexrelid=to_regclass($1) AND indisvalid', ['public.' + index]);
    if (!found.rows.length) problems.push('missing index ' + index);
  }
  return problems;
}

/**
 * Startup gate. A confirmed mismatch stops the new version before it listens.
 * An unreachable database does not: case routes already fail closed, and a
 * transient outage must not stop every cold start.
 */
export async function assertSessionClearSchema(
  pool: Pick<Pool, 'query'>, report: (message: string) => void, attempts = 3, waitMs = 2000, limitMs = 5000,
) {
  for (let attempt = 1; attempt <= attempts; attempt++) {
    let timer: NodeJS.Timeout | undefined;
    let problems: string[];
    try {
      problems = await Promise.race([
        sessionClearSchemaProblems(pool),
        new Promise<never>((_, reject) => { timer = setTimeout(() => reject(Error('timeout')), limitMs); }),
      ]);
    } catch {
      if (attempt < attempts) await new Promise(resolve => setTimeout(resolve, waitMs));
      continue;
    } finally {
      clearTimeout(timer);
    }
    // Messages hold schema object names only.
    if (problems.length) throw new Error('Session-clear schema is not ready: ' + problems.join('; '));
    return true;
  }
  report('Session-clear schema could not be verified; case routes remain fail-closed');
  return false;
}
