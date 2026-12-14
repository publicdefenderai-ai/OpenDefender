import { expect, it } from 'vitest';
import { normalizeGuidance } from '../shared/guidance-view-model';
import { hasHeldNewYorkPlaceholder, requiresNewYorkReselection, NY_CHARGE_IDS_REQUIRING_RESELECTION as held } from '../shared/new-york-placeholder-hold';

it('preserves every NY hold through normalization, including ID-only legacy classifications', () => {
  expect(held.size).toBe(39);
  for(const id of held){
    for(const raw of [
      {chargeClassifications:[{id}]},
      {caseData:{charges:['ny-petit-larceny',id]}},
      {caseData:{jurisdiction:'NYS',charges:'ny-petit-larceny, '+id}},
      {chargeClassifications:[{id,name:'Historical label'}],caseData:{jurisdiction:'TX'}},
    ]){
      expect(hasHeldNewYorkPlaceholder(normalizeGuidance(normalizeGuidance(raw))),id).toBe(true);
    }
    expect(requiresNewYorkReselection({}, {charges:[id]}),id).toBe(true);
  }
});

it('uses both parts of an old session, without partial matching or cross-state name guesses',()=>{
  expect(requiresNewYorkReselection({caseData:{charges:'Money Laundering'}},{jurisdiction:'N.Y.S.'})).toBe(true);
  expect(requiresNewYorkReselection({caseData:{jurisdiction:'New York'}},{charges:['Criminal Conspiracy']})).toBe(true);
  for(const charges of ['', 'ny-petit-larceny', 'not-ny-minor-in-possession', 'Money Laundering Specialist']){
    expect(requiresNewYorkReselection({}, {jurisdiction:'NY',charges})).toBe(false);
  }
  expect(requiresNewYorkReselection({}, {jurisdiction:'TX',charges:'Money Laundering'})).toBe(false);
});
