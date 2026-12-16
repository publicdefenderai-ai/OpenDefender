# New York and Texas source comparison

This is maintenance preparation. It creates external observation artifacts, not new authority. It does not renew receipts, change retained evidence, run an importer, access a database, publish content or activate monitoring. Full state research scope and existing holds remain unchanged.

## Existing components and the gap

| Existing component | Capability reused | Missing connection supplied here |
|---|---|---|
| `scripts/source-monitor/check-availability.ts` | Official-source availability probes and receipt deadline reporting | A separate NY/TX text and inventory comparison; availability alone is not a content comparison |
| `scripts/data-review/new-york-readiness/review.mjs` | Replayed, deduplicated research inventory; bounded exact-identity Senate API collector; conflict preservation; external output boundary | Automatic discovery of supplemental source packets, affected-record accounting, repeat observations and inventory-change reports |
| NY retained navigation and its parser | Official Penal article and outside-law directory identities | Comparison of additions, removals, title changes and Penal root article membership |
| Texas compact manifest and enactment evidence | Full retained text, exact source identities, per-charge subdivisions and dependency roles | Deduplicated acquisition of chapter files and reverse dependency reports, preserving all same-number enactments |
| Texas chapter parser | Extracts adjacent repeated versions without selecting the first sibling | Moved unchanged to a pure module so the monitor does not import the manifest-writing command |
| TX completion ledger | Enumerated Penal chapters and section identities | Added/removed section and repeated-version count checks |

The existing availability monitor and its activation setting are unchanged. The new monitor does not replace the existing NY API comparison as a publication prerequisite.

## Commands

Run from a checkout with locked development dependencies installed:

```sh
node --import tsx scripts/source-monitor/ny-tx-monitor.mjs --inventory --state both
node --import tsx scripts/source-monitor/ny-tx-monitor.mjs --collect --state TX --output /absolute/new/external-directory
node --import tsx scripts/source-monitor/ny-tx-monitor.mjs --collect --state NY --output /absolute/new/external-directory
```

NY statutory collection uses `NY_SENATE_API_KEY` only from an already approved environment. Do not put credentials in commands, reports, chat or tracked files. Missing access is reported as unavailable, not silently omitted. Request URLs containing credentials are never written; credential echoes are rejected before raw responses are saved.

For later runs, add `--previous /absolute/prior-run/state.json`. The previous state is an observation record, never a replacement reviewed baseline. Wrong-scope, corrupt or unsupported observation state is rejected. `--limit N` is available for bounded checks and always reports unexamined sources; it cannot establish complete comparison. Existing directories, checkout paths and symlinks into any checkout are rejected as output destinations.

Artifacts:

- `inventory.json`: source identities, retained text versions, artifact paths and dependents.
- `raw/<sha256>`: bounded original response bytes, deduplicated per run. No generated or fetched material overwrites retained evidence.
- `report.json`: full old/new text when different, source and inventory differences, publisher metadata observations, affected records, attempted/unavailable/unexamined counts and explicit limitations.
- `state.json`: checksummed observation state for repeated-alert suppression and previous publisher metadata/document fingerprints.

Exit 0 means all selected sources were examined without a reported review condition. It is not a legal-currentness certification. Exit 1 means unavailable or unexamined sources (or a failed operation). Exit 2 means a completed collection with review conditions, including changed text, conflicting retained versions, missing document baselines or changed inventory membership. Results requiring review remain visible on every run even when duplicate notification is suppressed. Two consecutive acquisition failures trigger a persistent-failure notification; a single failure still makes the run incomplete.

## Comparison boundaries

Whitespace collapse is the only text normalization used for equality. Numbers, punctuation, negation, subdivisions and case remain significant. Titles are compared where separately retained. Raw pages and comparison texts remain available for examination.

NY publisher dates are compared with prior observations and labelled as publisher metadata. They are not independently verified substantive effective dates. The first run explicitly has no prior publisher-metadata baseline. Existing NY statutory replays are reused before collection. Supplemental records without exact binding maps use clearly labelled conservative packet associations, not invented legal-applicability findings.

Texas provisions preserve each charge ID, subdivision and dependency role. A shared definition change reaches every recorded dependent, even when the offense section itself is unchanged. Same-number enacted sections keep their discriminated source keys and compare the complete retained sibling text; no new version is automatically selected. Non-adjacent repeated anchors fail validation. Federal incorporated sources use the existing OLRC current-release resolver and strict section validator rather than polling obsolete historical URLs. Publisher release metadata is compared with the retained edition, and the release index is rechecked after collection. A changed index or failed recheck invalidates affected federal observations. Changed text or unsupported currentness remains a review failure; no historical URL is silently treated as current.

Supplemental PDFs and other sources without section or bill adapters receive raw-document observations. A retained raw hash supports a byte comparison only. An excerpt hash is never substituted for a full-document hash. Without a retained raw baseline, the report says so even after repeated identical observations. Changed document bytes require examination; no PDF extraction, judicial holding, statutory reconstruction or legal interpretation is inferred. Unsupported hosts are reported unavailable and require an explicit adapter review.

## Stable New York bill comparisons

Senate and Assembly bill pages contain per-request page furniture. Their full-page hashes remain acquisition artifacts, but they no longer determine a bill-content change. The Senate adapter validates canonical session/bill identity and binds legislative containers, including footer-leading continuations and joint budget headers. Separate sponsor-memo containers are excluded. The Assembly adapter independently binds the session and bill form fields, text/action headings, actual amendment header and nested page blocks. Both compare the exact retained version, its added/deleted legislative ranges when historically retained, and the signing-action row. It does not select a version by its position on the page. Memoranda and unrelated page furniture are not legislative text.

Numbers, negation, punctuation and case remain significant; only whitespace and HTML entity representation are normalized. A changed/missing bill version or signing date/chapter is a review condition. Conflicting retained baselines are preserved. Changes to other observed legislative versions are also reported on subsequent runs. Missing/ambiguous structure or an unsupported bill URL produces an unavailable result rather than falling back to raw-page comparison.

On the base including PRs 401 and 402, 24 Senate and 16 Assembly bill URLs use semantic comparison. The captured-page corpus yields four unchanged text/markup/signing comparisons, 35 incomplete-baseline conditions, and one retained-text difference. A6772A’s retained text omits the current page’s 116-character EXPLANATION/LBD footer; that difference is disclosed for review, not asserted to be a new legal amendment. Incomplete baselines retain excerpts, mixed text, incomplete signing evidence or no original HTML markup and remain review conditions. Text, markup and signing completeness are independent: a retained full-text change is still reported when signing evidence is absent. Repeated observations with identical extracted content do not repeat an alert merely because a Cloudflare token or navigation changed. Original response bytes are still saved outside the repository on every successful acquisition.

Blocked sites stay `unavailable`, separate from text changes. They contribute to the incomplete-run count and exit status; the existing second-consecutive-failure notification remains. This is an access limitation, not evidence that a law changed or disappeared. No challenge bypass, credentials installation or automatic fallback to unofficial authority is part of this change. The NY API credential and approved operational activation remain separate prerequisites.

## Scheduling and continued state reviews

The separate workflow can be manually dispatched after review. Its weekly schedule is disabled unless `NY_TX_SOURCE_MONITOR_ENABLED` is explicitly set to `true`. This PR does not set that variable, install a secret or dispatch a run. The workflow has read-only repository permissions, uses no production/database credential and uploads evidence artifacts rather than creating issues or changing branches.

One state packet awaiting review and one being prepared per lane remain the delivery model. New packets are picked up from retained NY research files and the TX manifest, not a hand-maintained monitor charge list. The monitor reports inventory additions/removals between observations. Substantive review, translations, integration and operational approval stay with their existing owners.

## Remaining coverage limits

This is a collector for retained evidence and enumerated navigation, not a claim that statewide change discovery is complete. In particular:

- NY outside-Penal-law sections, local law and uncodified provisions are not exhaustively enumerated by the existing inventory.
- TX outside-code and local-law discovery remains in the completion ledger. Code-universe/index observations flag changes but do not classify all new provisions.
- Newly enacted laws not yet reflected in retained sources or navigation still need legislative-session discovery. This PR does not invent a complete enactment feed or promote publisher dates to legal commencement dates.
- New judicial decisions, agency interpretations and unavailable court instructions still require research. Monitoring previously cited documents does not discover every new authority.
- No automatic receipt renewal or source approval follows from unchanged text. Separate evidence and application review remain required.

These limitations remain explicit work, rather than being hidden behind a successful collection count.

## Preparation validation

- Seven focused test files: 88 tests passed. Typecheck and production build passed. The extracted TX parser block is byte-identical to the original, and the existing importer keeps its exports.
- A read-only TX collection attempted all 596 targets using 238 network requests: 447 statutory texts unchanged, 41 chapter inventories unchanged, 92 retained document hashes unchanged, six documents without full-document baselines, and ten incorporated federal references unavailable. No targets were omitted. The exit status was 1, not a successful currentness determination.
- The ten federal references did not pass the existing current-release acquisition/identity validation. The collector preserves those failures without selecting a historical edition or updating authority.
- Three NY public-navigation probes returned HTTP 403. The Senate API credential was unavailable in the preparation environment. NY transport/parser behavior has fixture coverage; a complete live NY comparison remains outstanding in an approved keyed environment.
- A final observation-state correction, tested after the live collection, prevents a failed federal release recheck from recording a new successful observation. It changes neither source comparison nor retained evidence.
- Full application browser/regression suites were not rerun for this tooling-only change. The preparation run creates no live monitoring, receipt or production authority.

## Federal acquisition-order follow-up

The first live collection's ten federal failures exposed an ordering defect: the monitor used the initial index timestamp when validating a document acquired later. The existing authority validator intentionally requires a same-day index check at or after document acquisition. A frozen-clock fixture had masked that difference.

The monitor now selects the URL using the actual initial observation time, acquires the document, and fetches the index again before validation. It rejects an index change or failed recheck, preserves the actual document acquisition timestamp, and retains the final batch recheck. The authority validator and reviewed source package are unchanged.

Validation: 28 monitor/currentness tests pass with advancing acquisition times, changed-index rejection, unavailable post-fetch index rejection and final rollover rejection. A bounded live check of all ten federal references used 22 requests: every statutory text matched the retained baseline, and every result was `publisher_metadata_changed`. Those are review conditions, not unchanged-currentness approvals. No receipt, retained source or database was updated. This check supersedes only the ten acquisition failures; it does not repeat or replace the earlier full TX collection or the outstanding NY keyed comparison.

## Bill-adapter validation

The focused bill/monitor, camp and readiness checks passed (78 tests), and typecheck passed. Cases cover token/navigation-only changes, legal-text mutations, signing changes/removal, amendment identity, continuation pages, malformed pages, retained conflicts, incomplete baselines, observation-state round trips and blocked requests.

One newly captured official S4160A page has a different raw hash from every retained page hash but matches the retained enacted text and signing row exactly. The separate direct-monitor probe of all 22 retained Senate bill URLs returned HTTP 403; those remain unavailable. The captured-page result is not a claim that the complete automated NY run passed. No access workaround, API secret, schedule activation, receipt change or production operation was performed.

## Real-page adapter follow-up

The first adapter test covered only one successful live layout. The expanded regression corpus retains the exact compressed bytes and acquisition metadata for all 40 bill URLs on the base including PRs 401/402, plus S8944 as a compatibility fixture for the separate CPL refresh. The 41 fixture pages were fetched from the official sites on December 9, 2026 Pacific time. SHA-256 checks verify decompressed original bytes; no excerpt is called a full-page capture.

All 24 current Senate and 16 current Assembly pages parse without an unavailable parser result. Legislative text, signing rows and version lists are pinned independently of raw page tokens. Negative controls cover joint bill identities, missing original versions, wrong sessions/headers, malformed or unbound containers, lost continuations, direct text between nested Assembly page blocks, memo boundaries, missing signing evidence and meaningful text changes. Real pages are the basis of those mutations, alongside the original synthetic unit cases. The additional S8944 fixture parses as S8944; its empty retained baseline remains incomplete until the separate evidence package is integrated.

The acquisition used default curl after a custom user-agent Senate attempt returned 403. This verifies the parser against complete captured official pages, not an end-to-end keyed NY collection or a change to transport-access behavior. The API secret remains absent, scheduling remains disabled, and unavailable HTTP responses still fail closed. No source package, receipt, approval, production data or monitor setting changes.

Validation of this follow-up: 140 focused tests across five bill/monitor/readiness/camp files passed, and typecheck passed. The workflow includes the real-page corpus tests; its activation condition and schedule configuration are unchanged. Application browser/full-regression suites were not repeated for this tooling-only change.

## Independent bill-evidence boundaries

The retained URL is consistently `sourceUrl` when present, otherwise `url`. A bill header must match that URL's bill identity, including joint headers. An explicitly requested Senate amendment can contain historical versions: the report separately records the requested version, the exact retained header version and their relationship. Comparison never substitutes the requested version for a different retained version. Assembly pages retain their stricter single-amendment identity check.

Malformed auxiliary records are isolated with their artifact path and record fingerprint. Their source observation is unavailable even if another record for the same URL is valid. Invalid auxiliary hash metadata is quarantined before source merging, and other sources continue. The canonical research replay remains strict; this isolation does not suppress canonical statute-package failures. Missing or invalid URLs on recognizable retained bill texts likewise produce explicit failed observations.

Uppercase/lowercase U/INS and S/STRIKE/DEL tags, plus actual inline text-decoration styles, preserve added/deleted ranges independently of flattened words. Equivalent adjacent or nested formatting is normalized without discarding words. Malformed active ranges fail closed; redundant inactive closing tags emitted by the official Assembly printer have no effect. Historic markup is compared only where the original retained HTML has its own matching hash and matches the retained text. The new fixture captures are not promoted to historic authority. Four existing records have that evidence; plaintext-only records remain incomplete. Subsequent semantic observations include legislative ranges, so a marker-only change triggers a new alert even when the retained markup baseline is incomplete. Identical observations do not repeatedly notify.

Access-denial detection uses page-level denial headings and known challenge containers, rather than words anywhere in legal text. HTTP failures, host restrictions, response limits and bill identity/structure checks remain in force. A bill discussing “access denied” is not itself an access failure.

Validation for these boundary changes: 144 tests across six bill/monitor/readiness/camp files passed; typecheck passed. The 41-page offline corpus has four unchanged comparisons, 36 incomplete baselines (including the extra S8944 compatibility page) and the one disclosed A6772A footer difference. Original fixture bytes and acquisition hashes are unchanged. The added tests exercise marker-only changes, notification deduplication, URL-only and joint identities, independent full-text comparison, per-record error propagation, and healthy bill/statute observations alongside invalid auxiliary evidence. No live source acquisition or full application suite was repeated.

## Structured-source and retained-reference follow-up

Bill, statute and navigation observations now rely on their expected source structure and identity, without transport-level phrase classification. A missing bill container or statute/API identity is unavailable even when an error page uses an unfamiliar title. A real legislative title beginning with a denial-like word is not rejected for that wording. Raw-document observations alone use an exact denial heading plus independent challenge evidence; bounded plain-text denial messages can include a separate request-blocked/reference detail. HTTP status, redirects, size limits and incomplete HTML checks remain unchanged.

The alert fingerprint retains its original seven-field shape for sources without retained errors. Error identities are appended only when nonempty. For bills observed by the earlier raw-byte monitor, keep the prior raw/ directory alongside state.json when possible. The upgrade verifies each previous page against its digest and compares both pages using the same legislative text, amendment marks and signing rows. A bad digest fails the observation. A missing or unreadable prior page is reported as prior_page_missing or prior_page_unparseable. Incomplete baselines remain review-required, but conversion alone does not send a change notification. Differences against retained evidence or the reconstructed previous observation still notify.

After a fetch failure, the next successful observation compares with the last successful fingerprint. A failed fetch keeps that fingerprint and the previous successful evidence. The second consecutive failure still notifies. A recovery with unchanged content does not repeat an existing review alert. A changed bill still notifies on recovery.

For unstructured sources a provider denial can arrive with HTTP 200. Gateway headings accompanied by permission, reference or challenge evidence count as unavailable. Bill and statute parsers still require their expected content. Legacy sponsor memos are classified before checking legislative markers, so broken formatting in a memo cannot hide the bill text.

Nested bill versions inherit their enclosing source URL when they have no independent URL. Explicit invalid URLs and mismatched bill identities still fail. Section excerpts carrying the full document hash are references, not standalone full-text baselines: the collector resolves their text and hash against independently validated full bill evidence after collection, and an absent or mismatched parent remains unavailable.

Ordinary formatting tags can close implicitly inside legislative ranges. Closing formatting does not end an added/deleted range, while crossed or unclosed active legislative markers remain errors. The exact 41 original bill-page captures are unchanged. The separate denial fixtures retain a complete small HTTP 403 response and selected challenge-page structure with per-request script values omitted; their manifest distinguishes actual responses from synthetic HTTP 200 replays. Tests cover these responses, all retained statutory titles, legacy fingerprints, nested versions/references, and the four publisher-subdivision holds.

Scheduling remains disabled. These checks do not activate collection, change legal evidence or receipts, or authorize production operations.
