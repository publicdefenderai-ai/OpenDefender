import {describe,it,expect} from 'vitest';
import fs from 'node:fs';
import {build,validate,hash} from '../scripts/data-review/new-york-utility-sanitation/review.mjs';
import {loadResearch} from '../scripts/data-review/new-york-readiness/review.mjs';
const read=(file:string)=>JSON.parse(fs.readFileSync(new URL(`../scripts/data-review/new-york-utility-sanitation/${file}`,import.meta.url),'utf8'));
describe('NY utility and sanitation prerequisite research',()=>{
 it('replays five independently enumerated roles without inventing a utility branch in 11',()=>{
  const p=build();expect(p.records.map((r:any)=>[r.scope,r.workerRole])).toEqual([['3','sanitation-enforcement-agent'],['3','nyc-sanitation-worker'],['3','utility-employee'],['11','sanitation-enforcement-agent'],['11','nyc-sanitation-worker']]);expect(validate(read('candidate-review.json'))).toBe(true);
  expect(p.counts).toEqual({records:5,subdivisions:2,sources:18,reusedSources:16,newSources:2,enactedChapters:4,reusedEnactments:1,newEnactments:3,publishedChoices:0});
 });
 it('keeps obstruction, injury intent, non-transit duties and optional animal means separate',()=>{
  for(const r of build().records){expect(r.statutoryGrade).toBe('D felony');expect(r.sentencingSummary).toContain('2–7');expect(r.sentencingSummary).toMatch(/post-release/);
   if(r.scope==='3'){expect(r.summary).toContain('intent to prevent');expect(r.summary).toContain('does not add a separate intent to cause injury');expect(r.animalMeans).toContain('intent to obstruct');}
   else{expect(r.summary).toContain('intent to cause physical injury');expect(r.summary).toContain('non-transit');expect(r.summary).toContain('assigned duty');expect(r.animalMeans).toContain('No identical');}
  }
 });
 it('binds the full utility qualification and does not spread it to sanitation',()=>{
  const p=build(),utility=p.records.find((r:any)=>r.workerRole==='utility-employee');expect(utility.summary).toContain('in the course of performing an essential service');expect(utility.bindings.find((b:any)=>b.role==='exact_role_and_essential_service_predicate').text.replace(/\s+/g,' ')).toBe('employee of any entity governed by the public service law in the course of performing an essential service');
  expect(utility.bindings.filter((b:any)=>b.sourceKey.startsWith('ny:PBS:')).map((b:any)=>b.sourceKey)).toEqual(['ny:PBS:2','ny:PBS:5']);expect(utility.roleQualification).toContain('suspensions/exemptions');expect(utility.roleQualification).toContain('not a complete entity-status determination');
  for(const r of p.records.filter((r:any)=>r!==utility)){expect(r.summary).not.toContain('essential service');expect(r.bindings.some((b:any)=>b.sourceKey.startsWith('ny:PBS:'))).toBe(false);expect(r.animalMeans).not.toContain('essential-service');}
  const sources=read('candidate-sources.json');expect(sources.find((s:any)=>s.sourceKey==='ny:PBS:2').text).toContain('not for sale to others');expect(sources.find((s:any)=>s.sourceKey==='ny:PBS:5').text).toContain('Application of the provisions of this chapter to cellular');
 });
 it('retains distinct sanitation offices rather than generic private waste-service titles',()=>{
  for(const r of build().records.filter((r:any)=>r.workerRole==='nyc-sanitation-worker')){expect(r.roleQualification).toContain('outside New York City');expect(r.roleQualification).toContain('not substituted');}
  for(const r of build().records.filter((r:any)=>r.workerRole==='sanitation-enforcement-agent'))expect(r.roleQualification).toContain('distinct from sanitation worker, public health sanitarian');
 });
 it('pins final versions, signing dates, linked commencement and exact enacted subdivisions',()=>{
  const p=build();expect(p.enactments.map((a:any)=>[a.bill,a.chapter,a.signedDate,a.effectiveDate])).toEqual([['2015-s2251a','267','2016-08-19','2016-11-01'],['2009-a9186b','345','2010-08-13','2010-09-12'],['2011-a6062a','377','2012-08-17','2012-09-16'],['2015-s3343','472','2015-11-20','2016-11-01']]);
  expect(p.enactments[0].text).toMatch(/same\s+date\s+and\s+in\s+the\s+same/);expect(p.enactments[0].text).toContain('472');expect(p.enactments[3].text).toMatch(/first of November/);
  for(const a of p.enactments.slice(1,3)){expect(a.text).toMatch(/thirtieth day/);expect(new Date(Date.parse(a.signedDate+'T00:00:00Z')+30*86400000).toISOString().slice(0,10)).toBe(a.effectiveDate);}
  for(const r of p.records){const b=r.chronology.initialEnactmentBinding,a=p.enactments.find((a:any)=>a.sourceKey===b.sourceKey);expect(a.text.slice(b.start,b.end)).toBe(b.text);expect(b.text).toMatch(new RegExp(`^${r.scope}\\.\\s+With\\s+intent`));expect(r.chronology.initial.effectiveDate).toBe(a.effectiveDate);}
 });
 it('checks every inherited and new exact binding against the supplying source version',()=>{
  const sources=read('candidate-sources.json');for(const r of build().records)for(const b of r.bindings){const s=sources.find((s:any)=>s.sourceKey===b.sourceKey);expect(b.contentSha256).toBe(s.contentSha256);expect(s.text.slice(b.start,b.end)).toBe(b.text);}
 });
 it('rejects coordinated source or enacted-text hash changes and wrong final versions',()=>{
  for(const key of ['ny:PBS:2','ny:PBS:5','ny:PEN:120.05']){const s=read('candidate-sources.json'),v=s.find((x:any)=>x.sourceKey===key);v.text+=' alteration';v.contentSha256=hash(v.text);expect(()=>build(s)).toThrow();}
  for(let i=0;i<4;i++){const a=read('enactments.json');a[i].text+=' alteration';a[i].contentSha256=hash(a[i].text);expect(()=>build(undefined,a)).toThrow('commencement');const b=read('enactments.json');b[i].effectiveDate=b[i].signedDate;expect(()=>build(undefined,b)).toThrow('commencement');}
  for(const [i,bill] of [[0,'2015-s2251'],[1,'2009-a9186a'],[2,'2011-a6062']] as const){const a=read('enactments.json');a[i].bill=bill;expect(()=>build(undefined,a)).toThrow('commencement');}
  const block=read('enactments.json');block[0].selectedBlockHtml+=' changed';block[0].blockHashes=[hash(block[0].selectedBlockHtml)];expect(()=>build(undefined,block)).toThrow('selected HTML');
  const s=read('enactments.json');s[0].signatureRowHtml=s[0].signatureRowHtml.replace('267','268');s[0].signatureRowSha256=hash(s[0].signatureRowHtml);expect(()=>build(undefined,s)).toThrow('commencement');
 });
 it('rejects removed qualifications and swapped role/subdivision bindings',()=>{
  for(const field of ['roleQualification','bindings','instruction','chronology','animalMeans']){const p=build();delete p.records[2][field];expect(()=>validate(p)).toThrow('candidate changed');}
  const p=build();p.records[0].chronology.initialEnactmentBinding=p.records[3].chronology.initialEnactmentBinding;expect(()=>validate(p)).toThrow('candidate changed');
 });
 it('preserves every original hold and independently counts the expanded full-state inventory',async()=>{
  const {inventory:i}=await loadResearch();expect(i.counts).toMatchObject({packets:20,recordMappings:200,consequenceStatements:13,heldApplications:35,uniqueStatuteKeys:132,retainedTextVersions:132,conflictingKeys:0,publicationReady:0});
  for(const scope of ['3','11']){const h=i.holds.find((h:any)=>h.id===`ny-pen-120-05-${scope}-held`);expect(h.researchFollowups.find((f:any)=>f.status.startsWith('partial_utility')).replacementCandidateIds).toHaveLength(scope==='3'?3:2);expect(h.researchFollowups.some((f:any)=>f.status.startsWith('partial_civic'))).toBe(true);}
  for(const r of build().records){expect(r.publicationStatus).toMatch(/^blocked/);expect(r.translationDisposition).toEqual({en:'research_source_language',es:'untranslated',zh:'untranslated'});}
 });
});
