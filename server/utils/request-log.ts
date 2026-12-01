/** Only static route templates belong in logs. Never include URLs, headers or bodies. */
export function requestLogLine(method: string, route: unknown, status: number, duration: number): string {
  const safeMethod = ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS', 'HEAD'].includes(method) ? method : 'OTHER';
  const safeRoute = typeof route === 'string' && route.startsWith('/api') ? route : '/api/[unmatched]';
  return `${safeMethod} ${safeRoute} ${status} in ${Math.max(0, Math.round(duration))}ms`;
}

import type { RequestHandler } from 'express';
export function requestLogger(write: (line: string) => void): RequestHandler {
  return (req, res, next) => {
    const start = Date.now();
    res.on('finish', () => {
      if (req.path.startsWith('/api')) write(requestLogLine(req.method, req.route?.path, res.statusCode, Date.now() - start));
    });
    next();
  };
}
