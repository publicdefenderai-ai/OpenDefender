# New York sanitarian title evidence

This research supplement binds three complete official employment documents to the four existing public-health-sanitarian applications under Penal Law §120.05(3) and (11). It adds no charge identities and clears no publication hold. Public-health sanitarians remain distinct from sanitation workers.

## Supplied evidence and scope

| Official document | Bounded support | Date limit |
|---|---|---|
| NYC DCAS Public Health Sanitarian title 31215 | Two assignment levels, illustrative duties, degree/credit and technician-experience alternatives; separate promotion title 31220 and training note | Printed revision August 26, 2015 is not independent proof of legal commencement or every subsequent appointment requirement. |
| NYC DCAS exam 5142 | Title 31215, dated qualification alternatives and explicit approved-training requirement on the associate-degree/technician route | Applications September 4-24, 2024; education cutoff January 31, 2025. Those are exam deadlines, not offense effective dates. |
| NY Civil Service classification standard 4412200 | State entry title, distinct senior/principal/chief classifications, qualifying credits and environmental-health experience | Printed July 2023; the document expressly says minimum qualifications are those at the time it was written and directs current qualification inquiries elsewhere. |

The city specification and exam are retained separately. In particular, the exam's express public-health-course requirement is not dropped because the older title specification phrases training differently. State classification criteria are not substituted for city criteria or operative State Sanitary Code provisions.

Each application retains its exact statutory role and subdivision span. Subdivision (3) keeps obstruction intent, lawful duty and physical injury without adding a separate injury intent. Subdivision (11) keeps injury intent, physical injury and assigned duty without importing (3)'s obstruction requirement. Illustrative employment duties do not establish the charged duty or prove an individual's title.

The existing chapter 472 evidence continues to supply the initial November 1, 2016 commencement for these labels. None of the employment-document dates changes that commencement.

## Part 11 comparison, December 13, 2026 Pacific

The Department of Health’s [Title 10 notice](https://regs.health.ny.gov/) disclaims official status and accuracy and points to the Official Compilation. The agency’s three section pages display August 20, 2008 as the effective date. Their text is retained for comparison only. The following distinctions apply to both statutory labels in each subdivision.

| Agency text | Comparison |
|---|---|
| [§11.0(a)-(e)](https://regs.health.ny.gov/content/section-110-purpose-scope-and-construction) | The minimum qualifications and civil-service classifications serve different purposes. Paragraph (d) addresses professionals employed by local health departments on June 2, 2008 in a described entry or supervisory title, limited to the title and level held. Paragraph (e) covers review of disapprovals. |
| [§11.110(a)-(c)](https://regs.health.ny.gov/content/section-11110-public-health-sanitarian-definitions) | The page describes the public health sanitarian role and defines natural and applied sciences separately. It supplies no separate NYC definition. |
| [§11.111(a)-(b)](https://regs.health.ny.gov/content/section-11111-entry-level-qualifications) | The baccalaureate route specifies 30 natural science credits, up to 12 applied, and approved training within two years of appointment. The alternative requires a technician with five years of satisfactory experience and approved training. The text places the two-year deadline in (a). |

The [December 17 committee agenda](https://healthweb-back.health.ny.gov/facilities/public_health_and_health_planning_council/meetings/2026-12-17/docs/codes_agenda.pdf) lists item 26-16 for information on PDF page 1. Page 104 conditions effectiveness on publication of an adoption notice in the State Register. Pages 106 and 107 show proposed changes to the title, science credits and technician experience. They omit parts of the definition and supply no §11.0 baseline. The proposal supplies no adoption or effective-date evidence. The rendered pages control the redline because plain text omits underlining.

## Remaining source boundary

NY-P03 remains open. The Official Compilation, applicable historical versions, actual title and level, exceptions and training requirements still need confirmation. The historical parent packet's acquisition limits describe its original snapshot. This supplement records the later comparison without changing that packet.

The original 13 medical/public-health mappings remain byte-identical. A separate qualification profile attaches the four source-bound applications to readiness; it does not rewrite the historical packet or relax its independently pinned plea-refresh baseline. Full-state accounting preserves 20 research packets, 200 mappings, 37 original held applications, 140 statutory keys and nine qualification profiles with the predicate-procedure prerequisite included. Four supplemental holds track confirmation of the Official Compilation and the application of 10 NYCRR §§11.0, 11.110 and 11.111 to each title and subdivision. These remain separate from the 37 original held applications. No API key, receipt, source approval, runtime selector, production data or monitor setting changes.

## Reproduction

The three employment PDFs and the committee PDF have retained response bytes, acquisition times, SHA-256 pins and page text (all employment pages and four selected agenda pages) in `scripts/data-review/new-york-sanitarian-qualifications/`. The text was extracted with the recorded PyMuPDF version using `Page.get_text()` defaults, without editorial changes. Every bound span is tied to the document hash, PDF page, page-text hash and exact offsets. Relevant qualification pages were visually checked against their rendered PDFs. The disabled monitor associates the PDF hashes with the four applications conservatively.

For the three regulation pages, the retained browser transcription contains the visible main heading, displayed effective date and non-date paragraphs in page order. The separate Title 10 notice records the same public browser acquisition method and observation date as the three sections. Observations have day precision only. The browser transcriptions have no HTML byte baseline. The monitor therefore tracks their URLs without comparing text hashes to page bytes.

```sh
python3 scripts/data-review/new-york-sanitarian-qualifications/check-committee-pages.py  # PyMuPDF 1.26.5
node scripts/data-review/new-york-sanitarian-qualifications/review.mjs --check
node scripts/data-review/new-york-medical-public-workers/review.mjs --check
npx vitest run tests/new-york-sanitarian-qualifications.test.ts tests/new-york-medical-public-workers.test.ts tests/new-york-qualified-readiness.test.ts
```
