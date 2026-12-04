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

## First multiline labelled-name regression correction (superseded below)

The shared correction now accepts one line break between the Chinese name label and value, or before/after the optional 是 connector. Horizontal OCR spacing remains supported; blank paragraphs are not joined. Birth-date replacement runs before name replacement so an adjacent name cannot consume the birth-date label before its value is removed.

Before the correction, the added regression checks produced 17 failures. After it, PR365 passes all 38 shared privacy-boundary tests and typecheck. This OCR branch passes typecheck/build and all 52 focused image/privacy/process/model checks, including synchronous and batch request inspection for eight multiline variants. The lockfile, models, worker and synthetic image files are unchanged from the preceding validated revision; clean-install and packaged-worker evidence above is retained, not counted as a new run.

This is bounded labelled-name matching, not general Chinese named-entity detection. Multiple names in a list and romanized names following Chinese labels remain known pattern limitations. The updated exact PR head still needs the isolated Replit Linux check before OCR merge or rollout.


## Linux form-layout correction

The Linux assessment of 470695f06cd45a725f0fbb0e8634a617fe548642 passed clean installation, production build, packaging, original language fixtures, citations, concurrency and model-failure handling, but eight additional synthetic Chinese form layouts failed privacy checks. OCR inserted blank lines between labels and values, spaces inside the birth-date label, and one bracket in a numeric date. The earlier one-line-break correction was insufficient.

All eight exact Linux text outputs and images are now retained as synthetic fixtures. The shared redactor accepts blank lines only before a complete short name-shaped field on the next nonempty line; it does not skip intervening text or normalize the document. Separate field labels and longer narrative are not treated as name prefixes by that rule. Labelled date matching accepts intra-label spacing and date punctuation observed in OCR, and still runs before names. CRLF separators cannot be split into competing alternatives, and a 300-blank-line negative control completes without changing the legal reference. Hearing dates and legal references are preserved. This does not establish general name recognition, complete anonymization or privilege. Existing list-name and romanized-name limitations remain.

The eight retained text failures reproduced before the change. The corrected shared branch passes 50 privacy-boundary tests and typecheck. The OCR branch passes 72 focused image/privacy/process/model checks, typecheck and production build. A separate run of all 18 image cases against the packaged production worker also passes; those are repeated cases, not additional distinct coverage. Both synchronous and batch SDK payloads are intercepted, with no real provider transmission.

The lockfile, worker, models and limits are unchanged from the Linux-assessed revision. That revision's clean-install and memory results remain evidence for that revision, not a new Linux run. Replit should verify the new exact head and rerun its bounded privacy/image checks. Nothing is merged or published, and no production data or receipts change.
