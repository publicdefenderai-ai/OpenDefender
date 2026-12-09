# New York residential-care and law-enforcement custody chronology

This research update supplies the missing initial-ground chronology for six existing applications: each of Penal Law 130.20(1), (2) and (3), independently paired with 130.05(3)(i) or (j). It adds no mapping, statutory source identity, live choice, receipt or eligibility authorization. All original institutional holds remain visible.

## Two enacted parts, separate commencement rules

| Enacted identity | Ground and change | Signing | Applicable part commencement |
|---|---|---|---|
| S7749, 2012 chapter 501, Part G §2 | Adds residential-care ground (i), including its actor, notice, nonmarriage and consenting-adult exclusion conditions | December 17, 2012 | January 16, 2013, under Part G §5's 30-day clause |
| A9505-D, 2018 chapter 55, Part JJ §§1–2 | Retains (i) with a changed final connector; adds both law-enforcement actor alternatives in (j) and the corresponding ordinary marriage defense in 130.10(4) | April 12, 2018 | May 12, 2018, under Part JJ §3's 30-day clause |

The final enacted Assembly bill is retained for chapter 55, not an earlier Senate version or the substituted companion. Both bills' closing provisions expressly defer to the last section of each part. June 30, 2013 dates elsewhere in chapter 501 and general April budget dates in chapter 55 do not replace these parts' commencement clauses.

The exact normalized 2018 (i)/(j) text matches the retained current statutory grounds. Comparison removes only printed line numbers, page headers, printing line-break hyphens, enacted deletion brackets and formatting whitespace. Original retained text is unchanged. Paragraph (i)'s nonmarriage element remains distinct from paragraph (j)'s ordinary marriage defense, which requires lack of consent based solely on the specified incapacity. The actual-custodian route remains distinct from the other actor's knowledge route.

## Historical boundaries remain

These are incapacity-ground dates, not permission to apply today's contact definitions to conduct in 2013 or 2018. Each current contact mapping retains the separately reviewed September 1, 2024 rewrite. Earlier conduct still requires its actual offense definition and other applicable law. Paragraph (k)'s separately bound November 1, 2025 commencement is unchanged. The [earlier-history follow-up](new-york-earlier-institutional-history.md) supplies (g) initial and e/f/g 2000-forward chains; initial (e)/(f) 1996 evidence remains held.

Both new enacted texts retain acquisition time, official URL, full selected bill text, its hash, selected-block metadata and exact signing-row HTML/hash. The original raw pages remain local acquisition artifacts; the repository does not claim archived complete HTML pages. Twenty-two previously retained statutory sources and all instruction excerpts keep their original bytes and acquisition metadata. No independent API comparison is claimed.

The existing institutional generator consumes the chronology directly, including its evidence and exact affected-ground bindings. The collector still reports 18 packets, 189 mappings, 13 consequence statements, 35 original holds and 117 statutory keys/versions. Publication-ready remains zero. Actual actor/facility/custody facts, historical application, complete judicial instructions, consequences, translation and product integration remain separate prerequisites.

## Reproduction and handoff

Preparation began December 6, 2026. The work is based on merged main `b02486a9e2c7009922b43933267638a326233d6f`; it has no pending parent PR dependency. Two enacted sources are newly acquired, no statutory sources are refreshed, and six existing applications receive date evidence. No publication or production operation is included.

- `node scripts/data-review/new-york-institutional-chronology/review.mjs --check`
- `node scripts/data-review/new-york-institutional-consent/review.mjs --check`
- `npx vitest run tests/new-york-institutional-chronology.test.ts tests/new-york-institutional-consent.test.ts`

Independent tests enumerate the six pairs, exact parts and dates, current-ground equality, marriage/actor distinctions, unchanged holds and full inventory. They reject companion/version substitutions, wrong part dates and coordinated text/hash or signing-row changes. Unchanged broad release checks are not represented as newly run.
