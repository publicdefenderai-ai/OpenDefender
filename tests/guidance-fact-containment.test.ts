import { normalizeGuidance } from '../shared/guidance-view-model';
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
vi.mock('../server/storage', () => ({ storage: { getStatutes: async (state: string) => [{citation: state === 'CA' ? 'Cal. Penal Code § 242' : '18 USC § 999'}] } }));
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

describe('confirmed facts survive normalization and validation', () => {
  it('treats missing and normalized empty codes alike without accepting an invented code', async () => {
    const charges = ['al-vehicular-homicide'];
    const classified = classifyChargesForGuidance(charges);
    expect(classified[0].code).toBeUndefined();
    const normalized = normalizeGuidance({ chargeClassifications: classified });
    expect(normalized.chargeClassifications[0].code).toBe('');
    const context = { jurisdiction: 'AL', charges };
    const check = (code: string) => validateLegalGuidance({
      chargeClassifications: [{ ...classified[0], code }]
    }, context, options);
    expect((await check('')).isValid).toBe(true);
    expect((await check('999')).isValid).toBe(false);
  });

  it('matches complete local shorthand but never a prefix, different code or unrelated federal section', async () => {
    for (const [overview, total, verified] of [
      ['California Penal Code § 242', 1, 1], ['Cal. Penal Code § 242.', 1, 1], ['§ 242', 1, 1], ['Section 242', 1, 1],
      ['§ 24', 1, 0], ['§ 242.1', 1, 0], ['§ 242(a)', 0, 0], ['Penal Code § 242',1,1],['18 U.S.C. 999',1,1], ['Section 504 plans',0,0], ['Tex. Penal Code § 242', 1, 0],
      ['§ 999', 1, 0], ['Section 8 housing support', 0, 0], ['Section 8 benefits', 0, 0],
    ] as const) {
      const result = await validateLegalGuidance({ overview }, ca, options);
      expect(result.validatedData, overview).toMatchObject({ citationsTotal: total, citationsVerified: verified });
    }
  });

  it('keeps hearing opportunities while withholding unsupported numbers', () => {
    const row = getChargeById('al-vehicular-homicide')!;
    const actions = publicCharge({ ...row, urgentActions: ['Request DMV hearing within 10 days', 'Request MVD hearing within 15 days','DOT hearing in 2 days','ALR hearing in 3 days','ADLRO hearing in 4 days'] }).urgentActions;
    expect(actions).toHaveLength(5);
    for (const [i, agency] of ['DMV', 'MVD','DOT','ALR','ADLRO'].entries()) {
      expect(actions[i]).toContain(agency + ' hearing');
      expect(actions[i]).toContain('deadline');
      expect(actions[i]).not.toMatch(/[0-9]/);
    }
  });

  it('uses exact same-state identities on restore when the state is missing', () => {
    for (const id of ['ny-assault-in-the-second-degree','tx-burglary-in-the-first-degree','ca-murder-in-the-first-degree','oh-sexual-assault-in-the-second-degree']) {
      const charge = getChargeById(id)!;
      expect(charge, id).toBeDefined();
      const plan = normalizeGuidance({caseData: { charges: id, jurisdiction: '' },
        chargeClassifications: [{ id, name: charge.name, classification: charge.category }]});
      expect(needsDegreeReselection(plan),id).toBe(false);
    }
    for (const charges of ['ny-made-up-in-the-first-degree', 'Second-degree assault']) {
      expect(needsDegreeReselection(normalizeGuidance({ caseData: { charges } }))).toBe(true);
    }
  });

  it.each(['es', 'zh-Hans'])('marks English rule fallbacks for %s', lang => {
    const row = getChargeById('al-disorderly-conduct')!;
    const explanation = getGuidanceChargeExplanation(row.name, row.jurisdiction, lang, row.id);
    expect(explanation).toMatchObject({ untranslated: true, translationDraft: false });
    expect(explanation?.plainSummary).toBe(explanation?.jurisdictionDetail?.keyRule);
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

  it('scores only structured evidence, including missing penalty coverage', async () => {
    const empty = await validateLegalGuidance({}, { jurisdiction: 'AZ', charges: [] }, options);
    expect(empty.confidenceScore).toBe(0);
    const partial = await validateLegalGuidance({ chargeClassifications: [correct] },
      { ...ca, charges: [...ca.charges, 'ca-pen-490-4-a-1'] }, options);
    expect(partial.validatedData.penaltiesTotal).toBe(2);
    expect(partial.confidenceScore).toBeLessThan(1);
    const bad = await validateLegalGuidance({ chargeClassifications: [correct], warnings: ['Up to 999 years in prison.'] }, ca, options);
    const exact = await validateLegalGuidance({ chargeClassifications: [correct] }, ca, options);
    expect(bad.isValid).toBe(exact.isValid);
    expect(bad.confidenceScore).toBe(exact.confidenceScore);
    expect(hasSentencingClaim('Up to 999 years in prison.')).toBe(true);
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
    'keeps grade diagnostics out of the structured confidence score (%s)', async overview => {
      const result = await validateLegalGuidance({ overview, chargeClassifications: [correct] }, ca, options);
      expect(hasUnsupportedGrade(overview)).toBe(true);
      expect(result.issues.some(issue => issue.type === 'grade_mismatch')).toBe(false);
      expect(result.confidenceScore).toBe(1);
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

import { referenceMatch } from '../shared/guidance-references';
import { hasProceduralClock, hasSentencingClaim, hasUnsupportedGrade } from '../shared/guidance-claims';

it('keeps authored descriptions and reviewed defenses for every selectable identity',()=>{
  const missing:string[]=[];
  for(const row of getSelectableCharges().filter(canOfferCharge)){
    const shown=publicCharge(row);
    if(row.description && !shown.description) missing.push(row.id);
    if(hasReviewedPenalty(row) && (row.description!==shown.description || row.descriptionEs!==shown.descriptionEs ||
        row.descriptionZh!==shown.descriptionZh || row.commonDefenses!==shown.commonDefenses ||
        row.urgentActions!==shown.urgentActions || row.specificRights!==shown.specificRights)) missing.push(row.id);
    if(row.id.endsWith('-recidivist-enhancement')){
      expect(shown.urgentActions.join(' '),row.id).toMatch(/lawyer|attorney/i);
      expect(shown.urgentActions.join(' ')).not.toMatch(/life in prison|15-year minimum/);
    }
  }
  expect(missing).toEqual([]);
});

it('distinguishes section navigation from subsection verification',()=>{
  expect(referenceMatch('California Penal Code § 242(a)','Cal. Penal Code § 242',true)).toBe('child');
  expect(referenceMatch('§ 242','Cal. Penal Code § 242(a)',true)).toBe('parent');
  expect(referenceMatch('§ 242(a)','Cal. Penal Code § 242(b)',true)).toBe('none');
  expect(referenceMatch('§ 242','18 USC § 242',true)).toBe('none');
});

it.each(['AZ','SC'])('scores the provider text independently of %s application timing',async jurisdiction=>{
  const input={jurisdiction,charges:jurisdiction==='AZ'?['az-aggravated-assault']:[],caseStage:'arrest',custodyStatus:'yes'};
  const actual=generateEnhancedGuidance(input);
  if(jurisdiction==='SC') expect(actual.criticalAlerts.join(' ')).toContain('10 days after notice');
  else expect(actual.deadlines.some(d=>d.timeframe.includes('10 days'))).toBe(true);
  const rulesResult=await validateLegalGuidance(actual,input,{...options,providerNarrative:null});
  expect(rulesResult.issues.some(i=>i.type==='timeline_issue')).toBe(false);
  const plan={overview:'Court appearance within 24 hours.',criticalAlerts:['Request a hearing within 10 days.']};
  const context={jurisdiction,charges:[]};
  for(const providerNarrative of [null,{overview:'Court notice'}]){
    const res=await validateLegalGuidance(plan,context,{...options,providerNarrative});
    expect(res.issues.some(i=>i.type==='timeline_issue')).toBe(false);
  }
  const unsafe=await validateLegalGuidance(plan,context,{...options,providerNarrative:plan});
  expect(hasProceduralClock(plan.overview)).toBe(true);
  expect(unsafe.issues.some(i=>i.type==='timeline_issue')).toBe(false);
});

it('never searches app-authored citations and distinguishes a known section from an unconfirmed subdivision', async()=>{
  const app=await validateLegalGuidance({overview:'Section 504'},ca,{...options,providerNarrative:null});
  expect(app.validatedData.citationsTotal).toBe(0);
  const child=await validateLegalGuidance({overview:'Cal. Penal Code § 242(a)',chargeClassifications:[correct]},ca,options);
  expect(child.issues.some(i=>i.severity==='info' && i.message.includes('subdivision'))).toBe(true);
  expect(child.confidenceScore).toBe(1);
});

it('bounds work for long numeric, whitespace and ideographic runs',()=>{
  for(const run of ['8',' ','一']){
    const text='court '+run.repeat(50000)+'!';
    expect(hasProceduralClock(text)).toBe(false);
    expect(hasSentencingClaim(text)).toBe(false);
  }
},2000);

it('retains domestic and weapons topics from the selected record without searching exclusions', () => {
  const firearms = (jurisdiction:string,id:string) => generateEnhancedGuidance({
    jurisdiction, charges:[id], caseStage:'arrest', custodyStatus:'released',
  }).collateralConsequences?.filter(item => item.category==='firearms');
  expect(firearms('CA','ca-pen-273-5-a')?.[0]?.consequence).toContain('domestic violence');
  expect(firearms('AZ','az-unlawful-carrying-of-weapon')?.[0]?.consequence).toContain('firearms');
  expect(firearms('CA','ca-petty-theft')).toHaveLength(0);
});
