# Texas criminal mischief involving a habitation and a weapon

## Six choices under §28.03(b)(4)(B)

Each [choice](../shared/texas-mischief-weapons.json) combines one intentional or knowing act under [Penal Code §28.03(a)](https://tcss.legis.texas.gov/resources/PE/htm/PE.28.htm#28.03) without the owner's effective consent with a cause of damage to or destruction of a habitation. The financial loss must be less than $2,500.

| Conduct | Firearm under (g)(2) and §46.01(3) | Explosive weapon under (g)(1) |
|---|---|---|
| (a)(1) Damage or destruction | `tx-pc-28-03-habitation-firearm-damage` | `tx-pc-28-03-habitation-explosive-damage` |
| (a)(2) Tampering with loss or substantial inconvenience to the owner or a third person | `tx-pc-28-03-habitation-firearm-tamper` | `tx-pc-28-03-habitation-explosive-tamper` |
| (a)(3) Markings | `tx-pc-28-03-habitation-firearm-mark` | `tx-pc-28-03-habitation-explosive-mark` |

The tampering and marking paths independently require the additional damage or destruction and its weapon cause. The explosive definition comes from §28.03(g)(1). Only the firearm path incorporates [§46.01(3)](https://tcss.legis.texas.gov/resources/PE/htm/PE.46.htm#46.01). The state jail classification is separate from [§12.35(c)](https://tcss.legis.texas.gov/resources/PE/htm/PE.12.htm#12.35) third-degree punishment. The latter includes a trial-proof requirement for deadly-weapon involvement or a qualifying prior final conviction. The ordinary range is separately labeled. [Section 12.42](https://tcss.legis.texas.gov/resources/PE/htm/PE.12.htm#12.42) distinguishes a third-degree offense from state jail punishment and supplies the habitual range for qualifying sequential prior convictions under (d).

[H.B. 1396 §§5, 6, 30 and 31](https://capitol.texas.gov/tlodocs/84R/billtext/html/HB01396F.htm) set the threshold and loss fallback from September 1, 2015. [S.B. 1333 §§1, 4 and 5](https://capitol.texas.gov/tlodocs/89R/billtext/html/SB01333F.htm) added the express exception from September 1, 2025. Earlier law applies to each change if any element predates its effective date. The [intervening acts table](texas-mischief-services.md) records the other amendments. Under (b)(6)(B), the grade is second degree for the specified habitation damage or destruction with loss of at least $1,000 but under $300,000 and criminal trespass shown at trial. That includes the overlap beginning at $1,000 in these weapon branches. The §28.06(d) fallback alone cannot establish that threshold. The [trespass choices](texas-mischief-residual.md) remain distinct. The new choices exclude controlling (f), (h), (i), (j) and (l) grades.

## TX-H08 research inventory

[Six withheld paths](../scripts/data-review/output/texas-mischief-livestock-holds.json) pair (a)(1), (2) and (3) with the two disease alternatives under (i). The statute specifies first degree for covered conduct. No livestock choice enters the manifest. The inventory retains the following boundaries.

- Subsection (i) cites [Agriculture Code §161.001](https://tcss.legis.texas.gov/resources/AG/htm/AG.161.htm#161.001) for livestock. That section names livestock, defines exotic livestock and addresses carcasses in specific subchapters. [Section 1.003(3)](https://tcss.legis.texas.gov/resources/AG/htm/AG.1.htm#1.003) contains a code-wide livestock definition. Their application remains open.
- [S.B. 705 §§36, 38 and 42](https://capitol.texas.gov/tlodocs/87R/billtext/html/SB00705F.htm) changed the rule reference effective September 1, 2021, with earlier law governing if any element preceded the change. The retained excerpts cover §§36 and 38. Section 42 and the §28.03 history supply the date.
- Bovine spongiform encephalopathy is expressly named. The separate listed-disease paths require the applicable Texas Animal Health Commission rule version under [§161.041(a)](https://tcss.legis.texas.gov/resources/AG/htm/AG.161.htm#161.041). Subsection (k) names (a)(1) and (2) for its military and regular agricultural labor exclusions.

The offline monitor routes changes in all three Agriculture Code sources, §28.03 and S.B. 705 to the corresponding held paths. S.B. 705 is limited to the three commission-listed paths. The commission rule itself remains outside the inventory.

## Verification

The [comparison](../scripts/data-review/output/texas-mischief-weapons-comparison.json) reuses 20 unchanged sections. All 1,569 existing records remain intact. The six English choices add 123 bindings for 1,575 records, 1,485 locally selectable IDs, 90 existing reselection holds, 574 sources and 20,660 links. Spanish and Chinese retain explicit English fallback. The research holds sit outside these catalog totals. No live availability is claimed.

```sh
node --import tsx scripts/data-review/texas-verification/replay-assault-intoxication.ts mischief-weapons
node --import tsx scripts/data-review/compact-texas-manifest.ts --check
node --import tsx scripts/source-monitor/ny-tx-monitor.mjs --inventory --state both
npx vitest run tests/texas-mischief-*.test.ts tests/ny-tx-source-monitor.test.ts
npm run test:batch-consistency
```

## Punishment boundaries

[Penal Code Chapter 12](https://tcss.legis.texas.gov/docs/PE/htm/PE.12.htm) separates the two ordinary state jail priors in §12.425(a) from the two other, sequential felony priors in (b). The latter sequence also matters under §12.42(d), which excludes §12.35(a) state jail felonies as current and prior offenses. Section 12.425(c) has its own one-prior rule for a current §12.35(c) offense. The application of §12.44 to enhanced punishment remains open for each of the six choices.
