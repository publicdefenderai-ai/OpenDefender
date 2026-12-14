import fs from 'node:fs';
import {it,expect} from 'vitest';
// @ts-ignore offline research packet
import {build,chapterSources,indexVersions,link} from '../scripts/data-review/texas-trafficking/predicates.mjs';
// @ts-ignore offline manifest
import {texasInventory,hash} from '../scripts/source-monitor/ny-tx-inventory.mjs';

const dir='scripts/data-review/texas-trafficking/';
const baseline=JSON.parse(fs.readFileSync(dir+'applications.json','utf8'));
const packet=build();
const routes=Array.from({length:8},(_,n)=>'20A.02(a)('+(n+1)+')');
const through=Array.from('abcdef',v=>'20A.03('+v+')');
const sex=[routes[2],routes[3],routes[6],routes[7]];
const gv='tx:GV:508.145';
const sources=texasInventory();

it('replays the complete held packet and verifies each named source and retained text anchor',()=>{
  expect(packet).toEqual(JSON.parse(fs.readFileSync(dir+'predicates.json','utf8')));
  expect(packet.publicationReady).toBe(false);
  expect(Object.keys(packet.dependencies)).toHaveLength(47);
  expect(Object.keys(packet.captures)).toHaveLength(5);
  expect(sources.some((s:any)=>s.kind==='tx-stale-dependency')).toBe(false);
  for(const [id,ref] of Object.entries(packet.dependencies) as [string,any][]){
    const source=sources.find((s:any)=>s.id===id);
    expect(source.url).toEqual(ref.url);
    const content=source.versions.find((v:any)=>v.sha256===ref.sha256).text;
    expect(hash(content)).toBe(ref.sha256);
    for(const {start,label} of ref.anchors)expect(content.slice(start,start+label.length)).toBe(label);
    for(const {start,heading} of ref.versions)expect(content.slice(start,start+heading.length)).toBe(heading);
  }
  for(const r of [...packet.rows,packet.continuous]) {
    expect(r.publicationReady).toBe(false);
    expect(r.holds).toEqual(baseline.continuous.holds);
    expect(r.holds).toContain('combined_amendment_scope');
  }
});

it('distinguishes direct lists, venture routes, child and disability scope, and reciprocal references',()=>{
  expect(Object.keys(packet.predicates)).toHaveLength(14);
  expect(packet.rows.map((r:any)=>r.predicates.length)).toEqual([0,0,6,6,0,0,14,14]);
  for(const n of [2,6]){
    const origin=packet.rows[n];
    expect(origin.predicates.every((p:any)=>p.paragraph.startsWith(routes[n]+'('))).toBe(true);
    expect(packet.rows[n+1].predicates).toEqual(origin.predicates);
    expect(packet.rows[n+1].via).toBe(origin.subdivision);
  }
  expect(packet.rows[2].predicates.some((p:any)=>p.source==='tx:PE:43.021')).toBe(false);
  expect(packet.rows[6].predicates).toContainEqual({paragraph:'20A.02(a)(7)(E-1)',source:'tx:PE:43.021'});
  expect(packet.rows[6].specialLimits).toHaveLength(2);
  expect(packet.rows[7].specialLimits).toHaveLength(1);
  expect(packet.predicates['21.02'].references).toContain('20A.02');
  expect(packet.predicates['43.26'].conduct).toHaveLength(4);
  expect(packet.predicates['43.26'].qualifications.at(-1)).toContain('only for (a-2) or (e-1)');
});

it('rejects a misplaced paragraph, a same-sized list substitution, a lifted hold and a changed chapter',()=>{
  for(const change of [
    (rows:any)=>{rows[3].predicates[0].subdivision='20A.02(a)(4)(A)';},
    (rows:any)=>{rows[6].predicates[0].section='PE:21.11';},
    (rows:any)=>{rows[6].via=routes[2];},
    (rows:any)=>{rows[4].holds=[];},
    (rows:any)=>{rows[7].publicationReady=true;},
  ]){
    const rows=structuredClone(baseline.rows);
    change(rows);
    expect(()=>link(rows)).toThrow(/Predicate mismatch|Unbound or unheld/);
  }
  expect(()=>chapterSources(Buffer.from('different chapter'))).toThrow('Government capture changed');
});

it('retains all parole texts, distinct predicate conflicts and conditional registration triggers',()=>{
  const law=sources.find((s:any)=>s.id===gv).versions[0].text;
  const headers=indexVersions('GV:508.145',law);
  expect(headers.map((r:any)=>r.heading.match(/Ch\. (\d+)/)[1])).toEqual(['557','570','587','570','587']);
  const versions=headers.slice(0,3).map((h:any,i:number)=>law.slice(h.start,headers[i+1].start));
  expect(versions.map((t:string)=>t.includes('Section 20A.03, if'))).toEqual([true,true,true]);
  expect(versions.map((t:string)=>t.includes('(1) Section 20A.02(a)(5)'))).toEqual([false,false,true]);
  expect(()=>indexVersions('GV:508.145',law.replace('Ch. 587','Ch. 570'))).toThrow('Version drift');
  expect(()=>indexVersions('GV:508.145',law.slice(headers[1].start))).toThrow('Version drift');
  expect(packet.dependencies['tx:PE:43.251'].versions).toHaveLength(4);
  expect(packet.dependencies['tx:PE:43.26'].versions).toHaveLength(2);
  for(const r of packet.consequences.filter((r:any)=>r.source.startsWith('tx:CR:62.'))){
    expect(r.continuousWhen).toEqual(sex);
    expect(r.appliesTo).toEqual([...sex,through[0]]);
  }
  expect(packet.consequences.find((r:any)=>r.source===gv && r.continuousWhen).continuousWhen).toEqual(routes.slice(4));
});

it('routes retained evidence to the affected scopes without assigning runtime IDs',()=>{
  const scopes=(id:string)=>sources.find((s:any)=>s.id===id).dependents
    .filter((d:any)=>d.packet==='texas-trafficking-predicates' && d.id===null).map((d:any)=>d.scope);
  expect(scopes('tx:CR:62.051')).toEqual([...sex,...through]);
  expect(scopes('tx:PE:30.02')).toEqual([...routes.slice(6),...through]);
  expect(scopes('tx:PE:12.42')).toEqual([...routes.slice(6),...through]);
  for(const id of [...Object.keys(packet.captures),gv,'tx:CR:42A.054']) expect(scopes(id)).toEqual([...routes,...through]);
});
