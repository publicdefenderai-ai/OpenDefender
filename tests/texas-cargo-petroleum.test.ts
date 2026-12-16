import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { expect, it } from 'vitest';
import rows from '../shared/texas-cargo-petroleum.json';
import evidence from '../scripts/data-review/output/texas-cargo-petroleum-evidence.json';
import comparison from '../scripts/data-review/output/texas-cargo-petroleum-comparison.json';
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
const docs=evidence as Record<string,(typeof evidence)['PE:31.17']>;

it('replays all 880 bindings and refuses changed, omitted, reordered or substituted provisions',()=>{
  expect(rows.reduce((n,r)=>n+r.references.length,0)).toBe(880);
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

it('preserves all 1408 prior manifest records, ninety holds and exact seed totals',()=>{
  const m=expandTexasManifest(read('tx-source-manifest.json'));
  expect(sha(JSON.stringify(m.catalogRecords.slice(0,1408)))).toBe('3892f7cb3452e204a7d079af394a1205097d37b00a432ea945db06d1406e5030');
  expect(m.catalogRecords.slice(1408,1456).map(r=>r.chargeId)).toEqual(rows.map(r=>r.id));
  const seed=buildTexasSourceDatabaseSeed(manifest);
  expect(manifest.catalogRecords).toHaveLength(1456);
  expect(seed.selectableChargeIds).toHaveLength(1366);
  expect(seed.sources).toHaveLength(558);
  expect(seed.snapshots).toHaveLength(18585);
  expect(seed.links).toHaveLength(18585);
  for(const row of rows)expect(seed.selectableChargeIds).toContain(row.id);
});

it('checks official comparison hashes, timestamps, source identity and retained objects',()=>{
  expect(comparison.map(c=>c.key).sort()).toEqual(Object.keys(docs).sort());
  expect(comparison).toHaveLength(31);
  expect(Object.fromEntries(comparison.filter(c=>!c.reusedFrom).map(c=>[c.key,docs[c.key].title]))).toEqual({
    'PE:31.17':'UNAUTHORIZED ACQUISITION OR TRANSFER OF CERTAIN FINANCIAL INFORMATION.',
    'PE:31.18':'CARGO THEFT.',
    'PE:31.19':'THEFT OF PETROLEUM PRODUCT OR OIL AND GAS EQUIPMENT.',
    'BC:7.102':'DEFINITIONS AND INDEX OF DEFINITIONS.'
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
  expect(rows).toHaveLength(48);
  expect(new Set(rows.map(r=>r.name)).size).toBe(48);
  for(const r of rows){
    for(const group of ['Theft Crimes','Property Crimes'])expect(chargeCategories[group]).toContain(r.id);
    expect(r.code).toBe(r.references[0].section+r.references[0].subdivision);
    expect(r.citation).toBe('Tex. Penal Code §'+r.code+'; §'+r.references[1].section+r.references[1].subdivision.split(',')[0]+(r.id.endsWith('-lead')?'; §31.18(e)':''));
    const saved={name:r.name,code:r.code,classification:r.category};
    expect(resolveGuidanceCharge({...saved,id:r.id},'TX')?.id).toBe(r.id);
    expect(resolveGuidanceCharge(saved,'Texas')).toBeUndefined();
    for(const lang of ['en','es','zh'])expect(getChargeExplanation(r.name,'TX',lang,r.id)).toMatchObject({
      plainSummary:r.conduct,degreeContext:r.penalty,untranslated:lang!=='en',translationDraft:false
    });
  }
});


it('pins the five enrolled acts, their selected spans and effective dates',()=>{
  const acts=read('texas-cargo-petroleum-enactments.json').documents;
  expect(sha(JSON.stringify(acts))).toBe('31ca09abbbaf3053b3cb5b8d7fe40412cf1e838e184f5b4248e52d1895a0479b');
  const expected=[
    ['82R','HB01215','1,4','2011'], ['84R','SB01828','3,4','2015'],
    ['85R','SB01488','15.001,25.001','2017'], ['85R','SB01871','1,2','2017'],
    ['89R','SB01806','4,6,8,9','2025']
  ];
  expect(acts).toHaveLength(expected.length);
  for(const [i,[session,id,sections,year]] of expected.entries()){
    const act=acts[i];
    expect(act.sourceUrl).toBe('https://capitol.texas.gov/tlodocs/'+session+'/billtext/html/'+id+'F.htm');
    expect(sha(act.text)).toBe(act.textSha256);
    const spans=act.text.split('\n');
    expect(spans).toHaveLength(sections.split(',').length);
    expect(act.sections).toHaveLength(spans.length);
    for(const [j,number] of sections.split(',').entries()){
      const {section,start,end}=act.sections[j];
      expect(section).toBe(number);
      expect(spans[j].startsWith('SECTION '+number+'. ')).toBe(true);
      expect(end-start).toBe(spans[j].length);
    }
    expect(spans.at(-1)).toContain('September 1, '+year);
  }
  expect(acts[2].text).toContain('Subdivision (1) [Subsection (b)(1)]');
  expect(acts[4].text).toContain('if any element of the offense was committed before that date');
  expect(acts[4].text).toContain('if any portion of the property was seized before that date');
});

it('separates device acquisition from transfer and binds the information definitions',()=>{
  const info=family('31.17');
  expect(info.map(r=>r.code)).toEqual(['31.17(b)(1)','31.17(b)(2)']);
  for(const [i,r] of info.entries()){
    expect(r.penalty.startsWith(i?'Class A misdemeanor':'Class B misdemeanor')).toBe(true);
    expect(r.conduct).toContain('September 1, 2011');
    expect(r.conduct).toContain('known they were not entitled');
    expect(r.references.map(v=>v.section)).toEqual(expect.arrayContaining(['3.104','32.31',i?'12.21':'12.22']));
  }
  expect(info[1].references[1].subdivision).toContain('(b)(1)');
  expect(info[1].conduct).toContain('third party');
});

it('applies the cargo role increase only in the first three bands for each conduct subdivision',()=>{
  const grades=['State jail','Third-degree','Second-degree','First-degree'];
  const amounts=['$1,500 to under $10,000','$10,000 to under $100,000','$100,000 to under $200,000','$200,000 or more'];
  expect(family('31.18')).toHaveLength(28);
  for(const sub of ['(b)(1)(A)','(b)(1)(B)','(b)(2)(A)','(b)(2)(B)']){
    const group=family('31.18').filter(r=>r.code==='31.18'+sub);
    expect(group).toHaveLength(7);
    for(const [i,amount] of amounts.entries()){
      const band=group.filter(r=>r.references[1].subdivision?.startsWith('(c)('+(i+1)+'),'));
      expect(band).toHaveLength(i===3?1:2);
      for(const [j,r] of band.entries()){
        expect(r.conduct).toContain(amount);
        expect(r.penalty.startsWith(grades[i+j]+' felony')).toBe(true);
        expect(r.citation.includes('§31.18(e)')).toBe(j===1);
        expect(r.references[1].subdivision).toContain('(d),(e),(f)(1)-(3)');
        expect(r.conduct).toContain('vehicle stolen or damaged');
        expect(r.conduct).toContain('does not establish the $1,500 cargo threshold');
        expect(r.conduct).toContain('September 1, 2015');
        expect(r.conduct).toContain('September 1, 2017');
        if(sub.startsWith('(b)(2)')){
          expect(r.references[1].subdivision).toContain('(b)(1)(A)-(B)');
          expect(r.conduct).toContain('With intent to');
        }
      }
    }
  }
});

it('separates petroleum and equipment grades, mental states and the any-element transition',()=>{
  expect(family('31.19')).toHaveLength(18);
  for(const sub of ['(b)(1)(A)','(b)(1)(B)','(b)(2)','(b)(3)','(b)(4)','(b-1)']){
    const equipment=sub==='(b-1)';
    const specific=equipment||sub.startsWith('(b)(1)');
    const group=family('31.19').filter(r=>r.code==='31.19'+sub);
    expect(group).toHaveLength(3);
    for(const [i,r] of group.entries()){
      expect(r.citation.endsWith('§31.19'+(equipment?'(e)':'(d)')+'('+(i+1)+')')).toBe(true);
      expect(r.conduct).toContain('appropriated must be '+['under $10,000','$10,000 to under $100,000','$100,000 or more'][i]);
      expect(r.name).toContain('Sept. 1, 2025 law');
      expect(r.penalty.startsWith('If any element occurred before September 1, 2025, earlier law governs.')).toBe(true);
      const [prior,current]=r.penalty.split(' Only if all elements occurred on or after September 1, 2025, the following ranges apply. ');
      expect(current.startsWith(['Third','Second','First'][i]+'-degree felony')).toBe(true);
      if(sub.startsWith('(b)(1)')){
        expect(prior).toContain('former §31.19(b)'+(sub.endsWith('(A)')?'(1)':'(2)'));
        expect(prior).toContain('former §31.19(d)('+(i+1)+')');
        expect(prior).toContain(['state jail felony with 180 days to two years','third-degree felony with two to ten years','$100,000 to under $300,000 was ordinarily a second-degree felony with two to twenty years'][i]);
        if(i===2)expect(prior).toContain('former §31.19(d)(4), $300,000 or more was a first-degree felony with life or five to 99 years');
        expect(r.references.map(v=>v.section)).toContain(['12.35','12.34','12.33'][i]);
      } else {
        expect(prior).toContain('No earlier grade under this branch applies');
        expect(prior).not.toContain('felony');
      }
      expect(r.conduct.includes('intending to deprive')).toBe(specific);
      expect(r.references.some(v=>v.section==='6.02')).toBe(!specific);
      expect(r.conduct).toContain('but not both');
      expect(r.conduct).toContain('September 1, 2017');
      expect(r.conduct).toContain('September 1, 2025. Earlier law governs if any element occurred before that date.');
    }
  }
});

it('keeps Chapter 31 primary and dependency-only sections in sync with the local manifest',()=>{
  const ledger=JSON.parse(readFileSync('docs/state-completion/texas.json','utf8'));
  const chapter=ledger.penalChapters.find((c:any)=>c.chapter==='CHAPTER 31. THEFT');
  const sections=manifest.catalogRecords.flatMap(r=>r.provisions).filter(v=>v.lawId==='PE'&&v.section.startsWith('31.'));
  const primaries=new Set(sections.filter(p=>p.supportRole==='offense').map(p=>p.section));
  expect(chapter.primaryOffenseSections).toEqual([...primaries].sort());
  expect(chapter.dependencyOnlySections).toEqual([...new Set(sections.map(p=>p.section).filter(s=>!primaries.has(s)))].sort());
  const universe=[...chapter.primaryOffenseSections,...chapter.noPrimaryOffenseBinding];
  expect(new Set(universe).size).toBe(chapter.uniqueSectionNumbers);
  expect(universe).toHaveLength(chapter.uniqueSectionNumbers);
  for(const section of chapter.unmappedOffenseTextCandidates)expect(chapter.noPrimaryOffenseBinding).toContain(section);
});
