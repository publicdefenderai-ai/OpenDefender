import fs from 'node:fs';
import {describe,it,expect} from 'vitest';
// @ts-ignore candidate research
import {build,validate,hash} from '../scripts/data-review/new-york-medical-public-workers/review.mjs';
// @ts-ignore shared collector
import {loadResearch} from '../scripts/data-review/new-york-readiness/review.mjs';
const dir='scripts/data-review/new-york-medical-public-workers/';
const read=(name:string)=>JSON.parse(fs.readFileSync(dir+name,'utf8'));
const six=['registered-nurse','practical-nurse','ems-paramedic','ems-technician','public-health-sanitarian','nyc-public-health-sanitarian'];
describe('NY medical/public-health assault roles',()=>{
 it('pins each of thirteen roles to its own subdivision and does not invent an ED arm in11',()=>{
  expect(validate(read('candidate-review.json'))).toBe(true);const rows=build().records;
  expect(rows.filter((r:any)=>r.scope==='3').map((r:any)=>r.workerRole)).toEqual([...six,'hospital-emergency-personnel']);
  expect(rows.filter((r:any)=>r.scope==='11').map((r:any)=>r.workerRole)).toEqual(six);
  expect(new Set(rows.map((r:any)=>r.candidateId)).size).toBe(13);
  for(const r of rows){const b=r.bindings.find((b:any)=>b.role==='exact_role_label');expect(b.text.replace(/\s+/g,' ')).toBe(r.roleLabel);expect(r.bindings.find((b:any)=>b.role==='held_conduct').text).toContain(b.text);expect(r.statutoryGrade).toBe('D felony');expect(r.sentencingSummary).toContain('If state-prison commitment is imposed');expect(r.sentencingSummary).toContain('1.5–3 years');}
 });
 it('keeps lawful-duty obstruction and injury-intent assigned-duty alternatives distinct',()=>{
  for(const r of build().records){
   if(r.scope==='3'){expect(r.summary).toContain('intent to prevent');expect(r.summary).toContain('lawful duty');expect(r.summary).toContain('No separate intent-to-cause-injury');}
   else {expect(r.summary).toContain('intent to cause physical injury');expect(r.summary).toContain('performing an assigned duty');expect(r.summary).toContain('does not add subdivision 3');expect(r.animalMeans).toContain('No identical express animal clause');}
  }
 });
 it('binds different nursing license references and does not equate EMS roles with any responder',()=>{
  const rows=build().records;
  for(const r of rows.filter((r:any)=>r.workerRole==='registered-nurse')){expect(r.bindings.map((b:any)=>b.sourceKey)).toContain('ny:EDN:6905');expect(r.bindings.map((b:any)=>b.sourceKey)).not.toContain('ny:EDN:6906');}
  for(const r of rows.filter((r:any)=>r.workerRole==='practical-nurse'))expect(r.bindings.map((b:any)=>b.sourceKey)).toContain('ny:EDN:6906');
  for(const r of rows.filter((r:any)=>r.workerRole.startsWith('ems-'))){expect(r.bindings.map((b:any)=>b.sourceKey)).toEqual(expect.arrayContaining(['ny:PBH:3001','ny:PBH:3002']));expect(r.applicableLimits.join(' ')).toContain('does not itself define paramedic');expect(r.applicableLimits.join(' ')).toContain('ambulance driver is not automatically');}
 });
 it('retains all four sanitarian regulatory/title holds and limits emergency-department context',()=>{
  const rows=build().records,san=rows.filter((r:any)=>r.workerRole.includes('sanitarian'));expect(san).toHaveLength(4);
  for(const r of san){expect(r.applicableLimits.join(' ')).toContain('11.110/.111');expect(r.applicableLimits.join(' ')).toContain('remain unacquired');expect(r.applicableLimits.join(' ')).toContain('no separate NYC-title definition');}
  const ed=rows.find((r:any)=>r.workerRole==='hospital-emergency-personnel');expect(ed.applicableLimits.join(' ')).toContain('not any hospital department');expect(ed.applicableLimits.join(' ')).toContain('does not define every aspect');expect(ed.animalMeans).toContain('not repeated in that express means list');
 });
 it('limits Bueno to its actual EMT facts and branch rather than other roles or every on-duty injury',()=>{
  const rows=build().records,withCase=rows.filter((r:any)=>r.judicialQualification);expect(withCase.map((r:any)=>[r.scope,r.workerRole])).toEqual([['3','ems-paramedic'],['3','ems-technician']]);
  for(const r of withCase){expect(r.judicialQualification.evidence.opinionPart).toBe('majority');expect(r.judicialQualification.summary).toContain('particular EMT-return-to-ambulance facts');expect(r.judicialQualification.summary).toContain('not a rule that any on-duty injury');expect(r.judicialQualification.evidence.rawDocumentRetained).toBe(false);}
 });
 it('pins three enacted date rules and does not elevate older CJI dates to independent commencement',()=>{
  const p=build();expect(p.enactments.map((a:any)=>[a.chapter,a.effectiveDate])).toEqual([['318','2010-11-01'],['487','2016-02-18'],['472','2016-11-01']]);
  expect(p.enactments.find((a:any)=>a.chapter==='487').text).toMatch(/ninetieth day/);expect(p.enactments.find((a:any)=>a.chapter==='487').text).not.toContain('convictions entered');
  const missing=p.records.filter((r:any)=>r.chronology.effectiveDate===null);expect(missing.map((r:any)=>r.workerRole)).toEqual(['ems-paramedic','ems-technician','hospital-emergency-personnel']);expect(missing.every((r:any)=>r.scope==='3')).toBe(true);
  for(const index of [0,1,2]){const a=read('enactments.json');a[index].effectiveDate='2015-11-20';expect(()=>build(undefined,a)).toThrow('commencement');}
 });
 it('rejects coordinated source and enacted-text mutations, changed binding and altered judicial gloss',()=>{
  for(const key of ['ny:EDN:6905','ny:PBH:3001','ny:EDN:6902','ny:PEN:120.05']){const s=read('candidate-sources.json'),x=s.find((x:any)=>x.sourceKey===key);x.text+=' altered';x.contentSha256=hash(x.text);expect(()=>build(s)).toThrow();}
  const a=read('enactments.json');a[1].text+=' altered';a[1].contentSha256=hash(a[1].text);expect(()=>build(undefined,a)).toThrow('commencement');
  const p=build();p.records[0].bindings[2].text='any worker';expect(()=>validate(p)).toThrow('candidate changed');
  const j=read('judicial-excerpt.json');j.opinionPart='dissent';expect(()=>build(undefined,undefined,undefined,j)).toThrow('excerpt changed');
 });
 it('preserves full scope, original partial holds and all publication prerequisites',async()=>{
  const r=await loadResearch();expect(r.inventory.counts).toMatchObject({packets:13,recordMappings:139,consequenceStatements:13,heldApplications:35,uniqueStatuteKeys:107,publicationReady:0});
  for(const [scope,n] of [['3',7],['11',6]]){const hold=r.inventory.holds.find((h:any)=>h.id===`ny-pen-120-05-${scope}-held`);expect(hold.researchFollowups).toHaveLength(1);expect(hold.researchFollowups[0].replacementCandidateIds).toHaveLength(n);expect(hold.researchFollowups[0].status).toContain('partial_medical_worker');expect(hold.researchFollowups[0].status).toContain('other_roles_and_publication_still_blocked');}
  expect(build().records.every((r:any)=>r.translationDisposition.es==='untranslated'&&r.publicationStatus.startsWith('blocked'))).toBe(true);
 });
});
