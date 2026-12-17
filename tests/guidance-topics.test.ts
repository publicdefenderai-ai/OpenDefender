import { describe, expect, it, vi } from 'vitest';
import { getSelectableCharges, getChargeById } from '../shared/criminal-charges';
import { generateEnhancedGuidance } from '../server/services/guidance-engine';
import { selectedTopics, chargeTopic } from '../server/services/guidance-topics';
import { scopeGuidanceToSelectedCharges } from '../server/services/claude-guidance';
import { validateLegalGuidance } from '../server/services/legal-accuracy-validator';
import { selectionIsCurrent } from '../shared/guidance-availability';
import { normalizeGuidance } from '../shared/guidance-view-model';

vi.mock('../server/services/openlaws-client', () => ({ openLawsClient: {} }));
vi.mock('../server/services/case-law-validator', () => ({ caseLawValidator: {} }));
vi.mock('../server/services/cost-tracker', () => ({ recordAICost: vi.fn(), isRequestCostAcceptable: () => true }));
vi.mock('../server/storage', () => ({ storage: { getStatutes: async () => [] } }));
vi.mock('../server/services/operations-metrics', () => ({ recordProviderMetric: vi.fn() }));

const unrelated = [
  'fl-minor-in-possession',
  'fl-fs-817-568-fraudulent-use-or-possession-with-intent-to-use-personal-identification-information-of-a-deceased-individual-or-dissolved-business-entity',
  'fl-fs-817-568-fraudulent-creation-or-use-or-possession-with-intent-to-fraudulently-use-counterfeit-or-fictitious-personal-identification-information',
  'fl-fs-812-131-2-b-robbery',
  'fl-fs-812-135-2-c-robbery',
  'fl-fs-379-407-5-b-1-regulatory',
  'fl-fs-379-407-5-b-2-regulatory',
  'fl-fs-379-407-5-b-3-regulatory',
  'fl-fs-849-15-1-a-regulatory',
  'fl-fs-319-30-5-a-identifier',
  'fl-fs-319-30-5-b-identifier',
  'fl-fs-319-30-4-identifier',
  'fl-fs-322-212-1-a-license-document',
  'fl-fs-322-212-1-b-license-document',
  'fl-fs-322-212-1-c-license-document',
  'fl-fs-322-212-5-b-license-document',
  'fl-fs-322-32-1-license-document',
  'fl-fs-817-60-8-credit-card',
  'fl-fs-817-625-2-c-credit-card',
];
const base = { jurisdiction: 'FL', caseStage: 'arrest', custodyStatus: 'notInCustody' };
describe('topic and custody boundaries', () => {
  it.each(unrelated)('does not attach drug or weapons guidance to %s', id => {
    expect(getChargeById(id)?.jurisdiction).toBe('FL');
    expect(selectedTopics([id], 'FL').has('drug')).toBe(false);
    expect(selectedTopics([id], 'FL').has('weapons')).toBe(false);
    for (const language of ['en', 'es', 'zh']) {
      const result = generateEnhancedGuidance({ ...base, charges: [id], language });
      expect(result.collateralConsequences?.map(c => c.category)).not.toContain('benefits');
      expect(JSON.stringify(result)).not.toMatch(/in drug cases|carrying weapons|firearm permits|student aid|you have been arrested|being arrested|学生资助|ayuda federal estudiantil|en casos de drogas|porte de armas|携带武器的限制|在毒品案件中/i);
    }
  });

  it('checks the full selectable catalog and ignores arbitrary labels and unknown identifiers', () => {
    const rows = getSelectableCharges();
    expect(new Set(rows.map(row => row.jurisdiction)).size).toBeGreaterThanOrEqual(50);
    const empty = new Set<string>();
    const leaked = rows.filter(row => selectionIsCurrent({
      caseData: { ...base, jurisdiction: row.jurisdiction, charges: row.id, hasAttorney: null },
      chargeClassifications: [{ id: row.id, name: row.name, classification: row.category }],
    }, empty));
    expect(leaked).toEqual([]);
    const unsafe = rows.filter(row => /minor-in-possession$/.test(row.id) && chargeTopic(row) === 'drug');
    expect(unsafe).toEqual([]);
    for (const jurisdiction of new Set(rows.map(row => row.jurisdiction))) {
      expect([...selectedTopics(['possession of a permit', 'unarmed', 'no deadly weapon', 'unknown-drug-possession'], jurisdiction)]).toEqual(['default']);
      const plan = normalizeGuidance({ caseData: { jurisdiction, charges: 'former-id' }, chargeClassifications: [{ id: 'former-id', name: 'old' }] });
      expect(selectionIsCurrent(plan, new Set())).toBe(false);
    }
  });

  it('preserves distinct affirmative topics in either order and rejects cross-state identities', () => {
    const ids = ['ca-grand-theft-firearm-487-d2', 'ca-hsc-11377-a'];
    for (const charges of [ids, [...ids].reverse()]) {
      expect(selectedTopics(charges, 'California')).toEqual(new Set(['drug', 'weapons']));
      expect(selectedTopics(charges, 'FL')).toEqual(new Set(['default']));
      const result = generateEnhancedGuidance({ ...base, jurisdiction: 'CA', charges });
      expect(result.collateralConsequences?.map(c => c.category)).toEqual(expect.arrayContaining(['benefits', 'firearms']));
      expect(JSON.stringify(result)).toContain('A drug conviction alone does not automatically');
    }
  });

  it.each([
    ['en', 'The charge involves illegal drugs.', 'The charge alleges you carried a firearm.'],
    ['es', 'El cargo implica drogas ilegales.', 'La acusación alega que portaba un arma de fuego.'],
    ['zh', '这项指控涉及非法毒品。', '指控称您携带了枪支。'],
  ])('rejects unrelated claims and associated advice in %s', async (language, drug, gun) => {
    for (const [id, claim] of [['fl-fs-817-60-8-credit-card', drug], ['fl-fs-812-135-2-c-robbery', gun]]) {
      const input = { ...base, charges: [id], language };
      const response = { overview: 'Safe. ' + claim, collateralConsequences: [{ consequence: claim, actionNote: 'Unrelated', timing: 'Now' }] };
      const clean = scopeGuidanceToSelectedCharges(response, input);
      expect(clean.overview).toBe('Safe.');
      expect(clean.collateralConsequences).toEqual([]);
      const report = await validateLegalGuidance(response, input, { includeExternalSources: false });
      expect(report.isValid).toBe(false);
      expect(report.issues.some(item => item.type === 'topic_mismatch')).toBe(true);
    }
  });
});

it.each(['notInCustody', 'no', 'notArrested'])('separates %s from arrest or release history', custodyStatus => {
  const input = { ...base, charges: ['az-aggravated-assault'], jurisdiction: 'AZ', custodyStatus };
  const rules = generateEnhancedGuidance(input);
  expect(rules.timeline.some(row => row.completed)).toBe(false);
  expect(rules.deadlines.map(item => item.timeframe).join(' ')).toMatch(/20 days.*30 days/);
  for (const overview of ['You were arrested.', 'You were not arrested.', 'Usted fue arrestado.', '您已获释。']) {
    expect(scopeGuidanceToSelectedCharges({ overview }, input).overview).not.toContain(overview);
  }
});
