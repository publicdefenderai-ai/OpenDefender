# New York fourth-degree criminal mischief, 2008 amendment

[Assembly bill A614](https://nyassembly.gov/leg/?default_fld=&leg_video=&bn=A00614&term=2007&Summary=Y&Actions=Y&Text=Y) was signed May 7, 2008 as chapter 69. Section 2 sets commencement on the sixtieth day after enactment, July 6, 2008. The [Assembly Codes Committee report](https://nyassembly.gov/comm/Codes/2008Annual/report.pdf#page=24) also lists the chapter in Appendix C. The comparison uses the Assembly action row and the two numbered bill pages. The annual report is a reference only.

Section 1 restated [Penal Law §145.00](https://www.nysenate.gov/legislation/laws/PEN/145.00). The effective date applies to that amendment. It does not establish the original commencement of every branch.

| Subdivision | Treatment in this amendment |
|---|---|
| (1) | Existing intentional property damage branch |
| (2) | Existing abandoned-building branch with a spelling correction to the participation verb |
| (3) | Existing reckless damage branch with loss exceeding $250. The amendment changes the closing punctuation. |
| (4)(a) | Added emergency assistance route involving the listed responders |
| (4)(b) | Added route involving another person or entity and protection from imminent physical injury |

Both emergency routes retain the shared equipment, intent and timing conditions and the ownership-interest sentence. Each application retains the common lead and Class A classification through the profile. No individual case is classified by the replay.

## Reproduction

The [evidence file](../scripts/data-review/new-york-mischief-history/A614.json) retains only the bill text blocks and signing row from the Assembly page, with separate acquisition dates for the bill and current-law check. The retained first-pass statute keeps its original acquisition date. The replay checks numbering, deletions and additions, rejoins the two line-broken words, and compares the complete enacted section after whitespace normalization. The monitor uses the legislative text, markup and signed action.

```sh
node scripts/data-review/new-york-mischief-history/review.mjs --check
node scripts/data-review/new-york-scope-inventory/review.mjs --check
npx vitest run tests/new-york-mischief-history.test.ts tests/new-york-qualified-readiness.test.ts tests/new-york-first-publication-scope.test.ts
```

Earlier versions, judicial application, full instruction acquisition, API comparison, language and product checks remain outstanding. No receipt, activation, identity, hold or runtime change is included.
