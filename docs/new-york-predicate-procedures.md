# New York predicate-procedure qualification

This research profile supplies CPL §§400.15, 400.16 and 400.21 and Penal Law §§70.04, 70.06, 70.08, 70.70 and 70.71 for the **same 82 mappings in 11 packets** refreshed by the [2026 plea-amendment packet](new-york-plea-amendment-refresh.md). No mapping, grade, ordinary sentencing text, receipt or runtime record changes. Parent record hashes preserve all existing conduct subdivisions.

The three shared grade profiles cover 70 class D, eight class C and four class B violent-felony mappings. Each row retains its exact parent packet, section, scope and hash. These are conditional predicate ranges, not a finding that a particular person is a predicate offender. Drug-predicate definitions require a current drug conviction and do not apply to these present assault/strangulation convictions solely because a prior conviction involved drugs.

The profile distinguishes the prosecutor statement, personal opportunity to controvert, conditional hearing, requested adjournment, proof burden, constitutional prior-conviction challenge and subsequent use of a finding. It keeps those procedures separate from the discretionary §220.10(5)(j) exception, including its consent, adjudication/waiver and pre-sentence withdrawal conditions. Unknown personal history is a factual prerequisite to application, not a reason to withhold every conditional explanation.

## Evidence and chronology

Eight actual official statute pages are retained compressed with their download times, raw-page hashes and exact text hashes. Three unchanged definitions/sentencing dependencies are reused. A3005C's passed text and signing row establish 2025 chapter 55, Part A §§17 and 24: the cited 1995 Act sunset extension and immediate commencement on May 9, 2025. Scheduled September 2027 variants are not mixed into the current ranges. The 2026 plea exception uses pleas entered and sentences imposed on or after November 20, 2026, not offense date.

The 2025 extension is not a reconstruction of every original enactment or older offense-date rule. CPL 400.15(2)'s printed reference to §70.04(1)(c)(v), versus the retained tolling provision at (1)(b)(v), is disclosed and left unchanged in quoted evidence.

Four official judicial reader excerpts retain exact text hashes and court/date/issue limits. Direct page acquisition failed with curl exit 56; raw-page hashes are null rather than invented. They are excerpts, not complete downloaded opinions:

- **Wright**, Court of Appeals, October 23, 2025: personal opportunity to controvert; remittal; Erlinger merits not reached.
- **Hernandez**, Court of Appeals, February 18, 2025: the statutory incarceration interval includes presentence custody; Erlinger claim unpreserved.
- **Young**, First Department, May 7, 2026: discussed preservation and waiver, then assumed preservation and no express waiver and decided the tolling issue on its merits; affirmed the judgment.
- **Gardner**, Second Department, October 7, 2026: resentence reversed; no constitutional jury right on the ten-year lookback and incarceration-tolling determinations under the second felony and second violent felony offender statutes. This differs from factfinding about underlying conduct or means; the court did not decide authority to empanel a jury.

The printed court-without-jury language is not presented as a universal constitutional rule. This bounded collection is not an exhaustive review of later authority.

## Replay invariants

Each of the eight statute texts and its complete normalized title is re-extracted from the retained HTML. Titles omit the section-number prefix for later API comparison; no API match is claimed. The incarceration clip begins at §70.04(1)(b)(v), rather than the reference to (v) in the preceding paragraph. Typed B/C/D ranges are calculated from their bound current statutory clauses. The five-year postrelease-supervision value and November 20 plea trigger are checked against their precise evidence.

The sunset extension is bound specifically to Part A §17 of 2025 chapter 55, with §24 retained separately for commencement. Another section containing the same date cannot satisfy that check. The 82 parent fingerprints use the corrected plea-refresh records, including their B/D context citations and retained-document flags; original IDs, subdivisions, grades and all unrelated parent evidence remain unchanged.

## Remaining work

NY-P13 retains specific research limits for original historical variants and unretained foreign-equivalence/multiple-prior sequencing authorities. An actual disputed issue outside the captured judicial decisions needs appropriate authority and application review. Neither those limits nor unknown individual facts clears or creates a blanket new hold on all 82 mappings. Existing offense-specific holds remain.

The complete inventory remains 200 mappings, 20 packets, 37 held applications (35 historical plus two chokehold applications), zero publication-ready rows; it now includes 140 distinct statute keys and eight qualification profiles. The two supplemental predicate qualification limits are separately discoverable from the inventory. Official API comparison, copy/translation and product integration remain pending. No production or receipt authority is granted.

## Replay

`node scripts/data-review/new-york-predicate-procedures/review.mjs --check`

`node scripts/data-review/new-york-scope-inventory/review.mjs --check`

## Opinion capture integrity

Wright, Hernandez and Young now use bounded excerpts extracted from retained official-page browser DOM captures, with separate visible-text agreement and individual capture times. The capture artifacts include the surrounding opinions; Hernandez remains explicitly bounded to the majority passage, and the existing court, issue, disposition and application limits are unchanged. Gardner's already marker-free retained excerpt is unchanged.

The publisher's Wright correction label predates its displayed decision date. Both are preserved as displayed; that correction label is not used as chronological proof. Browser capture hashes are not raw-response hashes, and these replacements neither certify subsequent history nor authorize publication.

Retained DOM captures are sanitized derivatives: non-opinion script/iframe nodes and analytics attributes are removed, and the original unsanitized DOM is not retained in this packet. The separately captured visible text and all five bounded opinion texts are unchanged. Capture hashes and bounds are regenerated for the sanitized bytes. Acquisition method, court, decision date and publisher edition are checked against the retained capture metadata and official-page labels; capture files disable Git text conversion so their hashes remain portable.
