import {describe,it,expect} from 'vitest';
import fs from 'node:fs';
import {createHash} from 'node:crypto';
// @ts-ignore research module
import {buildInventory} from '../scripts/source-monitor/ny-tx-inventory.mjs';
// @ts-ignore research module
import {build,validate,evidence,compareCourt} from '../scripts/data-review/new-york-strangulation/review.mjs';
// @ts-ignore research module
import {loadResearch,compareDocument,makeInventory} from '../scripts/data-review/new-york-readiness/review.mjs';
// @ts-ignore research module
import {mappedPenalRecords,build as scopeInventory} from '../scripts/data-review/new-york-scope-inventory/review.mjs';
const directory='scripts/data-review/new-york-strangulation/';
const hash=(s:string)=>createHash('sha256').update(s).digest('hex');
describe('New York strangulation conduct, instructions and enacted chronology',()=>{
 it('replays exactly two new mappings and six distinct qualifications without duplicates',()=>{
  const packet=JSON.parse(fs.readFileSync(directory+'candidate-review.json','utf8'));
  expect(validate(packet)).toBe(true);
  expect(packet.records.map((r:any)=>[r.candidateId,r.lawId,r.section,r.scope])).toEqual([
   ['ny-pen-121-13-12111a','PEN','121.13','121.11(a)'],['ny-pen-121-13-12111b','PEN','121.13','121.11(b)']
  ]);
  expect(packet.qualifications.map((r:any)=>r.id)).toEqual(['ny-pen-121-11-a','ny-pen-121-11-b','ny-pen-121-12-12111a','ny-pen-121-12-12111b','ny-pen-121-13-12111a','ny-pen-121-13-12111b']);
  expect(packet.counts).toEqual({newMappings:2,existingQualifiedMappings:4,qualifications:6,retainedSources:21,reusedSources:18,newReaderSources:3,authorities:7,publicationReady:0});
 });
 it('keeps each throat/neck and nose/mouth act bound to its inherited subdivision',()=>{
  const p=build();for(const r of p.qualifications){
   const b=r.bindings.find((b:any)=>b.role==='conduct_alternative');
   expect(b.text).toContain(r.scope.endsWith('a')||r.scope.endsWith('(a)')?'a. applies pressure on the throat or neck':'b. blocks the nose or mouth');
   expect(r.bindings.find((b:any)=>b.role==='shared_intent').text).toContain('with intent to impede');
   expect(r.instruction.sourceUrl).toBe(`https://www.nycourts.gov/judges/cji/2-PenalLaw/121/${r.section}.pdf`);
  }
 });
 it('does not impose injury on obstruction or serious injury on the second-degree alternative',()=>{
  const q=build().qualifications;
  expect(q[0].summary).toContain('Proof of resulting injury or actual impairment of breathing is not added');
  expect(q[0].summary).toContain('do not imply mutually exclusive conduct or automatic separate punishments');
  expect(q[2].summary).toContain('Loss of consciousness is one alternative, not a universal requirement');
  expect(q[2].summary).toContain('not a separately added intent to cause the resulting injury');
  expect(q[4].summary).toContain('serious physical injury');
  expect(q[4].summary).toContain('a separate intent to cause serious injury is not added');
 });
 it('keeps the printed discrepancy separate from both statutory serious-injury definitions',()=>{
  const first=build().qualifications.filter((q:any)=>q.section==='121.13');
  expect(first).toHaveLength(2);
  for (const q of first) {
   expect(q.bindings.find((b:any)=>b.role==='serious_physical_injury_definition').text).toContain('loss or impairment');
   expect(q.sourceDiscrepancy).toContain('Page 2 of the court PDF and its reader text both say "loss of impairment"');
  }
 });
 it.each(['121.11','121.12','121.13'])('rejects changed instructions, pages, section identities and reader text for %s',section=>{
  const raw=fs.readFileSync(directory+'court-originals/'+section+'.pdf');
  const court=JSON.parse(fs.readFileSync(directory+'court-'+section+'.json','utf8'));
  const source=evidence().authorities.find((a:any)=>a.kind==='instruction' && a.section===section);
  const result=compareCourt(section,source,court,raw);
  expect(result.pageCount).toBe(section==='121.11'?3:4);
  expect(()=>compareCourt(section,source,court,raw.subarray(1))).toThrow(/PDF mismatch/);
  expect(()=>compareCourt(section,source,{...court,section:'121.14'},raw)).toThrow(/identity/);
  expect(()=>compareCourt(section,source,{...court,sourceUrl:source.sourceUrl+'x'},raw)).toThrow(/identity/);
  const text=source.text.replace('pressure','changed');
  expect(()=>compareCourt(section,{...source,text,contentSha256:hash(text)},court,raw)).toThrow(/reader text/);
  for(let i=0;i<court.pages.length;i++){
   const pages=[...court.pages];
   pages[i]+='altered';
   expect(()=>compareCourt(section,source,{...court,pages},raw)).toThrow(/reader text/);
  }
  const rows=build().qualifications.filter((q:any)=>q.section===section);
  expect(rows.map((q:any)=>q.subdivision)).toEqual(section==='121.11'?['(a)','(b)']:['121.11(a)','121.11(b)']);
  for(const row of rows){
   expect(row.instruction.rawDocumentRetained).toBe(true);
   expect(row.instruction.courtComparison).toEqual(result);
   expect(row.publicationReady).toBe(false);
  }
 });
 it('includes the new raw baselines in the monitor and the evidence in statewide readiness',async()=>{
  const {inventory}=await loadResearch();
  const {sources}=await buildInventory('NY');
  expect(inventory.counts).toMatchObject({heldApplications:37,publicationReady:0});
  const files=inventory.qualificationProfiles.find((p:any)=>p.name==='new-york-strangulation').artifacts;
  for (const file of ['check-court.py',...['121.11','121.12','121.13'].flatMap(s=>['court-'+s+'.json','court-originals/'+s+'.pdf'])]) {
   const path=directory+file;
   expect(files.find((item:any)=>item.path===path)?.sha256).toBe(createHash('sha256').update(fs.readFileSync(path)).digest('hex'));
   if (!file.endsWith('.json')) continue;
   const court=JSON.parse(fs.readFileSync(path,'utf8'));
   const monitored=sources.find((item:any)=>item.url===court.sourceUrl);
   expect(monitored?.rawHashes).toEqual([court.pageSha256]);
   const consumers=build().qualifications.filter((q:any)=>q.section===court.section);
   for (const q of consumers) expect(monitored.dependents).toContainEqual(expect.objectContaining({id:q.id,scope:q.scope}));
  }
 },30000);
 it('binds the valid medical/dental affirmative defense and its preponderance burden',()=>{
  for(const q of build().qualifications){
   expect(q.bindings.find((b:any)=>b.role==='medical_dental_affirmative_defense').text).toContain('valid medical or dental purpose');
   expect(q.bindings.find((b:any)=>b.role==='affirmative_defense_burden').text).toContain('defendant has the burden');
   expect(q.defense).toContain('preponderance of the evidence under 25.00(2)');
   expect(q.defense).toContain('prosecution still must prove the offense elements beyond a reasonable doubt');
  }
 });
 it('separates physician justification, consent and emergency predicates from the affirmative defense',()=>{
  const q=build().qualifications[0],b=q.bindings.find((b:any)=>b.role==='physician_justification');
  for(const s of ['duly licensed physician',"physician's",'recognized form of treatment','with the consent','in an emergency','no one','reasonable person'])expect(b.text).toContain(s);
  expect(q.bindings.find((b:any)=>b.role==='justification_is_defense').text).toContain('is a defense');
  expect(q.bindings.find((b:any)=>b.role==='ordinary_defense_burden').text).toContain('people have the burden of disproving');
  expect(q.defense).toContain('not interchangeable');
 });
 it('binds the actual amended 2010 Act and derives its ninetieth-day commencement',()=>{
  const p=build(),a=p.authorities.find((a:any)=>a.chapter==='405'),c=p.qualifications[0].chronology.initial;
  expect(a.bill).toBe('S06987A');expect(a.signatureRow).toBe('Aug 13, 2010  | signed chap.405');
  expect(a.text).toContain('6987--A');expect(a.text).not.toContain('S 120.71 STRANGULATION');
  expect(a.text).toContain('S 16. This act shall take effect on the ninetieth day');
  expect(c.effectiveDate).toBe('2010-11-11');
  expect(c.offenseTextMatches.map((m:any)=>m.section)).toEqual(['121.11','121.12','121.13']);
  expect(p.qualifications[0].chronology.limit).toContain('not independent enactment evidence');
 });
 it('binds the actual passed 2020 defense amendment rather than an earlier proposed version',()=>{
  const p=build(),a=p.authorities.find((a:any)=>a.chapter==='94');
  expect(a.bill).toBe('A06144B');expect(a.signatureRows).toContain('signed chap.94');
  expect(a.text).toContain('6144--B');expect(a.text).toContain('§ 5. This act shall take effect immediately.');
  expect(a.text).toContain('121.13-A  of  this  article, it shall be an affirmative defense');
  expect(p.qualifications[0].chronology.medicalDefense2020.effectiveDate).toBe('2020-06-12');
 });
 it('does not extend sentencing conclusions to scheduled future authorization',()=>{
  for(const r of build().records){
   expect(r.statutoryGrade).toBe('C felony');
   expect(r.bindings.find((b:any)=>b.role==='offense_and_grade').text).toContain('class C felony');
   expect(r.bindings.find((b:any)=>b.role==='C_violent_classification').text.replace(/\s+/g,' ')).toContain('strangulation in the first degree');
   expect(r.bindings.find((b:any)=>b.role==='ordinary_C_range').text).toContain('three and one-half');
   expect(r.bindings.find((b:any)=>b.role==='ordinary_C_PRS').text).toContain('not less than two and one-half years nor more');
   const author=r.bindings.find((b:any)=>b.role==='pre_2027_authorization').text;
   expect(author).toContain('Effective until September 1, 2027');expect(author).not.toContain('must be an indeterminate');
   expect(r.sentencingSummary).toContain('3.5 to 15 years');expect(r.sentencingSummary).toContain('Multiple-offender, youth, 60.12');
  }
 });
 it('retains bounded court applications without making treatment or pain scores universal requirements',()=>{
  const q=build().qualifications[2];
  expect(q.judicial[0].text).toContain('caused the victim');
  expect(q.judicial[1].text).toContain('more than slight or trivial pain');
  expect(q.judicialScope).toContain('not mandatory boxes or automatic proof');
  expect(q.judicialScope).toContain('later-authority review');
 });
 it('reuses all 18 existing statutes without changing bytes or acquisition metadata',()=>{
  const old=JSON.parse(fs.readFileSync('scripts/data-review/new-york-assault-injury/candidate-sources.json','utf8'));
  const {sources}=evidence();const reused=sources.filter((s:any)=>s.pageSha256!==null);
  expect(reused).toHaveLength(18);for(const s of reused)expect(s).toEqual(old.find((o:any)=>o.sourceKey===s.sourceKey));
 });
 it('keeps reader-text sources explicit and fully hash-bound without invented raw hashes',()=>{
  const {sources,authorities}=evidence();
  const readers=sources.filter((s:any)=>s.pageSha256===null);
  expect(readers.map((s:any)=>s.sourceKey).sort()).toEqual(['ny:PEN:121.13','ny:PEN:35.00','ny:PEN:35.10']);
  for(const s of readers){expect(s.acquisitionChannel).toBe('senate_official_reader_text_no_raw_page');expect(hash(s.text)).toBe(s.contentSha256);expect(s.acquisitionLimit).toContain('no raw HTML hash');expect(s.effectiveDateStart).toBeNull();}
  expect(authorities.every((a:any)=>a.rawDocumentRetained===false&&a.pageSha256===undefined)).toBe(true);
 });
 it.each(['source text and hash','source raw hash','source URL','signed date','commencement','instruction text','defense amendment'])('rejects coordinated or metadata mutation: %s',mutation=>{
  const sources=JSON.parse(fs.readFileSync(directory+'candidate-sources.json','utf8')),a=JSON.parse(fs.readFileSync(directory+'authorities.json','utf8'));
  if(mutation==='source text and hash'){sources[18].text+='changed';sources[18].contentSha256=hash(sources[18].text);}
  if(mutation==='source raw hash')sources[18].pageSha256='a'.repeat(64);
  if(mutation==='source URL')sources[18].sourceUrl+='0';
  if(mutation==='signed date')a[0].signedDate='2010-08-12';
  if(mutation==='commencement')a[0].effectiveDate='2010-11-10';
  if(mutation==='instruction text'){a[1].text+='changed';a[1].contentSha256=hash(a[1].text);}
  if(mutation==='defense amendment')a[6].bill='A06144A';
  expect(()=>evidence(JSON.stringify(sources),JSON.stringify(a))).toThrow('package changed');
 });
 it.each(['lost alternative','shifted span','wrong defense burden','publication'])('rejects candidate mutation: %s',mutation=>{
  const p=build();if(mutation==='lost alternative')p.records.pop();if(mutation==='shifted span')p.records[0].bindings[0].start++;if(mutation==='wrong defense burden')p.qualifications[0].defense='Prosecution must disprove the affirmative defense';if(mutation==='publication')p.qualifications[0].publicationReady=true;
  expect(()=>validate(p)).toThrow('candidate mismatch');
 });
 it('retains the separate aggravated-officer branch with an assigned next owner',()=>{
  const r=build().remainingFamilyScopes[0];expect(r.section).toBe('121.13-a');expect(r.owner).toContain('NY-F02');expect(r.reason).toContain('Executive Law837-t');expect(r.reason).toContain('independently bound packet');
  expect(build().records.some((r:any)=>r.section==='121.13-a')).toBe(false);
 });
 it('integrates two new mappings, six qualifications and three new statutory comparisons without clearing holds',async()=>{
  const {inventory:i,sources}=await loadResearch();
  expect(i.counts).toMatchObject({packets:20,recordMappings:200,heldApplications:37,uniqueStatuteKeys:141,retainedTextVersions:141,conflictingKeys:0,qualificationProfiles:11,publicationReady:0});
  expect(i.records.filter((r:any)=>r.researchQualifications?.some((q:any)=>q.profile==='new-york-strangulation'))).toHaveLength(6);
  for(const key of ['ny:PEN:121.13','ny:PEN:35.00','ny:PEN:35.10']){const s=sources.find((s:any)=>s.sourceKey===key);expect(s).toBeDefined();const text=s.versions[0].text;expect(compareDocument(s,{sourceKey:key,text,contentSha256:hash(text),title:s.versions[0].officialTitles[0]}).status).toBe('text_comparison_only');}
  expect(i.records.every((r:any)=>r.readiness==='not_publication_ready')).toBe(true);
 });
 it('preserves explicit law identity through the collector and scope inventory',async()=>{
  const r=await loadResearch();expect(mappedPenalRecords(r,'121.13').map((r:any)=>r.lawId)).toEqual(['PEN','PEN']);
  const p=scopeInventory(undefined,r);expect(p.sections.find((s:any)=>s.id==='121.13').researchMappingIds).toEqual(['ny-pen-121-13-12111a','ny-pen-121-13-12111b']);
  const packet=build(),sources=evidence().sources;packet.records[0].lawId='CPL';
  const bad=makeInventory([{name:'new-york-strangulation',packet,sources,packetHash:'test',sourcesHash:'test'}]);
  expect(bad.inventory.records[0].lawId).toBe('CPL');expect(mappedPenalRecords(bad,'121.13')).toHaveLength(1);
  expect(()=>scopeInventory(undefined,bad)).toThrow('every record must map exactly once');
 });
 it('monitors the new sources and authorities without invented raw document fingerprints',async()=>{
  // @ts-ignore monitoring module
  const {newYorkInventory}=await import('../scripts/source-monitor/ny-tx-inventory.mjs');
  const inventory=await newYorkInventory();
  for(const key of ['ny:PEN:121.13','ny:PEN:35.00','ny:PEN:35.10'])expect(inventory.find((s:any)=>s.id===key).dependents.some((d:any)=>d.id==='ny-pen-121-13-12111a')).toBe(true);
  const cji=inventory.find((s:any)=>s.url.endsWith('/121/121.13.pdf'));expect(cji.rawHashes).toEqual([createHash('sha256').update(fs.readFileSync(directory+'court-originals/121.13.pdf')).digest('hex')]);expect(cji.dependents.some((d:any)=>d.id==='ny-pen-121-13-12111b')).toBe(true);
 });
});
