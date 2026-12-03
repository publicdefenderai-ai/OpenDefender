import {afterEach, beforeEach, expect, it, vi} from 'vitest';
import mediaEvidence from '../scripts/data-review/output/texas-media-phishing-evidence.json';
import fiduciaryEvidence from '../scripts/data-review/output/texas-fiduciary-property-evidence.json';
const evidence={...mediaEvidence,...fiduciaryEvidence};
const capture=vi.hoisted(()=>({records:[] as any[], references:[] as {code:string;section:string}[]}));
vi.mock('../shared/criminal-charges',()=>({criminalCharges:[{id:'fixture-media',jurisdiction:'TX'}]}));
vi.mock('../server/data/texas-source-database-seed',()=>({
 texasReferencesForCharge:()=>capture.references,
 buildTexasSourceUrl:()=>'',
 buildTexasManifestRecord:(_:any,documents:any[])=>{capture.records.push(documents);return {chargeId:'fixture-media',disposition:documents.length===2?'retain':'withheld',provisions:[]};}
}));
vi.mock('../server/data/texas-manifest-format',()=>({compactTexasManifest:(m:any)=>m}));
vi.mock('node:fs',()=>({default:{mkdirSync:vi.fn(),writeFileSync:vi.fn()}}));
import {main} from '../scripts/data-review/import-texas-source-database';
const index=(law='119-150')=>`Current Release Point Public Law ${law} All files are current through Public Law ${law} (December 1, 2026). 47 - Telecommunications ${law}`;
let finalIndex:string|undefined;
let initialIndex:string;
let fetcher:ReturnType<typeof vi.fn>;
beforeEach(()=>{
 capture.records=[];capture.references=[{code:'USC47',section:'153'},{code:'USC47',section:'230'}];initialIndex=index();finalIndex=index();vi.spyOn(console,'log').mockImplementation(()=>{});vi.spyOn(console,'error').mockImplementation(()=>{});
 let checks=0;
 fetcher=vi.fn(async(url:string)=>{
  if(url==='https://uscode.house.gov/download.html'){checks++;return {ok:checks===1||finalIndex!==undefined,status:503,text:async()=>checks===1?initialIndex:finalIndex!};}
  const match=/\/t(47|10)\/s(153|230|1044)\/$/.exec(url),section=match?.[2];if(!match||!section)throw Error('Unexpected fixture URL '+url);
  const d=(evidence as any)['USC'+match[1]+':'+section],heading=`§${section}. ${d.title}`;
  return {ok:true,text:async()=>`Text contains those laws in effect through Public Law 119-150 (December 1, 2026).<h3 class="section-head">${heading}</h3><div class="statutory-body-container">${d.text.slice(heading.length+1)}</div>`};
 });
 vi.stubGlobal('fetch',fetcher);
 // Freeze the clock without changing the importer's timers.
 vi.useFakeTimers({toFake:['Date']});vi.setSystemTime(new Date('2026-12-03T12:00:00.000Z'));
});
afterEach(()=>{vi.useRealTimers();vi.unstubAllGlobals();vi.restoreAllMocks();});
it('fetches live-index-selected URLs and rechecks the index after the last section',async()=>{
 await main();expect(fetcher.mock.calls.map(c=>c[0])).toEqual(['https://uscode.house.gov/download.html','https://uscode.house.gov/us/usc/119-150/t47/s153/','https://uscode.house.gov/us/usc/119-150/t47/s230/','https://uscode.house.gov/download.html']);expect(capture.records[0]).toHaveLength(2);
});
it('withholds every federal dependency when the index advances during acquisition',async()=>{
 finalIndex=index('119-151');await main();expect(capture.records[0]).toEqual([]);
});
it('withholds every federal dependency when the final index cannot be retrieved',async()=>{
 finalIndex=undefined;await main();expect(capture.records[0]).toEqual([]);
});

it('retrieves Title 10 dependencies when no Title 47 charge or index entry is present',async()=>{
 capture.references=[{code:'USC10',section:'1044'}];
 initialIndex=index().replace('47 - Telecommunications','10 - Armed Forces ٭');finalIndex=initialIndex;
 await main();expect(fetcher.mock.calls.map(c=>c[0])).toEqual(['https://uscode.house.gov/download.html','https://uscode.house.gov/us/usc/119-150/t10/s1044/','https://uscode.house.gov/download.html']);expect(capture.records[0]).toHaveLength(1);expect(capture.records[0][0].code).toBe('USC10');
});
