import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { expect, it } from 'vitest';
import rows from '../shared/texas-family-duty.json';
import evidence from '../scripts/data-review/output/texas-family-duty-evidence.json';
import comparison from '../scripts/data-review/output/texas-family-duty-comparison.json';
import {hasHeldTexasBaseline} from '../shared/texas-baseline-hold';
import {criminalCharges,getChargeById,chargeCategories} from '../shared/criminal-charges';
import {getChargeExplanation} from '../shared/charge-explanations';
import {resolveGuidanceCharge} from '../shared/guidance-charge-resolution';
import {texasReferencesForCharge,buildTexasManifestRecord,buildTexasSourceDatabaseSeed} from '../server/data/texas-source-database-seed';
import {loadTexasAuthorityManifest} from '../server/data/texas-manifest-loader';
import {expandTexasManifest} from '../server/data/texas-manifest-format';

const sha=(s:string)=>createHash('sha256').update(s).digest('hex');
const read=(name:string)=>JSON.parse(readFileSync('scripts/data-review/output/'+name,'utf8'));
const manifest=loadTexasAuthorityManifest();
const family=(sec:string)=>rows.filter(r=>r.references[0].section===sec);
const docs=evidence as Record<string,(typeof evidence)['PE:25.03']>;

it('replays all 169 bindings and refuses changed, omitted, reordered or substituted provisions',()=>{
  expect(rows.reduce((n,r)=>n+r.references.length,0)).toBe(169);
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
    expect(replay(sources.map((s,i)=>i?s:{...s,section:'25.06'})).provisions).toHaveLength(0);
  }
  expect([...bound].sort()).toEqual(Object.keys(docs).sort());
});

it('preserves all 1288 prior manifest records, ninety holds and exact seed totals',()=>{
  const m=expandTexasManifest(read('tx-source-manifest.json'));
  expect(sha(JSON.stringify(m.catalogRecords.slice(0,1288)))).toBe('4cb7e7b8b80b20f4cf7feb52c4a0117ebc47ce0ca7b303ad91c54e1323e11c38');
  expect(m.catalogRecords.slice(1288,1297).map(r=>r.chargeId)).toEqual(rows.map(r=>r.id));
  const seed=buildTexasSourceDatabaseSeed(manifest);
  expect(manifest.catalogRecords).toHaveLength(1583);
  expect(seed.selectableChargeIds).toHaveLength(1493);
  expect(seed.sources).toHaveLength(593);
  expect(seed.snapshots).toHaveLength(20860);
  expect(seed.links).toHaveLength(20860);
  for(const row of rows)expect(seed.selectableChargeIds).toContain(row.id);
});

it('checks official comparison hashes, timestamps, source identity and retained objects',()=>{
  expect(comparison.map(c=>c.key).sort()).toEqual(Object.keys(docs).sort());
  expect(comparison).toHaveLength(37);
  expect(comparison.filter(c=>!c.reusedFrom)).toHaveLength(9);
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

it('separates custody branches, the return defense, international limits and prosecution priority',()=>{
  const custody=family('25.03');
  expect(custody.map(r=>r.code)).toEqual(['25.03(a)(1)','25.03(a)(2)','25.03(a)(3)','25.03(b)']);
  expect(custody.map(r=>r.references[1].subdivision)).toEqual(['(d)','(d),(c)','(d),(c-1),(c-2),(e)','(d)']);
  expect(custody[0].conduct).toContain('temporary order');
  expect(custody[0].conduct).toContain('September 1, 2007 unless any element occurred earlier');
  for(const term of ['pending','supporting evidence','three days','reasonable doubt','statutory county court']){
    expect(custody[1].name+custody[1].conduct).toContain(term);
  }
  const abroad=custody[2];
  for(const term of ['family violence','attempted family violence','§71.004','reasonable attempts','preponderance','only §20.03','September 1, 2023','September 1, 2011'])expect(abroad.conduct).toContain(term);
  expect(abroad.references.map(r=>r.section)).toEqual(expect.arrayContaining(['20.03','20.01','71.004','71.0021','261.001','2.04']));
  expect(custody[3].conduct).toContain('noncustodial parent');
  const agreement=family('25.031');
  expect(agreement).toHaveLength(1);
  for(const term of ['compensation','promise','temporary order','consent','September 1, 2007'])expect(agreement[0].conduct).toContain(term);
  for(const row of [...custody,...agreement]){
    expect(row.category).toBe('felony');
    expect(row.penalty).toContain('180 days to two years');
    expect(row.conduct).toContain('under 18');
  }
});

it('keeps both enticement grades and overlapping nonsupport alternatives separate',()=>{
  const [ordinary,higher]=family('25.04');
  expect(ordinary.category).toBe('misdemeanor');
  expect(ordinary.penalty).toContain('Class B');
  expect(ordinary.penalty).toContain('180 days');
  expect(higher.category).toBe('felony');
  expect(higher.penalty).toContain('two to ten years');
  expect(higher.conduct).toContain('showing at trial');
  const [age,order]=family('25.05');
  expect(age.conduct).toContain('does not require a support order');
  expect(order.conduct).toContain('no express under-18 limit');
  expect(order.references.map(r=>r.section)).toEqual(expect.arrayContaining(['154.001','154.002','154.302']));
  for(const row of [age,order]){
    expect(row.conduct).toContain('affirmative defense');
    expect(row.conduct).toContain('preponderance');
    expect(row.penalty).toContain('State jail felony');
    expect(row.references[1].subdivision).toBe('(f),(b)-(e)');
  }
  const id='tx-failure-to-pay-child-support';
  expect(manifest.catalogRecords.find(row=>row.chargeId===id)?.disposition).toBe('require_exact_reselection');
  expect(getChargeById(id)).toBeUndefined();
  expect(resolveGuidanceCharge({id,name:'Criminal Nonsupport',code:'25.05',classification:'misdemeanor'},'TX')).toBeUndefined();
});

it('pins enrolled act spans and transition rules for 2007, 2011 and 2023',()=>{
  const acts=read('texas-family-duty-enactments.json').documents;
  expect(acts.map((a:any)=>a.id)).toEqual(['HB00095','HB03439','SB01551','HB03025']);
  for(const [i,a] of acts.entries()){
    expect(a.sourceUrl).toBe('https://capitol.texas.gov/tlodocs/'+['80R','82R','82R','88R'][i]+'/billtext/html/'+a.id+'F.htm');
    expect(sha(a.text)).toBe(a.textSha256);
    expect(a.htmlSha256).toBe(['972c72100769c5e5765c9b7f8e2ac87fc14dd42245d511da2f885d460075ac8a','7ec3e85557365e091a21aeb9f8b0af1c22d9c8841c24e2effd3d0b122323a1b8','ff58149eae7d3d68c09bf4df6ae5d8a77bcf9d4c196e0bb3969c431b3983a9d3','be978ced9a5f095c1996627e32712753d647e8a2f15cb006f1bc3afb6c751e88'][i]);
    const parts=a.spans.map((s:any)=>{
      const text=a.text.slice(s.start,s.endExclusive);
      expect(sha(text)).toBe(s.sha256);
      expect(text.startsWith('SECTION '+s.section+'. ')).toBe(true);
      return text;
    });
    expect(parts.at(-1)).toContain('September 1, '+[2007,2011,2011,2023][i]);
    expect(parts.at(-2)).toContain('any element');
    if(i===0)expect(parts[1]).toContain('25.031(a)');
    else if(i===3)expect(parts[0]).toContain('only under Section 20.03');
    else for(const term of [i===1?'outside of the United States':'outside the United States','affirmative defense','family violence'])expect(parts[0]).toContain(term);
  }
});

it('binds exact identities across the two filters and guidance, with English fallbacks',()=>{
  expect(rows).toHaveLength(9);
  expect(new Set(rows.map(r=>r.name)).size).toBe(9);
  for(const r of rows){
    for(const group of ['Public Order Crimes','Public Order'])expect(chargeCategories[group]).toContain(r.id);
    expect(r.code).toBe(r.references[0].section+r.references[0].subdivision);
    expect(r.citation).toBe('Tex. Penal Code §'+r.code+'; §'+r.references[1].section+r.references[1].subdivision.split(',')[0]);
    const saved={name:r.name,code:r.code,classification:r.category};
    expect(resolveGuidanceCharge({...saved,id:r.id},'TX')?.id).toBe(r.id);
    expect(resolveGuidanceCharge(saved,'Texas')).toBeUndefined();
    for(const lang of ['en','es','zh'])expect(getChargeExplanation(r.name,'TX',lang,r.id)).toMatchObject({
      plainSummary:r.conduct,degreeContext:r.penalty,untranslated:lang!=='en',translationDraft:false
    });
  }
});

it('rebuilds the exact verified historical nonsupport mismatch without promoting it',()=>{
  const id='tx-failure-to-pay-child-support';
  const old=criminalCharges.find(c=>c.id===id)!;
  const doc=docs['PE:25.05'];
  const at=new Date(doc.retrievedAt);
  const source={...doc,retrievedAt:at};
  expect(texasReferencesForCharge(old)).toEqual([{code:'PE',section:'25.05',subdivision:null,supportRole:'offense'}]);
  const retained=manifest.catalogRecords.find(r=>r.chargeId===id)!;
  expect(retained).toMatchObject({canonicalTitle:'CRIMINAL NONSUPPORT.',apiStatus:'verified',disposition:'require_exact_reselection',provisions:[]});
  expect(buildTexasManifestRecord(old,[source],at)).toEqual(retained);
  for(const sources of [[],[{...source,text:source.text+' drift'}],[{...source,section:'25.06'}]]){
    expect(buildTexasManifestRecord(old,sources,at)).toMatchObject({apiStatus:'api_error',disposition:'require_exact_reselection',provisions:[]});
  }
  expect(buildTexasManifestRecord({...old,name:doc.title},[source],at).disposition).toBe('require_exact_reselection');
});

it('disambiguates nonsupport text only with the matching reviewed choices',()=>{
  const held=(ids:string[],charges='Criminal Nonsupport')=>hasHeldTexasBaseline({
    caseData:{jurisdiction:'TX',charges},chargeClassifications:ids.map(id=>({id}))
  });
  for(const {id} of family('25.05')){
    expect(held([id])).toBe(false);
    expect(held([id],'tx-failure-to-pay-child-support')).toBe(true);
    expect(held([id],'Criminal Nonsupport, Money Laundering')).toBe(true);
    expect(held([id,'tx-failure-to-pay-child-support'])).toBe(true);
  }
  expect(held([])).toBe(true);
  expect(held([rows[0].id])).toBe(true);
});
