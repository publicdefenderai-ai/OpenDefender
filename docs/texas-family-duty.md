# Texas custody, enticement and support

The [TX-05 choices](../shared/texas-family-duty.json) separate nine applications under [Texas Penal Code Chapter 25](https://tcss.legis.texas.gov/resources/PE/htm/PE.25.htm). The first reference identifies the conduct. The next identifies the grade and any same-section qualifications. Several alternatives can describe the same conduct. The number of choices does not determine the number of offenses.

| Conduct | Grade provision | Scope |
| --- | --- | --- |
| §25.03(a)(1) | (d), state jail felony | Known violation of express custody terms, including a temporary order |
| §25.03(a)(2) | (d), state jail felony | Pending case, court-specific geographic boundary, permission and intent. The return defense in (c) belongs here alone. |
| §25.03(a)(3) | (d), state jail felony | International branch. Separate (c-1) affirmative defenses, (c-2) exclusion and (e) prosecution priority. |
| §25.03(b) | (d), state jail felony | Noncustodial parent, knowing enticement or persuasion and intent to interfere |
| §25.031(a) | (b), state jail felony | Compensated agreement, ordered custody or physical possession, including delegated care |
| §25.04(a) | (b), Class B or third-degree felony | Two choices separated by the trial showing of intended felony against the child |
| §25.05(a) | (f), state jail felony | Two alternatives for the person's child, under 18 or covered by a support order. Both include (b) through (e). |

The [section evidence](../scripts/data-review/output/texas-family-duty-evidence.json) and [comparison](../scripts/data-review/output/texas-family-duty-comparison.json) cover 37 sections, including 28 reused source objects. The default and affirmative defense rules remain separate under [§§2.03 and 2.04](https://tcss.legis.texas.gov/resources/PE/htm/PE.2.htm). The international application includes the [Family Code §71.004](https://tcss.legis.texas.gov/resources/FA/htm/FA.71.htm#71.004) cross-references and the separate [§20.03](https://tcss.legis.texas.gov/resources/PE/htm/PE.20.htm#20.03) overlap rule. The Chapter 20 definitions are bound to that overlap. The support alternatives distinguish the parental duty from the terms and duration of [court-ordered support](https://tcss.legis.texas.gov/resources/FA/htm/FA.154.htm). The penalty evidence includes [Chapter 12](https://tcss.legis.texas.gov/resources/PE/htm/PE.12.htm). The bias, disaster and registration provisions are scope checks. These choices do not assert an automatic enhancement or registration requirement.

## Enacted text and limits

The [enrolled-text file](../scripts/data-review/output/texas-family-duty-enactments.json) records acquisition times, original HTML hashes, decoded text and section offsets.

- [H.B. 95](https://capitol.texas.gov/tlodocs/80R/billtext/html/HB00095F.htm) §§1–4 covers the 2007 amendments, including the agreement provision.
- [H.B. 3439](https://capitol.texas.gov/tlodocs/82R/billtext/html/HB03439F.htm) §§2, 4–5 and [S.B. 1551](https://capitol.texas.gov/tlodocs/82R/billtext/html/SB01551F.htm) §§3, 6–7 separately supply the 2011 international provisions. Their wording differs, including the presence of “of” after “outside.” The displayed conduct follows the current codification.
- [H.B. 3025](https://capitol.texas.gov/tlodocs/88R/billtext/html/HB03025F.htm) §§3, 5–6 adds the prosecution rule in §25.03(e). The transition is specific to that rule. Each retained act preserves the earlier law when any element predates its effective date.

The §25.04 and §25.05 sections retain the codifier's 1999 and 2001 amendment notes. Earlier versions, individual court orders, offense-specific judicial applications and unreviewed consequences are outside this current-text packet. The [remaining family queue](state-completion/texas.md) stays open.

## Verification

The original 1,288 manifest rows retain their order and hashes, including 90 holds. The former generic nonsupport misdemeanor stays held and now also requires reselection in direct lookups and saved guidance. No successor is inferred. Nine additions bring the offline totals to 1,297 rows, 1,207 selectable candidates, 531 sources and 16,026 bindings. Spanish and Chinese retain the English fallback. No database, import, monitor, receipt or release action is authorized.

Run from the repository root.

```sh
node --import tsx scripts/data-review/texas-verification/replay-assault-intoxication.ts family-duty
node --import tsx scripts/data-review/compact-texas-manifest.ts --check
npx vitest run tests/texas-family-duty.test.ts tests/texas-baseline-hold.test.ts tests/ny-tx-source-monitor.test.ts
npm run test:batch-consistency
```
