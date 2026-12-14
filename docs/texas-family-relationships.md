# Texas Chapter 25 relationship offenses

The [catalog entries](../shared/texas-family-relationships.json) use the current [Penal Code Chapter 25](https://tcss.legis.texas.gov/resources/PE/htm/PE.25.htm). The first reference identifies conduct, the next grade and same-section qualifications. Each row has an exact ID. A section number or shared conduct code cannot establish a unique identity.

| Conduct | Distinction | Grade |
| --- | --- | --- |
| §25.01(a)(1)(A) | The actor is legally married. Marriage or purported marriage except for that prior marriage. | §25.01(e), (e)(1) or (e)(2) |
| §25.01(a)(1)(B) | The actor is legally married. Texas cohabitation under §25.01(b). | Same three alternatives |
| §25.01(a)(2)(A) | The actor knows the other person is married. Marriage or purported marriage except for that prior marriage. | Same three alternatives |
| §25.01(a)(2)(B) | The actor knows the other person is married. Texas cohabitation under §25.01(b). | Same three alternatives |
| §25.02(a)(1) | Ancestor or descendant by blood or adoption | Second degree under §25.02(c) |
| §25.02(a)(2) through (6) | Five separate relationship choices with the statutory blood, adoption and step-relationship qualifications | Third degree under §25.02(c) |

For each bigamy theory, the default is third degree. The other person's age at the offense controls the two alternatives, second degree at 17 and first degree at 16 or younger. The §25.01(c) defense is specific to (a)(1). The jury submission rule is in §2.03. The [Family Code](https://tcss.legis.texas.gov/resources/FA/htm/FA.1.htm) supplies marriage presumptions. Section 2.401 restricts informal marriage and uses a different test from §25.01(b). Section 6.202 includes later validation and a putative spouse exception. No civil status or validity finding follows from choosing a charge.

The Chapter 62 references apply only to the six §25.02 choices. None of the twelve §25.01 entries uses them. A saved answer without a reviewed ID requires reselection even when a §25.02 subdivision has a single current entry. The subdivision alone cannot establish which grading rule applied across the 2009 change described below.

Both forms of conduct in §25.02(b) are included in each relationship choice. [Code of Criminal Procedure Chapter 62](https://tcss.legis.texas.gov/resources/CR/htm/CR.62.htm) separates reportability, the duty to register and duration. Section 25.02 appears on the prior-conviction side of §12.42(c)(2)(B)(ii). That listing alone cannot impose §12.42(c)(2) on a current §25.02 count.

## Evidence and application limits

The [26 sections](../scripts/data-review/output/texas-family-relationships-evidence.json) and [official comparison](../scripts/data-review/output/texas-family-relationships-comparison.json) include 20 reused objects and six additional Family Code sections. The sentencing references cover ordinary adult ranges, qualifying prior convictions and limits on shared rules. A reference to §12.50, a bias finding, supervision or parole does not by itself establish applicability.

The [enrolled text and offsets](../scripts/data-review/output/texas-family-relationships-enactments.json) retain prior language in brackets. Each transition preserves earlier law if any element occurred before the effective date.

- [S.B. 6](https://capitol.texas.gov/tlodocs/79R/billtext/html/SB00006F.htm), §§4.03, 4.04, 4.19 and 5.02, September 1, 2005.
- [H.B. 2385](https://capitol.texas.gov/tlodocs/81R/billtext/html/HB02385F.htm), §§1–3, September 1, 2009. The second-degree reference changed from §25.02(a)(6) to (a)(1).
- [H.B. 253](https://capitol.texas.gov/tlodocs/82R/billtext/html/HB00253F.htm), §§4, 5 and 8, September 1, 2011. The §25.01 grading change has its own transition in §5.

Earlier versions, disputed marriage facts, case-specific applications and individualized registration or sentencing determinations remain outside this current-text comparison. Spanish and Chinese display the English fallback. Remaining Chapter 25 work stays on the [ledger](state-completion/texas.md).

## Offline verification

All 1,297 earlier manifest records remain in order, including 90 holds. The 18 additions have 344 bindings. The resulting offline totals are 1,315 records, 1,225 selectable candidates, 537 sources and 16,370 bindings. No production availability, import, receipt or activation follows from these counts.

```sh
node --import tsx scripts/data-review/texas-verification/replay-assault-intoxication.ts family-relationships
node --import tsx scripts/data-review/compact-texas-manifest.ts --check
npx vitest run tests/texas-family-relationships.test.ts tests/texas-family-duty.test.ts tests/ny-tx-source-monitor.test.ts
npm run test:batch-consistency
```
