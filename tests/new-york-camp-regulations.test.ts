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

it('retains all three PDF baselines and both affected applications in monitoring',async()=>{
  expect(docs.adoption.sourceUrl).toBe('https://dos.ny.gov/system/files/documents/2026/10/100726.pdf');
  const inventory=await newYorkInventory();
  for(const d of Object.values(docs) as any[]){
    expect(allowedUrl(d.sourceUrl)).toBe(d.sourceUrl);
    const source=inventory.find((s:any)=>s.id==='NY:document:'+d.sourceUrl);
    expect(source.rawHashes).toEqual([d.pageSha256]);
    expect(source.dependents.map((r:any)=>r.scope)).toEqual(expect.arrayContaining(['overnight-camp-posted','day-camp-posted']));
  }
});
