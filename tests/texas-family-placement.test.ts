import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { expect, it } from 'vitest';
import rows from '../shared/texas-family-placement.json';
import evidence from '../scripts/data-review/output/texas-family-placement-evidence.json';
import comparison from '../scripts/data-review/output/texas-family-placement-comparison.json';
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
const docs=evidence as Record<string,(typeof evidence)['PE:25.06']>;

it('replays all 770 bindings and refuses changed, omitted, reordered or substituted provisions',()=>{
  expect(rows.reduce((n,r)=>n+r.references.length,0)).toBe(770);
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

it('preserves all 1315 prior manifest records, ninety holds and exact seed totals',()=>{
  const m=expandTexasManifest(read('tx-source-manifest.json'));
  expect(sha(JSON.stringify(m.catalogRecords.slice(0,1315)))).toBe('8a9b1e953ef98d8c7b58afb6e0679e2620b85a8065cfe5d3f0a9e3614a77cbea');
  expect(m.catalogRecords.slice(1315,1359).map(r=>r.chargeId)).toEqual(rows.map(r=>r.id));
  const seed=buildTexasSourceDatabaseSeed(manifest);
  expect(manifest.catalogRecords).toHaveLength(1548);
  expect(seed.selectableChargeIds).toHaveLength(1458);
  expect(seed.sources).toHaveLength(573);
  expect(seed.snapshots).toHaveLength(20174);
  expect(seed.links).toHaveLength(20174);
  for(const row of rows)expect(seed.selectableChargeIds).toContain(row.id);
});

it('checks official comparison hashes, timestamps, source identity and retained objects',()=>{
  expect(comparison.map(c=>c.key).sort()).toEqual(Object.keys(docs).sort());
  expect(comparison).toHaveLength(46);
  expect(comparison.filter(c=>!c.reusedFrom)).toHaveLength(12);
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
  expect(rows).toHaveLength(44);
  expect(new Set(rows.map(r=>r.name)).size).toBe(44);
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

it('binds the final enactment sections and checks each transition separately',()=>{
  const acts=read('texas-family-placement-enactments.json').documents;
  expect(acts.map((a:any)=>a.id)).toEqual(['HB02014','HB01540','HB00834','SB01488']);
  for(const [i,a] of acts.entries()){
    expect(a.sourceUrl).toBe('https://capitol.texas.gov/tlodocs/'+['82R','87R','85R','85R'][i]+'/billtext/html/'+a.id+'F.htm');
    expect(sha(a.text)).toBe(a.textSha256);
    expect(a.htmlSha256).toBe(['a7cd4f52a8065cfd3551b86bd902f0206be6d938708724962a45a628028c24c2', '6fa0e5374b800747f6af3563c746fd7c47108f75adac680b169b4e570cc07c01', '573aba808649cad1aeac0603248d78a0b52f9b860c86bd28831dda3bbbd25f9d', '93f5b326538a4635b7ddbea69799962f40a94eff0d7ddd7ed51c528a32f8ab14'][i]);
    expect(a.textSha256).toBe(['d387408579e47bea521560c90057c56473c63baaa212d0e4a1a4d96ee709ba99', '9ffe73243598de715aec42646715cbfb8b1d676f2ba59817ba3cb9998cd6fe6c', 'd3830dcf866f093cd4ea747037d5018a4cb4303e0ef1bc3e95668adcd58b79e2', '61a05be2818b158207b9123657b05f7a10519c445de745c87d83b3286db13dcd'][i]);
    expect(a.spans.map((v:any)=>v.section)).toEqual([['4.01','5.01','5.02','5.04'],['52','53','63','65'],['1','3','4','5','6'],['22.056','25.001']][i]);
    const parts=a.spans.map((s:any)=>{
      const text=a.text.slice(s.start,s.endExclusive);
      expect(sha(text)).toBe(s.sha256);
      expect(text.startsWith('SECTION '+s.section+'. ')).toBe(true);
      return text;
    });
    expect(parts[0]).toContain(['25.08(c)','25.08(c)','162.026','25.10(a)'][i]);
    expect(parts.at(-1)).toContain('September 1, '+[2011,2021,2017,2017][i]);
    if(i<3)expect(parts[[1,2,3][i]]).toContain('any element');
    if(i===1){
      expect(parts[0]).toContain('43.021');
      expect(parts[1]).toContain('25.081(c)');
      expect(parts[1]).toContain('43.021');
    }
    if(i===2){
      expect(parts[1]).toContain('25.081');
      expect(parts[2]).toContain('25.09(a)');
      expect(parts[3]).toContain('25.09');
    }
    if(i===3)expect(parts[0]).toContain('1151.051');
  }
});

it('requires both age and circumstances for each runaway alternative with the correct notice defense',()=>{
  const group=family('25.06');
  expect(group).toHaveLength(3);
  group.forEach((r,i)=>{
    expect(r.code).toBe('25.06(a)(2)');
    expect(r.references[1].subdivision).toContain('(a)(1)');
    expect(r.references[1].subdivision).toContain(i===0?'(b),(c)(1)':'(b),(c)(2)');
    expect(r.conduct).toContain(['Texas Youth Council','substantial length of time','without intent to return'][i]);
    for(const part of ['knowingly harbored','criminally negligent','under 18','second degree','24 hours after discovering','reasonable doubt'])expect(r.conduct).toContain(part);
    expect(r.references.filter(v=>v.section.startsWith('573.'))).toHaveLength(4);
    expect(r.category).toBe('misdemeanor');
  });
});

it('matches each transfer alternative to the ordinary grade or one specific §25.08(c) target',()=>{
  const sales=family('25.08');
  expect(sales).toHaveLength(20);
  for(const [i,phrase] of ['delivery of the child','possession of the child by another','acquiring possession','maintaining possession'].entries()){
    const group=sales.filter(r=>r.conduct.includes(phrase));
    expect(group).toHaveLength(5);
    for(const [j,target] of ['', '20A.02','43.021','43.05','43.25'].entries()){
      const r=group[j];
      expect(r.code).toBe('25.08(a)('+(i<2?1:2)+')');
      expect(r.conduct.includes('whether or not in actual possession')).toBe(i<2);
      expect(r.conduct).toContain(i<2?'offered or agreed to accept':'offered or agreed to give');
      expect(r.references[1].subdivision).toContain('(b)(1)-(4)');
      expect(r.references.filter(v=>['20A.02','43.021','43.05','43.25'].includes(v.section)).map(v=>v.section)).toEqual(target?[target]:[]);
      expect(r.conduct).toContain(target?'under §'+target:'ordinary grade');
      expect(r.penalty).toMatch(target?/^Second-degree/:/^Third-degree/);
      for(const phrase of ['negate','beyond a reasonable doubt','pregnancy-related','September 1, 2021','any element'])expect(r.conduct).toContain(phrase);
    }
  }
});

it('limits prior grading to §25.09 and binds the two guardian definitions only to §25.10',()=>{
  const ads=family('25.09');
  expect(ads).toHaveLength(4);
  ads.forEach((r,i)=>{
    expect(r.code).toBe('25.09(a)');
    expect(r.category).toBe(i%2?'felony':'misdemeanor');
    expect(r.conduct).toContain(i<2?'for adoption':'for other permanent physical custody');
    expect(r.conduct).toContain('previous conviction under §25.09');
    expect(r.conduct).toContain('identified as such');
    expect(r.references.some(v=>v.section==='38.12'&&v.subdivision==='(d)')).toBe(true);
  });
  const wards=family('25.10');
  expect(wards).toHaveLength(3);
  wards.forEach((r,i)=>{
    expect(r.code).toBe('25.10(b)');
    expect(r.conduct).toContain('allegedly '+['took','retained','concealed'][i]);
    expect(r.penalty).toMatch(/^State jail felony/);
    expect(r.conduct).toContain('governmental entity');
    expect(r.conduct).toContain('Chapter 48');
    expect(r.references.filter(v=>v.code==='ES').map(v=>v.section)).toEqual(['1002.030','1151.051']);
  });
  expect(rows.filter(r=>r.references.some(v=>v.code==='ES'))).toEqual(wards);
});

it('keeps adopted-child transfer conduct, participation and six specific intent grounds separate',()=>{
  const transfers=family('25.081');
  expect(transfers).toHaveLength(14);
  for(const sub of ['(b)(1)','(b)(2)']){
    const group=transfers.filter(r=>r.code==='25.081'+sub);
    expect(group).toHaveLength(7);
    const targets=['20A.02','43.021','43.05','43.25','43.251','43.26'];
    for(const [i,r] of group.entries()){
      expect(r.references[1].subdivision).toBe('(c),(a)(1)-(2),(d)(1)-(5)');
      expect(r.references.filter(v=>targets.includes(v.section)).map(v=>v.section)).toEqual(i?[targets[i-1]]:[]);
      expect(r.conduct).toContain(i?'under §'+targets[i-1]:'ordinary grade');
      expect(r.conduct.includes('facilitated or participated')).toBe(sub==='(b)(2)');
      for(const phrase of ['legally adopted','under 18','permanent physical custody','court approval','with or by','long-standing','period for return','interstate','voluntary delivery','September 1, 2017','September 1, 2021'])expect(r.conduct,r.id).toContain(phrase);
      expect(r.penalty).toMatch(i?/^Second-degree/:/^Third-degree/);
    }
  }
  for(const r of rows)for(const v of r.references)expect(['offense','grading','penalty']).toContain(v.supportRole);
});

it('binds the successor agency, reporting duty and express knowledge requirement',()=>{
  const escape=family('25.06')[0];
  expect(escape.conduct).toContain('Texas Juvenile Justice Department (TJJD)');
  expect(escape.references).toContainEqual({code:'HR',section:'201.001',subdivision:'(a)(4),(b)(2)',supportRole:'grading'});
  expect(docs['HR:201.001'].text).toContain('the Texas Youth Commission means the department');
  for(const r of family('25.06'))expect(r.references[1].subdivision).toContain('(e)');
  for(const r of family('25.10')){
    expect(r.references.some(v=>v.section==='6.02' && v.subdivision==='(a)')).toBe(true);
    expect(r.conduct).not.toContain('recklessness');
  }
});

it('indexes the designated intent predicates in both sexual-offense filters',()=>{
  for(const group of ['Sexual Crimes','Sexual Offenses']){
    const selected=rows.filter(r=>chargeCategories[group].includes(r.id));
    expect(selected).toHaveLength(26);
    for(const r of rows){
      const expected=['trafficking','solicitation','compelling','performance','material'].some(target=>r.id.endsWith('-'+target));
      expect(selected.includes(r),r.id).toBe(expected);
    }
  }
});
