import fs from 'node:fs';
import {describe,it,expect} from 'vitest';
// @ts-ignore research module
import {compareAgencyText,compareProposal,loadEvidence,pageBinding,qualify,build as profileBuild,validate,hash,cityTitle,cityExam,stateTitle} from '../scripts/data-review/new-york-sanitarian-qualifications/review.mjs';
// @ts-ignore research module
import {build} from '../scripts/data-review/new-york-medical-public-workers/review.mjs';
// @ts-ignore research collector
import {loadResearch} from '../scripts/data-review/new-york-readiness/review.mjs';
// @ts-ignore source monitor
import {newYorkInventory} from '../scripts/source-monitor/ny-tx-inventory.mjs';
const directory='scripts/data-review/new-york-sanitarian-qualifications/';
const packet=()=>build();
const act=()=>packet().enactments.find((a:any)=>a.chapter==='472');
const rows=()=>{const profile=profileBuild();return packet().records.filter((r:any)=>r.workerRole.includes('sanitarian')).map((row:any)=>({...row,roleQualification:profile.records.find((p:any)=>p.id===row.candidateId).qualification}));};
describe('NY sanitarian title qualification evidence',()=>{
 it('replays all three raw official PDFs with distinct actual acquisition times and exact pages',()=>{
  expect(profileBuild().counts).toEqual({applications:4,officialDocuments:4,employmentDocuments:3,committeeProposals:1,unofficialSectionComparisons:3,newChargeMappings:0,publicationReady:0});
  expect(validate(JSON.parse(fs.readFileSync(directory+'candidate-profile.json','utf8')))).toBe(true);
  const e=loadEvidence();expect(e.map((d:any)=>d.sourceKey)).toEqual([cityTitle,cityExam,stateTitle]);
  expect(e.map((d:any)=>d.pages.length)).toEqual([5,6,6]);
  expect(new Set(e.map((d:any)=>d.retrievedAt)).size).toBe(3);
  expect(loadEvidence(structuredClone(e))).toEqual(e); // Serialization alone cannot trigger a rejection.
  for(const d of e)expect(hash(fs.readFileSync(directory+d.file))).toBe(d.documentSha256);
 });
 it('binds all four existing exact role/subdivision pairs without inventing new offenses',()=>{
  expect(rows().map((r:any)=>[r.scope,r.workerRole])).toEqual([
   ['3','public-health-sanitarian'],['3','nyc-public-health-sanitarian'],
   ['11','public-health-sanitarian'],['11','nyc-public-health-sanitarian']]);
  for(const r of rows()){
   const q=r.roleQualification;expect(q.identity).toMatchObject({id:r.candidateId,section:'120.05',subdivision:`(${r.scope})`});
   expect(q.statutoryEvidence[0].text.trimStart().startsWith(r.scope+'.')).toBe(true);
   expect(q.statutoryEvidence[1].text.replace(/\s+/g,' ')).toBe(r.roleLabel);
   expect(q.regulatoryComparison).toMatchObject({status:'agency_text_and_proposal_comparison_only',agencyStatus:'agency_hosted_unofficial_comparison_only',proposalStatus:'proposal_for_information_only',operativeEvidence:false,clearsHold:false});
   expect(q.publicationReady).toBe(false);expect(q.offenseChronology.effectiveDate).toBe('2016-11-01');
   if(r.scope==='3')expect(q.dutyAndIntent).toContain('intent to prevent');
   else expect(q.dutyAndIntent).toContain('intent to cause physical injury');
  }
 });
 it('keeps city title/exam alternatives and training condition distinct from state classification',()=>{
  for(const r of rows()){
   const q=r.roleQualification,keys=[...new Set(q.titleEvidence.map((b:any)=>b.sourceKey))];
   if(r.workerRole==='nyc-public-health-sanitarian'){
    expect(keys).toEqual([cityTitle,cityExam]);expect(q.titleScope).toContain('31220 is a separate promotion title');
    expect(q.qualificationSummary).toContain('at most 12');expect(q.qualificationSummary).toContain('at most 6');
    const dated=q.titleEvidence.find((b:any)=>b.role==='dated_exam_technician_alternative');
    expect(dated.text.replace(/\s+/g,' ')).toContain('satisfactory completion of a public health training course');
    expect(q.qualificationSummary).toContain('not silently deleted or generalized');
   }else{
    expect(keys).toEqual([stateTitle]);expect(q.qualificationSummary).toContain('master’s degree');
    expect(q.titleScope).toContain('qualifications as written');
    expect(q.titleEvidence.find((b:any)=>b.role==='state_standard_date_and_currentness_caution').text).toContain('at the time the Classification Standard was written');
   }
  }
 });
 it('checks every authority span against its independently pinned PDF extraction',()=>{
  const evidence=loadEvidence();
  for(const r of rows())for(const b of r.roleQualification.titleEvidence){
   const doc=evidence.find((d:any)=>d.sourceKey===b.sourceKey),page=doc.pages[b.page-1];
   expect(b.sourceUrl).toBe(doc.sourceUrl);expect(b.documentSha256).toBe(doc.documentSha256);
   expect(b.contentSha256).toBe(page.contentSha256);expect(b.text).toBe(page.text.slice(b.start,b.end));
  }
 });
 it('bounds exam qualifications before the footer and supports an end marker without a start marker',()=>{
  const evidence=loadEvidence(), page=evidence.find((d:any)=>d.sourceKey===cityExam).pages[0];
  const footer='READ CAREFULLY AND SAVE FOR FUTURE REFERENCE';
  expect(page.text).toContain(footer);
  const prefix=pageBinding(evidence,cityExam,1,'prefix',undefined,footer);
  expect(prefix.start).toBe(0);expect(prefix.text).toBe(page.text.slice(0,page.text.indexOf(footer)));
  expect(()=>pageBinding(evidence,cityExam,1,'missing',undefined,'NONEXISTENT END MARKER')).toThrow('span missing');
  for(const r of rows().filter((r:any)=>r.workerRole==='nyc-public-health-sanitarian')){
   const b=r.roleQualification.titleEvidence.find((b:any)=>b.role==='dated_exam_baccalaureate_alternative');
   expect(b.text).toContain('EDUCATION AND EXPERIENCE REQUIREMENTS:');expect(b.text).not.toContain(footer);
  }
 });
 it('does not mutate parent records or alias their statutory bindings',()=>{
  const parent=packet(), before=JSON.stringify(parent);
  const profile=profileBuild(loadEvidence(),parent);
  expect(JSON.stringify(parent)).toBe(before);
  profile.records[0].qualification.statutoryEvidence[0].text='changed returned qualification';
  expect(JSON.stringify(parent)).toBe(before);
 });
 it('rejects wrong source identity, acquisition claims, missing pages, coordinated text/hash changes and raw PDF changes independently',()=>{
  const e=loadEvidence();const identity=structuredClone(e);identity[0].sourceUrl+='?substitute';expect(()=>loadEvidence(identity)).toThrow('identity');
  const date=structuredClone(e);date[0].dateMeaning='Effective statute date';expect(()=>loadEvidence(date)).toThrow('date meaning');
  const pages=structuredClone(e);pages[0].pages.pop();expect(()=>loadEvidence(pages)).toThrow('page count');
  const text=structuredClone(e);text[0].pages[4].text+=' altered';text[0].pages[4].contentSha256=hash(text[0].pages[4].text);expect(()=>loadEvidence(text)).toThrow('extracted PDF page');
  expect(()=>loadEvidence(e,(file:string)=>Buffer.concat([fs.readFileSync(directory+file),Buffer.from('altered')]))).toThrow('raw PDF');
 });
 it('rejects a shifted role identity or swapped subdivision, while preserving genuine source/artifact boundaries',()=>{
  const row=structuredClone(rows()[0]);row.scope='11';row.candidateId='ny-pen-120-05-11-public-health-sanitarian';expect(()=>qualify(row,act())).toThrow('subdivision/role');
  const role=structuredClone(rows()[0]);role.workerRole='sanitation-worker';expect(()=>qualify(role,act())).toThrow('identity');
  const badAct=structuredClone(act());badAct.effectiveDate='2015-08-26';expect(()=>qualify(rows()[0],badAct)).toThrow('chronology');
 });
 it('keeps agency-hosted text, displayed dates and proposed changes distinct for each statutory label',()=>{
  const {agency,records}=profileBuild();
  expect(agency.notice.text).toContain('not the official version');
  expect(agency.notice).toMatchObject({observedOn:'2026-12-13',timeZone:'America/Los_Angeles',rawDocumentRetained:false,acquisitionChannel:'agency_hosted_unofficial_browser_transcription'});
  expect(agency.observedOn).toBe(agency.notice.observedOn);
  expect(agency.timeZone).toBe(agency.notice.timeZone);
  expect(agency).toMatchObject({operativeEvidence:false,rawDocumentRetained:false,clearsHold:false});
  expect(agency.sections.map((s:any)=>s.section)).toEqual(['11.0','11.110','11.111']);
  const [general,definitions,entry]=agency.sections;
  expect(general.paragraphs[3].text).toContain('local health departments on June 2, 2008');
  expect(general.paragraphs[4].text).toContain('substantial evidence');
  expect(definitions.paragraphs[2].text).toContain('applied science');
  expect(entry.paragraphs[0].text).toContain('within two years of appointment');
  expect(entry.paragraphs[1].text).toContain('five years of experience');
  expect(entry.paragraphs[1].text).not.toContain('within two years');
  for(const section of agency.sections){
   expect(section).toMatchObject({displayedEffectiveDate:'08/20/2008',rawDocumentRetained:false});
   for(const p of section.paragraphs) expect(p.contentSha256).toBe(hash(p.text));
  }
  for(const r of records){
   const c=r.qualification.regulatoryComparison;
   expect(c.agencyReferences.flatMap((s:any)=>s.paragraphs)).toEqual(
    agency.sections.flatMap((s:any)=>s.paragraphs.map(({citation,contentSha256}:any)=>({citation,contentSha256}))));
   expect(c.titleApplication).toContain(r.id.includes('-nyc-')?'no separate NYC definition':'state or local inspector');
  }
 });
 it.each([
  [0,1,'Section 11.0 Purpose, scope and construction. (x) See (a) for details.'],
  [1,2,'(c) This paragraph cross-references (b) only.'],
  [2,1,'A public health sanitarian:\n\n(b) See (a) for details.'],
  [2,2,'(b) ']
 ] as const)('rejects misplaced or empty markers before the transcription hash at section index %i, paragraph %i',(index,num,text)=>{
  const pages=JSON.parse(fs.readFileSync(directory+'part-11-browser.json','utf8'));
  pages[index].paragraphs[num]=text;
  expect(()=>compareAgencyText(pages)).toThrow('Unexpected Part 11 paragraph marker');
 });
 it('rejects incomplete lists before hashing even if all surviving labels match',()=>{
  const pages=JSON.parse(fs.readFileSync(directory+'part-11-browser.json','utf8'));
  pages[0].paragraphs.pop();
  expect(()=>compareAgencyText(pages)).toThrow('Unexpected Part 11 section or paragraph count');
 });
 it.each([0,1,2])('checks each observation day and time zone against the notice at section index %i',(index)=>{
  const pages=JSON.parse(fs.readFileSync(directory+'part-11-browser.json','utf8'));
  const original=pages[index].observedOn;
  pages[index].observedOn='2026-12-12';
  expect(()=>compareAgencyText(pages)).toThrow('observation date or time zone');
  pages[index].observedOn=original;
  pages[index].timeZone='UTC';
  expect(()=>compareAgencyText(pages)).toThrow('observation date or time zone');
 });
 it('rejects altered dates, replacement requirements and missing authority cautions',()=>{
  const pages=JSON.parse(fs.readFileSync(directory+'part-11-browser.json','utf8'));
  expect(compareAgencyText(pages)).toEqual(profileBuild().agency);
  expect(()=>compareAgencyText(pages,{})).toThrow('authority notice');
  pages[0].date='06/02/2008';
  expect(()=>compareAgencyText(pages)).toThrow('transcription changed');
  pages[0].date='08/20/2008';
  pages[2].paragraphs[2]=pages[2].paragraphs[2].replace('five years','two years');
  expect(()=>compareAgencyText(pages)).toThrow('transcription changed');
 });
 it('binds both information-only section 11.111 routes without conflating the deadline or adding senior titles',()=>{
  const {proposal,records}=profileBuild();
  const source=JSON.parse(fs.readFileSync(directory+'committee-26-16.json','utf8'));
  expect(proposal).toMatchObject({status:'proposal_for_information_only',operativeEvidence:false,clearsHold:false,publicationReady:false});
  const bindings=proposal.bindings;
  expect(bindings.map((b:any)=>b.page)).toEqual([1,104,106,106,107,107]);
  for(const b of bindings){
   const page=source.pages.find((p:any)=>p.page===b.page);
   expect(b.text).toBe(page.text.slice(b.start,b.end));
   expect(b.contentSha256).toBe(hash(page.text));
   expect(b.documentSha256).toBe(hash(fs.readFileSync(directory+source.file)));
  }
  expect(bindings[0].text).toMatch(/^For Information[\s\S]*26-16 Amendment of Part 11/);
  expect(bindings[1].text).toContain('upon publication of a Notice of Adoption');
  expect(bindings[2].text).toContain('[Public health sanitarian.] Environmental Health Specialist');
  expect(bindings[3].text).toContain('twelve (12) hours');
  expect(bindings[4].text.replace(/\s+/g,' ')).toContain('within two years of appointment');
  expect(bindings[5].text).toContain('[five] two years');
  expect(bindings[5].text).not.toMatch(/within two|11\.112/);
  for(const row of records){
   const c=row.qualification.regulatoryComparison;
   expect(c).toMatchObject({proposalSourceKey:source.sourceKey,proposalStatus:proposal.status,operativeEvidence:false,clearsHold:false});
   expect(c.proposalSections.map((v:any)=>v.citation)).toEqual(['10 NYCRR 11.0','10 NYCRR 11.110(a)','10 NYCRR 11.111(a)','10 NYCRR 11.111(b)']);
   expect(c.proposalSections[0].roles).toEqual([]);
   expect(c.proposalSections.flatMap((v:any)=>v.roles)).toEqual(bindings.slice(2).map((b:any)=>b.role));
  }
 });
 it('rejects substituted proposal text and bytes and any claim of operative status',()=>{
  const source=JSON.parse(fs.readFileSync(directory+'committee-26-16.json','utf8'));
  expect(compareProposal(source)).toEqual(profileBuild().proposal);
  expect(()=>compareProposal(source,()=>Buffer.alloc(source.byteLength))).toThrow('committee PDF changed');
  source.pages[0].text=source.pages[0].text.replace('For Information','For Adoption');
  source.pages[0].contentSha256=hash(source.pages[0].text);
  expect(()=>compareProposal(source)).toThrow('committee acquisition changed');
  const profile=profileBuild();
  profile.records[1].qualification.regulatoryComparison.operativeEvidence=true;
  expect(()=>validate(profile)).toThrow('qualification replay changed');
 });
 it('keeps operative regulations, historical application and proposed-rule limitations visible',()=>{
  for(const r of rows()){
   const q=r.roleQualification;expect(q.remainingRequirements.join(' ')).toContain('11.0, 11.110 and 11.111');
   expect(q.remainingRequirements.join(' ')).toContain('grandfathering');
   expect(q.remainingRequirements.join(' ')).toContain('comparison supplies no operative amendment');
   expect(q.remainingRequirements.join(' ')).toContain('sanitation workers');
   expect(r.translationDisposition).toMatchObject({es:'untranslated',zh:'untranslated'});
  }
 });
 it('makes qualifications visible to full-state readiness without mutating parent records or clearing holds',async()=>{
  const r=await loadResearch();expect(r.inventory.counts.publicationReady).toBe(0);
  expect(r.inventory.records.every((row:any)=>row.readiness==='not_publication_ready')).toBe(true);
  expect(r.inventory.holds.filter((hold:any)=>['ny-pen-120-05-3-held','ny-pen-120-05-11-held'].includes(hold.id)).map((hold:any)=>hold.id).sort()).toEqual(['ny-pen-120-05-11-held','ny-pen-120-05-3-held']);
  const regulatory=r.inventory.qualificationHolds.filter((h:any)=>h.profile==='new-york-sanitarian-qualifications');
  expect(regulatory.map((h:any)=>h.id).sort()).toEqual([
   'ny-pen-120-05-3-public-health-sanitarian','ny-pen-120-05-3-nyc-public-health-sanitarian',
   'ny-pen-120-05-11-public-health-sanitarian','ny-pen-120-05-11-nyc-public-health-sanitarian'].sort());
  for(const hold of regulatory)expect(hold.reason).toContain('Employment documents do not resolve this application.');
  for(const hold of regulatory)expect(hold).toMatchObject({section:'120.05',status:'operative_regulatory_application_hold',clearsHold:false,publicationReady:false,requiredAuthorities:['10 NYCRR 11.0','10 NYCRR 11.110','10 NYCRR 11.111']});
  const qualified=r.inventory.records.filter((row:any)=>row.researchQualifications?.some((q:any)=>q.kind==='sanitarian_title_qualification'));
  expect(qualified.map((row:any)=>row.id)).toEqual(rows().map((row:any)=>row.candidateId));
  for(const row of qualified){
   const q=row.researchQualifications.find((q:any)=>q.kind==='sanitarian_title_qualification');
   expect(q.qualification.qualification.regulatoryComparison).toMatchObject({status:'agency_text_and_proposal_comparison_only',agencyStatus:'agency_hosted_unofficial_comparison_only',proposalStatus:'proposal_for_information_only',operativeEvidence:false,clearsHold:false});
   expect(q.publicationReady).toBe(false);expect(q.qualification.qualification.publicationReady).toBe(false);
  }
 });
 it('includes each new PDF baseline and the affected application IDs in the disabled monitor inventory',async()=>{
  const inventory=await newYorkInventory();
  const committee=compareProposal().bindings[0];
  const agenda=inventory.find((s:any)=>s.id==='NY:document:'+committee.sourceUrl);
  expect(agenda.rawHashes).toEqual([committee.documentSha256]);
  const ids=rows().map((r:any)=>r.candidateId).sort();
  expect([...new Set(agenda.dependents.map((d:any)=>d.id))].sort()).toEqual(ids);
  const agency=compareAgencyText();
  for(const url of [agency.notice.url,...agency.sections.map((s:any)=>s.sourceUrl)]){
   const page=inventory.find((s:any)=>s.id==='NY:document:'+url);
   expect(page.rawHashes).toEqual([]);
   // The agency-wide Title 10 notice also qualifies the separate camp definitions.
   const expected=url===agency.notice.url?[...ids,'ny-trespass-after-warning'].sort():ids;
   expect([...new Set(page.dependents.map((d:any)=>d.id))].sort()).toEqual(expected);
  }
  for(const d of loadEvidence()){
   const s=inventory.find((s:any)=>s.id===`NY:document:${d.sourceUrl}`);
   expect(s?.rawHashes).toEqual([d.documentSha256]);
   const expected=rows().filter((r:any)=>r.roleQualification.titleEvidence.some((b:any)=>b.sourceKey===d.sourceKey)).map((r:any)=>r.candidateId);
   expect(s.dependents.map((r:any)=>r.id)).toEqual(expect.arrayContaining(expected));
   expect(s.dependents.every((r:any)=>r.binding!=='exact_manifest_provision')).toBe(true);
  }
 });
});
