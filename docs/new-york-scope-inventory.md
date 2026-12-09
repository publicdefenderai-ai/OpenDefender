# New York official navigation and work routing

This closes the missing official navigation accounting identified in the completion ledger. It does not classify any section as criminal, noncriminal, repealed or publication-ready.

## Snapshot and coverage

The retained official navigation contains:

- 75 Penal Law articles: 49 specific-offense articles, 15 general/sentencing articles and 11 Part 4 articles.
- 873 distinct Penal Law section navigation identities. The publisher's `260.31` and `260.31*2` identities remain separate.
- 134 law-directory entries: 94 consolidated laws, 32 unconsolidated laws and eight Court Acts. Penal Law is one of the 134; the other 133 remain routed sources whose sections require inventory.
- 28 Penal Law sections with some existing candidate mappings. The contempt follow-up brings the current integrated candidate to 192 mappings and 122 statutory keys; all 35 historical hold records remain. Navigation identities and routing are unchanged. Some mappings do not establish complete section coverage.

Every article and section has a completion-ledger family route. Every law-directory identity has an outside-law route or, for Penal Law, the Penal navigation route. An unfamiliar law remains in NY-X06 for classification, never silently excluded. General/sentencing articles remain a cross-family obligation; Part 4 enterprise, money-laundering, terrorism and other provisions are not omitted.

This is a navigation snapshot, not 873 offenses or an exhaustive statewide denominator. Section bodies, subdivisions, contingent penalties, effective/repealed provisions, uncodified enactments, incorporated regulations and local ordinances still require substantive classification. A title containing “definitions” or lacking an offense keyword does not establish that it creates no criminal liability. No whole outside-law source is declared noncriminal here.

## Evidence and acquisition

The earlier successful article pages were reused unchanged, retaining their actual retrieval timestamps and page hashes. Missing pages were obtained sequentially with spacing; the previous HTTP 429 result was not treated as an absent article. All 75 article navigation pages are now retained as exact heading/title and item-link fragments, together with complete-page SHA-256 and acquisition time. The three directory pages use the same evidence contract. Complete raw HTML pages remain local acquisition files; the repository does not claim retained full statutory text from navigation.

The snapshot is pinned independently. Replay checks exact official HTTPS host, no credentials or nondefault port, path/label identity, source URL, article membership, duplicate identities and routing coverage. Section identity suffixes are preserved. No API key, response body or authority receipt is read or written by replay.

The older collector record shape does not contain a law identifier. Coverage matching therefore requires the explicit existing PEN-only research-packet contract and a matching `ny:PEN:<section>` source occurrence for that packet. Explicit non-PEN or unknown packet records cannot increase Penal Law coverage merely by sharing a section number. The complete build rejects any omitted or multiply represented research identity. New research-packet contracts must be added deliberately; source text availability alone does not establish a research mapping.

## Existing collector entry point

```sh
node scripts/data-review/new-york-readiness/review.mjs --scope-inventory
```

This offline mode prints the navigation/routing inventory only. The existing `--inventory` output remains byte-identical for the same research revision; source acquisition and authority behavior are unchanged. The scope snapshot requires the current research inventory to replay successfully.

```sh
node scripts/data-review/new-york-scope-inventory/review.mjs --check
npx vitest run tests/new-york-scope-inventory.test.ts tests/new-york-readiness.test.ts
```

The independently asserted fixture totals are intentionally fixed to this evidence revision. A source change requires a reviewed evidence update, not silently accepting a shorter page or changing an expected count to match a failed download. Semantic negative tests exercise URL/identity parsing and routing independently of the snapshot hash.

## Next concrete work

The 43 previously missing article-page inventories are closed. Every enumerated section now needs a substantive disposition within its named family. Outside-law work can proceed from the 133 explicitly routed sources rather than an unbounded list of examples. New source classes or local jurisdictions remain explicit additions, not implied exhaustive coverage.

An environment-presence check found no local `NY_SENATE_API_KEY`; no value or secret file was read. The current 122-key candidate source comparison still needs an approved API-enabled environment. This navigation work does not replace that comparison or clear currentness, chronology, judicial, language, identity, runtime or publication prerequisites.

Preparation and acquisition: December 7, 2026. Base: `b02486a9e2c7009922b43933267638a326233d6f`. The completion ledger's family IDs are reproduced as routing conventions; this draft does not depend on the unmerged ledger PR or change PR 384. No receipt, import, production or publication operation is included.
