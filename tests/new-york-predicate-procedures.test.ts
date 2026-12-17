import {describe,it,expect} from 'vitest';
import fs from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {build,validate,hash,assertRetainedStatute,rangeFromEvidence,extensionEvidence,pleaDateEvidence,postreleaseYears,validateReusedSources} from '../scripts/data-review/new-york-predicate-procedures/review.mjs';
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
 it('derives all eight complete API-format titles and text from retained statute HTML',()=>{
  const titles={
   'ny:CPL:400.15':'Procedure for determining whether defendant is a second violent felony offender',
   'ny:CPL:400.16':'Procedure for determining whether defendant is a persistent violent felony offender',
   'ny:CPL:400.21':'Procedure for determining whether defendant is a second felony offender or a second felony drug offender',
   'ny:PEN:70.04':'Sentence of imprisonment for second violent felony offender',
   'ny:PEN:70.06':'Sentence of imprisonment for second felony offender',
   'ny:PEN:70.08':'Sentence of imprisonment for persistent violent felony offender; criteria',
   'ny:PEN:70.70':'Sentence of imprisonment for felony drug offender other than a class A felony',
   'ny:PEN:70.71':'Sentence of imprisonment for a class A felony drug offender'
  };
  for(const source of read('candidate-sources.json')){
   const html=gunzipSync(fs.readFileSync(dir+source.rawArtifact)).toString();
   expect(source.officialTitle).toBe(titles[source.sourceKey as keyof typeof titles]);
   expect(assertRetainedStatute(source,html)).toBe(true);
   expect(()=>assertRetainedStatute({...source,officialTitle:`§ ${source.section} ${source.officialTitle}`},html)).toThrow('title mismatch');
   expect(()=>assertRetainedStatute({...source,officialTitle:source.officialTitle.split(' ').slice(0,5).join(' ')},html)).toThrow('title mismatch');
   const text=source.text+' changed';
   expect(()=>assertRetainedStatute({...source,text,contentSha256:hash(text)},html)).toThrow('text mismatch');
   expect(()=>assertRetainedStatute({...source,section:'999'},html)).toThrow('section mismatch');
  }
 });
 it('binds the actual tolling paragraph rather than the earlier cross-reference',()=>{
  const evidence=build().statements.find((s:any)=>s.id==='printed_reference').evidence[1];
  const source=read('candidate-sources.json').find((s:any)=>s.sourceKey==='ny:PEN:70.04');
  expect(evidence.text.startsWith('(v) In calculating the ten year period')).toBe(true);
  expect(evidence.start).toBe(source.text.indexOf('(v) In calculating the ten year period'));
  expect(evidence.start).toBeGreaterThan(source.text.indexOf('(v)'));
  expect(evidence.text).toContain('incarcerated for any reason');
  expect(source.text.slice(evidence.start,evidence.end)).toBe(evidence.text);
 });
 it('calculates typed ranges from the bound current clauses and rejects unsupported values',()=>{
  const p=build();
  for(const grade of ['B','C','D']){
   const g=p.gradeProfiles[grade];
   expect(rangeFromEvidence(g.evidence[0],grade)).toEqual(g.secondViolent);
   expect(rangeFromEvidence(g.evidence[1],grade)).toEqual(g.secondFelony);
   expect(rangeFromEvidence(g.evidence[2],grade)).toEqual(g.persistentViolentMinimum);
   for(const key of ['secondViolent','secondFelony','persistentViolentMinimum']){
    const modified=structuredClone(p);modified.gradeProfiles[grade][key][0]+=1;
    expect(()=>validate(modified)).toThrow('qualification drift');
   }
  }
  const clip=p.gradeProfiles.B.evidence[0];
  expect(()=>rangeFromEvidence({...clip,text:clip.text.replace('at least ten years','an unspecified period')},'B')).toThrow('range evidence');
  expect(()=>rangeFromEvidence({...clip,text:clip.text+clip.text},'B')).toThrow('ambiguous');
  expect(p.postreleaseSupervision.years).toBe(5);
  expect(()=>postreleaseYears({...p.postreleaseSupervision.evidence,text:p.postreleaseSupervision.evidence.text.replace('shall be five years except','shall be three years except')})).toThrow('supervision evidence');
 });
 it('requires the exact Part A section 17 extension and the plea signing/commencement evidence',()=>{
  const act=read('enactment.json'),extension=extensionEvidence(act);
  expect(extension.sunset.section).toBe('17');
  expect(extension.sunset.text).toMatch(/chapter 3 of the laws of 1995/);
  expect(act.partAText.slice(extension.sunset.start,extension.sunset.end)).toBe(extension.sunset.text);
  const original=extension.sunset.text;
  const replacement=original.replace('September 1, [2025] 2027','September 1, [2025] 2029');
  const modified={...act,partAText:act.partAText.replace(original,replacement),text:act.text.replace(original,replacement)};
  expect(modified.partAText).toContain('September 1, [2025] 2027');
  expect(()=>extensionEvidence(modified)).toThrow('section 17 sunset');
  expect(()=>extensionEvidence({...act,partAText:act.partAText.replace('§  17.','§  99.')})).toThrow('Part A extraction');
  const plea=JSON.parse(fs.readFileSync('scripts/data-review/new-york-plea-amendment/enactment.json','utf8'));
  expect(pleaDateEvidence(plea).effectiveDate).toBe('2026-11-20');
  expect(()=>pleaDateEvidence({...plea,signedDate:'2026-11-27',effectiveDate:'2026-11-27'})).toThrow('signing date');
  expect(()=>pleaDateEvidence({...plea,text:plea.text.replace('sentences imposed on or after','offenses committed on or after')})).toThrow('commencement clip');
  const profile=build();profile.chronology.pleaExceptionEffectiveDate='2026-11-27';expect(()=>validate(profile)).toThrow('qualification drift');
 });
 it('retains the actual judicial procedural limits instead of claiming statewide constitutional clearance',()=>{
  const cs=build().judicialContext;expect(cs.map((c:any)=>c.id)).toEqual(['wright','hernandez','young','gardner']);
  expect(cs[0].result).toContain('not reached');expect(cs[1].result).toContain('unpreserved');expect(cs[2].result).toContain('reached the merits');expect(cs[2].scope).toBe('tolling_merits_assuming_preservation_and_no_waiver');expect(cs[2].text).toContain('Even assuming defendant preserved the issue');expect(cs[3].result).toContain('second felony and second violent felony');expect(cs[3].result).toContain('ten-year lookback period, including incarceration tolling');expect(cs[3].result).toContain('does not decide authority');
  expect(cs.every((c:any)=>c.rawDocumentRetained===false&&c.pageSha256===null)).toBe(true);
  expect(cs.slice(0,3).every((c:any)=>c.domDocumentRetained===true&&c.retrievedAt===null&&c.capturedAt&&c.domSha256&&c.visibleTextSha256)).toBe(true);
  expect(cs[3].acquisitionLimitation).toContain('exit 56');
  expect(build().statements.find((s:any)=>s.id==='printed_reference').text).toContain('(1)(c)(v)');
 });
 it('rejects mutated evidence identities, contents, court metadata and enacted timing',()=>{
  const sources=read('candidate-sources.json');sources[0].sourceUrl=sources[0].sourceUrl.replace('400.15','400.16');expect(()=>build(sources)).toThrow('Pinned evidence');
  const cs=read('judicial-excerpts.json');cs[0].court='Appellate Division';expect(()=>build(undefined,cs)).toThrow('Pinned evidence');
  const act=read('enactment.json');act.signedDate='2025-05-08';expect(()=>build(undefined,undefined,act)).toThrow('Pinned evidence');
  const p=build();p.gradeProfiles.C.secondViolent=[5,15];expect(()=>validate(p)).toThrow('qualification drift');
 });
 it('adds exactly eight unique keys and attaches the profile to only the affected mappings',async()=>{
  const {inventory:i,sources}=await loadResearch();expect(i.counts).toMatchObject({packets:20,recordMappings:200,heldApplications:37,uniqueStatuteKeys:141,qualificationProfiles:12,publicationReady:0});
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

it('validates reused statute content and identities independently of file pins',()=>{
 const sources=read('reused-sources.json');expect(validateReusedSources(sources)).toBe(true);
 for(let i=0;i<sources.length;i++){
  const bad=structuredClone(sources);bad[i].text+=' altered';expect(()=>validateReusedSources(bad)).toThrow('Reused statute');
  const wrong=structuredClone(sources);wrong[i].sourceUrl+='wrong';expect(()=>validateReusedSources(wrong)).toThrow('Reused statute');
 }
 expect(()=>validateReusedSources(sources.slice(1))).toThrow('Reused statute');
});
