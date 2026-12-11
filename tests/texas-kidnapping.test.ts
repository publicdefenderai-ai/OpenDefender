import {expect,it} from 'vitest';
import {createHash} from 'node:crypto';
import {readFileSync} from 'node:fs';
import rows from '../shared/texas-kidnapping.json';
import evidence from '../scripts/data-review/output/texas-kidnapping-evidence.json';
import bills from '../scripts/data-review/output/texas-kidnapping-enactments.json';
import context from '../scripts/data-review/output/texas-kidnapping-context.json';
import {getChargeById,chargeCategories} from '../shared/criminal-charges';
import {getChargeExplanation} from '../shared/charge-explanations';
import {resolveGuidanceCharge} from '../shared/guidance-charge-resolution';
import {buildTexasManifestRecord,buildTexasSourceDatabaseSeed} from '../server/data/texas-source-database-seed';
import {loadTexasAuthorityManifest} from '../server/data/texas-manifest-loader';
import {expandTexasManifest} from '../server/data/texas-manifest-format';
const primarySourceUrl=/^https:\/\/(?:(?:www\.|search\.)?txcourts\.gov|capitol\.texas\.gov)\//;
const hash=(s:string)=>createHash('sha256').update(s).digest('hex');
const sources=new Map<string,any>(Object.entries(evidence));
const manifest=loadTexasAuthorityManifest();
const ordinary=rows[0], aggravated=rows.slice(1), sexual=rows.find(r=>r.id==='tx-pc-20-04-sexual-abuse')!;
it('replays every kidnapping dependency and fails closed on tamper, omission or wrong identity',()=>{
 expect(rows).toHaveLength(9);
 for(const row of rows){
  expect(new Set(row.references.map(r=>`${r.code}:${r.section}:${r.supportRole}`)).size).toBe(row.references.length);
  const docs=row.references.map(ref=>{const d=sources.get(`${ref.code}:${ref.section}`);expect(d).toBeDefined();expect(hash(d.text)).toBe(d.textSha256);expect(hash(JSON.stringify(d.text))).toBe(d.snapshotHash);return{...d,retrievedAt:new Date(d.retrievedAt)};});
  const expected=manifest.catalogRecords.find(r=>r.chargeId===row.id)!;
  const at=new Date(expected.provisions[0].metadata!.manifestImportedAt as string);
  expect(buildTexasManifestRecord(getChargeById(row.id)!,docs,at)).toEqual(expected);
  for(let i=0;i<docs.length;i++)expect(buildTexasManifestRecord(getChargeById(row.id)!,docs.map((d,n)=>n===i?{...d,text:d.text+' altered'}:d),at).provisions).toHaveLength(0);
  expect(buildTexasManifestRecord(getChargeById(row.id)!,docs.slice(1),at).provisions).toHaveLength(0);
  expect(buildTexasManifestRecord(getChargeById(row.id)!,docs.map((d,i)=>i?d:{...d,section:'99.999'}),at).provisions).toHaveLength(0);
 }
});
it('preserves all 1189 base records and independently checks catalog, source, binding and hold totals',()=>{
 const expanded=expandTexasManifest(JSON.parse(readFileSync('scripts/data-review/output/tx-source-manifest.json','utf8')));
 expect(hash(JSON.stringify(expanded.catalogRecords.slice(0,1189)))).toBe('762ce08c84921e71dc3e251c95f0b51c70f85adfef7da1a72c53105901ac2a4a');
 expect(expanded.catalogRecords.slice(1189,1198).map(r=>r.chargeId)).toEqual(rows.map(r=>r.id));
 const seed=buildTexasSourceDatabaseSeed(manifest);
 expect(manifest.catalogRecords).toHaveLength(1234);expect(seed.selectableChargeIds).toHaveLength(1144);
 expect(seed.sources).toHaveLength(492);expect(seed.links).toHaveLength(14619);expect(seed.snapshots).toHaveLength(14619);
 expect(manifest.catalogRecords.length-seed.selectableChargeIds.length).toBe(90);
});
it('covers all six aggravated purposes plus weapon use and separates injury from sexual intent',()=>{
 expect(rows.map(r=>r.code)).toEqual(['20.03(a)','20.04(a)(1)','20.04(a)(2)','20.04(a)(3)','20.04(a)(4)','20.04(a)(4)','20.04(a)(5)','20.04(a)(6)','20.04(b)']);
 expect(rows.map(r=>r.references.find(d=>d.supportRole==='offense')!.subdivision)).toEqual(['(a)','(a)(1)','(a)(2)','(a)(3)','(a)(4)','(a)(4)','(a)(5)','(a)(6)','(b)']);
 expect(rows[3].conduct).toContain('flight after the attempt or commission');expect(rows[3].conduct).toContain('completed felony is not required');
 expect(rows[4].conduct).toContain('physical pain');expect(sexual.conduct).toContain('intent to violate or abuse');
 expect(rows[6].conduct).toContain('or a third person');expect(rows[7].conduct).toContain('governmental or political function');
 expect(rows[8].conduct).toContain('using or exhibiting');
});
it('requires exact saved identities and labels untranslated fallback honestly',()=>{
 for(const row of rows){
  expect(resolveGuidanceCharge({id:row.id,name:row.name,code:row.code,classification:row.category},'TX')?.id).toBe(row.id);
  expect(resolveGuidanceCharge({name:row.name,code:row.code,classification:row.category},'Texas')).toBeUndefined();
  for(const lang of ['en','es','zh'])expect(getChargeExplanation(row.name,'TX',lang,row.id)).toMatchObject({plainSummary:row.conduct,degreeContext:row.penalty,untranslated:lang!=='en',translationDraft:false});
  expect(row.conduct+row.penalty).not.toContain('—');
 }
});
it('does not confuse restraint with completed concealment or invent an incidental-restraint exemption',()=>{
 for(const row of rows){
  expect(row.conduct).toContain('restraint plus intent to prevent liberation');expect(row.conduct).toContain('substantially interferes');
  expect(row.conduct).toContain('both outside Texas and outside a 120-mile radius');expect(row.conduct).toContain('actual completed concealment is not required');
  expect(row.conduct).toContain('no automatic exemption');
 }
 expect(rows[8].conduct).toContain('using or exhibiting a deadly weapon during the offense');
 expect(rows[8].conduct).toContain('does not require one of subsection (a)’s six');
 expect(rows[8].references).toContainEqual({code:'PE',section:'1.07',subdivision:'(a)(17)',supportRole:'grading'});
});
it('keeps the three-part affirmative defense and its burden confined to ordinary kidnapping',()=>{
 expect(ordinary.conduct).toContain('all three conditions');expect(ordinary.conduct).toContain('not coupled with intent to use or threaten deadly force');
 expect(ordinary.conduct).toContain('sole intent was to assume lawful control');expect(ordinary.conduct).toContain('Being a relative alone is insufficient');
 expect(ordinary.conduct).toContain('prove the affirmative defense by a preponderance');
 expect(ordinary.references.some(r=>r.section==='2.04')).toBe(true);
 for(const row of aggravated){expect(row.conduct).toContain('not an aggravated-kidnapping defense');expect(row.references.some(r=>r.section==='2.04')).toBe(false);}
 expect(context.find(c=>c.id==='rue')!.text.replace(/\s+/g,' ')).toContain('this affirmative defense is not permitted for aggravated kidnapping');
});
it('treats safe release as conditional punishment mitigation with its statutory burden and timing',()=>{
 expect(ordinary.penalty).toMatch(/^Third-degree felony/);expect(ordinary.penalty).not.toContain('safe place');
 expect(evidence['PE:20.03'].text).toContain('(c) An offense under this section is a felony of the third degree.');
 expect(evidence['PE:20.04'].text).toContain('(c) Except as provided by Subsection (d), an offense under this section is a felony of the first degree.');
 for(const row of aggravated){
  expect(row.penalty).toMatch(/^First-degree felony/);expect(row.penalty).toContain('five to ninety-nine years or life');
  expect(row.penalty).toContain('at the punishment stage');expect(row.penalty).toContain('defendant must prove');expect(row.penalty).toContain('by a preponderance');
  expect(row.penalty).toContain('second-degree felony for punishment');expect(row.penalty).toContain('two to twenty years');expect(row.penalty).toContain('not a separate conduct choice');
  expect(row.penalty).toContain('victim’s persuasion does not itself defeat');expect(row.penalty).toContain('rescue by others or escape is different');expect(row.penalty).toContain('not merely because the release location');
 }
 expect(context.find(c=>c.id==='brown')!.text).toContain('rescue by the police [or others] or escape');
 expect(context.find(c=>c.id==='butcher')!.text).toContain('nonexclusive');
});
it('applies age-based registration to every branch and sexual-specific consequences only to that branch',()=>{
 for(const row of rows){expect(row.conduct).toContain('victim or intended victim under 17');expect(row.conduct).toContain('required affirmative finding');expect(row.conduct).toContain('sexual motive is not required');expect(row.references).toContainEqual({code:'CR',section:'62.001',subdivision:row.id===sexual.id?'(5)(C),(E),(6)':'(5)(E)',supportRole:'grading'});}
 expect(sexual.conduct).toContain('without an under-17 victim condition');expect(sexual.penalty).toContain('mandates life imprisonment');expect(sexual.penalty).toContain('thirty-five actual years');
 expect(sexual.penalty).toContain('age 18 or older');expect(sexual.penalty).toContain('qualifying under-14 victim finding');expect(sexual.penalty).toContain('not interchangeable');
 for(const row of rows.filter(r=>r.id!==sexual.id)){expect(row.references.some(r=>r.code==='CR'&&r.section==='62.001'&&r.subdivision?.includes('(5)(C)'))).toBe(false);expect(row.penalty).not.toContain('mandates life imprisonment');}
});
it('bounds supervision and parole rather than promising probation or release',()=>{
 for(const row of aggravated){expect(row.penalty).toContain('ordinary judge-ordered community supervision');expect(row.penalty).toContain('not a blanket statement');expect(row.penalty).toContain('half the sentence or thirty years');expect(row.penalty).toContain('at least two years');expect(row.penalty).toContain('Eligibility does not guarantee release');}
 expect(ordinary.references).toContainEqual({code:'CR',section:'42A.054',subdivision:'(b)-(d)',supportRole:'grading'});
 expect(ordinary.references).toContainEqual({code:'GV',section:'508.145',subdivision:'(d)(1)(B),(2)',supportRole:'grading'});
 for(const phrase of ['not assumed from this charge','party who knew','immediate flight','without good-conduct credit','half the sentence or thirty years','at least two years','Eligibility does not guarantee release'])expect(ordinary.penalty).toContain(phrase);
});
it('retains independently hashed primary texts, bounded case passages and applicable Act transitions',()=>{
 expect(bills.map(b=>b.bill)).toEqual(['SB01067','SB00015']);
 for(const b of bills){expect(hash(b.text)).toBe(b.textSha256);for(const s of b.spans){expect(b.text.slice(s.start,s.end)).toBe(s.text);expect(hash(s.text)).toBe(s.sha256);}}
 for(const c of context){expect(c.sourceUrl).toMatch(primarySourceUrl);expect(hash(c.text)).toBe(c.textSha256);for(const s of c.spans){expect(c.text.slice(s.start,s.end)).toBe(s.text);expect(hash(s.text)).toBe(s.sha256);}}
 expect(context.slice(0,6).every(c=>c.spans.length>0)).toBe(true);
 expect(context.find(c=>c.id==='butcher-docket')!.text).toContain('03/18/2015 MANDATE ISSD');
 expect(context.find(c=>c.id==='laster')!.scope).toContain('attempted aggravated kidnapping');
 expect(ordinary.penalty).toContain('September 1, 1994 only if no element occurred earlier');
 for(const row of aggravated)expect(row.penalty).toContain('September 1, 1995 only if no element occurred earlier');
});

it('classifies all kidnapping choices as violent and only the sexual-intent choice as sexual',()=>{
 for(const row of rows){expect(chargeCategories['Violent Crimes']).toContain(row.id);expect(chargeCategories['Sexual Offenses'].includes(row.id)).toBe(row.id==='tx-pc-20-04-sexual-abuse');}
});
it('preserves both statutory deadly-weapon alternatives and binds their retained source',()=>{
 const weapon=rows.find(row=>row.id==='tx-pc-20-04-deadly-weapon')!;
 for(const phrase of ['a firearm or anything manifestly designed, made, or adapted for the purpose of inflicting death or serious bodily injury','anything that in the manner of its use or intended use is capable of causing death or serious bodily injury']){
  expect(weapon.conduct).toContain(phrase);expect(evidence['PE:1.07'].text).toContain(phrase);
 }
 expect(weapon.references).toContainEqual({code:'PE',section:'1.07',subdivision:'(a)(17)',supportRole:'grading'});
 for(const row of rows){expect(row.penalty).toBe(row.penalty.trim());expect(row.conduct).toBe(row.conduct.trim());}
});
it('links each named case to its retained official opinion in all explanation languages',()=>{
 const names={hines:'Hines v. State, 75 S.W.3d 444',laster:'Laster v. State, 275 S.W.3d 512',brown:'Brown v. State, 98 S.W.3d 180',butcher:'Butcher v. State, 454 S.W.3d 13'};
 for(const row of rows)for(const lang of ['en','es','zh']){
  const explanation=getChargeExplanation(row.name,'TX',lang,row.id)!;
  const cases=explanation.sources.filter(source=>source.url?.includes('txcourts.gov'));
  const expected=row.id==='tx-pc-20-03-kidnapping'?['hines','laster']:['hines','laster','brown','butcher'];
  expect(cases).toHaveLength(expected.length);
  for(const id of expected){const retained=context.find(c=>c.id===id)!;expect(cases).toContainEqual(expect.objectContaining({citation:expect.stringContaining(names[id as keyof typeof names]),url:retained.sourceUrl,jurisdiction:'TX'}));}
 }
 for(const url of ['https://txcourtsxgov/opinion','https://capitolxtexasxgov/bill'])expect(url).not.toMatch(primarySourceUrl);
});
