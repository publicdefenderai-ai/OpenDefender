# New York §130.20 registration consequence research

This candidate supplies 13 consequence statements, not new charges, for the current adult-conviction framework. It does not change the catalog, guidance, source authority, receipts, eligibility or production. A conviction or attempt conviction under §130.20 is expressly listed in Correction Law §168-A(2)(a)(i). A youthful-offender adjudication is not a conviction; youth eligibility is not determined here.

The statements distinguish court-assigned risk levels and special designations from the misdemeanor offense grade, twenty-year registration from lifetime registration, relief from level modification, and annual, photo, change-reporting and ninety-day duties. Dates and exceptions remain in each statement's exact primary subdivision span. The ten-source dependency list is shared context for the whole packet; it does not claim that every source independently supports every statement.

## Evidence and accounting

- Ten official Senate statute documents: six acquired for this packet (COR168-D/E/H/N/O and CPL720.35) and four reused byte-for-byte with their original acquisition timestamps (PEN130.20 and COR168-A/F/L).
- The source parser's revision metadata is not treated as an independently established commencement date.
- All 13 statements remain `research_only_blocked`. Complete source text, exact primary span offsets, content hashes and source dependencies are retained.
- The readiness collector recognizes `consequence_research` explicitly, includes its sources in the candidate API comparison, and counts its statements separately from offense mappings. Unknown packet kinds and mislabeled consequence records fail validation.
- On the branch base plus this packet: 115 offense research mappings, 13 consequence statements, 35 held applications, 91 unique statute keys, zero publication-ready records. These are research counts, not live choices.

## Remaining publication requirements

Research supplied is not publication clearance. The registration prerequisite stays unresolved pending review of chronology and historical applicability, judicial/constitutional limits, all duties relevant to the intended product scope, and reviewed localized integration. This packet is not an exhaustive registration-compliance guide. Travel, residency restrictions, other convictions, nonresident/out-of-state cases, failure-to-register liability and youth adjudication eligibility are outside its bounded scope. Prior research holds remain unchanged.

An authorized environment can run the existing candidate-only API comparison with the expanded inventory; no credentials are requested here. API equality does not establish legal applicability, approve a receipt or activate content. No Replit production action is requested by this draft.

## Reproduce

```sh
node scripts/data-review/new-york-registration/review.mjs --check
node scripts/data-review/new-york-readiness/review.mjs --inventory
npx vitest run tests/new-york-registration.test.ts tests/new-york-readiness.test.ts
npx tsc --noEmit
```

The acquisition helper writes only a new external candidate directory. The review generator writes only this research packet when explicitly invoked with `--write`; neither tool has an activation path.
