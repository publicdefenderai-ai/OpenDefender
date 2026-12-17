# New York candidate API comparison and publication prerequisites

This tool consolidates the merged New York research packets into **one read-only acquisition/comparison step**. It does not make New York content publication-ready, replace the API-only runtime authority path, renew receipts or change eligibility. The runtime placeholder holds and all legal-source holds remain unchanged.

The current dry inventory replays **eighteen research packets: 192 mappings, 13 consequence statements and 35 recorded held applications**, against **126 unique statutory keys**. It also replays the property ownership dependency profile and six qualification profiles. There are 126 retained versions and no same-key content conflicts in this revision. These are research counts, not live choices or 192 distinct offenses. Publication-ready count remains zero.

The six qualification profiles carry exact informational copy (including claim-of-right and optional intent-inference limits), the narrow 2019 misdemeanor imprisonment chronology, all three merged property/trespass instruction packets, and the religious-property incorporation/application qualification. Each qualification attaches to its existing ID and section with its subdivision/application intact. Three supplemental qualification holds, two camp applications and the railroad-purpose gloss, are displayed separately from the original 35 recorded held applications. Neither set is erased or represented as three new charges. Registration's 13 consequence statements are identified as supplied research; application review and product integration remain pending.

## What it does

- Discovers the committed `new-york-*` research folders with candidate-review artifacts and replays each packet against its local evidence before acquisition. A changed or unrecognized packet fails instead of being silently omitted.
- Records exact packet/source-file hashes, each row's subdivision and unresolved requirements, explicit holds, and retained legal limitations. It does not collapse a section into a single cleared label.
- Deduplicates repeated statutory identities without discarding acquisition occurrences. Every distinct retained text hash remains visible, and differing titles are retained even when the body hashes match. Same-key/different-text evidence is flagged, even if the API happens to match one version; the tool does not choose a preferred version.
- Fetches each unique identity once from the fixed official Senate API host, with exact law/section response checks, redirects refused, a 15-second timeout, a 2 MB body limit, serial requests spaced by 550 ms, and **no automatic retries**.
- Compares exact text and then whitespace-only normalization. Punctuation, numbers, case and negation are never normalized away. A title difference is separately flagged.
- Writes only a new external candidate directory. Output inside any Git checkout, an existing directory or a symlink into a checkout is rejected. No seed-capable importer, database module, runtime manifest or receipt writer is imported.

Credentials come only from the existing `NY_SENATE_API_KEY` environment setting. No key argument is accepted by the CLI. Credential-bearing request URLs, response errors and arbitrary API metadata are not logged or written; an echoed key in text/title is rejected. Acquisition failures produce no completed candidate artifact set. A partially written directory from an interrupted process must not be treated as a completed comparison: all three files and exact counts/hashes below must be verified before use.

## Dry inventory, no credential needed

```sh
node scripts/data-review/new-york-readiness/review.mjs --inventory
```

This prints a derived inventory. There is no manually maintained frozen count file to update for each batch. Future research packets must expose the existing replay contract; malformed or mismatched artifacts stop the inventory.

The property-hold follow-up is included by discovery. Its prior-hold dispositions remain displayed alongside the original frozen holds rather than erasing history. `heldApplications` counts recorded applications, not distinct charges or an automatically reduced unresolved total. Source versions and original acquisition times are reused unchanged. Before acquisition, pin the chosen revision and review its derived scope; an older comparison inventory hash does not cover newly integrated qualification artifacts.

## Candidate acquisition in an approved environment

A presence-only check found no Senate API key in the local process; no secret values or environment files were inspected. Use an already approved credential environment if available. Do not paste a key into chat, place it in a command argument or create a new production credential arrangement for this task.

```sh
node scripts/data-review/new-york-readiness/review.mjs --collect /tmp/ny-api-candidate-UNIQUE
```

The parent directory must already exist; the final directory must not. Substitute a fresh unique directory name. Output:

- `inventory.json`: exact research scope, artifact hashes, held applications and prerequisite status.
- `api-candidate.json`: one official API response per unique statutory identity, body hashes, actual retrieval times and allowlisted publisher date metadata.
- `comparison.json`: completed counts and per-retained-version comparisons, bound to the inventory hash.

Exit 0 means all API texts/titles matched exactly or through whitespace-only normalization. Exit 2 means acquisition completed but at least one substantive/title difference or retained-version conflict requires review. Exit 1 means the operation did not complete. **None of these exits approves legal dates, receipts, publication or imports.** Publisher API dates remain metadata, not independently established commencement dates.

## Remaining launch requirements

An API match only addresses the source-comparison step. Each row remains blocked for applicable amendment/offense-date chronology, judicial/CJI limits, exact legacy-ID/citation reconciliation, informational wording, honest translations and selector/saved-guidance/print/export tests.

Specific remaining issues must stay visible:

- Specialized assault dependencies and statutory defenses; institutional sexual-consent applications; contempt speech/jury-procedure limits; religious-corporation qualification; and the duplicate-number property/persistent-offender question.
- Sexual-misconduct consequences: retained **Correction Law 168-A(2)(a)(i) explicitly includes 130.20 convictions and attempts**. The inventory binds that retained definition as evidence for an unresolved registration prerequisite. The separate registration packet supplies bounded duration, risk, duty and exemption research; its stated limits, historical applicability and product integration still require review. A successful API comparison cannot remove this requirement.
- First-pass informational replacement copy is now replayed and attached, including the qualified claim-of-right defense and optional intent inference. Language review and replacing the complete runtime `urgentActions` arrays remain pending. No instruction to take a particular legal action is approved by a matching statute hash.
- The three New York placeholder identities remain withheld; no automatic substitution, identity approval or full-state accuracy claim follows from this tool.

The next milestone is completing the applicable prerequisites and product integration for each reviewed family. A partial release does not remove any remaining state scope; unsupported branches and unresolved applications remain explicitly tracked.

## Replit handoff after this PR is approved

Pin the approved commit. Run the dry inventory and report its exact packet/source hashes and counts. If an existing approved Senate API environment is available, run the candidate-only collection to a new external directory and return the three files privately with exit status and a concise list of differences/conflicts. If no approved API access is available, report that single access blocker; do not request credentials in chat or change database settings.

Do not run the New York importer, seed commands, migrations, receipt issuance/activation, monitoring or publication. Do not modify source evidence, normalize away differences or treat this comparison as substantive approval. No production database access is needed. Avoid repeating completed unchanged tests; investigate only actual differences or acquisition failures.

## Validation

```sh
npx vitest run tests/new-york-readiness.test.ts
npm run check
node scripts/data-review/new-york-readiness/review.mjs --inventory
```

Original collector validation: 15 focused fixture tests passed; TypeScript exited 0 and the dry inventory completed without API access. Fixture tests cover deduplication, conflicting retained versions, whitespace-only comparison, exact API identities, credential redaction/echo rejection, response limits, directory/symlink boundaries, no-key handling and no completed artifacts on failure. Fixtures do not establish actual API access or live production accuracy.

## Bounded first-publication prerequisite view

The same collector now supports a four-identity view. It replays the first-pass candidate, informational-copy qualifications, misdemeanor imprisonment chronology and merged mischief/trespass instructions before generating an inventory. Each evidence/copy/enactment/instruction artifact and replay module has its actual file hash recorded. Presence or successful replay does not clear legal review.

```
node scripts/data-review/new-york-readiness/review.mjs --first-publication-inventory
node scripts/data-review/new-york-readiness/review.mjs --collect-first-publication /tmp/ny-first-candidate-UNIQUE
```

The bounded view compares **20 unique statutory keys for four existing identities**, including the ownership definition and the §155.30 and §155.40 boundaries. It retains every text version and occurrence of those keys from the full research inventory; conflicts are not hidden by choosing the first-pass version. The broader packet list remains provenance context, not four-identity publication coverage. Publication-ready count remains zero. No actual API collection was performed locally.

| Identity | Research supplied | Still unresolved |
|---|---|---|
| `ny-petit-larceny` | §155.25 with applicable definitions and judicially qualified claim of right | Theory-specific application/instructions, higher-degree selection, applicable chronology and common integration requirements |
| `ny-criminal-possession-of-stolen-property` | §165.40 knowledge and either intent, with optional §165.55(1) intent inference | [Additional inference application](#stolen-property-inferences), higher-degree selection, applicable chronology and common integration requirements |
| `ny-vandalism` | §145.00(1)–(4), including abandoned-building certification qualification | Applicable chronology, certification facts, translation review and product integration; parent cannot be installed wholesale |
| `ny-trespass-after-warning` | §140.10(a)–(g) with distinct school, camp, housing and railroad applications | Camp instruction/regulatory applicability, railroad-purpose gloss, chronology, identity/citation reconciliation and product integration |

This is research accounting, not product scope approval, permission to narrow a live charge silently, or authorization to reuse a saved legacy selection. Product labels, precise explanations and reselection behavior must be reviewed together. PR332 and PR334 are now actually replayed and incorporated into both full and bounded accounting. Their camp and railroad qualifications remain held; merge status does not clear them. Original packet requirements remain as historical scoped context alongside the newer qualifications, not as a claim that later work never happened.

The bounded view's `holds` array contains no separate held-alternative rows; subdivision qualifications and unresolved publication prerequisites are expressly retained in records, `qualificationHolds` and the prerequisite block. This does not remove any existing hold. The 2019 chronology establishes the imprisonment amendment chain, not all offense or dependency dates. Source API equality does not establish legal applicability, translation quality, or live availability.

### Exact next handoff

After review, pin the approved commit and run `--first-publication-inventory`. If an already approved Senate API environment exists, run `--collect-first-publication` once to a new external directory and return its three files with exact inventory hash, exit code and actual differences. The existing collector's credential redaction, source identity checks, output restrictions, timeouts and no-retry policy apply unchanged. Do not repeat the full-state acquisition merely to answer this four-identity question. If access is unavailable, report that single blocker without seeking credentials in chat or changing production settings.

Once the comparison is reviewed, the next work is a separate, bounded product-integration draft with language review and selector, restored-screen, print and PDF tests. No importer, receipt issuance, activation, database operation or publication is authorized by these commands. Neither draft research availability nor successful API comparison is a live restoration count.


## Qualification integration validation and delivery

This integration is stacked on the property ownership prerequisite (#341); that dependency must merge first. It introduces no new statutory acquisitions, offense records, runtime content or receipt changes. Five existing qualification packets are replayed and their exact artifact hashes recorded. Every referenced retained statute version and excerpt span must match the full comparison sources. The full inventory remains the default; the four-ID view is only an optional acquisition checkpoint and does not define completed statewide scope.

Preparation began December 1, 2026 Pacific. Review-ready time is recorded by the draft PR; subsequent review, integration and live dates are not yet known. At that integration revision, reuse covered all 92 distinct source versions already exist in the parent inventory; five previously prepared qualification profiles are integrated without reacquisition. No new independent offense mapping is claimed.

Validation for this integration: 35 tests across four files passed; typecheck passed. Both full and bounded offline inventories completed. Tests independently enumerate all four mischief and seven trespass subdivisions, retain the separate camp applications and railroad hold, preserve the qualified burden/inference language and narrow chronology, and reject missing or replaced statute versions and shifted evidence spans. No API key or live source comparison was used, and no browser or production verification is claimed.

## Withheld property presentation rehearsal

The candidate-only compiler assembles the four existing property identities into concrete presentation fields rather than another readiness summary. It replays the full collector and original first-pass candidate, then combines exact proposed citations, conduct and ordinary penalty text, informational replacements, subdivision-specific instruction qualifications, ownership qualifications, and unchanged holds. It has no runtime import, database access or receipt writer.

```sh
node scripts/data-review/new-york-property-preview/review.mjs --check
node scripts/data-review/new-york-property-preview/review.mjs --json > /tmp/ny-property-preview.json
node scripts/data-review/new-york-property-preview/review.mjs --html > /tmp/ny-property-preview.html
```

All three modes write only standard output. The HTML is a local research preview, not a site route; every identity is expressly withheld from runtime use. `validate(packet)` rejects any deviation from freshly replayed candidate inputs. A rendered preview or successful validation is not publication approval, source freshness or API verification.

NY-P09 supplies 71 presentation fields in each of English, Spanish and Simplified Chinese. These cover four titles, four conduct summaries, four ordinary penalty summaries, 16 chronology applications, nine information items, 13 instruction applications, four ownership qualifications and 17 subdivision labels. Field counts include repeated applications of shared rules. All copy remains a candidate. All 142 Spanish and Chinese fields are draft translations pending independent review. Original evidence and technical hold details remain in English. The renderer marks English fallbacks explicitly. Missing drafts in this defined scope stop compilation.

Each input hash covers one original record with its evidence, scopes, flags and source text. A hold change on a covered record intentionally requires checking the drafts again before updating that record’s source pin in `language.mjs`. A separate hash covers the language layer, including labels. The preview preserves original qualifications and source spans in the evidence while replacing editorial notes in reader-facing text. It never imports legacy `urgentActions` or confirms a prior saved selection. The proposed §140.10 citation remains offline.

Primary cross-checks for this language layer include [larceny](https://www.nysenate.gov/legislation/laws/PEN/155.25), [its definition](https://www.nysenate.gov/legislation/laws/PEN/155.05), [possession](https://www.nysenate.gov/legislation/laws/PEN/165.40), [presumptions](https://www.nysenate.gov/legislation/laws/PEN/165.55), [mischief](https://www.nysenate.gov/legislation/laws/PEN/145.00), [ownership](https://www.nysenate.gov/legislation/laws/PEN/145.13), [trespass](https://www.nysenate.gov/legislation/laws/PEN/140.10), [entry and permission](https://www.nysenate.gov/legislation/laws/PEN/140.00), [camp definitions](https://www.nysenate.gov/legislation/laws/PBH/1392), [misdemeanor terms](https://www.nysenate.gov/legislation/laws/PEN/70.15), [fines](https://www.nysenate.gov/legislation/laws/PEN/80.05) and [gain](https://www.nysenate.gov/legislation/laws/PEN/80.00). These links supplement the retained research and do not renew any source record.

All four mischief subdivisions and seven trespass subdivisions remain represented. The two camp applications stay distinct from school applications and retain their instruction/regulatory holds. The railroad-purpose gloss remains held. The ownership definition does not remove the separate no-right/reasonable-ground requirements. Ordinary penalties are not a determination of special sentencing, including the unresolved duplicate-number deed prior-conviction application. Nothing removes that issue from statewide scope.

This is preparation for a later tested product integration. API comparison, applicable dates, remaining judicial/application questions, language review, exact reselection behavior and all actual selector/saved-screen/print/PDF paths remain required. The [state ledger](state-completion/new-york.md) tracks the full inventory beyond these four identities.

Preparation began December 2, 2026 Pacific on main `e06b8d1797417497f38e8e3ae2f00bf47eab08cd`. At the original preview revision, 92 statutory versions and merged qualification artifacts were reused without reacquisition. No new offense mappings or resolved legal holds are claimed. Ready-for-review is recorded by the draft PR; integration and live verification have not occurred.

Original preview verification: 19 focused tests across three files passed; typecheck passed. Applicable chronology statements are included as exact text/evidence, not merely statement IDs, and appear in the HTML with fallback labels where untranslated. Tests also require nonempty text in every language, retain every subdivision and hold, reject changed citations and injected imperative arrays, and escape HTML content. No live browser route, production source comparison, receipt or database operation was exercised.


## Healthcare-assault follow-ups

Three research mappings now supply the previously held applications of PEN §120.05(3-c), (11-c) and (13). They retain distinct intent, worker, facility and confinement predicates. Five newly retained definition sections supplement 16 unchanged sources; two signed 2015 enactments establish November 1, 2016 commencement. At that follow-up revision, the full inventory contained 10 packets, 118 mappings, 13 consequence statements, 35 original held applications and 97 statutory keys/versions. Original holds remain visible with linked research follow-ups, not silently removed. No other specialized assault branch is cleared. See [the bounded packet](new-york-healthcare-assault.md) for source limitations and remaining publication prerequisites.


## Social-services and NYCHA assault follow-ups

Six separately mapped alternatives now supply four original held subdivisions: §120.05(3-a), (11-a), (3-b) and (11-b). Distinct intent, investigation/public-assistance, actor and location predicates remain separate. At that follow-up revision, the full inventory contained 11 packets, 124 mappings, 13 consequence statements, 35 original held applications and 100 statutory keys/versions. The original holds retain links to research follow-ups, with no publication clearance. Three new contextual definitions supplement 16 reused sources, and two signed enactments establish the initial 2012 and 2014 commencements. See [the bounded packet](new-york-public-service-assault.md).


## Process-server assault follow-up

Two research alternatives now supply §120.05(14)'s obstruction and retaliation scopes with the incorporated process-server definition, bounded Article 3 context, instruction qualifications and the enacted commencement chain. At that follow-up revision, the full inventory contained 12 packets, 126 mappings, 13 consequence statements, 35 original held applications and 103 statutory keys/versions. The original hold remains linked to both follow-ups, with zero publication clearance. See [the bounded packet](new-york-process-server.md) for actual-service and instruction limitations.


## Medical and public-health worker applications

Thirteen role applications now supply partial research follow-ups to §120.05(3)/(11): seven roles in (3), six in (11), with exact role, intent and duty distinctions. The full inventory now contains 18 packets, 192 mappings, 13 consequence statements, 35 original held applications and 126 statutory keys/versions. Other role and application prerequisites remain held. All four sanitarian applications retain regulatory/title qualifications, and three older (3) applications retain initial-enactment gaps. See [the family packet](new-york-medical-public-workers.md); no publication-ready status is asserted.

## Transit role applications

Fourteen separately bound role/group applications now supply a further partial follow-up for §120.05(11). All 16 statutory sources are reused unchanged; no new statutory identity is added to the inventory. The authorized-employer and listed operational-duty conditions remain independent requirements. The original hold and other public-servant applications remain visible. See [the transit packet](new-york-transit-workers.md).

## Civic role applications

Ten paired prosecutor, school-crossing-guard, city-marshal and traffic-enforcement applications now supply further partial research for §120.05(3)/(11). Their intent and duty conditions remain distinct. GMU 208-a is the one newly retained statutory identity; the full inventory has 18 packets, 192 mappings and 126 statutory keys. All 35 original holds remain visible. The six marshal/traffic initial commencements now bind official Assembly A6011-D (2008 chapter 45); actual role/duty and intervening historical-version questions remain separate. See [the civic packet](new-york-civic-workers.md).

The six older transit-role initial commencements now bind official Assembly enactments: four original roles to 2002 chapter 598, station agent to 2003 chapter 607, and signalperson to 2006 chapter 100. This completes initial-role acquisition for the retained transit family without changing mapping counts or clearing intervening historical versions, actual employment/duty questions or publication.

## Utility and sanitation role prerequisites

Five further applications supply partial research for §120.05(3)/(11): both sanitation roles in both subdivisions, and the utility employee only in (3). Exact intent, duty and essential-service conditions remain distinct. Public Service Law 2 and 5 are two new source identities, retaining exceptions and suspensions without deciding actual employer coverage. Three final enacted bills and one unchanged cross-referenced commencement act support all five initial dates. Full inventory: 18 packets, 192 mappings, 13 consequence statements, 35 original holds and 126 statutory keys/versions. See [the family packet](new-york-utility-sanitation.md). No runtime or publication clearance follows.

## Officer and firefighter role prerequisites

Three further §120.05(3) research applications distinguish police officer, peace officer and firefighter, keeping the firefighter first-aid qualification within one row. Six statutory dependencies supply designation, agency certification and conditional duty/power context. An exact official Martin excerpt retains the lawful-duty element and its concession/factual qualifications. None is a new subdivision (11) application. Full inventory: 18 packets, 192 mappings, 13 consequence statements, 35 original holds and 126 statutory keys/versions. [The packet](new-york-officer-firefighter.md) preserves initial-enactment, historical, role/power application, language and operational prerequisites; no current or future source text alone grants publication clearance.

## Institutional consent follow-ups

Eighteen mappings now bind the three contact subdivisions of §130.20 independently to six institutional grounds in §130.05(3). Internal actor alternatives, written notice, contract, marriage and adult-recipient exclusions remain separate. Twenty statutory sources retain their original evidence metadata; Correction Law 400 and 272 are the two new identities. The probation ground has an independently retained November 1, 2025 commencement; the residential/custody follow-up separately binds (i) to January 16, 2013 and (j) with its marriage defense to May 12, 2018. The [earlier-history follow-up](new-york-earlier-institutional-history.md) supplies (g) initial and e/f/g 2000-forward chains; initial (e)/(f) 1996 evidence remains held. All 18 original institutional holds remain visible. See [the packet](new-york-institutional-consent.md) and [the chronology follow-up](new-york-institutional-chronology.md). The inventory has 18 packets, 192 mappings and 126 statutory keys; no publication-ready status changes.

### Contempt follow-up

The existing trespass/order packet now maps §215.50(5), (6) and (7), preserving all three original holds with specific speech, jury-authority and procedural qualifications. Five new statutory dependencies bring the current total to 122; full inventory has 192 mappings. See [the bounded follow-up](new-york-contempt-followup.md). No publication readiness is inferred.

## Religious-property application follow-up

The §155.30(9) mapping now carries four source-bound qualification groups covering property/value, ownership/intent, Religious Corporations Law filing/application limits, and Education Law charter/definition limits. Four newly retained statutory identities bring the full comparison to 126 keys; mappings remain 192. Chapter 479 of 2010 supports the current subdivision wording from August 30, 2010. This supplies research, not actual corporation-status proof, historical closure or publication approval. See [the bounded qualification packet](new-york-religious-property.md).


## Camp prerequisite follow-up

The [school/camp packet](new-york-school-camp-instructions.md) attaches the court PDF and matching reader text for the model-substitution instruction to each overnight/day-camp application, with exact PEN §140.10(b) and PBH §1392 definition spans. Signed 2009 chapter 439 binds the day-definition amendment to April 1, 2011; it does not establish the initial trespass offense date. The two camp qualifications remain on regulation/application hold. The adopted amendment supplies all eleven §7-2.3(a) exclusions. Agency web text matches those paragraphs and provides dated definition excerpts. Full school-model acquisition, version and exception confirmation, offense chronology, API, language and product review remain open. No mapping or statutory-key count changes, no readiness promotion, and no receipt or production changes.
## Strangulation qualification and first-degree mapping follow-up

The [strangulation packet](new-york-strangulation.md) supplies six independent alternatives: four existing obstruction/second-degree mappings gain instruction and identified chronology bindings, and two first-degree alternatives are added. Current accounting is 194 mappings, 19 packets, 129 statutory keys and seven qualification profiles; 35 original holds and zero publication-ready rows remain. §121.13-a is explicitly queued in NY-F02. Reader-only source acquisition and the first-degree CJI reader-definition discrepancy remain visible; no raw-document hash, API comparison, legal clearance or production availability is inferred.

## Aggravated-officer strangulation follow-up

The [§121.13-a packet](new-york-aggravated-strangulation.md) adds six independent police/peace and conduct-route research applications with serious-injury/death results. It reuses 22 statutory documents and the 2020 Act, retains three new statutory reader texts and two instructions plus one opinion, and preserves two express chokehold culpability holds. The full candidate now contains 200 mappings, 20 packets, 132 statutory keys, seven qualification profiles and 37 recorded holds (35 historical plus two chokehold applications); zero records are publication-ready. The canonical decimal-suffix API identity is separately checked. Reader-only sources have no fabricated raw-page hashes. The ordinary offense, judicial/instruction, language and product prerequisites remain.

## Shared plea-rule refresh

The [2026 chapter 404 dependency refresh](new-york-plea-amendment-refresh.md) replaces stale CPL §§220.10 and 220.30 in all 11 consuming packets (82 mappings), preserving original acquisitions in a historical archive. New exceptions and conditional predicate sentencing apply to pleas entered and sentences imposed on or after November 20, 2026, not the November 27 publisher revision. Each B/C/D application carries its own qualification; NY-P13 owns the remaining predicate-procedure source and application work. Inventory and publication-ready counts are unchanged.

## Independent translation worksheets

NY-P09 covers the four withheld property records in the preview. The following commands create two standalone HTML files in an external directory. The files contain draft text and fixed choices only. Each worksheet compares all 71 fields, including subdivision headings, dates, penalties and qualifications. School, overnight camp and day camp have distinct application keys even where the citation is the same.

```sh
review_dir=$(mktemp -d)
script=scripts/data-review/new-york-property-preview/language-review.mjs
node "$script" --html es > "$review_dir/NY-es.html"
node "$script" --html zh > "$review_dir/NY-zh.html"
printf '%s\n' "$review_dir"
```

Open a worksheet locally. A reviewer can mark a field as matching the English, needing revision or uncertain, or leave it pending. Download marks before closing the tab. Resume loads a matching JSON file. Keep marks and any separate feedback outside version control. No reviewer names, comments or case details are needed. To compare a returned file with the current checkout, substitute its actual path and language.

```sh
node scripts/data-review/new-york-property-preview/language-review.mjs --check es < /absolute/path/to/returned-es.json
```

The report lists every pending or flagged field by ID. A successful check means the file fits the candidate, even if some marks are pending. It cannot authenticate a reviewer, establish that the work was independent, clear application holds, validate English legal claims or approve publication. A changed local source pin, hold, draft, field order or reference text requires a new worksheet. Unrelated inventory changes alone do not invalidate the review. These files do not enter the product or update the source packets.

## Stolen property inferences

The [court-original comparison](new-york-theft-court.md) now supplies eight PDFs for both theft identities, including both grand larceny models for extortion. Earlier reader-only acquisition limits describe the original packets. The first-publication and statewide inventories both replay the new evidence.

The [qualification profile](../scripts/data-review/new-york-stolen-property-inferences/candidate-profile.json) attaches only to the fifth-degree [§165.40](https://www.nysenate.gov/legislation/laws/PEN/165.40) research identity. It creates no additional charges. Each [§165.55](https://www.nysenate.gov/legislation/laws/PEN/165.55) paragraph has a separate statutory span, predicate and court page. The inferences are optional, with the predicate facts proved beyond a reasonable doubt.

| Paragraph | Predicate | Possible inference |
|---|---|---|
| (1) | Knowing possession of stolen property | Intent to benefit the possessor or another nonowner, or to impede an owner's recovery |
| (2) | Broker or dealer, possession of stolen property and the specified failure to establish the supplier's right to possess it through reasonable inquiry | Knowledge the property was stolen |
| (3) | Possession of at least two stolen credit, debit or public benefit cards | Knowledge the cards were stolen |
| (4) | Possession of three or more air transportation tickets or equivalents stolen through use of a stolen or forged credit card to obtain them from the issuer or its agent | Knowledge the tickets or instruments were stolen |

Page 1 of the [fifth-degree model](https://www.nycourts.gov/judges/cji/2-PenalLaw/165/165-40.pdf) directs the reader to the [additional instructions](https://www.nycourts.gov/judges/cji/2-PenalLaw/165/AC.CPSP.Presumptions.pdf). Footnote 4 on page 2 of the additional instructions cites [General Business Law §52](https://www.nysenate.gov/legislation/laws/GBS/52) for the broker definition. Its three alternatives are retained in full. The separate dealer route does not require broker status.

The two Penal Law texts and titles matched the Senate publisher pages. GBS §52 brings the full comparison to 141 keys and the four-record checkpoint to 18. These are human-facing web sources. The credentialed API comparison is pending.

Both court documents were readable through the official PDF text view. Direct downloads returned HTTP 403. The profile records page-specific sentence hashes and footnotes, with no claim of PDF-byte verification. The following checks run offline.

- Run `node scripts/data-review/new-york-stolen-property-inferences/review.mjs --check` to replay the retained profile and compare the existing intent excerpt.
- To compare independently acquired additional-instruction text, pipe a JSON array of two strings, one per page in order, to the same script with `--check-instruction`. Input should omit editorial brackets and footnote numbers as recorded in the extraction method. Whitespace is collapsed. The check is limited to the three recorded sentences, each ending at the first period. It cannot establish the identity or completeness of a PDF.

The product preview remains unchanged. Date applicability, higher degrees, individual application, translation, source comparison and publication approval remain separate.
