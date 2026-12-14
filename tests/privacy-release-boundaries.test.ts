import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { BatchAccess } from '../server/utils/batch-access';
import { PRIVATE_RECORD_TTL_MS } from '../server/config/privacy-retention';
import {
  GUIDANCE_RECOVERY_STORAGE_KEY as key, RECOVERY_TTL_MS, watchRecoveryExpiry,
} from '../client/src/lib/guidance-recovery-storage';

beforeEach(() => { vi.useFakeTimers(); });
afterEach(() => {
  vi.unstubAllGlobals();
  vi.useRealTimers();
});

describe('batch result access', () => {
  it('denies missing sessions, other portals and expired grants before a provider call', async () => {
    const publicAccess = new BatchAccess(PRIVATE_RECORD_TTL_MS, vi.fn());
    const attorneyAccess = new BatchAccess(PRIVATE_RECORD_TTL_MS, vi.fn());
    const submit = vi.fn(async () => ({ batchId: 'test' }));
    const lookup = vi.fn(async () => 'synthetic result');
    expect(await publicAccess.submit(undefined, submit)).toBeNull();
    expect(submit).not.toHaveBeenCalled();
    await attorneyAccess.submit('owner', submit);
    expect(await publicAccess.poll('owner', 'test', lookup)).toBeNull();
    expect(await attorneyAccess.poll('other', 'test', lookup)).toBeNull();
    expect(await attorneyAccess.poll(undefined, 'test', lookup)).toBeNull();
    vi.setSystemTime(Date.now() + PRIVATE_RECORD_TTL_MS);
    expect(await attorneyAccess.poll('owner', 'test', lookup)).toBeNull();
    expect(lookup).not.toHaveBeenCalled();
  });

  it('never restores access after cancellation fails', async () => {
    const log = vi.spyOn(console, 'error').mockImplementation(() => {});
    try {
      const cancel = vi.fn(async () => { throw new Error('private-provider-message'); });
      const access = new BatchAccess(PRIVATE_RECORD_TTL_MS, cancel);
      await access.submit('owner', async () => ({ batchId: 'private-job' }));
      access.revoke('owner');
      const lookup = vi.fn();
      expect(await access.poll('owner', 'private-job', lookup)).toBeNull();
      expect(lookup).not.toHaveBeenCalled();
      expect(cancel).toHaveBeenCalledOnce();
      expect(log).toHaveBeenCalledOnce();
      expect(JSON.stringify(log.mock.calls)).not.toContain('private-');
    } finally {
      log.mockRestore();
    }
  });

  it('clearing while a request is in flight revokes the old grant even after resubmission', async () => {
    const cancel = vi.fn(async (_id: string) => {});
    const access = new BatchAccess(PRIVATE_RECORD_TTL_MS, cancel);
    await access.submit('owner', async () => ({ batchId: 'old' }));
    const poll = access.poll('owner', 'old', async () => 'sensitive');
    const submit = access.submit('owner', async () => ({ batchId: 'pending' }));
    access.revoke('owner');
    await access.submit('owner', async () => ({ batchId: 'new' }));
    expect(await poll).toBeNull();
    expect(await submit).toBeNull();
    expect(cancel.mock.calls).toEqual([['old'], ['pending']]);
    const lookup = vi.fn(async () => 'ok');
    expect(await access.poll('owner', 'pending', lookup)).toBeNull();
    expect(await access.poll('owner', 'old', lookup)).toBeNull();
    expect(await access.poll('owner', 'new', lookup)).toBe('ok');
    expect(lookup).toHaveBeenCalledTimes(1);
  });
});

describe('tab-wide recovery expiry', () => {
  function tab() {
    const values = new Map<string, string>();
    const win = Object.assign(new EventTarget(), {
      sessionStorage: {
        getItem: (name: string) => values.get(name) ?? null,
        removeItem: (name: string) => values.delete(name),
      },
      setTimeout, clearTimeout,
    });
    vi.stubGlobal('window', win);
    vi.stubGlobal('document', new EventTarget());
    values.set(key, JSON.stringify({
      expiresAt: Date.now() + RECOVERY_TTL_MS, guidanceTimedOut: true, pendingGuidanceData: { synthetic: true },
    }));
    return values;
  }

  it('expires idle recovery without requiring the case page to be mounted', () => {
    expect(RECOVERY_TTL_MS).toBe(PRIVATE_RECORD_TTL_MS);
    const values = tab();
    const stop = watchRecoveryExpiry();
    vi.advanceTimersByTime(RECOVERY_TTL_MS - 1);
    expect(values.has(key)).toBe(true);
    vi.advanceTimersByTime(1);
    expect(values.has(key)).toBe(false);
    stop();
  });

  it.each(['pageshow', 'visibilitychange'])('clears on %s after frozen timers', event => {
    const values = tab();
    const stop = watchRecoveryExpiry();
    vi.setSystemTime(Date.now() + RECOVERY_TTL_MS);
    (event === 'pageshow' ? window : document).dispatchEvent(new Event(event));
    expect(values.has(key)).toBe(false);
    stop();
  });
});
