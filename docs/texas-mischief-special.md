# Texas criminal mischief involving specific property

The [18 additional choices](../shared/texas-mischief-special.json) preserve the separate conduct and grading provisions of [Penal Code §28.03](https://tcss.legis.texas.gov/resources/PE/htm/PE.28.htm#28.03). The original seven ordinary financial-loss rows remain unchanged. Each new ID identifies both the conduct and the specific grading condition. A section or conduct code alone cannot identify the saved choice.

| Grading path | Conduct | Choices | Applicable condition |
|---|---|---:|---|
| (f) | (a)(1) | 4 | Worship, human burial, public monument or qualifying community center. Loss of at least $750 and under $30,000. |
| (h) | (a)(1) | 3 | Elementary, secondary or qualifying higher education institution. Same loss band. |
| (b)(4)(E) | (a)(1), (2) | 2 | Motor vehicle affected during converter removal or attempted removal. Loss under $30,000. |
| (b)(5)(C) | (a)(1), (2), (3) | 3 | Access to an ATM impaired or interrupted in whole or part. No minimum financial loss. |
| (j)(1)–(2) | (a)(1), (2) | 4 | Transportation communications equipment or a device attached to it. Loss under $150,000. |
| (l)(1)(A) or (B), plus (2) | (a)(1) | 2 | Specified infrastructure component, equipment or wires and resulting impairment or interruption. |

The first three rows carry state jail grades and the last three carry third-degree grades. The tampering route independently requires financial loss or substantial inconvenience to the owner or a third person. The location and property conditions do not replace the underlying conduct requirement. These choices do not decide a conflict between grading paths.

## Versions and definitions

- [H.B. 1396 §§5, 6, 30, 31](https://capitol.texas.gov/tlodocs/84R/billtext/html/HB01396F.htm) supplies the September 1, 2015 amounts for (f), (h), (j) and §28.06(d).
- [S.B. 516 §§1–4](https://capitol.texas.gov/tlodocs/87R/billtext/html/SB00516F.htm) adds the ATM condition and definition reference from September 1, 2021.
- [S.B. 224 §§2.01, 4.05, 6.01](https://capitol.texas.gov/tlodocs/88R/billtext/html/SB00224F.htm) governs the converter branch from May 29, 2023.
- [S.B. 1646 §§1.01–1.03, 3.03, 3.04](https://capitol.texas.gov/tlodocs/89R/billtext/html/SB01646F.htm) took effect May 30, 2025. Its Penal Code changes apply from September 1, 2025. The cross-reference is to the chapter 319 facility definition, separate from the chapter 815 merchant definition at the same number.

Each transition preserves earlier law if any element occurred before the applicable date. These dates describe the selected changes. They do not resolve every historical version of each dependency. The institution definition comes from [Education Code §61.003(8)](https://tcss.legis.texas.gov/resources/ED/htm/ED.61.htm#61.003). The equipment references use [Transportation Code §§541.202 and 541.304](https://tcss.legis.texas.gov/resources/TN/htm/TN.541.htm). The critical infrastructure incorporation includes [Water Code §26.048(e)(1)](https://tcss.legis.texas.gov/resources/WA/htm/WA.26.htm#26.048).

## Reproduction

The [comparison](../scripts/data-review/output/texas-mischief-special-comparison.json) checks 25 statutory texts including 22 reused sources. The [bill packet](../scripts/data-review/output/texas-mischief-special-enactments.json) records SHA-256 for the downloaded bytes and selected sections. Section offsets refer to the full HTML after replacing tags with spaces, decoding HTML entities and collapsing whitespace. The retained section texts are joined with line breaks.

```sh
node --import tsx scripts/data-review/texas-verification/replay-assault-intoxication.ts mischief-special
node --import tsx scripts/data-review/compact-texas-manifest.ts --check
npx vitest run tests/texas-mischief-special.test.ts tests/texas-property-loss.test.ts tests/ny-tx-source-monitor.test.ts
npm run test:batch-consistency
```

The local seed adds 299 bindings after 1,491 unchanged records. It contains 1,509 records, 1,419 locally selectable choices, 90 holds, 573 sources and 19,579 links. Other §28.03 conditions remain in TX-07. No production import or verification is included.
