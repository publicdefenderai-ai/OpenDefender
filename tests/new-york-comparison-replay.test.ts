import {beforeAll, afterAll, expect, it, vi} from 'vitest';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import * as checkout from '../scripts/data-review/new-york-readiness/review.mjs';
import {collect, loadResearch} from '../scripts/data-review/new-york-readiness/review.mjs';
import {buildScopeIndex, replayComparison} from '../scripts/data-review/new-york-readiness/replay-comparison.mjs';

const root = fs.mkdtempSync(path.join(os.tmpdir(),'ny-replay-'));
const directory = path.join(root,'complete');
afterAll(() => fs.rmSync(root, {recursive:true, force:true}));

async function prepare(output:string, change=false) {
  const research = await loadResearch();
  const fetcher = async (url:string) => {
    const [, , , ,lawId,docLevelId] = new URL(url).pathname.split('/');
    const source = research.sources.find((s:any)=>s.sourceKey==='ny:'+lawId+':'+docLevelId)!;
    const v = source.versions[0];
    const title = v.officialTitles[0]+(change && source.sourceKey==='ny:COR:168-A' ? ' different' : '');
    const text = v.text+(change && ['ny:PEN:145.00','ny:PEN:145.13','ny:PBH:1392','ny:CPL:400.15','ny:GBS:52'].includes(source.sourceKey) ? ' changed' : '\n');
    return Response.json({success:true,result:{lawId,docLevelId,title,text}});
  };
  await collect(output,{apiKey:'fixture-placeholder-only',prepared:research,fetcher,wait:async()=>{}});
  return research;
}
beforeAll(async()=>{await prepare(directory)},30000);

it('derives the property checkpoint without a second acquisition or any publication clearance',async()=>{
  const result = await replayComparison(directory);
  expect(result.counts).toEqual({requested:141,completed:141,differences:0,publicationReady:0});
  expect(result.propertyCheckpoint.keys).toHaveLength(20);
  expect(result.propertyCheckpoint.ids).toHaveLength(4);
  expect(result.propertyCheckpoint.publicationReady).toBe(0);
},30000);

it('routes both title and body differences to their packets, preserving the subdivision scope',async()=>{
  const output=path.join(root,'differences');
  await prepare(output,true);
  const result=await replayComparison(output);
  expect(result.counts.differences).toBe(6);
  expect(result.propertyCheckpoint.differences).toEqual(['ny:GBS:52','ny:PBH:1392','ny:PEN:145.00','ny:PEN:145.13']);
  const item=result.differences.find((d:any)=>d.sourceKey==='ny:PEN:145.00')!;
  expect(item.packetScope).toContainEqual(expect.objectContaining({id:'ny-vandalism',section:'145.00',scope:expect.any(String)}));
  const scope=(key:string)=>result.differences.find((d:any)=>d.sourceKey===key)!.packetScope;
  expect(item.packetScope.find((r:any)=>r.id==='ny-vandalism')).not.toHaveProperty('applications');
  expect(scope('ny:GBS:52').map((r:any)=>r.id)).toEqual(['ny-criminal-possession-of-stolen-property']);
  const ownership=scope('ny:PEN:145.13');
  expect(ownership.map((r:any)=>r.id).sort()).toEqual(['ny-pen-145-05-1','ny-pen-145-05-2','ny-vandalism']);
  expect(ownership).toContainEqual(expect.objectContaining({id:'ny-vandalism',applications:['(1)','(2)','(3)','(4)']}));
  const predicates=scope('ny:CPL:400.15');
  expect(predicates.some((r:any)=>r.kind==='records')).toBe(true);
  expect(predicates).toContainEqual(expect.objectContaining({kind:'qualificationHolds',id:'predicate_jury_scope'}));
  for(const qualifier of ['overnight-camp-posted','day-camp-posted']){
    expect(scope('ny:PBH:1392')).toContainEqual(expect.objectContaining({
      kind:'qualificationHolds',subdivision:'(b)',scope:qualifier
    }));
  }
  expect(result.differences[0].versions[0].titleResult).toBe('title_difference');
},30000);

it.each([
  ['inventory', (v:any)=>{v.holds.pop()}],
  ['api-candidate',(v:any)=>{v.documents.pop()}],
  ['api-candidate',(v:any)=>{v.documents[1]=v.documents[0]}],
  ['api-candidate',(v:any)=>{v.documents[0].sourceUrl=v.documents[1].sourceUrl}],
  ['api-candidate',(v:any)=>{v.documents[0].text+=' altered'}],
  ['api-candidate',(v:any)=>{v.inventoryHash='wrong'}],
  ['comparison',(v:any)=>{v.counts.publicationReady=1}],
  ['comparison',(v:any)=>{v.comparisons.pop()}],
] as const)('rejects inconsistent %s artifacts',async(name,mutate)=>{
  const file=path.join(directory,name+'.json');
  const saved=fs.readFileSync(file,'utf8');
  const v=JSON.parse(saved);
  mutate(v);
  try {
    fs.writeFileSync(file,JSON.stringify(v));
    await expect(replayComparison(directory)).rejects.toThrow(name==='comparison' ? /Comparison mismatch/ : /Artifact validation/);
  } finally { fs.writeFileSync(file,saved); }
},30000);

it('routes all current statute keys or explicitly signals an unknown scope',async()=>{
  const {inventory,sources}=await loadResearch();
  const route=buildScopeIndex(inventory);
  expect(sources.filter((s:any)=>route(s).scopeStatus==='scope_unknown')).toEqual([]);
  const isolated={sourceKey:'ny:PEN:999',versions:[{occurrences:[{packet:'standalone'}]}]};
  expect(route(isolated)).toMatchObject({scopeStatus:'scope_unknown',packetScope:[]});
},30000);

it('follows exact nested bindings, shared profile context and independently identified holds',()=>{
  const key='ny:PEN:145.13';
  const source={sourceKey:key,versions:[{occurrences:[{packet:'unrelated'}]}]};
  const route=buildScopeIndex({
    sources:[source],dependencyProfiles:[],qualificationProfiles:[{name:'shared',context:{binding:{sourceKey:key}}}],
    records:[
      {id:'nested',researchQualifications:[{profile:'named',qualification:{bindings:[{sourceKey:key}]}}]},
      {id:'context',researchQualifications:[{profile:'shared'}]},
      {id:'other',researchQualifications:[{profile:'other',qualification:{sourceKey:key+'-A'}}]},
    ],consequences:[],holds:[],qualificationHolds:[
      {profile:'named',id:'separate-hold',scope:'(1)'},
      {profile:'standalone',id:'direct-hold',sourceKey:key}
    ]
  });
  expect(route(source).packetScope.map((item:any)=>item.id)).toEqual(['nested','context','separate-hold','direct-hold']);
});

it('rejects relative paths and directories that resolve into checkouts before inspecting artifacts',async()=>{
  const checkout=path.join(root,'checkout');
  const linked=path.join(root,'linked');
  fs.mkdirSync(checkout);
  fs.writeFileSync(path.join(checkout,'.git'),'gitdir: example');
  fs.symlinkSync(checkout,linked,'dir');
  for(const bad of [path.relative(process.cwd(),directory),checkout,linked,process.cwd()]){
    await expect(replayComparison(bad)).rejects.toThrow(/Artifact path/);
  }
},30000);

it('accepts undefined optional fields omitted by JSON serialization',async()=>{
  const research=await loadResearch();
  const hold=research.inventory.qualificationHolds.find((h:any)=>h.subdivision===undefined);
  expect(hold).toBeDefined();
  hold.subdivision=undefined;
  const replay=vi.spyOn(checkout,'loadResearch').mockResolvedValueOnce(research);
  try {
    expect((await replayComparison(directory)).counts.differences).toBe(0);
    expect(replay).toHaveBeenCalledOnce();
  } finally {replay.mockRestore()}
},30000);

it('identifies a local checkout failure without exposing its details',async()=>{
  const replay=vi.spyOn(checkout,'loadResearch').mockRejectedValueOnce(new Error('private local path'));
  try {
    await expect(replayComparison(directory)).rejects.toThrow(/^Checkout replay failed\. Check local research and qualification files before collecting again\.$/);
  } finally {replay.mockRestore()}
},30000);
