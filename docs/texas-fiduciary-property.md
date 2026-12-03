# Texas commercial bribery and fiduciary property

This package adds 15 separately identified scopes: two commercial-bribery roles under Penal Code §32.43(b) and (c), seven ordinary value grades under §32.45(b)/(c), and six elderly-victim increases under §32.45(d). The first-degree ordinary value band is excluded from that increase. No legacy identity is silently substituted.

## Source and applicability boundaries

- Commercial bribery preserves the beneficiary-consent and prohibited-influence conditions. The recipient branch expressly requires intentional or knowing conduct. The giver branch is not strict liability; §6.02 and the incorporated acceptance conditions remain relevant. The retained Mattox opinion concerns the historical breach-of-duty version, so its wording is not presented as an extra current element. The alternative double-benefit fine is confined to an individual fiduciary under (b); business-entity responsibility and fines remain separate.
- Misapplication requires intentional, knowing or reckless conduct and substantial risk of loss, not necessarily completed loss. It preserves property held as a fiduciary and property of a financial institution as statutory alternatives. Berry's official opinion supplies the bounded residual fiduciary-capacity construction; an ordinary arm's-length purchase and subjective trust alone do not establish that category.
- The commercial-bailee exception retains the specified motor-fuel sales agreement and Tax Code distributor/supplier definitions. The durable-power-of-attorney role retains Estates Code scope exclusions, governing law and out-of-jurisdiction validity, including the military alternative. Current role definitions are not backdated to the 2015 value-band amendment.
- H.B. 1396 §21 and §§30–31 support the value-band transition. S.B. 1258 §§3, 5–7 support the business-entity amendment and its any-element transition. Full enrolled texts and exact spans are retained separately from the codified dependencies.

The 32 unique statutory dependencies reuse 16 retained documents and add 16. Federal Title 10 §§1044, 1044a, 1044b and 1044d(g), and 801(13) are retained from OLRC, with U.S. origin, null asserted effective dates, actual acquisition timestamps and current-through evidence. The live OLRC release index must match the pinned global release and the particular title. Title 10 does not require Title 47's individual index entry to match, and vice versa. A fixed-edition re-fetch alone cannot renew currentness.

Each federal source key has its own exact consuming-family list: the 13 misapplication records may consume the five Title 10 dependencies; the prior 12 media records alone consume the two Title 47 dependencies. Commercial-bribery records do not acquire military-definition eligibility. Unrelated U.S. sources and cross-family substitutions remain excluded. The extension uses the existing source/seed/query contracts without a database migration.

## Inventory and preservation

The compact manifest contains 971 configured records, 892 eligible in the offline seed, and 79 unchanged held records. It has 402 source identities and 11,352 snapshot/link references. These are fixture inventory counts, not live availability or unique statutory-document counts.

The ordered first 956 records, all nested source metadata and the original manifest metadata have SHA-256 `4cb7ad5205bd5afca7b42f45e6a2c10c7ece9107b7310b9777fb0eb62d3daa7f` after expansion. The new 15 records account for all additions. Existing Chapter 51, gift-card unlisted-count and §32.47 mixed-condition limitations remain unchanged. Spanish and Chinese explicitly use an untranslated English fallback.

## Reproduction

```sh
node --import tsx scripts/data-review/texas-verification/replay-assault-intoxication.ts fiduciary-property
node --import tsx scripts/data-review/compact-texas-manifest.ts --check
npm run test:batch-consistency
npm run check
```

The focused tests independently assert the grade matrix, source hashes/spans, prior-record digest, military alternative, source-origin metadata, per-key consumer restrictions and fail-closed tamper behavior. Authority eligibility/provenance tests execute the service using mocked query results and inspect scoped SQL; they are not disposable-PostgreSQL integration evidence. Browser checks use the complete paginated fixture catalog and preserve exact saved identity requirements.

This package does not run an import, change production, activate or renew a receipt, or publish a release. It includes the pending PR 360 prerequisite and targets main to exclude already merged work from the displayed diff. Merge PR 360 first; the separate new content commit contains only this 15-scope family and its dependencies.

The current-edition OLRC verifier from PR360 also covers all five reviewed Title 10 dependencies. Each title is checked independently against the live index; newer editions are accepted only with unchanged reviewed statutory-body hashes. The importer selects current edition URLs and rechecks the index after retrieval, retaining actual edition provenance. Original research packets, source hashes, catalog payloads and all 79 holds remain unchanged. No production import or receipt change is authorized.
