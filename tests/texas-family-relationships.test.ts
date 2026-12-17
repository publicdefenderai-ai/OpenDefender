import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { expect, it } from 'vitest';
import rows from '../shared/texas-family-relationships.json';
import evidence from '../scripts/data-review/output/texas-family-relationships-evidence.json';
import comparison from '../scripts/data-review/output/texas-family-relationships-comparison.json';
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
const docs=evidence as Record<string,(typeof evidence)['PE:25.01']>;

it('replays all 344 bindings and refuses changed, omitted, reordered or substituted provisions',()=>{
  expect(rows.reduce((n,r)=>n+r.references.length,0)).toBe(344);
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

it('preserves all 1297 prior manifest records, ninety holds and exact seed totals',()=>{
  const m=expandTexasManifest(read('tx-source-manifest.json'));
  expect(sha(JSON.stringify(m.catalogRecords.slice(0,1297)))).toBe('28c3da1d9952bb4c47b25576b59f1d3dce93b853ec15006f7307f8fd427fcaad');
  expect(m.catalogRecords.slice(1297,1315).map(r=>r.chargeId)).toEqual(rows.map(r=>r.id));
  const seed=buildTexasSourceDatabaseSeed(manifest);
  expect(manifest.catalogRecords).toHaveLength(1575);
  expect(seed.selectableChargeIds).toHaveLength(1485);
  expect(seed.sources).toHaveLength(574);
  expect(seed.snapshots).toHaveLength(20654);
  expect(seed.links).toHaveLength(20654);
  for(const row of rows)expect(seed.selectableChargeIds).toContain(row.id);
});

it('checks official comparison hashes, timestamps, source identity and retained objects',()=>{
  expect(comparison.map(c=>c.key).sort()).toEqual(Object.keys(docs).sort());
  expect(comparison).toHaveLength(26);
  expect(comparison.filter(c=>!c.reusedFrom)).toHaveLength(6);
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

it('keeps four bigamy theories separate at each of the three age grades',()=>{
  const bigamy=family('25.01');
  expect(bigamy).toHaveLength(12);
  for(const party of [1,2])for(const theory of ['A','B']){
    const group=bigamy.filter(r=>r.code==='25.01(a)('+party+')('+theory+')');
    expect(group.map(r=>r.references[1].subdivision.split(',')[0])).toEqual(['(e)','(e)(1)','(e)(2)']);
    expect(group.map(r=>r.penalty.split(' ')[0])).toEqual(['Third-degree','Second-degree','First-degree']);
    expect(group[1].conduct).toContain('was 17 at the time');
    expect(group[2].conduct).toContain('was 16 or younger');
    for(const row of group){
      expect(row.references.some(ref=>ref.code==='CR' && ref.section.startsWith('62.')),row.id).toBe(false);
      expect(row.conduct.includes('reasonable doubt')).toBe(party===1);
      expect(row.conduct.includes('knew someone')).toBe(party===2);
      expect(row.conduct.includes('intent to be married by either party')).toBe(theory==='B');
      expect(row.conduct.includes('foreign country')).toBe(theory==='A');
      expect(row.conduct).toContain('September 1, 2011');
    }
  }
});

it('limits the second degree to the lineal branch and separates registration from grading',()=>{
  const conduct=family('25.02');
  expect(conduct).toHaveLength(6);
  for(const [i,row] of conduct.entries()){
    expect(row.code).toBe('25.02(a)('+(i+1)+')');
    expect(row.conduct).toContain(['ancestor or descendant','former stepchild','parent’s brother','sister of the whole','child of a brother','aunt or uncle'][i]);
    expect(row.penalty.startsWith(i===0?'Second-degree':'Third-degree')).toBe(true);
    expect(row.conduct).toContain('September 1, 2009');
    expect(row.conduct).toContain('deferred adjudication');
    expect(row.conduct).toContain('Delinquency adjudications');
    expect(row.references.filter(r=>r.section.startsWith('62.')).map(r=>r.section)).toEqual(['62.001','62.051','62.101']);
  }
});

it('pins enrolled act spans and transition rules for 2005, 2009 and 2011',()=>{
  const acts=read('texas-family-relationships-enactments.json').documents;
  expect(acts.map((a:any)=>a.id)).toEqual(['SB00006','HB02385','HB00253']);
  for(const [i,a] of acts.entries()){
    expect(a.sourceUrl).toBe('https://capitol.texas.gov/tlodocs/'+['79R','81R','82R'][i]+'/billtext/html/'+a.id+'F.htm');
    expect(sha(a.text)).toBe(a.textSha256);
    expect(a.htmlSha256).toBe(['c8166732817aa08f2c49cc2cafcf580b58340aa26dc38c71f084c578a4b598a5', '75760f64fff9b2d18bf44ee5e73cc80de8bf64e87eb6a2228811a8d619c432bd', '640cd31dd7ac9235d4a72c3fdef87a890f786fd7c606986814ca7de9e926a8b3'][i]);
    const parts=a.spans.map((s:any)=>{
      const text=a.text.slice(s.start,s.endExclusive);
      expect(sha(text)).toBe(s.sha256);
      expect(text.startsWith('SECTION '+s.section+'. ')).toBe(true);
      return text;
    });
    expect(parts.at(-1)).toContain('September 1, '+[2005,2009,2011][i]);
    expect(parts.at(-2)).toContain('any element');
    expect(parts[0]).toContain(i===1?'25.02':'25.01');
    if(i===0)expect(parts[1]).toContain('25.02');
    if(i===1)expect(parts[0]).toContain('(a)(1) [(a)(6)]');
  }
});

it('requires a reviewed identity even when a subdivision has just one current grade',()=>{
  for(const r of family('25.02')){
    const saved={name:r.name,code:r.code,classification:r.category};
    expect(resolveGuidanceCharge(saved,'TX')).toBeUndefined();
    expect(resolveGuidanceCharge(saved)).toBeUndefined();
    expect(resolveGuidanceCharge({...saved,code:'25.02'},'TX')).toBeUndefined();
    expect(resolveGuidanceCharge({...saved,id:r.id},'TX')?.id).toBe(r.id);
  }
});

it('binds exact identities across the two filters and guidance, with English fallbacks',()=>{
  expect(rows).toHaveLength(18);
  expect(new Set(rows.map(r=>r.name)).size).toBe(18);
  for(const r of rows){
    for(const group of r.code.startsWith('25.01')?['Public Order Crimes','Public Order']:['Sexual Crimes','Sexual Offenses'])expect(chargeCategories[group]).toContain(r.id);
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
