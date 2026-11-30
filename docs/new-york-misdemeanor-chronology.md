# New York first-pass misdemeanor imprisonment chronology

This bounded candidate dates the imprisonment correction for the four existing first-pass identities. It adds no charges, runtime copy, receipts or eligibility. The three Class A corrections remain a maximum of 364 days; the §140.10 Class B maximum remains three months. It does not resolve every offense amendment, judicial instruction, procedural remedy or collateral consequence.

## Enacted chain

| Enacted law | Retained source | Result |
|---|---|---|
| 2019 chapter 55, Part OO §§1–2,5 | Final A2005C expanded text and April 12 signing row | 364-day maximum and §70.15(1-a) ameliorative provisions; immediate commencement |
| 2019 chapter 59, Part MMM §§1,3 | Final A2009C expanded text and April 12 signing row | Removes “severe” from §70.15(1-a)(d) and corrects (e)'s CPL440.10 reference from (i) to (j); effective with Part OO |

Both commence April 12, 2019. The Senate statute page's revision date is not the legal commencement. Part MMM belongs to chapter **59**, not chapter55. The two final C-version parts are extracted separately from pages containing multiple bill versions; full page, expanded-version and excerpt hashes are retained. Square brackets in enacted text mark removed text, not operative current wording.

The reused §70.15 source preserves its original acquisition metadata. Its current (d)/(e) text matches the Part MMM corrections. The two new enactment acquisitions do not refresh any statute or receipt.

## Six bounded statements

The candidate binds the Class A maximum, ameliorative application, prior one-year sentence conversion, other prior-sentence motion mechanism, preservation of further relief, and distinct Class B maximum to exact current statutory spans. It links them to exact parent record hashes.

A pre-effective-date definite one-year misdemeanor sentence is changed to364 days by operation of law under (1-a)(c); this does not itself vacate the conviction. Other prior misdemeanor sentences follow the separate motion provision in (d), not automatic relief. Further relief under (e) is preserved, not promised. Federal immigration treatment and complete CPL remedy eligibility are outside this packet. The source's before/on/after language is retained, so this is not a prospective-only correction.

No fine, restitution, fee, youth, corporate or special-sentencing profile changes. Current-law API comparison, offense-specific chronology/CJI limits and product integration still precede publication. This artifact is `candidate-chronology.json`, deliberately not a duplicate charge packet in the API inventory; its only statute dependency is already included there. No production task is requested.

## Verification

```sh
node scripts/data-review/new-york-misdemeanor-chronology/review.mjs --check
npx vitest run tests/new-york-misdemeanor-chronology.test.ts tests/new-york-first-pass.test.ts tests/new-york-informational-copy.test.ts
npx tsc --noEmit
```

The acquisition helper accepts only a new external output directory. The explicit `--write` generator writes this candidate only; neither script has an activation path.
