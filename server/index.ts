import { protectPrivateResponses } from './utils/private-responses';
import { browserSession } from "./utils/private-session-store";
import { requestLogger } from "./utils/request-log";
import "dotenv/config";
import { execSync } from "child_process";
import express, { type Request, Response, NextFunction } from "express";
import helmet from "helmet";
import cookieParser from "cookie-parser";
import { SessionClear } from "./utils/session-clear";
import { assertSessionClearSchema } from "./utils/session-clear-schema";
import { registerRoutes } from "./routes";
import { registerV1Routes } from "./routes-v1";
import { setupVite, serveStatic, log } from "./vite";
import { errLog, opsLog } from "./utils/dev-logger";
import { initializeCostTracker } from "./services/cost-tracker";
import { assertProductionEnv } from "./startup-checks";
import { isCrossOriginRequest } from "./middleware/csrf-check";

// Production environment guard — fail loud at startup, not silently at runtime.
//
// Both of these previously degraded quietly when unset: SESSION_SECRET fell
// back to a hardcoded dev string (letting anyone forge a session-ownership
// cookie), and missing Turnstile keys made isCaptchaRequired() return false
// (silently disabling bot protection on every AI endpoint). Either failure
// mode is a one-line log message away from going unnoticed indefinitely.
// Refusing to boot forces a misconfigured production deploy to be caught
// immediately, by whoever is deploying it, instead of discovered later.
assertProductionEnv(process.env);

const app = express();
// Trust only the first proxy hop (Replit's load balancer).
// 'true' would trust all hops, letting clients spoof X-Forwarded-For and bypass
// per-IP rate limits. '1' reads only the load balancer's addition and ignores
// any X-Forwarded-For header sent by the client itself. VPN users are unaffected —
// they appear as their VPN exit node IP regardless of this setting.
app.set('trust proxy', 1);

// Security headers with Helmet
// SECURITY: Removed 'unsafe-eval' to prevent XSS attacks via eval()
// Note: 'unsafe-inline' kept for styles due to CSS-in-JS libraries; consider nonces for production
app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      // Removed 'unsafe-eval' - React/Vite work without it
      // Development mode may need relaxed CSP; production should be strict
      // challenges.cloudflare.com is required for Turnstile CAPTCHA (script
      // loads the widget API; frame-src renders the actual challenge iframe).
      // Without both, every CAPTCHA-gated page (letter generator, chat,
      // case guidance, document summarizer, mitigation builder) silently
      // fails with "Failed to load verification" the moment real Turnstile
      // keys are configured, since the browser blocks the script/iframe
      // before it ever reaches Cloudflare.
      scriptSrc: process.env.NODE_ENV === 'development'
        ? ["'self'", "'unsafe-inline'", "'unsafe-eval'", "https://challenges.cloudflare.com"]
        : ["'self'", "'unsafe-inline'", "https://challenges.cloudflare.com"],
      styleSrc: ["'self'", "'unsafe-inline'", "https://fonts.googleapis.com"],
      fontSrc: ["'self'", "https://fonts.gstatic.com"],
      imgSrc: ["'self'", "data:", "https:", "blob:"],
      connectSrc: ["'self'", "https:", "wss:"],
      frameSrc: ["'self'", "https://challenges.cloudflare.com"],
      objectSrc: ["'none'"],
      upgradeInsecureRequests: [],
    },
  },
  crossOriginEmbedderPolicy: false, // Required for some external resources
  crossOriginOpenerPolicy: { policy: "same-origin-allow-popups" },
  referrerPolicy: { policy: "strict-origin-when-cross-origin" },
  xFrameOptions: { action: "sameorigin" },
}));

protectPrivateResponses(app);

// SECURITY: Explicit request size limits to prevent DoS attacks
app.use(SessionClear.markStart);
app.use(express.json({ limit: '1mb' }));
app.use(express.urlencoded({ extended: false, limit: '1mb' }));

// Cookie parser for attorney session management
app.use(cookieParser());

// ============================================================================
// Session middleware — establishes req.sessionID for every request so the
// guidance ownership check can bind and enforce session-scoped access control.
// Uses a named cookie ("od.sid") to avoid fingerprinting default names.
// The dev-only fallback secret below is unreachable in production — the
// startup guard above already refused to boot if SESSION_SECRET is unset.
// ============================================================================
const sessionSecret = process.env.SESSION_SECRET || 'dev-only-secret-change-in-production';
app.use(browserSession(sessionSecret, process.env.NODE_ENV === 'production'));

// ============================================================================
// SECURITY: CSRF Protection for API endpoints
// ============================================================================
// For JSON APIs, we use a combination of:
// 1. SameSite=lax cookies (first line of defense, but not sufficient alone —
//    the session cookie above IS used for auth: it backs the guidance
//    session-ownership binding, so this is not a cookie-free JSON API).
// 2. Content-Type validation for state-changing requests
// 3. Strict Origin/Referer header checking — REQUIRED, not just checked when
//    present. A request with no Origin or Referer header is rejected rather
//    than assumed same-origin; real browsers always send at least one of
//    these on state-changing requests, so a missing pair is itself a signal
//    of a forged/non-browser request, not a false positive to wave through.
app.use((req, res, next) => {
  // Only check state-changing methods
  if (['POST', 'PUT', 'DELETE', 'PATCH'].includes(req.method)) {
    const contentType = req.headers['content-type'] || '';

    // For API endpoints, require JSON content type (with exceptions for file uploads)
    if (req.path.startsWith('/api/')) {
      // Allow multipart/form-data for file upload endpoints
      const fileUploadPaths = [
        '/api/document-summary/summarize',
        '/api/attorney/document-summary/summarize',
        '/api/document-summary/batch',           // C-3: batch upload also uses multipart
        '/api/attorney/document-summary/batch',
      ];
      const isFileUpload = fileUploadPaths.some(p => req.path === p);
      
      // Allow requests with no body (e.g., DELETE), JSON, or file uploads with multipart
      const hasBody = req.headers['content-length'] && parseInt(req.headers['content-length']) > 0;

      if (hasBody && !contentType.includes('application/json') && 
          !(isFileUpload && contentType.includes('multipart/form-data'))) {
        return res.status(415).json({
          success: false,
          error: 'Content-Type must be application/json for API requests'
        });
      }

      // Check Origin/Referer header for CSRF protection.
      // In production, a state-changing API request must present an Origin
      // or Referer header whose host matches ours. Previously this only
      // checked the header when present, so a request with no Origin header
      // at all — trivial for a script or a non-browser client to produce —
      // bypassed the check entirely and relied on SameSite=lax alone.
      const origin = req.headers['origin'];
      const referer = req.headers['referer'];
      const host = req.headers['host'];

      if (process.env.NODE_ENV === 'production' && isCrossOriginRequest({ origin, referer, host })) {
        opsLog('security', 'Cross-origin request blocked');
        return res.status(403).json({
          success: false,
          error: 'Cross-origin requests not allowed'
        });
      }
    }
  }

  next();
});

// Log operational metadata only, never response bodies or user-controlled paths.
app.use(requestLogger(log));

(async () => {
  if (process.env.RELEASE_CHECK !== "true") {
    await initializeCostTracker();
  }
  registerV1Routes(app);
  let sessionClear: SessionClear | undefined;
  if (SessionClear.required()) {
    const { pool } = await import('./db');
    await assertSessionClearSchema(pool, errLog).catch(error => {
      errLog(error.message);
      process.exit(1);
    });
    sessionClear = new SessionClear(pool, sessionSecret);
  }
  const server = await registerRoutes(app, { sessionClear });
  if (sessionClear) sessionClear.installShutdown(server);

  app.use((err: any, _req: Request, res: Response, _next: NextFunction) => {
    const status = err.status || err.statusCode || 500;
    const message = err.message || "Internal Server Error";

    res.status(status).json({ message });
    errLog("Unhandled request error", err);
  });

  // importantly only setup vite in development and after
  // setting up all the other routes so the catch-all route
  // doesn't interfere with the other routes
  if (app.get("env") === "development") {
    await setupVite(app, server);
  } else {
    serveStatic(app);
  }

  // ALWAYS serve the app on the port specified in the environment variable PORT
  // Other ports are firewalled. Default to 5000 if not specified.
  // this serves both the API and the client.
  // It is the only port that is not firewalled.
  const port = parseInt(process.env.PORT || '5000', 10);

  // Free the port if a previous process is still holding it (unclean shutdown).
  // Retries up to 3 times with increasing delays to handle slow process teardown
  // (common after task-agent merges trigger a workflow restart).
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      execSync(`fuser -k ${port}/tcp`, { stdio: 'ignore' });
    } catch (_) {
      // No process holding the port — normal case, stop retrying
      break;
    }
    await new Promise(resolve => setTimeout(resolve, 800 + attempt * 400));
  }

  server.listen({
    port,
    host: "0.0.0.0",
    // SO_REUSEPORT is unsupported by Node on macOS; Replit runs on Linux.
    reusePort: process.platform === "linux",
  }, () => {
    log(`serving on port ${port}`);
  });
})();
