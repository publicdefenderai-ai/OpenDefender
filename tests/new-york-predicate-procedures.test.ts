import {describe,it,expect} from 'vitest';
import fs from 'node:fs';
import {build,validate,hash} from '../scripts/data-review/new-york-predicate-procedures/review.mjs';
import {loadResearch} from '../scripts/data-review/new-york-readiness/review.mjs';
const dir='scripts/data-review/new-york-predicate-procedures/';
const read=(n:string)=>JSON.parse(fs.readFileSync(dir+n,'utf8'));
describe('NY predicate procedures and conditional sentencing',()=>{
 it('replays 82 existing subdivision bindings without adding offenses',()=>{
  const p=build();expect(validate(read('candidate-profile.json'))).toBe(true);
  expect(p.records).toHaveLength(82);expect(new Set(p.records.map((r:any)=>r.id)).size).toBe(82);
  expect(new Set(p.records.map((r:any)=>r.packet)).size).toBe(11);
  expect(Object.fromEntries(['B','C','D'].map(g=>[g,p.records.filter((r:any)=>r.profileKey===g).length]))).toEqual({B:4,C:8,D:70});
  expect(p.records.every((r:any)=>r.subdivision&&r.publicationReady===false&&r.currentConvictionDrugStatus==='excluded')).toBe(true);
  for(const r of p.records){const parent=JSON.parse(fs.readFileSync(`scripts/data-review/${r.packet}/candidate-review.json`,'utf8')).records.find((x:any)=>(x.candidateId??x.id)===r.id);expect(r.parentRecordSha256).toBe(hash(JSON.stringify(parent)));expect(r.subdivision).toBe(parent.scope);}
 });
 it('independently pins the present-violent predicate ranges and term types',()=>{
  const p=build();const expected={B:[[8,25],[10,25],[20,25]],C:[[5,15],[7,15],[16,25]],D:[[3,7],[5,7],[12,25]]};
  for(const [grade,ranges] of Object.entries(expected)){const g=p.gradeProfiles[grade];expect([g.secondFelony,g.secondViolent,g.persistentViolentMinimum]).toEqual(ranges);expect(g.persistentViolentMaximum).toBe('life');expect(g.persistentViolentTerm).toBe('indeterminate');expect(g.secondViolentTerm).toBe('determinate');expect(g.evidence[1].text).toContain('violent felony offense');}
  expect(p.postreleaseSupervision.evidence.text).toContain('shall be five years except');
  expect(p.specialSentence.sourceKey).toBe('ny:PEN:60.12');
 });
 it('preserves notice, conditional adjournment, proof and personal challenge protections',()=>{
  const p=build(),notice=p.statements.find((s:any)=>s.id==='notice_and_hearing'),proof=p.statements.find((s:any)=>s.id==='proof_and_judicial_limits');
  expect(notice.text).toContain('on the defendant’s request');expect(notice.text).toContain('not as a universal objection deadline');expect(notice.text).toContain('uncontroverted allegations are insufficient');
  expect(notice.evidence[1].text).toMatch(/two, three, four, five, six, seven and eight/);expect(proof.evidence[0].text).toContain('proof beyond a reasonable doubt');expect(proof.evidence[0].text).toContain('unless good cause');expect(proof.text).toContain('personal opportunity');
 });
 it('excludes drug statuses based on the current offense rather than prior history',()=>{
  const r=build().statements.find((s:any)=>s.id==='drug_exclusion');
  expect(r.evidence[0].text).toContain('stands convicted of any felony');expect(r.evidence[0].text).toContain('twenty-two');expect(r.evidence[1].text).toContain('class A');expect(r.text).toContain('merely because a prior conviction involved drugs');
 });
 it('separates current ranges, the scheduled sunset and plea/sentence timing',()=>{
  const p=build();expect(p.chronology.currentRangeWindowEndExclusive).toBe('2027-09-01');expect(p.chronology.extension.signedDate).toBe('2025-05-09');expect(p.chronology.pleaExceptionEffectiveDate).toBe('2026-11-20');expect(p.chronology.pleaTrigger).toBe('pleas_entered_and_sentences_imposed');
  expect(p.statements.find((s:any)=>s.id==='plea_exception_separate').text).toContain('pre-sentence plea-withdrawal');
  expect(p.gradeProfiles.B.evidence[2].text).toContain('at least twenty');expect(p.gradeProfiles.B.evidence[2].text).not.toContain('at least ten');
 });
 it('retains the actual judicial procedural limits instead of claiming statewide constitutional clearance',()=>{
  const cs=build().judicialContext;expect(cs.map((c:any)=>c.id)).toEqual(['wright','hernandez','young','gardner']);
  expect(cs[0].result).toContain('not reached');expect(cs[1].result).toContain('unpreserved');expect(cs[2].result).toContain('alternatively');expect(cs[3].result).toContain('does not decide authority');
  expect(cs.every((c:any)=>c.rawDocumentRetained===false&&c.pageSha256===null&&c.acquisitionLimitation.includes('exit 56'))).toBe(true);
  expect(build().statements.find((s:any)=>s.id==='printed_reference').text).toContain('(1)(c)(v)');
 });
 it('rejects mutated evidence identities, contents, court metadata and enacted timing',()=>{
  const sources=read('candidate-sources.json');sources[0].sourceUrl=sources[0].sourceUrl.replace('400.15','400.16');expect(()=>build(sources)).toThrow('Pinned evidence');
  const cs=read('judicial-excerpts.json');cs[0].court='Appellate Division';expect(()=>build(undefined,cs)).toThrow('Pinned evidence');
  const act=read('enactment.json');act.signedDate='2025-05-08';expect(()=>build(undefined,undefined,act)).toThrow('Pinned evidence');
  const p=build();p.gradeProfiles.C.secondViolent=[5,15];expect(()=>validate(p)).toThrow('qualification drift');
 });
 it('adds exactly eight unique keys and attaches the profile to only the affected mappings',async()=>{
  const {inventory:i,sources}=await loadResearch();expect(i.counts).toMatchObject({packets:20,recordMappings:200,heldApplications:35,uniqueStatuteKeys:140,qualificationProfiles:8,publicationReady:0});
  for(const key of ['ny:CPL:400.15','ny:CPL:400.16','ny:CPL:400.21','ny:PEN:70.04','ny:PEN:70.06','ny:PEN:70.08','ny:PEN:70.70','ny:PEN:70.71'])expect(sources.filter((s:any)=>s.sourceKey===key)).toHaveLength(1);
  const attached=i.records.filter((r:any)=>r.researchQualifications?.some((q:any)=>q.profile==='new-york-predicate-procedures'));expect(attached.map((r:any)=>r.id).sort()).toEqual(build().records.map((r:any)=>r.id).sort());
  expect(i.qualificationHolds.filter((h:any)=>h.profile==='new-york-predicate-procedures').map((h:any)=>h.id)).toEqual(['predicate_historical_and_equivalence','predicate_jury_scope']);
 });
 it('makes new statute and enacted sources discoverable for affected-record monitoring',async()=>{
  const {newYorkInventory,mergeSources}=await import('../scripts/source-monitor/ny-tx-inventory.mjs');const sources=mergeSources(await newYorkInventory());
  const bill=sources.find((s:any)=>s.url==='https://www.nysenate.gov/legislation/bills/2025/A3005/amendment/C');expect(bill).toBeDefined();expect(bill.rawHashes).toHaveLength(1);
  const s=sources.find((s:any)=>s.id==='ny:CPL:400.15');expect(s.dependents.filter((d:any)=>d.packet==='new-york-predicate-procedures'&&d.id?.startsWith('ny-pen-'))).toHaveLength(82);
 });
});
