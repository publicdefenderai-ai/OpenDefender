import { arizonaAssaultPenalty } from '../shared/arizona-assault';
import { describe, expect, it, vi } from 'vitest';
import { classifyChargesForGuidance, getChargeById, getSelectableCharges, getVerifiedCitation, hasReviewedPenalty, publicCharge } from '../shared/criminal-charges';
import { getGuidanceChargeExplanation } from '../shared/charge-explanations';
import { canOfferCharge, needsDegreeReselection } from '../shared/guidance-fact-policy';
import { normalizeChatPlan } from '../shared/guidance-chat-summary';
import { generateEnhancedGuidance } from '../server/services/guidance-engine';
import { validateLegalGuidance } from '../server/services/legal-accuracy-validator';

vi.mock('../server/services/openlaws-client', () => ({ openLawsClient: {} }));
vi.mock('../server/services/case-law-validator', () => ({ caseLawValidator: {} }));
vi.mock('../server/storage', () => ({ storage: { getStatutes: async () => [] } }));
vi.mock('../server/services/operations-metrics', () => ({ recordProviderMetric: vi.fn() }));

const options = { includeExternalSources: false };
const ca = { jurisdiction: 'CA', charges: ['ca-hsc-11377-a'] };
const [correct] = classifyChargesForGuidance(ca.charges);
describe('public charge facts', () => {
  it('holds unsupported degrees, including the mismatched theft references, across lookups and restored chat IDs', () => {
    for (const id of ['wa-grand-theft-in-the-first-degree', 'wa-grand-theft-in-the-second-degree',
      'al-murder-in-the-first-degree', 'ri-assault-in-the-first-degree', 'wv-assault-in-the-first-degree']) {
      const row = getChargeById(id)!;
      expect(row, id).toBeDefined();
      expect(canOfferCharge(row)).toBe(false);
      expect(classifyChargesForGuidance([id])).toEqual([]);
      expect(getGuidanceChargeExplanation(row.name, row.jurisdiction, 'en', id)).toBeNull();
      const plan = normalizeChatPlan({}, { jurisdiction: row.jurisdiction, charges: 'Saved label' }, [id]);
      expect(needsDegreeReselection(plan)).toBe(true);
    }
  });

  it('retains independently supported titles without borrowing the generic maximum', () => {
    for (const id of ['ny-assault-in-the-first-degree', 'md-assault-in-the-first-degree', 'wa-assault-in-the-first-degree']) {
      const row = getChargeById(id)!;
      expect(canOfferCharge(row)).toBe(true);
      expect(getVerifiedCitation(row)).toBeTruthy();
      const [actual] = classifyChargesForGuidance([id]);
      expect(actual).toMatchObject({ name: row.name, maxPenalty: '', verifiedCitation: getVerifiedCitation(row) });
      for (const lang of ['en', 'es', 'zh']) {
        const body = getGuidanceChargeExplanation(row.name, row.jurisdiction, lang, id);
        expect(JSON.stringify(body)).not.toMatch(/20 years|20 años|20年/);
      }
    }
  });

  it('never publishes an unsupported localized penalty or a synthesized code in the projected catalog', () => {
    const violations: string[] = [];
    const reviewed = new Set<string>();
    for (const row of getSelectableCharges().filter(canOfferCharge)) {
      const charge = publicCharge(row);
      if (hasReviewedPenalty(row)) {
        reviewed.add(row.jurisdiction);
        if (charge.maxPenalty !== row.maxPenalty) violations.push(row.id);
      } else if (charge.maxPenalty === arizonaAssaultPenalty.en) {
        expect(charge.maxPenaltyEs).toBe(arizonaAssaultPenalty.es);
        expect(charge.maxPenaltyZh).toBe(arizonaAssaultPenalty.zh);
      } else if (charge.maxPenalty || charge.maxPenaltyEs || charge.maxPenaltyZh) violations.push(row.id);
      if (!getVerifiedCitation(row) && (charge.code || charge.statuteCitations?.length)) violations.push(row.id);
    }
    expect(violations).toEqual([]);
    expect([...reviewed].sort()).toEqual(['CA', 'FL', 'OH', 'TX']);
  });

  it('does not join a different section via the name of an allegation', () => {
    const id = 'al-petty-theft';
    const row = getChargeById(id)!;
    const result = getGuidanceChargeExplanation(row.name, row.jurisdiction, 'en', id);
    expect(result?.jurisdictionDetail).toBeUndefined();
    expect(JSON.stringify(result)).not.toContain('13A-8-3');
  });
});

describe('local checks measure source matches', () => {
  it('requires exact ID, state, title, classification, citation and approved text', async () => {
    expect(correct.maxPenalty).toBeTruthy();
    const exact = await validateLegalGuidance({ chargeClassifications: [correct] }, ca, options);
    expect(exact.validatedData.penaltiesVerified).toBe(1);
    for (const change of [{ id: undefined }, { title: 'Other' }, { name: 'Other' }, { code: 'Other' },
      { classification: 'other' }, { verifiedCitation: 'Other' }, { maxPenalty: '' },
      { maxPenalty: correct.maxPenalty.slice(0, 10) }, { maxPenalty: 'Up to 999 years in prison.' }]) {
      const result = await validateLegalGuidance({ chargeClassifications: [{ ...correct, ...change }] }, ca, options);
      expect(result.validatedData.penaltiesVerified).toBe(0);
      expect(result.isValid).toBe(false);
      expect(result.confidenceScore).toBe(0);
    }
    for (const context of [{ ...ca, jurisdiction: 'TX' }, { ...ca, charges: ['ca-hsc-11377'] }]) {
      const result = await validateLegalGuidance({ chargeClassifications: [correct] }, context, options);
      expect(result.validatedData.chargesVerified).toBe(0);
      expect(result.validatedData.penaltiesVerified).toBe(0);
    }
  });

  it('cannot count an omitted penalty, empty input or unrelated narrative as a pass', async () => {
    const empty = await validateLegalGuidance({}, { jurisdiction: 'AZ', charges: [] }, options);
    expect(empty.confidenceScore).toBe(0);
    const partial = await validateLegalGuidance({ chargeClassifications: [correct] },
      { ...ca, charges: [...ca.charges, 'ca-pen-490-4-a-1'] }, options);
    expect(partial.validatedData.penaltiesTotal).toBe(2);
    expect(partial.confidenceScore).toBeLessThan(1);
    const bad = await validateLegalGuidance({ chargeClassifications: [correct], warnings: ['Up to 999 years in prison.'] }, ca, options);
    expect(bad.isValid).toBe(false);
    expect(bad.confidenceScore).toBe(0);
  });
});

it('does not use a default arrest clock for a released person, or borrow federal timing', () => {
  for (const jurisdiction of ['New York', 'NY', 'WA', 'federal', 'unknown']) {
    const result = generateEnhancedGuidance({ jurisdiction, charges: [], caseStage: 'arrest', custodyStatus: 'released' });
    expect(result.deadlines.length).toBeGreaterThan(0);
    expect(JSON.stringify(result)).not.toMatch(/daysFromNow|within \d+ (hours|days)|taken into custody and booked/i);
  }
});

describe('classification and custody are separate from the catalog counting tier', () => {
  it.each(['You have been charged with a **felony**.', 'Es un delito grave.', '属于重罪。'])(
    'flags a grade in prose even when the structured record is exact (%s)', async overview => {
      const result = await validateLegalGuidance({ overview, chargeClassifications: [correct] }, ca, options);
      expect(result.isValid).toBe(false);
      expect(result.issues.some(issue => issue.type === 'grade_mismatch')).toBe(true);
      expect(result.confidenceScore).toBe(0);
    },
  );

  it('distinguishes the petty theft exclusion from an actual firearm selection', () => {
    const run = (id: string, custodyStatus: string) => generateEnhancedGuidance({
      jurisdiction: 'CA', charges: [id], caseStage: 'arrest', custodyStatus,
    });
    for (const status of ['released', 'bail', 'notArrested']) {
      const plan = run('ca-petty-theft', status);
      expect(JSON.stringify(plan)).not.toMatch(/carrying weapons|weapons charge is pending|booking number|cellmates/i);
      expect(plan.avoidActions.join(' ')).not.toContain('§ 484');
    }
    const detained = run('ca-grand-theft-firearm-487-d2', 'detained');
    expect(JSON.stringify(detained.immediateActions)).toContain('carrying weapons');
    expect(JSON.stringify(detained.immediateActions)).toContain('booking number');
  });
});
