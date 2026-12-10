import {describe,it,expect} from 'vitest';
import fs from 'node:fs';
import {build,validate,hash} from '../scripts/data-review/new-york-officer-firefighter/review.mjs';
import {loadResearch} from '../scripts/data-review/new-york-readiness/review.mjs';
const read=(f:string)=>JSON.parse(fs.readFileSync(new URL(`../scripts/data-review/new-york-officer-firefighter/${f}`,import.meta.url),'utf8'));
describe('NY officer/firefighter prerequisite research',()=>{
 it('enumerates three role applications only in subdivision 3 and replays exactly',()=>{
  const p=build();expect(p.records.map((r:any)=>[r.scope,r.workerRole])).toEqual([['3','police-officer'],['3','peace-officer'],['3','firefighter']]);expect(validate(read('candidate-review.json'))).toBe(true);expect(p.counts).toEqual({records:3,subdivisions:1,sources:22,reusedSources:17,newSources:5,newJudicialExcerpts:1,publishedChoices:0});
 });
 it('keeps lawful duty, obstructive intent, injury, animal means and conditional sentencing',()=>{
  for(const r of build().records){expect(r.summary).toContain('intent to prevent');expect(r.summary).toContain('does not add a separate intent to cause injury');expect(r.summary).toContain('Official status alone');expect(r.animalMeans).toContain('intent to obstruct');expect(r.statutoryGrade).toBe('D felony');expect(r.sentencingSummary).toContain('If state-prison commitment is imposed');expect(r.sentencingSummary).toContain('2–7');expect(r.sentencingSummary).toContain('1.5–3');}
 });
 it('binds designation and agency certification without treating voluntary accreditation as mandatory',()=>{
  const r=build().records[0],b=r.bindings.find((b:any)=>b.role==='exact_officer_definition');expect(b.text).toMatch(/^34\. "Police officer/);expect(b.text).toContain('where such department is certified');expect(r.roleQualification).toContain('for specified agencies');expect(r.roleQualification).toContain('distinct from the voluntary accreditation');expect(r.bindings.some((b:any)=>b.sourceKey==='ny:EXC:846-H')).toBe(true);
  const s=read('candidate-sources.json').find((s:any)=>s.sourceKey==='ny:EXC:846-H');expect(s.text).toContain('voluntary opportunity');expect(s.text).toContain('mandatory certification');expect(s.text).toContain('revoke or withhold');
 });
 it('retains peace-officer special-duty alternatives and court-security limits rather than generic police powers',()=>{
  const r=build().records[1];expect(r.roleQualification).toContain('listed in CPL 2.10');expect(r.roleQualification).toContain('not an offense-wide declaration');expect(r.dutyContext).toContain('whether or not pursuant to special duties');expect(r.dutyContext).toContain('felony-in-presence and timing');expect(r.dutyContext).toContain('not every peace officer');
  const s=read('candidate-sources.json');expect(s.find((s:any)=>s.sourceKey==='ny:CPL:2.10').text).toContain('only the following persons');expect(s.find((s:any)=>s.sourceKey==='ny:CPL:2.20').text).toContain('for purposes of defense and indemnification');expect(s.find((s:any)=>s.sourceKey==='ny:CPL:140.25').text).toContain('whether or not he is acting pursuant to his');
 });
 it('does not turn a stop into blanket frisk authority or a firefighter into an officer',()=>{
  const p=build();expect(p.records[0].dutyContext).toContain('reasonable suspicion of danger of physical injury');expect(p.records[0].dutyContext).toContain('a stop alone is not blanket search authority');
  const f=p.records[2],b=f.bindings.find((b:any)=>b.role==='exact_role_and_qualification');expect(b.text.replace(/\s+/g,' ')).toBe('firefighter, including a firefighter acting as a paramedic or emergency medical technician administering first aid in the course of performance of duty as such firefighter');expect(f.roleQualification).toContain('not another offense');expect(f.dutyContext).toContain('No police arrest, stop or search power');expect(f.bindings.some((b:any)=>b.role==='role_and_duty_context_with_limits')).toBe(false);
 });
 it('binds the actual Martin holding and preserves its concession and factual limits',()=>{
  const p=build(),j=p.judicialEvidence[0];expect(j.sourceKey).toBe('ny:judicial:2007:00327');expect(j.decisionDate).toBe('2007-01-16');expect(j.text).toContain('does not support');expect(j.text).toContain('conceded the element');expect(j.text).toContain('entitled to a new trial');expect(j.qualification).toContain('does not hold that the officers acted unlawfully');expect(j.rawDocumentRetained).toBe(false);expect(j.acquisition).toContain('HTTP 403');for(const r of p.records.slice(1))expect(r.judicialQualification.application).toContain('no identical factual holding');
 });
 it('validates every exact source span and leaves older dates and prospective alternatives uncleared',()=>{
  const s=read('candidate-sources.json');for(const r of build().records){for(const b of r.bindings){const source=s.find((s:any)=>s.sourceKey===b.sourceKey);expect(b.contentSha256).toBe(source.contentSha256);expect(source.text.slice(b.start,b.end)).toBe(b.text);}expect(r.chronology.effectiveDate).toBeNull();expect(r.chronology.status).toMatch(/^held/);expect(r.chronology.currentSourceLimit).toContain('not asserted as currently applicable');expect(r.translationDisposition.es).toBe('untranslated');expect(r.publicationStatus).toMatch(/^blocked/);}
 });
 it('rejects coordinated statute/judicial mutation, a wrong court holding and removed qualifications',()=>{
  for(const key of ['ny:CPL:2.10','ny:CPL:2.20','ny:CPL:140.10','ny:CPL:140.25','ny:CPL:140.50','ny:EXC:846-H','ny:PEN:120.05','ny:CPL:1.20']){const s=read('candidate-sources.json'),v=s.find((s:any)=>s.sourceKey===key);v.text+=' alteration';v.contentSha256=hash(v.text);expect(()=>build(s)).toThrow();}
  for(const field of ['text','qualification','sourceUrl','decisionDate']){const j=read('judicial-evidence.json');j[0][field]+=' alteration';j[0].contentSha256=hash(j[0].text);expect(()=>build(undefined,j)).toThrow('Judicial');}
  for(const field of ['roleQualification','dutyContext','chronology','judicialQualification','bindings']){const p=build();delete p.records[1][field];expect(()=>validate(p)).toThrow('candidate changed');}
 });
 it('keeps all original holds and prior follow-ups in independently counted full scope',async()=>{
  const {inventory:i}=await loadResearch();expect(i.counts).toMatchObject({packets:20,recordMappings:200,consequenceStatements:13,heldApplications:35,uniqueStatuteKeys:132,retainedTextVersions:132,conflictingKeys:0,publicationReady:0});const h=i.holds.find((h:any)=>h.id==='ny-pen-120-05-3-held');expect(h.researchFollowups.find((f:any)=>f.status.startsWith('partial_officer')).replacementCandidateIds).toHaveLength(3);expect(h.researchFollowups.find((f:any)=>f.status.startsWith('partial_utility')).replacementCandidateIds).toHaveLength(3);expect(h.researchFollowups.some((f:any)=>f.status.startsWith('partial_medical'))).toBe(true);expect(i.holds.find((h:any)=>h.id==='ny-pen-120-05-11-held').researchFollowups.some((f:any)=>f.status.startsWith('partial_officer'))).toBe(false);
 });
});
