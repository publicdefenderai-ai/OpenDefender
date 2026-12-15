import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { expect, it } from 'vitest';
import rows from '../shared/texas-public-danger.json';
import evidence from '../scripts/data-review/output/texas-public-danger-evidence.json';
import comparison from '../scripts/data-review/output/texas-public-danger-comparison.json';
import {getChargeById,chargeCategories} from '../shared/criminal-charges';
import {getChargeExplanation} from '../shared/charge-explanations';
import {resolveGuidanceCharge} from '../shared/guidance-charge-resolution';
import {buildTexasManifestRecord,buildTexasSourceDatabaseSeed} from '../server/data/texas-source-database-seed';
import {loadTexasAuthorityManifest} from '../server/data/texas-manifest-loader';
import {expandTexasManifest} from '../server/data/texas-manifest-format';

const sha=(s:string)=>createHash('sha256').update(s).digest('hex');
const read=(name:string)=>JSON.parse(readFileSync('scripts/data-review/output/'+name,'utf8'));
const manifest=loadTexasAuthorityManifest();
const bySuffix=(suffix:string)=>rows.find(r=>r.id==='tx-pc-'+suffix)!;
const docs=evidence as Record<string,(typeof evidence)['PE:22.08']>;

it('replays all 119 bindings and refuses changed, omitted, reordered or substituted provisions',()=>{
  expect(rows.reduce((n,r)=>n+r.references.length,0)).toBe(119);
  const bound=new Set<string>();
  for(const row of rows){
    const charge=getChargeById(row.id)!;
    const record=manifest.catalogRecords.find(r=>r.chargeId===row.id)!;
    const when=new Date(record.provisions[0].metadata!.manifestImportedAt as string);
    const sources=row.references.map(ref=>{
      const id=ref.code+':'+ref.section;
      bound.add(id);
      return {...docs[id],retrievedAt:new Date(docs[id].retrievedAt)};
    });
    const replay=(input:typeof sources)=>buildTexasManifestRecord(charge,input,when);
    expect(replay(sources)).toEqual(record);
    expect(new Set(row.references.map(r=>[r.code,r.section,r.supportRole].join(':'))).size).toBe(row.references.length);
    for(const i of sources.keys()){
      expect(replay(sources.filter((_,j)=>i!==j)).provisions).toHaveLength(0);
      expect(replay(sources.map((s,j)=>j===i?{...s,text:s.text+' drift'}:s)).provisions).toHaveLength(0);
    }
    expect(replay([...sources].reverse()).provisions).toHaveLength(0);
    expect(replay(sources.map((s,i)=>i?s:{...s,section:'22.11'})).provisions).toHaveLength(0);
  }
  expect([...bound].sort()).toEqual(Object.keys(docs).sort());
});

it('preserves all 1234 prior manifest records, ninety holds and exact seed totals',()=>{
  const m=expandTexasManifest(read('tx-source-manifest.json'));
  expect(sha(JSON.stringify(m.catalogRecords.slice(0,1234)))).toBe('b31d0d8e599b97ac3b8393be43c51f8321ec415421ea7710110a6d1239b2fba4');
  expect(m.catalogRecords.slice(1234,1240).map(r=>r.chargeId)).toEqual(rows.map(r=>r.id));
  const seed=buildTexasSourceDatabaseSeed(manifest);
  expect(manifest.catalogRecords).toHaveLength(1456);
  expect(seed.selectableChargeIds).toHaveLength(1366);
  expect(seed.sources).toHaveLength(558);
  expect(seed.snapshots).toHaveLength(18579);
  expect(seed.links).toHaveLength(18579);
  for(const row of rows)expect(seed.selectableChargeIds).toContain(row.id);
});

it('checks official comparison hashes, timestamps, source identity and retained objects',()=>{
  expect(comparison.map(c=>c.key).sort()).toEqual(Object.keys(docs).sort());
  expect(comparison).toHaveLength(34);
  expect(comparison.filter(c=>!c.reusedFrom).map(c=>c.key)).toEqual([
    'PE:22.08','PE:22.09','PE:22.10','PE:22.12','HS:431.002','HS:166.002','HS:166.031','HS:166.047','HS:166.081','HS:166.096'
  ]);
  for(const c of comparison){
    const d=docs[c.key];
    expect(sha(d.text)).toBe(d.textSha256);
    expect(sha(JSON.stringify(d.text))).toBe(d.snapshotHash);
    expect(c.currentTextSha256).toBe(d.textSha256);
    expect(c.retainedRetrievedAt).toBe(d.retrievedAt);
    expect(c.currentChapterSha256).toMatch(/^[a-f0-9]{64}$/);
    expect(c.url).toBe(d.sourceUrl);
    if(c.reusedFrom)expect(read(c.reusedFrom)[c.key]).toEqual(d);
    else expect(c.currentChapterSha256).toBe(d.chapterSha256);
  }
});

it('requires the specific purpose even for an attempt to aid and preserves both medical exclusions',()=>{
  const ordinary=bySuffix('22-08-ordinary'),higher=bySuffix('22-08-qualifying-result');
  for(const r of [ordinary,higher]){
    expect(r.code).toBe('22.08(a)');
    for(const s of ['helped or tried to help','specific intent','clearly sufficient','clearly insufficient','qualified patient','166.047','166.096','out-of-hospital DNR'])expect(r.conduct).toContain(s);
    for(const s of ['166.047','166.096'])expect(docs['HS:'+s].text).toContain('does not commit an offense under Section 22.08');
  }
  expect(ordinary.penalty).toContain('Class C misdemeanor');
  expect(higher.conduct).toContain('either suicide or an attempted suicide resulting in serious bodily injury');
  expect(higher.penalty).toContain('180 days to two years');
  for(const s of ['12.35(c)','12.425','12.44(a)','prosecutor’s request'])expect(higher.penalty).toContain(s);
});

it('distinguishes the probability element, injury result and three alternative threat purposes',()=>{
  const base=bySuffix('22-09-ordinary'),higher=bySuffix('22-09-serious-injury'),threat=bySuffix('22-09-threat');
  for(const row of [base,higher,threat]){
    expect(row.conduct).toContain('to make it probable that the consumer product will cause serious bodily injury');
    expect(row.penalty).toContain('A §22.09 conviction alone does not trigger the half-time parole rule.');
    expect(row.penalty).toContain('If the judgment contains that deadly-weapon finding, Government Code §508.145(d)');
    expect(row.penalty).toContain('without good conduct credit');
    expect(row.penalty).toContain('half the sentence or 30 years, whichever is less, and never less than two years');
    expect(row.conduct).toContain('§431.002(14) and (16)');
    expect(row.penalty).toContain('Section 76.02 is a separate offense');
    expect(row.references[1].subdivision).toContain('(d)');
  }
  for(const row of [base,higher]){
    expect(row.code).toBe('22.09(b)');
    expect(row.conduct).toContain('knowing that the product would be offered for sale to the public or as a gift');
  }
  expect(base.penalty).toMatch(/^Second-degree felony: two to twenty/);
  expect(higher.penalty).toMatch(/^First-degree felony: life or five to 99/);
  expect(higher.penalty).toContain('excludes first-degree');
  expect(threat.code).toBe('22.09(c)');
  expect(threat.conduct).toContain('cause fear, affect the sale of the product, or cause bodily injury to any person');
  expect(threat.conduct).toContain('does not require completed tampering or actual injury');
  expect(threat.penalty).toMatch(/^Third-degree felony: two to ten/);
});

it('grounds conditional parole language in both published versions of the finding requirement',()=>{
  const parole=docs['GV:508.145'].text;
  const supervision=docs['CR:42A.054'].text;
  expect(supervision.split(' (b) Article 42A.053')[0]).not.toContain('22.09');
  expect(supervision).toContain('the trial court shall enter the finding in the judgment');
  expect(parole.match(/\(B\) an offense for which the judgment contains an affirmative finding under Article 42A\.054\(c\) or \(d\)/g)).toHaveLength(2);
  expect(parole).toContain('without consideration of good conduct time');
  expect(parole).toContain('one-half of the sentence or 30 calendar years, whichever is less');
  expect(parole).toContain('less than two calendar years');
  for(const row of rows.filter(r=>r.code.startsWith('22.09'))){
    expect(row.references).toContainEqual({code:'GV',section:'508.145',subdivision:'(d)(1)(B),(2)',supportRole:'grading'});
    expect(row.references).toContainEqual({code:'CR',section:'42A.054',subdivision:'(a)-(d)',supportRole:'grading'});
  }
});

it('preserves both knowledge requirements, strict time and age thresholds and in-vehicle attendance',()=>{
  const row=bySuffix('22-10-unattended');
  expect(row.code).toBe('22.10(a)(1)-(2)');
  for(const s of ['intentionally or knowingly','longer than five minutes','must also know both','younger than seven','aged 14 or older in the vehicle','Exactly five minutes does not meet'])expect(row.conduct).toContain(s);
  expect(row.penalty).toContain('up to $500');
  expect(row.penalty).toContain('With that finding');
});

it('keeps categories, exact saved selection and language fallback aligned for all six choices',()=>{
  expect(rows).toHaveLength(6);
  for(const r of rows){
    expect(chargeCategories['Assault Crimes']).toContain(r.id);
    expect(chargeCategories['Violent Crimes'].includes(r.id)).toBe(r.category==='felony');
    for(const group of ['DUI & Traffic','DUI/Traffic Crimes'])expect(chargeCategories[group]).not.toContain(r.id);
    expect(chargeCategories['Public Order'].includes(r.id)).toBe(!r.code.startsWith('22.08'));
    const saved={name:r.name,code:r.code,classification:r.category};
    expect(resolveGuidanceCharge({...saved,id:r.id},'TX')?.id).toBe(r.id);
    expect(resolveGuidanceCharge(saved,'Texas')).toBeUndefined();
    for(const lang of ['en','es','zh'])expect(getChargeExplanation(r.name,'TX',lang,r.id)).toMatchObject({
      plainSummary:r.conduct,degreeContext:r.penalty,untranslated:lang!=='en',translationDraft:false
    });
    for(const id of ['22.06','22.12','12.47','12.50','42.014','62.001'])expect(r.references.some(v=>v.section===id)).toBe(true);
    expect(r.conduct+r.penalty).not.toMatch(/—|\s$/);
  }
});
