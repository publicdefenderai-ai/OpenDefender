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

## Verification

Fictional identifiers only; provider SDK intercepted and database writes forbidden in the privacy boundary checks. Fake clocks exercise untouched-record deletion, explicit deletion, stopped-timer read expiry, metadata removal, and fixed session deadlines. Real isolated HTTP requests verify safe logging and rejection of retired questions. Browser checks cover document output/download, all letter types, mitigation entry and guidance recovery. Validation results and environment limitations are recorded in the PR. No production data, configuration or deployment changes are performed by these tests.
