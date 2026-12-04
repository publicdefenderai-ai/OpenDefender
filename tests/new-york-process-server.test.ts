import fs from 'node:fs';
import {describe,it,expect} from 'vitest';
// @ts-ignore research module
import {build,validate,hash} from '../scripts/data-review/new-york-process-server/review.mjs';
// @ts-ignore shared collector
import {loadResearch,fetchDocument} from '../scripts/data-review/new-york-readiness/review.mjs';
const dir='scripts/data-review/new-york-process-server/';
const read=(name:string)=>JSON.parse(fs.readFileSync(dir+name,'utf8'));
describe('NY process-server exact obstruction and retaliation applications',()=>{
 it('independently retains both statutory alternatives, physical injury and conditional D violent sentencing',()=>{
  expect(validate(read('candidate-review.json'))).toBe(true);const p=build();
  expect(p.records.map((r:any)=>r.candidateId)).toEqual(['ny-pen-120-05-14-obstruction','ny-pen-120-05-14-retaliation']);
  expect(p.records[0].summary).toContain('intent to prevent or obstruct');expect(p.records[1].summary).toContain('Intentionally, as retaliation');
  for(const r of p.records){expect(r.summary).toContain('physical injury');expect(r.statutoryGrade).toBe('D felony');expect(r.sentencingSummary).toContain('If state-prison commitment is imposed');expect(r.sentencingSummary).toContain('1.5–3 years');expect(r.bindings.find((b:any)=>b.role==='grading').text).toContain('class D felony');}
 });
 it('binds the incorporated definition including alternative qualification and every exclusion',()=>{
  for(const r of build().records){const s=r.bindings.find((b:any)=>b.sourceKey==='ny:GBS:89-T').text;
   expect(s).toContain('other than an attorney');expect(s).toContain('party to an action');expect(s).toContain('(a) derives income');expect(s).toContain('(b)');expect(s).toContain('five or more actions or proceedings');expect(s).toContain('twelve month period');expect(s).toContain('interlocutory papers');expect(s).toContain('federal, state or local governmental');
   expect(r.identityLimits).toContain('Five papers is not five actions');expect(r.identityLimits).toContain('by virtue of that service');
  }
 });
 it('retains lawful Article3 duties without treating two contextual sections as exhaustive application clearance',()=>{
  for(const r of build().records){expect(r.lawfulDutyLimits).toContain('not an exhaustive Article 3 service manual');expect(r.lawfulDutyLimits).toContain('Retaliation timing');expect(r.instruction.text).toContain('within the context of the facts presented');expect(r.instruction.rawDocumentRetained).toBe(false);
   expect(r.bindings.find((b:any)=>b.sourceKey==='ny:CVP:306').text).toContain('authorized person and in an authorized manner');expect(r.bindings.find((b:any)=>b.sourceKey==='ny:CVP:308').text).toMatch(/due\s+diligence/);expect(r.meansLimits).toContain('optional');expect(r.meansLimits).toContain('accidental release alone');
  }
 });
 it('calculates commencement from both incorporated acts and pins their exact evidence',()=>{
  const p=build();expect(p.enactments.map((a:any)=>[a.chapter,a.signedDate,a.effectiveDate])).toEqual([['268','2016-08-19','2016-11-01'],['472','2015-11-20','2016-11-01'],['477','2015-11-20','2016-11-01']]);
  expect(p.enactments[0].text).toMatch(/whichever shall be later/);
  for(const r of p.records)expect(r.chronology.enactmentBindings).toHaveLength(3);
  for(const n of [0,1,2]){const a=read('enactments.json');a[n].effectiveDate='2016-08-19';expect(()=>build(undefined,a)).toThrow('commencement');}
  const a=read('enactments.json');a[1].text+=' altered';a[1].contentSha256=hash(a[1].text);expect(()=>build(undefined,a)).toThrow('commencement');
  const b=read('enactments.json');b[0].signatureRowHtml=b[0].signatureRowHtml.replace('2016','2015');b[0].signatureRowSha256=hash(b[0].signatureRowHtml);expect(()=>build(undefined,b)).toThrow('commencement');
 });
 it('rejects missing and coordinated changed dependencies, source bindings and summaries',()=>{
  const missing=read('candidate-sources.json').filter((s:any)=>s.sourceKey!=='ny:GBS:89-T');expect(()=>build(missing)).toThrow();
  for(const key of ['ny:GBS:89-T','ny:CVP:306','ny:PEN:120.05']){const s=read('candidate-sources.json'),x=s.find((x:any)=>x.sourceKey===key);x.text+=' altered';x.contentSha256=hash(x.text);expect(()=>build(s)).toThrow();}
  const p=build();p.records[0].identityLimits='Anyone delivering papers';expect(()=>validate(p)).toThrow('candidate changed');
  const i=read('instruction-excerpts.json');i[0].text='All service is lawful';expect(()=>build(undefined,undefined,i)).toThrow('excerpts changed');
 });
 it('adds exact follow-ups to the original hold without erasing broader employee holds or full-scope accounting',async()=>{
  const r=await loadResearch();expect(r.inventory.counts).toMatchObject({packets:15,recordMappings:163,consequenceStatements:13,heldApplications:35,uniqueStatuteKeys:108,publicationReady:0});
  const held=r.inventory.holds.find((h:any)=>h.id==='ny-pen-120-05-14-held');expect(held.researchFollowups).toHaveLength(1);expect(held.researchFollowups[0].replacementCandidateIds).toEqual(build().records.map((x:any)=>x.candidateId));
  for(const scope of ['3','11'])expect(r.inventory.holds.find((h:any)=>h.id===`ny-pen-120-05-${scope}-held`).researchFollowups.every((f:any)=>f.status.includes('other_roles_and_publication_still_blocked'))).toBe(true);
  for(const key of ['ny:GBS:89-T','ny:CVP:306']){const s=r.sources.find((s:any)=>s.sourceKey===key);const d=await fetchDocument(s,'fixture',async()=>new Response(JSON.stringify({success:true,result:{lawId:s.lawId,docLevelId:s.section,title:s.versions[0].officialTitles[0],text:s.versions[0].text}}),{status:200}));expect(d.sourceKey).toBe(key);}
 });
});
