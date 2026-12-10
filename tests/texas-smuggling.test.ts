import {expect,it} from 'vitest';
import {createHash} from 'node:crypto';
import {readFileSync} from 'node:fs';
import rows from '../shared/texas-smuggling.json';
import evidence from '../scripts/data-review/output/texas-smuggling-evidence.json';
import bills from '../scripts/data-review/output/texas-smuggling-enactments.json';
import context from '../scripts/data-review/output/texas-smuggling-context.json';
import comparison from '../scripts/data-review/output/texas-smuggling-comparison.json';
import {getChargeById} from '../shared/criminal-charges';
import {getChargeExplanation} from '../shared/charge-explanations';
import {resolveGuidanceCharge} from '../shared/guidance-charge-resolution';
import {buildTexasManifestRecord,buildTexasSourceDatabaseSeed} from '../server/data/texas-source-database-seed';
import {loadTexasAuthorityManifest} from '../server/data/texas-manifest-loader';
import {expandTexasManifest} from '../server/data/texas-manifest-format';
const primarySourceUrl=/^https:\/\/(?:(?:www\.|search\.)?txcourts\.gov|capitol\.texas\.gov)\//;
const hash=(s:string)=>createHash('sha256').update(s).digest('hex');
const sources=new Map<string,any>(Object.entries(evidence));
const manifest=loadTexasAuthorityManifest();
const ordinary=rows.filter(r=>r.code.startsWith('20.05')),continuous=rows.filter(r=>r.code.startsWith('20.06'));
const row=(suffix:string)=>rows.find(r=>r.id===suffix)!;
it('replays all 395 unique physical bindings and fails closed on altered, missing or substituted evidence',()=>{
 expect(rows).toHaveLength(29);expect(rows.reduce((n,r)=>n+r.references.length,0)).toBe(395);
 for(const r of rows){
  expect(new Set(r.references.map(d=>`${d.code}:${d.section}:${d.supportRole}`)).size).toBe(r.references.length);
  const docs=r.references.map(ref=>{const d=sources.get(`${ref.code}:${ref.section}`);expect(d).toBeDefined();expect(hash(d.text)).toBe(d.textSha256);expect(hash(JSON.stringify(d.text))).toBe(d.snapshotHash);return{...d,retrievedAt:new Date(d.retrievedAt)};});
  const expected=manifest.catalogRecords.find(d=>d.chargeId===r.id)!;const at=new Date(expected.provisions[0].metadata!.manifestImportedAt as string);
  expect(buildTexasManifestRecord(getChargeById(r.id)!,docs,at)).toEqual(expected);
  for(let i=0;i<docs.length;i++)expect(buildTexasManifestRecord(getChargeById(r.id)!,docs.map((d,n)=>n===i?{...d,text:d.text+' changed'}:d),at).provisions).toHaveLength(0);
  expect(buildTexasManifestRecord(getChargeById(r.id)!,docs.slice(1),at).provisions).toHaveLength(0);
  expect(buildTexasManifestRecord(getChargeById(r.id)!,docs.map((d,i)=>i?d:{...d,section:'99.999'}),at).provisions).toHaveLength(0);
 }
});
it('preserves all 1198 historical records and independently counts the new catalog and seed',()=>{
 const expanded=expandTexasManifest(JSON.parse(readFileSync('scripts/data-review/output/tx-source-manifest.json','utf8')));
 expect(hash(JSON.stringify(expanded.catalogRecords.slice(0,1198)))).toBe('8c24dce462b99013a7f683f26e5231462e07b3b55b0e9f5c328452fedceba682');
 expect(expanded.catalogRecords.slice(1198,1227).map(r=>r.chargeId)).toEqual(rows.map(r=>r.id));
 const seed=buildTexasSourceDatabaseSeed(manifest);
 expect(manifest.catalogRecords).toHaveLength(1234);expect(seed.selectableChargeIds).toHaveLength(1144);
 expect(seed.sources).toHaveLength(492);expect(seed.links).toHaveLength(14619);expect(seed.snapshots).toHaveLength(14619);
 expect(manifest.catalogRecords.length-seed.selectableChargeIds.length).toBe(90);
});
it('covers all four conduct routes without giving lawful-flight conduct an ordinary F3 alternative',()=>{
 expect(ordinary).toHaveLength(24);expect(continuous).toHaveLength(5);
 for(const sub of ['(a)(1)(A)','(a)(2)','(a)(3)'])expect(ordinary.filter(r=>r.code==='20.05'+sub)).toHaveLength(7);
 expect(ordinary.filter(r=>r.code==='20.05(a)(1)(B)')).toHaveLength(3);
 for(const r of ordinary)expect(r.references.find(d=>d.supportRole==='offense')?.subdivision).toBe(r.code.replace('20.05',''));
 const flee=row('tx-pc-20-05-flight-flight');expect(flee.conduct).toContain('lawfully arrest or detain the actor');expect(flee.penalty).toMatch(/^Second-degree felony: ten to twenty/);
 const land=row('tx-pc-20-05-land-ordinary');expect(land.conduct).toContain('two or more');expect(land.conduct).toContain('suitable for');expect(land.references).toContainEqual({code:'CP',section:'75.001',subdivision:'(1)',supportRole:'grading'});
 expect(row('tx-pc-20-05-conceal-ordinary').conduct).toContain('border crossing is not an element');
});
it('keeps ordinary, conditional reductions, firearm knowledge and first-degree results distinct',()=>{
 for(const p of ['conceal','harbor','land']){
  expect(row(`tx-pc-20-05-${p}-ordinary`).penalty).toMatch(/^Third-degree felony: a ten-year prison term/);
  for(const kind of ['danger','child','benefit','firearm'])expect(row(`tx-pc-20-05-${p}-${kind}`).penalty).toMatch(/^Second-degree felony: ten to twenty/);
  for(const kind of ['sexual','injury-death'])expect(row(`tx-pc-20-05-${p}-${kind}`).penalty).toMatch(/^First-degree felony: ten to ninety-nine years or life/);
  expect(row(`tx-pc-20-05-${p}-danger`).conduct).toContain('actual injury is not required');
  expect(row(`tx-pc-20-05-${p}-benefit`).conduct).toContain('actual receipt is not required');
  expect(row(`tx-pc-20-05-${p}-firearm`).conduct).toContain('knowingly possesses');
  expect(row(`tx-pc-20-05-${p}-sexual`).conduct).toContain('as a direct result');
  expect(row(`tx-pc-20-05-${p}-injury-death`).conduct).not.toContain('as a direct result');
 }
 for(const r of ordinary){expect(r.penalty).toContain('within the second degree');expect(r.penalty).toContain('in the third degree');expect(r.penalty).not.toContain('within the third degree');expect(r.penalty).toContain('different conditions');expect(r.penalty).toContain('child-only second-degree branch is not excluded');expect(r.penalty).toContain('danger, benefit, firearm or flight branches');expect(r.penalty).toContain('by a preponderance');}
 expect(evidence['PE:20.05'].text).toContain('other than an offense punishable under Subsection (b)(1)(A) or (b)(2)');
 expect(evidence['PE:20.05'].text).toContain('other than an offense punishable under Subsection (b)(1)(A), (C), (D), or (E) or (b)(2)');
 for(const r of ordinary.filter(r=>r.id.endsWith('-ordinary'))){expect(r.penalty).toContain('prosecutor certifies');expect(r.penalty).toContain('in writing');expect(r.penalty).toContain('sealed and confidential');expect(r.penalty).toContain('not a guaranteed reduction');}
 expect(Object.keys(evidence).some(k=>k.startsWith('GV:573.'))).toBe(false);
});
it('retains continuous-course unanimity, same-victim restrictions and separate 25-year punishment',()=>{
 for(const r of continuous){expect(r.conduct).toContain('ten or more days');expect(r.conduct).toContain('two or more times');expect(r.conduct).toContain('must unanimously find');expect(r.conduct).toContain('need not agree on the particular acts or exact dates');expect(r.conduct).toContain('alternative-charge, outside-period and lesser-included');expect(r.conduct).toContain('no more than one');expect(r.penalty).toContain('§20.06 does not provide those reductions');expect(r.penalty).toContain('underlying acts and any applicable defenses');}
 expect(continuous.map(r=>r.references[1].subdivision)).toEqual(['(b)-(d), (e)-(g)','(b)-(d), (f)(1)','(b)-(d), (f)(2)','(b)-(d), (g)(1)','(b)-(d), (g)(2)']);
 expect(continuous[0].penalty).toMatch(/^Second-degree felony: ten to twenty/);
 expect(continuous[0].penalty).toContain('Under subsection (f), the offense instead becomes a first-degree felony with a ten-year minimum');
 expect(continuous[0].penalty).toContain('substantial likelihood that the smuggled individual will suffer serious bodily injury or death');
 expect(continuous[0].penalty).toContain('younger than 18 at the time of the offense');
 expect(continuous[0].penalty).toContain('Actual injury is not required');
 expect(continuous[0].penalty).toContain('subsection (g) condition');
 const f=evidence['PE:20.06'].text.split('(f) An offense under this section')[1].split('(g) An offense under this section')[0];
 expect(f).toContain('felony of the first degree with a minimum term of imprisonment of 10 years');
 expect(f).toContain('substantial likelihood');expect(f).toContain('younger than 18 years of age at the time of the offense');
 for(const r of continuous.slice(1,3))expect(r.penalty).toMatch(/^First-degree felony: ten to ninety-nine/);
 for(const r of continuous.slice(3))expect(r.penalty).toMatch(/^First-degree felony: twenty-five to ninety-nine/);
});
it('independently binds disaster-area increases, limited consecutive sentences and civil forfeiture',()=>{
 for(const r of rows){expect(r.references.some(d=>d.section==='12.50')).toBe(true);expect(r.penalty).toContain('then covered');expect(r.penalty).toContain('first-degree punishment has a fifteen-year minimum unless');expect(r.penalty).toContain('property acquired with those proceeds');expect(r.penalty).toContain('property used or intended to facilitate');expect(r.references).toContainEqual({code:'CR',section:'59.01',subdivision:'(2)(B)(xii),(C),(D),(F)',supportRole:'penalty'});expect(r.penalty).toContain('not an automatic part of this sentence');expect(r.penalty).toContain('state must prove forfeiture by a preponderance');}
 const stacking=rows.filter(r=>r.references.some(d=>d.section==='3.03'));
 expect(stacking).toHaveLength(12);
 for(const r of stacking){expect(r.penalty).toContain('permits consecutive');expect(r.penalty).toContain('must run concurrently with each other');expect(r.penalty).toContain('plea-agreement');}
 expect(evidence['PE:12.50'].text).toContain('minimum term of imprisonment is increased to 15 years unless');
 expect(evidence['PE:3.03'].text).toContain('sentences for those offenses must run concurrently with each other');
});
it('keeps harboring limits and the replacement judicial chronology explicit',()=>{
 for(const r of ordinary.filter(r=>r.code==='20.05(a)(2)')){expect(r.conduct).toContain('in violation of federal law');expect(r.conduct).toContain('mere provision of food or shelter alone');expect(r.conduct).toContain('without deciding whether the allegations were true');}
 const ann=context.find(c=>c.id==='annunciation')!;expect(ann.text).toContain('did not purport to');expect(ann.text).toContain('criminalize the mere provision of food, shelter');
 expect(context.find(c=>c.id==='annunciation-docket')!.text).toContain('vacates the injunction');
 expect(context.find(c=>c.id==='gutierrez')!.text).toContain('withdrew the December 16');expect(context.find(c=>c.id==='gutierrez-docket')!.text).toContain('04/14/2026 Mandate issued');
 expect(context.find(c=>c.id==='sandoval-docket')!.text).toContain('01/27/2027 Status Mandate to Issue');expect(context.find(c=>c.id==='sandoval')!.scope).toContain('no completed mandate is claimed');expect(context.find(c=>c.id==='sandoval')!.scope).toContain('Independent docket status for Nos. 04-25-00205-CR and 04-25-00208-CR is not established');expect(context.find(c=>c.id==='sandoval-docket')!.sourceUrl).toContain('cn=04-25-00206-CR');
});
it('requires exact saved identities and marks untranslated fallback honestly',()=>{
 for(const r of rows){expect(resolveGuidanceCharge({id:r.id,name:r.name,code:r.code,classification:r.category},'TX')?.id).toBe(r.id);expect(resolveGuidanceCharge({name:r.name,code:r.code,classification:r.category},'Texas')).toBeUndefined();for(const lang of ['en','es','zh'])expect(getChargeExplanation(r.name,'TX',lang,r.id)).toMatchObject({plainSummary:r.conduct,degreeContext:r.penalty,untranslated:lang!=='en',translationDraft:false});expect(r.conduct+r.penalty).not.toContain('—');}
});
it('retains original acquisitions, hashed primary texts and the actual February 2024 transition',()=>{
 expect(Object.keys(evidence)).toHaveLength(19);expect(comparison.reused).toBe(17);expect(comparison.new).toBe(2);
 expect(bills.map(b=>[b.bill,b.session])).toEqual([['HB00011','84R'],['SB00576','87R'],['SB00004','883'],['SB00482','89R']]);
 for(const b of bills){expect(hash(b.text)).toBe(b.textSha256);for(const s of b.spans){expect(b.text.slice(s.start,s.end)).toBe(s.text);expect(hash(s.text)).toBe(s.sha256);}}
 for(const url of ['https://txcourtsxgov/opinion','https://capitolxtexasxgov/bill'])expect(url).not.toMatch(primarySourceUrl);
 for(const c of context){expect(c.sourceUrl).toMatch(primarySourceUrl);expect(hash(c.text)).toBe(c.textSha256);for(const s of c.spans){expect(c.text.slice(s.start,s.end)).toBe(s.text);expect(hash(s.text)).toBe(s.sha256);}}
 expect(context.find(c=>c.id==='sb4-history')!.text).toContain('February 6, 2024');
 for(const r of rows){expect(r.penalty).toContain('third called session');expect(r.penalty).toContain('February 6, 2024 only if no element occurred earlier');expect(r.penalty).toContain('different Act from the fourth-called-session');}
});
