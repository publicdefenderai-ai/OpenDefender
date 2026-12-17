import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { expect, it } from 'vitest';
import rows from '../shared/texas-fraud-recruitment.json';
import evidence from '../scripts/data-review/output/texas-fraud-recruitment-evidence.json';
import comparison from '../scripts/data-review/output/texas-fraud-recruitment-comparison.json';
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
const docs=evidence as Record<string,(typeof evidence)['PE:32.441']>;

it('replays all 1119 bindings and refuses changed, omitted, reordered or substituted provisions',()=>{
  expect(rows.reduce((n,r)=>n+r.references.length,0)).toBe(1119);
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
    expect(replay(sources.map((s,i)=>i?s:{...s,section:'32.57'})).provisions).toHaveLength(0);
  }
  expect([...bound].sort()).toEqual(Object.keys(docs).sort());
});

it('preserves all 1240 prior manifest records, ninety holds and exact seed totals',()=>{
  const m=expandTexasManifest(read('tx-source-manifest.json'));
  expect(sha(JSON.stringify(m.catalogRecords.slice(0,1240)))).toBe('fffd8c1375b45daa730e9215a94f4a99f60970cab56f62823e16a5d7997bc328');
  expect(m.catalogRecords.slice(1240,1288).map(r=>r.chargeId)).toEqual(rows.map(r=>r.id));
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
  expect(comparison).toHaveLength(58);
  expect(comparison.filter(c=>!c.reusedFrom)).toHaveLength(20);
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

it('reconciles both 2025 sections and all seven 2015 thresholds with the specific enrolled acts',()=>{
  const acts=read('texas-fraud-recruitment-enactments.json').documents;
  expect(acts.map((a:any)=>a.id)).toEqual(['HB01396','HB00020','SB00016']);
  for (const [index,act] of acts.entries()){
    expect(sha(act.text)).toEqual(act.textSha256);
    expect(act.sourceUrl).toBe('https://capitol.texas.gov/tlodocs/'+(index===0?'84R':'892')+'/billtext/html/'+act.id+'F.htm');
    expect(act.text).not.toMatch(/font-family|empty-cells|<style|【/);
    expect(act.htmlSha256).toBe([
      'bd541832054e7b0c9a470b078b62aa3bfd1757c3cc8c13c26cd0bc7a3ea2417f',
      'fd5c8d49ecee3259edc9da5dfbae468c328573c7a44c0a68eccac7e97c4b80a4',
      '9c06c518abca3e1bc729a0be4459317101c7c559acb387a7220a12a6d1bc8e99'
    ][index]);
    const parts=new Map<string,string>();
    for(const span of act.spans){
      const part=act.text.slice(span.start,span.endExclusive);
      expect(part.startsWith('SECTION '+span.section+'. ')).toBe(true);
      expect(sha(part)).toBe(span.sha256);
      parts.set(span.section,part);
    }
    if(index===0){
      expect(parts.get('20')).toContain('Section 32.441(e)');
      const current=parts.get('20')!.replace(/^.*?follows: /,'').replace(/\s*\[[^\]]+\]/g,'');
      expect(current.startsWith('(e) An offense')).toBe(true);
      expect(docs['PE:32.441'].text).toContain(current+' Added by Acts');
      expect(parts.get('30')).toContain('any element of the offense occurred');
      expect(parts.get('31')).toContain('September 1, 2015');
    }else{
      const section=index===1?'32.61':'32.60';
      const target=parts.get(index===1?'3.03':'10')!;
      expect(target.slice(target.indexOf('Sec. '+section))).toBe(docs['PE:'+section].text.split(' Added by Acts')[0]);
      expect(docs['PE:'+section].effectiveDateStart).toBe('December 4, 2025');
      expect(parts.get(index===1?'5.01':'14')).toContain('91st day');
      if(index===1){
        expect(parts.get('3.04')).toContain('Section 31.03, Penal Code');
        expect(parts.get('3.04')).not.toContain('32.61');
        expect(parts.get('4.02')).toContain('cause of action');
      }else expect(parts.get('12')).toContain('any element of the offense was committed');
    }
  }
});

it('keeps the two recruitment roles, seven value bands, consent and exception scopes separate',()=>{
  const group=family('32.441');
  expect(group).toHaveLength(14);
  const bands=['under $100','$100 to under $750','$750 to under $2,500','$2,500 to under $30,000','$30,000 to under $150,000','$150,000 to under $300,000','$300,000 or more'];
  const grades=['Class C','Class B','Class A','State jail','Third-degree','Second-degree','First-degree'];
  for (const role of ['a','b']){
    const branch=group.filter(r=>r.code==='32.441('+role+')');
    expect(branch).toHaveLength(7);
    for(const [i,row] of branch.entries()){
      expect(row.references[1].subdivision).toBe('(e)('+(i+1)+')');
      expect(row.name).toContain(bands[i]);
      expect(row.penalty.startsWith(grades[i])).toBe(true);
      expect(row.category).toBe(i<3?'misdemeanor':'felony');
      for(const term of ['consent','second degree','adoptive','governing body','designee','intercollegiate athletics','Section 32.441(c)','§32.02(c)','Section 32.03'])expect(row.conduct).toContain(term);
      if(role==='a'){
        for(const term of ['solicited, accepted or agreed','60th day','contacted law enforcement','provided testimony or evidence','solicitation alone'])expect(row.conduct).toContain(term);
      }else{
        expect(row.conduct).toContain('whose acceptance would violate');
        expect(row.conduct).toContain('no separate mental state');
        expect(row.conduct).toContain('expressly covers only (a)');
      }
    }
  }
});

it('identifies the Class A prosecution provision by its own section',()=>{
  const rows = family('32.441').filter(row => row.penalty.includes('§12.44(a)'));
  expect(rows).toHaveLength(2);
  for (const row of rows) expect(row.penalty).toContain('§12.44(b)');
});

it('maps four real-property routes to two base and four supported enhanced grades while holding the unresolved combination',()=>{
  const group=family('32.60');
  expect(group).toHaveLength(24);
  for(const [i,sub] of ['(b)(1)','(b)(2)(A)','(b)(2)(B)(i)','(b)(2)(B)(ii)'].entries()){
    const branch=group.filter(r=>r.code==='32.60'+sub);
    expect(branch.map(r=>r.references[1].subdivision)).toEqual(['(c)(1)','(c)(1), (d)(1)(A)','(c)(1), (d)(1)(B)','(c)(1), (d)(1)(C)','(c)(1), (d)(2)','(c)(2)']);
    for(const [j,r] of branch.entries()){
      expect(r.penalty.startsWith(j===0?'Second-degree':'First-degree')).toBe(true);
      expect(r.conduct).toContain(j===5?'$300,000 or more':'under $300,000');
      expect(r.conduct).toContain('appraisal district');
      expect(r.conduct.includes('effective consent')).toBe(i!==0);
      expect(r.conduct.includes('public servant')).toBe(i>=2);
      expect(r.conduct).toContain(['materially false','sign or execute','show title','lien or claim'][i]);
      expect(r.conduct).toContain(['without a §32.60(d)','at least 65','disabled-individual','nonprofit organization','property was subject to an exemption','without a §32.60(d)'][j]);
      expect(r.penalty).toContain('tenth day after entry');
      expect(r.penalty).not.toMatch(/capital|life without parole/i);
    }
  }
  const ledger=JSON.parse(readFileSync('docs/state-completion/texas.json','utf8'));
  expect(ledger.substantiveOpenApplications.find((r:{id:string})=>r.id==='TX-H07').scope).toContain('§32.60(c)(2)');
  expect(docs['CR:42.0376'].text).not.toContain('32.60');
});

it('separates malicious solicitation from the missing-relative branch and the optional designation program',()=>{
  const group=family('32.61');
  expect(group).toHaveLength(10);
  for(const i of [1,2,3,4]){
    const branch=group.filter(r=>r.code==='32.61(b)('+i+')');
    expect(branch.map(r=>r.references[1].subdivision)).toEqual(i===4?['(e)']:['(c)(1)','(c)(2)','(d)']);
    for(const [j,r] of branch.entries()){
      expect(r.conduct).toContain('intent to defraud or harm');
      expect(r.conduct).toContain(['regardless of solicitation method','intending to keep','services would be free','believed missing'][i-1]);
      expect(r.penalty.startsWith(i===4?'First-degree':['Third-degree','Second-degree','First-degree'][j])).toBe(true);
      expect(r.penalty).toContain('separately allows civil claims');
      if(i!==4)expect(r.conduct).toContain('Simply lacking a designation is not fabrication');
      else expect(r.conduct).toContain('§20.01(3)');
    }
  }
});

it('retains all 48 exact IDs across categories, guidance and language fallbacks',()=>{
  expect(rows).toHaveLength(48);
  expect(new Set(rows.map(r=>r.name)).size).toBe(48);
  for(const r of rows){
    for(const group of ['Fraud Crimes','Fraud'])expect(chargeCategories[group]).toContain(r.id);
    for(const group of ['Property Crimes','Theft & Property'])expect(chargeCategories[group].includes(r.id)).toBe(r.code.startsWith('32.60'));
    expect(r.code).toBe(r.references[0].section+r.references[0].subdivision);
    expect(r.citation).toBe('Tex. Penal Code §'+r.code+'; '+r.references[1].subdivision);
    const saved={name:r.name,code:r.code,classification:r.category};
    expect(resolveGuidanceCharge({...saved,id:r.id},'TX')?.id).toBe(r.id);
    expect(resolveGuidanceCharge(saved,'Texas')).toBeUndefined();
    for(const lang of ['en','es','zh'])expect(getChargeExplanation(r.name,'TX',lang,r.id)).toMatchObject({
      plainSummary:r.conduct,degreeContext:r.penalty,untranslated:lang!=='en',translationDraft:false
    });
    expect(r.conduct+r.penalty).not.toMatch(/—|\s$/);
  }
});
