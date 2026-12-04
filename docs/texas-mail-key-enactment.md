# Texas mail-key enactment identity prerequisite

This offline research package distinguishes the mail-key offense in Penal Code §32.56, enacted by Acts 2025, 89th Legislature, R.S., chapter 814 (S.B. 1281), §3. It adds no catalog choices, eligibility, receipts, imports or production bindings. The two candidate IDs remain held.

## Evidence and scope

The retained TCSS section contains **four separate enactments with the same section number**, not four amendments to a single offense. Their chapters are 19 (gift cards), 814 (mail key/lock), 817 (real-property instruments), and 1154 (artificial media/phishing). The existing importer correctly retains all adjacent versions; selecting its first title or first `(b)` would select gift-card conduct.

The new offline extractor requires the exact section, enactment citation, title, and effective date. It rejects missing/duplicate enactments and mismatched history. It returns a bounded text span and hash while retaining the complete four-version source. The candidate checker exercises this utility and compares the exact selected body against the separately retained enrolled S.B. 1281 §3. The other three enactments are not cleared for publication by this work.

The two research rows share §32.56(b) conduct: intent to harm or defraud another **or** deprive another of property; obtaining, possessing, duplicating, transferring or using a postal-service-adopted key or lock for an authorized mail receptacle. Section (a) defines postal service to include USPS contractors and commercial couriers, and incorporates §31.20's mail definition. Section (c) sets F3 ordinarily and F2 when a prior conviction **under this section** is shown at trial. These are grades, not a complete sentencing/enhancement package.

S.B. 1281 §§4–5 establish September 1, 2025 commencement and the earlier-law rule if any offense element predates commencement. The existing enrolled-bill acquisition timestamp and hash are unchanged. The newly acquired TCSS text has its own acquisition time and hashes; it is not a receipt renewal. No claim of current eligibility follows from acquisition.

## Additive publication contract

1. Reviewed references must carry a structured enactment discriminator alongside the real code/section/subdivision. Do not invent a statutory section suffix or infer an enactment from a name.
2. Source-key construction, pinned hash lookup, manifest replay and seed snapshot identity must preserve that discriminator. Existing `tx:PE:32.56` evidence, if encountered, must remain historical and must not automatically become mail-key evidence. No existing source key is renamed by this PR.
3. The acquisition path must explicitly request the enactment and validate the retained full source plus selected span against its pinned evidence. Never substitute the first title or a parser exception accepting all four versions as the mail-key offense.
4. Reader links and public provenance must display the enactment, use the enrolled S.B. 1281 source or an exact version-aware reader, and identify the selected conduct/grading subdivision. The generic repeated `#32.56` anchor does not identify the mail-key version reliably.
5. Saved selections require an exact new charge ID. A code-only `32.56` selection must not resolve to any of the four enactments. Add negative tests for sibling enactments and for generic historical source keys.
6. Before adding catalog rows, verify the complete definition/sentencing dependencies, preserve all previous records and holds, and compare generated seed identities without running an import. Production evidence inspection and any resulting scoped operation remain separate.

The original extraction package did not change these application layers. The subsequent [enactment identity integration](texas-enactment-identities.md) supplies the explicit document, provision, seed and enrolled-reader path without changing existing identities or adding catalog choices. The complete content/dependency review in item 6 and any production operation remain separate. No schema migration is introduced.

## Reproduction

- `node --import tsx scripts/data-review/check-texas-mail-key-candidate.ts`
- `node node_modules/vitest/vitest.mjs run tests/texas-mail-key-candidate.test.ts tests/texas-manifest-format.test.ts tests/texas-mail-identity.test.ts`
- `npm run test:batch-consistency`
- `node --import tsx scripts/data-review/compact-texas-manifest.ts --check`

The compact manifest and every published Texas record remain unchanged. Baseline counts are 728 configured, 649 eligible and 79 withheld; the candidate rows add zero. Existing public-source coverage limitations are unchanged.

Validation: 40 targeted tests passed; 39 batch-consistency checks passed; typecheck, production build, compact-manifest check, candidate replay, and isolated bundled readiness passed. The non-writing public coverage report exited 1 for the existing Georgia/Pennsylvania coverage limitations, with no loader exception. Browser tests were not rerun because application code and published data are unchanged.

The subsequent [mail-key content package](texas-mail-key.md) adds only the two exact reviewed mail-key IDs using this contract. The historical candidate and acquisition evidence remain unchanged; the other same-number statutes are not cleared.
