import fs from 'node:fs';
import {expandTexasManifest} from '../server/data/texas-manifest-format';
import {expect,it} from 'vitest';
// @ts-ignore offline evidence
import {build,opinion,profiles} from '../scripts/data-review/texas-trafficking/application.mjs';
// @ts-ignore offline inventory
import {texasInventory,hash} from '../scripts/source-monitor/ny-tx-inventory.mjs';
// @ts-ignore source policy
import {allowedUrl,observe} from '../scripts/source-monitor/ny-tx-compare.mjs';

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
      expect(r.tiered.firstDegreeIf).toHaveLength(4);
      expect(r.tiered.recruitment.map((p:any)=>p.condition)).toEqual(['20A.02(b)(4)(C)','20A.02(b)(4)(D)']);
      for(const [j,path] of r.tiered.recruitment.entries()){
        expect(packet.rules.tiered.rules[path.condition]).toContain('subject to Subsection (b-1)');
        expect(path.relatedPlace).toBe(j===0?'20A.02(b-1)(1)(E)':'20A.02(b-1)(1)(H)');
        const special=path.whenLocationShown;
        expect(packet.rules[special.profile].rules[path.relatedPlace]).toContain(j===0?'shelter':'correctional facility');
        expect(packet.rules[special.profile].rules[special.range]).toContain('25 years');
        expect(special.lifeOrYears).toEqual([25,99]);
        expect(path.otherwiseFirstDegree).toBe('12.32');
      }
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
  expect(c.holds).toEqual(packet.rows[0].holds);
  expect(c.holds).toContain('combined_amendment_scope');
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
  for(const blocked of [url+'?other',url+'#other',url.replace('031499a','another'),url.replace('https:','http:'),
    url.replace('www.','login@www.'),url.replace('.gov/','.gov:8443/')]) expect(()=>allowedUrl(blocked)).toThrow();
  const scopes=(id:string)=>sources.find((s:any)=>s.id===id).dependents
    .filter((d:any)=>d.packet==='texas-trafficking-application' && d.id===null).map((d:any)=>d.scope);
  expect(scopes('TX:document:'+url)).toEqual([...direct,...continuous]);
  expect(scopes('tx:PE:12.33')).toEqual([...direct.slice(0,4),...continuous]);
  expect(scopes('tx:PE:43.021')).toEqual([...direct.slice(6),...continuous]);
  for(const id of Object.keys(packet.dependencies)) expect(scopes(id).some((v:string)=>direct.includes(v))).toBe(true);
},30000);

it('does not split an embedded cross-reference and rejects ambiguous clause headings',()=>{
  const versions=structuredClone(comparison.versions);
  const tier=versions[0];
  tier.text=tier.text.replace('by this subsection','by this subsection including Subdivision (3) below');
  tier.sha256=hash(tier.text);
  const rules=profiles(versions).tiered.rules;
  expect(rules['20A.02(b)']).toContain('Subdivision (3) below');
  expect(rules['20A.02(b)(3)']).toContain('unborn child');
  tier.text+='; (3) duplicate clause';
  tier.sha256=hash(tier.text);
  expect(()=>profiles(versions)).toThrow('ambiguous');
});

it('indexes all ten enrolled provisions with exact markup offsets and direct or continuous scope',()=>{
  const numbered=packet.amendments.flatMap((a:any)=>a.provisions.map((p:any)=>a.act+' §'+p.number));
  expect(numbered).toEqual(['HB01778 §1.10','HB01778 §1.11','HB01778 §1.12','SB01212 §1','SB01212 §2','SB01212 §3',
    'HB02761 §1','HB02761 §2','SB00955 §1','SB00955 §2']);
  for(const act of packet.amendments) for(const p of act.provisions) {
    const original=comparison.acts.find((a:any)=>a.id===act.act).provisions.find((v:any)=>v.number===p.number);
    expect(p.target).toBe(original.target);
    expect(p.markupSha256).toBe(hash(original.markup));
    expect(p.changes.length).toBeGreaterThan(0);
    for(const fragment of p.changes) {
      const tag=fragment.operation==='insert'?'u':'s';
      expect(original.markup.slice(fragment.start-3,fragment.end+4)).toBe('<'+tag+'>'+fragment.text+'</'+tag+'>');
      if(p.target==='20A.02(a)') expect(direct.slice(4)).toContain(fragment.subdivision);
    }
  }
  for(const [i,r] of packet.rows.entries()){
    const amendments=numbered.filter((s:string)=>{
      if(['HB01778 §1.10','SB01212 §1'].includes(s)) return i>=4;
      if(s==='HB02761 §1') return i>=6;
      return s!=='HB02761 §2';
    });
    expect(r.amendedBy).toEqual(amendments);
  }
  expect(packet.continuous.amendedBy).toEqual({'20A.03(a)':['HB01778 §1.10','SB01212 §1'],'20A.03(f)':['HB02761 §2']});
  expect(packet.amendments.find((a:any)=>a.act==='HB02761').provisions[1].continuousPredicates).toEqual(direct.slice(6));
});

it('reports stale or absent reused sources independently and preserves other monitoring',async()=>{
  const raw=JSON.parse(fs.readFileSync('scripts/data-review/output/tx-source-manifest.json','utf8'));
  const manifest=expandTexasManifest(raw);
  const sample=new Map<string,any>();
  for(const r of manifest.catalogRecords as any[]) for(const p of r.provisions) {
    if(Object.hasOwn(packet.dependencies,p.sourceKey)) sample.set(p.sourceKey,p);
  }
  const changed=sample.get('tx:PE:12.33');
  changed.content+=' changed text';
  changed.contentHash=hash(JSON.stringify(changed.content));
  sample.delete('tx:PE:43.021');
  const sources=texasInventory({catalogRecords:[{chargeId:'fixture',provisions:[...sample.values()]}]});
  const stale=sources.filter((s:any)=>s.kind==='tx-stale-dependency' && s.id.startsWith('TX:trafficking-dependency:'));
  const predicateDrift=sources.filter((s:any)=>s.id.startsWith('TX:trafficking-predicate-dependency:'));
  expect(predicateDrift.find((s:any)=>s.id.endsWith('tx:PE:12.33'))?.failure).toBe('trafficking_dependency_changed');
  expect(predicateDrift.find((s:any)=>s.id.endsWith('tx:PE:43.021'))?.failure).toBe('trafficking_dependency_missing');
  expect(stale).toHaveLength(2);
  for(const source of stale){
    const missing=source.id.endsWith('tx:PE:43.021');
    const failure=missing?'trafficking_dependency_missing':'trafficking_dependency_changed';
    expect(await observe(source,{})).toEqual({status:'unavailable',failure,reviewRequired:true});
    expect(source.dependents.map((d:any)=>d.scope)).toEqual([...(missing?direct.slice(6):direct.slice(0,4)),...continuous]);
  }
  expect(sources.find((s:any)=>s.id==='tx:PE:12.33').versions[0].text).toBe(changed.content);
  expect(sources.find((s:any)=>s.id==='tx:PE:12.32').versions[0].sha256).toBe(packet.dependencies['tx:PE:12.32'].sha256);
  expect(sources.some((s:any)=>s.kind==='tx-navigation')).toBe(true);
},30000);
