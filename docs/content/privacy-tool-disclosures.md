# Tool privacy disclosures

This change aligns the Privacy Policy with the six-hour private-record/session configuration and distinguishes browser-based tools, AI processing, exported copies and ordinary external resource links. It does not change backend retention, add storage, embed a form service or alter the privacy-contact channel.

## Implementation references

- `server/config/privacy-retention.ts`: six-hour private-record lifetime and five-minute cleanup interval. The policy uses “about six hours” rather than promising instantaneous removal at the deadline.
- `server/utils/private-session-store.ts`, `server/index.ts`, `server/storage.ts`: session lifetime and record cleanup. `tests/privacy-lifecycle.test.ts` exercises expiry, associated metadata, read-time expiry, and session touches.
- `client/src/components/immigration/poa-generator.tsx`: government forms are external links; the selector has no personal-data fields.
- `server/routes.ts` and `server/services/document-summarizer.ts`: document follow-up questions are disabled; the rendered policy and inventory no longer describe them as available.
- `client/src/pages/letter-generator.tsx`: entered fields are submitted for AI drafting.
- `client/src/pages/for-advocates/mitigation-builder.tsx`: core form/export are local; optional AI Polish sends fields for processing. Browser storage also holds usage limits, not just display preferences.
- `client/src/pages/privacy-policy.tsx` and `privacy-supplement-copy.ts`: one generic external-links disclosure, separate from integrated-service disclosures. The AI inventory’s retention column explicitly describes OpenDefender, with shared provider-retention wording below it.

## Public provider references

- [Anthropic commercial API retention](https://privacy.claude.com/en/articles/7996866-how-long-do-you-store-my-organization-s-data): normal 30-day deletion with safety/legal exceptions. This is not a zero-retention claim.
- [Court Forms Online family catalog](https://courtformsonline.org/family): state-specific guided-form options. The secondary link does not transmit form answers or imply nationwide coverage.

Reviewed against these published pages on December 3, 2026. Local validation establishes the branch’s behavior, not the production backend revision or provider-account configuration. Confirm the deployed revision separately before representing these changes as live.
