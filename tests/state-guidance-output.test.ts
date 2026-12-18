import { selectionIsCurrent, selectionNotice } from "../shared/guidance-availability";
import { readFileSync } from "node:fs";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, it, vi } from "vitest";
import { GuidancePrintPlan } from "../client/src/components/legal/guidance-print-plan";
import { buildPublicSourceCoverageInputs } from "../server/data/public-source-coverage";
import { AUTHORITY_BACKED_JURISDICTIONS, filterAuthorityBackedCharges } from "../server/services/authority-eligibility";
import { classifyChargesForGuidance, getChargesByJurisdiction, getVerifiedCitation } from "../shared/criminal-charges";
import { resolveGuidanceCharge } from "../shared/guidance-charge-resolution";
import { normalizeGuidance } from "../shared/guidance-view-model";
import { ohioChargesAreCurrent, ohioReselectionNotice } from "../shared/ohio-guidance-output";
import { isReviewedOhioChargeId } from "../shared/ohio-reviewed-identity";
import { CURRENT_PUBLIC_SOURCE_JURISDICTIONS } from "../shared/public-source-coverage";

// No database, freshness, or provider calls. The pure seed is a candidate
// inventory. A successful round trip is not independent evidence of the law.
vi.mock("../server/services/authority-source-database", () => ({}));
vi.mock("../server/services/california-source-database", () => ({}));
import { OHIO_CHAPTER_2903_PILOT_SOURCE_RECORDS } from "../server/data/ohio-chapter-2903-source";
const inputs = buildPublicSourceCoverageInputs();

// Independent expected labels for each supported language. Do not derive
// these from the renderer or collapse a conditional grade to the count tier.
const gradeLabels: Record<string, Record<string, string>> = {
  en: { felony: "Felony", misdemeanor: "Misdemeanor", infraction: "Infraction", violation: "Violation" },
  es: { felony: "Delito Grave", misdemeanor: "Delito Menor", infraction: "Infracción", violation: "Infracción" },
  zh: { felony: "重罪", misdemeanor: "轻罪", infraction: "违章", violation: "违法行为" },
};

it("keeps all public-source and authority-backed states in the review queue", () => {
  const checklist = readFileSync(new URL("../docs/state-guidance-verification.md", import.meta.url), "utf8");
  const tracked = [...checklist.matchAll(/^\| ([A-Z]{2}) \|/gm)].map(match => match[1]);
  for (const state of [...CURRENT_PUBLIC_SOURCE_JURISDICTIONS, ...AUTHORITY_BACKED_JURISDICTIONS]) {
    expect(tracked).toContain(state);
  }
  expect(new Set(tracked).size).toBe(tracked.length);
  expect(inputs.map(input => input.jurisdiction).sort()).toEqual([...CURRENT_PUBLIC_SOURCE_JURISDICTIONS].sort());
});

it.each(CURRENT_PUBLIC_SOURCE_JURISDICTIONS)("%s preserves candidate identities in saved guidance and print", jurisdiction => {
  const { seed } = inputs.find(input => input.jurisdiction === jurisdiction)!;
  const rows = getChargesByJurisdiction(jurisdiction);
  expect(rows.length).toBeGreaterThan(0);
  // Even a catalog row with a valid name must disappear without eligibility.
  expect(filterAuthorityBackedCharges(rows, new Set())).toEqual([]);
  const allowed = new Set(seed.selectableChargeIds);
  for (const row of rows.filter(row => !allowed.has(row.id))) {
    const plan = normalizeGuidance({
      caseData: { jurisdiction, charges: row.id }, overview: 'Retired narrative',
      chargeClassifications: [{ id: row.id, name: row.name, classification: row.category }],
    });
    expect(selectionIsCurrent(plan, allowed), row.id).toBe(false);
    for (const language of ['en', 'es', 'zh']) {
      const html = renderToStaticMarkup(React.createElement(GuidancePrintPlan, { guidance: plan, language, currentIds: allowed }));
      if (jurisdiction === 'FL') expect(html).toContain(selectionNotice(language));
      expect(html).not.toContain('Retired narrative');
    }
  }
  const candidates = filterAuthorityBackedCharges(rows, allowed);
  expect(candidates.map(row => row.id).sort()).toEqual([...allowed].sort());
  // A newly empty (or newly available) state needs an explicit change of
  // test scope. Never pass a positive state by iterating over zero IDs.
  if (jurisdiction === "GA") {
    expect(candidates).toEqual([]);
    expect(readFileSync(new URL("../docs/state-guidance-verification.md", import.meta.url), "utf8")).toContain("| GA | 0 |");
    return;
  }
  // Vitest may include an offline pilot receipt. Exercise those IDs separately
  // without making the baseline depend on wall time or implying live eligibility.
  const pilot = new Set<string>(OHIO_CHAPTER_2903_PILOT_SOURCE_RECORDS.map(r => r.chargeId));
  let pilotCount = 0;
  let restored = 0;
  const problems: string[] = [];
  for (const row of candidates) {
    const classified = classifyChargesForGuidance([row.id]);
    // Historical Ohio seed IDs can survive offline accounting. They cannot
    // provide a current guidance identity (see ohio-common-authority-boundary).
    if (jurisdiction === "OH" && !isReviewedOhioChargeId(row.id)) {
      if (classified.length) problems.push(row.id + " should be withheld");
      const saved = JSON.parse(JSON.stringify({
        caseData: { jurisdiction, charges: row.id }, overview: "Historical case details",
        chargeClassifications: [{ id: row.id, name: row.name, classification: row.category }],
      }));
      const plan = normalizeGuidance(saved);
      expect(ohioChargesAreCurrent(plan, allowed)).toBe(false);
      for (const language of ["en", "es", "zh"]) {
        const html = renderToStaticMarkup(React.createElement(GuidancePrintPlan, { guidance: plan, language }));
        expect(html).toContain(ohioReselectionNotice(language));
        expect(html).not.toContain("Historical case details");
      }
      continue;
    }
    const caseData = { jurisdiction, charges: row.id, caseStage: "arrest", custodyStatus: "released" };
    const saved = JSON.stringify({ caseData, chargeClassifications: classified });
    const plan = normalizeGuidance(JSON.parse(saved));
    const [item] = plan.chargeClassifications;
    const citation = getVerifiedCitation(row);
    if (plan.chargeClassifications.length !== 1 || item.id !== row.id ||
        item.name !== row.name || item.classification !== row.category ||
        item.verifiedCitation !== citation || item.code !== (citation ?? "") ||
        plan.caseData.charges !== row.id || plan.caseData.jurisdiction !== jurisdiction ||
        plan.caseData.custodyStatus !== caseData.custodyStatus || plan.caseData.caseStage !== caseData.caseStage) {
      problems.push(row.id + " changed during classification or restoration");
      continue;
    }
    const resolved = resolveGuidanceCharge(item, plan.caseData.jurisdiction);
    if (resolved?.id !== row.id || resolved.jurisdiction !== jurisdiction) {
      problems.push(row.id + " resolved to a different or missing charge");
      continue;
    }
    if (jurisdiction === "OH" && pilot.has(row.id)) pilotCount++;
    else restored++;
    const ohioVerified = jurisdiction === "OH" && ohioChargesAreCurrent(plan, allowed);
    if (jurisdiction === "OH") {
      if (!ohioVerified || ohioChargesAreCurrent(plan, new Set())) problems.push(row.id + " wrong Ohio gate");
      const pending = renderToStaticMarkup(React.createElement(GuidancePrintPlan, { guidance: plan }));
      if (!pending.includes(ohioReselectionNotice("en"))) problems.push(row.id + " missing Ohio print hold");
    }
    // Exercise the default print component with synthetic eligibility.
    // Browser layout, translated details and the downloaded PDF need their own run.
    for (const language of ["en", "es", "zh"]) {
      const html = renderToStaticMarkup(React.createElement(GuidancePrintPlan, {
        guidance: plan, language, ohioVerified, currentIds: allowed,
      }));
      const grades = row.categories?.length ? row.categories : [row.category];
      const expected = grades.map(grade => gradeLabels[language][grade] ?? grade).join(" / ");
      const end = citation ? ', ' : '</li>';
      if (!html.includes("<strong>" + renderToStaticMarkup(row.name) + "</strong> · " + expected + end) ||
          (citation && !html.includes(renderToStaticMarkup(citation)))) {
        problems.push(row.id + " missing title or citation in " + language + " print");
      }
    }
  }
  if (jurisdiction === "OH") expect([0, 19]).toContain(pilotCount);
  expect(problems).toEqual([]);
  const checklist = readFileSync(new URL("../docs/state-guidance-verification.md", import.meta.url), "utf8");
  const row = checklist.split("\n").find(line => line.startsWith("| " + jurisdiction + " |"));
  expect(row?.split("|")[2].trim().replaceAll(",", "")).toBe(String(restored));
  expect(restored).toBeGreaterThan(0);
});
