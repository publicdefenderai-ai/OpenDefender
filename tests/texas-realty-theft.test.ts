import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { expect, it } from 'vitest';
import rows from '../shared/texas-realty-theft.json';
import evidence from '../scripts/data-review/output/texas-realty-theft-evidence.json';
import comparison from '../scripts/data-review/output/texas-realty-theft-comparison.json';
import {getChargeById,chargeCategories} from '../shared/criminal-charges';
import {getChargeExplanation} from '../shared/charge-explanations';
import {resolveGuidanceCharge} from '../shared/guidance-charge-resolution';
import {buildTexasManifestRecord,buildTexasSourceDatabaseSeed} from '../server/data/texas-source-database-seed';
import {loadTexasAuthorityManifest} from '../server/data/texas-manifest-loader';
import {expandTexasManifest} from '../server/data/texas-manifest-format';

const sha=(s:string)=>createHash('sha256').update(s).digest('hex');
const read=(name:string)=>JSON.parse(readFileSync('scripts/data-review/output/'+name,'utf8'));
const manifest=loadTexasAuthorityManifest();
const docs=evidence as Record<string,(typeof evidence)['PE:31.23']>;

it('replays all 314 bindings and refuses changed, omitted, reordered or substituted provisions',()=>{
  expect(rows.reduce((n,r)=>n+r.references.length,0)).toBe(314);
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

it('preserves all 1474 prior manifest records, ninety holds and exact seed totals',()=>{
  const m=expandTexasManifest(read('tx-source-manifest.json'));
  expect(sha(JSON.stringify(m.catalogRecords.slice(0,1474)))).toBe('9e69a127c0a1f63cd8d00e1fae5629197c037a3b80adc14d352d64c7239f1347');
  expect(m.catalogRecords.slice(1474,1491).map(r=>r.chargeId)).toEqual(rows.map(r=>r.id));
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
  expect(Object.fromEntries(comparison.filter(c=>!c.reusedFrom).map(c=>[c.key,docs[c.key].title]))).toEqual({
    'PE:31.23':'REAL PROPERTY THEFT.',
    'PR:12.019':'AFFIDAVIT OF AUTHORITY TO TRANSFER.'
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
  expect(rows).toHaveLength(17);
  expect(new Set(rows.map(r=>r.name)).size).toBe(17);
  for(const r of rows){
    for(const group of ['Theft Crimes','Property Crimes'])expect(chargeCategories[group]).toContain(r.id);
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

it('limits the art. 42.0376(c) claim offset to the owner owed restitution under (a)(1)',()=>{
  const property=rows.filter(row=>row.code==='31.23(b)(1)');
  expect(property).toHaveLength(6);
  for(const row of rows){
    expect(row.penalty).not.toContain('payments to the recipient');
    expect(row.penalty.includes('payments to the owner (the person owed restitution) for a claim based on this conduct reduce that part.')).toBe(property.includes(row));
  }
});

it('binds the conduct, valuation, trial findings and restitution to each route',()=>{
  const paths=[
    ['(b)(1)','(c)(1)','under $300,000',2],['(b)(1)','(c)(2)','$300,000 or more',1],
    ['(b)(2)','(d)(1)','under $30,000',3],['(b)(2)','(d)(2)','$30,000 to under $150,000',2],
    ['(b)(2)','(d)(3)','$150,000 or more',1]
  ] as const;
  const factors=['','(e)(1)(A)','(e)(1)(B)','(e)(1)(C)','(e)(2)'];
  for (const [branch,grade,value,normal] of paths) {
    const group=rows.filter(r=>r.code==='31.23'+branch && r.references[1].subdivision?.startsWith(grade));
    expect(group.map(r=>r.citation)).toEqual(factors.slice(0,normal===1?1:5).map(f=>
      'Tex. Penal Code §31.23'+branch+'; §31.23'+grade+(f?'; §31.23'+f:'')));
    for(const [index,r] of group.entries()){
      expect(r.conduct).toContain(value);
      expect(r.name).toContain(value);
      const property=branch==='(b)(1)';
      expect(r.conduct.includes('appraisal district roll')).toBe(property);
      expect(r.conduct.includes('value of the benefit received')).toBe(!property);
      expect(r.penalty).toContain(property?'(a)(1) generally':'(a)(2) covers');
      expect(r.penalty).toContain('December 4, 2025');
      expect(r.penalty).toContain('Earlier law governs');
      expect(r.references[1].subdivision).toContain(factors[index]||grade);
      expect(r.references[1].subdivision?.includes('(f)')).toBe(property);
      expect(r.references.some(b=>b.section==='1355.001')).toBe(index===2);
      expect(r.references.find(b=>b.section==='42.0376')?.subdivision).toBe('(a)-(c)');
      const degree=normal-Number(index>0);
      expect(r.penalty.startsWith(['','First-degree','Second-degree','Third-degree'][degree])).toBe(true);
      expect(r.references.some(b=>b.section==='12.3'+(degree+1))).toBe(true);
      if(!index)expect(r.conduct).toContain('No §31.23(e) finding');
    }
  }
});

it('checks all six enrolled spans and compares the offense with the codified text',()=>{
  const [act]=read('texas-realty-theft-enactments.json').documents;
  expect(act.sourceUrl).toBe('https://capitol.texas.gov/tlodocs/892/billtext/html/SB00016F.htm');
  expect(sha(act.text)).toBe(act.textSha256);
  const parent=read('texas-fraud-recruitment-enactments.json').documents.find((a:any)=>a.sourceUrl===act.sourceUrl);
  expect(act.htmlSha256).toBe(parent.htmlSha256);
  expect(act.text).toBe(parent.text);
  expect(act.spans.map((s:any)=>s.section)).toEqual(['2','3','8','9','12','14']);
  const parts=act.spans.map((s:any)=>{
    const text=act.text.slice(s.start,s.endExclusive);
    expect(sha(text)).toBe(s.sha256);
    expect(text.startsWith('SECTION '+s.section+'.')).toBe(true);
    return text;
  });
  expect(parts[1]).toContain('Art. 42.0376.');
  expect(parts[3].slice(parts[3].indexOf('Sec. 31.23.'))).toBe(docs['PE:31.23'].text.split(' Added by Acts')[0]);
  expect(parts[4]).toContain('any element');
  expect(parts[5]).toContain('91st day');
  expect(docs['PE:31.23'].effectiveDateStart).toBe('December 4, 2025');
});
