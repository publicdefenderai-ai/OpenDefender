import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { texasInventory, livestockExcerptErrors } from '../scripts/source-monitor/ny-tx-inventory.mjs';
import hold from '../scripts/data-review/output/texas-mischief-livestock-holds.json';
import { expect, it } from 'vitest';
import rows from '../shared/texas-mischief-weapons.json';
import evidence from '../scripts/data-review/output/texas-mischief-weapons-evidence.json';
import comparison from '../scripts/data-review/output/texas-mischief-weapons-comparison.json';
import {getChargeById,chargeCategories} from '../shared/criminal-charges';
import {getChargeExplanation} from '../shared/charge-explanations';
import {resolveGuidanceCharge} from '../shared/guidance-charge-resolution';
import {buildTexasManifestRecord,buildTexasSourceDatabaseSeed} from '../server/data/texas-source-database-seed';
import {loadTexasAuthorityManifest} from '../server/data/texas-manifest-loader';
import {expandTexasManifest} from '../server/data/texas-manifest-format';

const sha=(s:string)=>createHash('sha256').update(s).digest('hex');
const read=(name:string)=>JSON.parse(readFileSync('scripts/data-review/output/'+name,'utf8'));
const manifest=loadTexasAuthorityManifest();
const docs=evidence as Record<string,(typeof evidence)['PE:28.03']>;

it('replays all 123 bindings and refuses changed, omitted, reordered or substituted provisions',()=>{
  expect(rows.reduce((n,r)=>n+r.references.length,0)).toBe(123);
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
    expect(replay(sources.map((s,i)=>i?s:{...s,section:'25.01'})).provisions).toHaveLength(0);
  }
  expect([...bound].sort()).toEqual(Object.keys(docs).sort());
});

it('preserves all 1569 prior manifest records, ninety holds and exact seed totals',()=>{
  const m=expandTexasManifest(read('tx-source-manifest.json'));
  expect(sha(JSON.stringify(m.catalogRecords.slice(0,1569)))).toBe('630b755429b62567db17e12c3acd7205295b2384e7b0dff529e3a77be2a11fe7');
  expect(m.catalogRecords.slice(1569,1575).map(r=>r.chargeId)).toEqual(rows.map(r=>r.id));
  const seed=buildTexasSourceDatabaseSeed(manifest);
  expect(manifest.catalogRecords).toHaveLength(1575);
  expect(seed.selectableChargeIds).toHaveLength(1485);
  expect(seed.sources).toHaveLength(574);
  expect(seed.snapshots).toHaveLength(20660);
  expect(seed.links).toHaveLength(20660);
  for(const row of rows)expect(seed.selectableChargeIds).toContain(row.id);
});

it('checks official comparison hashes, timestamps, source identity and retained objects',()=>{
  expect(comparison.map(c=>c.key).sort()).toEqual(Object.keys(docs).sort());
  expect(comparison).toHaveLength(20);
  expect(comparison.filter(c=>!c.reusedFrom).map(c=>c.key)).toEqual([]);
  for(const c of comparison){
    expect(c.match, c.key).toBe(true);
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

it('binds exact identities across the two filters and guidance, with English fallbacks',()=>{
  expect(rows).toHaveLength(6);
  expect(new Set(rows.map(r=>r.name)).size).toBe(6);
  for(const r of rows){
    for(const group of ['Theft & Property','Property Crimes'])expect(chargeCategories[group]).toContain(r.id);
    expect(r.code).toBe(r.references[0].section+r.references[0].subdivision);
    expect(r.citation.startsWith('Tex. Penal Code §'+r.code+'; §'+r.references[1].section+r.references[1].subdivision.split(',')[0])).toBe(true);
    const saved={name:r.name,code:r.code,classification:r.category};
    expect(resolveGuidanceCharge({...saved,id:r.id},'TX')?.id).toBe(r.id);
    expect(resolveGuidanceCharge(saved,'Texas')).toBeUndefined();
    for(const lang of ['en','es','zh'])expect(getChargeExplanation(r.name,'TX',lang,r.id)).toMatchObject({
      plainSummary:r.conduct,degreeContext:r.penalty,untranslated:lang!=='en',translationDraft:false
    });
  }
});


it('requires the exact result, exception, grade, definitions and dates on every conduct branch',()=>{
  for (const weapon of ['firearm','explosive']) {
    for (const [i,verb] of ['damage','tamper','mark'].entries()) {
      const id='tx-pc-28-03-habitation-'+weapon+'-'+verb;
      const row=rows.find(r=>r.id===id);
      expect(row,id).toBeDefined();
      const {references,conduct,penalty,citation}=row!;
      const gun=weapon==='firearm';
      const definition=gun?'(g)(2)':'(g)(1)';
      expect(references[0]).toMatchObject({code:'PE',section:'28.03',subdivision:'(a)('+(i+1)+')',supportRole:'offense'});
      expect(references[1]).toEqual({code:'PE',section:'28.03',supportRole:'grading',
        subdivision:'(b)(4)(B), (b)(6)(B)(i)-(ii), '+definition+', (e), (f), (h), (i), (j), (l)'});
      expect(citation).toContain('§28.03'+definition);
      expect(references.some(r=>r.section==='46.01')).toBe(gun);
      for (const section of ['28.01','28.06','1.07','6.04','12.35','30.05']) {
        expect(references.some(r=>r.section===section),section).toBe(true);
      }
      expect(conduct).toContain('damage to or destruction of a habitation caused by '+(gun?'a firearm':'an explosive weapon'));
      expect(conduct).toContain(gun?'pre-1899':'delayed fire-starting');
      expect(conduct).toContain('under $2,500');
      expect(conduct).toContain('§28.03(f), (h), (i), (j) or (l)');
      expect(conduct).toContain('28.03(b)(6)(B) takes precedence');
      expect(conduct).toContain('at least $1,000 but under $300,000');
      expect(conduct).toContain('shown at trial');
      expect(conduct).toContain('criminal trespass under §30.05');
      expect(conduct).toContain('does not show whether the $1,000 threshold is met');
      if(i===1)expect(conduct).toContain('financial loss or substantial inconvenience');
      if(i)expect(conduct).toContain(i===1?'Tampering alone does not':'Markings alone do not');
      expect(penalty).toContain(gun?'A firearm is a deadly weapon':'must separately meet §1.07(a)(17)');
      expect(penalty).toContain('Section 12.35(c) requires third-degree punishment');
      expect(references).toContainEqual({code:'PE',section:'12.42',subdivision:'(a), (d)',supportRole:'penalty'});
      expect(penalty).toContain('§12.42(d) can require 25 to 99 years or life');
      expect(penalty.split('second prior offense occurred after the first prior conviction became final')).toHaveLength(3);
      expect(penalty).toContain('two prior final convictions for §12.35(a) state jail felonies');
      expect(penalty).toContain('two prior final felony convictions other than §12.35(a) state jail felonies');
      expect(penalty).toContain('excludes both current and prior state jail felonies punishable under §12.35(a)');
      expect(penalty).toContain('best serve the ends of justice');
      expect(penalty).toContain('§12.425(c)');
      expect(penalty).toContain('whether a §12.44 reduction is available');
      expect(penalty).toContain('180 days to two years');
      expect(penalty).toContain('September 1, 2015');
      expect(penalty).toContain('September 1, 2025');
      expect(penalty).toContain('any element occurred before');
    }
  }
});

it('separates the 2015 loss threshold and 2025 express exception from the 2021 livestock amendment',()=>{
  const acts=read('texas-mischief-weapons-enactments.json').documents;
  const prior=read('texas-mischief-services-enactments.json').documents;
  expect(acts.map((d:any)=>d.id)).toEqual(['HB01396F','SB01333F']);
  for(const d of [...acts,hold.act]){
    expect(d).toEqual(prior.find((a:any)=>a.id===d.id));
    expect(sha(d.text)).toBe(d.textSha256);
    expect(d.text).toContain('any element');
  }
  expect(acts[0].text).toContain('less than $2,500 [ $1,500 ], if the property damaged or destroyed is a habitation');
  expect(acts[1].text).toContain('except as provided in Subdivision (6)(B), less than $2,500');
  expect(livestockExcerptErrors(hold.act,'test')).toEqual([]);
  const text=hold.act.text+' drift';
  expect(livestockExcerptErrors({...hold.act,text,textSha256:sha(text)},'test')).toMatchObject([{code:'retained_livestock_excerpt_mismatch'}]);
  expect(hold.act.id).toBe('SB00705F');
  expect(hold.act.text).toContain('rules adopted');
  expect(docs['PE:28.03'].text).toContain('S.B. 705), Sec. 36, eff. September 1, 2021');
});

it('keeps six livestock applications outside the selector and routes their source changes by actual scope',()=>{
  expect(hold.ledger).toBe('TX-H08');
  expect(hold.applications).toHaveLength(6);
  const captures=Object.values(hold.captures);
  expect(captures.map(c=>[c.section,c.title,sha(c.text)])).toEqual([
    ['1.003','DEFINITIONS.','1ebab67ca81081fa149036dc3bc5e741cdf189cee3dd888cfa1f9dbb62a97bb4'],
    ['161.001','DEFINITIONS.','e5a36f938f5f8766de2799c5d782764a7ee5a314890287ac4a5a0b4a11f8d6b5'],
    ['161.041','DISEASE CONTROL.','3d67eb97e2c297eb73c8fe6b6cf6de7bf2e6337883175845b3f0864005afec96'],
  ]);
  for(const c of captures){
    expect(c.code).toBe('AG');
    expect(c.sourceUrl).toBe('https://tcss.legis.texas.gov/resources/AG/htm/AG.'+c.section.split('.')[0]+'.htm#'+c.section);
    expect(sha(c.text)).toBe(c.textSha256);
    expect(sha(JSON.stringify(c.text))).toBe(c.snapshotHash);
  }
  const inventory=texasInventory();
  const mischief=inventory.find((s:any)=>s.id==='tx:PE:28.03')!;
  expect(mischief.artifacts).toContain('scripts/data-review/output/texas-mischief-weapons-evidence.json');
  expect(mischief.versions.some((v:any)=>v.sha256===docs['PE:28.03'].textSha256)).toBe(true);
  const ledger=JSON.parse(readFileSync('docs/state-completion/texas.json','utf8'));
  expect(ledger.substantiveOpenApplications.filter((v:any)=>v.id===hold.ledger)).toHaveLength(1);
  const scopes=(id:string)=>inventory.find((s:any)=>s.id===id)!.dependents
    .filter((d:any)=>d.packet==='texas-mischief-livestock').map((d:any)=>d.scope).sort();
  const all:string[]=[];
  for(const i of [1,2,3])for(const path of ['BSE','commission_listed']){
    const subdivision='28.03(a)('+i+')';
    const a=hold.applications.find(x=>x.subdivision===subdivision&&x.path===path)!;
    expect(a).toMatchObject({status:'hold',grading:'28.03(i)'});
    expect(a.requirements).toContain('livestock_cross_reference');
    expect(a.requirements.includes('commission_rule_version')).toBe(path==='commission_listed');
    expect(a.requirements.includes('subsection_k_exclusions')).toBe(i<3);
    all.push(subdivision+' / 28.03(i) / '+path);
  }
  for(const id of ['tx:AG:1.003','tx:AG:161.001','tx:PE:28.03']){
    expect(scopes(id),id).toEqual(all.sort());
  }
  expect(sha(hold.act.text)).toBe('0b9bf31ab945dd66b978d1e5ababfdc9479571d9ed31940d5e761ddd9a22e1a6');
  expect(scopes('TX:document:'+hold.act.sourceUrl)).toEqual(all.filter(x=>x.endsWith('commission_listed')));
  expect(scopes('tx:AG:161.041')).toEqual(all.filter(x=>x.endsWith('commission_listed')));
  expect(rows.every(row=>row.references[1].subdivision?.startsWith('(b)(4)(B)'))).toBe(true);
});
