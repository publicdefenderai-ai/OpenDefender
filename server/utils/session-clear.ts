import { createHmac, randomUUID } from 'node:crypto';
import { setTimeout as delay } from 'node:timers/promises';
import type { Pool, PoolClient } from 'pg';
import { PRIVATE_RECORD_TTL_MS, PRIVATE_CLEANUP_INTERVAL_MS } from '../config/privacy-retention';
import { errLog } from './dev-logger';

type Cleanup = () => Promise<void>;
type Entry = { worker: string; purge: Cleanup; expires: number; clearing?: Promise<void> };

// Registration is the point at which a private operation begins. A clear
// addresses a snapshot of those tickets, never a later case in the same tab.
// The database sees only random tickets and purpose-separated keyed tags.
// This works through transaction poolers and needs no persistent LISTEN socket.
export class SessionClear {
  private worker?: string;
  private heartbeat?: Promise<string>;
  private nextBeat = 0;
  private closed = false;
  private readonly registering = new Set<{ tag: string; cancelled: boolean }>();
  private readonly local = new Map<string, Entry>();
  private readonly timer: NodeJS.Timeout;
  private polling = false;
  private nextSweep = 0;

  static required() {
    // Only the isolated, single-process release harness uses this dummy URL.
    const fixture = process.env.RELEASE_CHECK === 'true' &&
      process.env.DATABASE_URL === 'postgresql://release_check:release_check@127.0.0.1:6543/release_check';
    return process.env.NODE_ENV === 'production' && !fixture;
  }

  constructor(private pool: Pool, private secret: string, private timeoutMs = 3500) {
    if (!secret) throw new Error('Session coordination requires a shared secret');
    this.timer = setInterval(() => {
      if (this.polling) {
        // Slow cleanup must not make a responsive worker look dead.
        if (this.worker && this.local.size && !this.heartbeat && Date.now() >= this.nextBeat) {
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

  async close() {
    this.closed = true;
    clearInterval(this.timer);
    for (const attempt of this.registering) attempt.cancelled = true;
    await this.heartbeat?.catch(() => errLog("Session heartbeat unavailable on shutdown"));
    await this.cleanAll([...this.local.keys()]);
    if (this.worker) {
      await this.pool.query('DELETE FROM public.session_clear_workers WHERE worker=$1', [this.worker]);
    }
  }

  // Use the database clock. A suspended process must never revive a lease
  // that a clear on another worker may already have counted as retired.
  private async renew() {
    if (this.worker) {
      const renewed = await this.pool.query(
        `UPDATE public.session_clear_workers SET lease_until=clock_timestamp() + interval '20 seconds'
         WHERE worker=$1 AND lease_until > clock_timestamp()`, [this.worker]);
      if (renewed.rowCount) return this.worker;
    }
    const worker = randomUUID();
    await this.pool.query(
      "INSERT INTO public.session_clear_workers (worker, lease_until) VALUES ($1, clock_timestamp() + interval '20 seconds')", [worker]);
    this.worker = worker;
    return worker;
  }

  private lease() {
    if (this.worker && Date.now() < this.nextBeat) return Promise.resolve(this.worker);
    return this.heartbeat ??= this.renew().then(worker => {
      this.nextBeat = Date.now() + 5000;
      return worker;
    }).finally(() => { this.heartbeat = undefined; });
  }

  private tag(kind: 'case' | 'browser', id: string) {
    return createHmac('sha256', this.secret).update(kind + '/' + id).digest('hex');
  }

  // Serialize only registration and snapshot creation for this browser.
  // Never hold the lock while waiting for another worker or calling a provider.
  private async scoped<T>(tag: string, fn: (client: PoolClient) => Promise<T>, registering = false) {
    const client = await this.pool.connect();
    try {
      await client.query('BEGIN');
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
      return result;
    } catch (error) {
      await client.query('ROLLBACK').catch(() => {});
      throw error;
    } finally {
      client.release();
    }
  }

  async register(owner: string, caseId: string | undefined, purge: Cleanup, associated = false) {
    if (!owner) throw new Error('Browser identity required');
    const ticket = randomUUID();
    const expires = Date.now() + PRIVATE_RECORD_TTL_MS;
    const tag = this.tag('browser', owner);
    if (this.closed) throw new Error('Session coordination closed');
    const attempt = { tag, cancelled: false };
    this.registering.add(attempt);
    try {
      const worker = await this.lease();
      if (attempt.cancelled) return null;
      const values = [ticket, worker, tag,
        caseId ? this.tag('case', caseId) : null, new Date(expires), !!caseId && !associated];
      this.local.set(ticket, { worker, purge, expires });
      const inserted = await this.scoped(tag, async client => {
        if (attempt.cancelled) return false;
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
        return null;
      }
      if (attempt.cancelled || !this.local.has(ticket)) {
        await this.discard(ticket);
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

  async active(ticket: string) {
    const entry = this.local.get(ticket);
    if (this.closed || !entry || entry.clearing || entry.expires <= Date.now()) return false;
    const result = await this.pool.query(
      `SELECT 1 FROM public.session_clear_tickets JOIN public.session_clear_workers USING (worker)
       WHERE ticket=$1 AND NOT revoked AND expires_at > clock_timestamp() AND lease_until > clock_timestamp()`, [ticket]);
    return result.rowCount === 1 && !this.closed && !entry.clearing && this.local.has(ticket);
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

  private async purge(ticket: string) {
    const entry = this.local.get(ticket);
    if (!entry) return;
    // A failed deletion must leave a retryable ticket, never an acknowledgement.
    entry.clearing ??= (async () => {
      await entry.purge();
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

  private async cleanAll(tickets: string[]) {
    // One failed purge remains retryable without starving other browsers.
    await Promise.all(tickets.map(ticket => this.purge(ticket).catch(() => {
      errLog('Session cleanup failed, retrying');
    })));
  }

  async drain() {
    if (this.closed) return;
    // Start local expiry even when coordination is temporarily unavailable.
    const expired = [...this.local].filter(([, entry]) => entry.expires <= Date.now()).map(([id]) => id);
    const cleanup = this.cleanAll(expired);
    if (this.worker && this.local.size) {
      const worker = await this.lease();
      const retired = [...this.local].filter(([, entry]) => entry.worker !== worker).map(([id]) => id);
      const result = await this.pool.query<{ticket: string}>(
        'SELECT ticket FROM public.session_clear_tickets WHERE worker=$1 AND revoked AND NOT acknowledged', [worker]);
      await this.cleanAll([...retired, ...result.rows.map(row => row.ticket)]);
    }
    await cleanup;
    if (Date.now() >= this.nextSweep) {
      this.nextSweep = Date.now() + PRIVATE_CLEANUP_INTERVAL_MS;
      await this.pool.query('DELETE FROM public.session_clear_tickets WHERE expires_at <= now()');
      await this.pool.query('DELETE FROM public.session_clear_workers WHERE lease_until <= clock_timestamp()');
    }
  }

  async clear(owner: string, caseId?: string) {
    const tag = this.tag('browser', owner);
    if (!caseId) for (const attempt of this.registering) {
      if (attempt.tag === tag) attempt.cancelled = true;
    }
    // A stalled connection or cleanup must not leave the caller waiting forever.
    const limit = Date.now() + this.timeoutMs;
    let timer: NodeJS.Timeout | undefined;
    try {
      return await Promise.race([
        this.clearSnapshot(tag, limit, caseId),
        new Promise<false>(resolve => { timer = setTimeout(() => resolve(false), this.timeoutMs); }),
      ]);
    } finally {
      clearTimeout(timer);
    }
  }

  private async clearSnapshot(tag: string, limit: number, caseId?: string) {
    const tickets = await this.scoped(tag, async client => {
      if (caseId) {
        const foreign = await client.query(
          `SELECT 1 FROM public.session_clear_tickets
           WHERE case_tag=$1 AND owner_tag<>$2 AND parent_case AND expires_at > clock_timestamp()`,
          [this.tag('case', caseId), tag]);
        if (foreign.rowCount) return 'foreign' as const;
      }
      // Never start a late snapshot after waiting for a connection or lock.
      if (Date.now() >= limit) return null;
      const result = await client.query<{ticket: string}>(
        `UPDATE public.session_clear_tickets SET revoked=true
         WHERE owner_tag=$1 AND expires_at > clock_timestamp()${caseId ? ' AND case_tag=$2' : ''}
         RETURNING ticket`, caseId ? [tag, this.tag('case', caseId)] : [tag]);
      return result.rows.map(row => row.ticket);
    });
    if (!tickets) return false;
    if (tickets === 'foreign') return tickets;
    if (!tickets.length) return caseId ? true : 'empty' as const;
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
