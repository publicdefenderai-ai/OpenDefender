# Texas secured-property and credit-card transaction records

This packet adds 41 subdivision-bound choices: 14 under Penal Code §32.33, 13 under §32.34 and 14 under §32.35. It contains 28 felony and 13 misdemeanor scopes. The existing 993 manifest records remain ordered and byte-equivalent when expanded; no existing catalog row is changed or retired. All 79 configured holds remain in place.

## Conduct and grading inventory

| Scope | Choices | Grading basis |
|---|---:|---|
| §32.33(b), signed security agreement or mortgage/deed-of-trust lien | 7 | Affected property value under (d), not merely debt or damage |
| §32.33(e), secured-property disposition or failure to account | 7 | Money or goods obtained as proceeds, not the whole collateral value |
| §32.34(b)(1), unauthorized transfer with knowledge of encumbrance | 4 | Vehicle value under (f) |
| §32.34(b)(2), transfer with intent to defraud or harm owner | 4 | Vehicle value under (f) |
| §32.34(b)(3), other disposal with intent to defraud or harm owner | 4 | Vehicle value under (f) |
| §32.34(b)(4), failure to disclose requested location | 1 | Class A under (g), independent of vehicle value |
| §32.35(b), vendor presentment with intent to defraud | 7 | Amount of the record of sale under (e) |
| §32.35(c), unauthorized arrangement of vendor presentment | 7 | Amount of the record of sale under (e) |

The two seven-band ladders run from Class C through first-degree felony. Vehicle-transfer branches (b)(1)–(3) start at state jail felony below $30,000. Their four bands are not replaced by the general seven-band ladder.

Section 32.33 retains its signatory/debtor predicates and the defined interstate removal alternative. Its presumptions are separate from the actual conduct and specific intent. Section 32.34's full-payment defense and contract-breach limitation concern only (b)(1); its financial-ability presumption concerns only (b)(2). Section 32.35 uses its own creditor, vendor, agent, card and cardholder definitions. A fee is a presumption predicate, not an element of every laundering offense. The two branches without an express mental-state phrase retain the §6.02 culpability rule rather than implying strict liability.

The §32.02(d) deduction retains its statutory property-or-service-stolen condition, consideration/legal-interest alternatives and preponderance burden. It is not treated as an automatic deduction of a debtor's interest in collateral. Section 32.03 aggregation remains conditional on amounts obtained under one scheme or continuing course; rows do not establish separate punishment units or automatic aggregation.

## Evidence and chronology

The runtime packet uses 22 unique documents: three new official offense-section acquisitions and 19 retained dependencies. Existing acquisition timestamps and source bytes remain unchanged. The enrolled H.B. 1396 document is reused with exact spans for §§17–19, 30 and 31. Its September 1, 2015 any-element offense-date transition applies to the amended value bands. The unchanged location-disclosure Class A branch is not described as newly created or regraded in 2015. Earlier conduct requires the applicable earlier law.

The evidence file retains full statutory sections and hashes. The enactment file retains the previously acquired full enrolled Act and selected span offsets/hashes. Neither a bill span nor a metadata timestamp substitutes for the required conduct, grading and sentencing bindings.

## Integration and reproducibility

- 1,034 configured records; 955 isolated-seed eligible IDs; 79 configured holds.
- 407 unique seed sources; 11,986 snapshot/link references. These references are not a claim of 11,986 unique statutory documents.
- Compact manifest: 24,485,101 bytes.
- English summaries are supplied; Spanish and Chinese use explicit untranslated English fallback, not falsely labeled draft translations.
- Saved code-only choices for these sections require exact reselection. No automatic successor is inferred.
- Replay: `node --import tsx scripts/data-review/texas-verification/replay-assault-intoxication.ts secured-transactions`.
- Representation check: `node --import tsx scripts/data-review/compact-texas-manifest.ts --check`.
- Independent assertions: `tests/texas-secured-transactions.test.ts`; complete paginated selector checks: `tests/e2e/texas-ranked-possession-release.spec.ts`.

The unresolved §32.42 negligence/prior-Class-A application, gift-card count applications, §32.47 single-condition applications and Chapter 51 applicability remain outside this packet without an invented fallback classification. These are remaining applications, not a claim that the 79 configured holds exhaust all Texas work.

No production import, publication, database operation, receipt change or activation is included. Isolated seed eligibility is not live availability.
