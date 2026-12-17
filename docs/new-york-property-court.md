# New York property instructions

The original reader excerpts remain unchanged. Nine browser exports from the [court's Article 140](https://www.nycourts.gov/criminal-jury-instructions-model-colloquies/cji2dny-penal-law-article-140) and [Article 145](https://www.nycourts.gov/criminal-jury-instructions-model-colloquies/cji2dny-penal-law-article-145) instructions supply the remaining PDF comparisons for these two sections. Each PDF and each page extraction has its own digest. Both inventories include the checks and the files, and the source monitor retains the raw PDF hashes.

| Application | Pages containing earlier excerpts | Excerpts |
|---|---|---:|
| §140.10(b) school model, (c) and (d) | 3 in each | 3 |
| §140.10(e) and (f) public housing | 2 and 1 respectively | 2 |
| §145.00(1) intentional damage | 1 | 2 |
| §145.00(2) abandoned building | 1 | 3 |
| §145.00(3) reckless damage | 1 and 2 | 4 |
| §145.00(4) emergency communication | 2 | 1 |

The (b) school model is distinct from the separate camp instruction. The (4) intent excerpt is shared by both emergency alternatives. The comparison restores superscript call 2 in §140.10(f) and calls 3 and 4 in §145.00(4) to the earlier excerpt before searching the retained page. Only whitespace is collapsed in the source. Printed dates do not establish enactment dates.

The [earlier §140.10(a) comparison](new-york-mischief-trespass-instructions.md), [railroad instruction](new-york-property-remaining-instructions.md) and [camp instruction](new-york-school-camp-instructions.md) remain separate. The two camp holds and the railroad hold remain in force. Judicial application, legal chronology, statutory API comparison, language review and integration remain separate prerequisites.

## Reproduction

The first command compares all 27 extracted pages to their PDFs with PyMuPDF 1.26.5. Run it separately from the JavaScript checks, which validate pinned bytes, excerpt matches, routing and hold accounting. The first-publication inventory also verifies the chapter 69 source spans against its own statutory versions. The bill comparison checks markup on all 26 numbered lines.

```sh
python3 scripts/data-review/new-york-readiness/check-property-court.py
node scripts/data-review/new-york-mischief-history/review.mjs --check
npx vitest run tests/new-york-property-court.test.ts tests/new-york-mischief-history.test.ts tests/new-york-first-publication-scope.test.ts
```
