# Local OCR assessment follow-up

The isolated Linux assessment of `5a3f033c3cc2bd562a8d19704678242fefa14d66` found a reproduced Chinese labelled-name redaction failure and a lockfile clean-install failure. Missing language models failed closed only after the outer 60-second timeout.

The shared redaction correction is isolated in PR365 and incorporated here. It tolerates OCR spacing in Chinese name labels, the optional connector and name characters. It does not globally remove document whitespace. The exact synthetic English, Spanish, Chinese and section-symbol image fixtures are retained under `tests/fixtures/ocr`; no real documents are included. Single and batch SDK calls are intercepted so tests can inspect the actual provider-bound payload without transmitting it.

The worker checks the three packaged model files before OCR initialization and terminates its disposable process on engine initialization errors. Missing directory, one missing model, an empty model and a corrupt model all exit without OCR text within a five-second test deadline, rather than reaching the unchanged 60-second outer safety limit. No fallback sends images to a provider.

The lockfile repair preserves every retained package version. It adds four previously absent resolution paths, removes the optional `@emnapi/wasi-threads` path, and normalizes peer flags on 28 retained paths. The repaired package manifest is unchanged. This is not a dependency-upgrade sweep.

Validation on macOS, Node 24.13.0:

- Actual clean install with npm 10.8.2, first with lifecycle scripts disabled and separately with normal lifecycle scripts: pass. The lockfile is unchanged by installation.
- Typecheck and production build: pass. Packaged worker matches the corrected source byte-for-byte; local language models are packaged by the build.
- Focused image/privacy/process/model tests: 34 passed, zero failed or skipped.
- Packaged production-worker image tests: 10 passed, zero failed or skipped. These repeat the image cases against the built worker and are not additional distinct test coverage.
- Shared redactor PR365 separately passes typecheck and all 20 privacy AI-boundary tests on main without enabling images.

These local checks do not replace Linux verification. Replit should clean-install and build the new exact PR head, then rerun the bounded OCR assessment with its fictional fixtures, intercepted single/batch provider payloads, citation checks, concurrency/recovery, model failures and Linux memory observation. The earlier Linux measurements remain evidence for the earlier candidate only. No full application or production-capacity claim is made.

No publication, production data operation, receipt change or external provider request is authorized by this work. Pattern-based redaction is not complete anonymization and does not create privilege. Image uploads remain pending review and the updated Linux check.

## Multiline labelled-name regression correction

The shared correction now accepts one line break between the Chinese name label and value, or before/after the optional 是 connector. Horizontal OCR spacing remains supported; blank paragraphs are not joined. Birth-date replacement runs before name replacement so an adjacent name cannot consume the birth-date label before its value is removed.

Before the correction, the added regression checks produced 17 failures. After it, PR365 passes all 38 shared privacy-boundary tests and typecheck. This OCR branch passes typecheck/build and all 52 focused image/privacy/process/model checks, including synchronous and batch request inspection for eight multiline variants. The lockfile, models, worker and synthetic image files are unchanged from the preceding validated revision; clean-install and packaged-worker evidence above is retained, not counted as a new run.

This is bounded labelled-name matching, not general Chinese named-entity detection. Multiple names in a list and romanized names following Chinese labels remain known pattern limitations. The updated exact PR head still needs the isolated Replit Linux check before OCR merge or rollout.
