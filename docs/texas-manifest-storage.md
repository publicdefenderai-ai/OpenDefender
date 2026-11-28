# Texas manifest content deduplication

This is a storage-only change stacked on PR #313 (`4a85587cdfc73d994ba151af417fe0f7b394d376`). Merge #313 first, then retarget this PR to main. It does not acquire sources, change legal content, alter eligibility, create an import, or change any receipt.

## Encoding and compatibility

The same `scripts/data-review/output/tx-source-manifest.json` now has `format: "texas-content-v1"` and an in-file `contentBySha256` table. Only each provision's repeated `content` string becomes a `contentRef`. All source keys, citations, titles, URLs, snapshot hashes, hash bases, acquisition/effective dates, roles, subdivisions, charge metadata, record dispositions/order and the original `generatedAt` remain unchanged.

Table keys hash the exact UTF-8 text. Existing snapshot `contentHash` values still hash `JSON.stringify(text)`; those two hash conventions are deliberately distinct. Expansion verifies both, rejects missing/mixed references, unsupported versions, malformed/prototype-like keys, non-string or modified table values and unused entries. It does not repair evidence or reset dates. The existing reviewed-source and source-conflict checks remain unchanged.

The loader expands to the previous runtime shape, including Dates, before ordinary manifest validation. It also reads the previous expanded format. **Deploy the compact file and new loader together: the old loader cannot read the new compact representation.** Backward compatibility means the new loader can read older files, not the reverse. External scripts that read provision text directly from JSON must use the codec or expanded loader. Public API and import input shapes remain expanded; this is not a database schema migration.

The release launcher reads only record IDs, dispositions and nonempty provision lists, which remain in place. The bundled readiness checker copies the same single manifest file and exercises the new loader. No extra deployment asset or content-table download is required.

## Future evidence batches

`server/data/texas-manifest-format.ts` exports `expandTexasManifest` and `compactTexasManifest`. For an offline batch update, expand the stored JSON, change only the authorized records, then serialize the compact result. Do not append inline content to a compact file, edit hashes to make a mismatch pass, or use a new timestamp for reused evidence. The acquisition generator now uses this same encoder when writing its result; its acquisition/import logic is otherwise unchanged.

To check canonical storage without changes:

```sh
node --import tsx scripts/data-review/compact-texas-manifest.ts --check
```

`--write` performs only an offline representation conversion of this committed file. It does not fetch sources, access databases or refresh timestamps. Runtime catalog/manifest consistency checks remain mandatory after substantive batch updates.

## Equivalence and measurements

The preconversion #313 file contains 728 records, 8,365 provision entries and 320 distinct content strings. Its size falls from **54,155,264 to 15,878,430 bytes**, a **70.7% reduction**. Old Git history is not rewritten; the reduction applies to the current file and future changes.

The committed baseline fixture was generated using #313's original loader and seed builder. Tests require every baseline ID exactly once and in its original order, then compare the complete expanded JSON and complete runtime seed against the preconversion SHA-256 fingerprints. Future appended IDs do not require a gratuitous baseline change; altering or removing a baseline record does require explicit reconciliation. Dates and every source/snapshot/link field are part of the fingerprints. Additional legacy/compact tests compare full serialized seeds directly, and all Texas family replay tests consume the new loader.

Unchanged candidate accounting is **728 configured, 649 eligible, 79 withheld; 320 sources, 8,365 generated snapshot entries and 8,365 links**. The snapshot-entry count is not a unique-snapshot claim and none of these counts establishes live availability.

Seven alternating local warm-process samples measured file load, parse and validation, with explicit garbage collection before each sample. Median old-loader time was **117.8 ms**, versus **61.5 ms** for the new loader. This excludes startup/module loading, seed generation and network work; it is not a production latency or cold-start claim.

Validation: 270 tests passed and six existing database integration tests were skipped across the Texas and saved-guidance/PDF files; the skipped tests are not passes. Required batch consistency passed 39/39. The three isolated Texas browser specs passed 35/35 with no retries or skips. Typecheck, production build, canonical-format check and bundled readiness success/failure-envelope checks exited zero. The non-writing coverage report retained the expected Georgia/Pennsylvania shortfall exit. No full application suite or production/database operation was run.
