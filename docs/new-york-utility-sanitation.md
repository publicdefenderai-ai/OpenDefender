# New York utility and sanitation application prerequisites

Research only. Five independently bound applications supplement the original §120.05(3)/(11) holds: sanitation enforcement agent and New York city sanitation worker in both subdivisions, plus the utility employee in subdivision (3) only. No catalog, receipt, authority manifest, eligibility, import or runtime behavior changes.

## Scope and distinct elements

| Role | Subdivision | Material condition | Initial commencement |
|---|---|---|---|
| Sanitation enforcement agent | (3) | Intent to prevent a lawful duty; physical injury | September 12, 2010 |
| New York city sanitation worker | (3) | Intent to prevent a lawful duty; physical injury | September 16, 2012 |
| Employee of an entity governed by the Public Service Law | (3) | In the course of performing an essential service, with intent to prevent a lawful duty; physical injury | November 1, 2016 |
| Sanitation enforcement agent | (11) | Intent to cause physical injury; injury while performing an assigned duty | September 12, 2010 |
| New York city sanitation worker | (11) | Intent to cause physical injury; injury while performing an assigned duty | September 16, 2012 |

Subdivision (3) does not add a separate intent-to-injure element. Its optional animal means requires circumstances evincing intent to obstruct lawful activity. The utility essential-service qualification remains controlling despite shorter repeated role lists. It does not apply to the sanitation rows. The sanitation applications in (11) are the non-transit alternatives, not subject to transit operational-duty predicates; no utility alternative is invented there.

Every row independently binds exact conduct, role, grade and shared definition/sentencing spans. The D violent classification retains conditional state-prison sentencing and post-release supervision with its exceptions; it is not a universal mandatory state-prison minimum.

Public Service Law §§2 and 5 supply entity-definition and jurisdiction context with exceptions, suspension and exemption provisions retained. They do not resolve every entity's status, every governing order or the meaning of an actual essential service. No generic industry or employer label supplies those facts. The sanitation roles similarly require actual status and duties; private waste-service workers, workers outside New York City and public health sanitarians are not automatically substituted.

## Evidence and chronology

Sixteen statutory sources are reused byte-for-byte with original acquisition metadata. PBS 2 and 5 are newly acquired from official Senate human-readable pages; these are not completed API comparisons. Three final enacted bills are retained from official Assembly pages:

- A9186-B, 2010 chapter 345, signed August 13, 2010; the thirtieth day is September 12, 2010. Both enacted subdivisions are bound separately.
- A6062-A, 2012 chapter 377, signed August 17, 2012; the thirtieth day is September 16, 2012. Both enacted subdivisions are bound separately.
- S2251-A, 2016 chapter 267, signed August 19, 2016. Its commencement expressly follows chapter 472 of 2015, retained unchanged from the medical packet. That act was signed November 20, 2015 and takes effect on the first November next succeeding: November 1, 2016. Neither the original S2251 print nor its different commencement wording substitutes for the enacted A print.

The Assembly extractor selects the case-sensitive outer lowercase `pre` wrapper, including both nested uppercase `PRE` page blocks. The exact selected HTML, selector, hash and signing action row are retained alongside normalized enacted text. Printed page/line numbers and amendment brackets remain; these are not full page images or a certified historical consolidation. Existing CJI excerpts are reused with their original acquisition and explicit full-PDF limitations.

## Preserved scope and remaining work

At this packet’s original revision, the full collector replayed 16 packets, 168 research mappings, 13 consequence statements, 35 original held applications and 110 unique statutory keys/versions. Current full counts are maintained in the [publication-readiness inventory](new-york-publication-readiness.md). The five additions are research mappings, not five live choices or five distinct statutory offenses. Original holds retain prior medical, transit and civic follow-ups and gain these partial follow-ups; zero mappings become publication-ready.

Actual role/duty, utility entity/service application, intervening historical versions, official API comparison, full instruction packaging, judicial application, ES/ZH translation and product integration remain prerequisites. English is research-source language; Spanish and Chinese remain explicitly untranslated. Police/peace-officer and firefighter applications have a separate [research packet](new-york-officer-firefighter.md); their actual role/power, chronology and publication prerequisites remain unresolved. Older EMS/emergency-department initial enactments and sanitarian regulatory qualifications remain held. A bounded official acquisition check did not retrieve the 1998 bill from the Assembly archive or a usable State Archives document; no date clearance follows from a CJI lead.

Preparation began December 5, 2026. Ready-for-review time is recorded by the draft handoff; active working hours and unavailable historical timings are not inferred from commit timestamps.

## Reproducibility

```sh
node scripts/data-review/new-york-utility-sanitation/review.mjs --check
node scripts/data-review/new-york-readiness/review.mjs --inventory
npx vitest run tests/new-york-utility-sanitation.test.ts
npm run check
```

Tests independently enumerate all five applications, role/duty distinctions, final bill versions, dates and commencement dependency; validate every exact source binding; reject coordinated text/hash and date/role substitutions; and preserve the full-state hold accounting. Focused integration tests cover affected inventory consumers. No broad release or production validation is asserted.
