import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { expect, it } from 'vitest';
import rows from '../shared/texas-mischief-special.json';
import evidence from '../scripts/data-review/output/texas-mischief-special-evidence.json';
import comparison from '../scripts/data-review/output/texas-mischief-special-comparison.json';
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

it('replays all 299 bindings and refuses changed, omitted, reordered or substituted provisions',()=>{
  expect(rows.reduce((n,r)=>n+r.references.length,0)).toBe(299);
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

it('preserves all 1491 prior manifest records, ninety holds and exact seed totals',()=>{
  const m=expandTexasManifest(read('tx-source-manifest.json'));
  expect(sha(JSON.stringify(m.catalogRecords.slice(0,1491)))).toBe('db5a15edeb5de14fffda9495f088d007d032a444cde52ac509272e126b014f40');
  expect(m.catalogRecords.slice(1491,1509).map(r=>r.chargeId)).toEqual(rows.map(r=>r.id));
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
  expect(comparison).toHaveLength(25);
  expect(Object.fromEntries(comparison.filter(c=>!c.reusedFrom).map(c=>[c.key,docs[c.key].title]))).toEqual({
    'TN:541.304':'TRAFFIC CONTROL.',
    'TN:541.202':'RAIL TRANSPORTATION.',
    'WA:26.048':'PROHIBITION OF DISCHARGE TO A PLAYA FROM A CONCENTRATED ANIMAL FEEDING OPERATION.'
  });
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
  expect(rows).toHaveLength(18);
  expect(new Set(rows.map(r=>r.name)).size).toBe(18);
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

it('separates protected locations, access, transport signals and critical infrastructure by conduct',()=>{
  const routes=[
    ['(f)','1111','September 1, 2015','at least $750 but under $30,000'],
    ['(h)','111','September 1, 2015','at least $750 but under $30,000'],
    ['(b)(4)(E)','12','May 29, 2023','under $30,000'],
    ['(b)(5)(C)','123','September 1, 2021','regardless of financial loss'],
    ['(j)','1212','September 1, 2015','under $150,000'],
    ['(l)(1)(A)','1','September 1, 2025','impairment or interruption'],
    ['(l)(1)(B)','1','September 1, 2025','impairment or interruption']
  ];
  for(const [grade,paths,date,condition] of routes){
    const group=rows.filter(r=>r.references[1].subdivision?.split(',')[0]===grade);
    expect(group.map(r=>r.code)).toEqual([...paths].map(i=>'28.03(a)('+i+')'));
    const jail=['(f)','(h)','(b)(4)(E)'].includes(grade);
    for(const row of group){
      expect(row.penalty).toContain(date);
      expect(row.penalty).toContain('Earlier law governs if any element');
      expect(row.penalty.startsWith(jail?'State jail felony':'Third-degree felony')).toBe(true);
      expect(row.conduct).toContain(condition);
      expect(row.conduct).toContain('Without the owner’s effective consent');
      const refs=row.references.map(r=>r.code+':'+r.section);
      expect(refs).toContain(jail?'PE:12.35':'PE:12.42');
      expect(refs.includes('ED:61.003')).toBe(row.id.endsWith('higher-damage'));
      expect(refs.includes('TN:541.304')).toBe(grade==='(j)');
      expect(refs.includes('WA:26.048')).toBe(grade.startsWith('(l)'));
      expect(refs.includes('PE:31.03')).toBe(grade==='(b)(5)(C)');
      expect(refs).toEqual(expect.arrayContaining(['PE:28.06','PE:28.05','CR:42.014','PE:12.47']));
      if(row.code.endsWith('(2)'))expect(row.conduct).toContain('financial loss or substantial inconvenience');
    }
  }
});

it('checks all four grading acts and the separate effective and application dates',()=>{
  const acts=read('texas-mischief-special-enactments.json').documents;
  expect(acts.map((a:any)=>a.id)).toEqual(['HB01396F','SB00516F','SB00224F','SB01646F']);
  for(const a of acts){
    expect(sha(a.text)).toBe(a.textSha256);
    expect(a.text).toContain('any element');
    expect(a.text).toContain('28.03');
    const parts=a.text.split('\n');
    expect(parts).toHaveLength(a.sections.length);
    a.sections.forEach((s:any,i:number)=>{
      expect(parts[i].startsWith('SECTION '+s.section+'. ')).toBe(true);
      expect(parts[i].length).toBe(s.endExclusive-s.start);
      expect(sha(parts[i])).toBe(s.sha256);
    });
  }
  expect(acts[0].text).toContain('September 1, 2015');
  expect(acts[1].text).toContain('access to an automated teller machine');
  expect(acts[2].text).toContain('attempted removal of a catalytic converter');
  expect(acts[3].text).toContain('on or after September 1, 2025');
  expect(docs['PE:28.03'].text).toContain('Sec. 1.02, eff. May 30, 2025');
});
