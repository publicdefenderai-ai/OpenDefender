import {describe,it,expect} from 'vitest';
import fs from 'node:fs';
import {createHash} from 'node:crypto';
import {build,validate,judicialEvidence} from '../scripts/data-review/new-york-informational-copy/review.mjs';
const hash=(s:string)=>createHash('sha256').update(s).digest('hex');
const bytes=fs.readFileSync('scripts/data-review/new-york-informational-copy/claim-of-right-judicial-excerpts.json','utf8');
const packet=build();
const item=packet.rows[0].items[1];
describe('Judicial qualification of the NY claim-of-right copy candidate',()=>{
 it('retains the statute verbatim but binds its burden qualification to the majority opinion',()=>{
  expect(item.key).toBe('claim-of-right');expect(item.scope).toBe('PEN 155.15');
  expect(item.evidence.text).toContain('it is an affirmative defense');
  const j=judicialEvidence();expect(j.sourceUrl).toBe('https://www.nycourts.gov/Reporter/3dseries/2010/2010_03801.htm');
  expect(j.court).toBe('New York Court of Appeals');expect(j.decisionDate).toBe('2010-05-06');
  expect(j.excerpts.map((x:any)=>x.id)).toEqual(['burden','instruction-evidence','subjective-good-faith']);
  expect(j.excerpts[0].text).toContain('the people have the burden of disproving such defense beyond a reasonable doubt');
  expect(j.excerpts[1].text).toContain('light most favorable to the defendant');
  expect(j.excerpts[2].text).toContain('subjective good faith, not reasonableness');
  for(const e of j.excerpts)expect(hash(e.text)).toBe(e.excerptSha256);
 });
 it('corrects all languages without declaring the defense automatically available',()=>{
  expect(item.content.en.text).toContain('prosecution must disprove beyond a reasonable doubt');
  expect(item.content.en.text).toContain('when raised by the evidence');
  expect(item.content.en.text).toContain('Subjective good faith, not objective reasonableness');
  expect(item.content.en.text).toContain('does not establish the defense for every form');
  expect(item.content.es.text).toContain('fiscalía debe refutar más allá de toda duda razonable');
  expect(item.content.es.text).toContain('buena fe subjetiva, no la razonabilidad objetiva');
  expect(item.content.zh.text).toContain('控方须排除合理怀疑地予以反驳');
  expect(item.content.zh.text).toContain('主观善意，而非客观合理性');
  for(const l of ['es','zh'])expect(item.content[l].translationDraft).toBe(true);
 });
 it('preserves the six unrelated copy items byte-for-byte and leaves publication blocked',()=>{
  const other=packet.rows.flatMap((r:any)=>r.items).filter((i:any)=>!['claim-of-right','knowledge','alternative-intents'].includes(i.key));
  expect(other).toHaveLength(6);expect(hash(JSON.stringify(other))).toBe('f58c879f3240fe03d05f07161591917624ea67719428790f0f4b58355254dc7f');
  expect(packet.status).toBe('candidate_copy_no_publication_or_activation');
  expect(packet.remainingRequirements).toContain('API comparison and applicable offense-date/CJI review');
 });
 it('does not claim full-document acquisition or completed CJI/citator review',()=>{
  const j=judicialEvidence();expect(j.rawDocumentRetained).toBe(false);expect(j.rawDocumentSha256).toBeNull();
  expect(j.acquisitionMethod).toBe('official_web_reader_excerpt_only');
  expect(j.normalization).toContain('Not a complete opinion or CJI acquisition');
 });
 it('rejects coordinated excerpt/hash mutations, source identity changes and candidate edits',()=>{
  for(const mutate of [(p:any)=>{p.excerpts[0].text=p.excerpts[0].text.replace('disproving','proving');p.excerpts[0].excerptSha256=hash(p.excerpts[0].text);},(p:any)=>p.sourceUrl='https://example.com/opinion',(p:any)=>p.decisionDate='2011-05-06',(p:any)=>p.rawDocumentRetained=true]){
   const p=JSON.parse(bytes);mutate(p);expect(()=>judicialEvidence(JSON.stringify(p,null,2)+'\n')).toThrow();
  }
  const p=structuredClone(packet);p.rows[0].items[1].content.en.text='The defendant must prove good faith.';expect(()=>validate(p)).toThrow();
 });
});
