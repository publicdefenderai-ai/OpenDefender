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
// Name alone does not identify an index's table, column or predicate.
const INDEXES = [
  ['session_clear_barrier_expiry', 'session_clear_barriers', 'expires_at', null],
  ['session_clear_owner', 'session_clear_tickets', 'owner_tag', null],
  ['session_clear_worker', 'session_clear_tickets', 'worker', '(revoked AND (NOT acknowledged))'],
  ['session_clear_expiry', 'session_clear_tickets', 'expires_at', null],
] as const;

/** Read-only catalog inspection. Returns what is absent or incompatible. */
export async function sessionClearSchemaProblems(pool: Pick<Pool, 'query'>): Promise<string[]> {
  const problems: string[] = [];
  const access = await pool.query(
    `SELECT has_schema_privilege('public', 'USAGE') AS allowed,
            current_setting('transaction_read_only')::boolean OR
            current_setting('default_transaction_read_only')::boolean OR pg_is_in_recovery() AS readonly`);
  if (!access.rows[0]?.allowed) return ['permissions public'];
  if (access.rows[0].readonly) problems.push('read-only database session');
  for (const [table, expected] of Object.entries(TABLES)) {
    const columns = await pool.query(
      `SELECT a.attname AS name, format_type(a.atttypid, a.atttypmod) AS type, a.attnotnull AS required,
              a.attgenerated AS generated, pg_get_expr(d.adbin, d.adrelid) AS fallback
         FROM pg_attribute a LEFT JOIN pg_attrdef d ON d.adrelid=a.attrelid AND d.adnum=a.attnum
        WHERE a.attrelid=to_regclass($1) AND a.attnum > 0 AND NOT a.attisdropped`, ['public.' + table]);
    if (!columns.rows.length) { problems.push('missing table ' + table); continue; }
    const actual = new Map(columns.rows.map(row => [row.name, row]));
    for (const [name, [type, required]] of Object.entries(expected.columns)) {
      const column = actual.get(name);
      if (!column || column.generated || column.type !== type || column.required !== required) problems.push(`column ${table}.${name}`);
      else if (DEFAULT_FALSE.includes(`${table}.${name}`) && column.fallback !== 'false') problems.push(`default ${table}.${name}`);
    }
    for (const row of columns.rows) {
      if (!(row.name in expected.columns) && row.required && row.fallback === null) problems.push(`column ${table}.${row.name}`);
    }
    const shape = await pool.query(
      `SELECT c.relkind, c.relrowsecurity,
          EXISTS (SELECT 1 FROM pg_constraint k WHERE k.conrelid=c.oid
                  AND k.contype IN ('u','x','c','f')) AS extra_constraint,
          EXISTS (SELECT 1 FROM pg_index i WHERE i.indrelid=c.oid
                  AND i.indisunique AND NOT i.indisprimary) AS extra_unique,
          EXISTS (SELECT 1 FROM pg_index i
                  JOIN pg_attribute a ON a.attrelid=i.indrelid AND a.attnum=i.indkey[0]
                  WHERE i.indrelid=c.oid AND i.indisprimary AND i.indimmediate
                    AND i.indisvalid AND i.indisready AND i.indnkeyatts=1 AND a.attname=$2) AS usable_key
         FROM pg_class c WHERE c.oid=to_regclass($1)`, ['public.' + table, expected.key]);
    const relation = shape.rows[0];
    if (relation?.relkind !== 'r') problems.push('not a regular table ' + table);
    if (relation?.relrowsecurity) problems.push('row-level security ' + table);
    if (relation?.extra_constraint || relation?.extra_unique) problems.push('unexpected constraint or unique index ' + table);
    if (!relation?.usable_key) problems.push('primary key ' + table);
    const grants = await pool.query(
      `SELECT bool_and(has_table_privilege(to_regclass($1), privilege)) AS allowed
         FROM unnest(ARRAY['SELECT','INSERT','UPDATE','DELETE']) AS privilege`, ['public.' + table]);
    if (!grants.rows[0]?.allowed) problems.push('permissions ' + table);
  }
  for (const [index, table, column, predicate] of INDEXES) {
    const found = await pool.query(
      `SELECT 1 FROM pg_index i
         JOIN pg_class c ON c.oid=i.indexrelid JOIN pg_am am ON am.oid=c.relam
         JOIN pg_attribute a ON a.attrelid=i.indrelid AND a.attnum=i.indkey[0]
        WHERE i.indexrelid=to_regclass($1) AND i.indrelid=to_regclass($2)
          AND i.indisvalid AND i.indisready AND NOT i.indisunique
          AND am.amname='btree' AND i.indnkeyatts=1 AND a.attname=$3
          AND pg_get_expr(i.indpred, i.indrelid) IS NOT DISTINCT FROM $4::text`,
      ['public.' + index, 'public.' + table, column, predicate]);
    if (!found.rows.length) problems.push('missing index ' + index + ' or incompatible definition');
  }
  return problems;
}

// Only known connectivity and availability failures allow degraded startup.
// Login, authorization, SQL and unrecognized failures must stop the release.
// Never relay driver messages (which may include connection details).
export function isSchemaOutage(error: unknown): boolean {
  if (!(error instanceof Error)) return false;
  const code = (error as NodeJS.ErrnoException).code;
  if (code) return [
    'ECONNREFUSED','ECONNRESET','ETIMEDOUT','EHOSTUNREACH','ENETUNREACH','EAI_AGAIN','ENOTFOUND','EPIPE',
    '08000','08001','08003','08006','53300','57P01','57P02','57P03',
  ].includes(code);
  return /^(?:Connection terminated unexpectedly|Connection terminated due to connection timeout|timeout exceeded when trying to connect|Query read timeout)$/i.test(error.message);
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
        new Promise<never>((_, reject) => { timer = setTimeout(() => reject(Object.assign(Error('timeout'), { code: 'ETIMEDOUT' })), limitMs); }),
      ]);
    } catch (error) {
      if (!isSchemaOutage(error)) throw new Error('Session-clear database access or schema check failed');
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
