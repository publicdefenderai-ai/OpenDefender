import fs from 'node:fs';
import { expect, it } from 'vitest';
// @ts-ignore offline evidence
import { regulationSources, campRegulations, excerpt } from '../scripts/data-review/new-york-school-camp-instructions/camp-regulations.mjs';
// @ts-ignore offline evidence
import { build, validate } from '../scripts/data-review/new-york-school-camp-instructions/review.mjs';
// @ts-ignore offline monitor
import { newYorkInventory } from '../scripts/source-monitor/ny-tx-inventory.mjs';
// @ts-ignore offline monitor
import { allowedUrl } from '../scripts/source-monitor/ny-tx-compare.mjs';

// @ts-ignore offline comparison
import {verifyCourtFiles} from '../scripts/data-review/new-york-school-camp-instructions/camp-followup.mjs';
// @ts-ignore offline comparison
import {compareCampSources,campApplication} from '../scripts/data-review/new-york-school-camp-instructions/camp-comparison.mjs';
// @ts-ignore offline full inventory
import {loadResearch,hash} from '../scripts/data-review/new-york-readiness/review.mjs';
// @ts-ignore offline four-identity inventory
import {firstPublication} from '../scripts/data-review/new-york-readiness/first-publication.mjs';

const base = 'scripts/data-review/new-york-school-camp-instructions/';
const docs = regulationSources();
const [night,day] = build().records.slice(3).map((r:any)=>r.campQualification.regulatoryEvidence);

it('distinguishes both historical definitions and keeps the risk definition across its page break',()=>{
  expect(night.historicalEdition.amendmentsEffective).toBe('2016-06-22');
  expect(night.adoption.application).toContain('drop-in');
  expect(night.adoption.exclusions.text).toContain('(5) unscheduled or drop-in programs');
  expect(night.publicHealthSubdivision).toBe('1392(1)');
  expect(day.publicHealthSubdivision).toBe('1392(2)');
  expect(night.historicalEdition.definition[0].text).toContain('under 18');
  expect(day.historicalEdition.definition[0].text).toContain('under 16');
  expect(day.historicalEdition.definition[0].text).not.toContain('traveling summer day');
  expect(day.historicalEdition.definition[1].text).toContain('5%');
  expect(day.historicalEdition.definition[2].text).toContain('equipment associated with the activity.');
  expect(()=>campRegulations('school-posted',docs)).toThrow('Unknown camp');
});

it('keeps the committee wording and omitted clauses out of the final published exclusion text',()=>{
  for(const entry of [night,day]){
    expect(entry).toMatchObject({penalSubdivision:'140.10(b)',publicationReady:false,clearsHold:false});
    const a=entry.adoption;
    expect(a.identity.text).toContain('Effective Date: 2026-10-07');
    expect(a.identity.text).toContain('HLT-46-25-00015-A');
    expect(a.comparison.text).toContain('7-2.3(a)(7)');
    expect(entry.committee.evidence[1].text).toContain('athletic tournament play');
    expect(a.exclusions.text).toContain('provide for tournament play');
    expect(a.exclusions.text).not.toMatch(/athletic tournament|72 consecutive|part of five days/);
    expect([...a.exclusions.text.matchAll(/^\((\d+)\)/gm)].map(m=>Number(m[1]))).toEqual([1,5,6,7]);
    expect(a.omittedParagraphs).toEqual([2,3,4,8,9,10,11]);
    expect(a.exclusions.text.split('***')).toHaveLength(3);
  }
});

it('rejects missing pages, replaced PDFs, shifted scopes and proposed text substituted for adoption',()=>{
  expect(()=>excerpt(docs,'adoption',99,'rule',null)).toThrow('Missing camp');
  const bytes=fs.readFileSync(base+'camp-regulations.json');
  expect(()=>regulationSources(bytes,()=>Buffer.from('alternate PDF'))).toThrow('PDF changed');
  const p=build();
  p.records[4].campQualification.regulatoryEvidence.adoption.exclusions=day.committee.evidence[1];
  expect(()=>validate(p)).toThrow('candidate mismatch');
  const swapped=build();
  swapped.records[3].campQualification.regulatoryEvidence=day;
  expect(()=>validate(swapped)).toThrow('candidate mismatch');
});

it('retains four PDF baselines and unofficial page URLs and both affected applications in monitoring',async()=>{
  expect(docs.adoption.sourceUrl).toBe('https://dos.ny.gov/system/files/documents/2026/10/100726.pdf');
  const inventory=await newYorkInventory();
  const instruction=build().campFollowup.applications[0].courtFile;
  const file=inventory.find((s:any)=>s.id==='NY:document:'+instruction.sourceUrl);
  expect(file.rawHashes).toEqual([instruction.pageSha256]);
  expect(file.dependents.map((r:any)=>r.scope)).toEqual(expect.arrayContaining(['overnight-camp-posted','day-camp-posted']));
  const agency=browser();
  for(const d of [agency.notice,...agency.sections]){
    const source=inventory.find((s:any)=>s.id==='NY:document:'+d.url);
    expect(source.rawHashes).toEqual([]);
    expect(source.dependents.map((r:any)=>r.scope)).toEqual(expect.arrayContaining(['overnight-camp-posted','day-camp-posted']));
  }
  for(const d of Object.values(docs) as any[]){
    expect(allowedUrl(d.sourceUrl)).toBe(d.sourceUrl);
    const source=inventory.find((s:any)=>s.id==='NY:document:'+d.sourceUrl);
    expect(source.rawHashes).toEqual([d.pageSha256]);
    expect(source.dependents.map((r:any)=>r.scope)).toEqual(expect.arrayContaining(['overnight-camp-posted','day-camp-posted']));
  }
});

const browser = () => JSON.parse(fs.readFileSync(base+'camp-browser.json','utf8'));
const compared = compareCampSources(docs);

it('pins the final agency redline independently of the Register summary and committee text',()=>{
  const {adopted,web}=compared;
  expect(adopted.sourceUrl).toBe('https://regs.health.ny.gov/sites/default/files/pdf/recently_adopted_regulations/Children%27s%20Camps.pdf');
  expect(adopted.effective).toBe('2026-10-07');
  expect(adopted.commencement.text).toContain('effective upon publication of this Notice of Adoption');
  expect(adopted.redline.map((x:any)=>x.page)).toEqual([10,11]);
  for(const row of [adopted.commencement,...adopted.redline,...adopted.newDefinitions,...adopted.explanation]){
    const page=docs.final.pages[row.page];
    expect(row.text).toBe(page.slice(row.start,row.end));
    expect(row.pageTextSha256).toBe(hash(page));
    expect(row.pdfSha256).toBe(hash(fs.readFileSync(base+'regulations/final.pdf')));
  }
  expect(adopted.explanation[1].text).toContain('removed the word “athletic”');
  expect(adopted.explanation[1].text).toContain('case-by-case basis');
  expect(web.notice.text).toContain('not the official version');
  expect(web.status).toBe('agency_hosted_unofficial_comparison_only');
  expect(web.exclusions.map((e:any)=>e.citation)).toEqual(Array.from({length:11},(_,i)=>'7-2.3(a)('+(i+1)+')'));
  expect(web.exclusions.flatMap((e:any,i:number)=>e.printedInRegisterSummary?[i+1]:[])).toEqual([1,5,6,7]);
  for(const e of [...web.definitionExcerpts,web.applicability,...web.exclusions]){
    expect(e).toMatchObject({displayedEffectiveDate:'10/07/2026',rawDocumentRetained:false});
    expect(e.contentSha256).toBe(hash(e.text));
  }
});

it('maps all 11 exclusions to each held application and keeps both forms of camp distinct',()=>{
  const [overnight,summer]=build().records.slice(3).map((r:any)=>r.campQualification.consolidatedApplication);
  expect(overnight.definitionComparisons.map((r:any)=>r.citation)).toEqual(['7-2.2(c)']);
  expect(summer.definitionComparisons.map((r:any)=>r.citation)).toEqual(['7-2.2(a)','7-2.2(l)']);
  expect(overnight.publicHealthSubdivision).toBe('1392(1)');
  expect(summer.publicHealthSubdivision).toBe('1392(2)');
  expect(overnight.duration).toContain('72 consecutive hours or less');
  expect(summer.duration).toContain('less than all or part of five days in any two-week period');
  for(const app of [overnight,summer]){
    expect(app).toMatchObject({subdivision:'140.10(b)',publicationReady:false,clearsHold:false,amendmentEffective:'2026-10-07'});
    expect(app.separateTravelingDefinition.citation).toBe('7-2.2(b)');
    expect(app.exclusions.map((r:any)=>r.contentSha256)).toEqual(compared.web.exclusions.map((r:any)=>r.contentSha256));
    expect(app.exclusions.flatMap((r:any,i:number)=>r.application==='conditional_review'?[i+1]:[]))
      .toEqual(app===summer?[1,3,4,5,6,7,8,9,10,11]:[1,2,4,5,7,8,9,11]);
    expect(app.sharedLimits).toContain('without required enrollment and with freedom to come and go');
    expect(app.sharedLimits).toContain('Commissioner of Health determination');
  }
  expect(compared.web.exclusions[6].text).toContain('independently formed teams');
  expect(compared.web.exclusions[9].text).toContain('one fifth');
  expect(()=>campApplication('school-posted',compared)).toThrow('Unknown camp');
});

it('detects structural and textual drift independently of the file pins',()=>{
  const missing=browser();
  missing.sections[1].paragraphs.splice(6,1);
  expect(()=>compareCampSources(docs,missing)).toThrow('exclusion marker');
  const page=browser();
  page.sections[1].paragraphs[6]=page.sections[1].paragraphs[6].replace('(5)','(7) See (5)');
  expect(()=>compareCampSources(docs,page)).toThrow('exclusion marker');
  const stale=browser();
  stale.sections[1].date='09/17/2026';
  expect(()=>compareCampSources(docs,stale)).toThrow('displayed date');
  const shifted=browser();
  shifted.sections[0].paragraphs[1]=shifted.sections[0].paragraphs[1].replace('5%','50%');
  expect(()=>compareCampSources(docs,shifted)).toThrow('dated camp definition');
  const altered=browser();
  altered.sections[1].paragraphs[3]=altered.sections[1].paragraphs[3].replace('72','48');
  expect(()=>compareCampSources(docs,altered)).toThrow('Adopted camp exclusions');
  const redline=structuredClone(docs);
  redline.final.pages[11]=redline.final.pages[11].replace('for tournament play','for athletic tournament play');
  expect(()=>compareCampSources(redline)).toThrow('Adopted camp exclusions');
  const draft=structuredClone(docs);
  draft.committee.pages[12]=draft.committee.pages[12].replace('athletic tournament','tournament');
  expect(()=>compareCampSources(draft)).toThrow('committee to adoption');
  const summary=structuredClone(docs);
  summary.adoption.pages[14]=summary.adoption.pages[14].replace('fewer than','more than');
  expect(()=>compareCampSources(summary)).toThrow('adoption summary');
  const substituted=browser();
  substituted.notice.text='Official';
  expect(()=>compareCampSources(docs,substituted)).toThrow('browser evidence');
});

it('keeps the qualifications held and includes the comparison in both readiness inventories',async()=>{
  const r=await loadResearch();
  const limited=await firstPublication(r);
  const full=r.inventory.qualificationProfiles.find((p:any)=>p.name==='new-york-school-camp-instructions');
  for(const bundle of [full.artifacts,limited.inventory.firstPublicationPrerequisites.artifacts]){
    for(const file of ['camp-comparison.mjs','regulations/final.pdf','camp-browser.json','check-camp-pages.py','court/camp.pdf','camp-court.json']){
      expect(bundle.find((a:any)=>a.path===base+file)?.sha256).toBe(hash(fs.readFileSync(base+file)));
    }
  }
  for(const inventory of [limited.inventory,r.inventory]){
    expect(inventory.counts.publicationReady).toBe(0);
    expect(inventory.qualificationHolds.filter((x:any)=>x.status==='camp_regulation_and_application_hold')
      .map((x:any)=>x.scope)).toEqual(['overnight-camp-posted','day-camp-posted']);
  }
});

it('checks the newly obtained court PDF against the separate historical reader observation',()=>{
  const files=JSON.parse(fs.readFileSync(base+'camp-court.json','utf8'));
  const rows=build().campFollowup.applications;
  for(const r of rows){
    expect(r.courtFile).toMatchObject({sourceUrl:r.instructionEvidence.sourceUrl,page:1,rawDocumentRetained:true,
      pageSha256:hash(fs.readFileSync(base+'court/camp.pdf')),readerTextSha256:r.instructionEvidence.textSha256});
    expect(r.instructionEvidence.pageSha256).toBeUndefined();
    expect(r.courtFile.retrievedAt).not.toBe(r.instructionEvidence.retrievedAt);
  }
  const reader=rows[0].instructionEvidence;
  expect(()=>verifyCourtFiles(reader,files,()=>Buffer.from('changed'))).toThrow('court PDF changed');
  const shifted=structuredClone(files);
  shifted.camp.pages['1']=shifted.camp.pages['1'].replace('Oct. 4','Oct. 5');
  expect(()=>verifyCourtFiles(reader,shifted)).toThrow('differs from retained reader');
  files.camp.retrievedAt=reader.retrievedAt;
  expect(()=>verifyCourtFiles(reader,files)).toThrow('Court acquisition changed');
});
