import { createHmac, randomUUID } from 'node:crypto';
import { setTimeout as delay } from 'node:timers/promises';
import type { Pool, PoolClient } from 'pg';
import { browserDeadline } from './private-session-store';
import { PRIVATE_CLEANUP_INTERVAL_MS } from '../config/privacy-retention';
import { errLog } from './dev-logger';

const LEASE_MS = 90_000;
const LOCAL_LEASE_MS = LEASE_MS - 10_000;
const HEARTBEAT_TIMEOUT_MS = 4_000;
export class RegistrationCleared extends Error {}
type Cleanup = (reason: 'unavailable' | 'clear') => Promise<void>;
type Entry = { ownerTag: string; caseTag: string | null; blocked?: boolean; worker: string; purge: Cleanup; expires: number; purged?: boolean; clearing?: Promise<void> };

// Registration is the point at which a private operation begins. A clear
// addresses a snapshot of those tickets, never a later case in the same tab.
// The database sees only random tickets and purpose-separated keyed tags.
// This works through transaction poolers and needs no persistent LISTEN socket.
export class SessionClear {
  private worker?: string;
  private heartbeat?: Promise<string>;
  private nextBeat = 0;
  private deadline = 0;
  private shutdown?: Promise<void>;
  private closed = false;
  private readonly registering = new Set<{ tag: string; cancelled: boolean; cleared: boolean }>();
  private readonly local = new Map<string, Entry>();
  private readonly timer: NodeJS.Timeout;
  private polling = false;
  private nextSweep = 0;

  // Mount before body parsing. A slow upload can span a browser clear on
  // another server even before the cookie or CAPTCHA is processed.
  static readonly markStart: import('express').RequestHandler = (_req, res, next) => {
    res.locals.sessionOperationStarted ??= performance.now();
    next();
  };

  static required() {
    // Only the isolated, single-process release harness uses this dummy URL.
    const fixture = process.env.RELEASE_CHECK === 'true' &&
      process.env.DATABASE_URL === 'postgresql://release_check:release_check@127.0.0.1:6543/release_check';
    return process.env.NODE_ENV === 'production' && !fixture;
  }

  constructor(private pool: Pool, private secret: string, private timeoutMs = 3500) {
    if (!secret) throw new Error('Session coordination requires a shared secret');
    this.timer = setInterval(() => {
      // This check must run even with a stalled query or a saturated pool.
      this.expireLocal();
      if (this.polling) {
        // Slow cleanup must not make a responsive worker look dead.
        if (this.worker && this.local.size && !this.heartbeat && performance.now() >= this.nextBeat) {
          void this.lease().catch(() => errLog('Session heartbeat unavailable'));
        }
        return;
      }
      this.polling = true;
      void this.drain().catch(() => errLog('Session cleanup unavailable'))
        .finally(() => { this.polling = false; });
    }, 1000);
    this.timer.unref();
  }

  installShutdown(server: import('node:http').Server) {
    process.once('SIGTERM', () => {
      // Stop admission immediately. Share the idempotent cleanup with the
      // HTTP close hook and bound shutdown if PostgreSQL is unavailable.
      const limit = setTimeout(() => process.exit(1), 8000);
      const stopped = new Promise<void>(resolve => server.close(() => resolve()));
      void Promise.allSettled([stopped, this.close()]).then(results => {
        clearTimeout(limit);
        const failed = results.some(result => result.status === 'rejected');
        if (failed) errLog('Session cleanup unavailable during shutdown');
        process.exit(failed ? 1 : 0);
      });
    });
  }

  close() {
    return this.shutdown ??= this.stop();
  }

  private async stop() {
    this.closed = true;
    clearInterval(this.timer);
    for (const attempt of this.registering) attempt.cancelled = true;
    const cleanup = this.cleanAll([...this.local.keys()], 'unavailable');
    await this.heartbeat?.catch(() => errLog('Session heartbeat unavailable on shutdown'));
    await cleanup;
    if (this.worker) {
      await this.pool.query('DELETE FROM public.session_clear_workers WHERE worker=$1', [this.worker]);
    }
  }

  // Fence stale work synchronously, even if a suspended process has not run
  // its timers yet. The cleanup callback drops local state before any DB I/O.
  private expireLocal() {
    if (this.worker && performance.now() >= this.deadline) {
      this.worker = undefined;
      this.heartbeat = undefined;
      this.nextBeat = 0;
      for (const attempt of this.registering) attempt.cancelled = true;
    }
    const now = Date.now();
    for (const [ticket, entry] of this.local) {
      if (!entry.clearing && (entry.worker !== this.worker || entry.expires <= now)) {
        void this.purge(ticket, 'unavailable').catch(() => errLog('Local session cleanup failed'));
      }
    }
  }

  // Measure from before the round trip. A late reply never extends a local
  // lease that already expired, even if PostgreSQL accepted the renewal.
  private async renew() {
    const previous = this.worker;
    const worker = previous ?? randomUUID();
    const start = performance.now();
    const text = previous
      ? `UPDATE public.session_clear_workers SET lease_until=clock_timestamp()+$2*interval '1 millisecond'
         WHERE worker=$1 AND lease_until > clock_timestamp()`
      : `INSERT INTO public.session_clear_workers (worker, lease_until)
         VALUES ($1, clock_timestamp()+$2*interval '1 millisecond')`;
    // Bound both pool checkout and the query itself. Only the winning reply
    // can change the in-memory identity, even if the socket wakes up later.
    let timer: NodeJS.Timeout | undefined;
    const query = { text, values: [worker, LEASE_MS], query_timeout: HEARTBEAT_TIMEOUT_MS };
    const result = await Promise.race([
      this.pool.query(query),
      new Promise<never>((_, reject) => {
        timer = setTimeout(() => reject(Error('Worker heartbeat timeout')), HEARTBEAT_TIMEOUT_MS);
      }),
    ]).finally(() => clearTimeout(timer));
    if (!result.rowCount || this.worker !== previous || performance.now() >= start + LOCAL_LEASE_MS ||
        (previous && performance.now() >= this.deadline) || this.closed) {
      if (previous === this.worker) this.deadline = 0;
      this.expireLocal();
      throw Error('Worker lease unavailable');
    }
    this.worker = worker;
    this.deadline = start + LOCAL_LEASE_MS;
    this.nextBeat = start + 5000;
    return worker;
  }

  private lease() {
    this.expireLocal();
    if (this.worker && performance.now() < this.nextBeat) return Promise.resolve(this.worker);
    if (!this.heartbeat) {
      const pending = this.renew().finally(() => {
        if (this.heartbeat === pending) this.heartbeat = undefined;
      });
      this.heartbeat = pending;
    }
    return this.heartbeat;
  }

  // Call again at the point of use after awaiting a DB read or local storage.
  usable(ticket: string) {
    const entry = this.local.get(ticket);
    return !!entry && !this.closed && !entry.blocked && !entry.clearing && !entry.purged && entry.worker === this.worker &&
      performance.now() < this.deadline && entry.expires > Date.now();
  }

  private tag(kind: 'case' | 'browser', id: string) {
    return createHmac('sha256', this.secret).update(kind + '/' + id).digest('hex');
  }

  // Serialize only registration and snapshot creation for this browser.
  // Never hold the lock while waiting for another worker or calling a provider.
  private async scoped<T>(tag: string, fn: (client: PoolClient) => Promise<T>, registering = false) {
    const client = await this.pool.connect();
    let committed = false;
    try {
      await client.query('BEGIN');
      await client.query("SET LOCAL lock_timeout = '750ms'");
      await client.query("SET LOCAL statement_timeout = '1500ms'");
      // A lost peer may leave the transaction idle while the server still
      // holds the browser lock. Bound that interval on PostgreSQL itself.
      await client.query("SET LOCAL idle_in_transaction_session_timeout = '3s'");
      if (registering) {
        // Never queue a registration behind an exclusive clear and publish
        // it just after that clear has taken its snapshot.
        const lock = await client.query('SELECT pg_try_advisory_xact_lock_shared(hashtextextended($1, 0)) AS acquired', [tag]);
        if (!lock.rows[0].acquired) throw new Error('Clear in progress');
      } else {
        await client.query('SELECT pg_advisory_xact_lock(hashtextextended($1, 0))', [tag]);
      }
      const result = await fn(client);
      await client.query('COMMIT');
      committed = true;
      return result;
    } finally {
      // A client-side timeout does not cancel SQL. Closing the connection
      // rolls back an open transaction and avoids queuing a second timeout
      // or returning a stuck connection to the next borrower.
      client.release(!committed);
    }
  }

  async register(owner: string, caseId: string | undefined, purge: Cleanup, associated = false, started = performance.now(), pendingCase = false) {
    if (!owner) throw new Error('Browser identity required');
    const ticket = randomUUID();
    this.expireLocal();
    const expires = browserDeadline(owner);
    if (expires <= Date.now()) return null;
    const tag = this.tag('browser', owner);
    if (this.closed) throw new Error('Session coordination closed');
    const attempt = { tag, cancelled: false, cleared: false };
    this.registering.add(attempt);
    try {
      const worker = await this.lease();
      if (attempt.cleared) throw new RegistrationCleared();
      if (attempt.cancelled) return null;
      const values = [ticket, worker, tag,
        caseId ? this.tag('case', caseId) : null, new Date(expires), !!caseId && !associated && !pendingCase];
      this.local.set(ticket, { worker, purge, expires, ownerTag: tag,
        caseTag: caseId ? this.tag('case', caseId) : null });
      const inserted = await this.scoped(tag, async client => {
        if (attempt.cancelled) return false;
        // Subtract elapsed local monotonic time from a DB clock sample.
        // This conservative lower bound includes waits before pool checkout.
        const sample = await client.query(
          'SELECT EXTRACT(EPOCH FROM (clock_timestamp() - cleared_at)) * 1000 AS elapsed_ms FROM public.session_clear_barriers WHERE owner_tag=$1', [tag]);
        const elapsed = Math.max(0, performance.now() - started);
        if (sample.rowCount && Number(sample.rows[0].elapsed_ms) <= elapsed) throw new RegistrationCleared();
        if (attempt.cancelled || !this.usable(ticket)) return false;
        const result = await client.query(
          `INSERT INTO public.session_clear_tickets (ticket, worker, owner_tag, case_tag, expires_at, parent_case)
           SELECT $1, $2, $3, $4, $5, $6
           WHERE EXISTS (SELECT 1 FROM public.session_clear_workers
             WHERE worker=$2 AND lease_until > clock_timestamp())` + (associated ? `
           AND EXISTS (SELECT 1 FROM public.session_clear_tickets JOIN public.session_clear_workers USING (worker)
             WHERE owner_tag=$3 AND case_tag=$4 AND parent_case AND NOT revoked
               AND expires_at > clock_timestamp() AND lease_until > clock_timestamp())` : ''), values);
        return !!result.rowCount;
      }, true);
      if (!inserted) {
        this.local.delete(ticket);
        if (attempt.cleared) throw new RegistrationCleared();
        return null;
      }
      if (attempt.cancelled || !this.usable(ticket)) {
        await this.discard(ticket);
        if (attempt.cleared) throw new RegistrationCleared();
        return null;
      }
      return ticket;
    } catch (error) {
      this.local.delete(ticket);
      throw error;
    } finally {
      this.registering.delete(attempt);
    }
  }

  // Registration allows clearing an in-flight request. Only a successful
  // save can make it a parent for feedback, consent and flag writes.
  async confirmSaved(ticket: string, owner: string, caseId: string) {
    if (!this.usable(ticket) || !owner || !caseId) return false;
    const result = await this.pool.query(
      `UPDATE public.session_clear_tickets AS t SET parent_case=true
       FROM public.session_clear_workers AS w
       WHERE t.ticket=$1 AND t.owner_tag=$2 AND t.case_tag=$3 AND t.worker=w.worker
         AND NOT t.revoked AND t.expires_at > clock_timestamp() AND w.lease_until > clock_timestamp()`,
      [ticket, this.tag('browser',owner), this.tag('case',caseId)]);
    return result.rowCount === 1 && this.usable(ticket);
  }

  // Feedback may reside on a different worker. Only a live parent case
  // establishes ownership. An associated feedback ticket cannot grant access.
  async ownsLiveCase(owner: string, caseId: string) {
    if (!owner || !caseId || this.closed || browserDeadline(owner) <= Date.now()) return false;
    const result = await this.pool.query(
      `SELECT 1 FROM public.session_clear_tickets JOIN public.session_clear_workers USING (worker)
       WHERE owner_tag=$1 AND case_tag=$2 AND parent_case AND NOT revoked
         AND expires_at > clock_timestamp() AND lease_until > clock_timestamp() LIMIT 1`,
      [this.tag('browser', owner), this.tag('case', caseId)]);
    return result.rowCount === 1 && !this.closed && browserDeadline(owner) > Date.now();
  }

  async active(ticket: string) {
    this.expireLocal();
    if (!this.usable(ticket)) return false;
    const result = await this.pool.query(
      `SELECT revoked FROM public.session_clear_tickets JOIN public.session_clear_workers USING (worker)
       WHERE ticket=$1 AND expires_at > clock_timestamp() AND lease_until > clock_timestamp()`, [ticket]);
    this.expireLocal();
    if (result.rowCount !== 1 || !this.usable(ticket)) return false;
    if (!result.rows[0].revoked) return true;
    // Explicit remote clears also terminate pending guidance as cleared
    // when the final check beats the poller. Lease loss is retryable.
    await this.purge(ticket);
    return false;
  }

  async discard(ticket: string) {
    // Failed intake never acquired private state. Remove the registration
    // unless a concurrent clear already needs an acknowledgement.
    const entry = this.local.get(ticket);
    if (!entry) return;
    const result = await this.pool.query(
      'DELETE FROM public.session_clear_tickets WHERE ticket=$1 AND worker=$2 AND NOT revoked',
      [ticket, entry.worker]);
    if (result.rowCount) this.local.delete(ticket);
  }

  private async purge(ticket: string, reason: 'unavailable' | 'clear' = 'clear') {
    const entry = this.local.get(ticket);
    if (!entry) return;
    // A failed deletion must leave a retryable ticket, never an acknowledgement.
    entry.clearing ??= (async () => {
      if (!entry.purged) {
        await entry.purge(reason);
        entry.purged = true;
      }
      // A retired worker cannot serve these tickets or renew its identity.
      // Do not queue one DB operation per case during an outage.
      if (entry.worker !== this.worker) {
        this.local.delete(ticket);
        return;
      }
      // Keep a short receipt so a retry after a lost HTTP response can
      // confirm completion. Disappearing rows are never proof of deletion.
      await this.pool.query(
        `UPDATE public.session_clear_tickets SET acknowledged=true, revoked=true,
         expires_at=LEAST(expires_at, now() + interval '5 minutes')
         WHERE ticket=$1 AND worker=$2`, [ticket, entry.worker]);
      this.local.delete(ticket);
    })().catch(error => { entry.clearing = undefined; throw error; });
    await entry.clearing;
  }

  private async cleanAll(tickets: string[], reason: 'unavailable' | 'clear' = 'clear') {
    // One failed purge remains retryable without starving other browsers.
    await Promise.all(tickets.map(ticket => this.purge(ticket, reason).catch(() => {
      errLog('Session cleanup failed, retrying');
    })));
  }

  async drain() {
    if (this.closed) return;
    this.expireLocal();
    if (this.worker && this.local.size) {
      const worker = await this.lease();
      const result = await this.pool.query<{ticket: string}>(
        'SELECT ticket FROM public.session_clear_tickets WHERE worker=$1 AND revoked AND NOT acknowledged', [worker]);
      await this.cleanAll(result.rows.map(row => row.ticket));
    }
    if (Date.now() >= this.nextSweep) {
      this.nextSweep = Date.now() + PRIVATE_CLEANUP_INTERVAL_MS;
      await this.pool.query('DELETE FROM public.session_clear_barriers WHERE expires_at <= clock_timestamp()');
      await this.pool.query('DELETE FROM public.session_clear_tickets WHERE expires_at <= now()');
      await this.pool.query('DELETE FROM public.session_clear_workers WHERE lease_until <= clock_timestamp()');
    }
  }

  async clear(owner: string, caseId?: string) {
    const tag = this.tag('browser', owner);
    // Revoke access on the receiving worker before waiting for PostgreSQL.
    // Keep tickets for retry. Only a coordinated snapshot can confirm removal.
    const target = caseId ? this.tag('case', caseId) : null;
    for (const entry of this.local.values()) {
      if (entry.ownerTag === tag && (!target || entry.caseTag === target)) entry.blocked = true;
    }
    if (!caseId) for (const attempt of this.registering) {
      if (attempt.tag === tag) attempt.cleared = attempt.cancelled = true;
    }
    // A stalled connection or cleanup must not leave the caller waiting forever.
    const limit = Date.now() + this.timeoutMs;
    let timer: NodeJS.Timeout | undefined;
    try {
      return await Promise.race([
        this.clearSnapshot(tag, limit, browserDeadline(owner), caseId),
        new Promise<false>(resolve => { timer = setTimeout(() => resolve(false), this.timeoutMs); }),
      ]);
    } finally {
      clearTimeout(timer);
    }
  }

  private async clearSnapshot(tag: string, limit: number, expires: number, caseId?: string) {
    const tickets = await this.scoped(tag, async client => {
      // Never start a late snapshot after waiting for a connection or lock.
      if (Date.now() >= limit) return null;
      if (!caseId) {
        await client.query(
          `INSERT INTO public.session_clear_barriers (owner_tag, cleared_at, expires_at)
           VALUES ($1, clock_timestamp(), $2)
           ON CONFLICT (owner_tag) DO UPDATE SET cleared_at=clock_timestamp(), expires_at=EXCLUDED.expires_at`,
          [tag, new Date(expires)]);
      }
      const result = await client.query<{ticket: string}>(
        `UPDATE public.session_clear_tickets SET revoked=true
         WHERE owner_tag=$1 AND expires_at > clock_timestamp()${caseId ? ' AND case_tag=$2' : ''}
         RETURNING ticket`, caseId ? [tag, this.tag('case', caseId)] : [tag]);
      return result.rows.map(row => row.ticket);
    });
    if (!tickets) return false;
    if (!tickets.length) return 'empty' as const;
    await Promise.all(tickets.map(ticket => this.purge(ticket)));
    do {
      const confirmed = await this.pool.query(
        `SELECT 1 FROM public.session_clear_tickets t
         WHERE ticket=ANY($1::uuid[]) AND revoked AND (acknowledged OR NOT EXISTS (
           SELECT 1 FROM public.session_clear_workers w WHERE w.worker=t.worker AND lease_until > clock_timestamp()
         ))`, [tickets]);
      if (confirmed.rowCount === tickets.length) return true;
      await delay(100);
    } while (Date.now() < limit);
    return false;
  }
}
