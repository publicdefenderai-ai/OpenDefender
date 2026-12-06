import fs from 'node:fs';
import {describe,it,expect} from 'vitest';
// @ts-ignore research module
import {build,validate,hash} from '../scripts/data-review/new-york-healthcare-assault/review.mjs';
// @ts-ignore shared collector
import {loadResearch,fetchDocument} from '../scripts/data-review/new-york-readiness/review.mjs';
const dir='scripts/data-review/new-york-healthcare-assault/';
const read=(name:string)=>JSON.parse(fs.readFileSync(dir+name,'utf8'));
describe('NY healthcare assault exact specialized applications',()=>{
 it('replays three distinct branches with physical injury and D violent classification',()=>{
  const p=build();expect(validate(read('candidate-review.json'))).toBe(true);
  expect(p.records.map((r:any)=>r.scope)).toEqual(['3-c','11-c','13']);
  for(const r of p.records){expect(r.statutoryGrade).toBe('D felony');expect(r.sentencingSummary).toContain('If state-prison commitment is imposed');expect(r.sentencingSummary).toContain('1.5–3 years');expect(r.bindings.find((b:any)=>b.role==='grading').text).toContain('class D felony');}
  expect(p.records[0].summary).toContain('intent to prevent');expect(p.records[1].summary).toContain('intent to cause physical injury');
 });
 it('binds the actual non-nurse and Article28 restrictions to both patient-care applications',()=>{
  const p=build();
  for(const r of p.records.slice(0,2)){
   const keys=r.bindings.map((b:any)=>b.sourceKey);expect(keys).toEqual(expect.arrayContaining(['ny:EDN:6902','ny:EDN:6903','ny:PBH:2801']));
   expect(r.summary).toMatch(/non-nurse|not be a nurse/);expect(r.summary).toMatch(/principal.employment/);expect(r.summary).toContain('lawful duty');
   expect(r.bindings.find((b:any)=>b.sourceKey==='ny:PBH:2801').text).toContain('shall not include');
  }
  expect(p.records[2].bindings.map((b:any)=>b.sourceKey)).not.toContain('ny:PBH:2801');
 });
 it('requires secure-treatment confinement, employee victim, designation and actual duties, not a generic hospital or any third person',()=>{
  const r=build().records[2];expect(r.summary).toContain('Being confined');expect(r.summary).toContain('employee');expect(r.summary).toContain('performing their duties');
  expect(r.bindings.find((b:any)=>b.sourceKey==='ny:MHY:10.03').text).toContain('designated by the commissioner');
  expect(r.bindings.find((b:any)=>b.sourceKey==='ny:MHY:7.18').text).toContain('shall not be considered or defined');
  expect(r.instruction.text).toContain('outside the presence of the jury');
 });
 it('pins both signed acts and next-November commencement, independently of printed instruction dates',()=>{
  const p=build();expect(p.enactments.map((e:any)=>e.chapter)).toEqual(['423','477']);
  for(const r of p.records){expect(r.chronology).toMatchObject({signedDate:'2015-11-20',effectiveDate:'2016-11-01'});expect(r.instruction.rawDocumentRetained).toBe(false);}
  const a=read('enactments.json');a[0].effectiveDate='2015-11-01';expect(()=>build(undefined,a)).toThrow('commencement');
  const b=read('enactments.json');b[1].text+=' altered';b[1].contentSha256=hash(b[1].text);expect(()=>build(undefined,b)).toThrow('commencement');
  const c=read('enactments.json');c[0].signatureRowHtml=c[0].signatureRowHtml.replace('2015','2014');c[0].signatureRowSha256=hash(c[0].signatureRowHtml);expect(()=>build(undefined,c)).toThrow('commencement');
 });
 it('rejects coordinated dependency or parent text/hash changes and altered instruction glosses',()=>{
  for(const key of ['ny:EDN:6903','ny:MHY:10.03','ny:PEN:120.05']){const s=read('candidate-sources.json'),x=s.find((s:any)=>s.sourceKey===key);x.text+=' altered';x.contentSha256=hash(x.text);expect(()=>build(s)).toThrow();}
  const p=build();p.records[0].summary='Any hospital worker injury is sufficient';expect(()=>validate(p)).toThrow('candidate changed');
  const ins=read('instruction-excerpts.json');ins[2].text='No confinement element required';expect(()=>build(undefined,undefined,ins)).toThrow('excerpts changed');
 });
 it('extends the full collector without deleting the original holds or excluding unresolved worker branches',async()=>{
  const r=await loadResearch();expect(r.inventory.counts).toMatchObject({packets:16,recordMappings:168,consequenceStatements:13,heldApplications:35,uniqueStatuteKeys:110,publicationReady:0});
  for(const scope of ['3-c','11-c','13']){const h=r.inventory.holds.find((h:any)=>h.id===`ny-pen-120-05-${scope}-held`);expect(h.researchFollowups).toHaveLength(1);expect(h.researchFollowups[0].status).toContain('publication_still_blocked');}
  expect(r.inventory.holds.find((h:any)=>h.id==='ny-pen-120-05-3-held').researchFollowups.every((f:any)=>f.status.includes('still_blocked'))).toBe(true);
  expect(build().records.every((r:any)=>r.translationDisposition.es==='untranslated'&&r.publicationStatus.startsWith('blocked'))).toBe(true);
 });
 it('uses exact official API identities for the newly introduced law codes',async()=>{
  const r=await loadResearch();for(const key of ['ny:EDN:6903','ny:MHY:10.03']){
   const s=r.sources.find((s:any)=>s.sourceKey===key);let requested='';const d=await fetchDocument(s,'fixture',async(url:string)=>{requested=url;return new Response(JSON.stringify({success:true,result:{lawId:s.lawId,docLevelId:s.section,title:s.versions[0].officialTitles[0],text:s.versions[0].text}}),{status:200});});
   expect(requested).toContain(`/laws/${s.lawId}/${s.section}?`);expect(d.sourceKey).toBe(key);
  }
 });
});
