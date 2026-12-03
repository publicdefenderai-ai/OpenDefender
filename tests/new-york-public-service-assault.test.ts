import fs from 'node:fs';
import {describe,it,expect} from 'vitest';
// @ts-ignore candidate-only module
import {build,validate,hash} from '../scripts/data-review/new-york-public-service-assault/review.mjs';
// @ts-ignore shared collector
import {loadResearch,fetchDocument} from '../scripts/data-review/new-york-readiness/review.mjs';
const dir='scripts/data-review/new-york-public-service-assault/';
const read=(name:string)=>JSON.parse(fs.readFileSync(dir+name,'utf8'));
describe('NY social-services and NYCHA assault alternatives',()=>{
 it('replays six independently identified alternatives across four subdivisions',()=>{
  expect(validate(read('candidate-review.json'))).toBe(true);
  const p=build();expect(p.records.map((r:any)=>[r.scope,r.alternative])).toEqual([['3-a','investigation'],['3-a','assistance'],['11-a','investigation'],['11-a','assistance'],['3-b','nycha'],['11-b','nycha']]);
  expect(new Set(p.records.map((r:any)=>r.candidateId)).size).toBe(6);
  for(const r of p.records){expect(r.statutoryGrade).toBe('D felony');expect(r.sentencingSummary).toContain('If state-prison commitment is imposed');expect(r.sentencingSummary).toContain('1.5–3 years');expect(r.bindings.find((b:any)=>b.role==='grading').text).toContain('class D felony');}
 });
 it('keeps the two social-services mental states, actor exclusion and animal clause in their exact scopes',()=>{
  const r=build().records;
  expect(r[0].summary).toContain('intent to prevent the investigation or response');
  expect(r[2].summary).toContain('intent to cause physical injury');
  for(const n of [0,2])expect(r[n].summary).toContain('actor must not be that child or protected person');
  for(const n of [1,3]){expect(r[n].summary).toContain('intent to prevent');expect(r[n].summary).toContain('does not add a separate intent-to-cause-injury element');expect(r[n].summary).not.toContain('investigation alternative’s intent to cause injury');expect(r[n].summary).not.toContain('actor must not');}
  for(const n of [0,1])expect(r[n].summary).toContain('releasing or failing to control an animal');
  for(const n of [2,3])expect(r[n].summary).not.toContain('animal');
  expect(r[2].instruction.text).toContain('two alternative theories');
 });
 it('does not silently import unrelated age or disability definitions and binds actual contextual sources',()=>{
  for(const r of build().records.slice(0,4)){
   expect(r.bindings.map((b:any)=>b.sourceKey)).toEqual(expect.arrayContaining(['ny:SOS:2','ny:SOS:61']));
   expect(r.employmentLimits).toContain('does not automatically import');expect(r.employmentLimits).toContain('does not automatically import every definition');
   expect(r.summary).not.toMatch(/sixty|sixty-five|65 years/);
   expect(r.bindings.find((b:any)=>b.sourceKey==='ny:SOS:61').text).toContain('county and');
  }
 });
 it('keeps NYCHA identity, location and distinct intent/duty elements, preserving other officer assault provisions',()=>{
  const [a,b]=build().records.slice(4);expect(a.summary).toContain('intent to prevent');expect(a.summary).not.toContain('employee performing lawful duties');
  expect(b.summary).toContain('intent to cause physical injury');expect(b.summary).toContain('employee performing lawful duties');
  for(const r of [a,b]){expect(r.summary).toContain('owned, managed or operated');expect(r.employmentLimits).toContain('expressly preserves other assault provisions');expect(r.bindings.map((b:any)=>b.sourceKey)).toContain('ny:PBG:401');}
  expect(build().enactments.find((a:any)=>a.chapter==='197').text).toMatch(/shall\s+not\s+supersede/);
 });
 it('pins actual enacted chapters, signing rows, and their different effective-date rules',()=>{
  const p=build();expect(p.enactments.map((a:any)=>[a.chapter,a.signedDate,a.effectiveDate])).toEqual([['434','2012-08-17','2012-11-01'],['197','2014-08-04','2014-09-03']]);
  for(const which of [0,1]){const a=read('enactments.json');a[which].effectiveDate='2014-11-01';expect(()=>build(undefined,a)).toThrow('commencement');}
  const a=read('enactments.json');a[1].text+=' altered';a[1].contentSha256=hash(a[1].text);expect(()=>build(undefined,a)).toThrow('commencement');
  const b=read('enactments.json');b[0].signatureRowHtml=b[0].signatureRowHtml.replace('2012','2011');b[0].signatureRowSha256=hash(b[0].signatureRowHtml);expect(()=>build(undefined,b)).toThrow('commencement');
 });
 it('rejects coordinated source/parent mutations and loss of substantive qualifications',()=>{
  for(const key of ['ny:SOS:2','ny:PBG:401','ny:PEN:120.05']){const s=read('candidate-sources.json'),x=s.find((x:any)=>x.sourceKey===key);x.text+=' altered';x.contentSha256=hash(x.text);expect(()=>build(s)).toThrow();}
  const p=build();p.records[3].summary='Intent to injure any social worker';expect(()=>validate(p)).toThrow('candidate changed');
  const ins=read('instruction-excerpts.json');ins[0].text='All theories require intent to injure';expect(()=>build(undefined,undefined,ins)).toThrow('excerpts changed');
 });
 it('retains all original holds, exact follow-up identities and the full state inventory',async()=>{
  const r=await loadResearch();expect(r.inventory.counts).toMatchObject({packets:15,recordMappings:163,consequenceStatements:13,heldApplications:35,uniqueStatuteKeys:108,publicationReady:0});
  for(const scope of ['3-a','11-a','3-b','11-b']){const hold=r.inventory.holds.find((h:any)=>h.id===`ny-pen-120-05-${scope}-held`);expect(hold.researchFollowups).toHaveLength(1);expect(hold.researchFollowups[0].replacementCandidateIds).toHaveLength(scope.endsWith('a')?2:1);}
  expect(r.inventory.holds.find((h:any)=>h.id==='ny-pen-120-05-3-held').researchFollowups.every((f:any)=>f.status.includes('still_blocked'))).toBe(true);
  for(const key of ['ny:SOS:2','ny:PBG:401']){const s=r.sources.find((s:any)=>s.sourceKey===key);const d=await fetchDocument(s,'fixture',async()=>new Response(JSON.stringify({success:true,result:{lawId:s.lawId,docLevelId:s.section,title:s.versions[0].officialTitles[0],text:s.versions[0].text}}),{status:200}));expect(d.sourceKey).toBe(key);}
  expect(build().records.every((r:any)=>r.translationDisposition.es==='untranslated'&&r.publicationStatus.startsWith('blocked'))).toBe(true);
 });
});
