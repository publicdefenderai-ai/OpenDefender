import {describe,it,expect} from 'vitest';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
// @ts-ignore research module
import {loadResearch,collect,hash} from '../scripts/data-review/new-york-readiness/review.mjs';
// @ts-ignore research module
import {firstPublication,firstIds} from '../scripts/data-review/new-york-readiness/first-publication.mjs';
describe('bounded NY prerequisite view of existing collector',()=>{
 it('pins four identities, 20 statutory keys, and zero publication clearance',async()=>{
  const p=await firstPublication(await loadResearch());
  expect(p.inventory.records.map((r:any)=>r.id)).toEqual(firstIds);
  expect(p.sources).toHaveLength(20);expect(p.inventory.counts.publicationReady).toBe(0);
  expect(p.inventory.records.every((r:any)=>r.publicationReady===false)).toBe(true);
  expect(p.sources.map((s:any)=>s.sourceKey)).toEqual(['ny:GBS:52','ny:PBH:1392','ny:PEN:140.00','ny:PEN:140.10','ny:PEN:145.00','ny:PEN:145.13','ny:PEN:15.05','ny:PEN:155.00','ny:PEN:155.05','ny:PEN:155.15','ny:PEN:155.25','ny:PEN:155.30','ny:PEN:155.40','ny:PEN:165.40','ny:PEN:165.55','ny:PEN:70.15','ny:PEN:80.00','ny:PEN:80.05','ny:RPA:1971','ny:RPA:1971-A']);
 });
 it('links actual artifact hashes and preserves research qualifications and held applications',async()=>{
  const {inventory:i}=await firstPublication(await loadResearch());
  for(const a of i.firstPublicationPrerequisites.artifacts)expect(hash(fs.readFileSync(a.path))).toBe(a.sha256);
  expect(i.records[2].unresolved.join(' ')).toContain('145.00(2) abandoned-building research supplied');expect(i.records[3].unresolved.join(' ')).toContain('camp instruction/regulatory applicability and railroad-purpose gloss remain held');
  expect(i.firstPublicationPrerequisites.incorporated.map((p:any)=>p.pr ?? p.packet)).toEqual(['new-york-theft-court',442,332,334]);
  expect(i.firstPublicationPrerequisites.incorporated.every((p:any)=>p.clearsHold===false)).toBe(true);
 });
 it('does not discard same-key retained conflicts or mutate broad inventory',async()=>{
  const r=await loadResearch(),before=JSON.stringify(r.inventory),s=r.sources.find((s:any)=>s.sourceKey==='ny:PEN:155.25');
  s.versions.push({...s.versions[0],text:'different',contentSha256:hash('different')});
  const p=await firstPublication(r);expect(p.sources.find((v:any)=>v.sourceKey==='ny:PEN:155.25')?.versions).toHaveLength(2);
  expect(p.inventory.counts.conflictingKeys).toBe(1);expect(p.inventory.sources.find((s:any)=>s.sourceKey==='ny:PEN:155.25').retainedConflict).toBe(true);expect(JSON.stringify(r.inventory)).toBe(before);
 });
 it('rejects missing identity or dependency instead of returning a partial scope',async()=>{
  const r=await loadResearch();r.sources=r.sources.filter((s:any)=>s.sourceKey!=='ny:PEN:15.05');await expect(firstPublication(r)).rejects.toThrow('Missing bounded');
  const q=await loadResearch();q.inventory.records=q.inventory.records.filter((r:any)=>r.id!=='ny-petit-larceny');await expect(firstPublication(q)).rejects.toThrow('Missing first-pass');
 });
 it('rejects independently changed mental-state evidence even with a recomputed hash',async()=>{
  const r=await loadResearch(),s=r.sources.find((s:any)=>s.sourceKey==='ny:PEN:15.05');s.versions[0].text+=' changed';s.versions[0].contentSha256=hash(s.versions[0].text);
  await expect(firstPublication(r)).rejects.toThrow('Instruction dependency missing');
 });
 it('rejects changed text and wrong source identity, never accepts caller readiness',async()=>{
  const r=await loadResearch();r.sources.find((s:any)=>s.sourceKey==='ny:PEN:155.25').versions[0].text+=' changed';await expect(firstPublication(r)).rejects.toThrow('hash mismatch');
  const q=await loadResearch();q.sources.find((s:any)=>s.sourceKey==='ny:PEN:155.25').section='155.30';await expect(firstPublication(q)).rejects.toThrow('identity');
  const a=await loadResearch();a.inventory.records.forEach((r:any)=>{r.publicationReady=true;r.remainingRequirements=[];});
  const p=await firstPublication(a);expect(p.inventory.records.every((r:any)=>r.publicationReady===false&&r.remainingRequirements.includes('API_source_comparison'))).toBe(true);
 });
 it('reuses guarded collection and cannot mark matched API fixtures ready',async()=>{
  const prepared=await firstPublication(await loadResearch()),base=fs.mkdtempSync(path.join(os.tmpdir(),'ny-first-scope-')),output=path.join(base,'candidate');
  try{
   const report=await collect(output,{prepared,apiKey:'fixture-key',wait:async()=>{},fetcher:async(url:string)=>{
    const key=decodeURIComponent(String(url).split('/laws/')[1].split('?')[0]);
    const s=prepared.sources.find((s:any)=>`${s.lawId}/${s.section}`===key);
    if(!s)throw Error('Unexpected requested key');
    return new Response(JSON.stringify({success:true,result:{lawId:s.lawId,docLevelId:s.section,title:s.versions[0].officialTitles[0],text:s.versions[0].text}}),{status:200});
   }});
   expect(report.counts.completed).toBe(20);expect(report.counts.publicationReady).toBe(0);
   const i=JSON.parse(fs.readFileSync(path.join(output,'inventory.json'),'utf8'));expect(i.scope).toBe('first_four_identity_prerequisite_comparison_only');
  }finally{fs.rmSync(base,{recursive:true,force:true});}
 });
});
