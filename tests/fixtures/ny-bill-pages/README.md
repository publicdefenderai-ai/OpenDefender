# Official New York legislative page fixtures

Each `.html.gz` contains the complete bytes downloaded from the official URL in `manifest.json`, compressed without changing the HTML. `rawSha256`, `rawBytes` and `retrievedAt` bind the original acquisition. The manifest pins actual legislative versions and semantic comparison results; the legal source packages remain unchanged.

- Files 00–15: all 16 Assembly bill pages retained by the base including PRs 401/402.
- Files 16–39: all 24 Senate bill pages on that base, including original, amended, joint-budget, multi-block memorandum and footer-continuation layouts.
- File 40: S8944 compatibility fixture for the separate CPL amendment refresh. It is not a new reviewed baseline in this PR.

Tests exercise the exact corpus and mutations of the actual pages. Navigation, scripts and sponsor memoranda do not supply bill text; actual chamber/session/version identity, legislative text and signing evidence remain significant. The A6772A retained text omits the captured page’s terminal EXPLANATION/LBD footer. Its comparison remains a reported retained-text difference, not an assertion of a newly changed law. Eleven other current pages have incomplete retained baselines; parsing success does not make them currentness approvals.

The successful captures used default curl. An initial Senate attempt with a custom user-agent returned 403 and is not counted as a successful full monitor run. No credentials, CAPTCHA workaround or production access was used.
