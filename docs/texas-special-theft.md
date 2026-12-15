# Texas trade secrets and multichannel services

The [49 choices](../shared/texas-special-theft.json) separate the conduct and grade under [Penal Code Chapter 31](https://tcss.legis.texas.gov/resources/PE/htm/PE.31.htm). These are alternative descriptions. A count of choices does not determine how many charges can be brought.

| Subdivision | Choices | Scope |
|---|---:|---|
| §31.05(b)(1)–(3) | 12 | Stealing, copying and communication or transmission each have an ordinary grade and three intent alternatives under (c). Only stealing links §31.03. Enhanced choices bind the [foreign-government definition](https://tcss.legis.texas.gov/resources/ED/htm/ED.51B.htm#51B.001) in §51B.001(5). |
| §31.12(a)(1)(A)–(B), (2)(A)–(B), (3), (4) | 35 | Seven applications separate the system and receiver alternatives and distinguish alteration from use in (4). Each has five paths under (d). Subsection (e) lists connections, attachments, modifications and acts of tampering as separate offenses. |
| §31.13(a) | 1 | The eight listed acts require remuneration and intent to aid a §31.12 offense. |
| §31.14(a) | 1 | Sale or lease requires intent to aid a §31.12 offense. This section has its own satellite antenna and comptroller wording. |

For §31.12(d), the ordinary Class C range is separate from one previous conviction under the same section (Class B) and at least two (Class A). Under §12.43(d), the specific §31.12(d) repeat provisions control. The §31.13 and §31.14 records retain §12.43(a). The remuneration path uses (d)(2). The special fine and confinement minimums require both remuneration and at least two previous convictions under this section. The otherwise lawful antenna provisions are specific to each section. The general punishment checks include the scope of [Chapter 12](https://tcss.legis.texas.gov/resources/PE/htm/PE.12.htm) and [article 42.014](https://tcss.legis.texas.gov/resources/CR/htm/CR.42.htm#42.014). Section 12.50(b) lists §31.03, without extending that listing to the rest of Chapter 31.

## Evidence

The [comparison](../scripts/data-review/output/texas-special-theft-comparison.json) covers [24 retained sections](../scripts/data-review/output/texas-special-theft-evidence.json) including 19 reused objects and five additions. Both [enrolled acts](../scripts/data-review/output/texas-special-theft-enactments.json) include section offsets and hashes. Prior law governs if any element occurred before the respective date.

- [H.B. 1876](https://capitol.texas.gov/tlodocs/76R/billtext/html/HB01876F.htm), §§1–3, 5 and 6, applies the multichannel changes from September 1, 1999. The print includes page and line numbers.
- [H.B. 127](https://capitol.texas.gov/tlodocs/89R/billtext/html/HB00127F.htm), §§2–4, 6 and 10, applies the trade secret changes from September 1, 2025.

The offline manifest retains all 1,359 previous records in order and adds 565 bindings. It has 1,408 records, 1,318 selectable candidates, 90 holds, 554 sources and 17,705 links. Saved Texas answers without reviewed IDs require reselection for these sections. Spanish and Chinese display the marked English fallback. Historical applications, independent language review and the remaining [TX-07 scope](state-completion/texas.md) stay separate. No import, receipt or production change is included.

```sh
node --import tsx scripts/data-review/texas-verification/replay-assault-intoxication.ts special-theft
node --import tsx scripts/data-review/compact-texas-manifest.ts --check
npx vitest run tests/texas-special-theft.test.ts tests/texas-family-placement.test.ts tests/ny-tx-source-monitor.test.ts
npm run test:batch-consistency
```
