/** Read-only research inventory and candidate API comparison. No runtime importer. */
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath,pathToFileURL} from 'node:url';
import {createHash} from 'node:crypto';
import {firstPublication} from './first-publication.mjs';
import {loadQualifications,attachQualifications} from './qualifications.mjs';
const here=path.dirname(fileURLToPath(import.meta.url));
export const repo=path.resolve(here,'../../..');
const reviewRoot=path.dirname(here);
export const hash=t=>createHash('sha256').update(t).digest('hex');
export const normalize=t=>t.replace(/\s+/gu,' ').trim();
const keys=['heldAlternatives','heldApplications'];
const maxBytes=2_000_000;
export function retainedAcquisitionValid(s){
 if(Number.isFinite(Date.parse(s.retrievedAt)))return !s.acquisitionTiming||s.acquisitionTiming==='individual_response_completed';
 return s.retrievedAt===null&&Number.isFinite(Date.parse(s.batchCapturedAt))&&s.acquisitionTiming==='batch_capture_individual_retrieval_unknown'&&s.pageSha256===null&&s.acquisitionChannel==='senate_official_reader_text_no_raw_page';
}
function identity(sourceKey){const m=/^ny:(PEN|CPL|FCT|PBH|RPA|COR|JUD|VAT|GBS|RCO|RPT|EDN|MHY|SOS|PBG|CVP|GMU|PBS|EXC):([0-9]+(?:\.[0-9]+)?(?:-[A-Z]+)?)$/.exec(sourceKey);if(!m)throw Error('Unsupported exact NY statute identity');return {lawId:m[1],section:m[2]};}
export function makeInventory(packets){
 const bySource=new Map(),records=[],consequences=[],holds=[],addresses=[];
 for(const {name,packet,sources,packetHash,sourcesHash}of packets){
  if(packet.packetKind!==undefined&&packet.packetKind!=='consequence_research')throw Error('Unknown research packet kind');
  if(!Array.isArray(packet.records)||!Array.isArray(sources))throw Error('Unrecognized research packet');
  if(packet.applicationHolds!==undefined)throw Error('Unrecognized applicationHolds field; use heldApplications');
  for(const r of packet.records){if(packet.packetKind==='consequence_research'&&r.recordKind!=='consequence_statement')throw Error('Unrecognized consequence row');const id=r.candidateId??r.id;if(!id||!r.section||!r.scope||!r.publicationStatus)throw Error('Unrecognized research row');(packet.packetKind==='consequence_research'?consequences:records).push({packet:name,id,...(r.lawId===undefined?{}:{lawId:r.lawId}),section:r.section,scope:r.scope,...(r.ground?{ground:r.ground}:{}),publicationStatus:r.publicationStatus,additionalDependencyHold:r.additionalDependencyHold??null,retainedLimits:Object.fromEntries(['limitations','chronology','defense','corroboration','pleaQualification'].filter(k=>r[k]).map(k=>[k,r[k]])),readiness:'not_publication_ready',remainingRequirements:['API_source_comparison','offense_date_and_amendment_application','judicial_and_CJI_limits','exact_legacy_identity_and_citation_reconciliation','informational_content_and_translations','selector_saved_guidance_print_export_tests',...(r.section==='130.20'?['registration_consequences_under_COR_168_A_including_attempts']:[])]});}
  for(const k of keys)for(const h of packet[k]??[]){if(!h.candidateId||!h.section||!(h.scope??h.publisherSubdivision)||!h.status||!h.reason)throw Error('Invalid retained application hold');holds.push({packet:name,id:h.candidateId,section:h.section,scope:h.scope??h.publisherSubdivision,...(h.consentScope?{consentScope:h.consentScope}:{}),status:h.status,reason:h.reason});}
  for(const a of packet.priorHoldDispositions??[])addresses.push({packet:name,...a});
  const seen=new Set();for(const s of sources){const {lawId,section}=identity(s.sourceKey);if(seen.has(s.sourceKey)||s.sourceUrl!==`https://www.nysenate.gov/legislation/laws/${lawId}/${section}`||hash(s.text)!==s.contentSha256||!retainedAcquisitionValid(s))throw Error('Invalid retained source');seen.add(s.sourceKey);
   if(!bySource.has(s.sourceKey))bySource.set(s.sourceKey,{sourceKey:s.sourceKey,lawId,section,sourceUrl:s.sourceUrl,versions:[]});const source=bySource.get(s.sourceKey);let version=source.versions.find(v=>v.contentSha256===s.contentSha256);if(!version){version={contentSha256:s.contentSha256,text:s.text,officialTitles:[s.officialTitle],occurrences:[]};source.versions.push(version);}if(!version.officialTitles.includes(s.officialTitle))version.officialTitles.push(s.officialTitle);version.occurrences.push({officialTitle:s.officialTitle,packet:name,retrievedAt:s.retrievedAt,...(s.acquisitionTiming?{acquisitionTiming:s.acquisitionTiming,batchCapturedAt:s.batchCapturedAt??null}:{}),pageSha256:s.pageSha256,packetHash,sourcesHash});
  }
 }
 const sources=[...bySource.values()].sort((a,b)=>a.sourceKey.localeCompare(b.sourceKey));
 const registration=bySource.get('ny:COR:168-A');
 const registrationEvidence=registration?.versions.map(v=>{const start=v.text.indexOf('2. \"Sex offense\"');const end=v.text.indexOf('(ii)',start);if(start<0||end<=start)throw Error('Missing retained registration definition');return {sourceKey:registration.sourceKey,contentSha256:v.contentSha256,start,end,text:v.text.slice(start,end)};})??[];
 if(records.some(r=>r.section==='130.20')&&!registrationEvidence.length)throw Error('Missing registration prerequisite evidence');
 const inventory={registrationPrerequisite:{status:'unresolved_publication_requirement',meaning:'Retained COR168-A(2)(a)(i) includes130.20 convictions and attempts; duration, risk classification, duties, exemptions and offense-date application are not completed by an API match.',evidence:registrationEvidence},status:'research_inventory_not_publication_or_activation_approval',normalization:'Whitespace collapse and trim only; punctuation, numbers, case and negation are unchanged.',counts:{packets:packets.length,recordMappings:records.length,consequenceStatements:consequences.length,heldApplications:holds.length,uniqueStatuteKeys:sources.length,retainedTextVersions:sources.reduce((n,s)=>n+s.versions.length,0),conflictingKeys:sources.filter(s=>s.versions.length>1||s.versions.some(v=>v.officialTitles.length>1)).length,publicationReady:0},packets:packets.map(({name,packet,packetHash,sourcesHash})=>({name,packetHash,sourcesHash,retainedPrerequisites:Object.fromEntries(['publicationBlockers','prerequisites','publicationPrerequisites','scopeNotes'].filter(k=>packet[k]).map(k=>[k,packet[k]]))})),records,consequences,holds:holds.map(h=>({...h,researchFollowups:addresses.filter(a=>a.candidateId===h.id)})),sources:sources.map(({versions,...s})=>({...s,retainedConflict:versions.length>1||versions.some(v=>v.officialTitles.length>1),versions:versions.map(({text,...v})=>v)})),operationalBoundary:'No catalog, authority manifest, receipt, database, eligibility or runtime output is written. An unchanged API comparison is not legal review, freshness renewal or publication clearance.'};
 return {inventory,sources};
}
export async function loadResearch(){
 const names=fs.readdirSync(reviewRoot,{withFileTypes:true}).filter(d=>d.isDirectory()&&/^new-york-[a-z-]+$/.test(d.name)&&fs.existsSync(path.join(reviewRoot,d.name,'candidate-review.json'))).map(d=>d.name).sort();const packets=[];
 for(const name of names){const directory=path.join(reviewRoot,name);const raw=fs.readFileSync(path.join(directory,'candidate-review.json'),'utf8'),rawSources=fs.readFileSync(path.join(directory,'candidate-sources.json'),'utf8');const packet=JSON.parse(raw);const sources=JSON.parse(rawSources);const module=await import(pathToFileURL(path.join(directory,'review.mjs')).href);if(typeof module.build!=='function'||JSON.stringify(module.build())!==JSON.stringify(packet))throw Error(`Research replay failed for ${name}`);packets.push({name,packet,sources,packetHash:hash(raw),sourcesHash:hash(rawSources)});}
 if(!packets.length)throw Error('No research packets found');
 const directory=path.join(reviewRoot,'new-york-property-ownership');
 const raw=fs.readFileSync(path.join(directory,'candidate-profile.json'),'utf8'),rawSources=fs.readFileSync(path.join(directory,'candidate-sources.json'),'utf8');
 const profile=JSON.parse(raw),module=await import(pathToFileURL(path.join(directory,'review.mjs')).href);module.validate(profile);
 const religiousDirectory=path.join(reviewRoot,'new-york-religious-property');
 const religiousRaw=fs.readFileSync(path.join(religiousDirectory,'candidate-profile.json'),'utf8'),religiousSources=fs.readFileSync(path.join(religiousDirectory,'candidate-sources.json'),'utf8');
 const religiousModule=await import(pathToFileURL(path.join(religiousDirectory,'review.mjs')).href);religiousModule.validate(JSON.parse(religiousRaw));
 const predicateRaw=fs.readFileSync(path.join(reviewRoot,'new-york-predicate-procedures/candidate-profile.json'),'utf8'),predicateSources=fs.readFileSync(path.join(reviewRoot,'new-york-predicate-procedures/candidate-sources.json'),'utf8');
 const inferenceName='new-york-stolen-property-inferences';
 const inferencePacket=fs.readFileSync(path.join(reviewRoot,inferenceName,'candidate-profile.json'),'utf8');
 const inferenceSources=fs.readFileSync(path.join(reviewRoot,inferenceName,'candidate-sources.json'),'utf8');
 const inferenceDependency={name:inferenceName,packet:{records:[]},sources:JSON.parse(inferenceSources),packetHash:hash(inferencePacket),sourcesHash:hash(inferenceSources)};
 const result=makeInventory([...packets,inferenceDependency,{name:'new-york-predicate-procedures',packet:{records:[]},sources:JSON.parse(predicateSources),packetHash:hash(predicateRaw),sourcesHash:hash(predicateSources)},{name:'new-york-religious-property',packet:{records:[]},sources:JSON.parse(religiousSources),packetHash:hash(religiousRaw),sourcesHash:hash(religiousSources)},{name:'new-york-property-ownership',packet:{records:[]},sources:JSON.parse(rawSources),packetHash:hash(raw),sourcesHash:hash(rawSources)}]);
 result.inventory.packets=result.inventory.packets.filter(p=>![inferenceName,'new-york-property-ownership','new-york-religious-property','new-york-predicate-procedures'].includes(p.name));
 result.inventory.counts.packets=packets.length;result.inventory.counts.dependencyProfiles=1;
 result.inventory.dependencyProfiles=[{name:'new-york-property-ownership',packetHash:hash(raw),sourcesHash:hash(rawSources),definitionHash:profile.definition.contentSha256,effectiveDate:profile.effectiveDate,status:profile.status,applications:profile.applications,otherStatutoryApplications:profile.otherStatutoryApplications,remainingRequirements:profile.remainingRequirements}];
 for(const r of result.inventory.records){const applications=profile.applications.filter(a=>a.id===r.id&&a.section===r.section);if(applications.length)r.dependencyResearch={profile:'new-york-property-ownership',status:'research_supplied_review_and_integration_pending',applications:applications.map(a=>a.subdivision)};}
 return attachQualifications(result,await loadQualifications());
}
export function compareDocument(source,document){
 if(source.sourceKey!==document.sourceKey||hash(document.text)!==document.contentSha256)throw Error('Comparison identity/integrity mismatch');
 const versions=source.versions.map(v=>({retainedContentSha256:v.contentSha256,result:v.text===document.text?'exact_match':normalize(v.text)===normalize(document.text)?'whitespace_only_match':'text_difference',retainedTitles:v.officialTitles,titleResult:v.officialTitles.every(title=>normalize(title)===normalize(document.title))?'whitespace_equal':'title_difference'}));
 const conflict=source.versions.length>1||source.versions.some(v=>v.officialTitles.length>1);
 return {sourceKey:source.sourceKey,apiContentSha256:document.contentSha256,retainedConflict:conflict,status:conflict?'retained_conflict_requires_review':versions.some(v=>v.result==='text_difference'||v.titleResult==='title_difference')?'difference_requires_review':'text_comparison_only',versions,publicationReady:false};
}
export async function fetchDocument(source,apiKey,fetcher=fetch){
 const {lawId,section}=identity(source.sourceKey);if(!apiKey)throw Error('NY_SENATE_API_KEY unavailable in existing approved environment');
 try{
  const response=await fetcher(`https://legislation.nysenate.gov/api/3/laws/${lawId}/${section}?key=${encodeURIComponent(apiKey)}`,{redirect:'error',signal:AbortSignal.timeout(15000)});
  if(!response.ok||response.redirected||!response.body)throw Error('HTTP failure');
  const reader=response.body.getReader();let n=0;const chunks=[];try{while(true){const {done,value}=await reader.read();if(done)break;n+=value.byteLength;if(n>maxBytes)throw Error('Oversized body');chunks.push(value);}}finally{await reader.cancel().catch(()=>{});reader.releaseLock();}
  const value=JSON.parse(Buffer.concat(chunks).toString('utf8'));const r=value.result;
  if(!value.success||r?.lawId!==lawId||r.docLevelId!==section||typeof r.title!=='string'||!r.title.trim()||typeof r.text!=='string'||r.text.trim().length<60)throw Error('Wrong or incomplete response');
  if([apiKey,encodeURIComponent(apiKey)].some(secret=>r.title.includes(secret)||r.text.includes(secret)))throw Error('Credential echo');
  // Deliberately omit arbitrary API metadata: dates below are allowlisted strings only.
  const date=d=>typeof d==='string'&&/^\d{4}-\d{2}-\d{2}(?:T[0-9:.+-]+Z?)?$/.test(d)?d:null;
  return {sourceKey:source.sourceKey,sourceUrl:`https://www.nysenate.gov/legislation/laws/${lawId}/${section}`,title:r.title.trim(),text:r.text,contentSha256:hash(r.text),retrievedAt:new Date().toISOString(),publisherActiveDate:date(r.activeDate),publisherPublishedDates:Array.isArray(r.publishedDates)?r.publishedDates.map(date).filter(Boolean):[],dateMeaning:'Publisher metadata only; not independently established legal commencement.'};
 }catch{throw Error(`Official API acquisition failed for ${lawId}:${section}; no complete comparison produced`);}
}
export function validateOutput(directory){
 if(!path.isAbsolute(directory))throw Error('New absolute external directory required');const output=path.resolve(directory);const parent=fs.realpathSync(path.dirname(output));
 if(fs.existsSync(output))throw Error('Output must not exist');
 // Reject every Git checkout, including another worktree or a symlink into one.
 for(let p=parent;;p=path.dirname(p)){if(p===repo||fs.existsSync(path.join(p,'.git')))throw Error('Output cannot be inside a checkout');if(path.dirname(p)===p)break;}
 return path.join(parent,path.basename(output));
}
export async function collect(directory,{apiKey=process.env.NY_SENATE_API_KEY,fetcher=fetch,prepared,wait=ms=>new Promise(r=>setTimeout(r,ms))}={}){
 if(!apiKey)throw Error('NY_SENATE_API_KEY unavailable; use an already approved environment, never a chat or command argument');
 const output=validateOutput(directory);const research=prepared??await loadResearch();fs.mkdirSync(output);const documents=[],comparisons=[];
 try{for(const source of research.sources){if(documents.length)await wait(550);const d=await fetchDocument(source,apiKey,fetcher);documents.push(d);comparisons.push(compareDocument(source,d));}
  const candidate={status:'candidate_only_not_runtime_authority',inventoryHash:hash(JSON.stringify(research.inventory)),documents};
  const report={status:'complete_comparison_not_publication_approval',inventoryHash:candidate.inventoryHash,counts:{requested:research.sources.length,completed:documents.length,differences:comparisons.filter(c=>c.status!=='text_comparison_only').length,publicationReady:0},comparisons};
  // Complete only after all acquisitions and comparisons succeed; no partial results are published.
  fs.writeFileSync(path.join(output,'inventory.json'),JSON.stringify(research.inventory,null,2)+'\n',{flag:'wx'});
  fs.writeFileSync(path.join(output,'api-candidate.json'),JSON.stringify(candidate,null,2)+'\n',{flag:'wx'});
  fs.writeFileSync(path.join(output,'comparison.json'),JSON.stringify(report,null,2)+'\n',{flag:'wx'});
  return report;
 }catch(error){for(const name of ['inventory.json','api-candidate.json','comparison.json']){const file=path.join(output,name);if(fs.existsSync(file))fs.unlinkSync(file);}throw Error('Candidate comparison failed; no complete artifacts written. Review connectivity and exact source responses in the approved environment.');}
}
if(process.argv[1]&&path.resolve(process.argv[1])===fileURLToPath(import.meta.url)){
 try{const [mode,directory,...extra]=process.argv.slice(2);const modes=['--scope-inventory','--inventory','--collect','--first-publication-inventory','--collect-first-publication'];const inventoryMode=mode?.endsWith('inventory');
  if(extra.length||!modes.includes(mode)||(inventoryMode&&directory))throw Error('Invalid candidate-only arguments');
  const bounded=mode.includes('first-publication');
  const prepared=mode==='--scope-inventory'?{inventory:(await import('../new-york-scope-inventory/review.mjs')).build(undefined,await loadResearch())}:bounded?await firstPublication(await loadResearch()):undefined;
  if(inventoryMode){const {inventory}=prepared??await loadResearch();console.log(JSON.stringify(inventory,null,2));}
  else{const report=await collect(directory??'',{prepared});console.log(JSON.stringify(report.counts));if(report.counts.differences)process.exitCode=2;}
 }catch{console.error('NY candidate operation did not complete. Check arguments, approved API access, output boundary and retained evidence. No authority approved.');process.exitCode=1;}
}
