import fs from 'node:fs';
import {describe,it,expect} from 'vitest';
// @ts-ignore research module
import {loadEvidence,pageBinding,qualify,build as profileBuild,validate,hash,cityTitle,cityExam,stateTitle} from '../scripts/data-review/new-york-sanitarian-qualifications/review.mjs';
// @ts-ignore research module
import {build} from '../scripts/data-review/new-york-medical-public-workers/review.mjs';
// @ts-ignore research collector
import {loadResearch} from '../scripts/data-review/new-york-readiness/review.mjs';
// @ts-ignore source monitor
import {newYorkInventory} from '../scripts/source-monitor/ny-tx-inventory.mjs';
const directory='scripts/data-review/new-york-sanitarian-qualifications/';
const packet=()=>build();
const act=()=>packet().enactments.find((a:any)=>a.chapter==='472');
const rows=()=>{const profile=profileBuild();return packet().records.filter((r:any)=>r.workerRole.includes('sanitarian')).map((row:any)=>({...row,roleQualification:profile.records.find((p:any)=>p.id===row.candidateId).qualification}));};
describe('NY sanitarian title qualification evidence',()=>{
 it('replays all three raw official PDFs with distinct actual acquisition times and exact pages',()=>{
  expect(profileBuild().counts).toEqual({applications:4,officialDocuments:3,newChargeMappings:0,publicationReady:0});
  expect(validate(JSON.parse(fs.readFileSync(directory+'candidate-profile.json','utf8')))).toBe(true);
  const e=loadEvidence();expect(e.map((d:any)=>d.sourceKey)).toEqual([cityTitle,cityExam,stateTitle]);
  expect(e.map((d:any)=>d.pages.length)).toEqual([5,6,6]);
  expect(new Set(e.map((d:any)=>d.retrievedAt)).size).toBe(3);
  expect(loadEvidence(structuredClone(e))).toEqual(e); // Serialization alone cannot trigger a rejection.
  for(const d of e)expect(hash(fs.readFileSync(directory+d.file))).toBe(d.documentSha256);
 });
 it('binds all four existing exact role/subdivision pairs without inventing new offenses',()=>{
  expect(rows().map((r:any)=>[r.scope,r.workerRole])).toEqual([
   ['3','public-health-sanitarian'],['3','nyc-public-health-sanitarian'],
   ['11','public-health-sanitarian'],['11','nyc-public-health-sanitarian']]);
  for(const r of rows()){
   const q=r.roleQualification;expect(q.identity).toMatchObject({id:r.candidateId,section:'120.05',subdivision:`(${r.scope})`});
   expect(q.statutoryEvidence[0].text.trimStart().startsWith(r.scope+'.')).toBe(true);
   expect(q.statutoryEvidence[1].text.replace(/\s+/g,' ')).toBe(r.roleLabel);
   expect(q.publicationReady).toBe(false);expect(q.offenseChronology.effectiveDate).toBe('2016-11-01');
   if(r.scope==='3')expect(q.dutyAndIntent).toContain('intent to prevent');
   else expect(q.dutyAndIntent).toContain('intent to cause physical injury');
  }
 });
 it('keeps city title/exam alternatives and training condition distinct from state classification',()=>{
  for(const r of rows()){
   const q=r.roleQualification,keys=[...new Set(q.titleEvidence.map((b:any)=>b.sourceKey))];
   if(r.workerRole==='nyc-public-health-sanitarian'){
    expect(keys).toEqual([cityTitle,cityExam]);expect(q.titleScope).toContain('31220 is a separate promotion title');
    expect(q.qualificationSummary).toContain('at most 12');expect(q.qualificationSummary).toContain('at most 6');
    const dated=q.titleEvidence.find((b:any)=>b.role==='dated_exam_technician_alternative');
    expect(dated.text.replace(/\s+/g,' ')).toContain('satisfactory completion of a public health training course');
    expect(q.qualificationSummary).toContain('not silently deleted or generalized');
   }else{
    expect(keys).toEqual([stateTitle]);expect(q.qualificationSummary).toContain('master’s degree');
    expect(q.titleScope).toContain('qualifications as written');
    expect(q.titleEvidence.find((b:any)=>b.role==='state_standard_date_and_currentness_caution').text).toContain('at the time the Classification Standard was written');
   }
  }
 });
 it('checks every authority span against its independently pinned PDF extraction',()=>{
  const evidence=loadEvidence();
  for(const r of rows())for(const b of r.roleQualification.titleEvidence){
   const doc=evidence.find((d:any)=>d.sourceKey===b.sourceKey),page=doc.pages[b.page-1];
   expect(b.sourceUrl).toBe(doc.sourceUrl);expect(b.documentSha256).toBe(doc.documentSha256);
   expect(b.contentSha256).toBe(page.contentSha256);expect(b.text).toBe(page.text.slice(b.start,b.end));
  }
 });
 it('bounds exam qualifications before the footer and supports an end marker without a start marker',()=>{
  const evidence=loadEvidence(), page=evidence.find((d:any)=>d.sourceKey===cityExam).pages[0];
  const footer='READ CAREFULLY AND SAVE FOR FUTURE REFERENCE';
  expect(page.text).toContain(footer);
  const prefix=pageBinding(evidence,cityExam,1,'prefix',undefined,footer);
  expect(prefix.start).toBe(0);expect(prefix.text).toBe(page.text.slice(0,page.text.indexOf(footer)));
  expect(()=>pageBinding(evidence,cityExam,1,'missing',undefined,'NONEXISTENT END MARKER')).toThrow('span missing');
  for(const r of rows().filter((r:any)=>r.workerRole==='nyc-public-health-sanitarian')){
   const b=r.roleQualification.titleEvidence.find((b:any)=>b.role==='dated_exam_baccalaureate_alternative');
   expect(b.text).toContain('EDUCATION AND EXPERIENCE REQUIREMENTS:');expect(b.text).not.toContain(footer);
  }
 });
 it('does not mutate parent records or alias their statutory bindings',()=>{
  const parent=packet(), before=JSON.stringify(parent);
  const profile=profileBuild(loadEvidence(),parent);
  expect(JSON.stringify(parent)).toBe(before);
  profile.records[0].qualification.statutoryEvidence[0].text='changed returned qualification';
  expect(JSON.stringify(parent)).toBe(before);
 });
 it('rejects wrong source identity, acquisition claims, missing pages, coordinated text/hash changes and raw PDF changes independently',()=>{
  const e=loadEvidence();const identity=structuredClone(e);identity[0].sourceUrl+='?substitute';expect(()=>loadEvidence(identity)).toThrow('identity');
  const date=structuredClone(e);date[0].dateMeaning='Effective statute date';expect(()=>loadEvidence(date)).toThrow('date meaning');
  const pages=structuredClone(e);pages[0].pages.pop();expect(()=>loadEvidence(pages)).toThrow('page count');
  const text=structuredClone(e);text[0].pages[4].text+=' altered';text[0].pages[4].contentSha256=hash(text[0].pages[4].text);expect(()=>loadEvidence(text)).toThrow('extracted PDF page');
  expect(()=>loadEvidence(e,(file:string)=>Buffer.concat([fs.readFileSync(directory+file),Buffer.from('altered')]))).toThrow('raw PDF');
 });
 it('rejects a shifted role identity or swapped subdivision, while preserving genuine source/artifact boundaries',()=>{
  const row=structuredClone(rows()[0]);row.scope='11';row.candidateId='ny-pen-120-05-11-public-health-sanitarian';expect(()=>qualify(row,act())).toThrow('subdivision/role');
  const role=structuredClone(rows()[0]);role.workerRole='sanitation-worker';expect(()=>qualify(role,act())).toThrow('identity');
  const badAct=structuredClone(act());badAct.effectiveDate='2015-08-26';expect(()=>qualify(rows()[0],badAct)).toThrow('chronology');
 });
 it('keeps operative regulations, historical application and proposed-rule limitations visible',()=>{
  for(const r of rows()){
   const q=r.roleQualification;expect(q.remainingRequirements.join(' ')).toContain('11.0, 11.110 and 11.111');
   expect(q.remainingRequirements.join(' ')).toContain('grandfathering');
   expect(q.remainingRequirements.join(' ')).toContain('proposed November 2026 rule supplies no operative amendment');
   expect(q.remainingRequirements.join(' ')).toContain('sanitation workers');
   expect(r.translationDisposition).toMatchObject({es:'untranslated',zh:'untranslated'});
  }
 });
 it('makes qualifications visible to full-state readiness without mutating parent records or clearing holds',async()=>{
  const r=await loadResearch();expect(r.inventory.counts.publicationReady).toBe(0);
  expect(r.inventory.records.every((row:any)=>row.readiness==='not_publication_ready')).toBe(true);
  expect(r.inventory.holds.filter((hold:any)=>['ny-pen-120-05-3-held','ny-pen-120-05-11-held'].includes(hold.id)).map((hold:any)=>hold.id).sort()).toEqual(['ny-pen-120-05-11-held','ny-pen-120-05-3-held']);
  const regulatory=r.inventory.qualificationHolds.filter((h:any)=>h.profile==='new-york-sanitarian-qualifications');
  expect(regulatory.map((h:any)=>h.id).sort()).toEqual([
   'ny-pen-120-05-3-public-health-sanitarian','ny-pen-120-05-3-nyc-public-health-sanitarian',
   'ny-pen-120-05-11-public-health-sanitarian','ny-pen-120-05-11-nyc-public-health-sanitarian'].sort());
  for(const hold of regulatory)expect(hold).toMatchObject({section:'120.05',status:'operative_regulatory_application_hold',clearsHold:false,publicationReady:false,requiredAuthorities:['10 NYCRR 11.0','10 NYCRR 11.110','10 NYCRR 11.111']});
  const qualified=r.inventory.records.filter((row:any)=>row.researchQualifications?.some((q:any)=>q.kind==='sanitarian_title_qualification'));
  expect(qualified.map((row:any)=>row.id)).toEqual(rows().map((row:any)=>row.candidateId));
  for(const row of qualified){
   const q=row.researchQualifications.find((q:any)=>q.kind==='sanitarian_title_qualification');
   expect(q.publicationReady).toBe(false);expect(q.qualification.qualification.publicationReady).toBe(false);
  }
 });
 it('includes each new PDF baseline and the affected application IDs in the disabled monitor inventory',async()=>{
  const inventory=await newYorkInventory();
  for(const d of loadEvidence()){
   const s=inventory.find((s:any)=>s.id===`NY:document:${d.sourceUrl}`);
   expect(s?.rawHashes).toEqual([d.documentSha256]);
   const expected=rows().filter((r:any)=>r.roleQualification.titleEvidence.some((b:any)=>b.sourceKey===d.sourceKey)).map((r:any)=>r.candidateId);
   expect(s.dependents.map((r:any)=>r.id)).toEqual(expect.arrayContaining(expected));
   expect(s.dependents.every((r:any)=>r.binding!=='exact_manifest_provision')).toBe(true);
  }
 });
});
