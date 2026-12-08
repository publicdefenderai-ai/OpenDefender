# Approved design implementation baseline

This is a presentation specification, not legal-content approval or release authorization. The source previews remain local owner artifacts; this document records their identity and implementation requirements without copying review deliberations. Earlier concepts do not override later accepted refinements.

## Legal content corrections

L03/L04 corrections from the October 28 saved workbook are recorded in [the implementation record](../legal-review/l03-l04-implementation.md). Preserve these live-content edits when migrating the Rights, counsel, First 24 Hours, quick-reference and bail designs. Older preview copy is historical and must not restore the superseded statements. Reviewer wording differences and translation signoff remain explicit in that record.

## Reference identity

| Local preview filename | SHA-256 |
| --- | --- |
| `opendefender-desktop-paired-buttons-preview.html` | `f028466f61964b9f04ccae862092d448fce0533ad3c498c90ff15a3d16e5cd9b` |
| `opendefender-mobile-paired-buttons-preview.html` | `d1bf130578aad5da5d5fbd61fefd29463bea8a0e827e126a564ae123c9c7f25c` |
| `opendefender-mobile-navigation-preview.html` | `78eb2aaaf76eace824dc7a6c388e5e8bfa10ed0da2285cc1d0a8ea49b0461e71` |
| `opendefender-footer-tone-comparison.html` | `5881557f2b56c19e50839acfe59911300b11e248b1f67491b5839cfde2601e2d` |
| `opendefender-first24-preview.html` | `1552b85e8d666a6afd0b32afc0e398ab95681e1b636acbfa96cc9dbae0fe0395` |
| `opendefender-immigration-preview.html` | `b0abdba7dd9510be8a994f386066ed7ac778d52bb9ed30d33bbf60f92678c12b` |
| `opendefender-interaction-consistency-preview.html` | `10de74e1af078fb72fe5afa24d2026f6c444357424ceec3a20287db712dfc2fc` |
| `opendefender-theme-consistency-preview.html` | `ec50746c6322de4b01d9fede3e2cb3f7941080430c4c6bb59782ba1cf68137f3` |

## Fixed presentation decisions

Use direct, natural wording. Avoid unnecessary em dashes, formulaic slogans, excessive boxes and decorative labels. Keep an em dash only where it materially improves clarity; do not mechanically alter quotations or legally reviewed text.


- Shared identity: DM Sans, warm paper, plum accents, existing shield reduced in scale and recolored warm plum, bold OpenDefender. wordmark. Self-host the font.
- Homepage: architectural open-door graphic; desktop outer height 310px, 150px top radii, inner arch inset 18%/22%, cutout height 80%, skew -16deg, transform origin top left. Do not substitute a differently proportioned drawing.
- Mobile homepage: doorway beside the headline, 92 by 125px; at widths below 360px, 65 by 100px. Four numbered single-column pathways in this order: arrest, criminal case, immigration, life outside the case. Resource inventory follows.
- Homepage actions: equal-size brick-red urgent-help and pale-plum How to use this site buttons side by side. Urgent qualifier identifies an encounter happening now. Do not replace these with a full-width alert banner or an underlined secondary action.
- Desktop navigation: First 24 Hours, Case Guidance, Immigration, and a Resources disclosure containing How to use this site, All resources, Find legal help, and Life & family support. Disclosure works by click and keyboard, not hover-only.
- Mobile navigation: closed on entry, sun/moon control available without opening it, prominent three primary links, always-visible How to use this site and All resources when expanded, then three expandable secondary groups and language selection. Escape closes and restores focus. Preserve navigation guards and search access.
- Footer B: soft 48px transition into lighter plum, existing shield/wordmark, GitHub and X, language names, legal notice, four bold pink/plum links: Mission, Notice & Disclaimers, Privacy, Developers. Desktop policy links align bottom right; wrap on mobile.
- First 24 Hours target: shortened introduction, arrest initially open, multiple stages may remain open, numbered headings and small plus/minus controls, desktop contents and mobile contents disclosure. Preserve optional pre-arrest material, jurisdiction selection/callouts, locator, juvenile material, every existing substantive section and deep-link behavior.
- Immigration target: two-line heading (Immigration Enforcement. / Know Your Rights.), layered arch graphic hidden on mobile, three starting points (encounter, detained-person lookup, legal help), stationary topic list, rapid-response access. Preserve policy notices, hotlines, detailed guidance, translations and source links.

## Draft implementation accounting

| Surface | Status in this draft |
| --- | --- |
| Homepage opening, graphic, four paths and paired actions | Implemented against final desktop and mobile references |
| Shared header, mobile menu, theme control and footer B | Implemented; search and navigation guard retained |
| Existing urgent-help dialog | Restyled with brick accent, solid background, plain scenario rows and numbered steps; original guidance and scenario order retained. Standalone index and three guides now reuse the same guidance |
| First 24 Hours | Numbered, independently expandable stages and mobile contents/state selection implemented. Full existing introduction, substantive content and ancillary sections retained; some ancillary layouts still use the previous styling |
| Immigration | Two-line English heading, approved arch proportions, three starting routes, stationary guide list and independently expandable process phases implemented. Existing notices, full descriptions and ancillary content retained |
| Case Guidance, consent, questions, recovery and results | Implemented in PRs 64/65 and shared with conversational intake in PR 69; canonical questions and consent defaults retained |
| Document Summarizer | Merged in PR 71 with computed-style regression checks; canonical workflow retained |
| Letter Generator | Implemented and merged in PR 73; all six letter types and canonical questions retained |
| How to use this site | Merged in PR 75; five paths, both example journeys and screenshot reservations retained |
| Know Your Rights | Merged in PR 77; full existing explanations retained in independent disclosures; paced Miranda illustration added |
| Case Timeline | Merged in PR 78; all seven stages and embedded guide content retained |
| Legal Resources | Merged in PR 80; both real search services and complete appointed-counsel content retained |
| Bail and Plea guides | Merged in PR 82; full current translated guide content retained |
| Right to Counsel | Merged in PR 84; full published article and scenarios retained |
| Immigration Situational Guides collection | Prepared for review; nine existing destinations retained in grouped choices with a selected-guide overview |
| Other approved resource-page layouts | Not yet implemented; old page layouts and accent colors remain under the new shared shell |

Known deliberate production differences from the simplified homepage mockup: existing beta notice, full legal disclosure, search capability and chat launcher remain. The mockup did not establish permission to remove those safeguards or functions. The full homepage legal disclosure sits below Browse the full resource inventory, following the owner's placement correction. Existing translated legal disclaimers remain unchanged. Interface translations are not a new legal-content review.

## Required procedure for every next batch

1. Identify the latest accepted preview and subsequent refinements before editing. Record its filename and digest here or in the batch checklist.
2. Compare the production page with the preview, inventorying every tool, deep link, translation, consent state and substantive content block. A simplified mockup is not a complete source of functionality.
3. Prepare and inspect the proposed diff. Make content-preservation checks independent of visual checks. Flag any proposed content or behavior change explicitly.
4. Inspect the implementation and reference at matching desktop and phone widths, in both themes. Check English, Spanish and Chinese, keyboard operation, focus return, overflow and reduced motion.
5. Verify typecheck, build, focused behavior checks and the browser checks that actually ran. Distinguish tests added from tests executed. Keep unresolved discrepancies visible; do not label a partially restyled page complete.
6. Update the draft PR and working preview. External review and owner merge approval precede rollout; Replit integration and deployment remain separate.

Do not use design acceptance to approve legal claims, privacy promises, source freshness, model output, or database changes. Private attorney-review materials must remain outside tracked artifacts.

## Homepage disclosure refinement

Following the owner's request for a wider notice, the design task recommended adapting the approved unboxed, muted disclaimer pattern to the longer production text: full available width up to 960px, 24px top margin, 16px top padding, a one-pixel editorial rule, transparent background, and 13px type at 1.65 line height. The width and rule are a new implementation recommendation, not an exact specification from an older preview. Text is unchanged and wraps naturally across locales and screen sizes.

## Implementation batch: 2026-10-26

Owner accepted the widened homepage disclosure. First 24 Hours now supports several open stages, mobile jurisdiction selection, keyboard focus on contents navigation, initial/hash-change deep links and reduced motion. Immigration retains every existing phase and guide while replacing carousel navigation with native independent disclosures. Both pages retain existing translation keys, source links and legal copy; new translations cover interface labels only. Full production copy intentionally differs from the shorter mockups.

Validation: TypeScript check and production build passed. The focused locale, navigation and translation suite passed 218 tests. Ten browser tests passed for the homepage/shared menu and First 24 Hours (English, Spanish and Chinese, light/dark, mobile state selection, multiple open stages and deep links). Immigration mobile dark layout was visually inspected with the English heading on two lines and no horizontal overflow. Broader visual comparisons and remaining ancillary layout refinements are still pending.

No production publish or merge is authorized by these results. Urgent-help full-page flows and Case Guidance remain subsequent batches. Legal review and AI/output/backend checks remain separate release work.

## External review follow-up: 2026-10-26

Addressed the confirmed language/heading and font-utility findings: document language now follows i18next initialization and changes; immigration heading phrases can wrap in translations while English remains two lines at 320px. Tailwind font utilities now use shared font variables. Consolidated the two theme token blocks without changing their effective values, made footer hover/focus feedback visible with underlining, removed duplicate print/action declarations, and renamed the old TEAL logo constant. Converted the existing variable font to WOFF2 (240,164 to 88,668 bytes); its TTF remains as source, but CSS requests only WOFF2.

Validation: typecheck and production build passed; all 16 browser tests passed. New tests measure text bounds (not just document scroll width, which overflow hiding can mask), verify live document-language changes, and exercise independent phase disclosures at 320px in English/Spanish/Chinese and both themes. Token-value comparison confirmed the palette consolidation preserves every effective root/dark variable.

Remaining review decisions/work:
- Compare restrained serif headings with the accepted DM Sans treatment before making a global typographic change; the accepted font choice has not been silently replaced.
- Restyle the urgent-help dialog while retaining its content and behavior; this remains the most conspicuous old/new visual seam.
- Review actual italic font support along with typography; current italic synthesis remains unchanged.
- Consolidate remaining illustration/button/footer color and radius literals without inadvertently changing approved artwork or contrast.
- The doorway background cutout assumes the page background. Keep this constraint explicit if reusing the motif on another surface.
- Normalize interface-translation formatting during the next locale edit.

The external review reported ten pre-existing unit failures on both the PR and base. That full-suite result was not independently rerun for this follow-up; it is not a claim of a clean full test suite.

## Release-runner coverage correction

The three design specs were previously run manually and omitted from the release runner's explicit allowlist. Added `design-fidelity.spec.ts`, `first24-design.spec.ts`, and `design-review-regressions.spec.ts` to `scripts/release-check/run-browser-tests.mjs`. The CI workflow invokes `release:verify`, which reaches this runner through `test:e2e:release` after earlier gates pass.

All 16 tests passed using `playwright.release.config.ts` against its isolated release-check server. This was a focused release-configuration run, not a full `release:verify` or a completed GitHub CI run. Local dependency resolution initially prevented test startup; aligning the worktree dependency link with the installed Playwright used by imports resolved it without tracked dependency changes.

Separate follow-up: audit the 14 other specs still absent from the allowlist, including timeout recovery, progress overflow, jury display, five California specs and remaining responsive/navigation/print tests. Establish each test's prerequisites and whether it belongs in the release gate or another CI job; do not silently add environment-specific or snapshot checks without that assessment.

## Urgent-help dialog batch

Adapted the compact urgent-help preview’s brick accent, hairline-separated choices and plain numbered steps to the existing production dialog. This is deliberately a dialog restyle, not a claim that the standalone urgent-guide previews are fully implemented. Preserved all five scenario choices, existing guidance strings, three four-step flows and onward links. Removed staggered scenario animations and colored card/icon treatments. Corrected the pre-arrest link to the existing `step-before-arrest` section ID. Focus moves to each selected flow heading, returns to the selected choice on Back, and returns to the homepage trigger on close.

Reference identities:
- `opendefender-urgent-compact-preview.html`: SHA-256 `b6b90c7751cb062907837373141a5e4558a039b85f082c84df398f029668c4ef`
- `opendefender-urgent-arrest-preview.html`: SHA-256 `46d95e4a9c281e8674f9a906dd560bb115662e3e32295fe6088d5c9aefec630b`

Validation: typecheck and production build passed. Ten focused homepage/urgent browser tests passed after restarting the stopped preview server. The six new urgent tests also passed under the isolated release configuration; they cover all three flows, content counts, Back/close/reopen focus, pre-arrest navigation and 320px overflow across English/Spanish/Chinese and both themes. The new spec is included in the release runner. Desktop light/dark visual inspection completed. Existing untranslated bail-checklist copy and generic dialog Close label remain follow-ups; no legal copy was revised. No full CI or production deployment is claimed.

Urgent-help review correction: clear the remembered scenario when the dialog closes. Expanded the six release-config tests to close directly from the family detail flow using both Escape and the close button, then verify homepage trigger focus and first-choice focus on reopening. All six passed; typecheck and production build passed. The PR description now leads with the broken pre-arrest emergency-path link repair.

## Standalone urgent guides

Added `/urgent-help` plus `/urgent-help/arrested`, `/urgent-help/charged` and `/urgent-help/family`. Each existing dialog detail view links to its full page; the homepage dialog interaction stays intact. Extracted the original guidance into one shared component so both presentations use identical steps and onward links. Full pages use a heading hierarchy appropriate to an article and retain the shared header, theme/language controls, footer and disclosure. Removed duplicated numeric prefixes at render time where translated step headings already included a number.

The approved family/court/arrest previews inform the page width, large headings, numbered rows and first-step emphasis. Existing production legal copy takes precedence over the mockups: the arrest page keeps the existing warning instead of introducing a new standalone quotation; the court guide keeps the existing first step rather than reordering its advice. Full substantive review remains separate.

Theme-test correction: prior design tests wrote `vite-ui-theme`, but App configures `public-defender-theme`. Their previous light/dark labels did not prove dark coverage. Updated all three affected specs to use the application key and assert the root theme class. All 24 affected release-config tests then passed across English/Spanish/Chinese and both actual themes, including direct reloads, content/link parity, dialog navigation and focus, and 320px layout. Typecheck and production build passed. No full CI/deployment claim.

Reference identities:
- `opendefender-urgent-family-preview.html`: SHA-256 `4585f14748d2249e0bfc787b3e2886ccd8408d51a2dab6846bab6af1045953ef`
- `opendefender-urgent-court-preview.html`: SHA-256 `bb4c860db29de3cfbcdad5d8151cd0703b51c9fd06f5c61c17317023f789dad8`

### PR 63 review corrections

Localized the bail checklist link on both urgent-help surfaces in English, Spanish, and Chinese. Removed the twelve numeric title prefixes at their locale source and removed render-time stripping. Emphasis is attached explicitly to the lawyer/locating-family steps; link wrappers and competing list spacing utilities were removed. Focused browser checks cover translated link labels and descriptions on both surfaces.

## Case Guidance entry and intake batch

Implemented the accepted document motif, open landing-page sections and a wider seven-step questionnaire. The shared header/footer, four existing process explanations, privacy statements, entry actions and alternate guide links remain. The intake retains the seven production components, all questions and choices, catalog search and authority notices, jurisdiction/territory and school-zone branches, optional background/concern inputs, urgency requirements, CAPTCHA, clear-session and exit controls. The question/answer data model, defaults, validation and generation payload are unchanged. A focused step label now receives focus on navigation; reduced-motion users do not get the fade transition.

The two guidance choices are labeled Option 1/Option 2 with the accepted instruction and bold actions. Applied the owner's explicit attorney-reference sentence and “Tailored AI Guidance” correction across English, Spanish and Chinese. No additional legal/privacy claims were added or reapproved. The landing heading uses the approved preview wording; existing description and substantive sections take precedence over simplified mockup text.

This is the entry/intake portion only. Results, loading/recovery presentation, chatbot presentation, and remaining catalog/urgency ancillary accents are subsequent work. Existing recovery behavior is retained. The old tests' gray-circle assertions now use aria-current; their availability mocks are explicit because their generated responses were already mocked.

References:
- `opendefender-case-guidance-preview.html`: SHA-256 `03d59b4283b2507d72aacfccc850354478ab55e0e3e563819b83ab882fde66df`
- `opendefender-mobile-case-guidance-preview.html`: SHA-256 `dce5a900e32122f9df144b3c544523224afe8e85fab77719c8d165ad75d545ef`

Validation: typecheck/build and 15 unit tests for stage guards, reselection and retry passed. All 11 focused release-config browser tests passed: six locale/theme checks traverse all seven stages with both modes at 320px, and five verify timeout recovery. Desktop entry/consent and narrow mobile consent were visually inspected in the shared palette. The new locale/theme intake spec is wired into the release runner. The California legacy browser suite could not complete against this isolated catalog: its first two scenarios require ca-robbery-in-the-first-degree, which was unavailable; a third scenario also failed before the run was stopped. Do not claim that suite or full CI passed. Existing untranslated production questions are retained and remain a separate localization follow-up.

### PR 64 review follow-up

Added both edited recovery suites to the release browser allowlist. The California catalog investigation confirmed that the checked-in evidence receipt expired on 2026-10-08; the isolated server correctly returned no eligible California charges. The legacy-reselection suite now supplies a test-only, paginated catalog response derived from the canonical records used by its scenarios. It tests saved-answer recovery, canonical replacement and preservation across reloads, not live source eligibility. Production freshness/eligibility rules and the evidence receipt are unchanged; current-source validation remains separate.

Removed aria-current from the decorative, aria-hidden progress track. Regression assertions now use the visible localized Step N of 7 label, which receives focus and is exposed to assistive technology. Added dedicated Back selectors for Additional Details and Active Situations and used them in the design and legacy recovery tests.

The owner's explicit attorney-reference sentence and Tailored AI Guidance label remain. This records the requested copy correction, not independent attorney sign-off or a completed review of provider/privacy/legal statements. The possible emphasis on free counsel can be considered during substantive content review. Minor wording repetition and Spanish capitalization are deferred to consistent editorial review.

Review-fix validation: typecheck and production build passed; all 19 release-config browser tests passed (8 California legacy recovery, 6 locale/theme intake, 5 timeout recovery). Both previously orphaned recovery specs are now included in the explicit release allowlist. Full CI and live source freshness are not claimed.

## Case Guidance results and recovery batch

After PR 64 merged at `10d8f6c5771b010146366261aa913b40d4d62657`, carried the shared design through the generated dashboard, generation progress, timeout/error recovery and expired-session screens. Results use an open reading surface, responsive summary/actions, and five conditional section destinations with keyboard focus and reduced-motion scrolling. Neutral sections use hairlines; critical alerts, deadline notices, uncertainty sections and authority warnings retain their existing semantic treatments. Recovery uses a clearly separated symbol and heading, readable cancellation and full-width narrow-screen choices.

The questionnaire, generation payloads, guidance normalization, legal/privacy copy, source checks, saved-answer retry logic, report action, PDF confirmation/export and independent print plan are retained. No existing translation key or static destination was removed; new interface navigation labels are translated in English, Spanish and Chinese. Printing still includes content when its screen section is collapsed. Existing untranslated dashboard text and remaining ancillary support/verification accents are separate follow-ups. Design acceptance does not approve existing legal/privacy statements or complete the substantive review.

References:
- `opendefender-case-guidance-preview.html`: SHA-256 `03d59b4283b2507d72aacfccc850354478ab55e0e3e563819b83ab882fde66df`
- `opendefender-ai-recovery-preview.html`: SHA-256 `6a3d92975630a22770203750d73b97573ed8a0582b32f8c5ba683c086a1d71dc`

Validation: typecheck, production build and 16 guidance-parity unit tests passed. Browser coverage uses test-only generated records and existing saved-answer recovery, not live AI generation or live source eligibility. The new `case-results-design.spec.ts` is in the release runner allowlist. Full CI/release readiness is not claimed; the previous source-coverage and unrelated unit-suite failures remain separate, and PR 64's PIA audit automation reported a credential failure while creating its audit issue.

Final focused browser results: 14 results/recovery design checks passed, plus all 5 existing timeout-recovery checks. Coverage includes English/Spanish/Chinese at 320px in actual light/dark themes, section focus, checklist interaction, warning visibility, collapsed-content printing, PDF confirmation/download, session expiration, recovery icon placement, reduced-motion loading and cancellation. Desktop results and mobile light/dark results/recovery screenshots were visually inspected. These focused checks do not establish a green full release pipeline.

### PR 65 review corrections

The privilege/legal notice was incorrectly neutralized with the other results sections. Restored visual distinction with a tinted surface and primary-color left border, and increased the unchanged privilege-warning text from 12px muted text to 14px semibold foreground text. The notice is an explicitly labeled note; it does not interrupt screen readers as a new live alert. Removed the unused loading-surface class. Removed all six uppercase/letter-spaced label treatments in the dashboard, including the Start here label. Both results heading templates now use English/Spanish/Chinese translations; charge names and jurisdiction codes remain data, not invented translations. Other existing untranslated content remains a separate follow-up.

Screenshots now use Playwright's per-test outputPath instead of /private/tmp. Added checks for both heading branches, the advisory border/background and text emphasis, and the removal of uppercase labels. Typecheck and production build passed; all 22 focused release-config browser tests passed (17 results/recovery design tests and 5 existing timeout-recovery tests). The light/dark mobile notice screenshots were visually inspected. Legal copy, questionnaire, generation and recovery behavior remain unchanged. This is not a full-CI claim.

Final PR 65 polish: urgency badges now map known enum values to translated English/Spanish/Chinese labels, with a translated fallback. Browser fixtures exercise all four legal-information urgency values in all locales and both themes. Typecheck, production build and all 22 focused browser checks passed. Full release CI remains failing on the separately recorded database/source-readiness issues.

## Chat presentation batch (partial; intake parity remains required)

After PR 65 merged at `a2122867291ddbc58b018a60b4d7ad3dcc85e4dd`, updated the chat presentation to the accepted wider conversation direction. The transcript and choices use the available width, while individual messages retain readable line lengths. Normal choices use shared neutral/plum colors; the urgent choice retains a distinct warm warning treatment. The side panel becomes an expandable case summary available on mobile as well as desktop. State names wrap rather than truncate. Mobile users now have the existing Close action in the header. Header touch targets are at least 44px. User messages use the theme's primary foreground to preserve dark-mode contrast. Reduced-motion preferences suppress movement and repeating typing-dot animation; the existing one-second response pause is unchanged.

This batch does not change the conversation state machine, questions/options, generation payloads, CAPTCHA, privacy/privilege copy, guidance normalization, export confirmation or language-reset behavior. It does not claim that the current production chat meets the approved questionnaire design.

### Required chat follow-up before declaring the chat refresh complete

Inspection found a pre-existing mismatch with the accepted preview: `menu_case_roadmap` goes directly to state selection, and the chat case model has no AI/non-AI guidance mode. It also lacks several fields from the seven-step modal. The user explicitly required both choices and matching questions/options. This remains required implementation work, not an optional enhancement or completed design feature.

- Compare the modal's seven production step components, branching rules and payload fields against the chat state machine.
- Share the canonical question/choice definitions or adapters so the two interfaces cannot drift.
- Implement the explicit AI/non-AI choice in conversation form, preserving mode-specific consent and generation endpoints.
- Preserve Back, selected answers, validation, authority notices, territory/school-zone branches, optional background/concerns, urgency requirements, CAPTCHA and retry behavior.
- Add parity tests that exercise both modes end to end and compare submitted answers/payloads with the modal. Do not substitute static preview questions or describe these presentation tests as intake-parity coverage.

References:
- `opendefender-ai-chat-preview.html`: SHA-256 `a8926699d0836b9a360e54685e66497efd5231a7025d78481113020a53b457c8`
- `chat-wide-style.html`: SHA-256 `9e0f325dd43937eb00723a8571b02089520e63bc13f9e2b4df78420d13eda706`
- `chat-typing-style.html`: SHA-256 `c8cd52170311fb4ae90e6f4b5bf01a2b2e7b518d20fb64289bf7fb15bf69ffc7`

The new chat browser spec is included in the release allowlist. Its scope is presentation, existing entry/state selection, keyboard summary expansion, mobile exit, theme switching and retained typing pause. It does not call the generator or establish full intake parity. Existing full-CI/source-readiness failures remain separate. Legal review remains separate, including PR 66.

Chat presentation validation: typecheck and production build passed; all 8 release-config browser checks passed, along with all 16 existing guidance-parity unit tests (output preservation, not questionnaire parity). Desktop and mobile light/dark screenshots were visually inspected. No full-CI, live-generation or completed intake-parity claim.


## Chat questionnaire parity

PR 67's remaining intake gap is addressed by routing every chat Case Roadmap / personalized-guidance entry to `/chat?flow=case-roadmap`. The conversational presentation uses the same `QAFlow` step components, form model, validation, charge catalog and authority/reselection logic as `/case-guidance`. It also uses the same `CaseGuidanceExperience` generation, cancellation, timeout/error recovery, clear-session, result, print and export controller. No second copy of the seven questions or submission payload builder is introduced.

The transcript records completed stages with readable answer summaries. The current shared question group appears beneath the transcript, followed by a one-second typing pause on advancement. Back retains answers and removes superseded transcript entries. Cancel unmounts the pending timer; recovery recreates the transcript from saved answers. A summary is only a display of supplied answers, not a legal conclusion or generated advice. The existing English-only background question labels remain English in the corresponding summaries; this is not a full localization pass.

The first stage includes both Tailored AI Guidance and Immediate Guidance with the canonical consent/disclosure copy. Jurisdiction/territory notices, charge search and unknown-charge choice, status, optional background (including New York school-zone branching), concerns, active/emergency urgency and CAPTCHA remain the existing controls. AI uses the streaming endpoint and rules uses the rules endpoint. The older free-text incident-description route is no longer the entry path for a new chat roadmap. Unrelated chat resource navigation remains available.

Reference: `opendefender-mobile-chat-roadmap-preview.html`, SHA-256 `f64a35ebefda43cd72d60598952ea0fbe593f64b3708da6194ee4f864b23d375`. The live canonical questions take precedence over simplified preview fixtures. Legal/privacy text and backend generation logic are not revised in this batch.

The new request-parity spec is included in the release allowlist. It compares the actual submitted payloads from both presentations for both modes, known New York charges with optional details/urgent concerns and unknown charges in a territory. The shared locale/theme test now traverses both presentations. Browser fixtures replace generation and catalog responses for deterministic UI tests; they do not establish live source eligibility or AI response quality.

On completion, the conversational intake opens the existing Case Guidance results dashboard rather than the legacy chat's inline summary. This visible transition preserves the canonical result warnings and print/export controls and needs design review with this PR.

Validation: typecheck and production build passed. All 7 new payload/recovery/CAPTCHA/clear-session checks passed; the 12 shared questionnaire locale/theme checks, 8 chat presentation checks and 5 existing timeout-recovery checks also passed during this batch. All 31 targeted unit tests passed. Desktop final-step and mobile conversation screenshots were visually inspected. This is focused validation, not a clean full-CI or live-generation claim.

### PR 69 review corrections

Updated against current main. Removed the unused privilege acknowledgment state and setters; no new consent gate is inferred from dead state. Existing consent and privilege disclosures remain in the shared intake. Successful generation now records personalized-guidance completion in ChatContext; cancel, failed requests and merely opening the intake do not. The current pathway menu deliberately remains available for repeat use and already ignores completion history.

Replaced the three supervision-option em dashes with commas in both the canonical controls and transcript summaries. The English-only background labels, values and territory names remain a coordinated localization follow-up for the shared questionnaire and summaries, with Spanish/Chinese known-answer transcript checks required when addressed.

Post-review validation on the updated main baseline: typecheck and production build passed. Full Vitest run: 2,058 passed, 4 failed, 105 skipped. Failures concern Florida jury-source coverage, two Ohio source checks, and database configuration in the mitigation suite; three additional suites fail setup without a database URL. This is not a clean full-suite result.

## Document Summarizer design batch

Following PR 69, carried the approved single-column tool layout into the public summarizer. The page uses the accepted heading and description, the short AI/privilege advisory immediately below, one open workspace, and three related links above the footer (legal help, document explainers, resource directory). Removed the duplicated tool title inside the public workspace. The embedded attorney tool retains its heading and close control. Shared neutral colors now follow the plum theme, including dark-mode message contrast; deadline, error and concern treatments remain distinct. The actual file picker is keyboard accessible, and stage transitions respect reduced motion.

Preserved the complete production consent list and unchecked checkbox, detailed privacy links within consent, file types/limits, document-type choices, CAPTCHA and AI availability behavior, request payloads/endpoints, analysis, all returned sections, document questions/citations/limits, reset and text download. The handler block from consent through export remains byte-for-byte identical to the prior version. Added no sample outputs to production and no new AI/backend logic. The preview's fictional excerpt comparison is not fabricated for real results; existing generated sections remain visible. Existing English-only result headings and question controls remain a coordinated localization follow-up.

References:
- `opendefender-document-summarizer-preview.html`: SHA-256 `77110fcade6677b9381b62bbfd7f36472a39a61e74c455ca17581d208412f4a5`
- `opendefender-mobile-document-summarizer-preview.html`: SHA-256 `5fb6e2accb85237655ae7e2ad914ff777f67a81eae3bfc021eb66e9eebf88b99`

Validation: typecheck and production build passed. Seven focused browser checks passed, covering consent/reset, file selection and gating in English/Spanish/Chinese at 320px in both themes, upload fields, result warnings, document questions and download. Desktop and mobile screenshots were visually inspected in both themes against the accepted reference. Added the new spec to the release allowlist and updated the existing navigation heading assertion. Browser AI responses are fictional test fixtures, not live-generation verification. Legacy Linux pixel baselines for research-tool shells were not regenerated in this macOS environment; full-suite/release readiness is not claimed.

### PR 71 review correction

Removed five invalid `hsl()` wrappers around full-value theme tokens in the document-tool CSS. Upload focus now has a visible 2px outline; the advisory border, related-resource separator, link colors and page label resolve correctly. Browser checks now assert computed outline/border widths, styles and colors in all three locales and both themes. Production build and all seven focused browser checks passed. Legacy stylesheet wrappers and the existing unused terms-link translation remain separate follow-ups.

## Letter Generator design batch

Implemented the approved open layout with a purpose list (two columns on desktop, one on mobile), the short AI/privilege advisory under the introduction, full-width intake, a readable draft surface and three related links above the footer. Removed the rainbow card borders, decorative sparkle icons, duplicate intake heading and tracked uppercase result labels. The existing privacy footer text now sits before related resources rather than below the shared site footer. Existing legal/privacy wording and employment/disclosure warnings are retained; an English notice uses a period instead of an unnecessary em dash.

All six letter types, field keys, option counts/order, optional flags, length limits, validation, request payloads, CAPTCHA retry logic and reset behavior remain intact. The structural question definitions and selection/generation/retry/reset handlers were compared directly with the prior source and are unchanged (excluding removed decoration metadata). Added real label associations and stage-change focus. Initial page entry does not steal focus. Print now escapes generated text so angle brackets and markup remain literal instead of becoming HTML; copy retains the original text. No backend or generated-letter prompt changes.

References:
- `opendefender-letter-generator-preview.html`: SHA-256 `1bd3e3011af75a958b447dd4628e7c0cf5102f64fde39c920649a4b34d46aa89`
- `opendefender-mobile-letter-generator-preview.html`: SHA-256 `5d4e5a6d959132c3d35f240e14d3e43cbee27603ad58bc82b57fcbfaab8845e1`

The full existing privacy statements remain subject to the separate content review; this presentation batch does not certify them. Browser fixtures exercise all six requests, copy and plain-text print, warnings, reset, failed-generation recovery and fresh CAPTCHA verification, plus all six questionnaires at 320px in English/Spanish/Chinese and both themes. The dedicated spec is wired into the release allowlist. Test responses are fictional; no live AI generation or full-CI claim.

Letter batch validation: typecheck and production build passed; all 13 focused release-config browser tests passed. Desktop and mobile light/dark layouts and the plain print page were visually inspected. A final print/payload check also passed after making screenshot capture wait for the loaded page transition to finish.


## How-to design batch

Implements the accepted alternating editorial rows and paired example timelines. Keeps all five route destinations, path descriptions and four bullets per path, the full four-stage example journey and two-stage family journey, and the family guide link. Existing translated path/story text is unchanged. The new heading and screenshot-reservation caption are translated in English, Spanish and Chinese. Retains `how-to-paths`, `how-to-family` and `path-1` through `path-5` anchors; jump links are now native keyboard-operable anchors. Shared header/footer and theme controls remain in place. Adds directory access near the introduction and at the end.

Removed obsolete, hardcoded English miniature screens (including outdated domains, colors and questionnaire step counts). The five reserved images are explicitly labeled as placeholders, not representations of the current tools. No tool questions, API calls or substantive content were changed. Full path bullets remain visible even though the simplified preview omitted them. Existing content is retained without a new accuracy certification.

References:
- `opendefender-how-to-preview.html`: SHA-256 `459c4b65e516d0a75af96b36e9df9ac76b627036bf0d376a78154740c22b9f0f`
- `how-to-content.html`: SHA-256 `cd4c930b40f0eae33f253714a4d5b538c2d7cf738cd6fd27a563210256e9a1eb`
- Composition refinement: `how-to-distinct.css` (alternating screenshot areas and paired timelines).

Follow-up: after the remaining page designs are final, capture accurate desktop/mobile screenshots of First 24 Hours, Case Guidance, Life & Family Support, Immigration and Friends & Family. Replace all five placeholders with readable crops and localized accessible descriptions. Do not reuse the removed mock screens.

Convention for future batches: custom CSS class names should have a corresponding styling rule; use `data-*` for non-styling hooks. PR 73 removed its unused `letter-privacy` class and only the unused hero title/subtitle strings. Its badge and the embedded summarizer description remain in use.

Validation: production build passed and all six focused browser tests passed (English, Spanish and Chinese in light/dark themes). Each test checks 1280px and 320px layouts, every existing translated path bullet and story step, native jump links, direct hash entry, family-guide/directory navigation and real element bounds. The spec is included in the release allowlist. Desktop and narrow translated dark-mode views were visually inspected. This is focused validation, not a claim that the full release suite is clean.


## Know Your Rights design batch

Replaces four pointer-only cards/modal dialogs with native quick-reference disclosures, and the five exclusive tabs/duplicate sidebar with independently expandable detailed sections. Existing summaries, full explanations, the attorney distinction paragraph, detailed warnings, search scenarios, legal-term popovers, share action, printable-card link and all deeper-guide destinations remain. Existing anchors `quick-rights`, `quick-reference-cards`, `constitutional-rights` and `deep-dives` remain; new `rights-miranda/arrest/court/prison/search` anchors open their topic on direct entry. The disclaimer and case-guidance destination remain. This is an intentional interaction change, not merely CSS.

Preservation: compared all 57 detailed translation references and every search-scenario title, description, rights/do/do-not array directly with the prior source. These remain unchanged. Tests pin the translation keys actually rendered before the refresh, not unused legacy locale entries. Existing English-only search scenarios, deeper-guide descriptions and the attorney distinction paragraph remain English-only; the new illustration, navigation label and controls are translated in all three locales. Completing that pre-existing translation gap remains a separate content task. The new typography retains the existing main title/subtitle rather than substituting the preview's shorter content.

The four-step Miranda explainer is new published-page content drawn from the accepted preview. It is explicitly described as a simplified illustration, not an assessment of an encounter, and retains the context/exception caveat. It has no autoplay, no user questionnaire, no stored answers, no API requests and no valid/invalid verdict. Back, Next and Replay control the graphic; a full transcript is always available. Reduced-motion follows the site's existing near-zero transition policy. Labels sit above the overlapping shapes for small-screen readability.

Source links retained with the illustration: [Constitution Annotated: Custodial Interrogation Standard](https://www.law.cornell.edu/constitution-conan/amendment-5/custodial-interrogation-standard) and [Exceptions to Miranda](https://www.law.cornell.edu/constitution-conan/amendment-5/exceptions-to-miranda). The preview's explanation was checked against those public sources during implementation. Design acceptance and source checking do not constitute attorney approval of either the new explainer or retained legacy content. No other substantive wording was changed.

References:
- `opendefender-rights-preview.html`: SHA-256 `0923491cd840874573c6a5a9edac7f5634d7cd13f6ac52be7a02b4f97294be80`
- `rights-explainer.html`: SHA-256 `ac0a813c88a6d80d2387aaae79c210a3aebee44fe98a14d9827e9d87c2df2c1d`

How-to screenshot follow-up remains open after PR 75: replace all five labeled reservations with final desktop/mobile page captures after those designs finish. The placeholder tests must be updated with the images, not removed without replacement coverage.

Validation: typecheck and production build passed. Seven dedicated browser checks cover English/Spanish/Chinese in both themes at 1280px/320px, every previously rendered translated detail, all quick explanations, independent open sections, direct hash entry, printable-card navigation, transcript parity, real element bounds, non-overlapping translated graphic labels, keyboard controls, reduced motion and normal-motion/no-autoplay behavior. The existing search-scenario legal-copy regression also passed. The dedicated spec is included in the release allowlist. Desktop and mobile light/dark views were inspected; the Spanish mobile labels were adjusted after visual inspection caught overlap. No full-suite or attorney-approval claim.

Rights review follow-up: the two illustration fills and label color now use named tokens with the exact dark variants from the accepted `rights-explainer.html` reference. This gently dims the artwork while retaining readable labels; it deliberately does not substitute the darker doorway token behind dark text. Browser checks assert the effective fill and label colors in both themes.


## Case Timeline design batch

Implements the approved vertical stage rail on desktop and native stage selector on phones. The open reading panel replaces the rainbow cards and animated completion bar. It retains all seven stages in their existing order, current translated descriptions/timeframes/rights/tips, legal-term popovers, previous/next navigation, printable reference access, sentencing finance guidance and booking/first-appearance state callouts. The new heading and stage/previous/next/state labels are translated in all three languages. Existing legal wording and time estimates are unchanged; the existing case-variation and deadline qualifications remain alongside the source link.

Navigation behavior: desktop stage buttons retain keyboard focus, the mobile select retains its selection, and previous/next actions focus the updated stage heading. A short status announces the current stage. There is no stage-entry animation or implied completion meter. What to Know is an independently toggleable disclosure, open on entering each stage.

State-selector bug fix: the previous selector created its own `useJurisdiction` instance while callouts read a separate instance, so selecting a state could leave callouts stale until reload. The selector now receives the parent's value and setter; callouts update immediately, clearing the selection removes them, and the existing persisted preference still survives reload. Its internal English state names/All states option and callout language remain unchanged.

The complete embedded bail and plea guides, their 16 accordions, additional speedy-trial/public-defender explanations, legal warning and re-entry link remain. The `bail-guide` anchor still resolves; a `plea-guide` anchor now gives the companion guide direct access. The full guides deliberately remain embedded until their approved standalone-page batch, rather than replacing existing content with navigation placeholders. Guide container borders are quieter, but retained guide notices and ancillary content still use existing styling; this batch does not claim their final standalone design is implemented.

References:
- `opendefender-case-timeline-preview.html`: SHA-256 `4b62e89e5b23e0cc123047d97630b54ee4d74a11cd34775017a8f3f64893590e`
- `timeline-content.html`: SHA-256 `6ecf477a118cb42f3a4e180f4282bf567dfc6d97edcbf0c942446412b4a4c322`

Follow-up: implement the accepted standalone Bail and Plea guide designs with compatibility for existing timeline anchors. Preserve all guide sections, state-selection behavior and warnings through that extraction. The How-to screenshot dependency remains open.

Validation: typecheck and production build passed. All seven dedicated checks passed (six locale/theme stage checks, then the embedded-guide check after adding a lazy-route readiness assertion). Each stage check covers all seven stages at 1280px and 320px, exact current translated text, element bounds, keyboard selection, previous/next focus, immediate state callouts, clearing/reloading the state preference, and existing/new guide anchors. The guide check opens all 10 bail and 6 plea accordions. All three existing L03/L04 multilingual phone/plea/bail browser regressions also passed. Direct source comparison confirmed 63 guide translation references and 16 accordion items in the original order. Desktop and translated mobile dark views were visually inspected. The dedicated spec is release-allowlisted; no full-suite claim.


## Legal Resources design batch

Implements the approved inline type/ZIP finder and adjacent guidance column, replacing the two modal entry points. Uses real public-defender and legal-aid service adapters, not preview/example providers. Keeps separate ZIP/result/error/loading state for each type; choosing a type does not send a request. Five-digit sanitization/validation, Enter submission, loading-disabled controls, result counts, no-results and error feedback remain available. Editing a ZIP clears stale results; switching types restores that type's own results. The ZIP is not written to local storage or to the URL by this page.

All existing displayed office fields remain: name, county, distance when available, address, phone/email links, hours, services, organization type for aid listings, and map directions. Existing endpoints, ZIP parameter names, legal-aid 50-mile radius, immigration/civil-aid filter and ten-result caps are unchanged. Missing numeric distance is now explicitly marked by the adapters and omitted on this page instead of displaying the prior default zero/NaN. No provider eligibility or availability is invented.

Search-state correction: the adapters previously swallowed network/server failures as empty arrays. They now offer an opt-in `propagateErrors` option used here; existing callers keep the prior empty-array-on-error behavior. Valid empty responses still return an empty array in either mode. The inline finder can therefore distinguish unavailable service from a successful search with no matches. No backend endpoint or dataset changes.

All six practical-tool destinations, the full appointed-counsel explanation/list, both national organizations and their descriptions, and the existing 211 text remain. Direct source comparison confirms the entire appointed-counsel section is unchanged except for CSS classes. The mockup's shortened counsel prose was not substituted for the full content. New labels, heading, tool labels and intake confirmation text are translated in English, Spanish and Chinese. Existing English-only counsel/211 material and source-returned labels remain a separate translation follow-up. Existing substantive content is retained without a new accuracy certification.

References:
- `opendefender-legal-resources-preview.html`: SHA-256 `ed8ab4673e6f67d675e861b4aa21bbf63effd81c26334501034da9537a9d80b1`
- `legal-resources-content.html`: SHA-256 `edad6a554863f58f9fbb515acb229963b99e68855a185554e9ffa47dd442311a`

The prior modal-specific navigation test was updated for the intentional inline workflow. Running that broader spec currently fails during collection because its import of `shared/california-authority` resolves `california-conduct-supplements` to JSON without a required JSON import attribute. This occurs before browser tests run and predates this design branch; it is not reported as a passing check. Dedicated finder coverage runs independently. Full release-suite status is not claimed.

Validation: typecheck and production build passed; eight dedicated browser checks passed across English/Spanish/Chinese and light/dark themes, plus four service-compatibility unit tests. Browser coverage verifies both request contracts, local validation, Enter submission, aid-type filtering, source-backed contact/direction fields, type switching, clearing stale results, loading, valid empty results, unavailable service, retry and omission of missing distances. Desktop and narrow translated dark-mode layouts were visually inspected. The dedicated spec is wired into the release allowlist. Results are fictional fixtures in tests only; live provider coverage and production database availability were not certified.


## Standalone Bail and Plea guide design batch

Adds `/bail` and `/plea-agreements` from the accepted standalone references. Bail uses three reading groups and the theme-aware doorway illustration; Plea features the existing attorney discussion questions as an always-visible numbered list. All ten Bail sections and all six Plea sections remain (five Plea disclosures plus the visible questions). Independent disclosures replace single-open accordions, with the first explanation initially open and small plus/minus indicators. New page headings and interface labels are translated in English, Spanish and Chinese. Uppercase tracked eyebrows from the old preview are omitted in line with the later design direction.

The body copy, lists, option descriptions, introduction/source context and both existing notices come from current locale entries. No historical preview body text replaces current published text. The five bail types and existing phone/plea/court-copy corrections remain. The current old guide titles remain in timeline/cross-guide navigation; the standalone hero headings use the accepted new wording. The general-information notice stays visually distinct; the legal disclaimer retains its amber treatment. No substantive accuracy certification is implied by this presentation change.

Timeline links now lead to the standalone routes. Existing `/case-timeline#bail-guide` and `#plea-guide` links forward to the corresponding page with history replacement, both on initial load and subsequent hash changes. The timeline retains its stages, state selector/callouts, speedy-trial/public-defender explanations, warning and re-entry/finance links. Bail also has a state selector connected to the existing persisted preference and live callout. The shared state's English labels/callout prose remain an existing translation follow-up.

Related links include the timeline, counterpart guide, legal help, sources and finance/immigration support. No provider lookup, questionnaire, consent, AI output or backend behavior changes. Removed the now-unused embedded-guide CSS. The How-to screenshot dependency remains open.

References:
- `opendefender-bail-preview.html`: SHA-256 `cab9a1350569e361920d36cff928f64f6b0fbf5b06c215a2f7f963293d139d07`
- `opendefender-plea-agreements-preview.html`: SHA-256 `8a2a7650435a4bd77ea01f63cb892203dfdb4bf077e7e0bf5f3356bcc99ccdc3`
- `bail-content.html`: SHA-256 `66afba574a8d678a23dc60c9a378f9014435f112def6c1f6961b9f2a6e584de7`
- `plea-agreements-content.html`: SHA-256 `368ae2fa605feeaa40ca95b51ad3d9bce07daff462774bd45e9383868a15d561`

Validation: typecheck and production build passed. Seventeen focused browser checks passed: seven guide checks, seven timeline checks and three existing multilingual printed-copy/bail checks. The guide checks verify every current body string, notices, five bail options, keyboard toggling, simultaneous open sections, initial and in-app legacy links, state changes/reload/clearing, related links and real element bounds at 1280px/320px in all languages and both themes. The guide spec is release-allowlisted, and the timeline spec now tests the intentional extraction rather than expecting embedded content. All seven guide checks passed again after the final headline/source-label refinements. Desktop and phone screenshots in both themes were compared with the accepted reference layouts. No full-suite or production-deployment claim.

Timeline translation follow-up: localized both sentencing-finance and re-entry callouts in English, Spanish and Chinese, including their explanatory paragraphs and links. Existing English meaning is retained, with the re-entry sentence punctuation simplified. The six locale/theme timeline checks assert the translated strings.


## Right to Counsel design batch

Implements the accepted scale illustration, two-part headline, plum/warm-neutral comparison and quiet reading index. The latest scale revision is used at 230px desktop and 140px mobile; the older browser wrapper still contains the rejected chairs and is not the controlling graphic reference. The complete current constitutional comparison remains visible above the reading layout. All six other sections, all six unclear-situation scenarios, the seven-row reference table, case citations, warnings, disclaimer and existing related destinations remain. The shorter prototype summaries do not replace published content.

The current article is English-only. New hero and navigation framing are translated in English, Spanish and Chinese, while preserved article text, section labels, breadcrumbs and existing state labels/callouts remain a translation follow-up. The existing English article and navigation lists carry `lang="en"` for assistive technology. Original substantive wording is unchanged; this is not a new legal-content approval. No new em dashes are added in interface copy.

Interaction improvements: section/scenario controls now have associated expanded-state and content IDs, use real headings, and retain independent open state without height animations. Initial and subsequent section hashes open the correct section. Jump controls open, scroll to and focus its heading/control. State selection now passes the parent's jurisdiction and setter to the selector so its callout updates immediately and the existing preference still survives reload. This fixes the prior separate-hook synchronization gap. The same state control is available on desktop and mobile.

The semantic status colors in restriction labels, reference cells and warnings remain. Ordinary containers use rules and shared theme colors. Sources and legal-help entry points supplement the preserved related links. No backend, questionnaire or AI behavior changes. The broader article translation and legal-content review remain separate follow-ups.

References:
- `opendefender-right-to-counsel-preview.html`: SHA-256 `a698aadceb5867480c34d85db67c01e0fbbee944e71f2f44cc361aadfbbed7c2`
- `counsel-content.html`: SHA-256 `ad53e62ba0c13546a1f705b19eeaf0968eefccfdc7f013fc9f9267cfcdce4b2a`

Validation: typecheck and production build passed. Six dedicated browser cases cover the new interface in all three locales and both themes at 1280px/320px, all disclosure controls and scenarios, 79 independent published-source text fragments, all seven reference rows, related links, live/cleared/persisted jurisdiction, initial and changed hashes, focus and actual bounds. The existing juvenile scenario regression also passed. The spec is release-allowlisted. Visual review compares the final scale reference and implementation in both themes and sizes. No full-suite or production-deployment claim.


## Immigration Situational Guides collection

Replaces the small card grid at the existing `/immigration-guidance#detailed-guides` anchor with the accepted bookmarked-sheet graphic, larger choices and three situation groups. The immigration homepage heading, urgent resources, policy notices, four process stages and remaining hub sections are unchanged. All nine existing guide titles, descriptions and destinations remain, including After Deportation, which was added after the eight-guide preview. This batch changes the collection only; full detail articles and their tools remain at their existing routes.

Selecting a choice now shows a short contents overview below the collection. The choice uses `aria-pressed` and `aria-controls`; deliberate selection moves focus to the overview heading so mobile and keyboard users can find the result. A return control restores focus to the selected choice. The full-guide action remains a native link. These are contents labels, not substitute legal guidance, simulated tools, or generated recommendations. The overview is not intended to reproduce the complete legal article. Existing descriptions are preserved instead of replacing them with shorter mockup copy. The introductory heading and grouping labels are new translated interface copy; uppercase tracked eyebrows are omitted in keeping with later global direction. All new framing/contents labels support English, Spanish and Chinese.

The decorative graphic preserves the accepted three-sheet geometry and bookmark. Theme tokens tone it down in dark mode. At narrow widths the graphic scales down and groups stack in DOM order. There is no new animation, storage, API call or eligibility logic. Existing guide articles, including separately reviewed immigration corrections, are untouched. The next individual-page designs remain separate batches.

Independent fixture: `tests/fixtures/immigration-guide-choices.ts` captures every existing title/description and destination from main `083f0ead` before the refresh. The release-allowlisted browser spec checks those literals, all nine selections, keyboard activation, result focus/return, destination links, mobile bounds and retained hub sections across three languages and two themes.

Reference files:
- `opendefender-immigration-situations-preview.html`: SHA-256 `930c8fc511ca2f2cb4fac1a5f008679a628c1a43f39c08bb17456e865d9bb35c`
- `immigration-situations-content.html`: SHA-256 `7789eba8ced51a3dcbc2ade5a291ae4111c1b508c0f4c8105747fab21dc931ec`
- `counsel-immigration-graphics.css`: SHA-256 `335f3cfc324d5f9dc436f928616a3db4aef658f7f29b047c8fff74fee35748b7`

Validation: typecheck and production build passed. All six dedicated locale/theme browser cases passed. After integrating main and PR 86, all 13 combined collection and immigration-content browser checks passed. Desktop and phone views were compared with the local accepted reference. The broader site translation gaps and existing full-suite failures are not resolved or reclassified by this design batch. No deployment or legal approval is claimed.

## Data Sources design batch

Applies the accepted inventory-first layout without an illustration. The current 19 topics appear before the longer state notes. Each record keeps coverage, freshness, source link, confidence and limitation visible, with named sources, citations and evidence under native disclosure controls. The AI provider disclosure remains visible when its evidence notes are closed. Six confidence descriptions and all eight state explanations remain. Native state disclosures retain every prior anchor, official link, current-provenance explanation and developer endpoint; initial and changed hashes open the relevant disclosure. The shared header/footer and sun/moon control remain.

Removes the old rainbow card surfaces, small external-link arrows and uppercase tracked labels in favor of warm plum surfaces, rules and reading space. The reporting email is replaced with the owner-approved X DM invitation, translated in English, Spanish and Chinese. This changes presentation, not legal guidance, source verification, data counts or review dates. Current shared inventory facts are used, including recent California changes; the older visual preview's counts are not copied. Existing source prose and named-source translation gaps remain unchanged. In particular, legacy numeric evidence prose is preserved, not re-certified against current dynamic totals; reconciling that source-content discrepancy is a separate follow-up.

`tests/fixtures/data-sources-published.ts` independently captures the rendered headings, paragraphs, list items, coverage fields and unique source/link destinations in all three locales at `51914041` before the refresh. The only intentionally removed destination is the retired email. The release-allowlisted spec checks every captured fragment and link after keyboard expansion, all 19 records/eight states/six labels, inventory ordering, visible provider disclosure, initial and changed deep links, and actual element bounds at 1280px/320px in both themes and all three locales. The fixture is a preservation baseline, not an assertion that every captured source statement has been newly verified.

References:
- `opendefender-data-sources-preview.html`: SHA-256 `384155b2edce0cdb86f149d4a56262eee83bbe03182ff439f93c19075b5119a3`
- `data-sources-content.html`: SHA-256 `d798befaed087bc866337706c04686e9b61092e5b5da5f2f2f898d9827299205`
- `data-sources-style.html`: SHA-256 `ff92f05bd7585db262b0a4028975ab045be4bea7ad52345b9494080359b2d7fd`

Validation: typecheck, production build, all six existing inventory tests and all six new browser cases passed. Desktop, phone and dark-mode renders were visually inspected. No full-suite, deployment or new legal-review completion claim. Next design batch: Developer page.

Data Sources review follow-up: coverage assertions retain independently captured wording templates but interpolate all 13 dynamic coverage groups from current DATA_SOURCE_FACTS with locale-aware number formatting. Static source prose remains a literal preservation fixture. Future publication batches no longer require rewriting historical coverage counts in the fixture.

## Developer reference design batch

Implements the approved full-detail Developer reference at `/tech-docs`: “Build on OpenDefender,” section navigation, four integration entry points beside a same-origin API request example, a maintained-coverage link, expandable route groups and feature descriptions, and readable maintenance/portability documentation. No illustration is added. The full-detail revision governs; the earlier abbreviated preview does not justify deleting documentation.

Preserves all eight route groups, all 13 detailed feature descriptions, the 11-row portability table, feature-copy steps, maintenance scripts/reports, seven content standards, requirements and original API/reference destinations. Route names now link to their existing destinations. The `#ai-validation` anchor opens its native disclosure on initial or changed hashes. Disclosures work independently by keyboard. Tables retain explicit table/row/cell roles and column labels when stacked on phones. Ordinary card/icon decoration becomes rules and quiet reading sections; credential requirement badges remain.

Intentional changes: the seven stale coverage tiles are replaced with a Data Sources link rather than copied or given new static numbers; the copy/reuse backend example uses `opendefender.net` instead of `opendefender.io`; the introductory em dash becomes a sentence break. The independent fixture retains the original wording and the spec names the latter two substitutions explicitly. New framing/navigation is translated in all three languages. The existing detailed reference remains English, is marked `lang="en"`, and has a translated availability notice in Spanish/Chinese sessions. Existing English headings, detailed prose and requirements remain a translation follow-up.

The captured public article fixture is taken before this design change at `443882ce`. Tests verify its paragraphs, lists, code paths, table content and existing destinations after keyboard expansion; structure checks additionally cover all route groups, feature sections, portability rows and standards. No runtime questionnaire, consent, AI request handler, API implementation or data publication behavior changes.

Public technical-documentation follow-ups before treating the reference as re-certified: reconcile older route descriptions (including the extracted bail/plea guides), hub counts, dated model/privacy/provider assertions and broad verification descriptions with current implementations. These existing statements are preserved for review rather than silently rewritten by a styling change. The layout review does not certify their present accuracy. The request example uses the existing documented glossary endpoint; it is illustrative and makes no live availability claim.

References:
- `opendefender-developers-preview.html`: SHA-256 `ce089e5ada7522c283a546c2092ce35157a866817b2d76ac442a266a0d4cbeca`
- `developers-content.html`: SHA-256 `b0e93aa03e4c0ec2ecd057c30c8b0d8014b090d6c8dbe16a5408f64ff0cc1290`
- `developers-detail-style.html`: SHA-256 `bf4813586dc59a626c5013dcdd020385182e803d63b118c04bd0dd44124da96a`

Validation: typecheck and production build passed, plus six release-allowlisted browser cases covering 1280px/320px, both themes, all locales, published content, keyboard interaction and anchors. Desktop/mobile renders were inspected. No full-suite, deployment or substantive-documentation approval claim.

## Friends & Family design batch

Implements the approved helping-hands revision at `/friends-family`, with a direct two-part heading, immediate-step and Family Toolkit links, a reading index and five numbered actions. The first disclosure starts open; each can open independently. Existing step descriptions remain visible while detailed lists/resources expand underneath. New step anchors reveal their associated disclosure. The illustration is the exact approved v2 transparent PNG, not a newly generated substitute or the family-care graphic. It is decorative and hidden on narrow screens, matching the accepted preview.

All published guidance remains: five actions, supervision, case tracking, collateral impacts, legal warnings, disclaimer, long-term support, self-care, toolkit prompts and three orientation destinations. Orientation moves below the main guidance. The privacy-banner text is preserved above the shared footer. Ordinary colored cards become quiet reading sections; critical red/amber alerts and the blue legal notice retain distinct treatments. Removed nested button-in-link markup from the toolkit actions. No questionnaire/toolkit behavior, legal wording, translations, backend or contact destinations change.

New heading/navigation/disclosure copy is translated in English, Spanish and Chinese. The previous hero title remains as context and its subtitle is retained. Content preservation uses independently captured rendered prose plus every static translation used by the old component at `33413fcd`, including Alert/strong/span notices that a paragraph-only capture would miss. Existing legal-content review work remains separate; preserving a statement does not mark it newly verified or attorney-approved.

References:
- `opendefender-friends-family-preview.html`: SHA-256 `3a74e33559cdebb05ce84afe8dbad02b26b2cab9b79e246352af0c7faeddd7d2`
- `friends-family-content.html`: SHA-256 `a56d746bcbba256166f5ae4f51bfb3e54c97945ad927685334cdda4e970ade9a`
- `friends-family-helping-hands-v2.png`: SHA-256 `eb2d598488657842a19ea8fbc7cdda7709c63892e26fce9568eb6e71265320a2`

Validation: typecheck and production build passed. Six release-allowlisted browser cases cover all three languages, both themes, independent keyboard disclosures and focus, retained source text/links/notices, artwork loading, section/step anchors and actual element bounds at 1280px/320px. Desktop and phone layouts were inspected. No full-suite, production deployment or legal-review completion claim. Next batch: Family Toolkit.


## Family Toolkit design batch

Implements the approved four-tool workspace at `/friends-family/toolkit`: contact kit, court lookup, correspondence checklist and address guide. Desktop navigation becomes a quiet side index; phone navigation uses a two-column selector. Selecting a tool focuses its heading, and existing hashes open the corresponding panel. All panels stay mounted so switching tools preserves temporary entries. No illustration is added. Shared navigation, footer and theme controls remain.

Preserves all 18 contact fields and input types, 52 court choices and their destinations, the case-status guide, ten checklist items, five address categories and 13 address entries. The simplified preview does not justify removing the existing status guide or timing text. Timing labels remain ordinary text. The approved removal of the irrelevant FDIC failed-bank-list link is applied; the bank entry still directs users to their own institution. New framing/navigation is translated in English, Spanish and Chinese; the existing detailed English content is marked accordingly with a translated availability notice.

Entries and checklist selections remain in component memory only, with the existing unsaved-data warning. No persistence or submission is introduced. Native checkbox inputs restore straightforward keyboard interaction. Print buttons now select the correct sheet: previously all three invoked the same contact-kit print surface. Contact values remain escaped React text; the checklist prints checked state and the address guide prints every entry regardless of accordion state. The print header uses opendefender.net. Print surfaces use black text on white with item-level break protection.

The independently captured pre-refresh fixture preserves rendered prose, labels/types, existing links and all court choices. The release-allowlisted browser spec covers every captured fragment and destination (with the named FDIC retirement), keyboard selection/focus, all fields and checkbox counts, panel switching, fresh-session reset, hashes, absence of entered values in browser storage, correct print targets and literal rendering of HTML-like input. It checks actual bounds at 1280px and 320px across three locales and both themes.

References:
- `opendefender-family-toolkit-preview.html`: SHA-256 `4b4eb53c73d7fd801069d199875d8e77006b3e6ea0f0d4aaa242658e4b5be65c`
- `family-toolkit-content.html`: SHA-256 `4731cd5cb674b1ce9a536c0014c5442a309dedfa59fb2269bb62843d80c2c272`
- `family-toolkit-design-notes.md`: SHA-256 `40dc3e635a5be596e93d6e520d38a82685b7db34e97383b4585b3a9b26494a42`

Validation: typecheck and production build passed; all six dedicated browser cases passed. Desktop/mobile screens were inspected. All six pages of the three generated PDFs were rendered and visually checked for readability, clipping and page breaks. This is a presentation and print-behavior batch, not a new certification of retained reference content. Existing source-content review remains separate. No full-suite, deployment or legal-review completion claim. Next design batch: Collateral Consequences Screener.


## Collateral Consequences Screener design batch

Implements the approved three-phase workspace at `/collateral-consequences`, with the direct “What else could this affect?” heading, restrained plum controls, quiet progress line and a wider reading area. Charge and yes/no selections remain on screen until Continue is pressed. Back and Review answers preserve selections; deliberate phase/question transitions focus the new heading. Removes question-slide animation and the celebratory green no-result graphic. The empty state now says that these answers selected no topics and retains the limitation that the screener does not cover every possible consequence. This wording is translated and is also used by the existing plain-text export.

Preserves the seven questions and seven charge choices, skip behavior, all existing consequence rule branches and priority ordering, state selector, deadline notes, sources, state-rule summaries and caveats. The simplified preview's generic result topics are not substituted for the live engine. State-rule labels wrap on phones instead of truncating. Existing warning colors on result titles, source callouts and legal/privacy notices remain distinct; ordinary card surfaces become reading sections. New interface copy is available in English, Spanish and Chinese. No answer persistence or new requests are introduced. The existing copy and escaped-text print handlers are unchanged.

Published question, consequence and deadline copy is captured independently from main `f505a2c1` in `tests/fixtures/collateral-published.ts`. Tests use those literals for all questions and every displayed result field, including state deadline headlines/details. The fixture is a preservation baseline, not legal approval. Existing substantive content review remains outstanding and is not closed by this batch. The original screening logic and reference data have not been re-certified.

The release-allowlisted browser spec covers three locales and two themes, keyboard selection/focus, explicit Continue, answer review/back/skip/reset, desktop and 320px bounds, all seven charge labels, eight simultaneous result sections, state deadline choices, retained disclaimers, copying and the print window. Additional cases exercise unknown-state drug checks, an existing negative state branch, an existing positive state branch and registration results. Tests assert current product behavior, not the legal correctness of those inherited rules.

Adds automatic parity/nonempty-string coverage for all standalone `*-design.ts` locale modules, including the four preceding modules omitted by the central locale parity test. This does not turn the existing JSX heuristic into a comprehensive translation audit; inherited untranslated reference content remains separate debt.

Reference: `opendefender-collateral-screener-preview.html`, SHA-256 `94cf7a45bd494d64d3f3aebf7fdb9066e17245f4c17934b0ffc6a96ced266e70`.

Validation: typecheck, production build, 155 targeted unit checks and ten browser checks passed. Desktop/light and phone/dark renders were visually inspected. No new full-suite, production deployment or legal-review completion claim. Next design batch: Resource Inventory/Directory, then revisit the remaining-page inventory.


## Resource Inventory / Directory design batch

Implements the approved volume revision at `/directory`: prominent library total, a full-width eight-choice category overview, two-column resource lists and full descriptions. Categories remain visible in two columns on phones; resource rows stack. Removes the earlier sidebar/card-grid approach, tiny decorative icons, truncated descriptions and staggered entry animation. Shared navigation/footer remain.

Preserves all 51 published listings, seven category titles/descriptions and their destinations. Adds the now-implemented Bail and Plea guides, using their existing translated descriptions and new translated link labels. Current totals are 53 listings and 52 distinct destinations; the existing reputation cross-listing remains. The displayed total, category counts and filtered count are derived from the live array rather than copied from the preview. Counts explicitly describe listings. New framing, search, category and empty-state copy support all three locales.

Local search matches titles, descriptions and category names, ignoring case and surrounding whitespace. It combines with category selection. Category buttons expose pressed state, retain keyboard focus and identify the results region. A live result count announces changes. Clear and the empty-state reset restore all categories and return focus to search. Queries are not put in URLs or browser storage. No new server requests, content-generation logic or legal guidance are introduced.

The independent fixture captures the pre-change category/resource definitions resolved through each published locale on main `fa82186a`. The release-allowlisted browser spec checks every original title, description and destination, both additions, counts, every category via keyboard, description search, combined filters, empty/reset states, reload behavior, query storage absence and actual bounds at desktop/320px across three locales and both themes. Removes three obsolete directory CSS rules rather than leaving them after the markup replacement.

References:
- `opendefender-directory-preview.html`: SHA-256 `c1858a5bd0a5ad2616ba98d99c53fb4dc4cebd270a0857168c3544d2e1c10bf4`
- `directory-content.html`: SHA-256 `d050eac8e794f0311c36f54365f37d34e0d100b692496e2f09029d1d79ad16a1`
- `directory-volume-style.html`: SHA-256 `01ffe51547249dbe80622fbd54e29ddea31c63d5444fb15d36e91b2c41a64f63`

Validation: typecheck, production build, 11 translation/coverage checks and six dedicated browser cases passed. Desktop/light and phone/dark views were visually inspected. Existing resource descriptions are preserved, not newly verified. No full-suite, deployment or substantive-review completion claim. This completes the requested Friends & Family / Toolkit / Screener / Directory implementation sequence; revisit the implementation inventory before choosing the next batch.

## Life & Family Support hub

Refreshes `/support` with the approved tree illustration and grouped resource rows: daily life, health/caregiving, and legal/court support. Preserves every published category label, full description, 13 destinations, 211 callout and eligibility note, impact-screener warning, and community-partner paragraph/link. Adds Friends & Family and Directory links. Existing English-only partner content is marked `lang="en"`; its inherited claims are preserved, not newly verified. New framing supports English, Spanish and Chinese. No form or advice workflow changes.

Retains the four original section anchors and active-section navigation. Their order now follows the page, including the screener between health and court groups. Additional native anchors jump directly to each topic group. Category rows have no truncated text, colored cards or entry animation. The warning remains visually distinct. Mobile stacks the groups and omits the decorative tree, matching the approved preview.

The approved oak image was prepared as a transparent cutout with imagegen and committed locally. The house remains reserved for Housing, and the family illustration for Family & Dependent Care. The image is decorative, has explicit dimensions and is checked for successful loading. Source asset: `life-family-oak-alternate.png`, SHA-256 `1b78a67ed58e7c210e4d477cbda802d4bdd91b0fc5980daa8fdb5be027e29348`. Layout reference: `life-family-content.html`, SHA-256 `4ed784b0454bd494026df7626fa8f23b455d7ccaea425a74d87051eb47d859c7`. Simplified preview descriptions do not replace published substantive content.

An independent trilingual fixture captures the pre-change source text and destinations. Browser coverage checks content, all 13 rows, the illustration, keyboard group navigation, section activity and actual desktop/320px bounds in both themes. The new spec joins the release allowlist; the existing section-navigation spec retains its checks with the new section order.

Validation: typecheck, production build and 16 locale/coverage checks passed. Five existing navigation cases passed; six new browser cases passed in three consecutive repetitions (18 runs). The initial mid-page resize check exposed intermittent anchor misalignment. Group links now align their target on the next animation frame while retaining native URL behavior; the repeated runs include that resize path. Desktop/light and phone/dark renders visually inspected. No full-suite, deployment or legal-approval claim. Next: support subpages in the approved sequence, beginning with Employment.

Hub image follow-up: replaces the 556,558-byte PNG with a transparent 640px WebP. A picture media source selects it only above 700px; phones use an inline transparent fallback with no tree request. Width/height match the asset. A browser network assertion verifies a fresh phone load does not fetch the tree and resizing to desktop loads the 640px asset.

## Employment support

Refreshes `/support/employment` using the approved briefcase/document illustration, a direct “Manage work during your case” heading, open two-column action/resource sections and native expandable FAQs. The existing email/phone tabs, three complete email templates, two expandable phone scripts and copy controls remain. The preview’s simplified template selector and shorter substantive copy do not replace the published workflow or guidance. Seven external resources, both phone links, related links, priorities/timeframes, call tips, rights list, collateral-consequence warning and disclaimer remain.

The page uses its own frame, leaving other support pages unchanged. Existing section anchors and active navigation stay intact. Removes staggered section reveals. The collateral warning and rights-notice treatment remain distinct; ordinary resource boxes become reading sections. Existing English-only partner, letter-generator promotion and collateral text are explicitly marked in English. New hero wording supports English, Spanish and Chinese. Published legal claims are preserved, not re-certified by this design batch.

The SVG is the approved local source, with explicit dimensions and decorative semantics; it remains visible on phones and is under 1 KB. `employment-illustration.svg` SHA-256: `f8615abb13ca3592808cddbaa19743b1319fb87fd9a9333b18704a141f8f6fc1`. Layout reference `employment-content.html` SHA-256: `1d1208df804cf39ce8349916d7951ef921ff1cc51a0c7f40bb5cbda0f5b7b72a`.

Print HTML now escapes labels, subjects, bodies and the note before insertion, while clipboard output remains plain text. Print output stays black on white, preserves paragraph breaks and wraps long content. No input fields, storage or new requests are introduced.

The independent fixture captures translated employment content, literal English text and links from main `5a6c0c48` before implementation. The release-allowlisted spec checks all action/resource/FAQ/tip content, each full email and phone script, copy output, three print windows, image loading, keyboard expansion, tab switching, and actual desktop/320px bounds in all three locales and both themes. Existing support navigation checks remain unchanged and pass.

Validation: typecheck, production build and 16 locale/coverage checks passed. Six Employment browser cases and five existing navigation cases passed; the six Employment cases passed again after the final style and fixture refinement. Desktop/light, phone/dark and the clean email print layout were visually inspected. No full-suite or deployment claim. Next support page: Finances.

## Finances support

Refreshes `/support/finances` with the approved wallet and blank coins, direct two-line heading, open action/resource rows and compact expandable section controls. Retains all five section anchors, initial expansion defaults, six actions, five benefits, six fee types, state selection, waiver/payment guidance, national organizations, six resources, four FAQs, tips, collateral warning and disclaimer. Anchor navigation opens a closed destination, including repeated clicks on the same hash. Existing state selection survives section collapse.

The shortened preview does not replace published substantive copy. State fee data and benefit descriptions are unchanged; this is not a legal review or recertification. Existing English-only state information and collateral content are marked `lang="en"`. New framing and interface labels support English, Spanish and Chinese. Informational and warning treatments remain distinct.

The decorative SVG has explicit dimensions and no dollar symbol. Approved `finances-content.html` SHA-256: `3a4a622a8ad7a3eb7339bcf1ab72e14b707af55b209b528810f143732da3d0ea`; illustration SHA-256: `d8e159432ffa161096d32f456cf7caaa40ff50e0e722912f7968396be265f702`.

Independent fixtures capture published translations, literal text, destinations and state profiles from main `d83a2a02` before editing. The release-allowlisted browser spec checks the content in all three locales and both themes, keyboard expansion, image loading, actual 320px/desktop bounds, repeated anchor navigation and every published state profile and assistance destination. Static state data is intentionally captured to detect substantive changes; no live publication counts are frozen.

Validation: typecheck, production build and 16 translation/coverage checks passed. Seven Finances browser cases and five existing support navigation cases passed. Desktop/light and phone/dark previews inspected. No full-suite, deployment or legal-approval claim. Next support page: Housing.

## Housing support

Refreshes `/support/housing` with the approved house illustration, “Help with housing. A place to start.” heading and three direct paths for renters, homeowners and urgent housing needs. Emergency guidance precedes the rental action list. Preserves six actions, homeowner and instability guidance, six external resources, two phone destinations, three full written templates, two expandable phone scripts, call tips, rights guidance, collateral warning, FAQs, tips, related links and disclaimer. Preview simplifications do not replace published substantive content. New framing is trilingual; existing English-only sections are explicitly marked. No legal-approval claim.

The page uses a dedicated frame; the shared support template and other pages are unchanged. Existing section navigation anchors remain. Removes staggered reveals; FAQs use native details. Written/call tabs, copy controls and print behavior remain. Print text is now HTML-escaped and wraps long content on clean white paper.

Approved layout: `housing-content.html`, SHA-256 `60f91fc61407a5aa559e8e9e30ca5b8dc7bf18dee9105adf2339b1d425d874ea`. Approved image source: `life-family-house-selected.png`. Built-in imagegen prepared a transparent version using this prompt: “Remove only the dark rectangular background and surrounding empty space to create a genuine transparent cutout. Preserve the house exactly: same soft plum roof, warm tan walls, open plum door, window, proportions, flat illustrated texture. Keep the dark doorway interior as part of the house. Center the complete house with modest transparent padding. No additions, no text, no shadows or decorative background.” Final asset `client/public/images/design/housing.webp`, 640×565, 10,890 bytes; SHA-256 `7093bc82131e7764ad5ede02cc8d45331e744b132aa0c4228714a409d2ee8edf`. A picture media source prevents phone downloads; the inline transparent fallback avoids broken-image requests.

The independent pre-change fixture captures published translated content, literal English prose and destinations from main `282ec2eb`. Browser coverage checks every captured fragment across three locales and both themes, full copy/print output, keyboard expansion, all three pathways, actual desktop/320px bounds, English language markers and image loading. A fresh-phone network check verifies the art is not requested. The spec is included in the release browser allowlist.

Validation: typecheck, production build, 16 translation/coverage checks and 12 browser cases passed (seven Housing, five existing support-navigation cases). Desktop/light, phone/dark and clean print output visually inspected. No full-suite or deployment claim. Next: Transportation support.

## Guidance choice visibility follow-up

The AI/immediate guidance choices now have complete plum-toned borders, subtle background fills, inset spacing and stronger Option 1/Option 2 labels. Hover and keyboard focus highlight the entire button; focus retains a separate outline. A pressed state gives tap feedback, and phone layouts maintain a 16px gap. Reduced-motion preference disables the short color transition. Both options receive the same treatment. This scoped CSS update also applies wherever the shared questionnaire appears; copy, consent and selection handlers are unchanged.

Validation: production build and all six existing form-intake browser cases passed (three languages, both themes, both choices, seven steps and 320px bounds). Desktop hover and actual Tab-key focus were visually inspected in light/dark modes. No new test suite or full-suite claim.

## Transportation support

Refreshes `/support/transportation` using the approved “Get to court. Plan your ride.” heading and house-to-courthouse route illustration. Retains six actions with their priorities/timeframes, all four non-driver guidance blocks, six resources and phone destination, two complete written templates, the expandable DMV call script, call tips, warning, four FAQs, three tips, related links and disclaimer. Existing substantive wording is preserved; simplified preview text does not replace it. New framing supports English, Spanish and Chinese, and the existing English-only non-driver section is marked `lang="en"`.

A dedicated frame leaves the shared support template and other pages unchanged. Non-driver guidance leads the page; action/resource sections use open rows, FAQs use native details, and existing section anchors remain. Removes staggered reveals. Written/call selection and copy behavior remain, including the family message's intentionally empty subject. Print output now escapes text before HTML insertion and wraps long lines on white paper. The driving warning retains its red treatment and has explicit alert semantics.

Approved layout `transportation-content.html` SHA-256: `b53fadbf27136c9b511262bca15e068c8547e4d441126760f68a7eb0bfd8193d`. Approved `transportation-illustration.svg` copied unchanged to `client/public/images/design/transportation.svg`, SHA-256 `793fe3b48b022120448c925aced2f7c7b3171f8a17a01f04c6144d40dcf2bcaf`. The SVG is under 1 KB, decorative and explicitly sized at 240×220; the home is close to the start and courthouse to the right of the endpoint as approved.

Independent fixture captures translated and literal published content and destinations from main `4c44290c` before implementation. The release-allowlisted browser spec verifies the captured text, both copy/print outputs, the phone script, warning, FAQ keyboard expansion, existing resource anchor, actual desktop/320px bounds and image loading across all three languages and both themes.

Validation: typecheck, production build, 16 translation/coverage checks, six Transportation browser cases and five existing support navigation cases passed. An initial test incorrectly expected blank subject separators in the family message; its expectation now matches the original subject-free copy behavior. Desktop/light, phone/dark and clean print output inspected. No full-suite, deployment or legal-approval claim. Next support page: Childcare.

## Childcare support

Refreshes `/support/childcare` using the approved “Keep your child's care on track” heading and gender-neutral adult/child hand-holding illustration, with circular heads and no hair. Uses open action/resource rows, native expandable FAQs and quiet paper-style reference/message sections. All six actions, six external resources, three phone destinations, the complete caregiver reference card, three written templates (school, daycare, doctor), personalization note, four FAQs, five tips, related links and disclaimer remain. No new editable fields or data storage are introduced. Preview simplifications do not replace published guidance.

A dedicated frame leaves other support pages unchanged. Preserves section navigation, `#needs-card` and `#childcare-comms` anchors, clipboard payloads and four print actions. Removes staggered reveals and small decorative section icons. Print output now escapes all inserted labels, subjects, bodies and notes, preserves line breaks and wraps long lines on white paper. New framing is trilingual; existing English-only resource names are explicitly marked. Existing substantive wording remains subject to separate review.

Approved `childcare-content.html` SHA-256: `08b27580f11750684b3f8d0f177b15b01210b14d8f0876ef61f85726397b0ae5`. Approved SVG copied unchanged to `client/public/images/design/childcare.svg`, SHA-256 `6f61e28d814fe9d484ad70cfbec934c574307a909ec6472f1b7e116d413faa57`; 1,524 bytes, decorative and explicitly sized at 240×220. The image remains visible on phones.

Independent fixture captures published translations, literal text and destinations from main `b36ec2a0` before changes. The release-allowlisted spec verifies captured content, all four clipboard/print outputs, FAQ keyboard expansion, the resource anchor, actual desktop/320px bounds and successful image loading across all three languages and both themes.

Validation: typecheck, production build, 16 translation/coverage checks and 11 browser cases passed (six Childcare, five existing support navigation). Desktop/light, phone/dark and reference-card print output visually inspected. No full-suite, deployment or legal-approval claim. Continue with the remaining support subpages.

## Family & Dependent Care support

The refreshed `/support/family-care` page opens with “Care for those who depend on you.” Caregivers can jump to planning steps and support messages or open Childcare. The shared resource template accepts an optional introduction and action heading. Page styles apply to the family care route.

The illustration comes from the approved `family-care-content.html` preview (SHA-256 `d5e80efa4b11f2c7788a079af2451b90b879332e5ab02736ab12015be2bdb8a9`). The desktop page loads an 11 KB WebP. Small screens use an inline image fallback and omit the illustration. New navigation and heading text is available in English, Spanish and Chinese.

The existing written-message and phone-script tabs provide three letters and two scripts. Each letter has a labelled control group for copying and printing. The print document inserts message text through the DOM and preserves paragraph breaks. The existing provider authorization wording and family-court warning carry forward for the separate substantive review.

The release browser tests compare the rendered passages, destinations, clipboard results and printed letters with a source snapshot from main `3ff45bee`. Six language/theme cases and five support-navigation cases passed, along with the production build, typecheck and 16 locale checks. Desktop/light and phone/dark layouts were visually inspected.

## Mental Health support

The Mental Health page opens with the approved therapy-chair illustration and crisis contacts. Call, text and chat are available before the planning steps. The existing treatment checklist, provider questions, outreach script, two printable messages, resource directory, FAQs and tips remain available through the shared support template. Print windows insert each message as plain text with its heading and paragraph breaks.

The approved layout is `mental-health-content.html`, SHA-256 `67d1ca35e9df362065d6b31a38ecf1372a2a149c58e644051fe29950f157f1c7`. The page uses the approved `mental-health-illustration.svg` and new interface copy in English, Spanish and Chinese. The browser fixture captures the published copy and destinations from main at `ab704c44`.

Typecheck, the production build, 16 translation checks, six Mental Health browser cases and five support navigation cases passed. Desktop and 320px layouts were inspected. Next support page is Personal Health.

### Personal Health support

The Personal Health page uses the approved pink medical cross and “Keep your care on track” introduction. It keeps the published medication steps, treatment guidance, support destinations and FAQs. The treatment checklist and three editable message drafts live only on the current page. Switching messages retains edits, and copy and print use the selected draft. Printed text preserves paragraphs.

The Personal Health release browser spec checks English, Spanish and Chinese in both themes, including 320px layouts, medication steps, FAQs, and the copy and print workflows against the pre-refresh content.

### Record Clearance Eligibility Screener

Approved reference: `record-clearance-content.html`, SHA-256 `80f577e328802da7c26454dff23cb7e9a7ccd4295d26bf11410a409a2d596620`. The screener presents the four existing questions with a labeled progress indicator and native radio groups. The published disclaimer appears during intake and on results. The state choices, preselection query parameter, eligibility logic, state data, result wording, exclusions, source list and external resources come from the existing implementation. This is a presentation review.

The release browser test traverses all four result categories in English, Spanish and Chinese in light and dark themes. It exercises keyboard selection, heading focus, back, reset, valid and unknown state links, compares result messages and state source text, and checks phone-width results.

### Reentry support

The approved “Coming home. Plan your next steps.” layout pairs the community illustration with the published introduction. Identification starts expanded. Readers can open record clearing, housing, employment and voting independently, or use the section menu to jump directly to the topics. The page retains the practical steps, FAQs, advisory and National Reentry Resource Center links. The Clean Slate Initiative link uses its existing translated label.

The release browser spec compares the page with copy and link destinations captured from main at `b5497c96`. It covers English, Spanish and Chinese in light and dark themes, keyboard access to each topic, and desktop and 320px layouts. Reputation and Records follows Reentry in the support-page refresh.

### Reputation and Records support

Reference: `reputation-content.html`, SHA-256 `8e923a1db5555c7d997a4ecae0a6c1ac0ac9f0ac96e465819b08cf603ce9aee8`. The approved folder illustration and “Check your record. Protect your future.” opening lead into the original published introduction. The section menu uses native links and translated headings for clearance, background checks, record errors, certificates and conversations. Existing fragment IDs remain available for links from Reentry and elsewhere.

The communication tool shows one selected letter at a time. Each letter can be edited, copied or printed. Edits remain in component memory, keyed by language and template. Print inserts the subject, message and advisory as plain text. Both conversation scripts, the eligibility screener link and the NRRC link remain. The release test exercises the published guidance, keyboard disclosures and message workflows in three languages and both themes.

### Design rollout inventory after Reentry

Merged through PR 156: shared navigation, appearance and footer, homepage, urgent help, First 24 Hours, Case Guidance and results, chat, document summarizer, letter generator, How To, Know Your Rights, Case Timeline, Bail, Plea Agreements, Right to Counsel, Legal Resources, immigration landing and situational guide index, Data Sources, Developers, Friends & Family, Family Toolkit, Collateral Consequences Screener, Resource Directory, Life & Family Support hub, Employment, Finances, Housing, Transportation, Childcare, Family & Dependent Care, Mental Health, Personal Health and Reentry.

The remaining approved designs are grouped by user journey. Some have a shared refreshed header or received accessibility changes before their page-specific redesign.

- Reputation and Records (this batch), record-clearance eligibility and record relief. The old expungement URL redirects to the eligibility screener.
- Court logistics and preparation: court locator, court records, court-date guide, public defender intake form, bail preparation and mitigation builder.
- Mission, Documents Library and Glossary. Legal-reference tools include warrants, search and seizure, statutes, printable quick-reference cards and diversion.
- Immigration guide details: enforcement rights, detention, bond, finding an attorney, family planning and toolkit, workplace raids, DACA/TPS and post-case guidance.
- Advocate hub and intake, attorney access, workspace, catalogs, playbooks and wizard; developer API reference, widgets and browser extensions.
- Notice & Disclaimers, Privacy Policy, and remaining error, recovery and empty states. Final closeout includes five real How To screenshots, mobile and theme checks across the completed pages, and a later pass on visual variety.

### Court Logistics support

The approved `court-logistics-content.html` reference has SHA-256 `dc9d4afadc3c78ba01fde011ddc2656feff1aa994dccb16b0d4979b0b48e8301`. The calendar illustration accompanies the existing introduction. Three direct paths open the court-date guide, bail preparation checklist and printable public defender intake. On small screens those links stack in reading order. The court-location action now leads directly to the courthouse finder.

The eight preparation actions, court reminder services, research note, four requirement topics, five resource entries, five FAQs, practical tips and related destinations remain available. Previously English-only preparation and resource descriptions have Spanish and Chinese equivalents. The release browser spec follows all three guide links, checks keyboard access to the research note and requirement panels, verifies their text, and measures phone and desktop layouts across the three languages and both themes.

December 6, 2026 closeout: shared support section labels can shrink and wrap, with sufficient line height for the larger page-specific type. This fixes Spanish Court Logistics FAQ/related labels extending beyond narrow containers. The earlier overflow assertion omitted these spans; it now includes them. A release-listed check covers the six routes that render the shared template in all languages/themes at 1280, 375 and 320px, checking both label boxes and their text bounds. Content and links are unchanged.

### Court Locator

The approved `court-locator-content.html` reference has SHA-256 `93746e7d75704dc0c924cdb11307dd935a54b6bd98f37168032a685bbb3f8920`. The local ZIP search leads the page, followed by the court-notice reminder, results, independently expandable preparation information and related resources. The original live search remains connected. Empty and failed requests have distinct messages in English, Spanish and Chinese.

Nearby results use mapped courthouse coordinates. The previous federal supplement attached invented distances, coordinates, opening hours and address text to the first three records of a nationwide list. The locator now shows geographically located courthouses, uses their coordinates for directions and links separately to the federal judiciary’s official finder. Court contact fields and hours display when supplied by the map source. The release test exercises populated, empty, failed and retried searches with controlled responses across the three languages and both themes.

### Court Records search

The approved `court-records-content.html` reference has SHA-256 `3bad111103fe0802bc88dc60df7ff5d685270321a2497c0d4bb3b6480247c2a5`. The page keeps the published RECAP notice, search term, case name, docket number and semantic-search switch. All three fields have associated labels and submit through the existing court-records endpoint. Dockets and opinions appear in separate lists with filing metadata, source links and provider availability notices.

“View docket” describes the actual docket destination. An empty successful search has its own message. A partial outage keeps the available results and names the affected source. The release browser test checks keyword and semantic requests, record destinations, keyboard submission, successful, partial, failed and empty responses, reset and translated layouts with controlled API responses.

### Court Date Guide

The court-date guide follows the approved court-date-guide-content.html layout. Four section links organize preparation by task, with a separate shortcut to the existing missed-date guidance. Six day-of checklist selections live only on the open page. The browser checks cover all seven published sections, localized content, keyboard interaction, checklist reset and navigation in three languages and both themes.

### Public Defender Intake Form

The approved pd-intake-content.html groups the seven existing sections into four sheets. The on-screen index links to each section and the print action opens the browser print dialog. All answers are handwritten. The page has no answer fields, storage or submission. The release browser checks verify the published field labels, answer options, advisories, keyboard navigation, print trigger and four-page output on Letter and A4 paper in English, Spanish and Chinese.

### Bail Preparation

The approved bail-preparation-content.html layout leads with the documentation checklist and letter templates. The page retains the seven section anchors, published guidance, support destinations and attorney note. Its 16 checklist items and three editable letter drafts stay in memory. Copy and print use the selected letter's current text. The checklist printout includes the current marks and disclaimer.

### Mitigation Builder

The approved mitigation-builder-content.html design places the seven social-history sections before the structured summary, with a completed-field count and a direct summary link. All 22 existing fields retain their original options and output mapping. The English intake is marked for assistive technology. The opening distinguishes local summary preparation from the optional AI submission and keeps the attorney-supervision notice visible. Existing draft labels, edit and verification controls, rate limits and export handlers are retained.

### First Contact Intake Checklist

The approved advocate-intake-content.html reference (SHA-256 ae87d9dc7eb9f2e25220e33225ee77e86e143f2026804ca754ef7ad99f6dd175) places the seven screening sections above the draft record. All 32 fields use the existing screening and record-generation rules. Answers stay in component memory. The page retains the supervision notice, resource destinations and four ways to take a copy. Browser print uses the same draft text as the text download. The English intake is marked for screen readers in all interface languages.

### Advocate Hub

The approved opendefender-advocate-hub-preview.html (SHA-256 865db40eaed5b3d5911076632688be0dc8f13db82006be5257a1452d970de110) features First Contact Intake and Mitigation Builder. The subsequent heading decision was “Tools for your practice.” Five categories keep the original fragment IDs and 18 resource entries, including three links into the reputation guide. Short descriptions identify each destination. Two planned tools remain in a disclosure. The English resource area declares its language in every interface locale.

### Mission page

The approved mission-content.html reference (SHA-256 5a03865b77324027f2b47076b068f4a0b0ae18104bdae71cb7424d9bfbd830c5) opens with “Legal information. Open to everyone.” and an open book on desktop. The mobile layout opens directly on the introduction. All four goals, the founding statement, philosophy, public-good statement, principles and role limitation use the published localized text. The page links to privacy, sources, disclaimers and the directory.

### Case Documents Library

The approved opendefender-document-library-preview.html reference (SHA-256 2745cab6186fb10b7b1f982272b142408adb8fcd944e90b37fe34605b6d693c7) presents all 18 explainers in expandable rows. Search uses the current locale’s title, description, purpose, action and section text plus the form number. Phase and category filters combine with the search. Shared document links open the matching entry, including links from Case Guidance. Published explanations and phase assignments are retained. The former importance badges are omitted from the library as in the approved preview.

### Legal Glossary

The approved glossary-content.html reference (SHA-256 c8ee1f6bee23cf831e3af7b5b6ec550614fa389428ffe7e4df83f1c34e44d736) uses alphabetical rows, a topic selector and inline definitions. The live shared catalog supplies all terms, aliases, topic tags, definitions and related destinations. The English entries are marked for assistive technology within the localized interface. The page supports incoming search parameters and term fragments, with all filtering performed locally.

### Search and seizure scenarios

The Search & Seizure preview’s five-situation reader lives in the existing Know Your Rights disclosure. The legacy route now opens that disclosure. Each situation keeps its published description and rights and uses the approved illustration, including the revised stop illustration. The section keeps the supervision advisory, general guidelines, and legal notice. Its English content declares its language in every locale.

### Statutes

The statutes-content.html design opens with the parts of a federal citation and three search modes. Federal and state records use unboxed rows. Expanding a cited record reveals its penalty description alongside the full-text reader. Records without a citation keep the penalty visible. Federal, state, and live citation requests retain their existing endpoints, retry behavior, and session-scoped reader state.

### Quick Reference Cards

The quick-reference-content.html design uses a printable reference sheet for each of six existing cards. The approved “Know your rights. Be prepared.” heading opens the page. Police, court, and all-card views retain the full localized guidance and term definitions. Browser printing from any tab uses one dedicated six-card set with a legal-information notice on each sheet.

### Diversion Programs

The diversion-content.html design opens with location, state and program type filters. Program rows disclose eligibility notes, locations and available contact methods. ZIP searches retain statewide expansion through the existing location service. The approved variability notice appears above the related links. Program records remain subject to the separate L12 review.

### Notice & Disclaimers

The notice uses the approved notice-layout.html reading layout. A keyboard-operable contents index links to the 18 published categories. All sections remain expanded for reading, searching and printing. The acknowledgement and related Privacy Policy and Data Sources links follow the article. The existing publication date and legal copy are retained in all three languages.

### Privacy Policy

The 12-category policy uses the shared reading layout and contents index. Its AI inventory compares five features, the data sent and the published retention limits. On narrow screens each feature keeps its own labeled fields. The policy text, publication date, provider terms links and privilege disclosure are preserved in all three languages.

### Application error recovery

The root render-error fallback uses the site palette and a clear warning symbol. English, Spanish and Chinese messages explain recovery and the risk of losing unsaved input. Native reload and homepage actions work independently of the application router. A Privacy Policy link accompanies the existing temporary-records notice. The fallback provides its own main landmark because the failed application is unmounted.

### Missing-page recovery

Unknown URLs use the shared header, appearance controls and footer. A document warning symbol and localized explanation identify the error. Homepage and resource-directory links provide recovery destinations. The route fallback is exercised with keyboard navigation across English, Spanish and Chinese, both themes, and 320px screens.

### How To screenshots

The five path illustrations now use actual captures of First 24 Hours, Case Guidance, Life & Family Support, Immigration and Friends & Family from main at e44cc81. Each has English, Spanish and Chinese WebP versions at 1280 × 960. Captures use light mode consistently, load lazily and open at full size in a new tab. The current paths and both parallel journey examples remain available.

### Diversion search recovery

The directory retains the published program-scope disclaimer alongside the variability notice. ZIP lookups that cannot identify a state show a localized recovery message instead of an empty-results claim. Readers can retry or clear the ZIP and select a state. Successful statewide expansion and text filtering retain their existing behavior. Browser checks cover recovery in all three interface languages and narrow screens.

The Chinese Case Guidance introduction now matches the English description of a plain-language overview of the current stage. Its How To capture is refreshed with that copy. When a later PR changes the visible introduction, navigation or layout of any of the five captured pages, refresh the affected localized How To screenshots in the same PR. Keep captures free of user data and use 1280 × 960 light-mode WebP images.

### Immigration bond hearings

The immigration-bond-content.html layout uses the approved courthouse illustration, a five-part section index and open reading sections. Bond types, eligibility and mandatory-detention cautions, the four hearing steps, denied-bond guidance, post-order limitation and supporting statute links remain unchanged. Routine card borders and scroll-triggered animations are removed; caution styling remains. No data, eligibility logic or shared immigration frame changes.

The pre-change fixture captures 43 text fragments and both article destinations per locale. Six browser cases cover content, section navigation, image loading, both themes and 320px layouts. The three existing translated immigration-qualification cases also pass.

### Immigration Know Your Rights

The immigration-rights-content.html direction uses “Know your rights. Be prepared.” with a rights-card motif, section navigation and simpler encounter disclosures. The page retains its published red-card materials, five encounter scripts, warrant comparison, Blackie's warrant section, warnings and contact destinations. Scenario buttons expose their expanded state and controlled region; time-sensitive content no longer waits for scroll animations. Shared immigration layouts and the card printing implementation are unchanged.

The detailed article remains English/Spanish. Chinese sessions explicitly identify the English sections and explain the existing English or English/Spanish print output. A pre-change rendered-content fixture preserves 164 English, 162 Spanish and 164 Chinese-session text fragments. Browser checks exercise all three interface languages, both themes, 320px layouts, keyboard navigation, and the front/back text of all three print formats. The existing warrant safeguards remain in place. These checks preserve current content and behavior; they do not certify its substantive accuracy or physical wallet-card pagination.

### Immigration detention locator

The immigration-detained-content.html layout puts the existing official ICE locator link in the introduction and uses its approved building illustration. Section links lead to search steps, missing-result guidance, the facility directory and legal contacts. The directory explicitly searches facilities rather than people; no person-search form or new data submission is introduced. Existing search/filter/expansion behavior and all published guidance remain. English content in Chinese sessions is labeled and accompanied by an availability notice. Spanish action links wrap at 320px.

The pre-change fixture captures 38 text fragments and five distinct destinations per locale, excluding the live facility directory counts. Browser checks use current facility data for search/filter/detail assertions and retain the existing A-number, missing-record and contact safeguards.

### Find immigration legal help

The immigration-attorney-content.html direction uses the approved briefcase illustration and “Find legal help. Know who to trust.” heading. The existing scam warning precedes two prominent paths: the page's affordable-help information and the existing AILA directory. A five-section index leads to representation, credentials, warning signs, affordable help and fraud reporting. Routine card borders and scroll-triggered reveals are removed; warning treatments remain. Card labels become semantic headings.

All 61 existing translation keys, five external web destinations, both telephone destinations and 13 existing test IDs remain. The rendered pre-change fixture captures 55 article fragments and seven destinations per language. Browser checks cover preservation, telephone links, section jumps by keyboard, image loading, light/dark themes and 320px layout. The shared frame and contact component are unchanged. This presentation refresh does not revalidate the published legal guidance or contact-service details.

### Immigration raids preparedness toolkit

The immigration-toolkit-content.html direction uses the approved document-folder illustration, a four-part section index and open working areas for encounter guidance, the preparation checklist and the emergency contact card. The existing scenarios, checklist, emergency-card and resource anchors remain. Routine outer cards and scroll-triggered reveals are removed; existing warning treatments remain. Chinese sessions have translated navigation and an explicit notice that the detailed tools remain in English, with language markup on that content.

The four scenario definitions and 20 checklist definitions are unchanged. The checklist continues to store checked IDs locally and confirms resets. All 12 contact-card inputs retain their existing mappings; their labels are now associated with the fields and the three-column groups stack on mobile. Scenario, step and category controls announce their selected states, and checklist rows expose checkbox semantics. Emergency-card entries are escaped as text before insertion into the print document; both print documents declare their language. The existing card page size is retained; physical pagination for arbitrary-length entries is not certified by this refresh.

The pre-change rendered fixture records 61 initial fragments and 13 distinct destinations per interface language, plus all 14 step/after-encounter views across four scenarios. Six release-browser cases verify preservation, each encounter view at 320px, checklist filters/persistence/reset, contact selection, both print outputs, text escaping, input labels, section navigation, theme layouts and image loading. Existing legal and service-contact wording is preserved, not substantively revalidated.

### Immigration family emergency planning

The immigration-family-content.html direction opens with the approved illustration of two people planning at a table and “Plan for your family. Prepare together.” The communication and document-preparation steps come first. Three native disclosures retain the legal-document explanations and lists, followed by caregiver forms, everyday needs and the published help notice. All five sections have keyboard-accessible navigation. Browser printing opens the document explanations and restores their prior disclosure state afterward.

The preview predates the official caregiver-form replacement. The implementation therefore retains the current POAGenerator component unchanged: five state choices, government form and instruction links, state-specific cautions, no personal-data fields and the Chinese notice for English-only guidance. The old custom document generator is not restored. The legacy #generator link remains supported.

A pre-change rendered fixture captures 46 English, 46 Spanish and 47 Chinese-session fragments, including full warnings. The release checks cover those fragments, all three disclosures, six planning steps, keyboard navigation, preservation of the selected state, image loading, print-state restoration, both themes and phone layouts. The existing caregiver-form browser spec additionally exercises all five states at desktop and 320px widths in all three interface languages. The legal text, shared form component and form data are unchanged.

### Workplace Raids

The approved workplace-raids-content.html supplies the building illustration and sectioned reading direction. The production refresh keeps the published title, encounter guidance, employer lists, after-raid information and work-authorization text. A five-section index replaces the long sequence of animated cards; the critical encounter alert remains near the top and the shared changing-law notice remains visible. All sections remain expanded and printable. The English/Spanish work-authorization material is explicitly marked English in Chinese sessions, with a translated availability note.

The former emergency contact cards are a deliberate content-preservation exception: the unverified `1-844-NILC-123` and `1-800-775-2258` numbers are removed. NILC's official assistance page says it no longer accepts legal-assistance requests by phone and generally does not handle individual immigration cases (https://www.nilc.org/request-for-legal-assistance/). ACLU directs legal-assistance requests to local affiliates (https://www.aclu.org/about/contact-us). The replacement links describe those resources without promising immediate representation or emergency response. Sources checked November 20, 2026. This does not certify the remaining published work-authorization claims as current.

A pre-change rendered fixture preserves 50 text fragments per locale plus the existing USCIS destination. The release-listed browser spec checks those fragments, both removed numbers, replacement destinations, five keyboard section jumps, one main landmark, illustration loading, the Chinese language marker, print visibility and 1280px/320px bounds across three languages and both themes. Typecheck, production build, 27 design-locale checks and six browser cases passed. Desktop/light and mobile/dark screenshots were visually inspected. No full-suite, production deployment, or legal-approval claim.

### Remaining implementation inventory (November 27, 2026)

- Raids Preparedness Toolkit (276), Workplace Raids (282), DACA/TPS (287) and After Deportation (288) are merged.
- Attorney access/verification (299) is merged. Workspace (302) is merged; the document catalog is this review batch. The production attorney gate remains unchanged.
- Remaining page-specific professional designs after the catalog: playbook catalog/detail and document wizard. Existing shared styling is not counted as a completed page-specific refresh.
- Remaining developer tools: API reference, embeddable widgets and browser extensions. The Developer landing/reference page has already been refreshed.
- Final design closeout: audit mobile navigation, light/dark appearance, keyboard paths, print surfaces and remaining empty/loading/error states across the completed routes. The How To screenshot replacement has landed. A further visual-variety pass remains a separate, deferred improvement.

Legal-content and production-data work are tracked separately from this design inventory.

### DACA and TPS

The approved daca-tps-content.html reading direction is implemented as separate DACA and TPS sections, each pairing an introductory column with its detailed requirements, limitations and renewal information. Expiration concerns and official resources follow. The descriptive heading avoids promising personalized next steps. Four keyboard-accessible section links replace the previous card-heavy presentation, and scroll-triggered reveals are removed. All content stays expanded for search and print.

The published translation keys and immigration-updates copy remain unchanged, including the fixed DACA eligibility dates, the four framework qualifications, the October 29, 2026 reference date, renewal caveats, TPS country-specific warning, benefits and re-registration language. This is not a new certification of current immigration policy. Both existing USCIS destinations and test IDs survive; their formerly English-only bottom link labels are translated. An internal link to immigration legal help is added. Shared header, footer, breadcrumb and changing-law notice remain.

A pre-change rendered fixture captures 35 text fragments per language and all existing article links. The release-listed browser spec checks all fragments, visible qualifications, the six eligibility items and four framework items, three TPS benefits, three expiration topics, the full heading text, four keyboard jumps, one main landmark, translated resource labels, desktop/320px bounds and print visibility in all three languages and both themes. The six new cases and seven existing immigration-content cases passed (13 total). Desktop/light and mobile/dark screenshots were visually inspected. Typecheck, build and locale-parity results are recorded in the PR. No full-suite, deployment or legal-review-completion claim.

After Deportation (PR 288) is now merged. Raids Toolkit has a separate review PR.

### After Deportation

The approved immigration-after-content.html layout and phone/document illustration guide the refresh. Two audience links lead to the removed person's information and the family's information. The existing overview, four first-days steps, documents and money lists, four family topics, eight organizations and seven FAQ answers remain. All 13 legacy anchors survive and are focusable; native anchor navigation replaces imperative scroll buttons. The shared header, footer, breadcrumb and changing-law notice remain. Organization names are now the links instead of small standalone icons, with localized new-tab cues.

Native FAQ disclosures support keyboard operation. Before printing, closed answers open; after printing, the reader's previous open/closed choices return. The listeners clean up on unmount. The decorative illustration is hidden on phones and in print. Existing substantive statements are preserved rather than replaced by draft-preview wording; this batch does not certify benefit, consular, transfer-service or immigration claims as current.

A pre-change rendered fixture captures 71 fragments, 11 link destinations and all seven FAQ answers per language. The new release-listed spec checks preservation, all legacy anchors, direct legal-next navigation, keyboard section links, disclosure operation, print/restore behavior, image loading, single-main structure, new-tab cues and desktop/320px bounds across three languages and both themes. The DACA/TPS spec also checks its restored translated new-tab cues. Desktop/light and Chinese mobile/dark renders were visually inspected.

PR 287 follow-ups: the outdated Workplace Raids inventory line is corrected; all four page-owned USCIS links now include translated screen-reader new-tab labels. A separate content pass remains for the dated DACA/TPS policy statements and status-lapse heading. No policy text is changed here.


### Attorney access and verification (review batch)

Reference: attorney-access-content.html, SHA-256 `2ecf463b220598beefdf94fd810853ac12fd6114257c8befcce33c455fa1ba9d`. The restrained reading/form column, separated attestation rows, plum privacy notice and solid submission action follow the approved professional-page direction. Published wording remains in place instead of substituting the preview's simplified text. The header, footer, disclaimer destination and back destination remain.

The production attorney-config gate is unchanged. The browser tests enable access only through mocked responses. The three checkbox attestations, validation rules, exact verification request, pending/error/retry handling and verified-session redirect remain. No bar-number field, persistent storage or new endpoint is introduced. Connecting each existing checkbox to its form ref fixes keyboard focus on the first invalid attestation. Page styles are scoped to attorney access; the shared form's other consumers do not receive the new presentation.

A pre-change trilingual fixture preserves the rendered text. The release-listed browser spec covers six language/theme cases at desktop and 320px, keyboard selection, invalid submission, request payload, failed submission and retry, plus disabled access, existing verified sessions and pending submission (nine cases total). All nine passed; the attorney gate unit tests passed 5/5. Desktop/light and Chinese mobile/dark screenshots were inspected. Typecheck and production build results are recorded in the PR. No full-suite or production activation claim.

The subtitle and form description use the existing attorneyPortal.verify translations in all three languages, without English-only language overrides. The description now accurately describes attestations instead of requesting bar-information fields. Browser assertions pin both translated paragraphs. Content follow-up: the existing mixed-language disclosure prefix and English validation messages remain. Preserving this copy does not certify bar-membership verification or attorney-client privilege. These wording and translation issues should be resolved separately before enabling the portal.


### Attorney document catalog (review batch)

Reference: attorney-catalog-content.html, SHA-256 `05db97db703637411899e32d1bf63ba5e4f7c0594e12f937114c329ed348bb81`. The page adopts a left-aligned introduction, inline session timer, distinct category tabs, open stage groups and full-length template descriptions. Difficulty and completion estimates remain visible on phones, without colored severity badges. Each entire row remains a single keyboard-accessible drafting link; heading elements now identify the document names. A return link to the attorney workspace is added.

The published template summaries, stage assignments/order, category requests, empty/error handling, default disclosure state, verification guard, session expiry and End Session action remain unchanged. The live timer uses the existing inline variant instead of a floating badge. Ending a session still returns to /attorney with the attestation form. The draft DOCX versus public guidance notice remains prominent. The existing English-only introductory text, stage labels and metadata are marked for pronunciation; the session note uses its existing translated attorneyPortal key. Remaining translation, template claim accuracy and the existing inactivity wording remain separate content follow-ups. No attorney tool is enabled by this PR.

The fixture captures all 38 published template summaries and both stage maps from main 31ad756, independent of the layout. The release-listed browser spec exercises each entry's full description, difficulty, estimate and exact drafting URL; stage ordering; Other entries; category switching; keyboard disclosure operation; desktop/320px bounds in all three languages and both themes; loading/error/empty results; verification gates; and the existing session-ending request. No document generation is invoked. Typecheck, build and five gate unit tests pass; browser results are recorded in the PR. Desktop/light and Chinese mobile/dark previews were visually inspected. Full-suite and live backend activation are outside this design batch.

### Attorney workspace (review batch)

Reference: attorney-workspace-content.html, SHA-256 `70622d4f38b2554277f843695f7e46bc8b5aced65bc8b878453d2a76d3fbbf26`. Document generation receives a prominent opening panel. Court records, document summarization and case playbooks follow as reading rows; shared resources and guided chat remain below. The published title, descriptions, feature lists and all eight destinations are preserved, rather than adopting the preview's shortened text. The workspace no longer waits for a scroll/entrance animation. Native headings and links replace card-title divs and nested link/button controls.

The config gate, loading/unverified states, verification form, session handling and route destinations are unchanged. The summarizer still uses the existing component in public mode, with its disclosure, consent and upload sequence intact. The dialog now has a spoken title and restores keyboard focus to its launch button after closing. No generation request, upload, new storage or API change is introduced by the layout.

The pre-change fixture captures 40 published fragments and eight destinations in each language. All 42 translation keys from the page remain. The existing summarizer tile falls back to English in Spanish and Chinese sessions; it is now marked lang="en". Translation and review of the existing feature claims remain follow-ups, not implied approvals.

The release-listed workspace spec checks the captured content, all destinations, one main landmark, desktop/320px bounds in three languages and both themes, print visibility, consent before upload, keyboard launch/close/focus return, no POST on opening the tool, and disabled/unverified access. Combined workspace and access specs passed 17/17; gate unit tests passed 5/5. Typecheck and build pass. Desktop/light and Chinese mobile/dark screenshots were inspected. Full suite, live attorney activation, and paid AI processing were not run.


### Attorney playbook catalog (review batch, November 28, 2026)

Reference: attorney-playbooks-content.html, SHA-256 `78baab28a2b02a9582c83605083ddf44bc1668d0f460d8d4d3901d8e744b8c6b`. The catalog uses a left-aligned introduction, inline session timer, category tabs, section navigation and readable playbook rows. It preserves the published heading, subtitle, phase headings/descriptions, playbook names/taglines, difficulty and typical timelines. The criminal and immigration phase assignments and order remain. Decorative hero icons, card borders and colored difficulty badges are removed. The detailed playbooks and their data are unchanged.

Reliability fixes: successful empty responses now have a distinct localized message; failed or malformed responses show a localized error and retry action; unassigned playbooks appear in Other playbooks rather than disappearing. Category fetches are aborted on unmount so late results cannot replace the current category. Existing API URL, credentials, access gate, session lifetime and ending-session behavior remain. The page's session note now correctly says sessions expire one hour after creation and activity does not extend them, matching session-manager.ts. This correction does not change the server lifetime.

The new English/Spanish/Chinese labels explain that typical timelines are estimates, not filing deadlines, and identify the existing English-only catalog material. Group headings, summaries and metadata have English language markers. Existing legal claims remain subject to substantive review; the design refresh does not certify them. Remaining inactivity wording on other attorney surfaces should be reconciled in their respective batches.

The fixture captures all 28 published playbook summaries and both phase maps from main c6b9166f. The release-listed browser spec verifies their descriptions, timelines, difficulty, destinations and phase order in three languages and both themes at 1280px/320px; keyboard section jumps; visible current-category content in print; unknown-ID navigation; loading/error/retry/empty messages; access gates; and session-ending DELETE. Twelve browser cases and 36 gate/locale unit checks pass. Typecheck and production build pass. Desktop/light and Chinese mobile/dark screenshots were inspected. Full suite, paid AI generation and live portal activation were not run.

Remaining attorney design work after this catalog: playbook detail and document wizard. Workspace (302) and document catalog (305) are separate review PRs; this branch does not merge them. Developer API/widgets/extensions and the final cross-page design audit remain in the broader inventory.

### Attorney playbook detail (review batch, November 29, 2026)

Reference: attorney-playbook-detail-content.html, SHA-256 `bad3cbc548c7125d519d16248fa9c83cdc0fc6917b9bac26219685fd146aeb69`. The detail view follows the reference's reading column, inline session timer, section navigation, open action rows, template links and separated client guidance, pitfalls and jurisdiction notes. Stage disclosures retain the first-open default. Section links open the chosen stage and move keyboard focus to its summary. Native links replace nested link/button controls. Critical/high action labels and deadlines remain distinct.

Published playbook data is unchanged, including all actions, priorities, deadlines, templates/relevance text, client guidance, pitfalls and jurisdiction variations. This is a design and interaction review, not certification of the existing legal claims. Existing English content has pronunciation markers; new navigation and status labels are provided in English, Spanish and Chinese. A note distinguishes typical timeline estimates from filing deadlines. The config and verification gates remain unchanged; no attorney tool is activated.

Printing opens all stages synchronously and restores the reader's previous disclosure state afterward. Listener cleanup also restores state. Loading, failure and retry messages are localized; abandoned requests are aborted. Errors do not expose raw server messages. The API URL, credentials and session-ending behavior are preserved.

The independent fixture captures the complete published arraignment and ICE detention/bond playbooks from main 5b68641c. Eleven release-listed browser cases cover both playbooks in three languages and both themes, every rendered content field and template destination, desktop/320px bounds, keyboard stage navigation, print expansion/restoration, localized loading/error/retry, session-ending DELETE and disabled/unverified access. All eleven pass; the gate and design-locale tests pass 37/37. Typecheck and production build pass. Desktop/light and Chinese mobile/dark layouts were visually inspected. Browser print export was checked separately. Full suite and live backend activation were not run.

Next attorney design item: document wizard. Developer API/widgets/extensions and the final cross-page design audit remain in the broader inventory.

PR 321 review follow-up: stage h2 headings now precede their native disclosures, keeping every stage in heading navigation even while collapsed. Each disclosure has a translated Stage details label and a description naming its stage. Difficulty labels are translated explicitly in all three languages; the unnecessary standard-priority Action label is removed. Published text and critical/high labels are preserved. Browser coverage now asserts collapsed-stage heading visibility, translated difficulty and the absence of standard-priority label text, alongside the existing content, keyboard and print checks.

### Attorney document wizard (review batch, November 30, 2026)

Reference: attorney-wizard-content.html, SHA-256 `c8f2faa5c9af40f5b1571f97a43f9a920917f905d416893368d6b0c033c641a4`. The wizard follows the approved reading/form layout: inline timer, left-aligned template introduction, thin progress indicator, desktop step outline and an unboxed form column. Mobile retains the current step, progress and all controls without the long outline. Template titles, descriptions, questions/options/help text, jurisdiction variants, filing notices, pre-filing checklist and export-review wording stay in place. The preview's simplified generic-only flow is not substituted for production functionality.

The existing generation, validation, jurisdiction selection/merging, CAPTCHA, AI availability, pre-filing confirmation, preview, DOCX payload/download and print-review gates remain. No backend, shared template data, storage or live portal activation changes are included. Tests mock generation/export; no paid request or real client data is used. Existing English-only tools are marked for pronunciation, with a translated availability note and shell/status labels. The legal statements, validation policy and full tool translation remain separate review work.

Interaction fixes: changing a template resets the wizard and ignores stale load results; template-load failures have localized retry. Step changes focus a named region. Template select labels now reach the real controls, and the state/federal choices are native buttons with pressed state. These changes affect only components used by this wizard. The review dialog unmounts synchronously after confirmation and before printing, preventing its portal from appearing in the browser printout. Scoped print styling removes wizard navigation while retaining the document. Date-only hearing inputs are formatted as local calendar dates in the preview, fixing the previous-day display caused by UTC parsing west of UTC; submitted date values and export payloads are unchanged. Browser checks explicitly use America/Los_Angeles.

The fixture captures published user-input sections for Motion to Continue and EOIR bond, including the California variants, from b5db50ae. Browser coverage walks both full forms in English/Spanish/Chinese and light/dark modes, preserves text/options/help, checks Back-state retention, exact generation and export payloads, generation failure/retry, six criminal checklist gates, the immigration path, CAPTCHA blocking, unavailable AI, California state/federal choices, statute lookup, access gates, template retry, narrow-screen bounds, download and print confirmation. A browser PDF with fictional generated text is rendered for visual checking. The release allowlist includes the spec. Final check counts are recorded in the PR; no full-suite or live-provider validation claim.

Remaining design items after this wizard: developer API reference, widgets/extensions, and the final cross-page design audit. The attorney portal remains gated pending its separate readiness and content reviews.

### Developer API reference (review batch, November 30, 2026)

Reference: api-reference-content.html, SHA-256 `da9441ce29f5556b4f375658f6a4eff20221bf15c0c1e253a6f5e46504f8abfe`. The /api-docs refresh follows the approved first-request hero, section index, expandable endpoints and usage/examples layout. All nine published endpoint paths and summaries, parameter tables, response excerpts, schema/specification links, attribution, widgets and GitHub destinations remain. Native details replace mouse-only card headers; the first search endpoint starts open. Navigation focuses the target section, copy controls announce success/failure, and narrow-screen parameter rows retain explicit table semantics. Printing expands every endpoint and restores the prior state afterward.

This batch corrects documentation against server/routes-v1.ts and the shared search-limit policy, without changing route behavior: current-domain requests, correct path-parameter substitution without duplicate id queries, search jurisdiction/offset, distinct charge-only and mixed-search limits, English/Spanish language support, and no unsupported charge-detail lang selector. The OpenAPI document receives matching corrections for shared 60/minute/IP rate limiting, search jurisdiction, charge-detail language and stale coverage counts. The existing canonical opendefender.ai domain is preserved for OpenAPI links, attribution and the page footer; request examples use the visitor’s current origin. This is not a complete audit of every OpenAPI response schema.

Hardcoded charge/program totals and invented statistics fallbacks are removed. Index statistics preserve real zeroes and show unavailable/retry on invalid responses; explanatory copy distinguishes index totals from currently published API records. Response values remain explicitly illustrative. English technical material is marked lang=en with translated reader controls and an availability notice in Spanish/Chinese. No new legal data or certification is introduced.

The independent fixture captures the original endpoint definitions from main 36cae431. Tests preserve routes, summaries and unchanged descriptions, record explicit documentation exceptions, compare parameter names to OpenAPI, and check path substitution. The release browser spec covers all three languages and both themes, all endpoint keyboard/copy controls, zero counts, malformed statistics/retry, clipboard failure, links, section focus, 1280px/320px bounds and print restoration. Desktop/light, mobile/Chinese/dark and a browser-generated PDF were inspected locally. The preview uses mocked statistics; no production API or data changes are claimed.

Remaining design items: widgets/extensions and final cross-page design audit. Attorney portal readiness and legal-content follow-ups remain separate.

### Embeddable Widgets refresh (December 1, 2026)

Reference: `widgets-content.html`, SHA-256 `b4f4b7a17be93163df1c45d98e758c07496b7be7c29b6cac28822b0ac5224337`. `/widgets` follows the approved two-line introduction, three widget choices, controls beside a live preview, wrapping embed code, instructions and developer links. The implementation retains the actual live search/glossary components rather than the mockup's sample data. Embedded component styles/content are unchanged; the surrounding builder uses the shared page colors. No source API or iframe route changes are included.

All three builders keep independent settings, existing English/Spanish widget options, light/dark preview selection, compact search, all three rights variants, generated iframe titles, dimensions and current-origin URLs (including the canonical `.ai` server fallback). A literal pre-refresh JSX fixture preserves descriptions, controls, instructions and size guidance. The three introduction strings are replaced by the approved translated introduction. One technical correction narrows the promise that iframes work on any website: the host must allow iframe embeds and the widget URL. The previously English-only builder remains marked `lang="en"`, with translated orientation/related links and an explicit language note. Actual preview wrappers follow the selected widget language. No legal widget wording is changed or newly approved.

Controls now have associated labels; headings are semantic; tabs retain keyboard behavior; copy success/failure is announced and failed copying leaves selectable, keyboard-focusable code. Tests cover 24 setting combinations, exact clipboard payloads, search/glossary interactions, independent settings, keyboard focus, original text, all three site languages and both themes at 1280/375/320px. The browser spec is in the release allowlist. Desktop and mobile captures were compared with the local approved reference. Full original embedding size instructions remain visible below the builder.

Remaining design items after this page: RECAP/browser extensions, then the final cross-page design audit. Privacy and legal-content follow-ups are separate tracks.

### RECAP browser extensions refresh (December 2, 2026)

Reference: `recap-extensions-content.html`, SHA-256 `15a446ba19dfedcce7ab21dabd63b3322cf6fc678ddb97a8e2675e692b96a53d`. `/recap-extensions` now uses the approved numbered process, two-column explanation, initially open third-party notice, browser installation rows, benefits and resource links. The complete published title remains in each language rather than replacing it with hardcoded English. All existing wording, four browser destinations, three external resource destinations and the internal court-records link remain. The full Learn More heading and browser-specific install labels stay even though the simplified preview omitted/shortened them.

The disclaimer is a keyboard-operable native disclosure, initially open and before every install link. Before printing it expands; afterward it restores the reader's prior state, including repeated beforeprint events. The listeners are removed when the page unmounts. All seven external links retain new-tab behavior and now have translated spoken cues alongside decorative external-link icons. Existing test IDs remain; the shared app supplies the single main landmark and this page supplies its skip-content target. No forms, storage or network behaviors are added.

A literal pre-change trilingual fixture verifies every published string, including interpolated install labels. Browser checks cover complete content/link preservation, process order, disclosure keyboard/print behavior, link names, 44px install targets and layout at 1280/375/320px in both themes. Very narrow screens use one process column so long translated words do not collide. The new spec is in the release allowlist. Light/dark desktop and mobile captures are inspected against the approved local reference. The refresh preserves existing claims and URLs; it does not certify current third-party availability, compatibility or legal accuracy.

Remaining design work after this page: final cross-page design audit and any findings from that audit or outstanding PR reviews. Legal-content, privacy and production-readiness follow-ups remain separate.

### Shared print and keyboard-focus closeout (December 4, 2026)

The cross-page audit found that the shared `hsl(var(--ring))` outline was invalid for the current complete-color tokens, leaving reading-page links without a visible keyboard focus indicator. The fallback now uses `var(--ring)` and includes native buttons, fields and disclosure summaries as well as links and explicitly focusable controls. Page-specific focus styling remains in place.

The shared print rule now hides site chrome by its explicit classes rather than every header, footer and navigation element. Article titles, document footers and resource-link navigation can remain on paper. The shared in-page navigation component is explicitly print-hidden. Print-only light-paper tokens cover the semantic and editorial palettes so dark screen preferences do not leave pale text on white paper. Screen theme choice and stored preferences are unchanged.

The release-listed regression spec checks seven reading-page families in all three languages and both themes: real keyboard transitions and computed outlines, retained printed titles, hidden site chrome, text contrast on paper, retained RECAP resource links and return to the original screen palette. Existing rights-card and case-results print/export suites are also run. No legal content, storage or backend behavior is changed. This closes the shared print/focus findings only; search error/empty-state handling and the broader closeout inventory remain separate.

Validation: typecheck and production build pass; all 69 focused browser cases pass. All three RECAP and seven Spanish Privacy Policy PDF pages from dark-mode sessions were rendered and visually inspected. The mobile bottom bar and focus outlines are suppressed on paper. No deployment or complete cross-page-audit claim.

### Site-search recovery and complete-color tokens (December 5, 2026)

Search now distinguishes a short query, a pending request, a successful empty response, available results and a failed request. Failure never also announces “no results.” English, Spanish and Simplified Chinese have a retry action that keeps the query; an empty response has a brief search suggestion and retains returned suggestion buttons. Clear search is named, keyboard reachable and returns focus to the input. Only results for the current query can render or receive keyboard activation. Requests receive a cancellation signal, and malformed responses follow the error path. The endpoint, index, ranking and legal content are unchanged.

Category filtering also keeps promoted best matches in their category instead of removing them from both views. Changing the query resets the filter. The dialog scrolls within its height limit, wraps its mobile footer, and separates clear and close controls.

Remaining nested `hsl(var(...))` uses in shared CSS, empty-state icons, sidebar outline shadows and the Tailwind palette are replaced with complete colors. Translucent effects retain their intended alpha through `color-mix`. The sidebar shadows use the defined border/accent tokens. A source guard prevents this invalid wrapper from returning; browser checks exercise resolved skeleton, icon and shadow styles in both themes. The new search spec is release-listed and covers request failures, retry, empty/success transitions, malformed responses, stale requests, filtering, keyboard navigation, all locales and 320px layouts.

Keyboard-shortcut follow-up (PR #378): the permanent header search instance owns Ctrl+K/Cmd+K at every viewport width, including when the mobile menu mounts its second search button. `?` opens help outside editable fields. Active dialogs retain keyboard ownership; Escape returns focus without also closing the underlying mobile menu. Help labels describe the actual mappings in all three languages. The shortcut regression spec covers both modifiers, mobile-menu open/closed states, exact dialog counts and focus restoration. No production deployment or complete cross-page-audit claim.

Validation: typecheck and build pass; 40 focused unit/API tests and 51 browser cases against the local production build pass. The browser run includes the existing navigation and shared print/focus suites, plus all 13 new search/color cases. English light/dark 320px error-state captures were visually inspected. The full unit suite and full release gate were not rerun for this bounded change.

### Statutes recovery and empty-result closeout (December 6, 2026)

The cross-page audit found low-contrast statute error text in dark mode. Page-local alerts now use the readable shared foreground/card colors and retain their alert semantics. Federal and state collection failures offer retry; re-submitting an unchanged search or citation starts a fresh request. Expanded statute readers also offer retry for provider failures while retaining the local summary and penalty information. Invalid citations and missing citations keep their distinct messages.

Only successful, structurally valid collections can render an empty result. The localized empty state explains that no matches here does not establish that no relevant law exists, and offers a clear-search action that restores input focus. Search status, result counts, state selection and citation entry feedback now have English, Spanish and Simplified Chinese labels. The provider integration, API routes and legal data are unchanged.

The release-listed recovery spec covers collection failures and retries, malformed responses, empty/clear transitions, selected-state retention, repeated citation requests, preserved reader content, mobile bounds and measured alert contrast in both themes. Provider responses in these checks are mocked; this is not a new live OpenLaws validation or a production deployment.

### Localized browser page titles (December 7, 2026)

The cross-page audit found that every route retained the same generic document title. Fixed English, Spanish and Simplified Chinese page names now identify the current page in browser tabs and history. A shared title component responds to route and language changes outside the lazy-loaded page content. Legacy routes use their destination names, dynamic attorney tools use generic tool names, and unknown paths receive a localized not-found title.

Titles come exclusively from the fixed route-label registry. They never derive from rendered headings, questionnaire answers, document text, names, search terms, URL query strings/fragments or dynamic IDs. The static HTML title remains the pre-JavaScript fallback; this is not server-rendered metadata or an SEO change. Existing popup print titles are untouched.

A route-coverage test requires a title for every registered static route and rejects stale entries. Browser checks cover direct loads, internal links, back/forward navigation, redirects, language changes at desktop/mobile widths, print-media stability and exclusion of sample private input from the title. The new browser spec is release-listed. No body copy, navigation destinations, provider, storage or production changes.
