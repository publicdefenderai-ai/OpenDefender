# New York criminal-mischief ownership dependency

This supplies the missing Penal Law §145.13 definition and its 2009 amendment chain for the existing property family. It adds no offense IDs and changes no runtime catalog, receipt, hold, source approval or production data. Full New York scope is retained: the broader inventory still has 115 research mappings, 13 consequence statements and 35 held applications. One dependency profile adds the 92nd unique statutory key. These are research counts, not live choices.

## Exact effect and application

The official current definition covers property in which another person has an ownership interest even if the damaging actor or another person also has an interest. Co-ownership is neither automatic immunity nor automatic guilt: the offense's separate no-right/reasonable-ground and mental-state requirements remain.

| Existing research identity | Subdivision | Definition's role |
|---|---|---|
| ny-vandalism |145.00(1)| Direct property-of-another definition; intentional damage and other elements remain. |
| ny-vandalism |145.00(2)| Section-level context only; do not invent an additional ownership element or replace the abandoned-building certification requirements. |
| ny-vandalism |145.00(3)| Direct definition; recklessness and strict greater-than-$250 threshold remain. |
| ny-vandalism |145.00(4)| Preserve this branch's own equipment-ownership rule, dual intent and ongoing request requirements. |
| ny-pen-145-05-1 |145.05(1)| Direct definition; locked vehicle, stealing intent, specified prior convictions and other elements remain. |
| ny-pen-145-05-2 |145.05(2)| Direct definition; intentional damage exceeding$250 and other elements remain. |

Each application binds its existing parent record hash and exact statute span with unchanged acquisition metadata. Sections 145.10 and 145.12 are expressly within 145.13's statutory scope and remain accounted for as applications without a candidate row in this profile. Their omission from these six mapped applications does not remove them from statewide work.

## Chronology and evidence

The [official A2006 page](https://www.nysenate.gov/legislation/bills/2009/a2006) records signing as chapter 45 on May 29, 2009. The exact bill-text block contains §2's immediate commencement clause. Applying its bracketed-deletion/new-text convention reproduces the retained [current 145.13](https://www.nysenate.gov/legislation/laws/PEN/145.13) definition. The profile therefore dates this definition to May 29, 2009, not a Senate webpage revision date.

The 2009 act expressly amends the 2008 chapter 601 predecessor and deletes its separate automatic no-defense language. That deleted text is retained as history, not current guidance. This packet does not establish the entire earlier-law chain, retroactive application, or every offense's own commencement. Earlier conduct remains a separate applicability question. The 2009 change also does not independently determine civil ownership, consent or reasonableness in an individual case.

New official HTML pages were acquired December 2 UTC / December 1 Pacific, 2026. Raw-page and normalized-text hashes are retained; raw downloads remain outside Git. The statutory page was parsed with the existing Senate parser. The bill has one `c-bill-fulltext` block; its exact text, official signing row and page hash are recorded. Reused parent evidence is unchanged. The official §145.05(1)/(2) and §145.00(1)/(3) jury instructions were checked for the shared-definition and no-right distinctions; this packet does not claim additional retained full CJI documents.

## Integration and remaining work

The existing full-scope readiness collector replays the dependency profile, adds its source once and attaches its application status to all three affected existing identities. It does not clear a generic prerequisite merely because a file exists. The four-identity comparison also gains this necessary source, becoming 17 keys; it remains a bounded checkpoint, not New York completion. Old candidate packets stay reproducible and are not rewritten to conceal the missing dependency.

Research supplied here still needs independent review. API comparison, complete applicable offense chronology/judicial context, translation review and scoped product integration remain outstanding. English informational text plus clearly marked Spanish/Chinese drafts are supplied together. Selector, saved guidance, print and PDF behavior must be verified before a later publication proposal. All 35 broader held applications, the separate camp and railroad questions, and runtime placeholder holds remain in place. Production reconciliation and release remain separate approvals.

## Checks and handoff

Run `node scripts/data-review/new-york-property-ownership/review.mjs --check` and the focused ownership, readiness and first-publication tests. Integrity tests reject coordinated source/hash edits and signing-date changes; independent assertions pin the six applications, three identities, unchanged full-scope counts and semantic distinctions.

Based on ad2c35c9fc3a1abe422b8f59b5d90ed2ac588b23 after integrating reviewed main; PR339/340 changes are inherited, not introduced here. Preparation began December 1 Pacific, 2026; ready-for-review is recorded by the draft PR event, while review, integration and live dates remain unknown until performed. Newly acquired sources:one statute and one enacted bill page; reused parent records/source timestamps remain unchanged. The concrete rework addressed is the previously missing ownership definition discovered during full instruction review.
