import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { expect, it } from 'vitest';
import rows from '../shared/texas-mischief-residual.json';
import evidence from '../scripts/data-review/output/texas-mischief-residual-evidence.json';
import comparison from '../scripts/data-review/output/texas-mischief-residual-comparison.json';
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

it('replays all 363 bindings and refuses changed, omitted, reordered or substituted provisions',()=>{
  expect(rows.reduce((n,r)=>n+r.references.length,0)).toBe(363);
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

it('preserves all 1548 prior manifest records, ninety holds and exact seed totals',()=>{
  const m=expandTexasManifest(read('tx-source-manifest.json'));
  expect(sha(JSON.stringify(m.catalogRecords.slice(0,1548)))).toBe('5e53d8b08e305c5e14b2ff9938cf69f00f22ac22a8f34d2ddc16c599dac2abfd');
  expect(m.catalogRecords.slice(1548,1569).map(r=>r.chargeId)).toEqual(rows.map(r=>r.id));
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
  expect(comparison).toHaveLength(24);
  expect(comparison.filter(c=>!c.reusedFrom).map(c=>c.key)).toEqual(['PW:63.001']);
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
  expect(rows).toHaveLength(21);
  expect(new Set(rows.map(r=>r.name)).size).toBe(21);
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

it('matches seven conditions independently to each of the three conduct subdivisions',()=>{
  const paths=[
    ['fence-production-listed','(b)(4)(C)(i)','State jail felony','2015'],
    ['fence-production-game','(b)(4)(C)(ii)','State jail felony','2015'],
    ['fence-containment-listed','(b)(4)(C)(i)','State jail felony','2015'],
    ['fence-containment-game','(b)(4)(C)(ii)','State jail felony','2015'],
    ['animal-death','(b)(5)(B)','Third-degree felony','2017'],
    ['habitation-trespass-1','(b)(6)(B)','Second-degree felony','2025'],
    ['habitation-trespass-2','(b)(6)(B)','Second-degree felony','2025']
  ];
  for(const [slug,grade,label,year] of paths)for(const [i,verb] of ['damage','tamper','mark'].entries()){
    const id='tx-pc-28-03-'+slug+'-'+verb;
    const row=rows.find(r=>r.id===id);
    expect(row,id).toBeDefined();
    const r=row!;
    const refs=r.references.map(v=>v.code+':'+v.section);
    const animal=slug==='animal-death',home=slug.startsWith('habitation');
    expect(r.references[0]).toMatchObject({section:'28.03',subdivision:'(a)('+(i+1)+')',supportRole:'offense'});
    expect(r.references[1].subdivision?.split(',')[0]).toBe(grade);
    expect(r.references[1].subdivision).toContain('(f), (h), (i), (j), (l)');
    expect(r.conduct).toContain('does not apply when §28.03(f), (h), (i), (j) or (l) governs');
    expect(r.penalty.startsWith(label)).toBe(true);
    expect(r.penalty).toContain('September 1, '+year);
    expect(r.penalty).toContain('Earlier law applies if any element occurred before that date');
    expect(refs.includes('PE:28.06')).toBe(!animal || verb==='tamper');
    expect(refs.includes('PE:6.04')).toBe(animal || verb==='tamper');
    expect(refs.includes('PW:63.001')).toBe(slug.endsWith('game'));
    expect(refs.includes('GV:437.001')).toBe(animal && verb!=='mark');
    for(const ref of ['PE:12.32','PE:30.05','PE:6.02','PE:2.03'])expect(refs.includes(ref)).toBe(home);
    if(verb==='tamper')expect(r.conduct).toContain('financial loss or substantial inconvenience');
    if(home){
      expect(r.conduct).toContain('at least $1,000 but under $300,000');
      expect(r.conduct).toContain('shown at trial');
      expect(r.conduct).toMatch(/^This grade requires damage to or destruction of a habitation during criminal trespass/);
      expect(r.conduct).toContain('That range alone does not establish the $1,000 minimum for this grade.');
      if(verb!=='damage')expect(r.conduct).toContain((verb==='mark'?'Markings':'Tampering')+' alone do not establish that damage or destruction.');
      expect(r.conduct).toContain(slug.endsWith('1')?'notice that entry was forbidden':'notice to depart and failing to do so');
      expect(r.references.find(v=>v.section==='30.05')?.subdivision?.split(',')[0]).toBe('(a)('+slug.at(-1)+')');
      expect(r.citation).toContain('§30.05(a)('+slug.at(-1)+')');
    }else if(animal){
      expect(r.conduct).toMatch(/^This grade requires that the person caused the death/);
      expect(r.conduct).toContain('at least one head of cattle or bison or at least one horse');
      expect(r.conduct).toContain(verb==='mark'?'names (a)(1) and (a)(2) only':'regular agricultural labor');
    }else{
      expect(r.conduct).toContain(slug.includes('production')?'production of':'containment of');
      expect(r.conduct).toContain('under $2,500');
      expect(r.conduct).toContain(slug.endsWith('game')?'not indigenous to Texas':'exotic livestock or exotic poultry');
    }
  }
});

it('keeps all three official acts identical to their earlier acquisitions with exact transition text',()=>{
  const docs=read('texas-mischief-residual-enactments.json').documents;
  const prior=read('texas-mischief-services-enactments.json').documents;
  expect(docs.map((d:any)=>d.id)).toEqual(['HB01396F','HB02817F','SB01333F']);
  for(const [i,d] of docs.entries()){
    expect(d).toEqual(prior.find((p:any)=>p.id===d.id));
    expect(sha(d.text)).toBe(d.textSha256);
    expect(d.text).toContain('any element');
    expect(d.text).toContain('September 1, '+[2015,2017,2025][i]);
    expect(d.text).toContain(['production or containment','regular agricultural labor','Section 30.05'][i]);
  }
});
