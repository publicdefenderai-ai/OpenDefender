# Texas organized retail theft

This batch adds 24 exact choices under §31.16: four conduct subdivisions, each with six value-dependent grades. Eight choices ordinarily lead with misdemeanor and sixteen with felony. It fills a statutory gap without claiming measured arrest frequency. There is no existing same-section reviewed record or unretired legacy ID to replace.

## Conduct and grading

The four scopes remain distinct: concerted unlawful appropriation with intent to deprive; repeated unlawful appropriation on two or more occasions within 180 days; knowingly benefiting from another person's qualifying conduct; and knowingly acting in concert to overwhelm merchant or police security for the specified offense/detection-avoidance purpose. The repeated-offense branch does not acquire an invented concert requirement. A crowd, a benefit or a menu selection alone is not proof of the statutory predicates.

The current bands are B below $100, A from $100 to below $750, SJ from $750 to below $2,500, F3 from $2,500 to below $30,000, F2 from $30,000 to below $150,000, and F1 at $150,000 or more. Ordinary theft thresholds are not substituted. Value concerns all property involved, not merely a beneficiary's gain.

Section 31.08(a-1) supplies the special sales-price or rental-price-plus-replacement-cost rule for stolen retail merchandise, including applicable tax. Unascertainable value and proven consideration/legal-interest deductions remain explicit. Section 31.09 is retained for its applicable aggregation context, without assuming every separate transaction qualifies for aggregation.

The merchant definition added by S.B.1300 is distinguished from the separately enacted critical-infrastructure definition that also bears §31.01(15). References bind the full retained section, not a first-match subsection parser or a new invented source identity. The enacted §3 span and independent semantic tests identify the actual merchant definition. Substituting the sibling definition fails the ordinary source-hash gate.

The packaging/tag intent presumption is permissive under §2.05 and does not establish guilt automatically. The law-enforcement-solicitation provision retains its predisposition qualification; the text does not claim that all inducement defeats entrapment. Section 31.16(e)'s deferred-adjudication rule is expressly limited to Subchapter D, Chapter 12 enhancement, with independently applicable prior-offense conditions. No disaster enhancement or source approval is inferred.

## Evidence and chronology

Eighteen official statutory documents support the batch: sixteen reused unchanged and two new source keys. Their original bytes, acquisition metadata and hashes remain bound. The packet additionally retains the complete normalized official enrolled S.B.1300 (89R) and exact hashed §§1–7 spans. Current operative statutory text remains separate from the bill's deletion and renumbering markup.

The rewritten conduct and grades took effect September 1, 2025. Section 6 preserves earlier law if any offense element occurred earlier. Old organized-retail text is not presented as the current offense, and later charging does not make the rewrite govern earlier conduct. This batch does not purport to adjudicate a particular historical prosecution.

## Accounting and merge order

This draft explicitly stacks on PR333, head `68103ce2f3b6f0ec0e98fc3d5399b7a506faf6c1`. Merge 333 first, then retarget this draft to main. The eighteen instrument/coin-machine choices are inherited, not new work here. No pending New York work is included.

Offline configured records rise from 814 to 838 and eligible IDs from 735 to 759. All 79 existing holds and all 814 preceding records are preserved exactly, with ordered-ID and expanded-manifest digest checks. The seed has 350 source keys and 9,755 provision snapshot/link entries; the 340 additional entries are references, not 340 unique snapshot identities. Compact representation and the original 728-record conversion proof remain intact.

Code/name-only saved records cannot silently resolve to a new branch. Spanish and Chinese retain explicit untranslated English fallback. Source holds, the Chapter 51 boundary, same-number mail-key exclusion and generic-forgery hold remain unchanged. No receipts, imports, production data, activation or publication are changed. Offline eligibility does not establish live availability.

## Verification

- Replay: `node --import tsx scripts/data-review/texas-verification/replay-assault-intoxication.ts organized-retail`
- Canonical format: `node --import tsx scripts/data-review/compact-texas-manifest.ts --check`
- Focused tests cover each conduct/grade, valuation, source substitution, chronology, preserved records, saved identity, manifest/seed behavior and guidance/export integration.
- Required `npm run test:batch-consistency`, typecheck, credential-free production build and complete paginated Texas release-browser checks.

The standalone coverage report retains existing Georgia/Pennsylvania below-target findings; it is not represented as a passing coverage gate. No full-suite or production certification is asserted.
