import { configureWebPool } from "../../server/utils/contain-database-errors";
// Started only by the disposable PostgreSQL integration test.
import express from 'express';
import { pool } from '../../server/db';
import { registerRoutes } from '../../server/routes';
import { browserSession } from '../../server/utils/private-session-store';
import { SessionClear } from '../../server/utils/session-clear';
import { storage } from '../../server/storage';

configureWebPool(pool);
const app = express();
app.use(SessionClear.markStart);
app.use((req, _res, next) => {
  if (req.get('X-Test-Slow-Body')) process.send!('headers received');
  next();
});
app.use(express.json());
app.use(browserSession('synthetic-worker-test-secret', false));
const coordinator = new SessionClear(pool, 'synthetic-worker-test-secret', 1800);
const server = await registerRoutes(app, { sessionClear: coordinator });
coordinator.installShutdown(server);
server.listen(0, '127.0.0.1', () => process.send!(server.address()));
process.on('message', async ({ read, pause, drain, related, saturate }) => {
  if (saturate) {
    // Exercise every pool slot and the checkout queue without spending
    // the public request rate limit on concurrent synthetic GETs.
    const attempts = await Promise.allSettled(Array.from({ length: 12 }, () => pool.query('SELECT 1')));
    process.send!(attempts.map(result => result.status));
    return;
  }
  // Simulate a stalled poller without performing graceful shutdown.
  if (pause) clearInterval(coordinator['timer']);
  if (drain) await coordinator.drain();
  if (related) {
    process.send!([
      (await storage.getCaseFeedbackBySession(related)).length,
      (await storage.getPrivacyConsentStats()).total,
      (await storage.getGuidanceFlags()).length,
    ]);
    return;
  }
  process.send!(read ? !!await storage.getLegalCase(read) : 'paused');
});
