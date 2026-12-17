import {describe,it,expect,vi} from 'vitest';
import fs from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {capturedOpinion,extractCapturedOpinion} from '../scripts/data-review/new-york-aggravated-strangulation/opinion-evidence.mjs';
// @ts-ignore research module
import {build,validate,evidence,hash,validateEvidenceRecords,chronology} from '../scripts/data-review/new-york-aggravated-strangulation/review.mjs';
// @ts-ignore research module
import {loadResearch,makeInventory,fetchDocument,compareDocument,retainedAcquisitionValid} from '../scripts/data-review/new-york-readiness/review.mjs';
// @ts-ignore research module
import {build as scopeInventory,mappedPenalRecords} from '../scripts/data-review/new-york-scope-inventory/review.mjs';
const directory='scripts/data-review/new-york-aggravated-strangulation/';
const bound=(r:any,role:string)=>r.bindings.find((b:any)=>b.role===role);
const normal=(s:string)=>s.replace(/\s+/g,' ').trim();
describe('New York aggravated strangulation independent routes and publication limits',()=>{
 it('replays all six officer/conduct applications without invented statutory subdivisions',()=>{
  expect(validate(JSON.parse(fs.readFileSync(directory+'candidate-review.json','utf8')))).toBe(true);
  const p=build();expect(p.records.map((r:any)=>r.candidateId)).toEqual([
   'ny-pen-121-13-a-police-12111a','ny-pen-121-13-a-police-12111b','ny-pen-121-13-a-police-chokehold',
   'ny-pen-121-13-a-peace-12111a','ny-pen-121-13-a-peace-12111b','ny-pen-121-13-a-peace-chokehold']);
  expect(p.counts).toEqual({newMappings:6,retainedSources:25,reusedSources:22,newReaderSources:3,authorities:4,newAuthorities:3,heldCulpabilityApplications:2,publicationReady:0});
  for(const r of p.records){expect(r.lawId).toBe('PEN');expect(r.section).toBe('121.13-A');expect(r.resultAlternatives).toEqual(['serious_physical_injury','death']);expect(r.limitations).toContain('not a separately numbered statutory subdivision');}
 });
 it('binds inherited acts and specific intent only on the obstruction routes',()=>{
  for(const r of build().records.filter((r:any)=>r.conductRoute!=='chokehold')){
   expect(bound(r,'inherited_act').text).toContain(r.conductRoute==='12111a'?'a. applies pressure on the throat or neck':'b. blocks the nose or mouth');
   expect(bound(r,'shared_intent').text).toContain('with intent to impede');
   expect(bound(r,'intent_definition').text).toContain('conscious objective');
   expect(r.instruction.elements.text).toContain('with intent to impede');
   expect(r.additionalDependencyHold).toBeNull();
  }
 });
 it('binds only 837-t(1)(b), not every reportable use of force or the bodily-injury reporting definition',()=>{
  for(const r of build().records.filter((r:any)=>r.conductRoute==='chokehold')){
   const b=bound(r,'chokehold_definition');expect(b.sourceKey).toBe('ny:EXC:837-T');
   expect(normal(b.text)).toBe('b. uses a chokehold or similar restraint that applies pressure to the throat or windpipe of a person in a manner that may hinder breathing or reduce intake of air; or');
   expect(bound(r,'shared_intent')).toBeUndefined();expect(bound(r,'inherited_act')).toBeUndefined();
   expect(bound(r,'serious_physical_injury_definition').sourceKey).toBe('ny:PEN:10.00');
   expect(normal(bound(r,'serious_physical_injury_definition').text)).toContain('protracted loss or impairment');
  }
 });
 it('preserves the express CJI mental-state question and does not assert strict liability',()=>{
  const p=build();expect(p.heldApplications).toHaveLength(2);
  for(const r of p.records.filter((r:any)=>r.conductRoute==='chokehold')){
   expect(normal(r.instruction.culpabilityNote.text)).toContain('Whether Penal Law § 15.15 requires that a culpable mental state be stated remains for the court to determine');
   expect(bound(r,'unresolved_culpability_construction').text).toContain('unless clearly indicating a legislative intent to impose strict');
   expect(r.additionalDependencyHold).toContain('No strict-liability conclusion or automatic transfer');
   expect(r.publicationStatus).toMatch(/^held_for_culpability/);
  }
 });
 it('keeps police agency categories and peace-officer designations separate',()=>{
  for(const r of build().records){
   if(r.officerRole==='police'){
    expect(bound(r,'police_status').sourceKey).toBe('ny:CPL:1.20');expect(bound(r,'police_status').text).toContain('34. "Police officer."');
    expect(bound(r,'police_status').text).not.toContain('34-a.');
    expect(bound(r,'referenced_agency_certification').text).toContain('(d) The council');
    expect(r.roleQualification).toContain('distinct from voluntary accreditation');
   }else{
    expect(bound(r,'peace_status_reference').text).toContain('33. "Peace officer"');
    expect(bound(r,'peace_officer_categories').sourceKey).toBe('ny:CPL:2.10');
    expect(r.roleQualification).toContain('not include every public employee');
   }
  }
 });
 it('keeps the affirmative and ordinary defenses and their burdens distinct',()=>{
  for(const r of build().records){
   expect(bound(r,'medical_dental_affirmative_defense').text).toContain('121.13-a');
   expect(bound(r,'affirmative_defense_burden').text).toContain('defendant has the burden');
   expect(bound(r,'ordinary_defense_burden').text).toContain('people have the burden of disproving');
   expect(r.defense).toContain('officer status alone does not establish justification');
   expect(normal(bound(r,'officer_force_conditions').text)).toContain('does not constitute justification for reckless conduct');
   expect(normal(bound(r,'officer_force_conditions').text)).toContain('innocent persons');
   expect(bound(r,'officer_force_conditions').text).not.toContain('3. A person');
   expect(bound(r,'physician_justification').text).toContain('with the consent');
  }
 });
 it('binds June 12, 2020 to the signed amended Act and current offense, not page metadata',()=>{
  for(const r of build().records){
   expect(r.chronology.bill).toBe('A06144B');expect(r.chronology.chapter).toBe('94');expect(r.chronology.effectiveDate).toBe('2020-06-12');
   expect(r.chronology.signatureRows).toContain('signed chap.94');
   expect(normal(r.chronology.evidence[0].text).toLowerCase()).toBe(normal(bound(r,'offense_and_grade').text).toLowerCase());
   expect(r.chronology.evidence[2].text).toBe('§ 5. This act shall take effect immediately.');
   expect(r.chronology.limit).toContain('not Senate page-revision metadata');
  }
 });
 it('binds enacted and current C violent classification with ordinary range and PRS',()=>{
  for(const r of build().records){
   expect(r.statutoryGrade).toBe('C felony');expect(normal(bound(r,'C_violent_classification').text)).toContain('aggravated strangulation as defined in section 121.13-a');
   expect(normal(r.chronology.evidence[1].text)).toContain('AGGRAVATED STRANGULATION AS DEFINED IN SECTION 121.13-A');
   expect(bound(r,'ordinary_C_range').text).toContain('three and one-half');expect(bound(r,'ordinary_C_range').text).toContain('fifteen years');
   expect(bound(r,'ordinary_C_PRS').text).toContain('two and one-half years');expect(bound(r,'pre_2027_authorization').text).toContain('Effective until September 1, 2027');
   expect(r.sentencingSummary).toContain('3.5 to 15 years');expect(r.sentencingSummary).toContain('plus 2.5 to 5 years');
   expect(r.fine).toContain('greater of $5,000 or twice gain');
  }
 });
 it('keeps the PBA local-law holding and reader discrepancies visible without substituting their wording',()=>{
  for(const r of build().records){
   expect(r.judicial.scope).toContain('NYC Administrative Code §10-181');expect(r.judicial.scope).toContain('not imported as extra statutory elements');
   expect(r.judicial.bindings[0].text).toContain('during an arrest');
   expect(r.limitations).toContain('does not expressly impose an arrest-only limit');
   expect(r.instruction.limit).toContain('print 10.10(10)');expect(r.instruction.limit).toContain('lists three elements but later refers to both');
   expect(bound(r,'serious_physical_injury_definition').sourceKey).toBe('ny:PEN:10.00');
  }
 });
 it('replays fresh official DOM and independent visible text without reader annotations or invented pagination',()=>{
  const p=capturedOpinion(),a=evidence().authorities.find((x:any)=>x.id==='PBA2023');
  expect(a.text).toBe(p.text);expect(a.text).not.toMatch(/[【】]/u);expect(a.rawDocumentRetained).toBe(false);expect(a.domDocumentRetained).toBe(true);
  expect(a.domSha256).toBe('8df3887cf77dd15d4aad91ddf4254adcc7b0071354db40518f9e21beafdd00a1');expect(a.visibleTextSha256).toBe('96b2553d515fec3f76adecbe5c928d774dde19fdfa96af337b896faf719ca1b9');
  const dom=gunzipSync(fs.readFileSync(directory+'opinion-dom.html.gz')).toString(),visible=fs.readFileSync(directory+'opinion-visible.txt','utf8');
  expect(()=>extractCapturedOpinion(dom,visible)).not.toThrow();
  expect(()=>extractCapturedOpinion(dom.replace('We are asked','【1†We are asked】'),visible.replace('We are asked','【1†We are asked】'))).toThrow('Reader annotation');
  for(const n of [14,17]){expect(dom).toContain('{**40 NY3d at '+n+'}');expect(a.text).toContain('{**40 NY3d at '+n+'}');expect(a.publisherPaginationAnomalies.find((m:any)=>m.marker==='{**40 NY3d at '+n+'}').usedAsPinpoint).toBe(false);}
  expect(()=>extractCapturedOpinion(dom.replace('As to the relevant substantive','As to altered substantive'),visible)).toThrow('DOM and visible-text extraction differ');
  expect(()=>extractCapturedOpinion(dom.replace('Chief Judge Wilson','Changed closing boundary'),visible)).toThrow('source boundary');
  const changed=evidence();changed.authorities[3].sourceBounds.domStart++;expect(()=>validateEvidenceRecords(changed.sources,changed.authorities)).toThrow('Opinion capture binding changed');
 });
 it('reuses 22 exact source objects and the enacted bill without updating their acquisitions',()=>{
  const prior=['new-york-strangulation','new-york-officer-firefighter','new-york-trespass-order'].flatMap(n=>JSON.parse(fs.readFileSync(`scripts/data-review/${n}/candidate-sources.json`,'utf8')));
  const {sources,authorities}=evidence(),keys=['ny:PEN:121.13-A','ny:EXC:837-T','ny:PEN:35.30'];
  const old=sources.filter((s:any)=>!keys.includes(s.sourceKey));expect(old).toHaveLength(22);
  for(const s of old)expect(s).toEqual(prior.find((x:any)=>x.sourceKey===s.sourceKey));
  expect(authorities[0]).toEqual(JSON.parse(fs.readFileSync('scripts/data-review/new-york-strangulation/authorities.json','utf8')).find((a:any)=>a.chapter==='94'));
  for(const s of sources.filter((s:any)=>keys.includes(s.sourceKey))){expect(s.pageSha256).toBeNull();expect(s.acquisitionChannel).toBe('senate_official_reader_text_no_raw_page');expect(s.effectiveDateStart).toBeNull();}
 });
 it('pins every exact statutory and authority span independently',()=>{
  const p=build(),all=[...evidence().sources,...p.authorities];
  function visit(v:any){if(!v||typeof v!=='object')return;if(Number.isInteger(v.start)&&Number.isInteger(v.end)){const d=all.find((x:any)=>x.sourceKey===v.sourceKey);expect(d).toBeDefined();expect(v.contentSha256).toBe(hash(d.text));expect(d.text.slice(v.start,v.end)).toBe(v.text);expect(v.end).toBeGreaterThan(v.start);}Object.values(v).forEach(visit);}
  visit(p);
 });
 it('keeps byte integrity distinct from parsed semantic validation',()=>{
  const sources=fs.readFileSync(directory+'candidate-sources.json','utf8'),authorities=fs.readFileSync(directory+'authorities.json','utf8');
  expect(evidence(sources,authorities).sources).toHaveLength(25);
  expect(validateEvidenceRecords(JSON.parse(sources),JSON.parse(authorities)).sources).toHaveLength(25);
  expect(()=>evidence(sources+' ',authorities)).toThrow('package changed');
 });
 it.each([
  ['statute','Statute identity or evidence changed'],['source URL','Statute identity or evidence changed'],
  ['acquisition','Reader provenance changed'],['timing','Reader acquisition timing changed'],
  ['instruction','Authority evidence changed'],['enactment','Reused enacted evidence changed']
 ])('rejects the targeted semantic mutation without a serialization shortcut: %s',(mutation,message)=>{
  const {sources,authorities}=evidence();
  expect(()=>validateEvidenceRecords(sources,authorities)).not.toThrow();
  if(mutation==='statute')sources[22].text+=' changed';
  if(mutation==='source URL')sources[22].sourceUrl=sources[22].sourceUrl.toLowerCase();
  if(mutation==='acquisition')sources[22].pageSha256='a'.repeat(64);
  if(mutation==='timing')sources[22].retrievedAt=sources[22].batchCapturedAt;
  if(mutation==='instruction')authorities[2].text=authorities[2].text.replace('remains for the court to determine','is strict liability');
  if(mutation==='enactment')authorities[0].effectiveDate='2020-06-19';
  expect(()=>validateEvidenceRecords(sources,authorities)).toThrow(message);
 });
 it('checks enactment identity and exact source boundaries independently of file hashes',()=>{
  const {sources,authorities}=evidence();expect(chronology(sources,authorities).effectiveDate).toBe('2020-06-12');
  const changed=structuredClone(authorities);changed[0].signedDate='2020-06-19';expect(()=>chronology(sources,changed)).toThrow('Enactment identity changed');
  const missing=structuredClone(authorities);missing[0].text=missing[0].text.replace('§ 5. This act shall take effect immediately.','Commencement omitted');expect(()=>chronology(sources,missing)).toThrow('Missing exact boundary');
  const offense=structuredClone(sources);offense.find((x:any)=>x.sourceKey==='ny:PEN:121.13-A').text+=' extra';expect(()=>chronology(offense,authorities)).toThrow('Current offense does not match');
 });
 it('discloses batch capture separately from individual acquisition without inventing freshness',()=>{
  const {sources,authorities}=evidence();const readers=sources.filter((s:any)=>['ny:PEN:121.13-A','ny:EXC:837-T','ny:PEN:35.30'].includes(s.sourceKey));
  expect(readers).toHaveLength(3);for(const d of [...readers,...authorities.filter((a:any)=>a.id?.startsWith('cji-'))]){expect(d.retrievedAt).toBeNull();expect(d.batchCapturedAt).toBe('2026-12-10T05:36:41.402Z');expect(d.acquisitionTiming).toBe('batch_capture_individual_retrieval_unknown');}
  for(const d of readers){expect(retainedAcquisitionValid(d)).toBe(true);expect(retainedAcquisitionValid({...d,batchCapturedAt:null})).toBe(false);expect(retainedAcquisitionValid({...d,pageSha256:'a'.repeat(64)})).toBe(false);expect(retainedAcquisitionValid({...d,retrievedAt:d.batchCapturedAt})).toBe(false);}
 });
 it.each(['lost route','result','burden','hold','publication'])('rejects altered candidate: %s',mutation=>{
  const p=build();if(mutation==='lost route')p.records.pop();if(mutation==='result')p.records[0].resultAlternatives=['physical_injury'];if(mutation==='burden')p.records[0].defense='No defenses';if(mutation==='hold')p.records[2].additionalDependencyHold=null;if(mutation==='publication')p.records[0].publicationStatus='ready';expect(()=>validate(p)).toThrow('candidate mismatch');
 });
 it('integrates six mappings and three new exact source identities while keeping every publication hold',async()=>{
  const r=await loadResearch();expect(r.inventory.counts).toMatchObject({packets:20,recordMappings:200,heldApplications:37,uniqueStatuteKeys:141,retainedTextVersions:141,qualificationProfiles:12,publicationReady:0});
  const historical=[...['3','3-a','3-b','3-c','11','11-a','11-b','11-c','13','14'].map(s=>'ny-pen-120-05-'+s+'-held'),...['155-35','155-40'].flatMap(s=>['retail','deed'].map(k=>'ny-pen-'+s+'-3-'+k)),...['1','2','3'].flatMap(n=>['e','f','g','i','j','k'].map(k=>'ny-pen-130-20-'+n+'-institution-'+k+'-held')),...['5','6','7'].map(s=>'ny-pen-215-50-'+s+'-held')];
  const added=['ny-pen-121-13-a-police-chokehold','ny-pen-121-13-a-peace-chokehold'];
  expect(historical).toHaveLength(35);expect(r.inventory.holds.map((h:any)=>h.id).sort()).toEqual([...historical,...added].sort());
  for(const id of added){const h=r.inventory.holds.find((h:any)=>h.id===id);expect(h).toMatchObject({packet:'new-york-aggravated-strangulation',section:'121.13-A',status:'held_for_culpability_reconciliation'});expect(h.reason).toContain('No strict-liability conclusion');}
  const rows=r.inventory.records.filter((x:any)=>x.packet==='new-york-aggravated-strangulation');expect(rows).toHaveLength(6);expect(rows.filter((x:any)=>x.additionalDependencyHold)).toHaveLength(2);
  expect(mappedPenalRecords(r,'121.13-A')).toHaveLength(6);expect(mappedPenalRecords(r,'121.13')).toHaveLength(2);
  const scope=scopeInventory(undefined,r);expect(scope.counts.mappedSections).toBe(30);expect(scope.sections.find((s:any)=>s.id==='121.13-A').researchMappingIds).toEqual(build().records.map((r:any)=>r.candidateId));
  for(const key of ['ny:PEN:121.13-A','ny:EXC:837-T','ny:PEN:35.30']){const s=r.sources.find((x:any)=>x.sourceKey===key),v=s.versions[0];expect(compareDocument(s,{sourceKey:key,title:v.officialTitles[0],text:v.text,contentSha256:hash(v.text)}).status).toBe('text_comparison_only');}
  expect(rows.every((x:any)=>x.readiness==='not_publication_ready')).toBe(true);
 });
 it('rejects lost hold identity or an uncollected hold property instead of silently omitting it',()=>{
  const {sources}=evidence(),packet=build(),wrap=(p:any)=>[{name:'new-york-aggravated-strangulation',packet:p,sources,packetHash:'test',sourcesHash:'test'}];
  expect(makeInventory(wrap(packet)).inventory.holds).toHaveLength(2);
  const bad=structuredClone(packet);bad.applicationHolds=bad.heldApplications;delete bad.heldApplications;expect(()=>makeInventory(wrap(bad))).toThrow('Unrecognized applicationHolds');
  const missing=structuredClone(packet);delete missing.heldApplications[0].candidateId;expect(()=>makeInventory(wrap(missing))).toThrow('Invalid retained application hold');
 });
 it('preserves canonical uppercase decimal-suffix identity and rejects wrong URLs and malformed keys',()=>{
  const source=evidence().sources.find((s:any)=>s.sourceKey==='ny:PEN:121.13-A');
  function inventory(s:any){return makeInventory([{name:'fixture',packet:{records:[]},sources:[s],packetHash:'fixture',sourcesHash:'fixture'}]);}
  expect(inventory(source).sources[0]).toMatchObject({lawId:'PEN',section:'121.13-A'});
  for(const key of ['ny:PEN:121.13-a','ny:PEN:121.13-A/1','ny:PEN:121.13-A?x','ny:PEN:121.13--A','ny:PEN:121.13.A','ny:PEN:121.13-A:B','ny:UNKNOWN:121.13-A'])expect(()=>inventory({...source,sourceKey:key})).toThrow();
  expect(()=>inventory({...source,sourceUrl:'https://www.nysenate.gov/legislation/laws/CPL/121.13-A'})).toThrow('Invalid retained source');
  expect(()=>inventory({...source,sourceUrl:'https://www.nysenate.gov/legislation/laws/PEN/121.13'})).toThrow('Invalid retained source');
 });
 it('keeps exact API law and section validation for the decimal-suffix source',async()=>{
  const source=evidence().sources.find((s:any)=>s.sourceKey==='ny:PEN:121.13-A');
  function responder(lawId='PEN',docLevelId='121.13-A'){return vi.fn(async(_url:string,_init?:RequestInit)=>new Response(JSON.stringify({success:true,result:{lawId,docLevelId,title:source.officialTitle,text:source.text}})));}
  const ok=responder();expect((await fetchDocument(source,'test-token',ok)).sourceKey).toBe(source.sourceKey);expect(ok.mock.calls[0]?.[0]).toBe('https://legislation.nysenate.gov/api/3/laws/PEN/121.13-A?key=test-token');
  for(const [law,section]of [['CPL','121.13-A'],['PEN','121.13'],['PEN','121.13-a']])await expect(fetchDocument(source,'test-token',responder(law,section))).rejects.toThrow('Official API acquisition failed');
 });
 it('includes exact affected records in source monitoring without fabricated PDF hashes',async()=>{
  // @ts-ignore monitoring module
  const {newYorkInventory}=await import('../scripts/source-monitor/ny-tx-inventory.mjs');const items=await newYorkInventory();
  for(const key of ['ny:PEN:121.13-A','ny:EXC:837-T','ny:PEN:35.30'])expect(items.find((s:any)=>s.id===key).dependents.some((d:any)=>d.id==='ny-pen-121-13-a-police-chokehold')).toBe(true);
  for(const a of evidence().authorities){const item=items.find((s:any)=>s.url===a.sourceUrl);expect(item).toBeDefined();expect(item.rawHashes).toEqual([]);expect(item.dependents.some((d:any)=>d.id==='ny-pen-121-13-a-peace-chokehold')).toBe(true);}
 });
});
