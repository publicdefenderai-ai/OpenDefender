# Content Accuracy Evals — Coverage Report

**Generated:** 2026-07-29  
**Harness:** `tests/evals-harness.test.ts`  
**Fixture file:** `tests/fixtures/evals-scenarios.ts`  
**Test runner:** `npx vitest run`

---

## Summary

| Dimension | Count |
|---|---|
| Total scenarios | 158 |
| Passing | 158 |
| Failing | 0 |
| Priority 1 (Deadlines) | 112 |
| Priority 2 (Collateral consequences) | 26 |
| Priority 3 (Alerts, coverage, uncertainties) | 35 |
| Priority 4 (Multi-charge inputs) | 6 |

> **⚠️ Attorney review recommended.** Expected values in the scenarios were derived from the rules constants in `server/services/guidance-engine.ts` by the engineering team.  They verify that the engine faithfully executes its own rules, but they do **not** independently verify that those rules are legally accurate.  A licensed attorney should review the jurisdiction deadlines in `jurisdictionRules`, the consequence language in `CHARGE_CONSEQUENCE_MAP`, and the critical alert text in `buildCriticalAlertsForCharges` before treating passing eval results as authoritative for users.

---

## Coverage dimensions

### Jurisdictions covered

| Jurisdiction | Status | Scenarios | Notes |
|---|---|---|---|
| CA | Mapped | 4 | Full deadline + DUI DMV path |
| TX | Mapped | 2 | Arraignment + discovery deadlines |
| NY | Mapped | 2 | Arraignment + discovery deadlines |
| FL | Mapped | 2 | Arraignment + preliminary hearing |
| IL | Mapped | 3 | Arraignment + preliminary hearing + discovery |
| PA | Mapped | 3 | Arraignment + preliminary hearing + discovery |
| WA | Mapped | 3 | Arraignment + preliminary hearing + discovery |
| OH | Mapped | 3 | Arraignment + preliminary hearing + discovery |
| GA | Mapped | 3 | Arraignment + preliminary hearing + discovery |
| AZ | Mapped | 3 | Arraignment + preliminary hearing + discovery |
| NJ | Mapped | 3 | Arraignment + preliminary hearing + discovery |
| MI | Mapped | 3 | Arraignment + preliminary hearing + discovery |
| NC | Mapped | 3 | Arraignment + preliminary hearing + discovery |
| VA | Mapped | 3 | Arraignment + preliminary hearing + discovery |
| CO | Mapped | 3 | Arraignment + preliminary hearing + discovery |
| MN | Mapped | 3 | Arraignment + preliminary hearing + discovery |
| MO | Mapped | 3 | Arraignment + preliminary hearing + discovery |
| WI | Mapped | 3 | Arraignment + preliminary hearing + discovery |
| MD | Mapped | 3 | Arraignment + preliminary hearing + discovery |
| TN | Mapped | 3 | Arraignment + preliminary hearing + discovery |
| IN | Mapped | 3 | Arraignment + preliminary hearing + discovery |
| SC | Mapped | 3 | Arraignment + preliminary hearing + discovery |
| KY | Mapped | 3 | Arraignment + preliminary hearing + discovery |
| AL | Mapped | 3 | Arraignment + preliminary hearing + discovery |
| LA | Mapped | 3 | Arraignment + preliminary hearing + discovery |
| OR | Mapped | 3 | Arraignment + preliminary hearing + discovery |
| OK | Mapped | 3 | Arraignment + preliminary hearing + discovery |
| NV | Mapped | 3 | Arraignment + preliminary hearing + discovery |
| CT | Mapped | 3 | Arraignment + preliminary hearing + discovery |
| federal | Mapped | 2 | "Without unnecessary delay" language |
| MT | Unmapped | 1 | isEstimate + uncertainty notice |

**21 states not individually covered** — all unmapped states exercise the same code path; `MT` serves as a representative sample.

### Charge types covered

| Keyword bucket | Sample charges tested | Consequence category verified |
|---|---|---|
| `dui` | `dui`, `driving under the influence`, `dwi` | `drivers_license` |
| `assault` | `assault`, `assault and battery` | `firearms` (felony/DV qualifier) |
| `drug` | `drug possession`, `possession of a controlled substance` | `benefits` |
| `theft` | `theft`, `grand theft auto`, `shoplifting` | `background_check` |
| `domestic` | `domestic violence`, `spousal assault` | `firearms` (Lautenberg) |
| `fraud` | `wire fraud`, `mail fraud`, `embezzlement` | `employment` |
| `burglary` | `burglary`, `breaking and entering` | `housing` |
| `traffic` | `reckless driving` | `drivers_license` |
| `weapons` | `carrying a concealed gun`, `carrying a firearm without a permit`, `armed robbery` | `firearms` |
| `default` | `trespassing`, `vandalism`, `disorderly conduct`, `harassment` | uncertainty notice |

### Case stages covered

| Stage | Scenarios | Notes |
|---|---|---|
| `arrest` | ~30 | Deadline + alert + consequence scenarios |
| `arraignment` | ~40 | Deadline + DUI + charge coverage |
| `pretrial` | 1 | immediateActions non-empty |
| `trial` | 1 | immediateActions non-empty |

### Background flags covered

| Flag | Tested values | Consequence verified |
|---|---|---|
| `citizenshipStatus` | `citizen`, `non_citizen`, omitted | `immigration` present/absent/uncertainty |
| `hasMinorChildren` | `true`, `false`, `null` | `custody` present/absent/uncertainty |
| `hasProfessionalLicense` | `true`, `false`, `null` | `employment` present/uncertainty |
| `hasHousingAssistance` | `true`, `false`, `null` | `housing` present/absent/uncertainty |
| `supervisionStatus` | `parole`, `probation`, `none`, omitted | `supervision_revocation` present/absent/uncertainty |

---

## What each priority group tests

### Priority 1 — Deadline accuracy (P1-01 through P1-97)
- **Mapped jurisdictions (CA, TX, NY, FL, IL, PA, WA, OH, GA, AZ, NJ, MI, NC, VA, CO, MN, MO, WI, MD, TN, IN, SC, KY, AL, LA, OR, OK, NV, CT):** Outside Arizona, each arraignment deadline string matches the constant in `jurisdictionRules` exactly (substring match).  Weekend caveat in CA is specifically tested (`'72 hours'`).
- **Mapped jurisdictions:** Discovery and preliminary hearing deadlines are present at arraignment stage.
- **Mapped jurisdictions:** No deadline has `isEstimate: true` — the engine should treat mapped rules as authoritative.
- **Unmapped states (OR, NV, MT):** At least one deadline has `isEstimate: true`, and the `Jurisdiction-Specific Deadlines` uncertainty notice fires.
- **DUI × CA:** `immediateActions` contains the DMV hearing window text, including the `'10 days'` window.
- **Federal:** Arraignment deadline timeframe contains `'Without unnecessary delay'`.

### Priority 2 — Collateral consequences (P2-01 through P2-26)
- **Flag-driven consequences:** Each `CaseData` flag (`citizenshipStatus`, `hasMinorChildren`, `hasProfessionalLicense`, `hasHousingAssistance`, `supervisionStatus`) is individually toggled to confirm the consequence category appears when the flag is set and is absent when it is not.
- **Charge-specific consequences:** Each entry in `CHARGE_CONSEQUENCE_MAP` is exercised at least once with a representative charge string.  DUI → `drivers_license`, domestic → `firearms` (Lautenberg), weapons → `firearms` (felony prohibition), fraud → `employment`, burglary → `housing`, traffic → `drivers_license`, theft → `background_check`, drug → `benefits`, assault → `firearms`.
- **Combined scenarios:** Multiple flags set simultaneously confirm that all expected categories are present and none are deduplicated incorrectly.

### Priority 3 — Critical alerts and charge coverage (P3-01 through P3-35)
- **Arraignment deadline alert:** `arrest + detained` triggers the arraignment deadline text in `criticalAlerts` for CA, NY, and an unmapped state.
- **Public defender prompt:** `hasAttorney=false + arrest/arraignment` triggers a `'public defender'` keyword in `criticalAlerts`.
- **Right to silence:** `arrest` stage includes right to silence in `criticalAlerts`.
- **Default charge bucket:** Charges that don't match any keyword group (trespassing, vandalism, disorderly conduct, harassment) fire the `'Charge-Specific Guidance Not Available'` uncertainty notice and still produce non-empty `immediateActions`.
- **All keyword groups:** Each of the 9 mapped charge groups (`dui`, `assault`, `drug`, `theft`, `domestic`, `fraud`, `burglary`, `traffic`, `weapons`) and multiple secondary keyword samples produce non-empty `immediateActions` and at least one collateral consequence.
- **Missing background fields:** Each nullable background field omitted or set to `null` fires the corresponding uncertainty area (`Probation / Parole Status`, `Immigration Consequences`, `Minor Children / Custody Risk`, `Professional License`, `Public / Subsidized Housing`).

### Priority 4 — Multi-charge array inputs (MC-01 through MC-06)
- **Same-category pairs:** `MC-03` (`unlawful firearm possession + assault` → `firearms`) and `MC-04` (`dui + reckless driving` → `drivers_license`) confirm that multi-charge arrays where both charges map to the same consequence category work correctly.
- **Cross-category pairs (currently failing):** `MC-01`, `MC-02`, `MC-05`, `MC-06` assert the correct behaviour — both charge types' consequence categories must appear — and expose the engine's single-chargeType gap.  These scenarios serve as the regression harness for the eventual fix.

---

## Rule-change regression detection

### How the feedback loop works

The P1 deadline scenarios are the **authoritative source of truth** for what the engine should output for each mapped jurisdiction.  Each scenario's `deadlineTimeframeKeywords` is a verbatim substring of the corresponding `jurisdictionRules` constant in `server/services/guidance-engine.ts`.

This means:

> **Changing a `jurisdictionRules` value MUST cause the corresponding P1 scenario to fail.**

For example, if `jurisdictionRules.IL.arraignmentDeadline` is updated from `"Within 48 hours"` to `"Within 24 hours"`, scenario `P1-23` (which asserts `deadlineTimeframeKeywords: ['48 hours']`) will fail immediately on the next `npx vitest run`.  The failure surfaces the discrepancy before it reaches users.

### Canary tests

`tests/evals-harness.test.ts` contains a dedicated `describe('Canary — P1 deadline scenarios catch rule-constant changes', ...)` block that guards all 14 mapped jurisdictions:

| Canary test | Jurisdiction | Canonical keyword | Corresponding P1 scenario |
|---|---|---|---|
| IL arraignment keyword present | IL | `"48 hours"` | P1-23 |
| IL arraignment sensitivity (wrong keyword absent) | IL | `"24 hours"` must be absent alone | P1-23 |
| NY arraignment keyword present | NY | `"24 hours"` | P1-07 |
| CA arraignment keyword present | CA | `"48 hours"` | P1-01 |
| TX arraignment keyword present | TX | `"48 hours"` | P1-05 |
| FL arraignment keyword present | FL | `"24 hours"` | P1-09 |
| PA arraignment keyword present | PA | `"72 hours"` | P1-26 |
| WA arraignment keyword present | WA | `"72 hours"` | P1-29 |
| OH arraignment keyword present | OH | `"48 hours"` | P1-32 |
| GA arraignment keyword present | GA | `"48 hours"` | P1-35 |
| AZ initial appearance, preliminary hearing and arraignment have distinct triggers | AZ | 24 hours from arrest if held, conditional felony complaint and filing intervals | P1-38 |
| NJ arraignment keyword present | NJ | `"72 hours"` | P1-41 |
| MI arraignment keyword present | MI | `"48 hours"` | P1-44 |
| NC arraignment keyword present | NC | `"96 hours"` | P1-47 |
| VA arraignment keyword present | VA | `"72 hours"` | P1-50 |

These canary tests fail alongside the matching P1 scenario whenever the rule constant changes, making the regression doubly visible in CI output.

### Procedure when updating a `jurisdictionRules` value

1. Update the constant in `server/services/guidance-engine.ts`.
2. Run `npx vitest run tests/evals-harness.test.ts`.
3. Failing P1 scenarios identify every scenario whose `deadlineTimeframeKeywords` no longer matches — update those keywords to the new string.
4. Update the corresponding canary assertion's `canonicalKeyword` value in the canary block.
5. Obtain attorney review of the updated rule text.
6. Re-run `npx vitest run` to confirm all scenarios pass before merging.

### Why the scenarios are the source of truth (not the rule constants)

The scenarios were written by engineers reading the rule constants, but they will be reviewed by attorneys before launch.  After attorney review, the scenario expected values become the canonical statement of correct behaviour.  If a rule constant ever diverges from a scenario expected value, the *scenario* (attorney-reviewed) wins — the rule constant must be corrected and the attorney re-consulted.

---

## Known gaps

### Jurisdictions not individually covered
- 36 of 50 states plus DC and territories are covered only by the shared "unmapped state" code path.  The harness verifies the `isEstimate` flag and uncertainty notice fire, but does not verify the *actual deadline text* for those states because the engine uses `federal` defaults.
- **Recommended follow-up:** Expand `jurisdictionRules` for additional states beyond the current 19 mapped (CA, TX, NY, FL, IL, PA, WA, OH, GA, AZ, NJ, MI, NC, VA, CO, MN, MO, WI, MD) and add deadline-accuracy scenarios for each.

### Case stages not fully exercised
- `pretrial` and `trial` stages are each covered by a single "non-empty `immediateActions`" scenario.  The deadline logic for those stages (discovery and trial deadlines) is not individually verified per jurisdiction.

### Multi-charge input (fixed 2026-07-31)

Six Priority 4 scenarios (`MC-01` through `MC-06` in `tests/fixtures/evals-scenarios.ts`) were added to exercise multi-charge array inputs.  All six now pass.

**Root cause (now resolved):** `generateEnhancedGuidance()` previously joined the `charges` array into a single string and called `identifyChargeType()` once.  That function returned on the first keyword match, so only one charge type's consequences were ever looked up — silently dropping consequences for the second or third charge.

**Fix applied:** `generateEnhancedGuidance()` now calls `identifyChargeType()` for every element of the `charges` array individually, deduplicates the resulting type list, and passes the full list to `buildCollateralConsequences()`.  That function iterates over every type and merges items by `category` (deduplicating).  `buildUncertainties()` fires the "Charge-Specific Guidance Not Available" notice only when **all** charge types fall into the default bucket.

**Scenarios verified:**

| Scenario | Input charges | Required categories | Status |
|---|---|---|---|
| MC-01 | `['drug possession', 'carrying a concealed weapon']` | `benefits`, `firearms` | ✓ passes |
| MC-02 | `['domestic violence', 'drug possession']` | `firearms`, `benefits` | ✓ passes |
| MC-03 | `['unlawful possession of a firearm', 'assault']` | `firearms` | ✓ passes |
| MC-04 | `['dui', 'reckless driving']` | `drivers_license` | ✓ passes |
| MC-05 | `['wire fraud', 'theft']` | `employment`, `background_check` | ✓ passes |
| MC-06 | `['burglary', 'drug possession']` | `housing`, `benefits` | ✓ passes |

**Relevant files:**
- `server/services/guidance-engine.ts` — `generateEnhancedGuidance()`, `buildCollateralConsequences()`, `buildUncertainties()`
- `tests/fixtures/evals-scenarios.ts` — `p4MultiChargeScenarios` array (MC-01 through MC-06)

### Firearm consequence for misdemeanor assault
- P2-14 confirms `assault` → `firearms` consequence appears, but the engine's `CHARGE_CONSEQUENCE_MAP.assault` applies to "certain assault convictions — particularly felonies or offenses involving domestic partners."  The harness does not verify the consequence text distinguishes between felony and misdemeanor assault paths.

### Attorney review status

> **⚠️ Attorney review is pending for all states, including AZ, NJ, MI, NC, and VA.**  The table below documents an engineer-led primary-source research pass (July 2026) that verified deadline values against official statute and court-rule texts.  This is not a substitute for review by a licensed attorney.  Passing eval scenarios confirm only that the engine faithfully executes its own constants; they do **not** confirm legal accuracy.

#### Engineer primary-source research pass — July 2026 (AZ, NJ, MI, NC, VA)

| State | Date | Findings | Status |
|---|---|---|---|
| AZ | 2026-12 | The [Arizona courts chart](https://www.azcourts.gov/Portals/0/27/TimeStandards/Criminal%20Felony_9.4.2025.pdf) distinguishes initial appearance from arraignment. [Rule 5.1](https://govt.westlaw.com/azrules/Document/N21B05680C30911ED96AD96B995216319) controls the conditional preliminary hearing interval. [Rule 14.2](https://govt.westlaw.com/azrules/Document/N5828FB505C0911E5B20B93FD2464DF90) counts from filing, subject to exceptions. The disclosure scenario checks the court order and Rule 15.1 reference without assuming a specific court. | Attorney review pending |
| NJ | 2026-07 | N.J. Ct. R. 3:4-3(a): 20-day preliminary hearing confirmed. Discovery technically triggered by indictment return (N.J. Ct. R. 3:13-3(b)), not arraignment — string clarified to "after indictment/arraignment." No change to time values. | Engineer-verified; **attorney review pending** |
| MI | 2026-07 | MCL § 766.4: 14-day preliminary examination confirmed. MCR 6.201(B) discovery is *request-triggered* (21 days after defense request), not a fixed post-arraignment deadline — note added to string; no change to time value. | Engineer-verified; **attorney review pending** |
| NC | 2026-07 | N.C. Gen. Stat. § 15A-606(c): statute specifies **15 working days** (not calendar days) for in-custody defendants — corrected from prior "15 days if in custody." Discovery under § 15A-902 is request-triggered; note added. | Corrected; **attorney review pending** |
| VA | 2026-07 | Va. Sup. Ct. Rule 3A:5(c): 10-day in-custody preliminary hearing confirmed. Va. Sup. Ct. R. 3A:11 discovery is motion-based (no mandatory post-arraignment deadline) — note added; no change to time value. | Engineer-verified; **attorney review pending** |

#### Engineer primary-source research pass — July 2026 (MA, TN, IN, SC, KY, AL, LA, OR, OK, NV, CT)

| State | Date | Findings | Status |
|---|---|---|---|
| MA | 2026-07 | Mass. R. Crim. P. 14(a)(1)(A): **automatic disclosure** — prosecution must provide most discoverable materials without a defense request. Timing tracks first pretrial conference (~21 days District Court, ~28 days Superior Court). Prior "30 days after arraignment" was a generic placeholder; string corrected to "Within 21–28 days of arraignment" with citation. Remains in `PROCEDURAL_DEADLINE_ESTIMATE_JURISDICTIONS` until `preliminaryHearing` is also cited. | Corrected; **attorney review pending** |
| TN | 2026-07 | Tenn. R. Crim. P. 16: **request-triggered** — defendant must serve a written request to initiate discovery; no automatic post-arraignment deadline. String already accurate ("Upon request"); source citation comment added inline. | Engineer-verified; **attorney review pending** |
| IN | 2026-07 | Ind. Code § 35-36-1: discovery is **court-ordered by motion** — defense must file a motion; no fixed automatic post-arraignment deadline. String corrected from bare "30 days" to "30 days after arraignment (approximate; Ind. Code § 35-36-1 — court-ordered by motion)." | Corrected; **attorney review pending** |
| SC | 2026-07 | SC Rule 5(a)(2) SCRCrimP: **request-triggered** — prosecution's disclosure obligation activated by defendant's written demand; 30-day response window follows demand. String already accurate ("Within 30 days of written demand"); citation comment added inline. | Engineer-verified; **attorney review pending** |
| KY | 2026-07 | Ky. RCr 7.24: **request-triggered** — defendant must serve a written demand; no fixed automatic post-arraignment deadline. String corrected from bare "30 days" to "30 days after arraignment (approximate; Ky. RCr 7.24 — request-triggered)." | Corrected; **attorney review pending** |
| AL | 2026-07 | Ala. R. Crim. P. 16.1: **request-triggered** — prosecution must disclose within 14 days of defendant's written request. String already accurate ("Within 14 days of written request"); citation comment added inline. | Engineer-verified; **attorney review pending** |
| LA | 2026-07 | La. Code Crim. Proc. Ann. Art. 716–723: **motion-triggered** — defendant must file a motion for discovery; prosecution has no automatic disclosure obligation. String corrected from bare "30 days" to "30 days after arraignment (approximate; La. Code Crim. Proc. Ann. Art. 716 — motion-triggered)." Remains in `PROCEDURAL_DEADLINE_ESTIMATE_JURISDICTIONS`. | Corrected; **attorney review pending** |
| OR | 2026-07 | ORS § 135.815: **automatic disclosure** — prosecution must disclose listed items without a defense request; statute says "as soon as practicable" with no fixed post-arraignment day limit. String corrected from bare "30 days" to "30 days after arraignment (approximate; ORS § 135.815 — automatic disclosure)." | Corrected; **attorney review pending** |
| OK | 2026-07 | Okla. Stat. tit. 22 § 2002(A): **request-triggered** — defendant must file a written request; no automatic post-arraignment disclosure. String corrected from bare "30 days" to "30 days after arraignment (approximate; Okla. Stat. tit. 22 § 2002(A) — request-triggered)." Remains in `PROCEDURAL_DEADLINE_ESTIMATE_JURISDICTIONS`. | Corrected; **attorney review pending** |
| NV | 2026-07 | NRS § 174.234: **mandatory automatic disclosure** — prosecution must provide listed items without request; statute says "as soon as practicable" with no fixed post-arraignment day limit. String corrected from bare "30 days" to "30 days after arraignment (approximate; NRS § 174.234 — mandatory automatic disclosure)." | Corrected; **attorney review pending** |
| CT | 2026-07 | Conn. Prac. Book § 40-11(a): **automatic disclosure** — prosecution must disclose listed items without a defense request; within 3 business days of arraignment for in-custody defendants, or at/before arraignment if released. Prior "30 days after arraignment" was materially inaccurate. String corrected to "Within 3 business days of arraignment for in-custody defendants; at or before arraignment if released." P1-97 scenario keyword updated from '30 days' to '3 business days'. Remains in `PROCEDURAL_DEADLINE_ESTIMATE_JURISDICTIONS` until `preliminaryHearing` is also cited. | Corrected; **attorney review pending** |

All other mapped states (CA, TX, NY, FL, IL, PA, WA, OH, GA, CO, MN, MO, WI, MD, federal) have had **no** primary-source research pass for the supplemental fields (`preliminaryHearing`, `discoveryDeadline`).  Passing scenarios confirm internal consistency only.

---

## How to run

```bash
# Run evals only
npx vitest run tests/evals-harness.test.ts

# Run full test suite (evals included automatically)
npx vitest run
```

No additional configuration or dependencies are required.  The harness uses only `vitest` and the existing `generateEnhancedGuidance` export.
