import { describe, expect, it } from 'vitest';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { findPaperwork, PaperworkSummary } from '../client/src/components/legal/paperwork-picker';
import { GuidancePrintPlan } from '../client/src/components/legal/guidance-print-plan';
import { normalizeGuidance } from '../shared/guidance-view-model';
import { buildGuidanceChatSummary } from '../shared/guidance-chat-summary';
import { criminalCharges } from '../shared/criminal-charges';
import { canReference, paperworkNote, supportsReference } from '../shared/paperwork-reference';

describe('paperwork identification without factual inference', () => {
  it.each([
    ['NY', 'N.Y. Penal Law § 120.10', 'NY-120.10'],
    ['NY', 'PL 120.10 [2]', 'NY-120.10(2)'],
    ['NY', 'assault in the 1st degree', 'NY-120.10'],
    ['NY', 'Agresión en primer grado', 'NY-120.10'],
    ['NY', '一级袭击罪', 'NY-120.10'],
    ['TX', 'Tex. Penal Code §28.03 (A) (1)', 'TX-28.03(a)(1)'],
    ['TX', 'PC 28.03', 'TX-28.03'],
    ['TX', 'criminal mischief', 'TX-28.03'],
    ['TX', 'Daños a la propiedad', 'TX-28.03'],
    ['TX', '刑事毁坏财物罪', 'TX-28.03'],
  ])('matches %s %s only as a reference', (state, text, expected) => {
    expect(findPaperwork(state, text)).toBe(expected);
  });

  it.each(['28.030', '28.03(a)(10)', '28.03(a)(2)', '28.03(f)', '120.100', '120.10(5)',
    '120.11', '120.1', 'assault', 'property damage', '§ 120.10 more text', '28.03(a)(1) names',
    'TX 120.10', 'NY PL 28.03', '120.10(1) or (2)', 'tx-pc-28-03-worship-damage'])(
    'never promotes %s to an inferred identity', query => {
      for (const state of ['NY', 'TX', 'AZ']) expect(findPaperwork(state, query)).toBeUndefined();
    });

  it('requires current evidence for the family and the requested scope', () => {
    expect(canReference('NY-120.10','NY',['ny-assault-with-deadly-weapon'])).toBe(false);
    expect(canReference('TX-28.03(a)(1)','TX',['tx-pc-28-03-atm-tamper'])).toBe(false);
    expect(canReference('TX-28.03(a)(1)','TX',['tx-pc-28-03-worship-damage'])).toBe(true);
    expect(canReference('TX-28.03','TX',[])).toBe(false);
  });

  it('checks the Texas comparison group against catalog codes, including neighboring grounds', () => {
    const rows = criminalCharges.filter(row => row.jurisdiction === 'TX');
    const inGroup = rows.filter(row => supportsReference('TX-28.03(a)(1)', row.id));
    expect(inGroup).toHaveLength(35);
    expect(inGroup).toEqual(rows.filter(row => row.code === '28.03(a)(1)'));
  });

  it('keeps the questions tied to the printed NY subdivision', () => {
    ['dangerous instrument', 'disfigurement', 'depraved indifference', 'nonparticipant'].forEach((topic, i) => {
      const question = paperworkNote({ jurisdiction: 'NY', charges: '', paperworkReference: 'NY-120.10(' + (i+1) + ')' }, 'en')!.at(-1);
      expect(question).toContain(topic);
      if (i) expect(question).not.toMatch(/weapon|dangerous instrument/);
    });
  });

  it('does not resurrect a stale, provider-authored or conflicting reference', () => {
    const raw = { caseData: { jurisdiction:'NY', charges:'', paperworkReference:'NY-120.10(3)' } };
    for (const override of [{ charges: 'other' }, { jurisdiction: 'TX' }, { paperworkReference: undefined }]) {
      expect(normalizeGuidance(raw, override).caseData.paperworkReference).toBeUndefined();
    }
    expect(normalizeGuidance({ ...raw, chargeClassifications: [{id:'another'}] }).caseData.paperworkReference).toBeUndefined();
  });

  for (const ref of ['NY-120.10','NY-120.10(1)','NY-120.10(2)','NY-120.10(3)','NY-120.10(4)','TX-28.03','TX-28.03(a)(1)']) {
    for (const lang of ['en','es','zh']) it('preserves scope and uncertainty in ' + lang + ' for ' + ref, () => {
      const data = { jurisdiction: ref.slice(0,2), charges:'', paperworkReference: ref };
      const results = ['rule-based','claude-ai'].map(generatedBy => {
        const plan = normalizeGuidance(JSON.parse(JSON.stringify({ caseData: data, generatedBy, overview:'Synthetic overview.' })));
        const note = paperworkNote(plan.caseData, lang)!;
        for (const output of [
          renderToStaticMarkup(createElement(PaperworkSummary, { guidance: plan, language: lang })),
          buildGuidanceChatSummary(plan, lang),
          renderToStaticMarkup(createElement(GuidancePrintPlan, { guidance: plan, language: lang })),
        ]) {
          expect(output).toContain(ref.slice(3));
          expect(output).toContain({en:'still unconfirmed',es:'por confirmar',zh:'仍待确认'}[lang]);
          expect(output).not.toMatch(/up to 20 years|place of worship|28\.03\(f\)|state jail felony/i);
          for (const line of note) expect(output).toContain(line);
        }
        return note;
      });
      expect(results[0]).toEqual(results[1]);
    });
  }
});
