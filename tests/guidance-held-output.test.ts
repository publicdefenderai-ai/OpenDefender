import {expect, it} from 'vitest';
import {buildGuidanceChatSummary, normalizeChatPlan} from '../shared/guidance-chat-summary';
import {normalizeGuidance} from '../shared/guidance-view-model';
import {newYorkPlaceholderNotice, NewYorkPlaceholderConfirmationError, NY_CHARGE_IDS_REQUIRING_RESELECTION as held} from '../shared/new-york-placeholder-hold';
import {ohioReselectionNotice, OhioChargeConfirmationError} from '../shared/ohio-guidance-output';
import {texasBaselineNotice, TexasBaselineConfirmationError} from '../shared/texas-baseline-hold';
import {guidanceExportNotice} from '../client/src/lib/guidance-export-error';

const narrative = {overview:'historical overview',rights:['old right'],timeline:[{stage:'old timeline'}]};
for (const lang of ['en','es','zh']) {
  it('withholds all 39 historical NY identities in chat and localizes export refusals in '+lang,()=>{
    expect(held.size).toBe(39);
    for (const id of held) {
      const plan=normalizeGuidance({...narrative,chargeClassifications:[{id:id.toUpperCase()}]});
      expect(buildGuidanceChatSummary(plan,lang)).toBe(newYorkPlaceholderNotice(lang));
      expect(buildGuidanceChatSummary({...plan,caseData:{jurisdiction:'NY',charges:'ny-petit-larceny'}},lang)).toBe(newYorkPlaceholderNotice(lang));
    }
    expect(guidanceExportNotice(new NewYorkPlaceholderConfirmationError(),lang)).toBe(newYorkPlaceholderNotice(lang));
    expect(guidanceExportNotice(new OhioChargeConfirmationError(),lang)).toBe(ohioReselectionNotice(lang));
    expect(guidanceExportNotice(new TexasBaselineConfirmationError(),lang)).toBe(texasBaselineNotice(lang));
    expect(guidanceExportNotice(new Error('unrelated'),lang)).toBeUndefined();
  });
  it('requires current catalog evidence for charged Ohio chat and allows charge-free plans in '+lang,()=>{
    const id='oh-orc-2903-01-aggravated-murder';
    const current=new Set([id,'oh-legacy']);
    const plan={...narrative,caseData:{jurisdiction:'OH',charges:id},chargeClassifications:[{name:'selected',id}]};
    expect(buildGuidanceChatSummary(plan,lang)).toBe(ohioReselectionNotice(lang));
    expect(buildGuidanceChatSummary(plan,lang,new Set())).toBe(ohioReselectionNotice(lang));
    expect(buildGuidanceChatSummary({...plan,chargeClassifications:[{name:'old',id:'oh-legacy'}]},lang,current)).toBe(ohioReselectionNotice(lang));
    expect(buildGuidanceChatSummary(plan,lang,current)).toContain(narrative.overview);
    expect(buildGuidanceChatSummary({...narrative,caseData:{jurisdiction:'OH',charges:''}},lang)).toContain(narrative.overview);
    expect(buildGuidanceChatSummary({...narrative,caseData:{jurisdiction:'TX',charges:'tx-money-laundering'}},lang)).toBe(texasBaselineNotice(lang));
  });
}
it('does not assign an unspecified generic name to NY while preserving exact held IDs',()=>{
  const summary=(charges:string,jurisdiction='')=>buildGuidanceChatSummary({...narrative,caseData:{jurisdiction,charges}});
  expect(summary('Money Laundering')).toContain(narrative.overview);
  expect(summary('Money Laundering','NY')).toBe(newYorkPlaceholderNotice('en'));
  expect(summary(' NY-CONSPIRACY ')).toBe(newYorkPlaceholderNotice('en'));
  const id = 'ny-petit-larceny';
  expect(summary(id, 'NY')).not.toContain(narrative.overview);
  expect(buildGuidanceChatSummary({ ...narrative, caseData: { charges: id, jurisdiction: 'NY' },
    chargeClassifications: [{ id, name: 'Petit larceny' }] }, 'en', new Set([id]))).toContain(narrative.overview);
});

it('retains a held chat ID even if the visible names omit it',()=>{
  const plan=normalizeChatPlan(narrative,{jurisdiction:'NY',charges:'Another label'},['ny-minor-in-possession']);
  expect(buildGuidanceChatSummary(plan)).toBe(newYorkPlaceholderNotice('en'));
});
