import {describe,it,expect} from 'vitest';import fs from 'node:fs';
import {build,validate,hash} from '../scripts/data-review/new-york-institutional-consent/review.mjs';
import {loadResearch} from '../scripts/data-review/new-york-readiness/review.mjs';
const read=(f:string)=>JSON.parse(fs.readFileSync(new URL(`../scripts/data-review/new-york-institutional-consent/${f}`,import.meta.url),'utf8'));
const grounds=['e','f','g','i','j','k'];
describe('NY institutional consent applications',()=>{
 it('independently enumerates six grounds for each contact subdivision with exact replay',()=>{
  const p=build();expect(p.records.map((r:any)=>[r.scope,r.ground])).toEqual(['1','2','3'].flatMap(s=>grounds.map(g=>[s,g])));expect(validate(read('candidate-review.json'))).toBe(true);expect(p.counts).toEqual({records:18,contactSubdivisions:3,incapacityGrounds:6,sources:22,reusedSources:20,newSources:2,originalHoldsLinked:18,newInstructionExcerpts:3,publishedChoices:0});
 });
 it('locates outer ground letters rather than nested roman employee labels',()=>{
  for(const r of build().records){const b=r.bindings.find((b:any)=>b.role==='exact_institutional_ground');expect(b.text).toMatch(new RegExp(`^\\(${r.ground}\\)`));if(r.ground==='i'){expect(b.text).toMatch(/^\(i\) a resident or inpatient/);expect(b.text).not.toContain('DOCCS');}if(r.ground==='j')expect(b.text).toMatch(/^\(j\) detained/);}
 });
 it('keeps all inner actor routes separate and exactly source-bound',()=>{
  const counts={e:4,f:2,g:1,i:2,j:2,k:1},sources=read('candidate-sources.json');for(const r of build().records){expect(r.actorAlternatives).toHaveLength(counts[r.ground as keyof typeof counts]);for(const a of r.actorAlternatives){for(const b of [a.groundBinding,a.actorBinding]){const s=sources.find((s:any)=>s.sourceKey===b.sourceKey);expect(s.contentSha256).toBe(b.contentSha256);expect(s.text.slice(b.start,b.end)).toBe(b.text);}expect(a.actorBinding.start).toBeGreaterThanOrEqual(a.groundBinding.start);expect(a.actorBinding.end).toBeLessThanOrEqual(a.groundBinding.end);}}
  const e=build().records.find((r:any)=>r.ground==='e');expect(e.actorAlternatives.map((a:any)=>a.id)).toEqual(['e-i-A','e-i-B','e-ii','e-iii']);expect(e.actorAlternatives[1].actorBinding.text).toMatch(/^\(B\)/);expect(e.actorAlternatives[2].actorBinding.text).toMatch(/^\(ii\)/);
 });
 it('keeps written notice and contracting conditions on the specified routes',()=>{
  const r=build().records;expect(r.find((x:any)=>x.ground==='e').noticeAndExclusions).toContain('(e)(iii)');expect(r.find((x:any)=>x.ground==='e').actorAlternatives[3].summary).toContain('written notice');expect(r.find((x:any)=>x.ground==='f').actorAlternatives[1].summary).toContain('written agreement for a volunteer or government employee');expect(r.find((x:any)=>x.ground==='g').noticeAndExclusions).toContain('does not state the same');expect(r.find((x:any)=>x.ground==='i').actorAlternatives[1].summary).toContain('consultants, contractors and volunteers');
 });
 it('preserves the consenting-adult service-recipient exclusion and narrow OCFS placement',()=>{
  for(const r of build().records.filter((r:any)=>r.ground==='i')){expect(r.noticeAndExclusions).toContain('developmental disability');expect(r.noticeAndExclusions).toContain('is or was receiving services');expect(r.noticeAndExclusions).toContain('consenting adult');expect(r.noticeAndExclusions).toContain('has consented');}
  for(const r of build().records.filter((r:any)=>r.ground==='g')){expect(r.institutionalStatus).toContain('and in residential care');expect(r.actorAlternatives[0].summary).toContain('operated by OCFS');}
 });
 it('separates actual custodians from knowing officials and continuing from expired supervision',()=>{
  const p=build(),j=p.records.find((r:any)=>r.ground==='j'),k=p.records.find((r:any)=>r.ground==='k');expect(j.actorAlternatives[0].summary).toContain('is detaining or maintaining custody');expect(j.actorAlternatives[0].summary).not.toContain('should know');expect(j.actorAlternatives[1].summary).toContain('reasonably should know');expect(k.actorAlternatives[0].summary).toContain('while the person remains');expect(k.institutionalStatus).toContain('after supervision has ended does not satisfy');
 });
 it('distinguishes ordinary marriage defense, nonmarriage element and no inferred probation defense',()=>{
  for(const r of build().records){expect(r.marriageTreatment).toBe(['e','j'].includes(r.ground)?'defense':['f','g','i'].includes(r.ground)?'element':'none');if(r.marriageTreatment==='defense'){expect(r.defense).toContain('solely');expect(r.defense).toContain('not the separate 130.10(1) affirmative defense');expect(r.bindings.some((b:any)=>b.role==='ground_specific_marriage_defense')).toBe(true);}else if(r.marriageTreatment==='element')expect(r.defense).toContain('part of this incapacity ground itself');else expect(r.defense).toContain('does not list local probation');expect(r.otherDefenseLimits).toContain('not imported into these institutional grounds');expect(r.otherDefenseLimits).toContain('not automatically extended');expect(r.otherDefenseLimits).toContain('Paragraph (h)');}
 });
 it('binds the correct hospital/local-facility definitions and ordinary penalty for every contact',()=>{
  const sources=read('candidate-sources.json');expect(sources.find((s:any)=>s.sourceKey==='ny:COR:400').text).toContain('designated as such by the commissioner of mental hygiene');for(const r of build().records){expect(r.statutoryGrade).toBe('class A misdemeanor');expect(r.sentencingSummary).toContain('364 days');expect(r.sentencingSummary).toContain('$1,000');expect(r.summary).toContain('not rewritten as penetration');const b=r.bindings.find((b:any)=>b.role==='contact_definition');expect(b.text).toContain(r.scope==='1'?'Vaginal':r.scope==='2'?'Oral':'Anal');for(const b of r.bindings){const s=sources.find((s:any)=>s.sourceKey===b.sourceKey);expect(s.text.slice(b.start,b.end)).toBe(b.text);expect(b.contentSha256).toBe(s.contentSha256);}}
 });
 it('does not backdate probation to either signing or the contact rewrite',()=>{
  const p=build();expect([p.enactment.bill,p.enactment.chapter,p.enactment.signedDate,p.enactment.effectiveDate]).toEqual(['2023-s2922','503','2024-11-22','2025-11-01']);expect(p.enactment.text).toContain('first of November next succeed-');expect(p.enactment.signatureRowHtml).toContain('11/22/2024');for(const r of p.records){expect(r.chronology.contactRewrite.effectiveDate).toBe('2024-09-01');if(r.ground==='k'){expect(r.chronology.institutionalGround.effectiveDate).toBe('2025-11-01');const b=r.chronology.institutionalGround.conductBinding;expect(b.text).toMatch(/^\(k\) under/);expect(p.enactment.text.slice(b.start,b.end)).toBe(b.text);}else expect(r.chronology.institutionalGround.effectiveDate).toBeNull();expect(r.instruction.scope).toBe(r.scope);expect(r.instruction.text).toContain('effective date of an added paragraph');}
 });
 it('rejects coordinated source, date, instruction and actor-scope mutations',()=>{
  for(const key of ['ny:PEN:130.05','ny:PEN:130.10','ny:COR:400','ny:COR:272']){const s=read('candidate-sources.json'),x=s.find((s:any)=>s.sourceKey===key);x.text+=' altered';x.contentSha256=hash(x.text);expect(()=>build(s)).toThrow();}
  for(const date of ['2024-09-01','2024-11-22','2024-11-01']){const a=read('enactment.json');a.effectiveDate=date;expect(()=>build(undefined,a)).toThrow('commencement');}const a=read('enactment.json');a.text+=' altered';a.contentSha256=hash(a.text);expect(()=>build(undefined,a)).toThrow('commencement');
  const i=read('instruction-excerpts.json');i[1].scope='1';expect(()=>build(undefined,undefined,i)).toThrow('Instruction');for(const field of ['actorAlternatives','noticeAndExclusions','defense','chronology','registration']){const p=build();delete p.records[0][field];expect(()=>validate(p)).toThrow('candidate changed');}
 });
 it('links all 18 original holds and the existing registration profile without activating anything',async()=>{
  const {inventory:i}=await loadResearch();expect(i.counts).toMatchObject({packets:18,recordMappings:189,consequenceStatements:13,heldApplications:35,uniqueStatuteKeys:117,retainedTextVersions:117,conflictingKeys:0,publicationReady:0});for(const r of build().records){const h=i.holds.find((h:any)=>h.id===r.candidateId+'-held');expect(h.researchFollowups.find((f:any)=>f.status.startsWith('institutional_research')).replacementCandidateIds).toEqual([r.candidateId]);expect(r.registration.packet).toBe('new-york-registration');expect(r.registration.packetHash).toMatch(/^[a-f0-9]{64}$/);expect(r.publicationStatus).toMatch(/^blocked/);expect(r.translationDisposition.es).toBe('untranslated');}
 });
});
