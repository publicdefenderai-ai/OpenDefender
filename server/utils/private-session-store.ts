import { randomBytes } from 'node:crypto';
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

// Called only with the session ID produced or verified by express-session.
export function browserDeadline(owner: string, now = Date.now()) {
  const deadline = /^od1-(\d{13})-[a-f0-9]{48}$/.exec(owner);
  return Math.min(now + PRIVATE_RECORD_TTL_MS, deadline ? Number(deadline[1]) : Infinity);
}

// express-session verifies the cookie signature before store.get. Only the
// opaque browser ID and its fixed deadline travel across processes. Never
// restore privileges or application data on a store miss.
export function browserSession(secret: string, secure: boolean) {
  const store = createPrivateSessionStore();
  const get = store.get.bind(store);
  const options = { httpOnly: true, sameSite: 'lax' as const, secure, maxAge: PRIVATE_RECORD_TTL_MS };
  store.get = (id, callback) => {
    const match = /^od1-(\d{13})-[a-f0-9]{48}$/.exec(id);
    if (!match) return callback(null, undefined);
    const privacyExpiresAt = Number(match[1]);
    const remaining = privacyExpiresAt - Date.now();
    // Tolerate a slightly faster issuer, never an already-expired identity.
    if (remaining <= 0 || remaining > PRIVATE_RECORD_TTL_MS + 60_000) return callback(null, undefined);
    const maxAge = Math.min(remaining, PRIVATE_RECORD_TTL_MS);
    get(id, (error, value) => {
      if (error || value) return callback(error, value);
      const restored = {
        privacyExpiresAt,
        cookie: Object.assign(new session.Cookie(), options, { maxAge, originalMaxAge: maxAge }),
      };
      callback(null, restored);
    });
  };
  return session({
    name: 'od.sid', secret, store, resave: false, saveUninitialized: true,
    genid(req) {
      if (req.res) req.res.locals.newBrowserSession = true;
      const deadline = Date.now() + PRIVATE_RECORD_TTL_MS;
      return 'od1-' + deadline + '-' + randomBytes(24).toString('hex');
    },
    cookie: options,
  });
}
