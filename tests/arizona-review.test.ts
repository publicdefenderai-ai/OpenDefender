import {expect,it,vi} from 'vitest';
import {validateLegalGuidance} from '../server/services/legal-accuracy-validator';
import {generateGuidancePDF} from '../client/src/lib/pdf-generator';
import {guidanceExportNotice} from '../client/src/lib/guidance-export-error';
import {ArizonaChargeConfirmationError,arizonaReselectionNotice} from '../shared/arizona-assault';
import {guidancePdfLabels} from '../client/src/locales/guidance-pdf';

import {invalidArizonaArraignment} from '../server/services/legal-accuracy-validator';
it.each([
  ['detained','If in custody, within 10 days of filing; if released, within 30 days',false],
  ['yes','10 days if held, 30 days if not held',false],
  ['yes','10 days from filing, not from your arrest',false],
  ['yes','10 days after you were arrested',true],
  ['yes','10 días del arresto',true],
  ['yes','被捕后10天内',true],
  ['detained','10 days after filing',false], ['released','30 days after filing',false],
  ['detained','30 days after filing',true], ['released','10 days after filing',true],
  ['yes','30 days from filing',true], ['no','10 days from filing',true],
  ['no','10 days if in custody or 30 days if released, after filing',false],
  ['detained','30 days if released or 10 days if in custody after filing',false],
  ['released','10 days if released or 30 days if in custody after filing',true],
  ['released','30 days from filing, not from arrest',false],
  ['yes','10 days from filing, not from arrest',false],
  ['released','30 days from arrest',true], ['recognizance','30 days from booking',true],
  ['bail','30 days from filing',false], ['yes','10 days from filing',false],
  ['unsure','24 hours',true], ['detained','10 days after arrest',true],
] as const)('checks AZ arraignment for %s at %s',async(custodyStatus,timeframe,warning)=>{
  const result=await validateLegalGuidance({overview:'',deadlines:[{event:'Arraignment',timeframe,description:'',priority:'normal'}]} as any,
    {jurisdiction:'AZ',charges:[],custodyStatus},{includeExternalSources:false,providerNarrative:null});
  expect(invalidArizonaArraignment(timeframe,custodyStatus,240,720)).toBe(warning);
  expect(result.issues.some(i=>i.type==='timeline_issue')).toBe(false);
});

it.each(['en','es','zh'] as const)('uses the AZ PDF hold notice and qualifies general estimates in %s',async lang=>{
  const error = await generateGuidancePDF({caseData:{jurisdiction:'AZ',charges:'az-assault-in-the-first-degree'}} as any,lang).catch(e=>e);
  expect(error).toBeInstanceOf(ArizonaChargeConfirmationError);
  expect(guidanceExportNotice(error,lang)).toBe(arizonaReselectionNotice(lang));
  expect(guidancePdfLabels[lang].chargeDisclaimer).toMatch(/estimates|estimaciones|估计/);
});

vi.mock('../server/services/openlaws-client',()=>({openLawsClient:{}}));
vi.mock('../server/services/case-law-validator',()=>({caseLawValidator:{}}));
vi.mock('../server/services/operations-metrics',()=>({recordProviderMetric:vi.fn()}));
