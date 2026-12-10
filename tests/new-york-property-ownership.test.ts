import {describe,it,expect} from 'vitest';
import fs from 'node:fs';
import {createHash} from 'node:crypto';
// @ts-ignore research module
import {build,validate} from '../scripts/data-review/new-york-property-ownership/review.mjs';
// @ts-ignore research module
import {loadResearch} from '../scripts/data-review/new-york-readiness/review.mjs';
const dir='scripts/data-review/new-york-property-ownership/';
describe('NY shared property ownership dependency',()=>{
 it('replays six subdivisions across exactly three existing identities',()=>{
  const p=JSON.parse(fs.readFileSync(dir+'candidate-profile.json','utf8'));expect(validate(p)).toBe(true);
  expect(p.applications.map((a:any)=>a.section+a.subdivision)).toEqual(['145.00(1)','145.00(2)','145.00(3)','145.00(4)','145.05(1)','145.05(2)']);
  expect(new Set(p.applications.map((a:any)=>a.id)).size).toBe(3);expect(p.applications.every((a:any)=>!a.publicationReady)).toBe(true);
 });
 it('binds May29 signing and immediate commencement, not CJI publication dates',()=>{
  const p=build();expect(p.effectiveDate).toBe('2009-05-29');expect(p.enactment.signatureEvidence).toBe('May 29, 2009 signed chap.45');
  expect(p.enactment.text).toContain('S 2. This act shall take effect immediately.');expect(p.dateScope).toContain('not a retroactivity ruling');
  expect(p.enactment.text).toContain('[jointly or co-owned');expect(p.definition.text).not.toContain('It shall be no defense');
 });
 it('does not erase the separate right/reasonable-ground element or invent a new abandoned-building element',()=>{
  const p=build();expect(p.definitionMeaning).toContain('does not eliminate');expect(p.applications[1].application).toBe('definition_context_not_new_element');
  expect(p.applications[3].application).toBe('specific_ownership_rule_retained');expect(p.applications[5].summary).toContain('neither automatic immunity nor automatic guilt');
 });
 it('preserves exact parent spans, original timestamps and independent record hashes',()=>{
  const p=build(),sources=JSON.parse(fs.readFileSync('scripts/data-review/new-york-first-pass/candidate-sources.json','utf8'));
  for(const a of p.applications){const s=sources.find((s:any)=>s.sourceKey===a.evidence.sourceKey);expect(a.evidence.text).toBe(s.text.slice(a.evidence.start,a.evidence.end));expect(a.evidence.retrievedAt).toBe(s.retrievedAt);expect(a.parentRecordSha256).toMatch(/^[a-f0-9]{64}$/);}
 });
 it('rejects coordinated text/hash mutations and changed signing dates',()=>{
  const p=build(),s=structuredClone([p.definition]);s[0].text+=' changed';s[0].contentSha256=createHash('sha256').update(s[0].text).digest('hex');expect(()=>build(s,p.enactment)).toThrow();
  const act=structuredClone(p.enactment);act.signedDate='2009-05-30';expect(()=>build([p.definition],act)).toThrow();
 });
 it('rejects parent source rebinding and coordinated signing-row mutation',()=>{
  const p=build(),originals=JSON.parse(fs.readFileSync('scripts/data-review/new-york-first-pass/candidate-sources.json','utf8')),s=originals.find((s:any)=>s.sourceKey==='ny:PEN:145.05');s.text+=' changed';s.contentSha256=createHash('sha256').update(s.text).digest('hex');expect(()=>build([p.definition],p.enactment,originals)).toThrow('Parent source mismatch');
  const a=structuredClone(p.enactment);a.signatureRowHtml=a.signatureRowHtml.replace('May 29','May 30');a.signatureRowSha256=createHash('sha256').update(a.signatureRowHtml).digest('hex');expect(()=>build([p.definition],a)).toThrow('Signing evidence mismatch');
 });
 it('keeps full scope counts and all 35 historical holds plus two current applications while adding exactly one source',async()=>{
  const {inventory:i}=await loadResearch();expect(i.counts).toMatchObject({packets:20,recordMappings:200,consequenceStatements:13,heldApplications:37,uniqueStatuteKeys:132,publicationReady:0,dependencyProfiles:1});
  expect(i.records.filter((r:any)=>r.dependencyResearch).map((r:any)=>r.id).sort()).toEqual(['ny-pen-145-05-1','ny-pen-145-05-2','ny-vandalism']);
  expect(i.dependencyProfiles[0].otherStatutoryApplications.map((s:any)=>s.section)).toEqual(['145.10','145.12']);
 });
 it('labels draft translations without claiming integrated guidance',()=>{const p=build();expect(p.copy.es.translationDraft).toBe(true);expect(p.copy.zh.translationDraft).toBe(true);expect(p.remainingRequirements).toContain('Official API comparison');});
});
