import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { texasInventory } from '../scripts/source-monitor/ny-tx-inventory.mjs';
import acts from '../scripts/data-review/output/texas-licensed-trespass-enactments.json';
import { expect, it } from 'vitest';
import rows from '../shared/texas-licensed-trespass.json';
import evidence from '../scripts/data-review/output/texas-licensed-trespass-evidence.json';
import comparison from '../scripts/data-review/output/texas-licensed-trespass-comparison.json';
import {getChargeById,chargeCategories} from '../shared/criminal-charges';
import {getChargeExplanation} from '../shared/charge-explanations';
import {resolveGuidanceCharge} from '../shared/guidance-charge-resolution';
import {buildTexasManifestRecord,buildTexasSourceDatabaseSeed} from '../server/data/texas-source-database-seed';
import {loadTexasAuthorityManifest} from '../server/data/texas-manifest-loader';
import {expandTexasManifest} from '../server/data/texas-manifest-format';

const sha=(s:string)=>createHash('sha256').update(s).digest('hex');
const read=(name:string)=>JSON.parse(readFileSync('scripts/data-review/output/'+name,'utf8'));
const manifest=loadTexasAuthorityManifest();
const docs=evidence as Record<string,(typeof evidence)['PE:30.06']>;

it('replays all 200 bindings and refuses changed, omitted, reordered or substituted provisions',()=>{
  expect(rows.reduce((n,r)=>n+r.references.length,0)).toBe(200);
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

it('preserves all 1575 prior manifest records, ninety holds and exact seed totals',()=>{
  const m=expandTexasManifest(read('tx-source-manifest.json'));
  expect(sha(JSON.stringify(m.catalogRecords.slice(0,1575)))).toBe('b167f05ddf56f8f5d41330b5ccd34e3683958cfdf04c56ac7d32f180b8263eb4');
  expect(m.catalogRecords.slice(1575,1583).map(r=>r.chargeId)).toEqual(rows.map(r=>r.id));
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
  expect(comparison).toHaveLength(31);
  expect(comparison.filter(c=>!c.reusedFrom).map(c=>[c.key,docs[c.key].title])).toEqual([
    ["PE:30.06", "TRESPASS BY LICENSE HOLDER WITH A CONCEALED HANDGUN."],
    ["PE:30.07", "TRESPASS BY LICENSE HOLDER WITH AN OPENLY CARRIED HANDGUN."],
    ["PE:46.03", "PLACES WEAPONS PROHIBITED."],
    ["GV:411.171", "DEFINITIONS."],
    ["GV:411.1711", "CERTAIN EXEMPTIONS FROM CONVICTIONS."],
    ["GV:411.172", "ELIGIBILITY."],
    ["GV:411.177", "ISSUANCE OR DENIAL OF LICENSE."],
    ["GV:411.187", "SUSPENSION OF LICENSE."],
    ["GV:411.186", "REVOCATION."],
    ["GV:411.180", "NOTIFICATION OF DENIAL, REVOCATION, OR SUSPENSION OF LICENSE; REVIEW."],
    ["GV:411.1883", "TRAINING COURSE FOR CERTAIN FIRST RESPONDERS."],
    ["GV:411.1884", "TRAINING COURSE FOR TACTICAL MEDICAL PROFESSIONALS."],
    ["LG:179.002", "APPLICABILITY OF CHAPTER."],
    ["PR:81.002", "DEFINITIONS."],
    ["PR:82.002", "APPLICABILITY."],
    ["PR:92.002", "APPLICATION."],
    ["PR:94.002", "APPLICABILITY."],
    ["OC:2155.101", "DEFINITION."],
    ["GV:419.021", "DEFINITIONS."]
  ]);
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

it('binds exact identities across four filters and guidance, with English fallbacks',()=>{
  expect(rows).toHaveLength(8);
  expect(new Set(rows.map(r=>r.name)).size).toBe(8);
  for(const r of rows){
    for(const group of ['Theft & Property','Property Crimes','Weapons','Weapons Crimes'])expect(chargeCategories[group]).toContain(r.id);
    expect(r.code).toBe(r.references[0].section+'(a)');
    expect(r.citation.startsWith('Tex. Penal Code §'+r.code+'(1)-(2), (b), ')).toBe(true);
    const saved={name:r.name,code:r.code,classification:r.category};
    expect(resolveGuidanceCharge({...saved,id:r.id},'TX')?.id).toBe(r.id);
    expect(resolveGuidanceCharge(saved,'Texas')).toBeUndefined();
    for(const lang of ['en','es','zh'])expect(getChargeExplanation(r.name,'TX',lang,r.id)).toMatchObject({
      plainSummary:r.conduct,degreeContext:r.penalty,untranslated:lang!=='en',translationDraft:false
    });
  }
});

it('keeps the two entry elements together and separates notice routes, defenses and Class A conditions',()=>{
  for(const section of ['30.06','30.07']){
    const open=section==='30.07';
    const input=docs['PE:'+section].text;
    expect(input).toContain('without effective consent; and (2) received notice');
    expect(input).toContain('after entering the property');
    expect(input).toContain('subsequently failed to depart');
    expect(input).toContain('not to exceed $200');
    for(const mode of ['oral','document','sign','remain']){
      const id='tx-pc-'+section.replace('.','-')+'-'+mode;
      const row=rows.find(r=>r.id===id);
      expect(row,id).toBeDefined();
      const {conduct,penalty,references,citation}=row!;
      expect(references[0]).toEqual({code:'PE',section,subdivision:'(a)(1)-(2)',supportRole:'offense'});
      const ref=(key:string)=>references.find(r=>r.code+':'+r.section===key);
      const detail=references[1];
      expect(detail).toMatchObject({code:'PE',section,supportRole:'grading'});
      expect(detail.subdivision).toContain(open?'(g-2), (h)':'(f-2), (g)');
      expect(detail.subdivision).toContain('(e), (e-1)-(e-4)');
      expect(conduct).toContain(open?'openly carried a handgun':'carried a concealed handgun');
      expect(conduct).toContain('without effective consent and received notice');
      expect(conduct).toContain('Prompt departure after personal oral notice is a defense under §'+section+(open?'(h)':'(g)'));
      expect(conduct.includes('holster alone is no defense')).toBe(open);
      expect(conduct).toContain('excepted unless §46.03');
      expect(conduct).toContain('unexpired training certificate');
      expect(penalty).toContain('September 1, 2025');
      expect(penalty).toContain('any element occurred before then');
      expect(ref('PE:46.03')?.subdivision).toBe('(a)-(a-4), (b), (c)(1), (c)(2), (c)(3), (c)(3-a), (c)(4), (c)(4-a), (c)(5), (d)-(f), (h)-(i)');
      expect(ref('LG:179.002')?.subdivision).toBe('(1)-(2)');
      expect(ref('GV:411.1884')?.subdivision).toBe('(a)-(d)');
      expect(ref('PE:2.02')).toBeDefined();
      expect(ref('PE:2.03')).toBeDefined();
      expect(citation).toContain(mode==='sign'?'(c)(3)(B), (d)':mode==='document'?'(c)(3)(A), (d)':'(b), (d)');
      if(mode==='sign'){
        expect(detail.subdivision).toContain('(c)(3)(A)-(B)');
        expect(conduct).toContain('English and Spanish in contrasting colors and block letters at least one inch high');
        expect(conduct.includes('at each entrance')).toBe(open);
        expect(input.includes('at each entrance')).toBe(open);
      }else if(mode==='document'){
        expect(detail.subdivision).toContain('(c)(3)(A)');
        expect(conduct).toContain('must use the exact');
      }else expect(detail.subdivision).not.toContain('(c)(3)');
      if(mode==='remain'){
        expect(conduct).toContain('personally received that spoken notice after entering the property and then failed to leave');
        expect(conduct).toContain('Written notice alone does not establish this grade');
        expect(penalty).toContain('Class A misdemeanor. Up to one year in jail, a fine up to $4,000 or both');
        expect(penalty).toContain('90 days if jail is imposed');
        expect(penalty).toContain('suspension until dismissal');
        expect(ref('PE:12.43')?.subdivision).toContain('(a)');
        expect(ref('GV:411.187')?.subdivision).toContain('(c)(3)');
        expect(ref('GV:411.186')?.subdivision).toBe('(a)(3)');
      }else{
        expect(conduct).toContain('excludes personal oral notice after entry followed by failure to leave');
        expect(penalty).toContain('Class C misdemeanor. Fine up to $200 under §'+section+'(d)');
        expect(ref('PE:12.21')).toBeUndefined();
        expect(ref('GV:411.187')).toBeUndefined();
      }
    }
  }
});

it('checks enrolled-act spans, version boundaries and monitor coverage for both sections',30_000,()=>{
  const inventory=texasInventory();
  const ids=rows.map(r=>r.id).sort();
  for(const key of Object.keys(docs)){
    const source=inventory.find((s:any)=>s.id==='tx:'+key);
    expect(source,key).toBeDefined();
    expect(source!.artifacts).toContain('scripts/data-review/output/tx-source-manifest.json');
    expect(source!.versions.some((v:any)=>v.sha256===docs[key].textSha256),key).toBe(true);
    const linked=source!.dependents.map((d:any)=>d.id).filter((id:string)=>ids.includes(id));
    expect([...new Set(linked)].sort(),key).toEqual(rows.filter(r=>r.references.some(v=>v.code+':'+v.section===key)).map(r=>r.id).sort());
  }
  expect(acts.documents.map(d=>d.id)).toEqual(['HB00910F','HB00435F','HB00302F','HB00121F','HB02112F','SB00550F','HB01927F','SB00020F','HB01069F','HB04595F','HB04995F']);
  for(const d of acts.documents){
    expect(sha(d.text)).toBe(d.textSha256);
    expect(d.htmlSha256).toMatch(/^[a-f0-9]{64}$/);
    const spans=d.text.split('\n');
    expect(spans).toHaveLength(d.sections.length);
    d.sections.forEach((s,i)=>{
      expect(sha(spans[i])).toBe(s.sha256);
      expect(s.endExclusive-s.start).toBe(spans[i].length);
      expect(spans[i].startsWith(d.id==='HB04595F'&&!i?'(18) Section 30.06':'SECTION '+s.section+'.')).toBe(true);
    });
    if(d.id!=='HB04595F')expect(d.text).toContain('any element');
    const item=inventory.find((s:any)=>s.id==='TX:document:'+d.sourceUrl)!;
    expect(item.dependents.filter((v:any)=>v.packet==='texas-licensed-trespass').map((v:any)=>v.id).sort()).toEqual(ids);
  }
  const text=(id:string)=>acts.documents.find(d=>d.id===id)!.text;
  expect(text('HB00910F')).toContain('January 1, 2016');
  expect(text('HB01927F')).toContain('September 1, 2021');
  expect(text('HB04995F')).toContain('September 1, 2025');
  for(const sub of ['(f-2)','(g-2)'])expect(text('HB04995F')).toContain(sub);
});

it('matches every table notice route to both carry citations',()=>{
  const table=readFileSync('docs/texas-licensed-trespass.md','utf8').split('\n')
    .filter(line=>/^\| (?:§30\.06|Same)/.test(line)).map(line=>line.split('|').map(cell=>cell.trim()));
  expect(table.map(c=>c[3])).toEqual(['oral','document','sign','remain']);
  expect(table[0][1]).toBe('§30.06(a) concealed or §30.07(a) open');
  for(const row of rows){
    const [,section,mode]=row.id.match(/^tx-pc-30-(06|07)-(\w+)$/)!;
    const cells=table.find(c=>c[3]===mode)!;
    const notice=cells[2].match(/^\(b\), (?:\(c\)\(3\)\([AB]\), )?\(d\)/)?.[0];
    expect(row.citation,row.id).toBe('Tex. Penal Code §30.'+section+'(a)(1)-(2), '+notice);
  }
});
