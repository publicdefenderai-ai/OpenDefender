# Texas commitment, absence and contraband scopes

This batch adds 35 choices: fifteen §38.07(b) juvenile/commitment facilitation scopes, two §38.113 unauthorized-absence methods, six §38.114 general-contraband scopes and twelve §38.115 drone scopes. Fifteen lead with misdemeanor and twenty with felony. It completes these related statutory methods and grading alternatives; it does not claim measured arrest frequency or complete Texas coverage.

## Conduct and grading boundaries

The three §38.07(b) custody grounds each retain all five sectionwide grading predicates. Neither employee status nor the §38.07(a) employment nexus is imported into subsection (b). Juvenile adjudication or civil commitment alone does not establish separate adult felony arrest, charge or conviction. Higher grades require their independent facts. Actual custody and the specified custody basis remain necessary; §38.08 does not erase either. Weapon use or threat by either participant must be to effect escape. Voluntary care, diagnosis or an application alone is not involuntary commitment plus custody.

Section 38.113 requires all three statutory conditions, including qualifying detention/treatment, a directed report/departure and absence of the relevant approval. An ordinary missed appointment alone is not enough. The two methods retain default culpability under §§6.02–6.03 and the fixed state-jail grade.

Section 38.114 distinguishes providing, introducing and possession while confined. Its unauthorized-item or altered-authorized-item definition excludes items specifically prohibited by §38.11. Employee/volunteer status raises Class C to Class B. Its facility definition preserves contracted confinement facilities operated under contract with any division of TDCJ and the separate community-corrections alternative.

Section 38.115 separately binds overflight at not higher than 400 feet above ground, contact and sufficiently close interference/disturbance. Each method has its ordinary Class B, same-section prior Class A, and two aircraft-used-during-offense state-jail contraband alternatives. Mere proximity without the specified interference/disturbance does not satisfy that method. All statutory exemptions remain, including prior written owner/operator consent. This section's own facility and contraband definitions are used; §38.114's altered-item rule and §38.11 exclusion are not imported.

## Evidence and commencement

Thirty-five runtime statutory documents support these choices: nineteen are reused unchanged and sixteen source keys are new. Each charge retains separate conduct, grading and dependency bindings. Three full normalized enrolled texts supply bounded enactment context:

- H.B. 2884 (2007), §§39,42,45,47: juvenile facility changes, September 1, 2007 commencement and the unusual any-element-on-or-after transition. Its existing text and acquisition metadata are reused unchanged.
- H.B. 549 (2005), §§2–3: general contraband and the immediate-effect clause. Recorded votes satisfy that clause; the current statute history supplies the June 17, 2005 date. The blank enrolled approval-date line is not treated as proof of the actual date.
- H.B. 3075 (2023), §§1–6: new Penal Code §38.115 and September 1, 2023 commencement. Section 5's any-element-before transition expressly applies to Government Code §423.0045, not the new Penal Code offense. Earlier conduct is not automatically assigned the new offense.

Section 38.113's retained history identifies its 1994 enactment and 1995 amendment; no unretained transition is invented. Current clinical commitment provisions are separately bound, and later definition amendments are not described as creating the older facilitation offense.

Health and Safety Code §572.001 is retained only as supplemental source context because its official text contains a conditional-appropriation note and fails the existing runtime validator. Neither the validator nor the appropriation condition is bypassed. No published scope depends on that section's conditional minor-admission provisions. Involuntary commitment is instead supported by the offense and applicable court-order statutes. The supplemental text, hash, provenance and runtime exclusion are tested.

## Preservation and availability

Configured Texas records increase from 854 to 889; offline eligible IDs increase from 775 to 810. All 79 existing holds remain unchanged. Independent tests preserve the exact ordered prior 854 records and their expanded-manifest digest. The seed contains 371 source keys and 10,326 provision snapshot/link entries; the 408-entry increase counts references, not distinct snapshots. Compact storage is preserved.

Code/name-only saved records cannot silently resolve to a different new charge. Spanish and Chinese retain explicitly untranslated English fallback. Existing Chapter 51, mail-key, generic-forgery and other holds are unchanged. No receipts, approvals, imports, database operations, activation or publication are included. Offline eligibility is not production availability.

This branch is based on merged main including PRs 339 and 340. It does not inherit pending New York research or design drafts.

## Reproduction

- `node --import tsx scripts/data-review/texas-verification/replay-assault-intoxication.ts commitment-custody`
- `node --import tsx scripts/data-review/compact-texas-manifest.ts --check`
- Focused new-family, prior-record, manifest/seed, saved-guidance and PDF tests.
- Required `npm run test:batch-consistency`, typecheck and production build.
- Three isolated Texas release-browser specs with complete catalog pagination and no retries.

The standalone coverage report continues to identify the existing GA/PA below-target findings. No full-suite or live-production certification is asserted.
