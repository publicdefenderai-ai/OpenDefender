import {describe,it,expect} from 'vitest';
// @ts-ignore candidate-only module
import {build,validate,html} from '../scripts/data-review/new-york-property-preview/review.mjs';
// @ts-ignore replayed research
import {loadResearch} from '../scripts/data-review/new-york-readiness/review.mjs';
describe('withheld NY property presentation',()=>{
 it('assembles four exact identities without narrowing the full state or authorizing selection',async()=>{
  const p=await build();expect(await validate(p)).toBe(true);
  expect(p.records.map((r:any)=>[r.id,r.section])).toEqual([
   ['ny-petit-larceny','155.25'],['ny-criminal-possession-of-stolen-property','165.40'],['ny-vandalism','145.00'],['ny-trespass-after-warning','140.10']]);
  expect(p.fullStateCounts).toMatchObject({recordMappings:126,consequenceStatements:13,heldApplications:35,uniqueStatuteKeys:103,publicationReady:0});
  expect(p.records.every((r:any)=>!r.runtimeSelectable&&!r.publicationReady&&r.requiresFreshSelectionOnFutureIntegration)).toBe(true);
  expect(p.fullStateHolds).toEqual((await loadResearch()).inventory.holds);
 });
 it('keeps every parent subdivision and separate camp/railroad hold',async()=>{
  const p=await build(),m=p.records[2],t=p.records[3];
  expect(m.presentation.en.subdivisionQualifications.map((q:any)=>q.subdivision).sort()).toEqual(['(1)','(2)','(3)','(4)']);
  expect(t.presentation.en.subdivisionQualifications).toHaveLength(9);
  expect([...new Set(t.presentation.en.subdivisionQualifications.map((q:any)=>q.subdivision))].sort()).toEqual(['(a)','(b)','(c)','(d)','(e)','(f)','(g)']);
  expect(t.holds.map((h:any)=>h.scope).sort()).toEqual(['140.10(g)','day-camp-posted','overnight-camp-posted']);
  expect(m.presentation.en.ownershipQualifications).toHaveLength(4);
  expect(m.presentation.en.ownershipQualifications[0].text.text).toContain('absence of a right or reasonable ground');
 });
 it('replaces rather than appends imperative legacy actions and uses the exact proposed trespass citation',async()=>{
  const p=await build();
  expect(p.records[3].citation.url).toBe('https://www.nysenate.gov/legislation/laws/PEN/140.10');
  expect(p.records[3].citation.label).toBe('N.Y. Penal Law § 140.10');
  expect(JSON.stringify(p.records)).not.toContain('§ 140.05');
  for(const r of p.records)for(const l of ['en','es','zh']){
   expect(r.presentation[l].informationReplacement).toBe('replace_entire_legacy_urgentActions_array');
   expect(r.presentation[l]).not.toHaveProperty('urgentActions');
  }
  expect(p.records[0].presentation.en.information.find((i:any)=>i.key==='claim-of-right').text.text).toContain('prosecution must disprove beyond a reasonable doubt');
  expect(p.records[1].presentation.en.information.find((i:any)=>i.key==='alternative-intents').text.text).toContain('permissive inference of intent');
 });
 it('labels untranslated summaries separately from draft translations and never guesses missing school translations',async()=>{
  const p=await build();
  for(const l of ['es','zh']){
   expect(p.records[0].presentation[l].conduct).toMatchObject({language:'en',englishFallback:true,translationDraft:false});
   expect(p.records[0].presentation[l].information[0].text).toMatchObject({language:l,englishFallback:false,translationDraft:true});
   const school=p.records[3].presentation[l].subdivisionQualifications.find((q:any)=>q.application==='school-city-request');
   expect(school.text).toMatchObject({language:'en',englishFallback:true,translationDraft:false});
  }
 });
 it('rejects dropped qualifications, changed citations, injected legacy actions and false clearance even when inventoryHash is retained',async()=>{
  const original=await build();
  for(const mutation of [
   (p:any)=>p.records[2].presentation.en.subdivisionQualifications.pop(),
   (p:any)=>p.records[3].citation.url='https://www.nysenate.gov/legislation/laws/PEN/140.05',
   (p:any)=>p.records[0].presentation.en.urgentActions=['Talk to the judge'],
   (p:any)=>p.records[3].holds=[],
   (p:any)=>p.records[0].publicationReady=true,
   (p:any)=>p.records[0].presentation.en.information[0].evidence=[],
  ]){const changed=structuredClone(original);mutation(changed);await expect(validate(changed)).rejects.toThrow('does not match');}
 });
 it('retains actual chronology statements and nonempty presentation text in every language',async()=>{
  const p=await build();
  expect(p.records[0].chronology.statements.find((s:any)=>s.id==='ameliorative-application').summary).toContain('not limited to conduct after April 12, 2019');
  for(const r of p.records)for(const l of ['en','es','zh']){
   const v=r.presentation[l];
   for(const item of [v.title,v.conduct,v.ordinaryPenalty,...v.information.map((x:any)=>x.text),...v.chronology.map((x:any)=>x.text),...v.subdivisionQualifications.map((x:any)=>x.text),...v.ownershipQualifications.map((x:any)=>x.text)])expect(item.text.trim().length).toBeGreaterThan(0);
   expect(v.chronology.map((x:any)=>x.text.text)).toEqual(r.chronology.statements.map((x:any)=>x.summary));
  }
  expect(html(p)).toContain('not limited to conduct after April 12, 2019');expect(html(p)).not.toContain('undefined');
 });
 it('renders only escaped research copy with obvious withheld/fallback/draft labels',async()=>{
  const p=await build();p.records[0].officialTitle='<script>unsafe</script>';p.records[0].presentation.en.title.text='<script>unsafe</script>';
  const rendered=html(p);expect(rendered).not.toContain('<script>');expect(rendered).toContain('&lt;script&gt;');
  expect(rendered).toContain('all four identities withheld');expect(rendered).toContain('[English fallback]');expect(rendered).toContain('[Draft translation]');
  expect(rendered).toContain('Ownership qualifications');expect(rendered).toContain('camp_instruction_and_regulation_hold');
 });
});
