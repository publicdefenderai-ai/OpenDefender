# Texas arson and reckless property damage

This batch adds eleven exact conduct identities: seven §28.02(a) intentional-target branches, one §28.02(a-1) controlled-substance manufacturing-fire branch, two §28.02(a-2) reckless-result branches, and §28.04(a). Conditional grading remains within the relevant conduct choice rather than duplicating every possible enhancement as another offense identity. Ten choices ordinarily lead with felony and one with Class C misdemeanor. This is a statutory coverage gap, not a claim about measured arrest frequency.

## Statutory boundaries

- Subsection (a) requires intent to damage/destroy the specified target. Its ordinary F2 and conditional F1 grades are bound to (d); injury/death must be by reason of the offense, or the intended target must be a habitation or place of assembly/worship. The danger branch (a)(2)(F) retains intent concerning damage and recklessness concerning danger.
- The controlled-burn exception belongs to (a)(1). The prior city authorization defense belongs only to (a)(2)(A). The definitions and another person's non-infringeable property interest remain explicit.
- Manufacturing-fire (a-1) requires reckless ignition/explosion during manufacture/attempt and actual specified property damage. Its SJ/F3 ladder is (e).
- The separate (a-2) branches require intentional ignition/explosion and the specified reckless result. Section (f) supplies SJ grading; the (d) F1 rule does not automatically attach to (a-2) injury/death.
- Reckless property damage requires lack of effective consent and recklessness, not an accident alone. It remains ordinarily Class C, without importing §28.03's dollar ladder.
- Section 28.10 supplies conditional F3 punishment for misdemeanor/SJ conduct during the exact knowing §20.05(a)(2) offense. It does not establish that conduct from immigration status alone or reclassify every ordinary misdemeanor as a felony.
- Section 12.50 applies to arson, not §28.04. The area and time must satisfy the declared-disaster/evacuation condition; arson already punishable as F1 cannot be increased under that section. The special smuggling minimums are not arson minimums. No cumulative stacking of enhancements is presumed.

## Evidence and chronology

`texas-arson-damage-evidence.json` retains 20 official statutory documents: 14 reused without refreshing acquisition metadata, six newly acquired. Each runtime record binds its own conduct subdivision, grading and dependent statutes through the ordinary production manifest builder.

`texas-arson-damage-enactments.json` retains normalized enrolled texts and independently hashed exact spans from H.B.1634 (2005), H.B.3224 (2009), third-special-session S.B.4 (2023), and S.B.482 (2025). Original HTML hashes and actual acquisition times accompany the texts. These sources are official Texas Legislature bill texts, not explanatory summaries. Earlier amendment markup is not treated as the current operative statute.

H.B.1634 took effect September 1, 2005; H.B.3224 added (a-2) effective September 1, 2009 with an any-element prospective transition. The 2023 third-special-session S.B.4 added §28.10: its conditional December 1 commencement did not receive the House two-thirds vote (92 yeas), so the operative date is February 6, 2024, as the current official statute records. Its any-element earlier-offense rule is retained. This is not the fourth-special-session Chapter51 enactment. The arson entry in §12.50 predates this renumbering; neither the 2023 nor 2025 bill is represented as having first created arson's disaster enhancement. S.B.482's later list amendment and September 1, 2025 commencement are retained separately.

## Identity and availability accounting

Against main `260dc6eebf9da0d032829c8d761f6209dd7f060d`, the offline manifest changes from 750 to 761 configured records, 671 to 682 eligible IDs, and retains all 79 held identities. There are 339 distinct source keys and 8,775 provision snapshot/link entries; those entries are not a count of unique snapshot identities. The eleven added records contribute 151 provision references.

All prior 750 records and manifest metadata remain byte-equivalent under an independent expanded-JSON digest and exact ordered-ID projection. The original 728-record precompaction golden baseline remains unchanged. The prior inhalant test's projection now names its exact original 738 IDs instead of rejecting all subsequent additions; its original digest is unchanged. Saved code/name-only selections cannot silently resolve to an added branch. English text is explicitly an untranslated fallback for Spanish/Chinese.

No receipt, production eligibility, import, database operation, source approval, or deployment changes are included. Chapter51, same-number §32.56 mail-key, speech and other existing holds remain intact. Offline eligibility does not establish live availability.

## Reproduction

- `node --import tsx scripts/data-review/texas-verification/replay-assault-intoxication.ts arson-damage`
- `node --import tsx scripts/data-review/compact-texas-manifest.ts --check`
- `vitest run tests/texas-arson-damage.test.ts tests/texas-drug-test-inhalants.test.ts tests/texas-source-database.test.ts tests/texas-deployment-seed.test.ts tests/texas-manifest-format.test.ts tests/guidance-safety.test.ts tests/pdf-charge-line.test.ts`
- `npm run test:batch-consistency`
- `npm run check` and credential-free production build
- Isolated release-config browser specs: Texas ranked possession, assault/intoxication and DWI. The new scenario checks the entire eleven-row public response through the existing complete, snapshot-bound pagination helper.

The public source coverage report retains the existing Georgia/Pennsylvania below-target exit; it is not represented as a passing nationwide coverage gate.
