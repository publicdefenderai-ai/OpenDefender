# Texas baseline readiness

This change audits the 15 selectable Texas records outside the newer reviewed-family packages. Four DWI records retain their independently reviewed source bindings. Eleven historical records require an exact reviewed selection before guidance or output can use them. Source presence and an eligible import record do not establish that a legacy charge's conduct, grading and consequences were reviewed.

## Scope and routing

| Historical ID | Replacement review owner |
|---|---|
| tx-involuntary-manslaughter | TX-02: homicide and inchoate offenses |
| tx-criminally-negligent-homicide | TX-02 |
| tx-criminal-attempt | TX-02 |
| tx-conspiracy | TX-02 |
| tx-criminal-solicitation | TX-02 |
| tx-sexual-exploitation-of-minor | TX-15: sexual performance and related offenses |
| tx-possession-of-prohibited-weapon | TX-16: weapons |
| tx-insurance-fraud | TX-10: insurance and financial offenses |
| tx-money-laundering | TX-10 |
| tx-aiding-and-abetting | TX-21: general responsibility and applicability |
| tx-rico-organized-crime | TX-20: organized criminal activity |

These owners refer to the statewide completion ledger. No automatic successor is assigned. In particular, party responsibility is not treated as a new standalone offense. Existing subdivision-specific reviewed replacements remain available.

The preserved baseline choices are `tx-dui-first-offense`, `tx-dui-second-offense`, `tx-dwi-bac-015` and `tx-dwi-open-container`.

## Source comparison

The historical records each have one retained section binding. That is insufficient to validate their combined conduct, sentencing, defenses and consequence statements. Examples of material differences include the ordinary second-degree grading of manslaughter, the state-jail grading of criminally negligent homicide, the offense-category rules and special branch for attempt, and value-based Texas money-laundering grades. Generic federal RICO and money-laundering consequences are not substituted for Texas provisions.

Official statutory sources for the affected families:

- [Penal Code Chapter 19](https://tcss.legis.texas.gov/resources/PE/htm/PE.19.htm), §§19.04–19.05.
- [Chapter 15](https://tcss.legis.texas.gov/resources/PE/htm/PE.15.htm), §§15.01–15.03.
- [Chapter 43](https://tcss.legis.texas.gov/resources/PE/htm/PE.43.htm), §43.25.
- [Chapter 46](https://tcss.legis.texas.gov/resources/PE/htm/PE.46.htm), §46.05.
- [Chapter 35](https://tcss.legis.texas.gov/resources/PE/htm/PE.35.htm), §35.02.
- [Chapter 34](https://tcss.legis.texas.gov/resources/PE/htm/PE.34.htm), §34.02.
- [Chapter 7](https://tcss.legis.texas.gov/resources/PE/htm/PE.7.htm), §§7.01–7.02.
- [Chapter 71](https://tcss.legis.texas.gov/resources/PE/htm/PE.71.htm), §71.02.
- [Chapter 12](https://tcss.legis.texas.gov/resources/PE/htm/PE.12.htm), applicable ordinary sentencing categories.

This packet withholds unsupported legacy applications; it does not publish replacement legal conclusions or mark these families complete. The broader outside-code inventory remains a separate discovery task in the completion ledger.

## Runtime and retained evidence

Against PR #385, configured records remain 1,133. Offline selectable records change from 1,054 to 1,043; held identities change from 79 to 90. Only the eleven dispositions and their reasons change in the manifest. All original record order, provision bytes and 442 content objects are preserved. The generated selectable seed contains 433 sources and 12,774 links/snapshots; historical evidence that is no longer needed by selectable records remains in the manifest.

Selectors, direct ID lookups, explanations, stored eligibility and provenance withhold these identities. Saved historical narratives are hidden on screen and in browser print; dedicated PDF generation refuses them. Exact legacy IDs take precedence over inconsistent reviewed classification data. Known reviewed names containing commas are preserved without substring aliases. Charge-free Texas plans and reviewed DWI choices continue to work.

Historical golden tests project only the eleven old disposition fields to compare prior immutable payloads. Separate independent tests require all eleven current holds and reject a mutation restoring any of them to retained eligibility. The projection never affects runtime data.

No production import, receipt change, publication or database operation is included. Merge #385 first, then retarget this draft to main.
