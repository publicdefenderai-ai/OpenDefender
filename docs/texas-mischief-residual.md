# Texas property conditions under §28.03

The [21 choices](../shared/texas-mischief-residual.json) pair an offense subdivision under [Penal Code §28.03](https://tcss.legis.texas.gov/resources/PE/htm/PE.28.htm#28.03) with a specific grading path. Each requires intentional or knowing conduct without the owner's effective consent. Tampering under (a)(2) also requires financial loss or substantial inconvenience to the owner or a third person.

| Grade | Additional conditions | Choices |
|---|---|---:|
| (b)(4)(C)(i) and (ii), state jail felony | Fence used for production or containment, with the listed animal group distinct from [§63.001 game animals](https://tcss.legis.texas.gov/resources/PW/htm/PW.63.htm#63.001). Loss under $2,500. | 12 |
| (b)(5)(B), third degree | Death of cattle, bison or horses caused by the conduct. Subsection (k) expressly identifies (a)(1) and (a)(2). | 3 |
| (b)(6)(B)(i) and (ii), second degree | Damage or destruction of a habitation, loss of at least $1,000 but under $300,000, and criminal trespass shown at trial. The two [§30.05(a)](https://tcss.legis.texas.gov/resources/PE/htm/PE.30.htm#30.05) notice alternatives stay separate. | 6 |

The conduct, result and grade must all be supported. Neither marking nor tampering alone establishes death or damage to a habitation. The §28.06(d) range includes amounts below $1,000, so the range alone does not establish the §28.03(b)(6)(B) minimum. Trespass alone does not establish criminal mischief. The rows do not decide which grade controls an overlap. The overriding §28.03(f), (h), (i), (j) and (l) paths are excluded here. Subsections (b)(4)(B) and (i), competing-grade questions and historical versions remain in the ledger.

## Version and evidence checks

[Enrolled excerpts](../scripts/data-review/output/texas-mischief-residual-enactments.json) match the earlier service packet. H.B. 1396 §§5, 6, 30 and 31 set the 2015 fence threshold and loss fallback. H.B. 2817 §§2–4 added the death condition and exclusions in 2017. S.B. 1333 §§1, 4 and 5 added the habitation-trespass condition in 2025. Each change applies from September 1 of its year. Earlier law applies if any element predates that change.

The [comparison](../scripts/data-review/output/texas-mischief-residual-comparison.json) covers 24 official sections, including 23 reused sources and the game-animal definition. The compact seed keeps the first 1,548 records unchanged and adds 363 links. Totals are 1,569 records, 1,479 locally selectable choices, 90 holds, 574 sources and 20,537 links. Production availability has not been evaluated.

```sh
node --import tsx scripts/data-review/texas-verification/replay-assault-intoxication.ts mischief-residual
node --import tsx scripts/data-review/compact-texas-manifest.ts --check
npx vitest run tests/texas-mischief-*.test.ts
npm run test:batch-consistency
```
