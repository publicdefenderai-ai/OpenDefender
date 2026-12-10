import {expect,it} from 'vitest';
import {createHash} from 'node:crypto';
import {readFileSync} from 'node:fs';
import rows from '../shared/texas-public-identity.json';
import evidence from '../scripts/data-review/output/texas-public-identity-evidence.json';
import bills from '../scripts/data-review/output/texas-public-identity-enactments.json';
import context from '../scripts/data-review/output/texas-public-identity-context.json';
import {getChargeById} from '../shared/criminal-charges';
import {getChargeExplanation} from '../shared/charge-explanations';
import {resolveGuidanceCharge} from '../shared/guidance-charge-resolution';
import {buildTexasManifestRecord,buildTexasSourceDatabaseSeed} from '../server/data/texas-source-database-seed';
import {loadTexasAuthorityManifest} from '../server/data/texas-manifest-loader';
import {expandTexasManifest} from '../server/data/texas-manifest-format';
const hash=(s:string)=>createHash('sha256').update(s).digest('hex');
const sources=new Map<string,any>(Object.entries(evidence));
const manifest=loadTexasAuthorityManifest();

it('replays nine exact choices and rejects missing, altered or wrong-identity dependencies',()=>{
 expect(rows).toHaveLength(9);
 for(const row of rows){
  const docs=row.references.map(ref=>{const d=sources.get(`${ref.code}:${ref.section}`);expect(d).toBeDefined();expect(hash(d.text)).toBe(d.textSha256);expect(hash(JSON.stringify(d.text))).toBe(d.snapshotHash);return{...d,retrievedAt:new Date(d.retrievedAt)};});
  const expected=manifest.catalogRecords.find(r=>r.chargeId===row.id)!;
  const at=new Date(expected.provisions[0].metadata!.manifestImportedAt as string);
  expect(buildTexasManifestRecord(getChargeById(row.id)!,docs,at)).toEqual(expected);
  for(let i=0;i<docs.length;i++){
   const changed=docs.map((d,n)=>n===i?{...d,text:d.text+' altered'}:d);
   expect(buildTexasManifestRecord(getChargeById(row.id)!,changed,at).provisions).toHaveLength(0);
  }
  expect(buildTexasManifestRecord(getChargeById(row.id)!,docs.slice(1),at).provisions).toHaveLength(0);
  expect(buildTexasManifestRecord(getChargeById(row.id)!,docs.map((d,i)=>i?d:{...d,section:'99.999'}),at).provisions).toHaveLength(0);
 }
});
it('preserves all 1174 prior records and independently asserts the expanded catalog and seed totals',()=>{
 const raw=JSON.parse(readFileSync('scripts/data-review/output/tx-source-manifest.json','utf8'));
 const expanded=expandTexasManifest(raw);
 expect(hash(JSON.stringify(expanded.catalogRecords.slice(0,1174)))).toBe('3cbdb7050d2656ca17e8f595e633716964757f32bb69d0568bb9881671793a39');
 expect(expanded.catalogRecords.slice(1174,1183).map(r=>r.chargeId)).toEqual(rows.map(r=>r.id));
 const seed=buildTexasSourceDatabaseSeed(manifest);
 expect(manifest.catalogRecords).toHaveLength(1227);expect(seed.selectableChargeIds).toHaveLength(1137);
 expect(seed.sources).toHaveLength(485);expect(seed.links).toHaveLength(14304);expect(seed.snapshots).toHaveLength(14304);
 expect(manifest.catalogRecords.length-seed.selectableChargeIds.length).toBe(90);
});
it('requires exact saved identities, preserves both custody-hearing branches and marks language fallback honestly',()=>{
 expect(rows.map(r=>r.code)).toEqual(['37.081(a)(1)','37.081(a)(2)','37.082(b)','37.11(a)(1)','37.11(a)(2)','37.12(a)','37.12(d)','37.14(b)','37.14(b)']);
 for(const row of rows){
  expect(resolveGuidanceCharge({id:row.id,name:row.name,code:row.code,classification:row.category},'TX')?.id).toBe(row.id);
  expect(resolveGuidanceCharge({name:row.name,code:row.code,classification:row.category},'Texas')).toBeUndefined();
  for(const lang of ['en','es','zh'])expect(getChargeExplanation(row.name,'TX',lang,row.id)).toMatchObject({plainSummary:row.conduct,degreeContext:row.penalty,untranslated:lang!=='en',translationDraft:false});
  expect(row.conduct+row.penalty).not.toContain('—');
 }
});
it('keeps the independent mens rea, actor, place and intended-trafficking requirements',()=>{
 for(const r of rows.slice(0,2)){expect(r.conduct).toContain('intent to deceive');expect(r.conduct).toContain('honestly mistaken');expect(r.penalty).toMatch(/^Class C/);expect(r.penalty).toContain('does not increase');}
 const r=rows[2];expect(r.conduct).toContain('intent to commit a trafficking offense');expect(r.conduct).toContain('younger than 18');expect(r.conduct).toContain('peace officer or federal special investigator');expect(r.conduct).toContain('does not by itself');
 expect(r.references.map(d=>d.code+':'+d.section)).toEqual(expect.arrayContaining(['PE:20A.01','PE:20A.02','CR:2A.001','CR:2A.002']));
 expect(r.penalty).toMatch(/^Class B/);expect(r.penalty).toContain('fine-only alternative');expect(r.penalty).toContain('30 to 180');
});
it('binds the 2026 majority limits separately from the correction and preserves the current (a)(2) text',()=>{
 const a1=rows[3],a2=rows[4];expect(a1.conduct).toContain('falsely represent being that different type');expect(a1.conduct).toContain('does not exempt all conduct');
 expect(a2.conduct).toContain('consensual interview');expect(a2.conduct).toContain('did not decide whether taking the phone');expect(a2.conduct).toContain('no longer requires');
 for(const r of [a1,a2]){expect(r.penalty).toMatch(/^Third-degree/);expect(r.penalty).toContain('no element occurred earlier');}
 const opinion=context.find(c=>c.id==='coleman')!;expect(opinion.sourceUrl).toContain('search.txcourts.gov');expect(opinion.text).toContain('January 29, 2026');expect(opinion.text).toContain('must have falsely represented himself to be the type');
 expect(context.find(c=>c.id==='coleman-correction')!.text).toContain('Judge Newell’s dissenting opinion');
 expect(context.find(c=>c.id==='coleman-docket')!.text).toContain('05/07/2026 MANDATE ISSD');
});
it('distinguishes the false-commission and agency-property offenses and defenses from exceptions',()=>{
 const item=rows[5],property=rows[6];expect(item.conduct).toContain('while knowing');expect(item.conduct).toContain('not commissioned');expect(property.conduct).toContain('reasonable person');
 for(const r of [item,property]){expect(r.conduct).toContain('§2.03');expect(r.conduct).toContain('separate exception');expect(r.conduct).toContain('exclusively');expect(r.references.some(x=>x.section==='2.02')).toBe(true);expect(r.references.some(x=>x.section==='2.03')).toBe(true);expect(r.penalty).toMatch(/^Class B/);}
 expect(context.find(c=>c.id==='sauder')!.scope).toContain('pre-2017');
});
it('retains the foreign determination and named hearing limits, excluding purely monetary orders',()=>{
 for(const r of rows.slice(7)){expect(r.conduct).toContain('made in a foreign country');expect(r.conduct).toContain('only for child support');expect(r.conduct).toContain('does not decide whether a foreign order is enforceable');expect(r.penalty).toMatch(/^Third-degree/);}
 expect(rows[7].conduct).toContain('hearing under Family Code Chapter 152');expect(rows[8].conduct).toContain('Chapter 153, Subchapter I');
 expect(rows[7].references.some(r=>r.section==='152.105')).toBe(true);expect(rows[8].references.filter(r=>r.code==='FA').map(r=>r.section)).toEqual(['152.102','153.501','153.502','153.503']);
});
it('retains independently hashed official enactment and judicial spans',()=>{
 expect(bills.map(b=>b.bill)).toEqual(['HB00605','HB00888','SB01820','HB00683','SB01490']);
 for(const b of bills){expect(hash(b.text)).toBe(b.textSha256);for(const s of b.spans){expect(b.text.slice(s.start,s.end)).toBe(s.text);expect(hash(s.text)).toBe(s.sha256);}}
 for(const c of context){expect(hash(c.text)).toBe(c.textSha256);for(const s of c.spans){expect(c.text.slice(s.start,s.end)).toBe(s.text);expect(hash(s.text)).toBe(s.sha256);}}
 expect(bills.find(b=>b.bill==='SB01820')!.spans.find(s=>s.section==='2')!.text).toContain('any element');
 expect(bills.find(b=>b.bill==='HB00683')!.spans.find(s=>s.section==='3')!.text).toContain('including a vehicle');
});
