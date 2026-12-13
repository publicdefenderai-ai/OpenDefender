import fs from 'node:fs';
import { gzipSync } from 'node:zlib';
import { it, expect } from 'vitest';
// @ts-ignore offline evidence
import { build, loadCaptures, reconcile, readAct } from '../scripts/data-review/texas-trafficking/review.mjs';
// @ts-ignore offline inventory
import { texasInventory } from '../scripts/source-monitor/ny-tx-inventory.mjs';

const dir='scripts/data-review/texas-trafficking/';
const packet=build();
const statutes=Object.fromEntries(Object.entries(packet.statutes).map(([k,v]:[string,any])=>[k,v.text]));
const provision=(id:string,target:string)=>packet.acts.find((a:any)=>a.id===id).provisions.find((p:any)=>p.target===target);

it('replays every pinned acquisition and rejects a substituted act, changed vote or missing published version',()=>{
  expect(packet).toEqual(JSON.parse(fs.readFileSync(dir+'comparison.json','utf8')));
  expect(()=>loadCaptures((f:string)=>f==='SB00955.html.gz'?gzipSync('wrong'):fs.readFileSync(dir+f))).toThrow('Raw source changed');
  const original=loadCaptures().SB00955;
  const changed=original.html.replace('May&#xA0;28,&#xA0;2025','May&#xA0;18,&#xA0;2025');
  expect(changed).not.toBe(original.html);
  expect(()=>readAct('SB00955',{...original,html:changed})).toThrow('vote');
  const reduced=statutes['20A.02'].replace('Text of subsection as reenacted','Removed');
  expect(()=>reconcile(packet.acts,{...statutes,'20A.02':reduced})).toThrow('both published versions');
  const wrongChapter=statutes['20A.02'].replace('and Ch. 250 (H.B. 1778)', 'and Ch. 251 (H.B. 1778)');
  expect(()=>reconcile(packet.acts,{...statutes,'20A.02':wrongChapter})).toThrow('identity changed');
  expect(()=>reconcile(packet.acts,{})).toThrow('section baseline');
  const altered=structuredClone(packet.acts);
  altered.find((a:any)=>a.id==='SB01212').provisions[1].enacted+=' altered';
  expect(()=>reconcile(altered,statutes)).toThrow('individually enrolled');
});

it('tracks all routes, the two predicate lists, derivative scopes and limited provisos',()=>{
  const rows=packet.rows;
  expect(rows.map((r:any)=>r.subdivision)).toEqual([1,2,3,4,5,6,7,8].map(n=>'20A.02(a)('+n+')'));
  expect(rows.map((r:any)=>r.via)).toEqual([null,'20A.02(a)(1)',null,'20A.02(a)(3)',null,'20A.02(a)(5)',null,'20A.02(a)(7)']);
  for(const r of rows){
    expect(r.mentalState).toContain('knowingly');
    if(r.via)expect(r.text).toContain('Subdivision '+r.via.slice(-3));
    expect(r.publicationReady).toBe(false);
  }
  expect(rows[2].predicates.map((p:any)=>p.section)).toEqual(['43.02','43.03','43.031','43.04','43.041','43.05']);
  expect(rows[6].predicates.map((p:any)=>p.section)).toEqual(['21.02','21.11','22.011','22.021','43.02','43.021','43.03','43.031','43.04','43.041','43.05','43.25','43.251','43.26']);
  expect(rows.filter((r:any)=>r.prostitutionLimitation).map((r:any)=>r.subdivision)).toEqual(['20A.02(a)(7)','20A.02(a)(8)']);
  expect(rows.filter((r:any)=>r.sameVictimLimit).map((r:any)=>r.subdivision)).toEqual(['20A.02(a)(7)']);
  expect(packet.continuous.text).toContain('30 or more days');
  expect(packet.continuous.text).toContain('two or more times');
  expect(packet.continuous.text).toContain('may not be charged with more than one count');
  expect(packet.continuous.text).toContain('less than 25 years');
  expect(packet.continuous.publicationReady).toBe(false);
});

it('distinguishes enactment dates, preserved text, strikeouts and different location language',()=>{
  expect(packet.acts.map((a:any)=>a.finalVote)).toEqual(['May 16, 2025','May 23, 2025','May 26, 2025','May 28, 2025']);
  for(const a of packet.acts)expect(a.transition).toMatch(/any element of the offense (?:occurred|was committed) before that date/);
  const b='20A.02(b)', location='20A.02(b-1)';
  expect(provision('SB01212',b).markup).toContain('<s>second degree.');
  expect(provision('SB01212',b).enacted).not.toContain('second degree');
  expect(provision('HB01778',b).enacted).toContain('second degree');
  expect(provision('SB00955',b).enacted).toContain('while the trafficked person was confined');
  expect(provision('SB00955',location).enacted).toContain('(H) a correctional facility');
  expect(provision('SB00955',location).enacted).not.toContain('school bus stop');
  expect(provision('HB01778',location).enacted).toContain('any part of the offense');
  expect(provision('HB01778',location).enacted).toContain('school bus stop');
  expect(provision('SB01212',location).enacted).not.toContain('school bus stop');
  expect(packet.versions.map((v:any)=>v.label)).toEqual(['(b)','(b)','(b-1)','(b-1)']);
  expect(packet.publicationReady).toBe(false);
});

it('retains the four act fingerprints and all comparison sources independently of eligibility',()=>{
  const inventory=texasInventory(),docs=loadCaptures();
  const direct=Array.from({length:8},(_,i)=>'20A.02(a)('+(i+1)+')');
  const continuous=[...'abcdef'].map(letter=>'20A.03('+letter+')');
  for(const act of packet.acts){
    const d=docs[act.id], entry=inventory.find((r:any)=>r.id==='TX:document:'+d.sourceUrl);
    expect(entry.rawHashes).toEqual([d.rawHtmlSha256]);
    expect(entry.dependents.filter((r:any)=>r.packet==='texas-trafficking').map((r:any)=>r.scope).sort())
      .toEqual([...new Set([...act.provisions.map((p:any)=>p.target),...direct,...continuous])].sort());
  }
  for(const d of Object.values(packet.statutes) as any[]){
    const source=inventory.find((r:any)=>r.id==='tx:'+d.code+':'+d.section);
    expect(source.versions.map((v:any)=>v.sha256)).toContain(d.sha256);
    expect(source.dependents.filter((r:any)=>r.packet==='texas-trafficking').every((r:any)=>r.id===null)).toBe(true);
    const scopes=source.dependents.filter((r:any)=>r.packet==='texas-trafficking').map((r:any)=>r.scope);
    expect(scopes.sort()).toEqual((d.section==='20A.03'?[...continuous]:[...direct,...continuous]).sort());
  }
});
