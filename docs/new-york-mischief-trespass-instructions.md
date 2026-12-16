# New York mischief and trespass instruction qualifications

Four bounded instruction qualifications cover the two remaining first-pass identities: `ny-vandalism` under §145.00(1), (3), (4), and `ny-trespass-after-warning` under §140.10(a). They are candidate material for later integration, not additional charges, active explanations or publication clearance. The existing informational-copy packet is unchanged.

## Supported distinctions

- **§145.00(1):** intent concerns damage to another's property, not merely an intentional act. Some damage is necessary even without a monetary threshold. The absence of a right and of reasonable grounds to believe in that right remain elements.
- **§145.00(3):** damage must exceed $250. The instruction distinguishes conscious disregard of a substantial, unjustifiable risk and gross deviation from reasonable conduct from an accident alone, while preserving the voluntary-intoxication qualification. Its valuation rule uses the lesser of repair and replacement cost.
- **§145.00(4):** both intentional equipment disabling/removal and intent to prevent the specified ongoing emergency request are required. The statutory alternatives and ownership-is-not-a-defense rule remain bounded to this subdivision.
- **§140.10(a):** knowing absence of license or privilege and the enclosure condition remain necessary. The CJI's optional stay-away-order passage concerns a person subject to and aware of an order directing them to stay away from the building; it does not say every protective order forbids entry or that a generic warning establishes this subdivision.

The CJI for §145.00(1) attributes the actual-damage qualification to *People v Hills*, 95 NY2d 947 (2000); the trespass instruction attributes its order-of-protection revision to *People v Cajigas*, 19 NY3d 697 (2012). This packet retains the official instruction excerpts, not separately acquired complete opinions or a subsequent-treatment survey.

## Evidence and remaining limits

Four official CJI URLs are retained in `instruction-excerpts.json`, with page locators, actual access time and excerpt hashes. The package byte hash is separately pinned. That original acquisition joined PDF lines and omitted footnote markers. It contained no original PDF bytes. The later acquisition below has its own date and fingerprint. Printed applicability and revision dates are not independently verified enactment chronology.

Statutory lead-in and subdivision spans reuse first-pass source text and original acquisition times. Mental-state text reuses the retained §15.05 document from the trespass/order packet without renewing its date. No statute is silently rewritten to match an instruction.

Spanish and Chinese statements are draft translations. This does not clear §145.00(2), property-ownership special cases, or §140.10(b)–(g). In particular, older school-instruction wording cannot establish current camp-branch coverage. API comparison, applicable-date review, remaining CJI review, full source packaging, exact citation/identity correction and product-path integration remain prerequisites. Existing runtime holds remain intact.

## Fenced or enclosed premises

The [court index](https://www.nycourts.gov/criminal-jury-instructions-model-colloquies/cji2dny-penal-law-article-140) links the [three-page instruction for §140.10(a)](https://www.nycourts.gov/judges/cji/2-PenalLaw/140/140-10%28a%29.pdf). The [retained PDF](../scripts/data-review/new-york-mischief-trespass-instructions/enclosure-court.pdf) and complete page extraction are separate from the earlier excerpts. Both readiness inventories include the PDF, extraction and two verification scripts.

- Page 1 distinguishes entry from remaining after lawful access ended. Its first footnote explains the January 2013 revision.
- Page 2 matches the conditional stay-away-order passage and distinguishes a partly open building under [§140.00(5)](https://www.nysenate.gov/legislation/laws/PEN/140.00).
- Page 3 matches the knowledge passage. The elements retain the enclosure requirement in [§140.10(a)](https://www.nysenate.gov/legislation/laws/PEN/140.10) and refer to [§15.05(2)](https://www.nysenate.gov/legislation/laws/PEN/15.05).

The sentence identified in [People v Cajigas, 19 NY3d 697, 701 (2012)](https://www.nycourts.gov/Reporter/3dseries/2012/2012_07049.htm) concerns unlawful entry in an attempted burglary case. It does not establish the separate enclosure element. Only the normalized sentence digest and locator are retained for that comparison. The original opinion page was unavailable for direct download. The offline checks do not establish subsequent treatment or enactment history.

## Checks

From the repository root, with PyMuPDF 1.26.5 installed, run the following checks.

```sh
node scripts/data-review/new-york-mischief-trespass-instructions/review.mjs --check
python3 scripts/data-review/new-york-mischief-trespass-instructions/check-enclosure.py
npx vitest run tests/new-york-enclosure-court.test.ts tests/new-york-mischief-trespass-instructions.test.ts
```

The Python check compares all three extracted pages with the retained PDF. To verify the independent opinion digest as well, add `--check-opinion` and supply the single sentence specified in `enclosure-court.json` on standard input. Whitespace is collapsed before hashing. Punctuation is preserved.


Run the packet's `review.mjs --check` and `tests/new-york-mischief-trespass-instructions.test.ts`, plus the first-pass, informational-copy and readiness tests. Independent checks cover exact identities/subdivisions, original statutory spans/dates, intent and damage thresholds, voluntariness qualification, both emergency-equipment intents, the narrow stay-away-order passage, translated status and coordinated tamper rejection. The readiness collector does not count this qualification packet as new offense research or clear its blockers.

No runtime catalog, receipt, source activation, import, database or publication changes are included.
