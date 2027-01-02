import type { Pool } from 'pg';
import { errLog } from './dev-logger';

/**
 * A lost PostgreSQL connection emits 'error'. Unhandled, that ends the process,
 * discarding every in-memory case and printing the client object to the logs.
 *
 * pg-pool listens only while a client is idle, so each client also needs its
 * own listener for the time it is checked out. Nothing is retried or assumed
 * here: the pending query or transaction still rejects, so callers stay
 * unavailable or unconfirmed. Log a fixed label, never the error itself.
 */
export function containDatabaseErrors(pool: Pool) {
  pool.on('connect', client => client.on('error', () => errLog('Database connection lost')));
  // Idle failures are also re-emitted by the pool; the client has logged them.
  pool.on('error', () => {});
}

// Only the HTTP entry point (and its integration worker) opts in, before
// the first checkout. Offline import jobs use the same db module and can
// legitimately have long queries. These are per-operation limits.
export function configureWebPool(pool: Pool) {
  pool.options.connectionTimeoutMillis = 3000;
  pool.options.query_timeout = 3000;
}
