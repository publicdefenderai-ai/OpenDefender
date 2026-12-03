# Texas artificially generated media and phishing

## Scope

This batch adds twelve choices: each of Penal Code §32.56(b)(1) and (b)(2), Acts 2025 chapter 1154, S.B. 2373 §2, separately bound to the six value grades in (c). Four are misdemeanors and eight are felonies. The ordinary ranges, Chapter 32 property/value rules, financial-abuse definition, provider-content limitation and incorporated definitions are retained. Civil §100B.001's attempt definition does not replace the completed information-provision requirement in criminal (b)(2).

The enrolled Act's §4 makes the new offense effective September 1, 2025. Its §3 transition addresses civil §100B.002, not the criminal offense. The other three §32.56 enactments remain distinct. The unresolved §32.47 mixed-price-condition applications and all other existing holds remain unchanged.

## Source identity and acquisition

The ordinary TCSS §32.56 page retains four different same-number enactments. The selected criminal text is bound to chapter 1154, S.B. 2373 §2; its reader points to that enrolled Act. Full TCSS acquisition text and the exact selected span remain retained. The current ordinary CP.100B page instead serves the crowdfunding enactment. Accordingly, the incorporated §100B.001 definitions are separately bound to S.B. 2373 §1 and acquired from the official enrolled Act, without substituting the crowdfunding definition.

Fourteen unique supporting documents are used: ten previously retained documents are reused byte-for-byte, plus the selected criminal enactment, the enrolled civil definition and two federal definitions. The two federal sources are official OLRC 47 U.S.C. §§153 and 230, at release point Public Law 119-149, November 23, 2026. Their effective dates remain null; current-through dates are not represented as Texas effective dates. The complete statutory bodies include §153(50), (53) and (59), and §230(f)(2) through (4).

The importer fetches `https://uscode.house.gov/download.html` before retrieving federal sections, selects their official edition URLs from that index, and checks the index again after acquisition. The overall release, Title 47 entry and section current-through statement must agree. A newer release can be accepted only when the complete normalized statutory body still matches its independently reviewed hash. Missing, ambiguous, stale, regressed or inconsistent edition evidence, a release rollover during acquisition, and changed statutory text withhold the affected records. The actual checked edition, URL, date and index evidence flow into the new manifest and seed provenance; original retained research evidence remains unchanged. This does not approve changed statutory text, renew a receipt or authorize an import.

## Runtime boundary

Federal source and snapshot jurisdiction is `US`, with OLRC as publisher. The two source keys are Texas-consumer-scoped (`tx:incorporated:USC47:153` and `:230`), preventing collision with another state's future use of the federal text. Texas eligibility, provenance, pending review, status and stale-link retirement include them only through the exact source/section and reviewed consuming-charge restrictions. No general Texas-or-federal jurisdiction fallback is added. The normal source-change review guards are preserved.

The live Texas eligibility supplement also uses the exact enactment-aware source key and primary citation for all four §32.56 enactments. A generic section key or a display-only subdivision suffix cannot satisfy those bindings. Tests exercise the actual eligibility and provenance functions, with absent and misbound dependencies rejected.

The manifest's top-level source label now identifies Texas statutes/enrolled Acts and incorporated OLRC definitions. Historical preservation tests restore only that intentionally changed label when comparing their retained golden baselines. All 944 prior catalog records, their order, source text, hashes, acquisition/effective dates, dispositions and nested metadata remain byte-equivalent after expansion. The manifest generation timestamp is unchanged. The resulting inventory is 956 records, 877 offline-eligible IDs and the same 79 withheld records, with 386 source identities and 11,033 link/snapshot references. References are not unique snapshot counts.

## Review and deployment scope

This branch is stacked on the real-property batch, PR 357. Merge that reviewed parent first, then retarget this branch to main. The new code and manifest must travel together; older loaders do not understand the new incorporated-source contract. Offline eligibility is not a production-availability claim. No import, database change, receipt activation/renewal or publication is performed by this work.

## Reproducible checks

- `node --import tsx scripts/data-review/texas-verification/replay-assault-intoxication.ts media-phishing`
- Focused media/source/runtime, historical compaction, deployment, DWI authority and PDF tests.
- `npm run test:batch-consistency`
- `npm run check` and `npm run build`
- The three existing Texas release browser specs, including the new twelve-choice check and complete pagination.

The runtime query tests use isolated mocked database results and compiled SQL predicates; they are not a production or PostgreSQL integration run. No assertions, retries, timeout increases or skipped scenarios are introduced to conceal failures.

The OLRC regression fixtures simulate a later release and cover unchanged-text acceptance, changed-body rejection, stale and inconsistent editions, index rollover, unavailable final index, current-edition fetch URLs and provenance reconstruction. These are isolated tests; the federal-scope database queries still require a real PostgreSQL check before the next production import.
