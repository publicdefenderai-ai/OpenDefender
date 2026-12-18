# Case Guidance verification for state reviews

A state review stays open for output verification until every in-scope application has a recorded disposition. Apply this to existing work, new families, corrections, renewals with changed claims and shared guidance changes. Research can finish while delivery is pending. Preserve prior decisions, evidence and holds. Reopen a legal question only for new evidence, an unresolved choice or a discrepancy.

## Who supplies the evidence

- **State research** records the expected and prohibited claims for each distinct application in its existing inventory. Use the reviewed sources and effective dates independently of the product output. Include exact ID, name, conduct, subdivision, grade, exceptions, penalties, procedural triggers, rights and material consequences where applicable. Identify unknowns and unsupported detail that must stay absent. A title match alone cannot support another field.
- **Guidance integration** traces synthetic answers through each applicable path below, records failures and links the run to those application IDs. Use one issue per shared cause with all affected IDs. Track missing research separately from delivery, translation and deployment gaps.
- **Independent reviewer** compares the actual output with those expectations on the exact candidate. Review any later material changes again. Record offline evidence, live-model evidence and deployed behavior separately. No stage grants permission to activate, publish or change data.

## Required checks

1. Start with the charge selector and questionnaire, including chat where supported. Confirm the sent state, stable ID, selected conduct, stage, custody and release conditions. Include omitted or unknown answers. Contrast a neighboring subdivision, same-name charge or conflicting state, a changed answer, and applicable prior-law or enhancement boundaries. Preserve the user's actual answers. An arrest and later release can both be true.
2. Inspect the facts passed to the model and the final response. Exercise deterministic model fixtures, the rules fallback and the separately authorized real provider path. Inject a wrong grade, penalty, citation and deadline in synthetic fixtures. Verify removal or explicit uncertainty without losing supported detail. Check a clock's event, custody conditions and exceptions. Never infer a calendar date from an unknown start. Preserve practical questions, court preparation and applicable conditional consequences.
3. Check the fresh web result, a saved and reopened plan, browser print and the **downloaded PDF** against the same expected facts. Inspect rendered text, order, clipping, legibility and missing glyphs. Include narrow mobile and desktop. Repeat for English, Spanish and Simplified Chinese. Record translation limitations. Check that an earlier selection, another charge or a stale explanation cannot reappear after reload, enrichment or export.
4. For held, retired, ambiguous or unavailable records, check the selector, direct request, previously saved ID or label, chat and exports. Require the intended hold or reselection behavior without substitution or leakage. Verify charge-free help remains available. An empty eligible set needs a negative test.
5. Record each application and materially distinct branch. Shared render checks can cover a group only with a documented identical path, per-ID fact assertions and a list of covered IDs. Record uncovered paths explicitly. A sample cannot close an entire state. Recheck affected cases when evidence, eligibility, translations, prompts, model, normalization or renderers change.

## Evidence to include in each state handoff

Use the existing state ledger or packet. Link evidence by scenario and application rather than starting a second legal inventory. Keep private notes and raw provider traces outside Git. Use synthetic cases only.

| Record | Required detail |
| --- | --- |
| Scope | State, family, IDs and holds, source versions, expected and prohibited facts, synthetic answer set |
| Run | Tested commit, environment, date, locale, generation path and model version where available |
| Results | Separate results for selector/request, model input, response, fallback, saved plan, web, print and downloaded PDF. Link commands, assertions and sanitized evidence |
| Disposition | Passed, failed, pending or inapplicable with reason per path. Record blocker, owner, next action and retest revision. List live provider and production observations separately |

Only claim coverage for observed outputs. Keep missing provider access pending. Research-only changes retain a delivery task until integrated. A merged change, successful import or passing component test cannot close an untested path.

## Backfill queue

Offline inventory (baseline `f729701a`, checked against the candidate in the same change). Counts below are offline candidate identities exercised through classification, JSON restoration, resolution and the default print component. The Georgia check covers exclusion. Ohio counts exclude six historical seed IDs, separately tested as withheld on restore and print, and 19 pilot IDs exercised separately when the offline test receipt permits them. The component test exercises the default list and its scalar category. The dashboard supplies its own charge details. Its rendered alternatives require separate browser comparison. Counts do not establish that an application is legally correct or deployed. Keep each state row as an index to its handoff evidence when complete.

| State | Offline identities | Output review | Starting evidence and next comparison |
| --- | ---: | --- | --- |
| NY | 91 | Open | Use the [NY ledger](state-completion/new-york.md) and saved-output tests. Separate prior releases from research-only replacements and test historical holds. |
| TX | 1,493 | Open | Use the [TX ledger](state-completion/texas.md), baseline holds and release specs. Compare subdivisions and grades after reselection. |
| CA | 703 | Open | Reconcile California family release specs and legacy reselection with current guidance, including alternate charging theories. |
| FL | 392 | Open | [Retrospective output checks](#florida-retrospective-output-checks). Compare live model responses with reviewed branches and conditional enhancements. |
| OH | 515 | Open | Reconcile source-first replacements with historical holds and current evidence checks. Exercise unavailable evidence and saved-plan exports. |
| GA | 0 | Open | Reconcile Georgia runtime boundary tests. Confirm unavailable records stay withheld across all paths and charge-free guidance works. |
| IL | 22 | Open | Reconcile Illinois source and runtime boundary tests. Check renamed charges against older saved labels. |
| NC | 70 | Open | Reconcile North Carolina source records and display titles. Check older degree labels through restoration and export. |
| PA | 43 | Open | Reconcile Pennsylvania seed and runtime boundary tests. Check aliases, held records and exact titles. |
| SC | 35 | Open | Reconcile South Carolina seed and runtime boundary tests. Check exact citations, aliases and event-dependent timing. |

Any previously reviewed work outside these registries also needs a row when identified. Add a row when opening a new state lane. Arizona remains a regression example pending its own state review.

## Repeatable starting checks

Run `npm run test:batch-consistency` from a clean candidate. The [state guidance test](../tests/state-guidance-output.test.ts) uses the existing offline coverage inputs. It checks identity transport and default print markup in three languages. It does not run a browser, query a provider, assess translated meaning, establish runtime freshness or verify legal accuracy.

Run the relevant state suites and use `tests/guidance-held-output.test.ts`, `tests/guidance-parity.test.ts`, `tests/e2e/case-results-design.spec.ts` and `tests/e2e/chat-intake-parity.spec.ts` as starting points. Add assertions for missing state-specific cases. Existing generic or mocked fixtures alone cannot provide the required end-to-end evidence.

## Florida retrospective output checks

Base `2b5d864d`. The synthetic catalog used for this comparison contained 392 candidate identities and excluded 92 legacy identities. It does not attest to production availability. The raw research catalog can still resolve historical records. A lookup there alone is insufficient evidence for displaying a saved plan.

- `tests/guidance-topics.test.ts` covers the 17 unrelated possession records, two robbery branches excluding weapons, matching positive controls, mixed selections and unrelated model claims. Apply the same paired checks to each state. Include an adjacent charge for which the topic really applies. Do not infer that every member of a navigation group shares a legal consequence.
- `tests/state-guidance-output.test.ts` compares saved selections against the offline candidate list and checks print holds. Test an interrupted catalog fetch separately from a successful fetch with a missing ID.
- For the browser replay use a single charge at the arrest stage, with no added concerns. Compare the web result at desktop and 320px, the reopened session, print preview, a browser-created PDF and the downloaded PDF in English, Spanish and Simplified Chinese. Check citation, title, overview, custody and topic-specific text in each. Use synthetic cases only.

| Florida subsection | Custody answer | Expected comparison |
| --- | --- | --- |
| 784.011 | Bail, has counsel | No weapon allegation inferred from assault |
| 812.131(2)(a) | Detained | Weapons questions remain available |
| 812.131(2)(b) | Bail | No weapons checklist |
| 812.135(2)(c) | Own recognizance | No weapons checklist |
| 812.014(3)(a) | Not in custody | No assumed arrest or release history |
| 817.60(8), 379.407(5)(b)1., 322.212(5)(b) | Bail, separately | No drug-specific questions or student aid consequence |
| 893.147(1) | Bail | Drug-specific questions and qualified aid language remain available |

Use the no-lawyer answer except where indicated. The student aid comparison follows the [Federal Student Aid Handbook, volume 1, chapter 1](https://fsapartners.ed.gov/knowledge-center/fsa-handbook/2026-2027/vol1/ch1-school-determined-requirements) discussion of a court-ordered denial of benefits.

**Still open.** Compare the same cases using live model responses on the reviewed revision. Some canonical charge titles and pre-existing rules text remain in English. The selector and guidance descriptions differ in seven Florida records. Compare localized fallbacks for 320.07(3)(c) and 316.191(3)(d), and the omitted English selector descriptions for the three 655.50(10)(b) branches and both 787.03 branches. Preserve the existing exclusions on unverified penalty and timing text in prompts.

### Offline topic comparison

The catalog test compares the former keyword lookup with current ID routing. It checks the rules result, topic consequences and recognition of conditional statements in three languages. A lookup hold takes precedence over inclusion in the raw list. For example, the generic Texas trafficking ID remains withheld while the individual §481.112 selections resolve independently.

The test-only exception list groups generic results by the topic the prior classifier supplied. Possession of an unrelated object, comparisons with another offense, exceptions, and references to optional circumstances are insufficient to establish that topic. Examples include animal-at-large descriptions mentioning domestic animals, alcohol possession matching drug possession, public intoxication matching impaired driving, trespass matching burglary, and weapon references in alternative robbery descriptions. New differences require a check against the specific identity and its conditions before changing that list.

This comparison does not establish legal coverage, language approval or live provider performance. For streamed results, distinguish a rejected stop reason, JSON extraction failure, provider-text processing failure and schema rejection. A rules response does not count as a successful model response. Check localized content, release terms, PDF page endings and repeated obligations on the same revision as the provider run.
