# Texas licensed handgun trespass

Eight local catalog choices use the current version of [Penal Code §§30.06 and 30.07](https://tcss.legis.texas.gov/resources/PE/htm/PE.30.htm#30.06). These are licensed-carry offenses. The two elements in (a)(1) and (2) apply together. The separate notice choices identify routes to a grade and do not imply separate offenses for each notice.

| Carry under a license | Notice and grading | Local ID suffix | Grade |
| --- | --- | --- | --- |
| §30.06(a) concealed or §30.07(a) open | (b), (d) oral | oral | Class C, maximum $200 |
| Same | (b), (c)(3)(A), (d) exact card or document | document | Class C, maximum $200 |
| Same | (b), (c)(3)(B), (d) posted sign | sign | Class C, maximum $200 |
| Same | (b), (d) personal oral notice after entry followed by failure to depart | remain | Class A, up to one year in jail, up to $4,000 or both |

For both sections, the sign in (c)(3)(B) incorporates the wording in (c)(3)(A). The sign rows bind both clauses. The government-property exception also draws on the place and license definitions in [§46.03(c)(1) through (5)](https://tcss.legis.texas.gov/docs/PE/htm/PE.46.htm#46.03), including (3-a) and (4-a).

The first three rows exclude the fourth. Each path has a separate ID for each carry method. Signs require both languages, size, contrast and visibility. Section 30.07 adds placement at each entrance. Each choice identifies the prompt departure defense at §30.06(g) or §30.07(h). Open carry also addresses §30.07(f). Each row binds the governmental-property exception in (e), §46.03, the housing and hotel defenses in (e-1) through (e-4), and the emergency and medical defenses. Sections 2.02 and 2.03 distinguish exceptions and defenses. The Class A choices separately reference §§12.21 and 12.43(a) and the Government Code license consequences, including the distinction between suspension on a charge and revocation for later ineligibility.

Saved answers lacking an ID do not automatically resolve among notice routes. The reviewed English explanation is the fallback until language review. A primary binding in Chapter 30 does not establish full coverage of earlier law or every application.

## Versions and sources

[H.B. 4995 §§5, 6, 11 and 12](https://capitol.texas.gov/tlodocs/89R/billtext/html/HB04995F.htm) adds §30.06(f-2) and §30.07(g-2) from September 1, 2025. These choices describe that version. The earlier law applies if any element occurred before that date. The date identifies the added tactical medical professional defense, not the inception of either grade.

| Enrolled acts | Evidence retained |
| --- | --- |
| 84R H.B. 910 §§41–44, 52–53 | Concealed-carry changes and the open-carry provision from January 1, 2016. The §52 transition names §30.06. |
| 85R H.B. 435 | Volunteer emergency services |
| 86R H.B. 302 and H.B. 121 | Housing and prompt departure |
| 87R H.B. 2112, S.B. 550 and H.B. 1927 | Holster, license and prohibited-place amendments |
| 87R S.B. 20 and H.B. 1069 | Hotel guests and first responders |
| 88R H.B. 4595 §24.002(18) and (19) | First responder amendments |
| 89R H.B. 4995 | Tactical medical professionals and transition |

The files under `scripts/data-review/output/texas-licensed-trespass-*.json` record 31 current statute comparisons, 12 identical retained documents and 19 new ones, plus 11 enrolled acts outside the statute manifest. Each act records the official URL, acquisition time, raw HTML and normalized SHA-256, and selected text with offsets and hashes. To reproduce offsets, decode the HTML as Windows-1252, replace tags with spaces, unescape entities, collapse whitespace and trim before the signature separator of 30 underscores. Offsets are zero-based and end-exclusive. Plain text excerpts do not encode underline markup. The monitor inventory conservatively associates each enrolled act with the family and routes statutory dependencies by actual binding.

## Offline checks

The compact manifest preserves the first 1,575 expanded records and adds eight with 200 bindings. Local totals are 1,583 records, 1,493 selectable, 90 held, 593 sources and 20,860 links. These counts describe a local seed only.

```sh
node --import tsx scripts/data-review/texas-verification/replay-assault-intoxication.ts licensed-trespass
node --import tsx scripts/data-review/compact-texas-manifest.ts --check
node --import tsx scripts/source-monitor/ny-tx-monitor.mjs --inventory --state both
npx vitest run tests/texas-*.test.ts tests/ny-tx-source-monitor.test.ts --maxWorkers=3
npm run test:batch-consistency
npm run check
npm run build
```

The release fixture runs `tests/e2e/texas-ranked-possession-release.spec.ts` under `playwright.release.config.ts` and checks statewide results plus four category filters. No database import, receipt, monitor schedule or release is part of this packet.
