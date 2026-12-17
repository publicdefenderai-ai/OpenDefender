import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { expect, it } from 'vitest';
import rows from '../shared/texas-converters-metals.json';
import evidence from '../scripts/data-review/output/texas-converters-metals-evidence.json';
import comparison from '../scripts/data-review/output/texas-converters-metals-comparison.json';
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
const docs=evidence as Record<string,(typeof evidence)['PE:31.21']>;

it('replays all 381 bindings and refuses changed, omitted, reordered or substituted provisions',()=>{
  expect(rows.reduce((n,r)=>n+r.references.length,0)).toBe(381);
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

it('preserves all 1456 prior manifest records, ninety holds and exact seed totals',()=>{
  const m=expandTexasManifest(read('tx-source-manifest.json'));
  expect(sha(JSON.stringify(m.catalogRecords.slice(0,1456)))).toBe('5735debe65772ccbff3e8bee459cf5f8c560698f53bc526858891f07fdcc3e84');
  expect(m.catalogRecords.slice(1456,1474).map(r=>r.chargeId)).toEqual(rows.map(r=>r.id));
  const seed=buildTexasSourceDatabaseSeed(manifest);
  expect(manifest.catalogRecords).toHaveLength(1583);
  expect(seed.selectableChargeIds).toHaveLength(1493);
  expect(seed.sources).toHaveLength(593);
  expect(seed.snapshots).toHaveLength(20854);
  expect(seed.links).toHaveLength(20854);
  for(const row of rows)expect(seed.selectableChargeIds).toContain(row.id);
});

it('checks official comparison hashes, timestamps, source identity and retained objects',()=>{
  expect(comparison.map(c=>c.key).sort()).toEqual(Object.keys(docs).sort());
  expect(comparison).toHaveLength(36);
  expect(Object.fromEntries(comparison.filter(c=>!c.reusedFrom).map(c=>[c.key,docs[c.key].title]))).toEqual({
    'PE:31.21':'UNAUTHORIZED POSSESSION OF CATALYTIC CONVERTER.',
    'PE:31.22':'UNAUTHORIZED POSSESSION OF CERTAIN COPPER OR BRASS MATERIAL.',
    'PE:71.02':'ENGAGING IN ORGANIZED CRIMINAL ACTIVITY.',
    'PE:71.021':'VIOLATION OF COURT ORDER ENJOINING ORGANIZED CRIMINAL ACTIVITY.',
    'PE:71.022':'COERCING, INDUCING, OR SOLICITING MEMBERSHIP IN A CRIMINAL STREET GANG OR FOREIGN TERRORIST ORGANIZATION.',
    'PE:71.023':'DIRECTING ACTIVITIES OF CRIMINAL STREET GANGS OR FOREIGN TERRORIST ORGANIZATIONS.',
    'OC:1956.001':'DEFINITIONS.',
    'OC:1956.123':'LIMITATION ON PURCHASING OR OTHERWISE ACQUIRING CATALYTIC CONVERTERS.',
    'OC:1956.021':'REGISTRATION REQUIRED.',
    'TN:601.002':'DEFINITIONS.'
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


it('ties each converter finding to the business or vehicle-owner presumption and the correct grade',()=>{
  const group=family('31.21');
  expect(group.map(r=>r.citation)).toEqual(['(d)','(e)(1)','(e)(2)','(e)(2)','(e)(3)']
    .map(s=>'Tex. Penal Code §31.21(a); §31.21'+s));
  for(const [i,r] of group.entries()){
    expect(r.penalty.startsWith(i?'Third-degree':'State jail')).toBe(true);
    expect(r.references.map(b=>b.section)).toEqual(expect.arrayContaining(['2.05','601.002','1956.123','6.01']));
    expect(r.conduct).toContain('defeats the business presumption');
    expect(r.conduct).toContain('May 29, 2023');
  }
  expect(group[2].references.some(r=>r.section==='28.03')).toBe(true);
  expect(group[3].references.some(r=>r.section==='31.03')).toBe(true);
});

it('keeps individual metal predicates separate from the two statutory material classes',()=>{
  const group=family('31.22');
  const grades:Record<string,string>={
    ordinary:'(e)',facility:'(f)(1)',prior:'(f)(2)(A)',
    'prior-mischief':'(f)(2)(B)(i)','prior-theft':'(f)(2)(B)(i)',
    'prior-conspiracy-mischief':'(f)(2)(B)(ii)','prior-conspiracy-theft':'(f)(2)(B)(ii)',
    'prior-chapter':'(f)(2)(B)(iii)','conspiracy-mischief':'(f)(2)(C)(i)',
    'conspiracy-theft':'(f)(2)(C)(i)','conspiracy-chapter':'(f)(2)(C)(i)',
    chapter:'(f)(2)(C)(ii)',firearm:'(f)(2)(D)'
  };
  expect(group).toHaveLength(Object.keys(grades).length);
  for(const [suffix,grade] of Object.entries(grades)){
    const r=group.find(x=>x.id==='tx-pc-31-22-'+suffix)!;
    expect(r,suffix).toBeDefined();
    expect(r.citation).toBe('Tex. Penal Code §31.22(b); §31.22'+grade);
    expect(r.penalty.startsWith(suffix==='ordinary'?'State jail':'Third-degree')).toBe(true);
    expect(r.references.find(b=>b.section==='1956.001')?.subdivision).toBe('(4)(A)-(B),(7)');
    expect(r.conduct).toContain('possession (lawful or not), or has a greater right to possession');
    expect(r.references.find(b=>b.section==='1.07')?.subdivision).toContain('(a)(35)');
    expect(r.conduct).toContain('category (C) alone is insufficient');
    expect(r.conduct).toContain('May 30, 2025');
    expect(r.conduct).toContain('no element occurred before September 1, 2025');
    const keys=r.references.map(b=>b.section);
    expect(keys.includes('2.05')).toBe(false);
    expect(keys.includes('15.02')).toBe(suffix.includes('conspiracy'));
    expect(keys.includes('28.03')).toBe(suffix.endsWith('mischief'));
    expect(keys.includes('31.03')).toBe(suffix.endsWith('theft'));
    expect(keys.includes('46.01')).toBe(suffix==='firearm');
    if(suffix.endsWith('chapter'))expect(keys).toEqual(expect.arrayContaining(['71.01','71.02','71.021','71.022','71.023']));
    if(suffix==='facility')expect(r.conduct).toContain('Section 31.01(15) as added by S.B. 1646');
  }
});

it('preserves both enrolled acts, the separate application clause and same-number definition boundary',()=>{
  const acts=read('texas-converters-metals-enactments.json').documents;
  expect(sha(JSON.stringify(acts))).toBe('573ed8033a5dcba85f28754bc0189c1d33c591a513b558080c39077a78845dcf');
  for(const [i,act] of acts.entries()){
    expect(sha(act.text)).toBe(act.textSha256);
    const pieces=act.text.split('\n');
    const sections=i?['1.03','1.05','1.06','2.01','3.03','3.04']:['2.04','4.05','6.01'];
    expect(pieces).toHaveLength(sections.length);
    for(const [j,no] of sections.entries()){
      const {start,end,section}=act.sections[j];
      expect(section).toBe(no);
      expect(pieces[j].startsWith('SECTION '+no+'. ')).toBe(true);
      expect(end-start).toBe(pieces[j].length);
    }
    const law=docs[i?'PE:31.22':'PE:31.21'].text.split(' Added by Acts')[0];
    expect(pieces[i?1:0]).toContain(law);
  }
  expect(acts[0].text).toContain('Sections 28.03, 31.03, and 71.02');
  expect(acts[1].text).toContain('only to an offense committed on or after September 1, 2025');
  expect(acts[1].text).toContain('if any element of the offense occurred before that date');
  expect(acts[1].text).toContain('(15) "Critical infrastructure facility"');
  expect(acts[1].text).not.toContain('(15) "Merchant"');
});
