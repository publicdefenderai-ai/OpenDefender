import {beforeAll, afterAll, expect, it} from 'vitest';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {collect, loadResearch} from '../scripts/data-review/new-york-readiness/review.mjs';
import {replayComparison} from '../scripts/data-review/new-york-readiness/replay-comparison.mjs';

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
    const text = v.text+(change && source.sourceKey==='ny:PEN:145.00' ? ' changed' : '\n');
    return Response.json({success:true,result:{lawId,docLevelId,title,text}});
  };
  await collect(output,{apiKey:'fixture-placeholder-only',prepared:research,fetcher,wait:async()=>{}});
  return research;
}
beforeAll(async()=>{await prepare(directory)},30000);

it('derives the property checkpoint without a second acquisition or any publication clearance',async()=>{
  const result = await replayComparison(directory);
  expect(result.counts).toEqual({requested:140,completed:140,differences:0,publicationReady:0});
  expect(result.propertyCheckpoint.keys).toHaveLength(17);
  expect(result.propertyCheckpoint.ids).toHaveLength(4);
  expect(result.propertyCheckpoint.publicationReady).toBe(0);
});

it('routes both title and body differences to their packets, preserving the subdivision scope',async()=>{
  const output=path.join(root,'differences');
  await prepare(output,true);
  const result=await replayComparison(output);
  expect(result.counts.differences).toBe(2);
  expect(result.propertyCheckpoint.differences).toEqual(['ny:PEN:145.00']);
  const item=result.differences.find((d:any)=>d.sourceKey==='ny:PEN:145.00')!;
  expect(item.packetScope).toContainEqual(expect.objectContaining({id:'ny-vandalism',section:'145.00',scope:expect.any(String)}));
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
    await expect(replayComparison(directory)).rejects.toThrow();
  } finally { fs.writeFileSync(file,saved); }
});
