/** Candidate-only CLI: external output, no receipt/store/production access. */
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {execFileSync} from 'node:child_process';
import {buildInventory,hash,root} from './ny-tx-inventory.mjs';
import {createTransport,observe,nextState,recheckFederalRelease} from './ny-tx-compare.mjs';
import {validateOutput} from '../data-review/new-york-readiness/review.mjs';
export function readPrevious(file, scope) {
  if (!file) return {observations:{},sourceIds:[]};
  if(fs.statSync(file).size>20_000_000)throw Error('Previous state exceeds size limit');
  const state=JSON.parse(fs.readFileSync(file,'utf8'));
  const {stateSha256,...body}=state;
  if(state.schemaVersion!==1||state.scope!==scope||hash(JSON.stringify(body))!==stateSha256||!Array.isArray(state.sourceIds)||
    state.sourceIds.some(id=>typeof id!=='string')||!state.observations||typeof state.observations!=='object'||Array.isArray(state.observations)) throw Error('Invalid previous observation state');
  for(const [id,value]of Object.entries(state.observations)) {
    if(!state.sourceIds.includes(id)||!Number.isSafeInteger(value.failures)||value.failures<0||typeof value.status!=='string'||
      !/^[a-f0-9]{64}$/.test(value.fingerprint)||value.lastSuccess&&(
        (value.lastSuccess.fingerprint!==undefined&&!/^[a-f0-9]{64}$/.test(value.lastSuccess.fingerprint))||
        (value.lastSuccess.billContentSha256!==undefined&&!/^[a-f0-9]{64}$/.test(value.lastSuccess.billContentSha256))||!/^[a-f0-9]{64}$/.test(value.lastSuccess.rawSha256)||!Number.isFinite(Date.parse(value.lastSuccess.retrievedAt)))) throw Error('Invalid prior observation');
  }
  return state;
}
export async function collect({directory,state='both',previousFile,limit,prepared,fetcher,apiKey=process.env.NY_SENATE_API_KEY,wait,deadlineMs=20*60*1000}={}) {
  const output=validateOutput(directory),inventory=prepared??await buildInventory(state),previous=readPrevious(previousFile,state);
  if(inventory.scope!==state||!inventory.sources.length||new Set(inventory.sources.map(s=>s.id)).size!==inventory.sources.length)throw Error('Invalid monitoring inventory');
  if(limit!==undefined&&(!Number.isSafeInteger(limit)||limit<1))throw Error('Invalid explicit sample limit');
  const sources=inventory.sources, selected=limit?sources.slice(0,limit):sources;
  fs.mkdirSync(output);fs.mkdirSync(path.join(output,'raw'));
  const saved=new Set(),transport=createTransport({fetcher,apiKey,wait,onResponse:({body,rawSha256})=>{
    if(!saved.has(rawSha256)){fs.writeFileSync(path.join(output,'raw',rawSha256),body,{flag:'wx'});saved.add(rawSha256);}
  }});
  // A state file may be supplied alone, or with the earlier raw/ directory.
  // Use only hash-addressed data beside that state. No additional fetch.
  const readLegacyBill=digest=>{
    if(!previousFile||!/^[a-f0-9]{64}$/.test(digest))return;
    const file=path.join(path.dirname(previousFile),'raw',digest);
    const stat=fs.lstatSync(file,{throwIfNoEntry:false});
    if(!stat)return;
    if(!stat.isFile()||stat.size>12_000_000)throw Error('Invalid prior bill artifact');
    return fs.readFileSync(file);
  };
  const startedAt=new Date().toISOString(),deadline=Date.now()+deadlineMs,results=[],observations={};
  for(const source of selected) {
    if(Date.now()>=deadline)break;
    const result=await observe(source,transport,{apiKey,readLegacyBill,previous:previous.observations[source.id]});
    const observation=nextState(result,previous.observations[source.id]);observations[source.id]=observation;
    results.push({id:source.id,state:source.state,sourceUrl:source.url,kind:source.kind,artifacts:source.artifacts,
      dependents:source.dependents,...result,notify:observation.notify,consecutiveFailures:observation.failures});
  }
  await recheckFederalRelease(results,transport);
  for(const result of results){const observation=nextState(result,previous.observations[result.id]);observations[result.id]=observation;result.notify=observation.notify;result.consecutiveFailures=observation.failures;}
  const checked=new Set(results.map(r=>r.id)),unexamined=sources.filter(s=>!checked.has(s.id)).map(s=>s.id);
  // Unchecked sources retain prior observations, but never acquire a new check timestamp or success.
  for(const id of unexamined)if(previous.observations[id])observations[id]=previous.observations[id];
  const sourceIds=sources.map(s=>s.id),removedSources=(previous.sourceIds??[]).filter(id=>!sourceIds.includes(id));
  const newSources=previous.sourceIds?.length?sourceIds.filter(id=>!previous.sourceIds.includes(id)):[];
  let revision='unavailable';try{revision=execFileSync('git',['rev-parse','HEAD'],{cwd:root,encoding:'utf8'}).trim();}catch{}
  const collectorHashes=Object.fromEntries(['ny-tx-inventory.mjs','ny-tx-compare.mjs','ny-tx-monitor.mjs','ny-bill-compare.mjs'].map(name=>[name,hash(fs.readFileSync(new URL(name,import.meta.url)))]));
  const report={schemaVersion:1,collectorHashes,status:'comparison_only_no_legal_approval',revision,scope:state,startedAt,finishedAt:new Date().toISOString(),
    inventorySha256:inventory.inventorySha256,counts:{inventory:sources.length,attempted:results.length,unexamined:unexamined.length,
      unavailable:results.filter(r=>r.status==='unavailable').length,reviewRequired:results.filter(r=>r.reviewRequired).length,
      notifications:results.filter(r=>r.notify).length,networkRequests:transport.requests()},
    statuses:Object.fromEntries([...new Set(results.map(r=>r.status))].sort().map(status=>[status,results.filter(r=>r.status===status).length])),
    unexamined,newSources,removedSources,results,limitations:inventory.limitations,
    authority:{receiptRenewal:false,publication:false,databaseWrites:false,legalApproval:false}};
  const body={schemaVersion:1,scope:state,inventorySha256:inventory.inventorySha256,sourceIds,observations};
  const observationState={...body,stateSha256:hash(JSON.stringify(body))};
  const write=(name,value)=>fs.writeFileSync(path.join(output,name),JSON.stringify(value,null,2)+'\n',{flag:'wx'});
  write('inventory.json',inventory);write('report.json',report);write('state.json',observationState);
  return report;
}
export function parseArgs(args) {
  const options={};
  for(let i=0;i<args.length;i++) {
    const key=args[i];
    if(['--inventory','--collect'].includes(key)){if(options.mode)throw Error('Choose one mode');options.mode=key;continue;}
    if(!['--state','--output','--previous','--limit'].includes(key)||options[key]!==undefined||!args[i+1]||args[i+1].startsWith('--'))throw Error('Unknown or duplicate argument');
    options[key]=args[++i];
  }
  if(!options.mode||!['NY','TX','both'].includes(options['--state']??'both'))throw Error('Explicit mode and valid state required');
  if(options.mode==='--inventory'&&Object.keys(options).some(k=>!['mode','--state'].includes(k)))throw Error('Inventory mode has no output or acquisition options');
  if(options.mode==='--collect'&&!options['--output'])throw Error('New absolute external output directory required');
  const limit=options['--limit']===undefined?undefined:Number(options['--limit']);
  if(limit!==undefined&&(!/^\d+$/.test(options['--limit'])||!Number.isSafeInteger(limit)||limit<1))throw Error('Invalid sample limit');
  return {mode:options.mode,state:options['--state']??'both',directory:options['--output'],previousFile:options['--previous'],limit};
}
export function exitCode(report) {
  if(report.counts.unexamined||report.counts.unavailable)return 1;
  return report.counts.reviewRequired||report.removedSources.length||report.newSources.length?2:0;
}
if(process.argv[1]&&path.resolve(process.argv[1])===fileURLToPath(import.meta.url)) {
  try {
    const options=parseArgs(process.argv.slice(2));
    if(options.mode==='--inventory')console.log(JSON.stringify(await buildInventory(options.state),null,2));
    else {const report=await collect(options);console.log(JSON.stringify({counts:report.counts,statuses:report.statuses,output:options.directory,authority:report.authority}));process.exitCode=exitCode(report);}
  } catch {console.error('Source comparison did not complete. Check arguments, retained evidence, external output boundary and approved source access. No authority changed.');process.exitCode=1;}
}
