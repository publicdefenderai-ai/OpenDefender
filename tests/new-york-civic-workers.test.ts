import fs from 'node:fs';
import {describe,it,expect} from 'vitest';
// @ts-ignore research packet
import {build,validate,hash} from '../scripts/data-review/new-york-civic-workers/review.mjs';
// @ts-ignore research collector
import {loadResearch} from '../scripts/data-review/new-york-readiness/review.mjs';
const read=(f:string)=>JSON.parse(fs.readFileSync('scripts/data-review/new-york-civic-workers/'+f,'utf8'));
const roles=['prosecutor','school-crossing-guard','city-marshal','traffic-enforcement-officer','traffic-enforcement-agent'];
describe('NY civic-worker applications',()=>{
 it('binds all ten roles independently to the two distinct subdivisions',()=>{
  expect(validate(read('candidate-review.json'))).toBe(true);const rows=build().records;
  for(const scope of ['3','11'])expect(rows.filter((r:any)=>r.scope===scope).map((r:any)=>r.workerRole)).toEqual(roles);
  expect(new Set(rows.map((r:any)=>r.candidateId)).size).toBe(10);
  for(const r of rows){const b=r.bindings.find((b:any)=>b.role==='exact_role_and_cross_reference');expect(b.text.replace(/\s+/g,' ')).toContain(r.roleLabel);expect(r.bindings.find((b:any)=>b.role==='held_conduct').text).toContain(b.text);expect(r.statutoryGrade).toBe('D felony');expect(r.sentencingSummary).toContain('If state-prison commitment is imposed');expect(r.sentencingSummary).toContain('1.5–3 years');}
 });
 it('does not transfer obstruction intent, transit duties or animal requirements between branches',()=>{
  for(const r of build().records){if(r.scope==='3'){expect(r.summary).toContain('intent to prevent');expect(r.summary).toContain('duty must actually be lawful');expect(r.summary).toContain('does not add a separate intent-to-cause-injury');expect(r.animalMeans).toContain('intent to obstruct');expect(r.instruction.text).toContain('within the context of the facts');}else{expect(r.summary).toContain('intent to cause physical injury');expect(r.summary).toContain('performs an assigned duty');expect(r.summary).toContain('does not require the transit');expect(r.animalMeans).toContain('No identical');}}
 });
 it('retains the prosecutor definition and school-guard appointment and funding limits',()=>{
  for(const r of build().records.filter((r:any)=>r.workerRole==='prosecutor')){expect(r.bindings.find((b:any)=>b.role==='prosecutor_definition_31').text.replace(/\s+/g,' ')).toContain('public servant who represents the people in a criminal action');expect(r.roleQualification).toContain('private party does not');}
  for(const r of build().records.filter((r:any)=>r.workerRole==='school-crossing-guard')){expect(r.bindings.find((b:any)=>b.role==='exact_role_and_cross_reference').text.replace(/\s+/g,' ')).toContain('appointed pursuant to section two hundred eight-a');expect(r.bindings.find((b:any)=>b.role==='appointment_and_funding_dependency').sourceKey).toBe('ny:GMU:208-A');expect(r.roleQualification).toContain('county police department or police district');expect(r.roleQualification).toContain('charged Penal Law label is school crossing guard');expect(r.roleQualification).toContain('does not make the guard its employee');expect(r.roleQualification).toContain('requires an increase');}
 });
 it('pins actual enacted versions and dates instead of CJI leads or earlier drafts',()=>{
  const p=build();expect(p.enactments.map((a:any)=>[a.bill,a.chapter,a.signedDate,a.effectiveDate])).toEqual([['2013-s4160a','259','2013-07-31','2014-01-27'],['2013-s122b','196','2014-08-04','2014-11-01'],['2017-s367b','214','2018-08-24','2018-08-24'],['2007-a6011d','45','2008-04-23','2008-07-22']]);
  expect(p.enactments[0].text).toMatch(/one hundred eightieth day/);expect(p.enactments[1].text).toMatch(/first of November/);expect(p.enactments[2].text).toContain('take effect immediately');
  expect(p.records.filter((r:any)=>!r.chronology.initial.effectiveDate)).toEqual([]);
  const newlyBound=p.records.filter((r:any)=>r.chronology.initial.enactmentKey==='ny:enactment:2008:45');expect(newlyBound.map((r:any)=>[r.scope,r.workerRole])).toEqual(['3','11'].flatMap(scope=>roles.slice(2).map(role=>[scope,role])));
  for(const r of newlyBound){expect(r.chronology.initial.effectiveDate).toBe('2008-07-22');const b=r.chronology.initialEnactmentBinding;expect(b.scope).toBe(r.scope);expect(b.text.replace(/\s+/g,' ')).toContain(r.roleLabel);expect(p.enactments[3].text.slice(b.start,b.end)).toBe(b.text);}
  expect(p.enactments[3].text).toMatch(/ninetieth day/);expect(p.enactments[3].signatureRowHtml).toContain('04/23/2008');expect(p.enactments[3].signatureRowHtml).toContain('signed chap.45');expect(new Date(Date.parse('2008-04-23T00:00:00Z')+90*86400000).toISOString().slice(0,10)).toBe('2008-07-22');
  for(const r of p.records.filter((r:any)=>r.workerRole==='school-crossing-guard')){expect(r.chronology.initial.effectiveDate).toBe('2014-11-01');expect(r.chronology.appointmentAmendment.effectiveDate).toBe('2018-08-24');}
 });
 it('rejects coordinated evidence changes, altered dates and removed application qualifications',()=>{
  for(const key of ['ny:GMU:208-A','ny:PEN:120.05','ny:CPL:1.20']){const s=read('candidate-sources.json'),x=s.find((x:any)=>x.sourceKey===key);x.text+=' altered';x.contentSha256=hash(x.text);expect(()=>build(s)).toThrow();}
  for(let i=0;i<4;i++){const a=read('enactments.json');a[i].text+=' altered';a[i].contentSha256=hash(a[i].text);expect(()=>build(undefined,a)).toThrow('commencement');const b=read('enactments.json');b[i].effectiveDate='2026-12-03';expect(()=>build(undefined,b)).toThrow('commencement');}
  for(const bill of ['2013-s122','2013-s122a']){const a=read('enactments.json');a[1].bill=bill;expect(()=>build(undefined,a)).toThrow('commencement');}
  const wrongSigning=read('enactments.json');wrongSigning[2].signatureRowHtml=wrongSigning[2].signatureRowHtml.replace('signed chap.214','signed chap.196');wrongSigning[2].signatureRowSha256=hash(wrongSigning[2].signatureRowHtml);expect(()=>build(undefined,wrongSigning)).toThrow('commencement');
  const wrongOldVersion=read('enactments.json');wrongOldVersion[3].bill='2007-a6011c';expect(()=>build(undefined,wrongOldVersion)).toThrow('commencement');
  const wrongRole=build();wrongRole.records.find((r:any)=>r.workerRole==='city-marshal').chronology.initialEnactmentBinding.scope='11';expect(()=>validate(wrongRole)).toThrow('candidate changed');
  for(const field of ['roleQualification','summary','instruction','bindings']){const p=build();delete p.records[1][field];expect(()=>validate(p)).toThrow('candidate changed');}
 });
 it('adds one exact GMU identity while preserving all prior holds and partial follow-ups',async()=>{
  const {inventory:i}=await loadResearch();expect(i.counts).toMatchObject({packets:19,recordMappings:194,consequenceStatements:13,heldApplications:35,uniqueStatuteKeys:129,publicationReady:0});
  for(const scope of ['3','11']){const h=i.holds.find((h:any)=>h.id===`ny-pen-120-05-${scope}-held`);expect(h.researchFollowups.find((f:any)=>f.status.startsWith('partial_civic')).replacementCandidateIds).toHaveLength(5);expect(h.researchFollowups.find((f:any)=>f.status.startsWith('partial_medical'))).toBeDefined();}
  expect(i.holds.find((h:any)=>h.id==='ny-pen-120-05-11-held').researchFollowups.find((f:any)=>f.status.startsWith('partial_transit')).replacementCandidateIds).toHaveLength(14);
  for(const r of build().records){expect(r.publicationStatus).toMatch(/^blocked/);expect(r.translationDisposition.es).toBe('untranslated');}
 });
});
