# Browser-side Case Guidance preparation

This increment adds practical options and questions. All current structured answer categories remain available to the provider. No field has been approved for retirement.

## Data flow

- Form and guided chat use the same final submission. On success, the browser selects topic keys from the submitted answers. Those keys live with the current result in component memory. They are not included in the request, server record, analytics or a new browser storage entry.
- Screen, browser print and downloaded PDF use the same topic keys and localized copy. Priority topics remain visible. Printed and downloaded copies include even the folded topics, which can reveal sensitive circumstances.
- A successful retry uses the final retry inputs. Reopening a server-saved plan can only reconstruct the new material from available structured fields, such as selected concerns. It does not recover a supervision order, citizenship or urgent circumstances from old narrative text. Reopened guidance displays a limitations notice and omits routine substitutes for missing urgent answers. The original saved guidance remains available subject to the existing charge checks.
- Legacy chat has fewer questions. Its summary and PDF use the available structured concerns. A missing answer never establishes a negative, a violation, a qualifying conviction or an emergency.
- The browser drops follow-ups for withdrawn concerns before submission and retry. The server applies the same filter when a concern list is present. The child welfare prompt raises the option of counsel before discussing allegations. The rules fallback keeps supervision, licensing and housing consequences conditional.

## Before retiring any provider input

Follow the [state verification workflow](state-guidance-verification.md). Use synthetic pairs with the same approved public charge, stage and jurisdiction. Keep NY subdivision and Texas classification uncertainty and every existing hold. An unknown charge is a separate test.

1. Compare the original and candidate guidance topic by topic. Include probation, parole, both, uncertain supervision, prior convictions without details, care gaps, agency contact, housing assistance, licensing and immigration. Check changes after Back, opt-outs, withdrawal of a concern and recovery. Check urgent support remains visible before optional topics.
2. Verify that the overview, questions, timeline, preparation, conditional consequences, referrals and urgent alerts still cover every relevant circumstance. Resolve disagreements between existing generated or rules text and the new material. Specific legal triggers, deadlines and exceptions require approved authority and language review. Keep research-only records out of the runtime.
3. Decide how to restore personalized results without adding a raw-answer archive. Verify recovered and reopened sessions as well as fresh form, guided chat, legacy chat, browser print and downloaded PDF in English, Spanish and Simplified Chinese.
4. For each proposed removal, inspect the final mocked provider messages on streaming, non-streaming, retry and fallback paths. The paired inputs must produce identical provider messages for the retired fields while the corresponding user guidance remains different. Check for disclosure via derived instructions, follow-up answers, enrichment, logs or stored drafts. This is a future release gate, not a claim about the current payload.

Focused checks live in `tests/browser-guidance-support.test.ts`, `tests/e2e/chat-intake-parity.spec.ts` and `tests/e2e/case-results-design.spec.ts`.
