# Texas criminal mischief involving services or substantial inconvenience

The [39 choices](../shared/texas-mischief-services.json) pair one conduct provision of [Penal Code §28.03](https://tcss.legis.texas.gov/resources/PE/htm/PE.28.htm#28.03) with one grading provision. Each requires the owner's lack of effective consent. Intentional or knowing damage or destruction under (a)(1), tampering with the required consequence under (a)(2), and markings under (a)(3) keep distinct IDs.

| Grading subdivision | Application | Choices |
|---|---|---:|
| (b)(1)(B) | Substantial inconvenience to others, subject to (b)(3)(A) and (B) and any controlling special grade | 3 |
| (b)(3)(B) | Public water impairment or interruption, or diversion, regardless of loss | 6 |
| (b)(4)(D)(i) | Flood control property, dam, public communications, public transportation, public gas or other public service impairment or interruption, loss below $30,000 | 18 |
| (b)(4)(D)(ii) | Public communications or public gas diversion, loss below $30,000 | 6 |
| (b)(5)(D)(i) and (ii) | Impairment or interruption of property used for public power supply, or diversion of that supply, loss below $150,000 | 6 |

The (a)(2) consequence remains separate from the grading condition. Section 28.03(c) and the permissive jury rule in §2.05(a) travel together on the eight applicable tampering choices only. Water tampering retains §28.06 for the offense element. The water condition alone does not settle a competing dollar grade. Each choice excludes the overriding grades in §28.03(f), (h), (i), (j) and (l). The service definition in (d) is separate from dam and flood control property. The choices do not pick a controlling grade when multiple conditions overlap.

## Changes to §28.03 since the 2015 thresholds

The [earlier packet](../scripts/data-review/output/texas-mischief-special-enactments.json) and [service packet](../scripts/data-review/output/texas-mischief-services-enactments.json) cover the ten acts in the retained section history from 2015 onward. Dates below apply to the specified changes. They do not date every element of the offense.

| Act | Effective date | Provision and comparison |
|---|---|---|
| H.B. 1396 §§5, 6, 30, 31 | September 1, 2015 | Revised loss amounts in (b), (f), (h), (j) and §28.06(d). |
| H.B. 1257 §1 | September 1, 2017 | Added flood control property and dams in (b)(4)(D)(i). |
| H.B. 2817 §2 | September 1, 2017 | Livestock death under (b)(5)(B) and the (k) exception. |
| S.B. 516 §§1, 2 | September 1, 2021 | ATM access under (b)(5)(C) and definition in (g). |
| S.B. 705 §36 | September 1, 2021 | Livestock disease under (i). Date from the §28.03 history, outside the retained bill excerpt. |
| S.B. 224 §2.01 | May 29, 2023 | Converter removal or attempted removal under (b)(4)(E). |
| H.B. 1833 §1 | September 1, 2023 | Moved public power out of (b)(4)(D) to (b)(5)(D). Public gas remains in (b)(4)(D). |
| S.B. 1646 §§1.01, 1.02, 3.03, 3.04 | May 30, 2025 | Added (g)(10) and (l). The Penal Code changes apply to offenses from September 1, 2025. |
| S.B. 1333 §1 | September 1, 2025 | Habitation condition in (b)(6)(B). Reprints the converter, ATM and power provisions. |
| S.B. 766 §50 | September 1, 2025 | Commission name in the service definition in (d). |

H.B. 1833's printed (b) does not include S.B. 224's converter addition. [Government Code §311.025(b) and (c)](https://tcss.legis.texas.gov/resources/GV/htm/GV.311.htm#311.025) addresses independent same-session amendments and reenacted text. The current consolidated section and S.B. 1333 both include (b)(4)(E) and (b)(5)(D). No later change identified above resets the earlier special-property dates. The transition clauses use the earlier law when any element predates the applicable change. These rows do not assign historical grades outside their stated versions.

## Offline checks

The [21 comparisons](../scripts/data-review/output/texas-mischief-services-comparison.json) reuse existing sources. The seed appends 595 bindings after 1,509 unchanged records for 1,548 records, 1,458 locally selectable choices, 90 holds, 573 sources and 20,174 links. Production eligibility is untested.

```sh
node --import tsx scripts/data-review/texas-verification/replay-assault-intoxication.ts mischief-services
node --import tsx scripts/data-review/compact-texas-manifest.ts --check
npx vitest run tests/texas-mischief-*.test.ts
npm run test:batch-consistency
```
