# Texas converter and copper or brass possession

These [18 choices](../shared/texas-converters-metals.json) describe alternatives under [Penal Code Chapter 31](https://tcss.legis.texas.gov/resources/PE/htm/PE.31.htm). The exact ID distinguishes different predicate offenses within a single grading paragraph. Older answers without a reviewed ID require reselection.

| Conduct | Grading | Choices | Condition |
|---|---|---:|---|
| §31.21(a)(1)–(2) | (d) | 1 | Ordinary state jail felony |
| §31.21(a)(1)–(2) | (e)(1), (2), (3) | 4 | Prior conviction under this section, connected conspiracy concerning a converter under either §28.03 or §31.03, or firearm possession during the offense |
| §31.22(b)(1)–(2) | (e) | 1 | Ordinary state jail felony |
| §31.22(b)(1)–(2) | (f)(1), (2)(A) | 2 | Critical infrastructure source or a prior conviction under this section |
| §31.22(b)(1)–(2) | (f)(2)(B)(i)–(iii) | 5 | Prior copper or brass convictions for mischief, theft, either conspiracy, or a Chapter 71 offense |
| §31.22(b)(1)–(2) | (f)(2)(C)(i)–(ii) | 4 | Connected copper or brass conduct involving conspiracy with three alternative targets, or a Chapter 71 offense |
| §31.22(b)(1)–(2) | (f)(2)(D) | 1 | Firearm possession during the offense |

Each increased grade requires a trial showing and is third degree. Section 15.02 requires a felony object for conspiracy. The Chapter 71 references retain the separate §71.02(a) texts. They do not choose an underlying offense or resolve a historical version. Chapter 71 offense coverage remains a separate ledger task.

## Authorization and dates

- [S.B. 224 §2.04](https://capitol.texas.gov/tlodocs/88R/billtext/html/SB00224F.htm) added §31.21 effective May 29, 2023. Its §4.05 transition names §§28.03, 31.03 and 71.02. The converter record separates the vehicle-owner and ordinary-business presumptions. Section 31.21(c) addresses the business route. The [§2.05(b) jury rule](https://tcss.legis.texas.gov/resources/PE/htm/PE.2.htm#2.05) is specific to a presumption favoring the defendant.
- [S.B. 1646 §§1.03, 1.05, 1.06, 2.01, 3.03 and 3.04](https://capitol.texas.gov/tlodocs/89R/billtext/html/SB01646F.htm) distinguish the May 30, 2025 effective date from the September 1, 2025 Penal Code application date. Section 1.06 amends the organized-crime predicates in §71.02. Earlier law governs if any element occurred before September 1. The §31.01(15) facility definition comes from chapter 319. The separately numbered merchant definition in chapter 815 does not supply that definition.
- [Occupations Code §1956.001(4)](https://tcss.legis.texas.gov/resources/OC/htm/OC.1956.htm#1956.001) is incorporated only through (A) and (B). A match to (C) alone is insufficient. Section 31.22(c) lists authorizations subject to (d), distinct from the converter presumption.

## Evidence and checks

The [official comparisons](../scripts/data-review/output/texas-converters-metals-comparison.json) cover 36 statutory texts including 26 reused evidence objects. The [enrolled acts](../scripts/data-review/output/texas-converters-metals-enactments.json) retain the document hashes and selected section offsets. The local seed adds 381 bindings after 1,456 unchanged manifest records, for 1,474 records, 1,384 locally selectable IDs, 90 holds, 568 sources and 18,966 bindings. Production eligibility is untested.

```sh
node --import tsx scripts/data-review/texas-verification/replay-assault-intoxication.ts converters-metals
node --import tsx scripts/data-review/compact-texas-manifest.ts --check
npx vitest run tests/texas-converters-metals.test.ts tests/texas-cargo-petroleum.test.ts tests/ny-tx-source-monitor.test.ts
npm run test:batch-consistency
```
