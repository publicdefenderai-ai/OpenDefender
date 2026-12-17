import {describe,it,expect} from 'vitest';
// @ts-ignore research module
import {loadResearch,hash} from '../scripts/data-review/new-york-readiness/review.mjs';
// @ts-ignore research module
import {loadQualifications,attachQualifications} from '../scripts/data-review/new-york-readiness/qualifications.mjs';
describe('NY full-state qualification accounting',()=>{
 it('preserves full research scope, existing holds and all nonqualification prerequisites',async()=>{
  const {inventory:i}=await loadResearch();
  expect(i.counts).toMatchObject({packets:20,recordMappings:200,consequenceStatements:13,heldApplications:37,uniqueStatuteKeys:141,qualificationProfiles:12,publicationReady:0});
  expect(i.records.every((r:any)=>r.remainingRequirements.includes('API_source_comparison')&&r.readiness==='not_publication_ready')).toBe(true);
  expect(i.holds).toHaveLength(37);
  expect(i.registrationPrerequisite.researchStatements).toHaveLength(13);
  expect(i.registrationPrerequisite.researchStatus).toBe('research_supplied_integration_and_application_review_pending');
 });
 it('independently accounts for all four mischief and seven trespass subdivisions without merging camp applications into schools',async()=>{
  const {inventory:i}=await loadResearch();
  const q=(id:string)=>i.records.find((r:any)=>r.id===id).researchQualifications.filter((q:any)=>q.kind==='instruction_qualifications').map((q:any)=>q.qualification);
  expect(q('ny-vandalism').map((r:any)=>r.subdivision).sort()).toEqual(['(1)','(2)','(3)','(4)']);
  const trespass=q('ny-trespass-after-warning');expect(trespass).toHaveLength(9);
  expect([...new Set(trespass.map((r:any)=>r.subdivision))].sort()).toEqual(['(a)','(b)','(c)','(d)','(e)','(f)','(g)']);
  expect(trespass.filter((r:any)=>r.status==='camp_regulation_and_application_hold').map((r:any)=>r.scope)).toEqual(['overnight-camp-posted','day-camp-posted']);
  expect(i.qualificationHolds.filter((h:any)=>!['new-york-predicate-procedures','new-york-sanitarian-qualifications','new-york-theft-court'].includes(h.profile)).map((h:any)=>h.scope).sort()).toEqual(['140.10(g)','day-camp-posted','overnight-camp-posted']);
  expect(i.qualificationHolds.every((h:any)=>h.clearsHold===false)).toBe(true);
 });
 it('retains exact qualified copy and narrow chronology instead of generic research-complete flags',async()=>{
  const {inventory:i}=await loadResearch();
  const l=i.records.find((r:any)=>r.id==='ny-petit-larceny');
  const copy=l.researchQualifications.find((p:any)=>p.kind==='informational_copy');
  expect(copy.qualification.items.find((i:any)=>i.key==='claim-of-right').content.en.text).toContain('prosecution must disprove beyond a reasonable doubt');expect(copy.qualification.replacementMode).toBe('replace_entire_urgentActions_array_not_append');
  const chronology=i.qualificationProfiles.find((p:any)=>p.kind==='2019_misdemeanor_imprisonment_chronology');
  expect(chronology.context.effectiveDate).toBe('2019-04-12');
  expect(chronology.scope).toContain('not every offense or dependency amendment');
  const stolen=i.records.find((r:any)=>r.id==='ny-criminal-possession-of-stolen-property').researchQualifications.find((q:any)=>q.kind==='informational_copy');
  expect(stolen.qualification.items.find((x:any)=>x.key==='alternative-intents').content.en.text).toContain('permissive inference of intent');
  expect(l.researchQualifications.every((p:any)=>p.publicationReady===false)).toBe(true);
 });
 it('rejects missing dependencies and coordinated replacement of their text/hash',async()=>{
  const r=await loadResearch(),p=await loadQualifications();
  r.sources=r.sources.filter((s:any)=>s.sourceKey!=='ny:PBH:1392');
  expect(()=>attachQualifications(r,p)).toThrow('statute missing');
  const a=await loadResearch(),s=a.sources.find((s:any)=>s.sourceKey==='ny:PEN:15.05');
  s.versions[0].text+=' changed';s.versions[0].contentSha256=hash(s.versions[0].text);
  expect(()=>attachQualifications(a,p)).toThrow('version missing');
 });
 it('rejects lost parent identity or shifted statutory evidence span',async()=>{
  const r=await loadResearch(),p=await loadQualifications();
  r.inventory.records=r.inventory.records.filter((r:any)=>r.id!=='ny-vandalism');
  expect(()=>attachQualifications(r,p)).toThrow('parent identity');
  const rWithParents=await loadResearch();
  const q=await loadQualifications();q.find((p:any)=>p.name==='new-york-mischief-trespass-instructions').packet.records[0].statutoryEvidence.start++;
  expect(()=>attachQualifications(rWithParents,q)).toThrow('span mismatch');
 });
});
