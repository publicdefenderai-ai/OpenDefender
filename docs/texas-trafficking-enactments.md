# Texas trafficking amendments

TX-03 compares the [published chapter](https://tcss.legis.texas.gov/resources/PE/htm/PE.20A.htm) with four enrolled bills. All took effect September 1, 2025. The respective transitions preserve prior law if any element occurred earlier. Each bill’s final vote is retained separately from its effective date.

| Enrolled act | Last vote in 2025 | Amendments compared | Transition and commencement |
|---|---|---|---|
| [HB 1778](https://capitol.texas.gov/tlodocs/89R/billtext/html/HB01778F.htm), ch. 250 | May 16 | §§1.10–1.12, §20A.02(a), (b), (b-1) | §§1.16, 5.01 |
| [SB 1212](https://capitol.texas.gov/tlodocs/89R/billtext/html/SB01212F.htm), ch. 806 | May 23 | §§1–3, §20A.02(a), (b), (b-1) | §§5–6 |
| [HB 2761](https://capitol.texas.gov/tlodocs/89R/billtext/html/HB02761F.htm), ch. 602 | May 26 | §§1–2, §20A.02(e) and §20A.03(f) | §§4–5 |
| [SB 955](https://capitol.texas.gov/tlodocs/89R/billtext/html/SB00955F.htm), ch. 788 | May 28 | §§1–2, §20A.02(b), (b-1) | §§3–4 |

## Conduct and grading

Both enrolled conduct provisions reproduce all eight §20A.02(a) routes. The (2), (4), (6) and (8) routes refer back to (1), (3), (5) and (7) respectively. The (3) list has six predicates and (7) has fourteen. The §20A.02(d) same-victim limitation is specific to (7)(A) and §21.02. The HB 2761 provisions preserve their (7)/(8) and alleged prostitution conditions.

| Published version | Exact enrolled match after removal of struck text and whitespace normalization | Difference |
|---|---|---|
| (b), ch. 788 | SB 955 §1 | Second-degree default and specified first-degree grounds, including recruitment from a correctional facility while the person was confined. |
| (b), chs. 806 and 250 | SB 1212 §2 | First-degree default subject to (b-1). HB 1778 §1.11 separately retained a second-degree default. |
| (b-1), ch. 788 | SB 955 §2 | Includes the correctional-facility location. The location rule and (b)(4)(D) recruitment condition are distinct. |
| (b-1), chs. 806 and 250 | HB 1778 §1.12 | Includes any part of the offense, specified school transportation areas and school vehicles. SB 1212 §3 alone lacks that expanded language. |

Both (b-1) texts specify life or 25–99 years on the stated showing. Their triggers differ. [Penal Code §1.05(b)](https://tcss.legis.texas.gov/resources/PE/htm/PE.1.htm#1.05) incorporates the applicable [Code Construction Act provisions](https://tcss.legis.texas.gov/resources/GV/htm/GV.311.htm#311.025) subject to context. Section 311.025(b)–(e) distinguishes harmonization, reenacted language and the last-vote rule for irreconcilable amendments. The replay preserves strikeouts, additions, both legislative votes and the §311.031(d) qualification. It does not resolve scope by last vote alone.

Continuous trafficking remains tied to §20A.03(a) and qualifying §20A.02 conduct at least twice over a period of 30 or more days against one or more victims. Its own (b) jury requirements, (c) same-victim conviction restrictions and exceptions, (d) count restriction, (e) first-degree life or 25–99-year punishment and (f) limited defense provision are retained independently. The direct-offense location requirement is not imported into its ordinary punishment.

## Replay and remaining work

Run node --import tsx scripts/data-review/texas-trafficking/review.mjs --check and the Texas trafficking enactment tests. Seven HTML responses are retained as compressed bytes with SHA-256 fingerprints and file completion times. The existing HB 1778 raw fingerprint and all three prior Chapter 20A texts were rechecked. The disabled monitor retains research associations without runtime IDs.

Remaining work includes the combined reach of the grading and location amendments, judicial treatment, predicate and consequence dependencies, historical application, language and product checks. No forecast reduction is taken for this intermediate comparison. Preparation began December 13, 2026 Pacific.
## Application crosswalk

Run `node --import tsx scripts/data-review/texas-trafficking/application.mjs --check` from the repository root. This replays the comparison, verifies 24 distinct reused provisions against the compact Texas manifest and rebuilds [the offline crosswalk](../scripts/data-review/texas-trafficking/applications.json). The index spans ten provisions in four enrolled acts. Each amendment fragment has a half-open UTF-16 offset pair into the hashed markup of its numbered provision in the comparison. The comparison retains transitions and votes.

HB 1778 §1.10 and SB 1212 §1 mark changes within §20A.02(a)(5) through (8), including those paths as predicates under §20A.03(a). The grading and location provisions are indexed against all eight direct routes. HB 2761 §1 adds §20A.02(e) for the limited (7) and (8) prostitution allegations. Its §2 separately adds §20A.03(f) for continuous conduct involving those predicates. All nine applications retain the combined-amendment hold.

A refreshed or removed manifest source makes the offline packet check fail until reviewed. The monitor instead reports the affected application dependency as unavailable, preserves the affected subdivisions and continues comparing the remaining inventory, including the refreshed statute when present.

| Direct subdivision | Conduct reference | Ch. 788 (b), before (b-1) | Chs. 806 and 250 (b), before (b-1) |
| --- | --- | --- | --- |
| (a)(1) | Forced labor or services, intent | Second unless (b)(2), (3) or (4)(A) through (D) | First |
| (a)(2) | Venture benefit via (1) | Same conditional rule as (1) | First |
| (a)(3) | Force, fraud or coercion, six predicate paragraphs | Same conditional rule as (1) | First |
| (a)(4) | Venture benefit or sexual conduct via (3) | Same conditional rule as (1) | First |
| (a)(5) | Child or disabled individual, forced labor or services, intent | First under (b)(1) | First |
| (a)(6) | Venture benefit via (5) | First under (b)(1) | First |
| (a)(7) | Child or disabled individual, any means, fourteen predicate paragraphs | First under (b)(1) | First |
| (a)(8) | Venture benefit or sexual conduct via (7) | First under (b)(1) | First |

Each entry retains the knowing lead-in and the full conduct clause. The table compares printed versions only. Under the tiered text, (b)(4)(C) and (D) are expressly subject to (b-1). Each recruitment route separately records the corresponding premises clause, (b-1)(1)(E) or (H), and the special range of life or 25–99 years if the required location showing is made. Recruitment alone does not establish that showing. The ordinary first-degree range on these routes is conditional on the special range being inapplicable. Ordinary ranges for individuals under §§12.32 and 12.33 are kept separate from the special range in each (b-1) text. The crosswalk retains both of these location tests for each row.

- Chapter 788 uses commission of the offense in the specified location. Its (b-1)(1)(H) premises condition is distinct from recruiting a confined person under (b)(4)(D).
- Chapters 806 and 250 use commission of any part. Under (1)(A) this text includes school bus stops and other designated student pick-up or drop-off zones. The vehicle condition in (3) is separate from the 1,000-foot clauses in (1) and (2).
- Both versions preserve distinct (2)(A) and (B) event conditions. The premises reference is Health and Safety Code §481.134(a)(4). School uses §20A.01(2-b), and higher education uses Education Code §61.003(8) and (15).

For continuous trafficking, the conduct links preserve the eight predicate paths. The row uses §20A.03(e) independently. Changed predicates and definitions flag continuous review conservatively, without carrying over the underlying direct offense's grade or location conditions.

[Young v. State, Nos. 0314-99 and 0319-99](https://www.txcourts.gov/All_Archived_Documents/ccaInformation/opinions/031499a.htm) applies §311.025(b) to two amendments of a different provision, Health and Safety Code §481.134. Its published construction method is retained separately from the statutory premises definition. The opinion supplies no Chapter 20A holding. The court capture is pinned to its original HTML bytes.

No controlling resolution of these specific 2025 amendments is established here. All applications stay held, including the four with matching default grades. The earlier-law transitions, combined scope, predicate and consequence review, language and product checks remain open. The monitoring schedule stays disabled.
