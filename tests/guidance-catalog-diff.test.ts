import { expect, it } from 'vitest';
import { getChargeById, getSelectableCharges } from '@shared/criminal-charges';
import { canOfferCharge } from '@shared/guidance-fact-policy';
import { generateEnhancedGuidance, CHARGE_CONSEQUENCE_MAP } from '../server/services/guidance-engine';
import { chargeTopic, selectedTopics, unsupportedTopic } from '../server/services/guidance-topics';
import exceptions from './fixtures/guidance-topic-exceptions.json';

const CHARGE_KEYWORDS: Record<string, string[]> = {
  dui: ['dui', 'dwi', 'driving under', 'intoxicated', 'impaired', 'blood alcohol'],
  assault: ['assault', 'battery', 'fighting', 'bodily harm', 'aggravated assault'],
  drug: ['drug', 'possession', 'narcotic', 'controlled substance', 'marijuana', 'cocaine', 'heroin', 'fentanyl', 'meth'],
  theft: ['theft', 'larceny', 'stealing', 'shoplifting', 'petty theft', 'grand theft'],
  domestic: ['domestic', 'family violence', 'spousal', 'intimate partner'],
  fraud: ['fraud', 'embezzlement', 'forgery', 'identity theft', 'wire fraud', 'mail fraud', 'financial crime', 'white collar'],
  burglary: ['burglary', 'breaking and entering', 'home invasion', 'unlawful entry'],
  traffic: ['speeding', 'reckless driving', 'hit and run', 'running red light', 'traffic violation', 'driving without license'],
  weapons: ['weapon', 'firearm', 'gun', 'unlawful possession', 'concealed carry', 'armed'],
};

function identifyChargeType(charges: string): string {
  // Weapons-specific keywords take priority over the generic 'possession' keyword in the
  // drug bucket. Without this check, "possession of a firearm" or "unlawful firearm
  // possession" would match the drug bucket first and deliver drug guidance instead of
  // weapons guidance.
  const weaponPriorityKeywords = ['firearm', 'gun', 'weapon', 'concealed carry', 'armed'];
  if (weaponPriorityKeywords.some(keyword => charges.includes(keyword))) {
    return 'weapons';
  }

  for (const [type, keywords] of Object.entries(CHARGE_KEYWORDS)) {
    if (keywords.some(keyword => charges.includes(keyword))) {
      return type;
    }
  }

  return 'default'; // Default for unrecognized charges - now uses 'default' guidance
}


// Baseline e3e81a8e searched full descriptions (including exceptions,
// examples, elements of other charges and historical grades). Keep it out
// of production. Every loss to generic output must have a named exception.
// Rerouting to another supported topic must produce that topic's output.
it('compares every resolvable selection and its rules consequences with the former classifier',()=>{
  const losses:Record<string,string[]> = {};
  const discrepancies:string[] = [];
  let checked=0;
  for(const record of getSelectableCharges().filter(c=>canOfferCharge(c))) {
    const {id,jurisdiction} = record;
    const row = getChargeById(id);
    const topics = selectedTopics([id],jurisdiction);
    if (!row || !canOfferCharge(row)) {
      if (!topics.has('default')) discrepancies.push(id+' held');
      continue;
    }
    checked++;
    for (const conditional of ['If you were arrested, the notice lists the date.', 'Si fue arrestado, el aviso indica la fecha.', '如果您已被捕，通知上可能载有日期。']) {
      if (unsupportedTopic(conditional, topics, 'no')) discrepancies.push(id+' conditional');
    }
    const former=identifyChargeType([id,row.name,row.description].join(' ').toLowerCase());
    const now=chargeTopic(row);
    if (!topics.has(now)) discrepancies.push(id+' routing');
    if (former!=='default' && now==='default') (losses[former]??=[]).push(id);
    const result=generateEnhancedGuidance({jurisdiction,charges:[id],caseStage:'arrest',custodyStatus:'no'});
    const generic=result.uncertainties?.some(item=>item.area==='Charge-Specific Guidance Not Available');
    if (!!generic!==(now==='default')) discrepancies.push(id+' availability');
    for(const item of CHARGE_CONSEQUENCE_MAP[now]??[]){
      if(!result.collateralConsequences?.some(c=>c.category===item.category)) discrepancies.push(id+' '+item.category);
    }
  }
  for (const ids of Object.values(losses)) ids.sort();
  expect(checked).toBeGreaterThan(9000);
  expect(discrepancies).toEqual([]);
  expect(losses).toEqual(exceptions);
},60000);
