# New York candidate API comparison and publication prerequisites

This tool consolidates the merged New York research packets into **one read-only acquisition/comparison step**. It does not make New York content publication-ready, replace the API-only runtime authority path, renew receipts or change eligibility. The runtime placeholder holds and all legal-source holds remain unchanged.

At base `6fcc85d72c97803d0e70e45cb70a0dbf72f12720`, the dry inventory replays **seven packets**, containing **101 research mappings and 35 held applications**, against **83 unique statutory keys**. There are 83 retained text versions and no same-key content conflicts at this revision. These are research counts, not live choices or 101 distinct statutory offenses. Publication-ready count is always zero for this prerequisite tool.

## What it does

- Discovers the committed `new-york-*` research folders with candidate-review artifacts and replays each packet against its local evidence before acquisition. A changed or unrecognized packet fails instead of being silently omitted.
- Records exact packet/source-file hashes, each row's subdivision and unresolved requirements, explicit holds, and retained legal limitations. It does not collapse a section into a single cleared label.
- Deduplicates repeated statutory identities without discarding acquisition occurrences. Every distinct retained text hash remains visible, and differing titles are retained even when the body hashes match. Same-key/different-text evidence is flagged, even if the API happens to match one version; the tool does not choose a preferred version.
- Fetches each unique identity once from the fixed official Senate API host, with exact law/section response checks, redirects refused, a 15-second timeout, a 2 MB body limit, serial requests spaced by 550 ms, and **no automatic retries**.
- Compares exact text and then whitespace-only normalization. Punctuation, numbers, case and negation are never normalized away. A title difference is separately flagged.
- Writes only a new external candidate directory. Output inside any Git checkout, an existing directory or a symlink into a checkout is rejected. No seed-capable importer, database module, runtime manifest or receipt writer is imported.

Credentials come only from the existing `NY_SENATE_API_KEY` environment setting. No key argument is accepted by the CLI. Credential-bearing request URLs, response errors and arbitrary API metadata are not logged or written; an echoed key in text/title is rejected. Acquisition failures produce no completed candidate artifact set. A partially written directory from an interrupted process must not be treated as a completed comparison: all three files and exact counts/hashes below must be verified before use.

## Dry inventory, no credential needed

```sh
node scripts/data-review/new-york-readiness/review.mjs --inventory
```

This prints a derived inventory. There is no manually maintained frozen count file to update for each batch. Future research packets must expose the existing replay contract; malformed or mismatched artifacts stop the inventory.

The pending property-hold follow-up (#311) is **not included** at this base. After that PR is reviewed and merged, discovery will include its exact packet and additional source keys. Its prior-hold disposition links are displayed alongside the original frozen holds rather than erasing history. `heldApplications` counts recorded hold applications, not distinct charges or an automatically reduced unresolved total; inspect the follow-up dispositions to distinguish later research work. A temporary check using the actual #311 folder produced eight packets, 115 mappings, 85 unique keys and four linked prior-hold follow-ups; that folder was removed afterward and is not bundled into this PR. Before acquisition, pin that chosen revision and review the newly derived scope. Do not combine evidence from different revisions under the old inventory hash.

## Candidate acquisition in an approved environment

A presence-only check found no Senate API key in the local process; no secret values or environment files were inspected. Use an already approved credential environment if available. Do not paste a key into chat, place it in a command argument or create a new production credential arrangement for this task.

```sh
node scripts/data-review/new-york-readiness/review.mjs --collect /tmp/ny-api-candidate-UNIQUE
```

The parent directory must already exist; the final directory must not. Substitute a fresh unique directory name. Output:

- `inventory.json`: exact research scope, artifact hashes, held applications and prerequisite status.
- `api-candidate.json`: one official API response per unique statutory identity, body hashes, actual retrieval times and allowlisted publisher date metadata.
- `comparison.json`: completed counts and per-retained-version comparisons, bound to the inventory hash.

Exit 0 means all API texts/titles matched exactly or through whitespace-only normalization. Exit 2 means acquisition completed but at least one substantive/title difference or retained-version conflict requires review. Exit 1 means the operation did not complete. **None of these exits approves legal dates, receipts, publication or imports.** Publisher API dates remain metadata, not independently established commencement dates.

## Remaining launch requirements

An API match only addresses the source-comparison step. Each row remains blocked for applicable amendment/offense-date chronology, judicial/CJI limits, exact legacy-ID/citation reconciliation, informational wording, honest translations and selector/saved-guidance/print/export tests.

Specific remaining issues must stay visible:

- Specialized assault dependencies and statutory defenses; institutional sexual-consent applications; contempt speech/jury-procedure limits; religious-corporation qualification; and the duplicate-number property/persistent-offender question.
- Sexual-misconduct consequences: retained **Correction Law 168-A(2)(a)(i) explicitly includes 130.20 convictions and attempts**. The inventory binds that retained definition as evidence for an unresolved registration prerequisite. It does not decide duration, risk classification, duties, exemptions or historical applicability. A successful API comparison cannot remove this requirement.
- First-pass directive `urgentActions` still need supported informational wording before product publication. No instruction to take a particular legal action is approved by a matching statute hash.
- The three New York placeholder identities remain withheld; no automatic substitution, identity approval or full-state accuracy claim follows from this tool.

The practical next milestone is a **bounded first publication scope** with these prerequisites resolved and unsupported branches expressly excluded. Completing the selected benchmark's section coverage is not a reason to expand indefinitely or to mark all subdivisions ready.

## Replit handoff after this PR is approved

Pin the approved commit. Run the dry inventory and report its exact packet/source hashes and counts. If an existing approved Senate API environment is available, run the candidate-only collection to a new external directory and return the three files privately with exit status and a concise list of differences/conflicts. If no approved API access is available, report that single access blocker; do not request credentials in chat or change database settings.

Do not run the New York importer, seed commands, migrations, receipt issuance/activation, monitoring or publication. Do not modify source evidence, normalize away differences or treat this comparison as substantive approval. No production database access is needed. Avoid repeating completed unchanged tests; investigate only actual differences or acquisition failures.

## Validation

```sh
npx vitest run tests/new-york-readiness.test.ts
npm run check
node scripts/data-review/new-york-readiness/review.mjs --inventory
```

15 focused fixture tests passed; TypeScript exited 0 and the dry inventory completed without API access. Fixture tests cover deduplication, conflicting retained versions, whitespace-only comparison, exact API identities, credential redaction/echo rejection, response limits, directory/symlink boundaries, no-key handling and no completed artifacts on failure. Fixtures do not establish actual API access or live production accuracy.
