import {describe,it,expect} from 'vitest';
import fs from 'node:fs';
import {build,validatePacket,commencement,hash} from '../scripts/data-review/new-york-property-holds/review.mjs';
const root='scripts/data-review/new-york-property-holds/';
const sources=JSON.parse(fs.readFileSync(root+'candidate-sources.json','utf8'));
const enactments=JSON.parse(fs.readFileSync(root+'candidate-enactments.json','utf8'));
const packet=build(sources,enactments);
const binding=(r:any,role:string)=>r.bindings.find((b:any)=>b.role===role);
const flat=(t:string)=>t.replace(/\s+/g,' ');
describe('NY duplicate-number property research follow-up',()=>{
 it('accounts for four previous holds without overwriting the frozen packet',()=>{
  const previous=JSON.parse(fs.readFileSync('scripts/data-review/new-york-property-degrees/candidate-review.json','utf8'));
  expect(previous.heldAlternatives).toHaveLength(4);expect(previous.heldAlternatives.every((r:any)=>r.status.startsWith('held_'))).toBe(true);
  expect(packet.priorHoldDispositions.map((r:any)=>r.candidateId)).toEqual(['ny-pen-155-35-3-retail','ny-pen-155-35-3-deed','ny-pen-155-40-3-retail','ny-pen-155-40-3-deed']);
  expect(packet.priorHoldDispositions.map((r:any)=>r.replacementIds.length)).toEqual([1,3,1,9]);expect(packet.records).toHaveLength(14);expect(packet.counts.publishedChoices).toBe(0);
 });
 it('re-slices every statutory and enactment span',()=>{
  const docs=[...sources,...enactments];for(const d of docs)expect(hash(d.text)).toBe(d.contentSha256);
  for(const r of packet.records)for(const b of r.bindings){const d=docs.find((d:any)=>d.sourceKey===b.sourceKey);expect(b.contentSha256).toBe(d.contentSha256);expect(b.end).toBeGreaterThan(b.start);if(b.text)expect(d.text.slice(b.start,b.end)).toBe(b.text);}
 });
 it('keeps strict thresholds, aggregation connection and distinct identities',()=>{
  const retail=packet.records.filter((r:any)=>r.family==='retail');expect(retail).toHaveLength(2);
  expect(retail.map((r:any)=>r.statutoryGrade)).toEqual(['D felony','C felony']);
  expect(flat(binding(retail[0],'conduct_subdivision').text)).toContain('exceeds three thousand dollars');expect(flat(binding(retail[1],'conduct_subdivision').text)).toContain('exceeds fifty thousand dollars');
  for(const r of retail){const t=flat(binding(r,'conduct_subdivision').text);expect(t).toContain('common scheme or plan or a single, ongoing intent');expect(t).toContain('regardless of whether');expect(r.summary).toContain('Exactly the threshold is insufficient');expect(binding(r,'previous_conviction_exception')).toBeDefined();}
 });
 it('binds all three deed methods to each exact property category',()=>{
  for(const property of ['commercial','residential','mixed-use','multiple-commercial']){
   const rows=packet.records.filter((r:any)=>r.property===property);expect(rows.map((r:any)=>r.deedMethod)).toEqual(['i','ii','iii']);
   for(const r of rows){const t=flat(binding(r,'deed_method').text);expect(t).toMatch(/^\((i|ii|iii)\)/);expect(r.summary).toContain('common larceny intent');expect(flat(binding(r,'conduct_subdivision').text)).toContain('regardless of the value');if(property!=='commercial')expect(binding(r,'property_alternative')).toBeDefined();}
  }
 });
 it('retains residential exclusion and mixed-use unit condition',()=>{
  const residential=packet.records.find((r:any)=>r.property==='residential');expect(flat(binding(residential,'residential_definition').text)).toContain('shall not refer to unimproved real property');
  const mixed=packet.records.find((r:any)=>r.property==='mixed-use');expect(flat(binding(mixed,'mixed_use_definition').text)).toContain('both residential and nonresidential');expect(flat(binding(mixed,'property_alternative').text)).toContain('at least one residential unit');
  const multiple=packet.records.find((r:any)=>r.property==='multiple-commercial');expect(flat(binding(multiple,'property_alternative').text)).toContain('two or more commercial properties');
 });
 it('binds both enactments and derives July19 without using publisher revision dates',()=>{
  expect(commencement('2024-04-20')).toBe('2024-07-19');
  for(const r of packet.records){expect(r.applicability.effectiveDate).toBe('2024-07-19');expect(flat(binding(r,'commencement_clause').text)).toContain('ninetieth day after');expect(binding(r,'enacted_primary').sourceKey).toBe(r.family==='retail'?'ny:enactment:2024:55:FF':'ny:enactment:2024:56:O');}
  for(const e of enactments)expect(e.signatureEvidence).toContain('Apr 20, 2024');for(const s of sources)expect(s.effectiveDateStart).toBeNull();
 });
 it('does not flatten nonviolent sentencing or unresolved prior-conviction application',()=>{
  for(const r of packet.records){expect(r.sentencingSummary).toContain('not a mandatory three-year');expect(r.sentencingSummary).toContain(r.section==='155.35'?'seven':'fifteen');expect(r.limitations).toContain('duplicate-number deed branch is unresolved');expect(r.publicationStatus).toContain('blocked');}
 });
 it('preserves seventeen reused source documents exactly',()=>{
  const previous=JSON.parse(fs.readFileSync('scripts/data-review/new-york-property-degrees/candidate-sources.json','utf8'));let n=0;
  for(const s of sources){const d=previous.find((d:any)=>d.sourceKey===s.sourceKey);if(d){expect(s).toEqual(d);n++;}}expect(n).toBe(17);
 });
 for(const field of ['grade','method','property','span','date','enactment','prior-hold'])it('rejects '+field+' mutation',()=>{
  const p=structuredClone(packet),e=structuredClone(enactments);if(field==='grade')p.records[0].statutoryGrade='C felony';if(field==='method')p.records[2].deedMethod='ii';if(field==='property')p.records[2].property='residential';if(field==='span')p.records[0].bindings[0].end--;if(field==='date')p.records[0].applicability.effectiveDate='2024-07-20';if(field==='enactment')e[0].text+=' altered';if(field==='prior-hold')p.priorHoldDispositions.pop();expect(()=>validatePacket(p,sources,e)).toThrow();
 });
});
