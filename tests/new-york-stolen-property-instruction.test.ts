import {describe,it,expect} from 'vitest';
import fs from 'node:fs';
import {createHash} from 'node:crypto';
import {build,validate,stolenPropertyInstruction} from '../scripts/data-review/new-york-informational-copy/review.mjs';
const hash=(s:string)=>createHash('sha256').update(s).digest('hex');
const bytes=fs.readFileSync('scripts/data-review/new-york-informational-copy/stolen-property-instruction-excerpts.json','utf8');
const sources=JSON.parse(fs.readFileSync('scripts/data-review/new-york-first-pass/candidate-sources.json','utf8'));
const packet=build();const row=packet.rows[1];
describe('NY stolen-property instruction qualification',()=>{
 it('binds only the existing165.40 identity and exact165.55(1) statute span',()=>{
  expect(row.id).toBe('ny-criminal-possession-of-stolen-property');expect(row.section).toBe('165.40');
  for(const i of row.items){const e=i.additionalEvidence;expect(e.sourceKey).toBe('ny:PEN:165.55');const s=sources.find((x:any)=>x.sourceKey===e.sourceKey);expect(hash(s.text)).toBe(e.contentSha256);expect(s.text.slice(e.start,e.end)).toBe(e.text);expect(e.text).toContain('1. A person who knowingly possesses');expect(e.text).not.toContain('2. A collateral');}
 });
 it('requires knowledge of possession and stolen character before optional intent inference',()=>{
  const j=stolenPropertyInstruction();expect(j.excerpts.map((e:any)=>[e.id,e.page])).toEqual([['knowledge',1],['permissive-intent',2]]);
  expect(j.excerpts[0].text).toContain('is aware that such property is stolen');
  expect(j.excerpts[1].text).toContain('People have proven beyond a reasonable doubt');
  expect(j.excerpts[1].text).toContain('you may, but you are not required to, infer');
  expect(row.items[0].content.en.text).toContain('awareness of possession and awareness that the property is stolen');
  const text=row.items[1].content.en.text;expect(text).toContain('only after the prosecution proves');expect(text).toContain('it need not do so');expect(text).toContain('not a mandatory finding or a shift');expect(text).toContain('§165.55(2)–(4) require their own facts');
 });
 it('preserves optional inference and burden in all three languages',()=>{
  expect(row.items[1].content.es.text).toContain('no está obligado');expect(row.items[1].content.es.text).toContain('más allá de toda duda razonable');
  expect(row.items[1].content.zh.text).toContain('但并非必须如此');expect(row.items[1].content.zh.text).toContain('排除合理怀疑');
  for(const i of row.items)for(const l of ['es','zh'])expect(i.content[l].translationDraft).toBe(true);
 });
 it('preserves the other seven statements including the judicial claim-of-right correction',()=>{
  const a=packet.rows.flatMap((r:any)=>r.items).filter((i:any)=>!['knowledge','alternative-intents'].includes(i.key));expect(a).toHaveLength(7);expect(hash(JSON.stringify(a))).toBe('6afaa420d4906fb55062755491e7270d58cdd109a3763e6be08414039f461c9e');
 });
 it('labels excerpts honestly without treating the printed date as verified chronology or clearing publication',()=>{
  const j=stolenPropertyInstruction();expect(j.rawDocumentRetained).toBe(false);expect(j.rawDocumentSha256).toBeNull();expect(j.normalization).toContain('not independently verified enactment chronology');
  expect(packet.status).toBe('candidate_copy_no_publication_or_activation');expect(packet.remainingRequirements).toContain('API comparison and applicable offense-date/CJI review');
 });
 it('rejects coordinated evidence hashes, pages, identities and candidate semantic mutations',()=>{
  for(const mutate of [(p:any)=>{p.excerpts[1].text=p.excerpts[1].text.replace('not required','required');p.excerpts[1].excerptSha256=hash(p.excerpts[1].text);},(p:any)=>p.excerpts[0].page=2,(p:any)=>p.sourceUrl='https://example.com']){const p=JSON.parse(bytes);mutate(p);expect(()=>stolenPropertyInstruction(JSON.stringify(p,null,2)+'\n')).toThrow();}
  for(const mutate of [(p:any)=>p.rows[1].items[1].content.en.text='Possession proves knowledge.',(p:any)=>p.rows[1].items[1].additionalEvidence.end++]){const p=structuredClone(packet);mutate(p);expect(()=>validate(p)).toThrow();}
 });
});
