import session from 'express-session';
import createMemoryStore from 'memorystore';
import { PRIVATE_RECORD_TTL_MS, PRIVATE_CLEANUP_INTERVAL_MS } from '../config/privacy-retention';

export function createPrivateSessionStore() {
  const MemoryStore = createMemoryStore(session);
  return new MemoryStore({
    checkPeriod: PRIVATE_CLEANUP_INTERVAL_MS,
    ttl: (_options, value) => {
      // Store the deadline in the session itself: touches must not extend it.
      const record = value as session.SessionData & { privacyExpiresAt?: number };
      record.privacyExpiresAt ??= Date.now() + PRIVATE_RECORD_TTL_MS;
      return Math.max(1, record.privacyExpiresAt - Date.now());
    },
  });
}
