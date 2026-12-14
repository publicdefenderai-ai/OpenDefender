import fs from 'node:fs';
import {expect,it} from 'vitest';
// @ts-ignore offline evidence
import {build,opinion,profiles} from '../scripts/data-review/texas-trafficking/application.mjs';
// @ts-ignore offline inventory
import {texasInventory} from '../scripts/source-monitor/ny-tx-inventory.mjs';
// @ts-ignore source policy
import {allowedUrl} from '../scripts/source-monitor/ny-tx-compare.mjs';

const dir='scripts/data-review/texas-trafficking/';
const packet=build();
const comparison=JSON.parse(fs.readFileSync(dir+'comparison.json','utf8'));
const direct=Array.from({length:8},(_,i)=>'20A.02(a)('+(i+1)+')');
const continuous=Array.from('abcdef',m=>'20A.03('+m+')');

it('replays the held crosswalk and rejects a substituted judicial capture or version',()=>{
  expect(packet).toEqual(JSON.parse(fs.readFileSync(dir+'applications.json','utf8')));
  expect(()=>opinion(Buffer.from('changed'))).toThrow('Young capture');
  expect(packet.judicialMethod.excerpt).toContain('irreconcilable');
  const changed=structuredClone(comparison.versions);
  changed[2].text=changed[3].text;
  expect(()=>profiles(changed)).toThrow('hash');
  expect(()=>profiles([...comparison.versions].reverse())).toThrow('Grade profile');
});

it('each clause chain reconstructs the complete published text and keeps school vehicles outside the radius list',()=>{
  const {tiered,flat,facility,school}=packet.rules;
  for(const [i,v] of [tiered,flat,facility,school].entries()){
    expect(Object.values(v.rules).join(' ')).toBe(comparison.versions[i].text);
  }
  expect(tiered.rules['20A.02(b)(4)(D)']).toContain('while the trafficked person was confined');
  expect(facility.rules['20A.02(b-1)(1)(H)']).toContain('correctional facility');
  expect(school.rules['20A.02(b-1)(1)(H)']).toBeUndefined();
  expect(school.rules['20A.02(b-1)(1)(A)']).toContain('pick-up or drop-off');
  expect(school.rules['20A.02(b-1)(3)']).toContain('transportation vehicle');
  expect(facility.rules['20A.02(b-1)(3)']).toBeUndefined();
});

it('ties every direct row to both published pairs and to the originating predicate paragraphs',()=>{
  expect(packet.rows.map((r:any)=>r.subdivision)).toEqual(direct);
  for(const [i,r] of packet.rows.entries()){
    expect(r.publicationReady).toBe(false);
    expect(r.holds).toContain('combined_amendment_scope');
    expect(r.subjectToSpecialRange).toEqual(['facility','school']);
    expect(r.flat.firstDegree).toBe('12.32');
    if(i<4){
      expect(r.tiered.default).toBe('12.33');
      expect(r.tiered.firstDegreeIf).toHaveLength(6);
      for(const rule of r.tiered.firstDegreeIf) expect(packet.rules.tiered.rules[rule]).toBeTruthy();
    } else {
      expect(r.tiered.firstDegreeUnder).toBe('20A.02(b)(1)');
      expect(r.dependencies).not.toContain('tx:PE:12.33');
    }
    expect(r.predicates).toHaveLength([0,0,6,6,0,0,14,14][i]);
    for(const p of r.predicates){
      expect(p.subdivision.startsWith(direct[i-i%2]+'(')).toBe(true);
      expect(r.dependencies).toContain('tx:'+p.section);
    }
  }
  expect(packet.rows[6].sameVictimLimit).toContain('(7)(A)');
  expect(packet.rows[7].sameVictimLimit).toBeNull();
});

it('keeps the continuous offense, count, jury, punishment and defense limitations separate',()=>{
  const c=packet.continuous;
  expect(c.publicationReady).toBe(false);
  expect(c.conductOnly).toEqual(direct);
  expect(c.directLocationsRequired).toBe(false);
  expect(Object.keys(c.clauses)).toEqual(continuous);
  expect(c.clauses[c.punishment]).toContain('25 years');
  expect(c.defenseRestrictionOnlyOnAllegedProstitutionFacts).toEqual(direct.slice(6));
  expect(comparison.continuous.text.endsWith(Object.values(c.clauses).join(' '))).toBe(true);
});

it('routes changed authorities back to held subdivisions without expanding court access',()=>{
  const sources=texasInventory();
  const url=packet.judicialMethod.url;
  expect(allowedUrl(url)).toBe(url);
  expect(()=>allowedUrl(url+'?other')).toThrow();
  const scopes=(id:string)=>sources.find((s:any)=>s.id===id).dependents
    .filter((d:any)=>d.packet==='texas-trafficking-application' && d.id===null).map((d:any)=>d.scope);
  expect(scopes('TX:document:'+url)).toEqual([...direct,...continuous]);
  expect(scopes('tx:PE:12.33')).toEqual([...direct.slice(0,4),...continuous]);
  expect(scopes('tx:PE:43.021')).toEqual([...direct.slice(6),...continuous]);
  for(const id of Object.keys(packet.dependencies)) expect(scopes(id).some((v:string)=>direct.includes(v))).toBe(true);
},30000);
