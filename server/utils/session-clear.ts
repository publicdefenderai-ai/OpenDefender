import { createHmac, randomUUID } from 'node:crypto';
import { setTimeout as delay } from 'node:timers/promises';
import type { Pool, PoolClient } from 'pg';
import { PRIVATE_RECORD_TTL_MS, PRIVATE_CLEANUP_INTERVAL_MS } from '../config/privacy-retention';
import { errLog } from './dev-logger';

type Cleanup = () => Promise<void>;
type Entry = { purge: Cleanup; expires: number; clearing?: Promise<void> };

// Registration is the point at which a private operation begins. A clear
// addresses a snapshot of those tickets, never a later case in the same tab.
// The database sees only random tickets and purpose-separated keyed tags.
// This works through transaction poolers and needs no persistent LISTEN socket.
export class SessionClear {
  private readonly worker = randomUUID();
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
      if (this.polling) return;
      this.polling = true;
      void this.drain().catch(() => errLog('Session cleanup unavailable'))
        .finally(() => { this.polling = false; });
    }, 1000);
    this.timer.unref();
  }

  close() { clearInterval(this.timer); }

  private tag(kind: 'case' | 'browser', id: string) {
    return createHmac('sha256', this.secret).update(kind + '/' + id).digest('hex');
  }

  // Serialize only registration and snapshot creation for this browser.
  // Never hold the lock while waiting for another worker or calling a provider.
  private async scoped<T>(tag: string, fn: (client: PoolClient) => Promise<T>) {
    const client = await this.pool.connect();
    try {
      await client.query('BEGIN');
      await client.query('SELECT pg_advisory_xact_lock(hashtextextended($1, 0))', [tag]);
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
    const values = [ticket, this.worker, tag,
      caseId ? this.tag('case', caseId) : null, new Date(expires), !!caseId && !associated];
    // Install the handler before the row is visible to another process.
    this.local.set(ticket, { purge, expires });
    try {
      const inserted = await this.scoped(tag, client => client.query(
        `INSERT INTO public.session_clear_tickets (ticket, worker, owner_tag, case_tag, expires_at, parent_case)
         SELECT $1, $2, $3, $4, $5, $6` + (associated ? `
         WHERE EXISTS (SELECT 1 FROM public.session_clear_tickets
           WHERE owner_tag=$3 AND case_tag=$4 AND parent_case AND NOT revoked AND expires_at > now())` : ''), values));
      if (!inserted.rowCount) {
        this.local.delete(ticket);
        return null;
      }
      return ticket;
    } catch (error) {
      this.local.delete(ticket);
      throw error;
    }
  }

  async active(ticket: string) {
    const entry = this.local.get(ticket);
    if (!entry || entry.clearing || entry.expires <= Date.now()) return false;
    const result = await this.pool.query(
      'SELECT 1 FROM public.session_clear_tickets WHERE ticket=$1 AND NOT revoked AND expires_at > now()', [ticket]);
    return result.rowCount === 1 && !entry.clearing && this.local.has(ticket);
  }

  async discard(ticket: string) {
    // Failed intake never acquired private state. Remove the registration
    // unless a concurrent clear already needs an acknowledgement.
    const result = await this.pool.query(
      'DELETE FROM public.session_clear_tickets WHERE ticket=$1 AND worker=$2 AND NOT revoked',
      [ticket, this.worker]);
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
         WHERE ticket=$1 AND worker=$2`, [ticket, this.worker]);
      this.local.delete(ticket);
    })().catch(error => { entry.clearing = undefined; throw error; });
    await entry.clearing;
  }

  async drain() {
    // Local expiry must not depend on database availability.
    for (const [ticket, entry] of this.local) {
      if (entry.expires <= Date.now() && !entry.clearing) {
        await entry.purge();
        this.local.delete(ticket);
      }
    }
    if (this.local.size) {
      const result = await this.pool.query<{ticket: string}>(
        'SELECT ticket FROM public.session_clear_tickets WHERE worker=$1 AND revoked AND NOT acknowledged', [this.worker]);
      for (const { ticket } of result.rows) await this.purge(ticket);
    }
    if (Date.now() >= this.nextSweep) {
      this.nextSweep = Date.now() + PRIVATE_CLEANUP_INTERVAL_MS;
      await this.pool.query('DELETE FROM public.session_clear_tickets WHERE expires_at <= now()');
    }
  }

  async clear(owner: string, caseId?: string, verifyCase?: string) {
    // A stalled connection or cleanup must not leave the caller waiting forever.
    const limit = Date.now() + this.timeoutMs;
    let timer: NodeJS.Timeout | undefined;
    try {
      return await Promise.race([
        this.clearSnapshot(owner, limit, caseId, verifyCase),
        new Promise<false>(resolve => { timer = setTimeout(() => resolve(false), this.timeoutMs); }),
      ]);
    } finally {
      clearTimeout(timer);
    }
  }

  private async clearSnapshot(owner: string, limit: number, caseId?: string, verifyCase?: string) {
    const tag = this.tag('browser', owner);
    const tickets = await this.scoped(tag, async client => {
      if (verifyCase) {
        const parent = await client.query(
          `SELECT 1 FROM public.session_clear_tickets
           WHERE owner_tag=$1 AND case_tag=$2 AND parent_case AND expires_at > now()`,
          [tag, this.tag('case', verifyCase)]);
        if (!parent.rowCount) return null;
      }
      // Never start a late snapshot after waiting for a connection or lock.
      if (Date.now() >= limit) return null;
      const result = await client.query<{ticket: string}>(
        `UPDATE public.session_clear_tickets SET revoked=true
         WHERE owner_tag=$1 AND expires_at > now()${caseId ? ' AND case_tag=$2' : ''}
         RETURNING ticket`, caseId ? [tag, this.tag('case', caseId)] : [tag]);
      return result.rows.map(row => row.ticket);
    });
    if (!tickets) return false;
    if (!tickets.length) return caseId || verifyCase ? false : 'empty' as const;
    for (const ticket of tickets) await this.purge(ticket);
    do {
      const confirmed = await this.pool.query(
        'SELECT 1 FROM public.session_clear_tickets WHERE ticket=ANY($1::uuid[]) AND acknowledged', [tickets]);
      if (confirmed.rowCount === tickets.length) return true;
      await delay(100);
    } while (Date.now() < limit);
    return false;
  }
}
