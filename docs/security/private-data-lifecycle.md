# Private application data lifecycle

This change removes content-bearing request logging, uses the shared local text redactor at AI input boundaries, and adds shorter application-owned retention. It does not establish production deployment identity or delete preexisting hosting/provider copies.

## Logging

Request logging accepts only method, static route template, status and elapsed time. It does not capture JSON bodies, original URL parameters or headers. Error logging emits the caller's operation label rather than exception messages, stacks or SDK payloads. Guidance parsing no longer embeds output excerpts in exceptions. Cross-origin rejection logs omit Origin/Referer values. This does not retroactively clear hosting logs.

## AI inputs

Text documents, letter generation, mitigation polishing and attorney AI sections use the same local identifier redactor as case guidance. Letter keys and values are handled inside the service. Known mitigation client names are replaced before narrative processing, and the no-added-facts guard compares against the redacted fields. Filenames are replaced with an opaque upload label; batch metadata uses generic document labels. Common contact/identifier patterns, English name detection and explicitly labelled Spanish/Chinese identifiers are tested. This is not proof that arbitrary prose is anonymous in every language.

Document follow-up questions are removed from the UI; the old HTTP endpoint returns 410 without AI processing, and the internal service rejects calls. Full extracted document text is no longer returned merely to support follow-up questions. Summary/download functionality remains. Letter and mitigation free-text fields remain available.

PNG, JPEG and WebP uploads use local text extraction before shared identifier redaction, for both single and batch summaries. The provider receives only bounded redacted text, never the image or its metadata. There is no vision fallback. Image-only PDFs still fail when selectable text cannot be extracted.

The OCR subprocess has no provider credentials, uses bundled English/Spanish/Simplified Chinese models, and writes no upload or text files. It is destroyed after each image. Input is limited to 5 MB and 12 million decoded pixels, one image process per server instance, with a 60-second kill deadline and bounded output. Animated/multipage images, decoding errors, low-confidence or insufficient text, missing models and timeout all fail closed. Confidence is an OCR readability screen, not proof of complete identifier removal. OCR and automated redaction can miss details; handwriting, diagrams and layout are not reliably represented.

`npm run build` packages the worker and local models under `dist`; `npm run dev` prepares models first. No model downloads occur during an upload. Model setup copies only public dependency assets. Before production rollout, Replit must verify this exact build's OCR behavior and memory use on its Linux hosting environment with fictional files. No production verification is claimed here. Tesseract's [local installation](https://github.com/naptha/tesseract.js/blob/master/docs/local-installation.md) and [worker API](https://github.com/naptha/tesseract.js/blob/master/docs/api.md) describe the local model path, cache control and termination options.

## Application retention

- Cases: six-hour read expiry; five-minute scheduled removal, including associated metadata.
- Feedback, consent and guidance flags: six hours; timed cleanup and read-time cleanup. Secondary consent/feedback indexes are removed with their records. Consent no longer retains an IP hash or user-agent string.
- Guidance ownership and batch metadata: six-hour expiring maps with scheduled removal. Batch metadata contains generic labels rather than original filenames. Provider batch data has a separate lifetime; deleting local metadata does not delete provider results.
- Public Express sessions: six-hour fixed deadline stored with the session, plus a five-minute store sweep. Touches do not extend the deadline.
- Attorney sessions/documents: existing one-hour lifetime retained. Audit entries now expire after one hour instead of relying only on a count cap.
- Completed guidance stays with the temporary case record. The application keeps no separate response cache. Provider prompt caching and retention are separate.
- Browser recovery answers: six-hour expiry, rejected and removed on reload; periodic checks remove expired recovery storage while the page is mounted. Browser suspension can delay client-side cleanup; active form state and user downloads are distinct from recovery storage.

Scheduled deletion depends on a running event loop. These limits provide a buffer before 24 hours, not a guarantee of secure physical memory erasure. Restart discards process-local stores. Aggregate reference data, billing/metrics and daily abuse-control counters have separate purposes; this change does not delete those datasets or weaken daily limits. Infrastructure logs/backups and AI-provider retention are not controlled by these timers.

## Public session deletion across instances

A signed `od.sid` contains an opaque random ID with a fixed deadline. A different worker can verify browser ownership without copying session privileges. Case retrieval and document batch polling still need the worker that holds the data. Deletion works from any participating worker.

Production requires the shared PostgreSQL tables in [0006_session_clear.sql](../../migrations/0006_session_clear.sql). Workers register random operation and worker IDs, keyed tags of browser and case IDs, expiry and cleanup flags. This is pseudonymous operational metadata. It excludes case contents, raw session IDs, provider IDs and documents. Case and ticket lifetimes end by the fixed deadline of the signed browser identity, at most six hours after issuance. Acknowledged tickets remain valid for retry for up to five minutes. Running workers sweep expired rows every five minutes. Suspension can delay cleanup and infrastructure backups can outlive these windows.

Registration takes a shared per-browser transaction lock or fails if a deletion snapshot holds the exclusive lock. A browser-wide clear cancels pending local registrations and records a keyed per-browser cutoff through the signed deadline, even for an empty snapshot. Workers subtract the elapsed monotonic request time from a database time sample to reject earlier operations still in middleware. Requests reaching the server before the clear are rejected as cleared, including a slow body. This conservative comparison can include a request that arrived just after the cutoff. A request still in transit when the clear finishes can arrive later as new work. Lock waits are limited to 750 ms and individual transaction statements to 1.5 seconds. A single-case delete revokes the case and its associated records. Repeating it after expiry or receipt cleanup succeeds. A known foreign case still returns 403. A browser-wide clear ignores the optional case ID and acts only on the caller’s records. Browser clear covers registered work for that browser, including pending guidance and public batch access. Later operations have their own tickets. Revoked tickets block subsequent reads. Every worker with local tickets checks for revocations once per second and acknowledges after local cleanup. Cancellation of provider work is best effort. Confirmation covers removal of the application's records and access, without implying provider deletion or physical erasure.

Workers with active tickets renew a 90-second database lease every five seconds. Each worker also counts from the start of the renewal round trip on its local monotonic clock and fences at 80 seconds, ten seconds before the database lease. A four-second heartbeat timeout permits another attempt without waiting indefinitely for an earlier connection. It checks the deadline at use and polls for expiry every second even if a database call stalls. On lease loss it fences old operations, starts local cleanup without waiting for PostgreSQL and requires a fresh worker identity. In-flight guidance reports a retryable failure (HTTP 503 or a terminal stream event) so unexpired browser recovery answers remain available. An explicit clear still ends the session.

On SIGTERM the server stops admission, attempts local cleanup and retires the worker ID, with an eight-second shutdown limit. After a crash or forced port reclamation (SIGKILL), a retry can confirm revocation once the old lease expires, up to 90 seconds later. A suspended process can retain inaccessible memory until it resumes or exits.

The caller waits up to 3.5 seconds. A live worker that has not acknowledged cleanup or an unavailable database leaves the result unconfirmed. Each failed cleanup is retried independently. A browser-wide clear with no tickets, or a request without a valid signed browser cookie, reports local cleanup only. A clock difference of up to 60 seconds at issuance is tolerated without extending the signed deadline or granting a cookie lifetime longer than six hours.

### Rollout checks

1. In an isolated environment, apply the migration before the new build. Verify that every instance uses the same writable PostgreSQL primary and session secret. A missing table blocks registrations and confirmations. The single-process release preview with its dummy database cannot exercise coordination.
2. Run `OD_TEST_PG_SOCKET=/absolute/local/socket-directory OD_TEST_PG_PORT=5432 npx vitest run tests/session-clear-postgres.test.ts` against a disposable local PostgreSQL cluster with an odprivacy role allowed to create test databases. The test creates and drops a randomly named database and uses two Node processes and synthetic data. It ignores the app's database URL.
3. Repeat both removal paths across isolated hosted workers with synthetic records before rollout. Check revoked reads, missing acknowledgements, retries and polling load. For deployment, retire all earlier workers without overlapping traffic. Previous cookies are replaced and old workers cannot participate. Keep the shared secret stable while tickets are active.

## Verification

Fictional identifiers only; provider SDK intercepted and database writes forbidden in the privacy boundary checks. Fake clocks exercise untouched-record deletion, explicit deletion, stopped-timer read expiry, metadata removal, and fixed session deadlines. Real isolated HTTP requests verify safe logging and rejection of retired questions. Browser checks cover document output/download, all letter types, mitigation entry and guidance recovery. Validation results and environment limitations are recorded in the PR. No production data, configuration or deployment changes are performed by these tests.
