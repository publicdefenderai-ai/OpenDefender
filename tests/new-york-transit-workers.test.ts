import fs from 'node:fs';
import {describe,it,expect} from 'vitest';
// @ts-ignore research module
import {build,validate,hash} from '../scripts/data-review/new-york-transit-workers/review.mjs';
// @ts-ignore shared collector
import {loadResearch} from '../scripts/data-review/new-york-readiness/review.mjs';
const read=(f:string)=>JSON.parse(fs.readFileSync('scripts/data-review/new-york-transit-workers/'+f,'utf8'));
describe('NY transit role applications',()=>{
 it('independently pins all fourteen roles and their exact subdivision',()=>{
  expect(validate(read('candidate-review.json'))).toBe(true);
  expect(build().records.map((r:any)=>r.workerRole)).toEqual(['train-operator','ticket-inspector','conductor','signalperson','bus-operator','station-agent','station-cleaner','terminal-cleaner','station-customer-assistant','traffic-checker','ticket-media','revenue-handler','maintenance-worker','supervisor']);
  for(const r of build().records){expect(r.scope).toBe('11');const b=r.bindings.find((b:any)=>b.role==='exact_role');expect(b.text.replace(/\s+/g,' ')).toBe(r.roleLabel);expect(r.bindings.find((b:any)=>b.role==='held_conduct').text).toContain(b.text);expect(r.statutoryGrade).toBe('D felony');expect(r.sentencingSummary).toContain('If state-prison commitment is imposed');expect(r.sentencingSummary).toContain('1.5–3 years');}
 });
 it('keeps authorization and operational duty conditions for every role rather than generic employment',()=>{
  for(const r of build().records){expect(r.summary).toContain('intent to cause physical injury');expect(r.summary).toContain('No separate subdivision 3 intent');expect(r.employerQualification).toContain('whose operation is authorized');expect(r.bindings.find((b:any)=>b.role==='authorized_employer').text.replace(/\s+/g,' ')).toBe(r.employerQualification);expect(r.operationalDutyQualification).toContain('on or directly related');expect(r.operationalDutyQualification).toContain('Generic ferry operation or revenue handling does not bypass');}
  const rows=build().records;for(const r of rows.filter((r:any)=>['ticket-media','revenue-handler'].includes(r.workerRole))){expect(r.roleQualification).toContain('revenues therefrom');expect(r.bindings.find((b:any)=>b.role==='complete_ticket_revenue_role').text.replace(/\s+/g,' ')).toContain('for use on a train, bus, or ferry or the collection or handling of revenues therefrom');}expect(rows.find((r:any)=>r.workerRole==='supervisor').maintenanceRoleScope).toContain('not every manager');expect(rows.find((r:any)=>r.workerRole==='maintenance-worker').maintenanceRoleScope).toContain('troubleshooting');
 });
 it('pins enacted chronology without turning an amendment date into all initial dates',()=>{
  const p=build();expect(p.enactments.map((a:any)=>[a.chapter,a.signedDate,a.effectiveDate])).toEqual([['233','2022-06-27','2022-09-25'],['55','2024-04-20','2024-07-19'],['281','2016-08-19','2016-11-01'],['472','2015-11-20','2016-11-01'],['598','2002-09-24','2002-11-01'],['607','2003-09-30','2003-11-01'],['100','2006-06-13','2006-11-01']]);
  expect(p.enactments[1].text.startsWith('PART Z')).toBe(true);expect(p.enactments[1].text).not.toContain('PART AA');expect(p.enactments[1].text).toMatch(/§ 3\. This act shall take effect on the ninetieth day/);
  expect(p.records.filter((r:any)=>r.chronology.initial.effectiveDate===null)).toEqual([]);
  expect(p.records.slice(0,6).map((r:any)=>[r.workerRole,r.chronology.initial.effectiveDate])).toEqual([['train-operator','2002-11-01'],['ticket-inspector','2002-11-01'],['conductor','2002-11-01'],['signalperson','2006-11-01'],['bus-operator','2002-11-01'],['station-agent','2003-11-01']]);
  for(const r of p.records.slice(0,6)){const b=r.chronology.initialEnactmentBinding,a=p.enactments.find((a:any)=>a.sourceKey===b.sourceKey);expect(a.text.slice(b.start,b.end)).toBe(b.text);expect(b.text.replace(/\s+/g,' ')).toContain(r.roleLabel);expect(b.scope).toBe('11');}
  const original=p.enactments.find((a:any)=>a.chapter==='598');expect(original.bill).toBe('2001-a11756');expect(original.text).toMatch(/take effect immediately; provided that section one/);expect(original.text).toContain('first day of November');expect(original.text).not.toContain('station agent');expect(original.text).not.toContain('signalperson');
  expect(p.enactments.find((a:any)=>a.chapter==='607').bill).toBe('2003-s3479a');expect(p.enactments.find((a:any)=>a.chapter==='100').bill).toBe('2005-a8351');
  expect(p.records.find((r:any)=>r.workerRole==='traffic-checker').chronology.initial.effectiveDate).toBe('2024-07-19');expect(p.records.find((r:any)=>r.workerRole==='station-customer-assistant').chronology.initial.effectiveDate).toBe('2022-09-25');
  for(const r of p.records.filter((r:any)=>['station-cleaner','terminal-cleaner'].includes(r.workerRole)))expect(r.chronology.cleanerContingency.enactmentKey).toBe('ny:enactment:2015:472');
 });
 it('retains the actual CJI transit distinction and honest excerpt provenance',()=>{
  const i=build().records[0].instruction;expect(i.rawDocumentRetained).toBe(false);expect(i.text).toContain('employees in paragraph [1]');expect(i.text).toContain('assigned duty');expect(i.text).toContain('on or directly related');
 });
 it('rejects coordinated statute/enactment mutations, date changes and lost qualifiers',()=>{
  const s=read('candidate-sources.json');s[0].text+=' altered';s[0].contentSha256=hash(s[0].text);expect(()=>build(s)).toThrow();
  for(let i=0;i<7;i++){const a=read('enactments.json');a[i].text+=' altered';a[i].contentSha256=hash(a[i].text);expect(()=>build(undefined,a)).toThrow('commencement');const b=read('enactments.json');b[i].effectiveDate=b[i].signedDate;expect(()=>build(undefined,b)).toThrow('commencement');}
  const wrongVersion=read('enactments.json');wrongVersion[4].bill='2001-s2305b';expect(()=>build(undefined,wrongVersion)).toThrow('commencement');
  const wrongSigning=read('enactments.json');wrongSigning[5].signatureRowHtml=wrongSigning[5].signatureRowHtml.replace('09/30/2003','09/30/2002');wrongSigning[5].signatureRowSha256=hash(wrongSigning[5].signatureRowHtml);expect(()=>build(undefined,wrongSigning)).toThrow('commencement');
  const wrongRole=build();wrongRole.records[3].chronology.initialEnactmentBinding=wrongRole.records[0].chronology.initialEnactmentBinding;expect(()=>validate(wrongRole)).toThrow('candidate changed');
  for(const field of ['roleQualification','employerQualification','operationalDutyQualification','instruction','bindings']){const p=build();delete p.records[0][field];expect(()=>validate(p)).toThrow('candidate changed');}
 });
 it('preserves all original holds and earlier medical applications in the full inventory',async()=>{
  const {inventory:i}=await loadResearch();expect(i.counts).toMatchObject({packets:20,recordMappings:200,consequenceStatements:13,heldApplications:35,uniqueStatuteKeys:132,publicationReady:0});
  const h=i.holds.find((h:any)=>h.id==='ny-pen-120-05-11-held');expect(h.researchFollowups).toHaveLength(4);expect(h.researchFollowups.find((f:any)=>f.status.startsWith('partial_utility')).replacementCandidateIds).toHaveLength(2);expect(h.researchFollowups.find((f:any)=>f.status.startsWith('partial_transit')).replacementCandidateIds).toHaveLength(14);expect(h.researchFollowups.find((f:any)=>f.status.startsWith('partial_medical')).replacementCandidateIds).toHaveLength(6);
  for(const r of build().records){expect(r.publicationStatus).toMatch(/^blocked/);expect(r.translationDisposition).toEqual({en:'research_source_language',es:'untranslated',zh:'untranslated'});}
 });
});
