# New York retail aggregation and deed-theft research follow-up

This packet addresses the **four duplicate-number research holds** in the frozen property-degree packet: the retail and deed-theft versions of subdivision 3 in **155.35 and 155.40**. It supplies **14 research mappings**, not 14 newly published offenses: two retail-aggregation branches and four deed-property categories crossed with three statutory deed-theft methods.

The earlier packet remains unchanged. An explicit disposition table links each earlier hold to its new research mappings. All mappings still require publication review; no runtime catalog, receipt, eligibility, database, translation or existing safety hold changes occur.

Base: `3a990d4ec09408d84b6481214b382f97ddaaae24`. This work is independent of the pending sexual-misconduct/forged-instrument packet (#309) and parallel Texas work.

## Two enactment identities, not invented renumbering

The publisher still displays two subdivision 3 texts in each section. This packet preserves both with distinct identities and exact source offsets. Neither is silently repealed, invalidated, renumbered or selected merely because it appears first.

| Enactment | Bound provisions | Commencement evidence |
|---|---|---|
| 2024 chapter 55, Part FF | Retail aggregation in §§155.35 and155.40; previous-conviction exception in70.10 | Official signing history April 20, 2024; Part FF §6 ninety-day clause |
| 2024 chapter 56, Part O | Deed-theft methods, property definitions, §§155.35 and155.40 | Official signing history April 20, 2024; Part O §13 ninety-day clause |

The ninety-day calculation yields **July 19, 2024**. This is derived from retained enacted text and signing evidence, not the Senate revision date. The [official third-degree deed-theft CJI](https://www.nycourts.gov/judges/cji/2-PenalLaw/155/155.35%283%29.Dead_Theft.pdf) independently labels that conduct date. Complete later-amendment and judicial applicability review remains outstanding; statute `effectiveDateStart` values are not rewritten.

Enacted PDFs were independently inspected at [A8805-C Part FF](https://assembly.state.ny.us/2024budget/bills2024/enacted/A8805c.pdf), printed pages 79–81, and [A8806-C Part O](https://assembly.state.ny.us/2024budget/bills2024/enacted/A8806c.pdf), printed pages 39–49. The committed hash-bound enactment texts come from the corresponding exact **C-version expanded bill-text blocks** on the Senate site, with signing-row evidence. Other versions on the same page are not concatenated into the retained part. Full-page and expanded-block hashes accompany each part excerpt.

## What the mappings preserve

- Retail aggregation requires the stated common scheme/plan or single ongoing intent. Different owners may be aggregated, but unrelated takings are not automatically combined. Thresholds are **exceeds $3,000** and **exceeds $50,000**; equality does not satisfy those branches. Savings language does not itself establish another charging theory.
- Deed theft retains the common larceny intent and wrongful taking/obtaining/withholding from an owner, together with the precise method in 155.05(2)(g)(i), (ii) or (iii). A disputed title or unperformed promise alone is not equated with criminal fraud. Existing false-promise proof limits and applicable155.15 defenses remain in the bound context.
- Third-degree deed theft concerns **one commercial real property**. Second-degree alternatives separately concern **one residential real property**, **one commercial mixed-use property with at least one residential unit**, or **two or more commercial properties**, regardless of value. The commercial definition is nonresidential; a mixed-use property is not silently routed into the lower commercial-only category. Potential overlap and charge selection require application review, not duplicate charging by this packet.
- Residential property uses155.00(11)'s incorporation of187.00(3), including its exclusion of unimproved land upon which dwellings are to be constructed. Mixed-use property uses155.00(13)'s incorporation of RPT489-aaaa(22); the separate offense requirement of at least one residential unit remains bound.
- The70.10 amendment concerns qualifying **previous convictions**, not immunity from enhanced sentencing whenever a current retail charge is present. Its numerical reference also meets the publisher's duplicate-number deed provisions; this packet does **not** resolve that cross-reference's application to deed theft. Ordinary adult sentencing is therefore reported separately from persistent-offender eligibility.

Ordinary nonviolent D/C sentencing is reused from the verified property packet: an indeterminate **maximum** of at least three and no more than seven/fifteen years, with the corresponding minimum-period rules. This is not a mandatory three-year confinement minimum. The conditional D/E definite-term alternative is not asserted for C. Individual fines remain subject to 80.00's greater-of-$5,000-or-twice-gain rule. Corporate, youth, multiple-offender, restitution and special sentencing remain outside this ordinary profile.

## Evidence and verification

**19 statute documents:** 17 reused without changing timestamps or metadata, plus newly acquired 187.00 and RPT489-aaaa. **Two enacted-part documents** were newly acquired. New raw-page hashes and excerpt extraction were checked; reused committed text/metadata were checked, without claiming the unavailable original raw downloads were reacquired.

Each row binds its own primary conduct, grade, deed method/property alternative when applicable, enacted primary provision, commencement clause, definitions and ordinary sentencing. Tests independently check exact counts, thresholds, properties, methods, prior-hold accounting and date calculation, in addition to hash/span tampering.

```sh
node scripts/data-review/new-york-property-holds/review.mjs --check
npx vitest run tests/new-york-property-holds.test.ts
npm run check
```

Validation: 56 tests passed across this packet, property-degree and assault-injury suites; TypeScript exited 0. New and frozen property replays passed. Four fresh page hashes and both exact enacted-part extractions matched. No full release suite, API acquisition or production check was performed.

The original property packet's replay must continue to pass. A research disposition in this new packet does not mutate its frozen hold or activate a runtime charge. The CJI link is a reference inspected through the official viewer, not an additional retained/hash-bound document or completed judicial-review package.

## Remaining New York launch prerequisites

The benchmark milestone is **some research mapping for each selected section**, not comprehensive law or live coverage. After the pending last-two-section packet, the next milestone should be bounded publication readiness:

1. Run the existing candidate-only collectors in an **already approved environment with Senate API access**, then compare exact identities/texts with retained evidence. A presence-only check found no `NY_SENATE_API_KEY` in this local process. No credential values were read and no key should be pasted into chat. Replit can report whether its existing approved environment supports this acquisition; missing access is not permission to weaken the API-only runtime contract.
2. Consolidate mapped versus held subdivisions and their exact prerequisite status. Outstanding meaningful holds include specialized assault, institutional sexual-consent applications, contempt expression/jury-procedure branches, religious-corporation qualification and the persistent-offender duplicate-number question. The holds should not disappear into an overall section count.
3. Complete applicable offense-date and judicial/CJI limits for the bounded first publication scope. The enacted chains here do not resolve every older or later version, every sentencing enhancement or every property overlap.
4. Reconcile exact legacy IDs, names/citation overlays, informational summaries, translation status and saved-guidance/export behavior. Preserve the existing three-placeholder safety hold unless separately supported replacements are reviewed.
5. Only then freeze a publication package and perform isolated eligibility/integration tests. Production comparison, imports, receipt activation and publication remain separately authorized operations.

The practical improvement is to finish a small launch-ready scope and disclose excluded branches, rather than expanding indefinitely into peripheral sections or treating a new hash as substantive clearance.
