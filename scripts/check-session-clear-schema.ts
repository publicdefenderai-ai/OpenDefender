// Read-only predeployment check of the database named by DATABASE_URL.
// Exit 0: ready. Exit 1: absent or incompatible. Exit 2: could not verify.
import { Pool } from 'pg';
import { isSchemaOutage, sessionClearSchemaProblems } from '../server/utils/session-clear-schema';

if (!process.env.DATABASE_URL) {
  console.error('DATABASE_URL is required');
  process.exit(2);
}
const pool = new Pool({ connectionString: process.env.DATABASE_URL, connectionTimeoutMillis: 10_000, query_timeout: 10_000 });
pool.on('error', () => {});
try {
  const problems = await sessionClearSchemaProblems(pool);
  for (const problem of problems) console.error(problem);
  if (!problems.length) console.log('Session-clear schema is ready');
  process.exitCode = problems.length ? 1 : 0;
} catch (error) {
  const unavailable = isSchemaOutage(error);
  console.error(unavailable ? 'Could not reach the database' : 'Database access or schema check failed');
  process.exitCode = unavailable ? 2 : 1;
} finally {
  await pool.end().catch(() => {});
}
