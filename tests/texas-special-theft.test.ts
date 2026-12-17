import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { expect, it } from 'vitest';
import rows from '../shared/texas-special-theft.json';
import evidence from '../scripts/data-review/output/texas-special-theft-evidence.json';
import comparison from '../scripts/data-review/output/texas-special-theft-comparison.json';
import {getChargeById,chargeCategories} from '../shared/criminal-charges';
import {getChargeExplanation} from '../shared/charge-explanations';
import {resolveGuidanceCharge} from '../shared/guidance-charge-resolution';
import {buildTexasManifestRecord,buildTexasSourceDatabaseSeed} from '../server/data/texas-source-database-seed';
import {loadTexasAuthorityManifest} from '../server/data/texas-manifest-loader';
import {expandTexasManifest} from '../server/data/texas-manifest-format';

const sha=(s:string)=>createHash('sha256').update(s).digest('hex');
const read=(name:string)=>JSON.parse(readFileSync('scripts/data-review/output/'+name,'utf8'));
const manifest=loadTexasAuthorityManifest();
const family=(sec:string)=>rows.filter(r=>r.references[0].section===sec);
const docs=evidence as Record<string,(typeof evidence)['PE:31.05']>;

it('replays all 565 bindings and refuses changed, omitted, reordered or substituted provisions',()=>{
  expect(rows.reduce((n,r)=>n+r.references.length,0)).toBe(565);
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

it('preserves all 1359 prior manifest records, ninety holds and exact seed totals',()=>{
  const m=expandTexasManifest(read('tx-source-manifest.json'));
  expect(sha(JSON.stringify(m.catalogRecords.slice(0,1359)))).toBe('e519cefa4a49e305db711341b965c535ab16c6d28c99747397ddb6e0aa6f8cc9');
  expect(m.catalogRecords.slice(1359,1408).map(r=>r.chargeId)).toEqual(rows.map(r=>r.id));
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
  expect(comparison).toHaveLength(24);
  expect(comparison.filter(c=>!c.reusedFrom)).toHaveLength(5);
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
  expect(rows).toHaveLength(49);
  expect(new Set(rows.map(r=>r.name)).size).toBe(49);
  for(const r of rows){
    for(const group of ['Theft Crimes','Property Crimes'])expect(chargeCategories[group]).toContain(r.id);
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


it('binds both final enactments, precise amendment spans and any-element transitions',()=>{
  const acts=read('texas-special-theft-enactments.json').documents;
  expect(acts.map((a:any)=>a.id)).toEqual(['HB01876','HB00127']);
  for(const [i,a] of acts.entries()){
    expect(a.sourceUrl).toBe('https://capitol.texas.gov/tlodocs/'+['76R','89R'][i]+'/billtext/html/'+a.id+'F.htm');
    expect(sha(a.text)).toBe(a.textSha256);
    expect(a.htmlSha256).toBe(['97a386d7bfa7104c71b4a7255c97d019d2a2a2ee1334a724b8a22f77016caf6a', 'd8854671c488b5001b4df4549fc4ffefe6bf7c750bae8158867eb9abd18d701c'][i]);
    expect(a.textSha256).toBe(['0b919ead8e77d67f6b025abaf51f39656104850ef40b899f6290595fe53f495c', '4c7b5c9e4b0d05deafdf2394ff8c704a80262279555f16dc18b5b6873d3a8855'][i]);
    expect(a.spans.map((v:any)=>v.section)).toEqual([['1','2','3','5','6'],['2','3','4','6','10']][i]);
    const parts=a.spans.map((s:any)=>{
      const text=a.text.slice(s.start,s.endExclusive);
      expect(sha(text)).toBe(s.sha256);
      expect(text.startsWith('SECTION '+s.section+'. ')).toBe(true);
      return text;
    });
    expect(parts[4]).toContain('September 1, '+[1999,2025][i]);
    expect(parts[3]).toContain('any element');
    for(const [j,marker] of (i?['51B.001','31.05(a)','31.05(c)']:['31.12','31.13','31.14']).entries())
      expect(parts[j]).toContain(marker);
  }
});

it('distinguishes theft, copying and transmission and all three intended beneficiaries',()=>{
  expect(family('31.05')).toHaveLength(12);
  for(const n of [1,2,3]){
    const group=family('31.05').filter(r=>r.code==='31.05(b)('+n+')');
    expect(group).toHaveLength(4);
    for(const [i,r] of group.entries()){
      expect(r.conduct).toContain(['stole','made a copy','communicated or transmitted'][n-1]);
      expect(r.conduct).toContain('effective consent');
      expect(r.conduct).toContain('September 1, 2025');
      expect(r.conduct).toContain('any element');
      expect(r.conduct).toContain(['without the trial showing','benefit a foreign agent','benefit a foreign government','benefit a foreign instrumentality'][i]);
      expect(r.references.some(v=>v.code==='ED'&&v.section==='51B.001'&&v.subdivision==='(5)')).toBe(i!==0);
      expect(r.references.some(v=>v.section==='31.03')).toBe(n===1);
      expect(r.penalty.startsWith(i?'Second-degree':'Third-degree')).toBe(true);
    }
  }
});

it('checks each system or receiver alternative against all five grading paths',()=>{
  const variants=family('31.12');
  expect(variants).toHaveLength(35);
  for(const [i,sub] of ['(1)(A)','(1)(B)','(2)(A)','(2)(B)','(3)','(4)','(4)'].entries()){
    const group=variants.slice(5*i,5*i+5);
    for(const [j,r] of group.entries()){
      expect(r.code).toBe('31.12(a)'+sub);
      expect(r.conduct).toContain(['connection to a cable','connection to a television','attachment to a cable','attachment to a television','installed by the provider','modification to an access','used an access device that had been tampered with or modified, or any unauthorized access device,'][i]);
      expect(r.references[1].subdivision.split(',')[0]).toBe(['(d)','(d)(1)','(d)(1)','(d)(2)','(d)(2)'][j]);
      expect(r.penalty.startsWith('Class '+'CBAAA'[j])).toBe(true);
      expect(r.penalty.includes('$2,000 to $4,000')).toBe(j===4);
      expect(r.references.filter(v=>v.section==='12.43').map(v=>v.subdivision)).toEqual(['(d)']);
      expect(r.penalty).toContain('Under §12.43(d), the repeat-offense rules in §31.12(d) control');
      expect(r.penalty).not.toMatch(/30 to 180|90 days|qualifying prior/);
      if(j===4){
        expect(r.penalty).toContain('180 days to one year');
        expect(r.penalty).not.toContain('fine alone');
      }
      for(const phrase of ['Without authorization','designed at least in part','separate offense','satellite receiving antennas','September 1, 1999'])expect(r.conduct).toContain(phrase);
    }
  }
});

it('keeps remuneration and the comptroller language specific to the right sections',()=>{
  for(const sec of ['31.13','31.14']){
    const group=family(sec);
    expect(group).toHaveLength(1);
    const r=group[0];
    expect(r.conduct.includes('for remuneration')).toBe(sec==='31.13');
    expect(r.conduct.includes('comptroller')).toBe(sec==='31.14');
    expect(r.conduct).toContain('intent to aid a §31.12 offense');
    expect(r.references.some(v=>v.section==='31.12')).toBe(true);
    expect(r.penalty.startsWith('Class A')).toBe(true);
    expect(r.references.find(v=>v.section==='12.43')?.subdivision).toBe('(a)');
    expect(r.penalty).toContain('90 days to one year');
  }
});
