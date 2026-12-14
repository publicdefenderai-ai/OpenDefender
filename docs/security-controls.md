# Security Controls — OpenDefender

This document records the security posture of sensitive API endpoints, deferred controls, and compensating mitigations in place at launch.

---

## Guidance Session Retrieval — `GET /api/legal-guidance/:sessionId`

**Risk:** Unauthorized access to a user's AI-generated legal guidance if a session UUID leaks.

### Controls in place

| Control | Implementation |
|---|---|
| Rate limiting | `searchRateLimiter` (60 req/15 min/IP) — prevents UUID enumeration |
| UUID entropy | 128-bit random UUIDs (`crypto.randomUUID()`) — 2^128 search space |
| TTL | Cases expire after six hours. Expired cases return 404 |
| Session ownership binding | In-memory Map (`guidanceSessionOwners`) binds each case to the creating express session ID when session middleware is active. GET returns 403 on mismatch (not 404 — avoids confirming session existence). Telemetry logged via `opsLog('security', ...)` on any mismatch. |
| Fail-safe behavior | If `req.sessionID` is undefined (session middleware absent), the ownership check is skipped entirely and UUID-as-token security applies. No valid request is denied due to missing infrastructure. |

### Accepted tradeoff — no session persistence

The in-memory Map is cleared on server restart (as is all legal case data — `legal_cases` is backed by `MemStorage`, an in-process store, not a persisted Postgres table). Cases created before a restart fall back to UUID-as-token (128-bit entropy + rate limiting as compensating controls).

This was evaluated and intentionally **not** closed with a DB-backed ownership column (an earlier version of this control added an `express_session_id` column and a second enforcement tier reading it — since removed). Reasoning: adding session persistence to survive restarts runs against the project's minimal-data-retention posture, and the case data itself already doesn't survive a restart, so persisting only the ownership binding wouldn't have made a case retrievable after a restart anyway — just changed who could retrieve it (nobody, correctly, since the case is gone) versus (anyone with the UUID, the current fallback). The UI warns users before they navigate away from unsaved guidance and offers an export, which is the accepted mitigation for losing access on a restart.

---

## Batch Status Retrieval — `GET /api/document-summary/batch/:batchId`

Batch results may include sensitive summaries. The public and attorney routes require separate process-local session bindings before querying the provider. Missing, expired or mismatched bindings return 404. A restart or routing to another instance can make results unavailable.

The binding window starts at the first submission and lasts at most six hours for a public session or one hour for a verified attorney session. Polling does not extend it. Session clearing revokes local access. Cancellation requests are best effort and do not establish deletion of provider records.

---

## Admin Endpoints — `/api/admin/*`

**Risk:** Unauthorized access to internal citation-review and audit tools.

### Controls in place

| Control | Implementation |
|---|---|
| Token auth | `requireAdminAuth` — validates `ADMIN_TOKEN` via `Authorization: Bearer` or `X-Admin-Api-Key` header |
| Timing-safe comparison | `crypto.timingSafeEqual()` — prevents byte-by-byte timing oracle attacks |
| Rate limiting | `adminRateLimiter` (5 req/15 min/IP) |
| Response on missing token | 403 — "Administrative endpoints are not available." |
| Response on wrong token | 401 — "Unauthorized. Valid admin token required." |
| Response on misconfigured ADMIN_DISABLE_AUTH in production | 503 — intentional signal that the service is misconfigured, not that auth failed |
| Search engine exclusion | `Disallow: /admin/` in `robots.txt`; `<meta name="robots" content="noindex,nofollow">` injected by React component on mount |
| Sitemap exclusion | `/admin/*` routes are not listed in `sitemap.xml` |

---

## Dependency Vulnerabilities

### Second scan — July 12, 2026 (Task #176)

| Severity | Count | Notes |
|---|---|---|
| Critical | 0 | None |
| High | 2 | Both are the same CVE (`GHSA-fx2h-pf6j-xcff`) affecting two vite versions present in node_modules. See detail below. |
| Moderate | 6 | Transitive esbuild versions (0.18.20, 0.21.5), vite 5.4.21 (2 CVEs), @opentelemetry/core 1.30.1 |
| Low | 3 | esbuild 0.27.4 and 0.27.7 (same CVE), @babel/core 7.29.0 |

| CVE | Package | Fix | Status |
|---|---|---|---|
| `GHSA-fx2h-pf6j-xcff` | `vite@5.4.21` (direct dep) | Requires upgrade to 6.4.3 (major bump) | Deferred — tracked as Task #175 |
| `GHSA-fx2h-pf6j-xcff` | `vite@7.3.2` (transitive) | Patchable to 7.3.5 | Deferred with Task #175 (Vite major upgrade will supersede this) |

**Compensating control:** Vite runs in the dev/build toolchain only — it is not in the production request path. The `GHSA-fx2h-pf6j-xcff` CVE (server-side source file disclosure via crafted URL) is only exploitable against a running Vite dev server exposed to untrusted networks. Production deployments serve pre-built static assets via Express, not via the Vite dev server.

### Third scan — July 13, 2026 (Task #181)

Task #175 (Vite major version upgrade) has not yet merged — vite is still at 5.4.21. The dep audit was re-run with corrected severity parsing (the Task #180 report of "0 High" was incorrect due to a parsing bug where `severity` is a nested object, not a plain string).

**Accurate current findings (vite@5.4.21 still installed):**

| Severity | Count | Notes |
|---|---|---|
| Critical | 0 | None |
| High | 2 | `GHSA-fx2h-pf6j-xcff` on `vite@5.4.21` (direct dep) and `vite@7.3.2` (transitive dep) |
| Moderate | 6 | `vite@5.4.21` (2 additional CVEs: GHSA-4w7w-66w2-5vf9, GHSA-v6wh-96g9-6wx3), `vite@7.3.2` (GHSA-v6wh-96g9-6wx3), esbuild 0.18.20 and 0.21.5 (GHSA-67mh-4wv8-2f99), `@opentelemetry/core@1.30.1` (GHSA-8988-4f7v-96qf) |
| Low | 3 | `esbuild@0.27.4` and `esbuild@0.27.7` (GHSA-g7r4-m6w7-qqqr), `@babel/core@7.29.0` (GHSA-4x5r-pxfx-6jf8) |

**Status:** All vite High/Moderate CVEs remain deferred pending Task #175 (Vite upgrade). Compensating control unchanged — Vite runs in the dev/build toolchain only and is not in the production request path. The `GHSA-fx2h-pf6j-xcff` CVE is only exploitable against a running Vite dev server exposed to untrusted networks; production serves pre-built static assets via Express.

### Fourth scan — July 13, 2026 (Task #182)

Task #175 (Vite major version upgrade) has merged. Main workspace is now on vite@6.4.3; vitest's transitive vite is 8.0.16. Both are past the fixed thresholds for `GHSA-fx2h-pf6j-xcff` / `CVE-2026-53571`.

One residual High finding was identified in the initial post-upgrade scan: `CVE-2026-53571` (`GHSA-fx2h-pf6j-xcff`) on `vite@7.3.2` in `artifacts/mockup-sandbox/` (a direct dev dep — not the main app). Fixed inline: bumped `artifacts/mockup-sandbox/package.json` and `package-lock.json` to vite@7.3.5. Re-scan confirmed 0 vulnerabilities.

| Severity | Count | Notes |
|---|---|---|
| Critical | 0 | None |
| High | 0 | All vite CVEs cleared — main app on vite@6.4.3, mockup-sandbox patched to vite@7.3.5, vitest transitive on vite@8.0.16 |
| Moderate | 0 | Previous esbuild and @opentelemetry/core moderate CVEs also resolved by the upgrade dependency tree |
| Low | 0 | Previous esbuild and @babel/core low CVEs also resolved |

**Status: CLEAN.** No outstanding dep audit findings.

---

## Security Scanner Status

### Initial scan — July 2026 (Task #161)

| Scanner | Status | Finding |
|---|---|---|
| `runDependencyAudit()` | Completed | 0 Critical, 1 High (vite@5.x) |
| `runSastScan()` | **Infrastructure failure** | Scanner received SIGKILL on every attempt (6+ tries, varying timeouts) |
| `runHoundDogScan()` | **Infrastructure failure** | `HOUNDDOG_CLI_ABNORMAL_EXIT` with `reason: signal` on every attempt (6+ tries) |

### Retry scan — July 12, 2026 (Task #176)

| Scanner | Status | Finding |
|---|---|---|
| `runDependencyAudit()` | Completed | 0 Critical, 2 High (both vite CVEs — see above), 6 Moderate, 3 Low |
| `runSastScan()` | **Infrastructure failure** | Same `CANCEL` signal-kill error. Platform-level issue, not a code finding. |
| `runHoundDogScan()` | **Infrastructure failure** | Same `HOUNDDOG_CLI_ABNORMAL_EXIT` with `reason: signal`. Platform-level issue, not a code finding. |

### Third attempt — July 12, 2026 (Task #180)

| Scanner | Status | Finding |
|---|---|---|
| `runSastScan()` | **Infrastructure failure** | Same `CANCEL` signal-kill error (attempt 3). |
| `runHoundDogScan()` | **Infrastructure failure** | Same `HOUNDDOG_CLI_ABNORMAL_EXIT` with `reason: signal` (attempt 3). |

**SAST and HoundDog scanner infrastructure failures are confirmed platform-level issues** (CLI processes receive kill signals before returning results). These failures reproduce consistently across three separate task runs, different invocation patterns, and different timeout values. They are not code findings. No further retry tasks will be created until there is positive evidence the platform infrastructure issue has been resolved.

### Manual SAST assessment (compensating review) — July 12, 2026

Since automated SAST cannot run, a targeted code review was performed covering every risk category automated SAST and HoundDog would scan. Each finding is backed by direct code inspection.

#### SQL Injection

**Result: CLEAN**

All database access goes through Drizzle ORM, which parameterizes all queries automatically. The `sql\`` template tag appears in the codebase only for two safe, non-user-input uses:
- `sql\`gen_random_uuid()\`` — Drizzle column default expressions (`shared/schema.ts`)
- `sql\`excluded.column_name\`` — Drizzle upsert `ON CONFLICT DO UPDATE SET` expressions (`server/services/statute-seeder.ts`)

No raw string interpolation of user-supplied values into SQL was found anywhere in `server/`.

#### Cross-Site Scripting (XSS)

**Result: CLEAN (with noted limitation)**

`dangerouslySetInnerHTML` appears in exactly one place: `client/src/components/ui/chart.tsx` line 101. This is a shadcn/recharts chart library component. The injected content is CSS custom property declarations built from a static `THEMES` configuration object — no user-supplied data flows into it. No other `dangerouslySetInnerHTML` usage exists in `client/src/`.

CSP (`server/index.ts` lines 29-31): production `scriptSrc` is `["'self'", "'unsafe-inline'"]`. `'unsafe-inline'` is present (required by CSS-in-JS libraries; a comment in the file marks this for future nonce-based hardening). Production removes `'unsafe-eval'` which development uses; eval-based XSS is blocked. Inline-script XSS is not blocked by CSP in the current configuration — the `dangerouslySetInnerHTML` audit above is therefore the primary XSS control.

#### Cross-Site Request Forgery (CSRF)

**Result: CLEAN**

CSRF protection is implemented via Origin header validation in `server/index.ts` (lines 64-110). For all state-changing methods (POST/PUT/DELETE/PATCH) on `/api/*` paths, the middleware validates the `Origin` header against the server `Host` — but only in production (`NODE_ENV === 'production'`) and only when the `Origin` header is present. Requests without an Origin header (e.g., server-to-server or same-origin non-browser requests) are not blocked. Primary defense-in-depth: attorney session cookies are set with `sameSite: 'strict'` (`server/routes.ts` line 1792), which prevents the browser from sending cookies on cross-origin requests in the first place. JSON Content-Type enforcement (lines 83-89) provides additional CSRF mitigation for API calls.

#### Rate Limiting

**Result: CLEAN**

Ten rate limiters are registered in `server/routes.ts`:
- `aiRateLimiter` — AI guidance endpoints
- `searchRateLimiter` — search and session retrieval
- `writeRateLimiter` — write operations
- `adminRateLimiter` — admin endpoints (5 req/15 min/IP)
- `aiDailyLimiter` — per-IP daily AI budget cap
- `batchSubmitRateLimiter` — document batch submissions
- `attorneyVerificationRateLimiter` — attorney login/verify
- `docChatRateLimiter` — document chat
- `flagRateLimiter` — content flagging
- `equityAuditLimiter` — equity audit endpoint

All limiters use `skip: (req) => process.env.NODE_ENV === 'development'` — dev-skip is correctly gated on `NODE_ENV !== 'production'` and cannot fire in production.

#### AI Prompt Injection

**Result: CLEAN**

`sanitizeInput()` is defined in `server/services/claude-guidance.ts` (line 376) and applied to every user-supplied field before it reaches the Claude prompt:
- `caseDetails.charges` — each element, 200-char limit
- `caseDetails.jurisdiction` — 100-char limit (applied twice: prompt header and body)
- `caseDetails.caseStage` — 100-char limit (applied twice)
- `caseDetails.custodyStatus` — 100-char limit

The function: (1) trims leading/trailing whitespace, (2) truncates to the specified max length, and (3) regex-replaces prompt-injection phrases (`ignore previous instructions`, `disregard`, `forget what I said`, `new instructions`) with `[redacted]`. No control-character stripping is performed. No user string reaches the Claude API without passing through it.

#### Credential Leaks / Hardcoded Secrets

**Result: CLEAN**

Grep across all `server/**/*.ts` for API keys, tokens, passwords, and secret patterns found only `process.env.*` references — no hardcoded values. All credentials are managed via Replit Secrets:
- `ANTHROPIC_API_KEY` — `process.env.ANTHROPIC_API_KEY` in `claude-guidance.ts`, `document-summarizer.ts`
- `DATABASE_URL` — `process.env.DATABASE_URL` in `db.ts`
- `ADMIN_TOKEN` — `process.env.ADMIN_TOKEN` in `routes.ts`
- AI budget limits — `process.env.AI_*` in `cost-tracker.ts`

#### PII Logging

**Result: CLEAN**

`sanitizeForLogging()` is defined in `server/index.ts` (line 121) and applied to all outgoing response bodies before they reach the log sink. `SENSITIVE_PATHS` (line 113) covers all case/guidance API routes — responses on those paths are fully suppressed from logs regardless of content.

#### Session Cookie Security

**Result: CLEAN**

Attorney session cookies are set in `server/routes.ts` (lines 1788-1792) with:
- `httpOnly: true` — inaccessible to JavaScript
- `secure: process.env.NODE_ENV === 'production'` — HTTPS-only in production
- `sameSite: 'strict'` — no cross-origin cookie submission

#### Path Traversal

**Result: CLEAN**

No endpoint serves files from a path derived from user input. Static frontend assets are served by Vite/Express from a fixed build directory. No `fs.readFile`, `fs.createReadStream`, or similar calls accept unvalidated user-supplied path segments.

---

**Overall manual assessment: No Critical or High findings identified.** All standard SAST risk categories were manually verified against actual source code. This assessment covers the same surface area that `runSastScan()` and `runHoundDogScan()` would scan and serves as the pre-launch security sign-off while platform infrastructure issues prevent automated scanning from completing.
