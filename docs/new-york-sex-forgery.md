# New York sexual misconduct and forged-instrument research

This research-only packet covers the two remaining wholly unmapped benchmark sections, Penal Law **130.20** and **170.20**. It adds **19 alternative/consent-ground mappings**, not 19 distinct statutory offenses or live choices, and accounts for **18 held institutional applications**. No runtime catalog, guidance, citation, translation, manifest, receipt or eligibility changes are included. Existing New York placeholder holds remain intact.

Base: `38842e5c4aa002db4ea940352785af79dde8ee1b`. This PR is independent of the pending trespass/public-order packet (#306); it does not require that PR's files.

## Exact scope

| Provision | Mapped research alternatives | Held applications |
|---|---:|---:|
| 130.20(1), vaginal sexual contact | Five: force; age; mental disability; mental incapacity; physical helplessness | Six specialized institutional/custodial grounds |
| 130.20(2), oral sexual contact | Same five, independently bound | Same six, independently accounted |
| 130.20(3), anal sexual contact | Same five, independently bound | Same six, independently accounted |
| 130.20(4) | Animal and dead-human-body alternatives | Judicial construction remains a publication prerequisite |
| 170.20 | Uttering and possession alternatives | Judicial and date-specific application remain prerequisites |

All mappings are class A misdemeanors. If imprisonment is imposed, the ordinary maximum is **364 days**. The ordinary individual fine is **$1,000**, with a separate alternative of up to twice gain under 80.05(5), incorporating 80.00(2)–(3). These summaries do not resolve corporate penalties, fees, restitution, registration consequences or special dispositions.

## Consent, defenses and corroboration

The current 130.20(1)–(3) definitions concern **contact**, not the older penetration requirement. Each ordinary incapacity mapping is explicitly based solely on its specified ground; defenses and corroboration cannot be transferred indiscriminately between grounds.

- Force uses 130.05(2)(a) and 130.00(8). The [official post-September-2024 CJI](https://www.nycourts.gov/judges/cji/2-PenalLaw/130_post_9-1-24/130.20%281%29_SM_VSC_Force.pdf) also requires intentional compulsion and limits the instruction to the charged force/threat theory, citing *Williams* and *Grega*. Judicial limits remain publication prerequisites.
- Incapacity uses 130.05(2)(b) and **(3)(a)–(d)**. These repeated letter labels are located within subdivision 3, not confused with the different (2)(a)–(d) consent rules. Mental incapacity's definition requires the specified nonconsensual administration or act; voluntary intoxication alone is not substituted. Physical helplessness and mental disability are separately defined.
- The nonacquiescence rule in 130.05(2)(c) is limited to sexual abuse/forcible touching. The expressed-refusal/reasonable-person rule in (2)(d) is limited to its enumerated rape provisions. Neither becomes a general 130.20 test.
- Section 130.10(1)'s lack-of-knowledge affirmative defense is retained for mental disability, mental incapacity and physical helplessness when lack of consent is based solely on that condition. It is not extended to age or force. Section 25.00's defense/affirmative-defense distinction is retained.
- The separate marriage defense in 130.10(4) is bound for the mapped age and mental-disability grounds. It is not represented as a blanket defense to every incapacity or forcible compulsion. Marriage validity, youth rules and offense-date law still require individualized chronology review.
- Section 130.16's corroboration requirement is separately bound for mental defect/mental incapacity. It is not silently expanded to age or physical helplessness.
- Institutional grounds in **130.05(3)(e), (f), (g), (i), (j), (k)** remain held for each of the three contact subdivisions: 18 applications. The [institutional follow-up packet](new-york-institutional-consent.md) now independently binds their employee/status/duty/notice/marriage conditions and external-law definitions. Historical and actual application prerequisites remain; the original holds are preserved. **Paragraph (h) is excluded rather than held as a possible 130.20 ground**, because its treatment-provider offense list omits 130.20.
- Section 130.20(4) retains the broad 130.00(10) sexual-conduct definition. The [official CJI index](https://www.nycourts.gov/criminal-jury-instructions-model-colloquies/cji2dny-penal-law-article-130) reports no prepared charge for this subdivision. The mapping does not invent a model instruction or resolve all interactions among its definitions.

## Forged instruments

Each 170.20 alternative requires **knowledge of forgery and a separate intent to defraud, deceive or injure**. Under the [official CJI](https://www.nycourts.gov/judges/cji/2-PenalLaw/170/170-20.pdf), the intent includes causing harm; knowledge alone does not prove intent. The instruction cites *Bailey* and *Golb* for these limits.

The statutory definitions of written and forged instruments, false making, completion and alteration are retained. The 2021 vaccine-card addition must be matched to its applicability date before any historical claim. Under 170.35, being the forger is not a defense to possession, but conviction of both forgery and criminal possession concerning the same instrument is barred. The alternative-act mappings are not permission for duplicate convictions. No legacy name or generic MPC citation is silently converted into a reviewed identity.

## Amendment boundary

Two official bill-text documents are retained in addition to the statutes:

- [S3161](https://www.nysenate.gov/legislation/bills/2023/S3161), recorded as signed chapter 777, rewrites 130.20 in §51, including the separate anal-contact paragraph and renumbering the animal/dead-body provision to (4).
- [S8008](https://www.nysenate.gov/legislation/bills/2023/S8008), recorded as signed chapter 23, changes the underlying commencement through §45 to **September 1, 2024, for offenses committed on or after that date**, and preserves earlier-law treatment for earlier conduct. Section 46 specifies the amendment's own immediate/coordinated commencement structure.

The original January date in the underlying bill is not used after the chapter amendment. A publisher revision date is not an effective date. This establishes the bounded 2024 rewrite/commencement chain, **not an exhaustive chronology of every later dependency amendment**, including the current 130.05 text. Statute `effectiveDateStart` fields remain null; all rows remain blocked for API comparison, complete legal-date/CJI review and product publication.

## Evidence and checks

**16 statute documents:** ten reused unchanged from merged research packets and six freshly acquired definitions/defenses/limitations. **Two additional amendment documents** were freshly acquired. Retrieval metadata uses actual acquisition time; no dates were extended. Newly acquired raw HTML page hashes were checked. Reused text hashes and complete metadata were checked against committed packets; original raw downloads from older packets are unavailable in this environment and were not represented as re-fetched.

CJI references were read through the official web pages/PDF viewer. Direct raw download of the forgery instruction returned HTTP 403. These linked judicial references are **not counted as retained, hash-bound documents**, and complete judicial-source packaging remains a prerequisite.

```sh
node scripts/data-review/new-york-sex-forgery/review.mjs --check
npx vitest run tests/new-york-sex-forgery.test.ts
npm run check
```

The API collector remains candidate-only, writing to a new directory outside the checkout. No API acquisition, import, receipt issuance or production operation was performed.

## Benchmark milestone and next work

On the merged base, 22/28 benchmark sections have at least one mapping. Pending #306 adds four; this packet adds the remaining two. **Together, all 28 would have some research mapping—not complete subsection coverage, publication clearance or live accuracy.** The benchmark is purposive, not a frequency ranking.

Next work should consolidate exact mapped/held scopes and publication prerequisites rather than inflate section counts with overlapping alternatives. Specialist assault, property duplicate-number and contempt/institutional holds remain explicit. The reusable lesson is to locate repeated subdivision labels within their parent provision and independently test defense/corroboration scope, not merely regenerate matching evidence hashes.
