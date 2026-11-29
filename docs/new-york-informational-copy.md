# New York first-publication informational copy candidate

This packet supplies nine informational statements for the four first-pass identities: petit larceny (§155.25), fifth-degree possession of stolen property (§165.40), fourth-degree criminal mischief (§145.00), and third-degree trespass (§140.10). English is the source copy; Spanish and Chinese are explicitly draft translations. No runtime content changes in this PR.

The candidate replaces the entire existing `urgentActions` array for each identity rather than appending to it. A later product change must also replace the imperative heading with the localized “Information about this charge” label. The new statements describe legal elements and bounded qualifications, without directing a person to speak, remain silent, retain or dispose of property, leave premises, or take a particular defense strategy.

## Evidence and scope

Each statement binds an exact span in the already retained first-pass source documents. No sources are reacquired and no timestamps change. The source-file hash, first-pass packet hash and exact parent-record hash are retained. Parent replay runs before this candidate can be generated or validated.

- Larceny keeps both statutory intent alternatives. The good-faith claim-of-right statement is limited to trespassory taking or embezzlement under §155.15(1), not promised for every larceny theory.
- Stolen-property possession retains knowing possession and both benefit/impeding-recovery intent alternatives.
- Criminal mischief retains the lack-of-right/reasonable-belief qualification, the strictly-greater-than-$250 reckless threshold, and the emergency-equipment ownership rule confined to subdivision (4).
- Trespass retains the specific (a)–(g) premises conditions. The public-premises explanation includes a lawful personally communicated order by an owner or authorized person and does not assume that a warning expires or that expiry itself grants permission.

This is supporting copy, not a complete offense explanation or advice for an individual case. The full first-pass conduct, grading, penalty and citation corrections must be applied together. The existing runtime penalties and other fields are not made accurate by creating this candidate. No ACD entitlement, automatic case outcome or full-state accuracy claim is added.

## Publication boundary

The artifact is named `candidate-copy.json`, not `candidate-review.json`. It deliberately does not add duplicate offense mappings to the readiness collector. All its source dependencies already belong to the first-pass API inventory; the independent tests verify that the four original rows remain present and publication-ready count stays zero.

The informational-content prerequisite is supported by this candidate, not automatically cleared. Human language/scope review, exact API comparison, applicable chronology and CJI review, identity/citation reconciliation, complete product integration and screen/saved-guidance/print/PDF tests remain required. All existing runtime holds remain unchanged. No receipt, importer, source authority, catalog, production database or publishing operation is included.

## Reproduce

```sh
node scripts/data-review/new-york-informational-copy/review.mjs --check
npx vitest run tests/new-york-informational-copy.test.ts tests/new-york-first-pass.test.ts tests/new-york-readiness.test.ts
npx tsc --noEmit
```

The explicit `--write` mode regenerates only this copy candidate. It has no activation mode. Replit has no new production task from this PR; the existing candidate-only API comparison remains the external prerequisite.
