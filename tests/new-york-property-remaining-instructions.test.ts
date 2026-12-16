import {describe,it,expect} from 'vitest';import fs from 'node:fs';import {createHash} from 'node:crypto';
import {build,validate,instructions} from '../scripts/data-review/new-york-property-remaining-instructions/review.mjs';
import {firstPublication} from '../scripts/data-review/new-york-readiness/first-publication.mjs';
import {loadResearch} from '../scripts/data-review/new-york-readiness/review.mjs';
const hash=(s:string)=>createHash('sha256').update(s).digest('hex');
const path='scripts/data-review/new-york-property-remaining-instructions/';
const packet=JSON.parse(fs.readFileSync(path+'candidate-instructions.json','utf8'));
const bytes=fs.readFileSync(path+'instruction-excerpts.json','utf8');
const sources=JSON.parse(fs.readFileSync('scripts/data-review/new-york-first-pass/candidate-sources.json','utf8'));
describe('Remaining bounded NY property instruction scopes',()=>{
 it('replays four scopes on two exact existing identities',()=>{
  expect(validate(packet)).toBe(true);expect(packet).toEqual(build());expect(packet.records.map((r:any)=>[r.id,r.section,r.subdivision])).toEqual([['ny-vandalism','145.00','(2)'],['ny-trespass-after-warning','140.10','(e)'],['ny-trespass-after-warning','140.10','(f)'],['ny-trespass-after-warning','140.10','(g)']]);
 });
 it('retains exact source spans, dependency identities and acquisition timestamps',()=>{
  expect(packet.records[0].dependencies.map((s:any)=>s.sourceKey)).toEqual(['ny:RPA:1971','ny:RPA:1971-A']);
  for(const r of packet.records){const e=r.statutoryEvidence,s=sources.find((s:any)=>s.sourceKey===e.sourceKey);expect(s.text.slice(e.start,e.end)).toBe(e.text);expect(hash(s.text)).toBe(e.contentSha256);expect(e.retrievedAt).toBe(s.retrievedAt);expect(s.text.startsWith(r.statutoryLead)).toBe(true);for(const d of r.dependencies)expect(d).toEqual(sources.find((s:any)=>s.sourceKey===d.sourceKey));}
 });
 it('does not equate vacancy with certification or destruction with total demolition',()=>{
  const r=packet.records[0],t=r.content.en.text;for(const s of ['certified as abandoned','not merely a vacant','fixture or structural part','entire building is not required','departmental/owner permission','absence of reasonable grounds'])expect(t).toContain(s);
  expect(r.dependencies[0].text).toContain('make and file among its records a');expect(r.dependencies[1].text).toContain('certified as abandoned');
 });
 it('separates posted rules from personally communicated requests and preserves knowledge',()=>{
  const e=packet.records[1].content.en.text,f=packet.records[2].content.en.text;
  expect(e).toContain('awareness of the absence of license or privilege');expect(e).toContain('nonresident');expect(e).toContain('conspicuously posted');
  expect(f).toContain('personally communicated');expect(f).toContain('housing police officer or another person in charge');expect(f).toContain('a sign alone does not establish');
 });
 it('retains designated posted railroad scope and holds the unverified purpose gloss',()=>{
  const r=packet.records[3];expect(r.content.en.text).toContain('designated and conspicuously posted');expect(r.content.en.text).toContain('Mere proximity');expect(r.status).toBe('partial_candidate_instruction_gloss_held');expect(r.incorporatedExcerptIds).toEqual(['zone']);
  expect(packet.holds).toHaveLength(1);expect(packet.holds[0].scope).toBe('140.10(g)');expect(packet.holds[0].status).toBe('unresolved_source_discrepancy_no_publication');
  for(const issue of ['railroad-purpose','partly open real property','partly open building']){
    expect(packet.holds[0].reason).toContain(issue);
    expect(packet.remainingRequirements.some((s:string)=>s.includes(issue)&&s.includes('140.10(g)'))).toBe(true);
  }
  expect(r.instructionEvidence.excerpts[1].text).toContain('purpose relating to the operation of the railroad');expect(r.dependencies[0].text).not.toContain('operation of the railroad');expect(r.dependencies[0].text).toContain('operation of the school');
  for(const l of ['en','es','zh'])expect(r.content[l].text).not.toContain('legitimate reason');
 });
 it('keeps excerpt limitations and draft translations explicit',()=>{
  for(const r of packet.records){for(const l of ['es','zh'])expect(r.content[l].translationDraft).toBe(true);const i=r.instructionEvidence;expect(i.rawDocumentRetained).toBe(false);expect(i.rawDocumentSha256).toBeNull();expect(i.normalization).toContain('not independently verified chronology');for(const e of i.excerpts)expect(hash(e.text)).toBe(e.excerptSha256);}
  expect(packet.records[0].content.es.text).toContain('certificada');expect(packet.records[0].content.zh.text).toContain('认证');
 });
 it('rejects coordinated excerpt hashes, scope changes and removal of the hold',()=>{
  const e=JSON.parse(bytes);e[0].excerpts[0].text='Any vacant building.';e[0].excerpts[0].excerptSha256=hash(e[0].excerpts[0].text);expect(()=>instructions(JSON.stringify(e,null,2)+'\n')).toThrow();
  for(const mutate of [(p:any)=>p.holds=[],(p:any)=>p.records[3].incorporatedExcerptIds.push('unresolved-gloss'),(p:any)=>p.records[0].subdivision='(1)',(p:any)=>p.records[2].content.en.text='Any sign is enough.',(p:any)=>p.records[0].dependencies[0].retrievedAt='2026-12-01']){const p=structuredClone(packet);mutate(p);expect(()=>validate(p)).toThrow();}
 });
 it('does not count new offenses or clear publication readiness',async()=>{const {inventory}=await loadResearch();expect(inventory.packets.some((p:any)=>p.name==='new-york-property-remaining-instructions')).toBe(false);expect(inventory.counts.publicationReady).toBe(0);expect(packet.status).toBe('candidate_instructions_no_publication_or_activation');});
});

import {compareRailroad} from '../scripts/data-review/new-york-property-remaining-instructions/railroad.mjs';

describe('Railroad amendment under L. 2011 ch. 176',()=>{
 const file=JSON.parse(fs.readFileSync(path+'railroad.json','utf8'));
 const row=packet.records[3];
 it('binds only (g) to the last print and computes the date from the signed row',()=>{
   expect(packet.records.filter((r:any)=>r.chronology)).toEqual([row]);
   expect(row.chronology).toMatchObject({scope:'140.10(g)',bill:'S3451B',signedDate:'2011-07-20',
     effectiveDate:'2012-01-16',clearsHold:false,publicationReady:false});
   expect(row.chronology.amendment.deleted).toContain('by the city or county');
   expect(row.incorporatedExcerptIds).toEqual(['zone']);
   expect(packet.holds[0].excerptId).toBe('unresolved-gloss');
 });
 it('rejects mismatched signing, print, commencement and subdivision independently of file hashes',()=>{
   const replay=(v:any,s=row.statutoryEvidence)=>compareRailroad(v,s);
   expect(replay(file)).toEqual(row.chronology);
   const block=structuredClone(file);
   block.bill.selectedBlockHtml=block.bill.selectedBlockHtml.replace('railroad','changed');
   expect(()=>replay(block)).toThrow('Senate block');
   for(const [key,value] of [['bill','S3451A'],['signedDate','2011-07-21'],['signatureRowHtml','signed chap.175']]){
     expect(()=>replay({...file,bill:{...file.bill,[key]:value}})).toThrow('signing or version');
   }
   for(const [i,word] of [[0,'county'],[1,'eightieth']] as const){
     const copy=structuredClone(file);
     copy.print.pages[i]=copy.print.pages[i].replace(word,'changed');
     expect(()=>replay(copy)).toThrow('print and bill');
   }
   expect(()=>replay(file,packet.records[2].statutoryEvidence)).toThrow('current text');
 });
});

it('pins the same railroad evidence in the full inventory and first publication', async()=>{
 const research=await loadResearch();
 const limited=await firstPublication(research);
 const full=research.inventory.qualificationProfiles.find((p:any)=>p.name==='new-york-property-remaining-instructions');
 for(const bundle of [full.artifacts, limited.inventory.firstPublicationPrerequisites.artifacts]){
   for(const file of ['railroad-court.mjs','railroad-court.json','railroad-court.pdf','railroad.mjs','railroad.json','S3451B.pdf','check-railroad.py','instruction-excerpts.json']){
     const item=bundle.find((a:any)=>a.path===path+file);
     expect(item?.sha256,file).toBe(createHash('sha256').update(fs.readFileSync(path+file)).digest('hex'));
   }
 }
});

import {checkRailroadCourt, compareCourt} from '../scripts/data-review/new-york-property-remaining-instructions/railroad-court.mjs';
import {buildInventory} from '../scripts/source-monitor/ny-tx-inventory.mjs';

const court=JSON.parse(fs.readFileSync(path+'railroad-court.json','utf8'));
const rail=packet.records.find((r:any)=>r.subdivision==='(g)');

it('checks both excerpts against the later three-page PDF and preserves the original acquisition',async()=>{
  expect(checkRailroadCourt(rail)).toEqual({
    scope:'140.10(g)', pdfSha256:createHash('sha256').update(fs.readFileSync(path+'railroad-court.pdf')).digest('hex'),
    matched:['zone','unresolved-gloss'],held:'railroad-purpose-gloss',unresolvedFootnotes:[3,4],publicationReady:false
  });
  expect(rail.instructionEvidence.rawDocumentRetained).toBe(false);
  expect(rail.incorporatedExcerptIds).toEqual(['zone']);
  const source=(await buildInventory('NY')).sources.find((s:any)=>s.url===court.sourceUrl);
  expect(source?.rawHashes).toEqual([court.pageSha256]);
  expect(source?.dependents).toContainEqual(expect.objectContaining({id:rail.id,scope:'(g)'}));
},30000);

it('rejects an altered element, purpose passage, footnote, scope or date independently of file hashes',()=>{
  for(const [page,needle] of [[0,'January 16, 2012'],[0,'right-of-way'],[1,'legitimate'],[1,'partly open'],[1,'140.00'],[2,'knowingly']] as const){
    const copy=structuredClone(court);
    copy.pages[page]=copy.pages[page].replace(needle,'changed');
    expect(()=>compareCourt(rail,copy),needle).toThrow();
  }
  expect(()=>compareCourt({...rail,subdivision:'(f)'},court)).toThrow(/identity/);
  expect(()=>compareCourt({...rail,incorporatedExcerptIds:['zone','unresolved-gloss']},court)).toThrow(/hold/);
  const row=structuredClone(rail);
  const dependency=row.dependencies[0];
  dependency.text=dependency.text.replace('building which is only partly','property which is only partly');
  dependency.contentSha256=hash(dependency.text);
  expect(()=>compareCourt(row,court)).toThrow(/statutory scope/);
});
