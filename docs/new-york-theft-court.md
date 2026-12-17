# First-publication theft instruction comparison

NY-P07 supplies original court evidence for two research identities. The six documents, complete page extractions and [application profile](../scripts/data-review/new-york-theft-court/candidate-profile.json) supplement the original reader excerpts. The dates printed on court forms do not establish enactment or commencement. Both inventories now report 14 supplemental qualification holds for the bad-check, extortion, wage and deed routes. The 37 underlying holds, grades, public wording, selections and receipts are unchanged.

## Petit larceny

The [court index](https://www.nycourts.gov/criminal-jury-instructions-model-colloquies/cji2dny-penal-law-article-155) supplies the [petit model](https://www.nycourts.gov/judges/cji/2-PenalLaw/155/155.25.Petit%20Larceny.Revision.pdf), [alternate theories](https://www.nycourts.gov/judges/cji/2-PenalLaw/155/AC.155.Theories.pdf), [obtain definition](https://www.nycourts.gov/judges/cji/2-PenalLaw/155/AC.155.Obtain.pdf) and [claim of right](https://www.nycourts.gov/judges/cji/2-PenalLaw/155/AD.Claim_of_Right.pdf). The profile keeps [§155.25](https://www.nysenate.gov/legislation/laws/PEN/155.25) as a whole-section identity and separates the alternatives in [§155.05](https://www.nysenate.gov/legislation/laws/PEN/155.05). The substitute definitions do not establish the applicable degree.

| Subdivision | Expected distinction in a synthetic plan | Negative check |
|---|---|---|
| (1) and (2)(a) | Trespassory taking uses the petit model. Embezzlement and false pretense use alternate page 3. Trick uses page 4. Preserve the common intent requirement. | No automatic $1,000 ceiling. No substitution of possession for title in the false-pretense route. |
| (2)(b) | Lost, mislaid or mistaken delivery requires the additional facts on page 1. | Finding property alone does not establish the theory. |
| (2)(c) | Page 1 points to a separate §190.05 check. | No conclusion based on a returned check alone. |
| (2)(d) | Page 3 distinguishes a future promise from a misrepresentation about an existing fact. | Nonperformance alone is insufficient. |
| (2)(e)(i) through (ix) | Nine separate statutory alternatives with the common extortion predicate. | Keep all nine pending. None of the six PDFs supplies a corresponding extortion model. |
| (2)(f) | Page 4 includes wage and aggregation qualifications. | No automatic aggregation, venue or grade determination. |
| (2)(g)(i) through (iii) | Page 2 separates the instrument, representation and title-transfer routes. | No presumption of a petit grade or transfer of the same intent language between routes. |

The [§155.00(2)](https://www.nysenate.gov/legislation/laws/PEN/155.00) reference concerns obtaining property. The [§155.15(1)](https://www.nysenate.gov/legislation/laws/PEN/155.15) reference stays confined to trespassory taking and embezzlement, subject to supporting evidence. The model's first footnote and the [retained court qualification](new-york-claim-of-right-qualification.md) support the ordinary-defense treatment. The end of the added element continues onto page 2. No inference about robbery, extortion or the effect of disputed facts is carried over.

## Fifth-degree possession

The [main instruction](https://www.nycourts.gov/judges/cji/2-PenalLaw/165/165-40.pdf) supplies the two earlier excerpts for [§165.40](https://www.nysenate.gov/legislation/laws/PEN/165.40). Both awareness of possession and knowledge that the property was stolen matter. Preserve both intent alternatives. The four [§165.55](https://www.nysenate.gov/legislation/laws/PEN/165.55) applications use the original sentence hashes in the [inference profile](new-york-publication-readiness.md#stolen-property-inferences).

- Paragraph (1) uses page 2 of the main model. Knowing possession is already a predicate. Only intent is inferred.
- Paragraph (2) uses page 2 of the [additional instructions](https://www.nycourts.gov/judges/cji/2-PenalLaw/165/AC.CPSP.Presumptions.pdf). Preserve the broker or dealer alternatives and reasonable-inquiry condition.
- Paragraphs (3) and (4) use page 1 of that additional document. The two-card branch differs from the three-ticket branch, which also requires the specified acquisition method.

For all four synthetic cases the inference is optional and depends on proof of the predicate beyond a reasonable doubt. Test each missing predicate, including a single card and tickets acquired by some other means. No inference is mandatory. The optional §165.60 material on pages 2 and 3 needs separate application review.

## Verification

Run from the repository root.

```sh
python3 scripts/data-review/new-york-theft-court/check-pages.py
node scripts/data-review/new-york-theft-court/review.mjs --check
node scripts/data-review/new-york-scope-inventory/review.mjs --check
npx vitest run tests/new-york-theft-court.test.ts
```

The separate Python check uses PyMuPDF 1.26.5 for exact extraction on all 16 pages. Node checks pinned original bytes and extraction records, passage locations, statutory spans and earlier comparison evidence. Monitoring conservatively associates this packet's documents with both parents. The profile identifies which actual pages support each route.

## Output evidence still pending

Use synthetic inputs with New York, the exact parent ID, pretrial, released and the indicated alternative, including negative controls. If the interface cannot express an alternative, record that gap and do not infer it. No selection should turn these research rows into public content. For every row, the selector, chat, request, model, fallback, reopened plan, web, print and downloaded PDF remain pending in English, Spanish and Simplified Chinese. Guidance integration owns that verification on a frozen candidate. Live provider and production checks remain separate. Statutory currency, earlier versions, incorporated authorities, higher-degree boundaries, language review and publication approval remain open.
