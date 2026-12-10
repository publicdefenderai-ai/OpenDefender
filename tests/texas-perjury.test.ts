import {expect,it} from 'vitest';
import {createHash} from 'node:crypto';
import {readFileSync} from 'node:fs';
import rows from '../shared/texas-perjury.json';
import evidence from '../scripts/data-review/output/texas-perjury-evidence.json';
import bills from '../scripts/data-review/output/texas-perjury-enactments.json';
import context from '../scripts/data-review/output/texas-perjury-context.json';
import {getChargeById} from '../shared/criminal-charges';
import {getChargeExplanation} from '../shared/charge-explanations';
import {resolveGuidanceCharge} from '../shared/guidance-charge-resolution';
import {buildTexasManifestRecord,buildTexasSourceDatabaseSeed} from '../server/data/texas-source-database-seed';
import {loadTexasAuthorityManifest} from '../server/data/texas-manifest-loader';
import {expandTexasManifest} from '../server/data/texas-manifest-format';
const hash=(s:string)=>createHash('sha256').update(s).digest('hex');
const sources=new Map<string,any>(Object.entries(evidence));
const manifest=loadTexasAuthorityManifest();

it('replays all six choices and rejects every altered, missing or wrong-identity dependency',()=>{
 expect(rows).toHaveLength(6);
 for(const row of rows){
  const docs=row.references.map(ref=>{const d=sources.get(`${ref.code}:${ref.section}`);expect(d).toBeDefined();expect(hash(d.text)).toBe(d.textSha256);expect(hash(JSON.stringify(d.text))).toBe(d.snapshotHash);return{...d,retrievedAt:new Date(d.retrievedAt)};});
  const expected=manifest.catalogRecords.find(r=>r.chargeId===row.id)!;
  const at=new Date(expected.provisions[0].metadata!.manifestImportedAt as string);
  expect(buildTexasManifestRecord(getChargeById(row.id)!,docs,at)).toEqual(expected);
  for(let i=0;i<docs.length;i++)expect(buildTexasManifestRecord(getChargeById(row.id)!,docs.map((d,n)=>n===i?{...d,text:d.text+' altered'}:d),at).provisions).toHaveLength(0);
  expect(buildTexasManifestRecord(getChargeById(row.id)!,docs.slice(1),at).provisions).toHaveLength(0);
  expect(buildTexasManifestRecord(getChargeById(row.id)!,docs.map((d,i)=>i?d:{...d,section:'99.999'}),at).provisions).toHaveLength(0);
 }
});
it('keeps the entire 1183-record base and independent catalog, seed and hold counts',()=>{
 const expanded=expandTexasManifest(JSON.parse(readFileSync('scripts/data-review/output/tx-source-manifest.json','utf8')));
 expect(hash(JSON.stringify(expanded.catalogRecords.slice(0,1183)))).toBe('8f6c24efbc3b405e5aa22300e066922e8ba2424f45de1bf316f658df5db55131');
 expect(expanded.catalogRecords.slice(1183,1189).map(r=>r.chargeId)).toEqual(rows.map(r=>r.id));
 const seed=buildTexasSourceDatabaseSeed(manifest);
 expect(manifest.catalogRecords).toHaveLength(1234);expect(seed.selectableChargeIds).toHaveLength(1144);
 expect(seed.sources).toHaveLength(492);expect(seed.links).toHaveLength(14619);expect(seed.snapshots).toHaveLength(14619);
 expect(manifest.catalogRecords.length-seed.selectableChargeIds.length).toBe(90);
});
it('preserves exact conduct bindings and saved identities, with honest language fallback',()=>{
 expect(rows.map(r=>r.code)).toEqual(['37.02(a)(1)','37.02(a)(1)','37.02(a)(2)','37.03(a)','37.03(a)','37.03(a)']);
 for(const row of rows){
  expect(resolveGuidanceCharge({id:row.id,name:row.name,code:row.code,classification:row.category},'TX')?.id).toBe(row.id);
  expect(resolveGuidanceCharge({name:row.name,code:row.code,classification:row.category},'Texas')).toBeUndefined();
  for(const lang of ['en','es','zh'])expect(getChargeExplanation(row.name,'TX',lang,row.id)).toMatchObject({plainSummary:row.conduct,degreeContext:row.penalty,untranslated:lang!=='en',translationDraft:false});
  expect(row.conduct+row.penalty).not.toContain('—');
 }
 expect(rows[4].references).toContainEqual({code:'PE',section:'37.02',subdivision:'(a)(1)',supportRole:'grading'});
 expect(rows[5].references).toContainEqual({code:'PE',section:'37.02',subdivision:'(a)(2)',supportRole:'grading'});
});
it('distinguishes making a statement from swearing to a prior statement and requires the mental states',()=>{
 for(const row of rows){expect(row.conduct).toContain('intent to deceive');expect(row.conduct).toContain('knowledge of the statement’s meaning');}
 expect(rows[0].conduct).toMatch(/^Making a false statement under oath/);
 expect(rows[1].conduct).toMatch(/^Swearing to the truth of a false statement previously made/);
 for(const row of [rows[0],rows[1],rows[3],rows[4]]){
  expect(row.conduct).toContain('required or authorized by law');expect(row.conduct).toContain('Oath includes affirmation');
  expect(row.conduct).toContain('the signer knew of that recital');expect(row.conduct).toContain('signed jurat');expect(row.conduct).toContain('signature alone is insufficient');
 }
});
it('keeps Chapter 132 form and exclusion limits independent of oath-only procedural rules',()=>{
 for(const row of [rows[2],rows[5]]){
  expect(row.conduct).toContain('actual Chapter 132 declaration');expect(row.conduct).toContain('requires a writing');
  expect(row.conduct).toContain('under penalty of perjury');expect(row.conduct).toContain('county-clerk-filed liens');expect(row.conduct).toContain('government employees');
  expect(row.conduct).toContain('no inconsistent-sworn-statement exception is presumed');
  expect(row.references.some(r=>r.code==='CP'&&r.section==='132.001')).toBe(true);
  expect(row.references.some(r=>r.section==='37.06'||r.section==='37.07')).toBe(false);
 }
});
it('keeps materiality and retraction in the aggravated choices only, including jury determination',()=>{
 for(const row of rows.slice(0,3)){
  expect(row.conduct).toContain('does not require the official-proceeding and materiality');expect(row.conduct).toContain('not this misdemeanor');
  expect(row.penalty).toMatch(/^Class A/);expect(row.penalty).toContain('fine-only alternative');expect(row.penalty).toContain('90 days to one year');expect(row.penalty).toContain('prior Class B misdemeanor alone does not trigger');
 }
 for(const row of rows.slice(3)){
  expect(row.conduct).toContain('actual effect is not required');expect(row.conduct).toContain('jury in a jury trial');expect(row.conduct).toContain('both before completion');expect(row.conduct).toContain('before it became manifest');expect(row.conduct).toContain('reasonable doubt');
  expect(row.penalty).toMatch(/^Third-degree/);expect(row.references.some(r=>r.section==='37.04')).toBe(true);expect(row.references.some(r=>r.section==='2.03')).toBe(true);
 }
});
it('does not turn inconsistent statements into a new offense or a waiver of materiality and mens rea',()=>{
 for(const row of [rows[0],rows[1],rows[3],rows[4]]){
  expect(row.conduct).toContain('two sworn statements that cannot both be true');expect(row.conduct).toContain('article 38.18(b)');expect(row.conduct).toContain('does not dispense with intent to deceive');expect(row.conduct).toContain('not impose a universal requirement for two eyewitnesses');
 }
 for(const row of [rows[3],rows[4]])expect(row.conduct).toContain('not merely one true material statement and a different false immaterial statement');
 expect(rows.some(r=>r.code.startsWith('37.06'))).toBe(false);
});
it('retains official materiality holdings with their harmless-error and federal-case limits',()=>{
 const d=context.find(c=>c.id==='dodson')!;expect(d.sourceUrl).toContain('search.txcourts.gov');expect(d.text).toContain('the charge was erroneous');expect(d.text).toContain('Appellant suffered no harm');
 const g=context.find(c=>c.id==='gaudin')!;expect(g.sourceUrl).toContain('govinfo.gov');expect(g.text).toContain('materiality');expect(g.scope).toContain('federal §1001');
 expect(context.find(c=>c.id==='dodson-docket')!.text).toContain('03/11/2009 Mandate issued');
});
it('binds chronology to exact Acts and official history instead of refreshing receipt dates',()=>{
 for(const row of rows)expect(row.penalty).toContain('only when no element occurred earlier');
 for(const row of [rows[2],rows[5]]){expect(row.penalty).toContain('executed on or after');expect(row.penalty).toContain('June 14, 2013');expect(row.penalty).toContain('September 1, 2013');}
 expect(bills.map(b=>b.bill)).toEqual(['SB01067','HB03674','SB00251','HB01728']);
 for(const b of bills){expect(hash(b.text)).toBe(b.textSha256);for(const s of b.spans){expect(b.text.slice(s.start,s.end)).toBe(s.text);expect(hash(s.text)).toBe(s.sha256);}}
 for(const c of context){expect(hash(c.text)).toBe(c.textSha256);for(const s of c.spans){expect(c.text.slice(s.start,s.end)).toBe(s.text);expect(hash(s.text)).toBe(s.sha256);}}
 expect(context.find(c=>c.id==='HB01728-history')!.text).toContain('Effective immediately 06/14/2013');
 expect(context.find(c=>c.id==='SB00532-history')!.text).toContain('Effective on 9/1/93');
});
