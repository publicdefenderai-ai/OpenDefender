import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { expect, it } from 'vitest';
import rows from '../shared/texas-mischief-services.json';
import evidence from '../scripts/data-review/output/texas-mischief-services-evidence.json';
import comparison from '../scripts/data-review/output/texas-mischief-services-comparison.json';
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

it('replays all 595 bindings and refuses changed, omitted, reordered or substituted provisions',()=>{
  expect(rows.reduce((n,r)=>n+r.references.length,0)).toBe(595);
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

it('preserves all 1509 prior manifest records, ninety holds and exact seed totals',()=>{
  const m=expandTexasManifest(read('tx-source-manifest.json'));
  expect(sha(JSON.stringify(m.catalogRecords.slice(0,1509)))).toBe('5d28a2170c66365d16aeb8edfbb71288a5e621149f4a987e3b58a2a1649f828c');
  expect(m.catalogRecords.slice(1509,1548).map(r=>r.chargeId)).toEqual(rows.map(r=>r.id));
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
  expect(comparison).toHaveLength(21);
  expect(comparison.every(c=>!!c.reusedFrom)).toBe(true);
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
  expect(rows).toHaveLength(39);
  expect(new Set(rows.map(r=>r.name)).size).toBe(39);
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

it('keeps thirteen grades and service applications distinct for all three conduct clauses',()=>{
  const cases=[
    ['inconvenience','(b)(1)(B)','Class C misdemeanor','substantial inconvenience to others'],
    ...['interrupt','divert'].map(action=>['water-'+action,'(b)(3)(B)','Class A misdemeanor','regardless of financial loss']),
    ...['flood','dam','communications','transport','gas','other'].map(id=>[id+'-interrupt','(b)(4)(D)(i)','State jail felony','under $30,000']),
    ...['communications','gas'].map(id=>[id+'-divert','(b)(4)(D)(ii)','State jail felony','under $30,000']),
    ['power-interrupt','(b)(5)(D)(i)','Third-degree felony','under $150,000'],
    ['power-divert','(b)(5)(D)(ii)','Third-degree felony','under $150,000']
  ];
  for(const [slug,grade,penalty,threshold] of cases){
    for(const [i,kind] of ['damage','tamper','mark'].entries()){
      const id='tx-pc-28-03-'+slug+'-'+kind;
      const item=rows.find(r=>r.id===id);
      expect(item,id).toBeDefined();
      const r=item!;
      expect(r.code).toBe('28.03(a)('+(i+1)+')');
      expect(r.citation).toBe('Tex. Penal Code §'+r.code+'; §28.03'+grade);
      expect(r.penalty.startsWith(penalty)).toBe(true);
      expect(r.conduct).toContain(threshold);
      expect(r.conduct).toContain('does not apply when §28.03(f), (h), (i), (j) or (l) governs');
      expect(r.references[1].subdivision).toContain('(f), (h), (i), (j), (l)');
      if(slug.startsWith('water'))expect(r.conduct).toContain('does not resolve a competing dollar or special grade');
      const refs=r.references.map(v=>v.section);
      const meter=kind==='tamper' && /^(water|communications|gas|power)-/.test(slug);
      expect(refs.includes('2.05')).toBe(meter);
      expect(r.conduct.includes('may but need not')).toBe(meter);
      expect(r.references[1].subdivision?.includes('(c)(1)-(3)')).toBe(meter);
      expect(refs.includes('28.06')).toBe(!slug.startsWith('water') || kind==='tamper');
      expect(r.conduct.includes('§28.06')).toBe(!slug.startsWith('water') || kind==='tamper');
      expect(r.conduct.includes('§28.03(d)')).toBe(!/^(flood|dam|inconvenience)/.test(slug));
      expect(r.penalty.includes('September 1, 2023')).toBe(/^(gas|power)-/.test(slug));
      expect(r.penalty.includes('September 1, 2017')).toBe(/^(flood|dam)-/.test(slug));
      if(slug.endsWith('-divert'))expect(r.conduct).toContain('diversion of');
      if(kind==='tamper')expect(r.conduct).toContain('financial loss or substantial inconvenience');
    }
  }
});

it('checks seven service-packet bills against section history and four special-property acts with one shared bill',()=>{
  const acts=read('texas-mischief-services-enactments.json').documents;
  const prior=read('texas-mischief-special-enactments.json').documents;
  expect(acts.map((a:any)=>a.id)).toEqual(['HB01396F','HB01257F','HB02817F','SB00705F','HB01833F','SB00766F','SB01333F']);
  expect(acts[0].text).toEqual(prior[0].text);
  const history=docs['PE:28.03'].text;
  const clauses=[
    ['H.B. 1396','5','September 1, 2015','(f), (h), and (j)'],
    ['H.B. 1257','1','September 1, 2017','flood control purposes'],
    ['H.B. 2817','2','September 1, 2017','regular agricultural labor'],
    ['S.B. 705','36','September 1, 2021','Section 28.03(i)'],
    ['H.B. 1833','1','September 1, 2023','property used for public power supply'],
    ['S.B. 766','50','September 1, 2025','Section 28.03(d)'],
    ['S.B. 1333','1','September 1, 2025','Section 30.05'],
    ['S.B. 516','1','September 1, 2021','access to an automated teller machine'],
    ['S.B. 224','2.01','May 29, 2023','attempted removal of a catalytic converter'],
    ['S.B. 1646','1.02','May 30, 2025','on or after September 1, 2025']
  ];
  for(const [i,act] of [...acts,...prior.slice(1)].entries()){
    const [name,section,date,phrase]=clauses[i];
    expect(history).toContain('('+name+'), Sec. '+section+', eff. '+date);
    expect(act.text).toContain(phrase);
    expect(sha(act.text)).toBe(act.textSha256);
    const parts=act.text.split('\n');
    expect(parts).toHaveLength(act.sections.length);
    act.sections.forEach((s:any,j:number)=>{
      expect(parts[j].startsWith('SECTION '+s.section+'. ')).toBe(true);
      expect(parts[j].length).toBe(s.endExclusive-s.start);
      expect(sha(parts[j])).toBe(s.sha256);
    });
  }
  for(const text of [acts[6].text,history]){
    expect(text).toContain('attempted removal of a catalytic converter');
    expect(text).toContain('property used for public power supply');
    expect(text).toContain('access to an automated teller machine');
  }
});
