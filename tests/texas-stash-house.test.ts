import { expect, it } from 'vitest';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import rows from '../shared/texas-stash-house.json';
import evidence from '../scripts/data-review/output/texas-stash-house-evidence.json';
import comparison from '../scripts/data-review/output/texas-stash-house-comparison.json';
import matrix from '../scripts/data-review/output/texas-stash-house-matrix.json';
import acts from '../scripts/data-review/output/texas-stash-house-enactments.json';
import context from '../scripts/data-review/output/texas-stash-house-context.json';
import retainedContext from '../scripts/data-review/output/texas-smuggling-context.json';
import { getChargeById, chargeCategories } from '../shared/criminal-charges';
import { getChargeExplanation } from '../shared/charge-explanations';
import { resolveGuidanceCharge } from '../shared/guidance-charge-resolution';
import { buildTexasManifestRecord, buildTexasSourceDatabaseSeed } from '../server/data/texas-source-database-seed';
import { loadTexasAuthorityManifest } from '../server/data/texas-manifest-loader';
import { expandTexasManifest } from '../server/data/texas-manifest-format';
const hash=(s:string)=>createHash('sha256').update(s).digest('hex');
const manifest=loadTexasAuthorityManifest();
const bySuffix=(suffix:string)=>rows.find(r=>r.id==='tx-pc-20-07-'+suffix)!;
it('replays all 315 bindings, then rejects changed, missing and substituted source evidence',()=>{
 expect(rows).toHaveLength(7);expect(rows.reduce((n,r)=>n+r.references.length,0)).toBe(315);
 for(const row of rows){
  expect(new Set(row.references.map(r=>`${r.code}:${r.section}:${r.supportRole}`)).size).toBe(row.references.length);
  const docs=row.references.map(ref=>{const d=(evidence as Record<string,any>)[ref.code+':'+ref.section];expect(hash(d.text)).toBe(d.textSha256);expect(hash(JSON.stringify(d.text))).toBe(d.snapshotHash);return {...d,retrievedAt:new Date(d.retrievedAt)};});
  const expected=manifest.catalogRecords.find(r=>r.chargeId===row.id)!;const at=new Date(expected.provisions[0].metadata!.manifestImportedAt as string);
  expect(buildTexasManifestRecord(getChargeById(row.id)!,docs,at)).toEqual(expected);
  for(let i=0;i<docs.length;i++)expect(buildTexasManifestRecord(getChargeById(row.id)!,docs.map((d,n)=>n===i?{...d,text:d.text+' changed'}:d),at).provisions).toHaveLength(0);
  expect(buildTexasManifestRecord(getChargeById(row.id)!,docs.slice(1),at).provisions).toHaveLength(0);
  expect(buildTexasManifestRecord(getChargeById(row.id)!,docs.map((d,i)=>i?d:{...d,section:'99.999'}),at).provisions).toHaveLength(0);
 }
});
it('preserves the complete 1227-record prefix and ninety holds with independent seed counts',()=>{
 const expanded=expandTexasManifest(JSON.parse(readFileSync('scripts/data-review/output/tx-source-manifest.json','utf8')));
 expect(hash(JSON.stringify(expanded.catalogRecords.slice(0,1227)))).toBe('b9586cb4c0540b27f8ab42b6e6a6ceb24a5ebf211518f4c72abff4761037870a');
 expect(expanded.catalogRecords.slice(1227,1234).map(r=>r.chargeId)).toEqual(rows.map(r=>r.id));
 const seed=buildTexasSourceDatabaseSeed(manifest);
 expect(manifest.catalogRecords).toHaveLength(1474);expect(seed.selectableChargeIds).toHaveLength(1384);expect(seed.sources).toHaveLength(568);expect(seed.links).toHaveLength(18966);expect(seed.snapshots).toHaveLength(18966);
 expect(manifest.catalogRecords.length-seed.selectableChargeIds.length).toBe(90);
});
it('accounts for every route, predicate and result without duplicating identical choices',()=>{
 expect(matrix).toHaveLength(36);expect(new Set(matrix.map(m=>[m.conductSubdivision,m.predicateSection,m.resultCondition].join(':'))).size).toBe(36);
 for(const route of ['(a)(1)','(a)(2)'])for(const predicate of ['20.05','20.06','20A.02','20A.03','43.04','43.05'])for(const result of ['none','sexual-assault','injury-death']){
  const m=matrix.find(m=>m.conductSubdivision===route&&m.predicateSection===predicate&&m.resultCondition===result)!;expect(m).toBeDefined();
  const grade=result==='sexual-assault'?'(b)(2)(A)':result==='injury-death'?'(b)(2)(B)':route==='(a)(1)'&&['20.06','20A.03','43.05'].includes(predicate)?'(b)(1)':'(b)';expect(m.gradeSubdivision).toBe(grade);
  const r=rows.find(r=>r.id===m.chargeId)!;expect(r.references[0].subdivision).toBe(route);expect(r.references[1].subdivision).toBe(grade+', (c)');expect(r.references.some(d=>d.section===predicate)).toBe(true);
 }
});
it('keeps knowing use/control distinct from knowing rental with intended prohibited use',()=>{
 for(const r of rows.filter(r=>r.code.endsWith('(1)'))){expect(r.conduct).toContain('Knowingly using, or permitting another to use');expect(r.conduct).toContain('owned by the actor or under the actor’s control');}
 for(const r of rows.filter(r=>r.code.endsWith('(2)'))){expect(r.conduct).toContain('Knowingly renting or leasing');expect(r.conduct).toContain('intending that it be used');expect(r.conduct).toContain('ordinary rental activity alone is insufficient');}
 expect(bySuffix('use-ordinary').conduct).toContain('§20.05, §20A.02, or §43.04');expect(bySuffix('use-continuous-or-compelling').conduct).toContain('not automatically to the rental route');expect(bySuffix('rent-ordinary').penalty).toMatch(/^Third-degree felony/);
 expect(evidence['PE:20.07'].text).toContain('the offense is committed under Subsection (a)(1)');
});
it('preserves direct causation on both result branches and identifies the special five-year minimum',()=>{
 for(const route of ['use','rent'])for(const result of ['sexual-assault','injury-death'])expect(bySuffix(route+'-'+result).conduct).toContain('As a direct result of this offense');
 for(const r of rows){expect(r.penalty).toContain('Section 20.07(b) sets the five-year minimum');expect(r.penalty).toContain('fine ceiling');expect(r.penalty).not.toContain('twenty-five-year');}
 expect(bySuffix('use-ordinary').penalty).toMatch(/^Third-degree felony: five to ten/);expect(bySuffix('use-continuous-or-compelling').penalty).toMatch(/^Second-degree felony: five to twenty/);
});
it('applies shared rules conditionally rather than importing the predicate punishment or registration',()=>{
 for(const r of rows){
  for(const s of ['§12.50(a),(b)(3),(d)','ten-year minimum','not §20.07','property acquired with proceeds','preponderance','party who knew','manifestly designed','for the purpose','half the sentence or thirty years','at least two years','not among article 62.001(5)','not automatically transferred','beyond a reasonable doubt','intentionally selected'])expect(r.penalty).toContain(s);
  for(const key of ['12.42','12.47','12.50','42.014','42A.054','508.145','62.001','59.01'])expect(r.references.some(d=>d.section===key)).toBe(true);
 }
 expect(evidence['PE:12.50'].text).toContain('(3) Section 20.07');expect(evidence['CR:62.001'].text).not.toContain('20.07');
});
it('preserves exact reused acquisition metadata and identifies the seven new source identities',()=>{
 expect(Object.keys(evidence)).toHaveLength(44);expect(comparison).toHaveLength(44);
 expect(comparison.filter(c=>!c.reusedFrom).map(c=>c.key).sort()).toEqual(['OC:455.001','PE:12.47','PE:20.07','PE:20A.03','PE:43.031','PE:43.041','PE:43.251'].sort());
 for(const c of comparison){const d=(evidence as Record<string,any>)[c.key];expect(c.currentTextSha256).toBe(d.textSha256);expect(c.retainedRetrievedAt).toBe(d.retrievedAt);expect(c.currentChapterSha256).toMatch(/^[a-f0-9]{64}$/);if(c.reusedFrom){const retained=JSON.parse(readFileSync('scripts/data-review/output/'+c.reusedFrom,'utf8'));expect(d).toEqual(retained[c.key]);}}
 expect(evidence['PE:20A.02'].text).toContain('Ch. 788');expect(evidence['PE:20A.02'].text).toContain('Ch. 806');
});
it('retains enactment transitions and reuses the official judicial context without reader artifacts',()=>{
 expect(acts.map(a=>a.bill)).toEqual(['HB02613','SB00004','SB00482']);
 for(const act of acts){expect(hash(act.text)).toBe(act.textSha256);for(const s of act.spans){expect(act.text.slice(s.start,s.end)).toBe(s.text);expect(hash(s.text)).toBe(s.sha256);}}
 expect(acts[0].text).toContain('Class A misdemeanor');expect(acts[0].text).toContain('September 1, 2019');expect(acts[1].text).toContain('minimum term of imprisonment of five years');
 for(const index of context){const original=retainedContext.find(c=>c.id===index.id)!;expect(hash(original.text)).toBe(index.textSha256);expect(index.retainedRetrievedAt).toBe(original.retrievedAt);expect(original.text).not.toMatch(/【\d+†|turn\d+(?:search|view)/);}
 const opinion=retainedContext.find(c=>c.id==='annunciation')!;expect(opinion.text).toContain('20.07(a)(1)');expect(opinion.text).toContain('merely providing shelter');
 for(const row of rows){expect(row.conduct).toContain('civil quo warranto');expect(row.conduct).toContain('did not find a criminal violation');expect(row.penalty).toContain('February 6, 2024');expect(row.penalty).toContain('any element');}
});
it('enforces exact saved IDs and public categories, source links and explicit language fallback',()=>{
 for(const row of rows){
  expect(resolveGuidanceCharge({id:row.id,name:row.name,code:row.code,classification:'felony'},'TX')?.id).toBe(row.id);expect(resolveGuidanceCharge({name:row.name,code:row.code,classification:'felony'},'Texas')).toBeUndefined();expect(chargeCategories['Public Order']).toContain(row.id);
  expect(chargeCategories['Sexual Offenses'].includes(row.id)).toBe(row.id.endsWith('-sexual-assault'));expect(chargeCategories['Violent Crimes'].includes(row.id)).toBe(row.id.endsWith('-sexual-assault')||row.id.endsWith('-injury-death'));
  for(const lang of ['en','es','zh']){const explanation=getChargeExplanation(row.name,'TX',lang,row.id)!;expect(explanation).toMatchObject({plainSummary:row.conduct,degreeContext:row.penalty,untranslated:lang!=='en',translationDraft:false});expect(explanation.sources.some(s=>s.url==='https://www.txcourts.gov/media/1460664/240573.pdf')).toBe(true);}
  expect(row.conduct+row.penalty).not.toContain('—');
 }
});
