# Texas real property theft

The [17 choices](../shared/texas-realty-theft.json) separate the two types of conduct in [Penal Code §31.23](https://tcss.legis.texas.gov/resources/PE/htm/PE.31.htm#31.23). Paragraph (b)(1) concerns the property or interest owner's consent and deprivation. Paragraph (b)(2) concerns the benefit owner's consent and deprivation. Both cover attempts. [S.B. 16](https://capitol.texas.gov/tlodocs/892/billtext/html/SB00016F.htm) added this section effective December 4, 2025. Earlier law applies if any element occurred before then.

| Conduct | Value shown at trial | Ordinary grade | Increased grade | Choices |
|---|---|---|---|---:|
| (b)(1), (c)(1) | Real property under $300,000 | Second degree | First degree | 5 |
| (b)(1), (c)(2) | Real property $300,000 or more | First degree | Unresolved | 1 |
| (b)(2), (d)(1) | Benefit received under $30,000 | Third degree | Second degree | 5 |
| (b)(2), (d)(2) | Benefit received $30,000 to under $150,000 | Second degree | First degree | 5 |
| (b)(2), (d)(3) | Benefit received $150,000 or more | First degree | Unresolved | 1 |

Section 31.23(f) uses the local appraisal roll for the offense tax year only for (c). Each five-choice group has one ordinary choice and four separate increases based on conditions at the time of the offense shown at trial. Paragraphs (e)(1)(A), (B) and (C) concern an elderly, disabled or nonprofit owner respectively. Paragraph (e)(2) requires the specified residence homestead exemption. The two first-degree bands each have only the ordinary choice. All eight upper-band combinations under (e) and cases with unresolved value remain outside the available choices. An older answer with only the section number cannot pick a branch.

[Property Code §12.019](https://tcss.legis.texas.gov/resources/PR/htm/PR.12.htm#12.019) supplies the transfer definition. [Code of Criminal Procedure art. 42.0376](https://tcss.legis.texas.gov/resources/CR/htm/CR.42.htm#42.0376) addresses restitution. Its conveyance and insurance provisions are scoped to the property-value component.

## Evidence and checks

The [comparison](../scripts/data-review/output/texas-realty-theft-comparison.json) covers 24 sections including 22 reused sources. [Enactment evidence](../scripts/data-review/output/texas-realty-theft-enactments.json) records the bill identity. The local seed preserves 1,474 prior records, adds 314 bindings and totals 1,491 records, 1,401 locally selectable IDs, 90 holds, 570 sources and 19,280 bindings. Production eligibility is untested.

```sh
node --import tsx scripts/data-review/texas-verification/replay-assault-intoxication.ts realty-theft
node --import tsx scripts/data-review/compact-texas-manifest.ts --check
npx vitest run tests/texas-realty-theft.test.ts tests/texas-converters-metals.test.ts tests/ny-tx-source-monitor.test.ts
npm run test:batch-consistency
```
