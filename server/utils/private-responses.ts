import type { Express } from 'express';

const protectedApps = new WeakSet<Express>();

// Register before body parsing in production and before routes in standalone apps.
export function protectPrivateResponses(app: Express) {
  if (protectedApps.has(app)) return;
  protectedApps.add(app);
  app.use([
    '/api/document-summary', '/api/attorney', '/api/legal-guidance', '/api/guidance',
    '/api/session', '/api/case-feedback', '/api/generate-letter', '/api/mitigation',
    '/api/chat', '/api/admin/guidance-flags',
  ], (_req, res, next) => {
    res.setHeader('Cache-Control', 'no-store');
    next();
  });
}
