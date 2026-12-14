# Texas family offenses and custody transfers

The [44 choices](../shared/texas-family-placement.json) are based on [Penal Code Chapter 25](https://tcss.legis.texas.gov/resources/PE/htm/PE.25.htm). Each first reference identifies conduct. The next carries the grade and same-section conditions. Each row has its own ID. Some alternatives can overlap in one event. The number of choices does not indicate the number of charges in a case.

| Conduct | Choices | Boundaries |
|---|---:|---|
| §25.06(a)(1) and (2) | 3 | Escape, substantial absence, or absence without intent to return. All three retain the under-18 condition, knowledge of harboring and criminal negligence about both statutory facts. The two 24-hour notice defenses use different recipients and discovery events. |
| §25.08(a)(1) and (2) | 20 | Four adoption transfer alternatives, each with the ordinary grade and four distinct intent grounds. The value exceptions in (b) use §2.02. |
| §25.081(b)(1) and (2) | 14 | Conducting a transfer and facilitating or participating are separate. Each has the ordinary grade and six distinct intent grounds. The references include Family Code §162.026 and all five §25.081(d) exclusions. |
| §25.09(a) | 4 | Adoption and other permanent physical custody each distinguish an ordinary allegation from a previous conviction under this section. The identified licensed agency exclusion and both definitions are retained. |
| §25.10(b) | 3 | Taking, retaining or concealing. Each requires knowledge of interference and retains both definitions and the governmental authorization limit. |

[Chapter 2](https://tcss.legis.texas.gov/resources/PE/htm/PE.2.htm) distinguishes a labeled defense under §2.03 from a labeled exception under §2.02. The separate nonapplication clauses in §§25.081(d), 25.09(b) and 25.10(d) retain their own wording. Every enhanced intent choice binds the named target section. The intent condition does not establish a separate conviction. Section 25.081 cross-references [Family Code Chapter 162](https://tcss.legis.texas.gov/resources/FA/htm/FA.162.htm) and [Chapter 262](https://tcss.legis.texas.gov/resources/FA/htm/FA.262.htm). Specific interstate, voluntary delivery, agency payment and governmental authorization applications need separate verification. The references to cross-cutting punishment provisions include applicability checks. Their presence alone establishes no increase.

## Evidence and dates

The [section comparison](../scripts/data-review/output/texas-family-placement-comparison.json) covers 45 sections, including 34 reused [source objects](../scripts/data-review/output/texas-family-placement-evidence.json) and 11 additional ones. The [four enrolled acts](../scripts/data-review/output/texas-family-placement-enactments.json) retain amendment and timing spans, with superseded language in brackets.

- [H.B. 2014](https://capitol.texas.gov/tlodocs/82R/billtext/html/HB02014F.htm) §§4.01 and 5.01–5.02, 5.04 supply the 2011 §25.08(c) amendment and timing.
- [H.B. 834](https://capitol.texas.gov/tlodocs/85R/billtext/html/HB00834F.htm) §§1, 3–6 introduced §25.081 and changed §25.09(a) effective September 1, 2017. Section 5 expressly addresses §25.09.
- [S.B. 1488](https://capitol.texas.gov/tlodocs/85R/billtext/html/SB01488F.htm) §§22.056 and 25.001 supply the Estates Code references in §25.10(a) from September 1, 2017.
- [H.B. 1540](https://capitol.texas.gov/tlodocs/87R/billtext/html/HB01540F.htm) §§52–53, 63(d) and 65 changed the intent lists in §§25.08(c) and 25.081(c) from September 1, 2021. Earlier law applies if any element occurred before that date.

## Offline checks

The first 1,315 manifest records remain identical. Adding 766 bindings yields 1,359 records, 1,269 offline selectable candidates, 548 sources and 17,136 links. The 90 existing holds remain. Saved Texas answers for these sections require an exact reviewed ID because a code alone does not distinguish the conduct and grade. Spanish and Chinese retain the marked English fallback. Earlier conduct, remaining chapter applications and language review remain on the [Texas ledger](state-completion/texas.md). No receipt, import or production action is included.

```sh
node --import tsx scripts/data-review/texas-verification/replay-assault-intoxication.ts family-placement
node --import tsx scripts/data-review/compact-texas-manifest.ts --check
npx vitest run tests/texas-family-placement.test.ts tests/texas-family-relationships.test.ts tests/ny-tx-source-monitor.test.ts
npm run test:batch-consistency
```
