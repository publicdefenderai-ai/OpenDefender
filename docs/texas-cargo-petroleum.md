# Texas financial information, cargo, petroleum and equipment

The [48 choices](../shared/texas-cargo-petroleum.json) pair conduct and grading subdivisions from [Penal Code Chapter 31](https://tcss.legis.texas.gov/resources/PE/htm/PE.31.htm). These alternatives do not establish a count of charges. Saved answers without a reviewed ID require reselection. The two catalog groups are Theft Crimes and Property Crimes.

| Conduct | Choices | Grading and limits |
|---|---:|---|
| §31.17(b)(1), (2) | 2 | Acquisition by device is Class B. Transfer of information obtained as described in (1) to a third party is Class A. Both require the knowledge condition in (b). |
| §31.18(b)(1)(A), (B) and (b)(2)(A), (B) | 28 | Stolen cargo, cargo explicitly represented as stolen, failure to deliver the entire cargo and breaking the seal each have four value bands under (c). Only (c)(1)–(3) also have an increased grade under (e). Both driver alternatives require the contract and the specific intent linked to (b)(1). |
| §31.19(b)(1)(A), (B) and (b)(2)–(4) | 15 | Five petroleum alternatives each have three value bands under (d). The appropriation and deprivation language of (b)(1) stays separate from the other three paragraphs. Authorization in (3) concerns the seller, while (4) concerns the method and requires financial benefit. |
| §31.19(b-1) | 3 | Equipment and materials have their own definition in (a)(1) and bands under (e). Both appropriation provisions use the effective-consent condition in (c). |

For cargo, §31.18(d) includes any vehicle stolen or damaged in the same criminal episode. No band is assigned below $1,500. The uncertain-value range in §31.08(c) crosses that threshold and cannot alone establish the lowest band. Section 31.09 aggregation is conditional. The packet does not determine whether a seller or method had Commission authorization.

## Version boundaries

- [H.B. 1215 §§1, 4](https://capitol.texas.gov/tlodocs/82R/billtext/html/HB01215F.htm) added §31.17 effective September 1, 2011.
- [S.B. 1828 §§3, 4](https://capitol.texas.gov/tlodocs/84R/billtext/html/SB01828F.htm) added §31.18 effective September 1, 2015. [S.B. 1488 §§15.001, 25.001](https://capitol.texas.gov/tlodocs/85R/billtext/html/SB01488F.htm) corrected the driver cross-reference on September 1, 2017.
- [S.B. 1871 §§1, 2](https://capitol.texas.gov/tlodocs/85R/billtext/html/SB01871F.htm) added §31.19 effective September 1, 2017. [S.B. 1806 §§4, 6, 8, 9](https://capitol.texas.gov/tlodocs/89R/billtext/html/SB01806F.htm) amended the offense effective September 1, 2025. Earlier law governs if any element occurred before that date. The separate seizure transition in §6 does not set the offense date.

## Earlier petroleum grades

The 2017 version covered handling and connection conduct in former §31.19(b)(1) and (2). For those two paths each penalty gives the former ordinary range before the current range. Former (d)(1) was state jail below $10,000, (d)(2) third degree from $10,000 to under $100,000, (d)(3) second degree from $100,000 to under $300,000 and (d)(4) first degree at $300,000 or more. The 2025 amendment introduced separate (b)(2)–(4) and (b-1) routes. Their new grades do not apply to earlier conduct. The selector identifies the version and does not infer an offense date.

## Reproduction

The [comparison](../scripts/data-review/output/texas-cargo-petroleum-comparison.json) covers 31 section texts, including 27 retained objects. The [enrolled excerpts](../scripts/data-review/output/texas-cargo-petroleum-enactments.json) identify the section spans and the full document hashes. The compact manifest appends 880 bindings after 1,408 unchanged records. The in-memory seed has 1,456 records, 1,366 selectable IDs, 90 holds, 558 sources and 18,585 bindings. These figures describe local checks only.

```sh
node --import tsx scripts/data-review/texas-verification/replay-assault-intoxication.ts cargo-petroleum
node --import tsx scripts/data-review/compact-texas-manifest.ts --check
npx vitest run tests/texas-cargo-petroleum.test.ts tests/texas-special-theft.test.ts tests/ny-tx-source-monitor.test.ts
npm run test:batch-consistency
```
