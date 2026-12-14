# New York charge identity comparison

NY-P10 compares exact charge IDs before publication. The historical training-data inventory covered 74 overlays. The comparison now checks all 121 catalog IDs, every New York overlay, the committed manifest and the replayed research records. It makes no database queries or claims about the deployed selector.

## Reproduction

Run these commands from the repository root.

```sh
node --import tsx scripts/data-review/new-york-identity-review/review.mjs --check
node --import tsx scripts/data-review/new-york-identity-review/review.mjs --report
npx vitest run tests/new-york-identity-review.test.ts tests/new-york-citation-mismatch-guard.test.ts tests/new-york-placeholder-hold.test.ts
```

The report writes JSON to standard output. The check stops on source, identity, subdivision or hold drift. A successful replay gives no approval to publish a charge. Every row carries zero replacement authority. The candidate ID, section, scope and source spans must match independently. The review can still report a section shared by several candidates or by an unrelated ID.

## Current accounting

* The catalog has 121 IDs with 130 citation overlays. Nine overlays have no catalog ID. Nine separate legacy IDs outside the raw catalog require reselection.
* Of the 121 catalog IDs, 27 have no retained manifest provisions, 18 have conflicting sections, and 76 have matching section sets only. A matching section leaves subdivision, grade, conduct, date and coverage review open.
* Thirty catalog IDs require exact reselection, including the original 27 and the three supplemental placeholder holds. Conspiracy, recidivist enhancement and money laundering retain their historical provisions and are also counted among the 18 conflicts.
* The report retains the research collector’s original and supplemental holds. Its section references include all current applications and their packet scopes. It keeps broader definitions, multiple alternatives and held branches separate from a proposed legacy match.

## Section differences

These are comparisons of stored fields. Neither side of a conflict supplies an automatic correction. The first 14 rows come from the training-data inventory. The final four come from the additional overlays. Each has a withheld public reference.

| Legacy ID | Manifest offense | Overlay |
|---|---|---|
| ny-alcohol-in-park | NYC 10-125 | ABC 106(6) |
| ny-computer-fraud | PEN 156.05 | PEN 156.27 |
| ny-conspiracy | PEN 105.00 | PEN 105.10 |
| ny-curfew-violation | NYC 10-222 | FCT 712 |
| ny-fake-id | PEN 170.25 | ABC 65-b |
| ny-forgery | PEN 170.05 | PEN 170.10 |
| ny-harassment-stalking | PEN 120.45 | PEN 240.26 |
| ny-insurance-fraud | PEN 176.15 | PEN 176.05 |
| ny-money-laundering | PEN 470.20 | PEN 470.05 |
| ny-possession-of-prohibited-weapon | PEN 265.01 | PEN 265.02 |
| ny-recidivist-enhancement | PEN 70.08 | PEN 70.10 |
| ny-solicitation | PEN 230.00 | PEN 230.04 |
| ny-theft-by-receiving | PEN 165.50 | PEN 165.40 |
| ny-trespass-after-warning | PEN 140.10 | PEN 140.05 |
| ny-aggravated-assault | PEN 120.11 | PEN 120.10 |
| ny-assault-with-deadly-weapon | PEN 120.10(1) | PEN 120.05(2) |
| ny-dui-third-offense | VAT 1192 | VAT 1193(1)(c)(i) |
| ny-sexual-exploitation-of-minor | PEN 263.15 | PEN 263.05 |

The curfew catalog code is **722**. The local reference is **NYC 10-222** and the overlay refers to **FCT 712**. The local alcohol record shares its catalog number with its municipal reference. Both local hashes cover reference metadata only. Neither record contains municipal text or an effective date. Neither a section number nor an equal hash identifies a successor.

## Four exact research identities

| Catalog ID | Replayed primary scope |
|---|---|
| ny-petit-larceny | [PEN 155.25](https://www.nysenate.gov/legislation/laws/PEN/155.25), whole section |
| ny-criminal-possession-of-stolen-property | [PEN 165.40](https://www.nysenate.gov/legislation/laws/PEN/165.40), whole section |
| ny-vandalism | [PEN 145.00](https://www.nysenate.gov/legislation/laws/PEN/145.00), subdivisions (1) through (4) |
| ny-trespass-after-warning | [PEN 140.10](https://www.nysenate.gov/legislation/laws/PEN/140.10), subdivisions (a) through (g), with three (b) applications |

The proposed trespass citation stays in the offline packet. Its existing overlay points to a different section. Neither the separate §140.05 research record nor the §165.40 match for a different stolen-property ID can automatically replace a saved choice. The camp and railroad holds remain.

## Shared safeguards and remaining work

The two disputed assault overlays now require review. Shared NY citation and instruction lookups suppress references on held records. The missing-source minor-in-possession row now follows its manifest reselection disposition. An ID-less saved answer needs a unique raw match within its jurisdiction, or a unique match across the catalog if the jurisdiction is absent. Conflicting NY state and ID pairs fail closed.

The structured and text portions of the model prompt omit withheld NY references. Legacy NY explanations need at least one matching NY citation. A grouped list of sections or degrees, an absent NY reference or a different subdivision prevents the generic explanation from appearing. The dashboard and PDF prompt for reselection on unresolved NY records, including a full state name. The PDF summary checks the current local citation instead of reusing saved NY citation text. This does not check live production eligibility or remove citations from previously generated narrative text.

Currentness, complete historical and subdivision review, independent approval, selector and search integration, cross-surface saved guidance, print and PDF checks, and production reconciliation remain separate requirements. The comparison has no receipt, schedule or deployment authority.
