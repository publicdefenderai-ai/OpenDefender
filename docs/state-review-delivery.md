# State review delivery protocol

Full existing state scope and accuracy requirements remain unchanged. A release increment is not state completion. Difficult applications stay in the scope inventory with their holds; neither missing evidence nor a successful benchmark removes them from the remaining work.

## Work organization

Keep two substantive research lanes, currently New York and Texas. The coordinating lane owns integration, delivery preparation and freshness triage, rather than repeatedly interrupting both researchers. Reuse existing collectors, registry, validators and operational runners before adding infrastructure.

Prepare complete related offense-family packets. Before drafting product claims, enumerate conduct subdivisions and the applicable definitions, grading, sentencing, exceptions, chronology, judicial/instruction limits and consequences. Check instructions and cross-references early for missing dependencies. Extracted references are leads, not automatic applicability decisions. Include copy and translation disposition in the same packet. A newly discovered blocker goes back into that family's inventory rather than becoming an unowned trailing note.

Default to one packet awaiting substantive review and one packet being prepared per research lane. Larger coherent packets are encouraged when they share dependencies; there is no charge-count shortcut or quota. Shared infrastructure and urgent correctness fixes may need a separate PR. Full-scope work continues after any partial release.

## Reuse without losing independent review

Review a shared legal rule once for its exact source version, date range, supporting judicial material and stated application. Every consuming charge still requires an independent applicability check and its own conduct/grade assertions. Same citation or identical text alone does not prove applicability. New subdivisions, exceptions, amendments or holdings require substantive review even when a source hash is unchanged.

Use the existing source inventories to acquire each distinct identity once per comparison, retaining every version, acquisition timestamp and conflict. Do not build a second evidence store merely to deduplicate an already deduplicated collector. A future reusable rule profile must bind all material evidence and its applicability, not only a statute hash.

## Review handoff and verification

Every state handoff includes [Case Guidance output evidence](state-guidance-verification.md). Reconcile earlier reviews against the same standard. The research lane supplies expected facts and holds. Integration owns output checks and outstanding delivery evidence. Keep gaps visible through state closeout.

Before handoff, refresh remote references, resolve exact base/head SHAs, inspect combined merge order and run:

```sh
node scripts/review/review-handoff.mjs --base origin/main --head HEAD
```

This read-only report separates the changes introduced by a branch from base-only changes absent in its tree. It does not fetch, simulate a merge, run tests, decide legal accuracy or grant approval. Behind-main is a reason to inspect integration, not a requirement to rebase unchanged independent work. Test the combined order where changes overlap. Do not rewrite a branch under active review without identifying the new head and changed review scope.

Provide one neutral handoff: exact SHAs and prerequisites; added/changed/retired identities; changed claims and evidence spans; unchanged artifact comparison; exact checks and their revisions; remaining holds. Keep private legal deliberations outside public artifacts. The reviewer independently checks every new or materially changed legal claim; unchanged approved context is linked rather than presented as new work.

A newly admitted source or title requires checking all existing currentness, identity, seed and eligibility consumers, with explicit independent title-list assertions, not only the new family's tests.

Keep all required independent consistency, replay, typecheck, build and behavior checks. Run identical broad checks once for a frozen combined candidate in the required environment, with an exact result record. Reuse that evidence only for the identical candidate/environment or after a documented dependency-impact assessment; never relabel old results as a new run. Re-run on material changes, unresolved failures or evidence of interference. Full release checks and production verification remain separate. Known failures remain failures with explicit disposition, never hidden skips.

## One actionable work list

Use the existing state inventories as the source of scope. Maintain each outstanding item once, with an ID, affected identities, exact evidence revision, stage, owner and next action. Stages are acquisition, substantive review, copy/translation, integration, isolated verification, operational approval and verified live. A file's presence does not complete a stage. Record resolved evidence and remove the item from the active handoff; keep its history available.

Separate a genuine unresolved legal issue from completed research awaiting integration. A production gap is owned by the delivery lane, not sent back as an instruction to repeat legal review. An external access problem needs one concrete request and an alternative-source assessment, not repeated unchanged acquisition attempts. Escalate only a new discrepancy or an actual decision.

The [New York and Texas completion ledger](state-completion-ledger.md) is the active remaining-work account for those lanes. Its batch IDs distinguish unreviewed scope, unresolved applications, completed research awaiting integration, retired identities and operational work. Update that account rather than repeating historical holds as current blockers.

Current delivery queue, without granting execution authority:

| Work | Owner | Next completion evidence |
|---|---|---|
| NY | Research + integration | Full-scope prerequisite inventory; complete family evidence including missing dependencies; official API comparison and integrated behavior checks. PR336's narrow comparison is a checkpoint, not a replacement for statewide scope. |
| Texas | Research + integration | Complete the families and actual unresolved applications in the completion ledger; preserve retired identities and independent manifest and seed consistency. A completed mail-key packet is not an outstanding family simply because an older handoff listed it. |
| Florida | Delivery + Replit | Pin the reviewed package/candidate; reconcile fresh production comparison with its exact scoped runner; return concrete publication and database proposals separately. Do not restart completed legal research without changed evidence. |
| Release limitations | Delivery | One owner and reproducer for each unresolved failure, with baseline/candidate comparison and evidence-linked disposition. Do not propagate the same TODO into every state PR. |
| Freshness | Maintenance preparation | Source/version comparison and affected-record inventory before receipt deadlines; no automatic renewal or activation. |

## Maintenance instead of starting over

During active delivery work, inspect the existing read-only receipt report and upcoming effective dates. Begin candidate comparison preparation 30 days before a quarterly deadline; this is a work-planning lead time, not a changed receipt policy. Existing monitor settings are unchanged.

Build comparison work around unique sources and reverse dependencies. Preserve original material and genuine new retrieval times. Distinguish unchanged text/metadata, formatting-only differences, substantive amendments, changed dates, unavailable evidence and changed judicial/instruction authorities. Statute text matching alone does not establish unchanged law. A change to a shared definition or sentencing rule must reach every affected charge, not only the offense section containing new text.

Unchanged evidence can support a separately reviewed renewal proposal; changed authorities require review of all affected claims. Both require the existing approval boundaries. Do not issue or extend receipts just because a deadline is near. No production activation, database operation or monitoring activation is authorized by this protocol.

NY/TX maintenance preparation now has a [source comparison runner](ny-tx-source-monitoring.md) that reuses the existing retained inventories, collectors and parsers. Each new batch must retain exact source identities and dependency/subdivision bindings so shared-source changes reach its affected records. Run the offline inventory and its integration tests before handoff when adding new source shapes. Unsupported sources and discovery gaps stay explicit; comparison output does not renew receipts or authorize operations.

## Measure the actual bottleneck

For each completed packet record preparation start, ready-for-review, review completion, integration and (if authorized) live verification, plus unique sources reused, independent charge scopes completed and rework caused by missed dependencies or integration errors. Unavailable historical timestamps remain unknown; do not substitute Git commit time for working hours or PR count for useful coverage.

Track full-scope remaining counts separately from released counts, reviewer wait time separately from active review, and production wait separately from research. Measure the next two complete packet cycles before forecasting nationwide completion. A faster merge rate without fewer unresolved dependencies or more verified availability is not evidence of a faster state review process.
