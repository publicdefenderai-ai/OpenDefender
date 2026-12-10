/** Version refresh only. No eligibility, receipt or runtime authority. */
import fs from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';
const here=new URL('./',import.meta.url);
const read=name=>fs.readFileSync(new URL(name,here));
export const hash=value=>createHash('sha256').update(value).digest('hex');
const pinBytes=read('pins.json');
if(hash(pinBytes)!=='ef0ea131c8cce856ab8b10704f35b6e982c6f0dac39fa7568767c02caeea106a')throw Error('Plea amendment pins changed');
const pins=JSON.parse(pinBytes);
for(const [key,file] of Object.entries({baseline:'baseline.json',currentSources:'current-sources.json',enactment:'enactment.json',pdf:'S8944.pdf'}))if(hash(read(file))!==pins[key])throw Error('Plea amendment evidence changed: '+file);
export const sources=JSON.parse(read('current-sources.json'));
export const baseline=JSON.parse(read('baseline.json'));
export const enactment=JSON.parse(read('enactment.json'));
for(const s of [...sources,enactment])if(hash(gunzipSync(fs.readFileSync(new URL('../../../'+s.rawDocumentPath,here))))!==s.pageSha256)throw Error('Retained raw page changed');
if(hash(enactment.signatureRowHtml)!==enactment.signatureRowSha256||!gunzipSync(read('S8944.html.gz')).toString().includes(enactment.signatureRowHtml))throw Error('Signing row changed');
export function assertCurrentPleaSource(source){
 const expected=sources.find(s=>s.sourceKey===source.sourceKey);
 if(!expected||JSON.stringify(source)!==JSON.stringify(expected)||hash(source.text)!==source.contentSha256||!/^[a-f0-9]{64}$/.test(source.pageSha256)||source.effectiveDateStart!==null||source.acquisitionChannel!=='senate_human_page_research_only_not_authority_API')throw Error('Current plea source identity or provenance changed');
}
function bound(source,start,end,scope){const a=source.text.indexOf(start),b=end?source.text.indexOf(end,a):source.text.length;if(a<0||b<=a)throw Error('Plea evidence boundary missing');return {sourceKey:source.sourceKey,contentSha256:source.contentSha256,scope,start:a,end:b,text:source.text.slice(a,b)};}
const single=sources.find(s=>s.section==='220.10'),multiple=sources.find(s=>s.section==='220.30');
export const amendments=[bound(single,'(i) A defendant','(j) (i)','5(i)'),bound(single,'(j) (i)','6. The defendant','5(j)(i)-(iv)'),bound(multiple,'(x) A defendant','(c) Where the defendant','3(b)(x)')];
const normalize=text=>text.replace(/-\s*\n\s*/gu,'').replace(/\s+/gu,'').toLowerCase();
// Compare the enacted additions, not the website's revision timestamp.
for(const a of amendments)if(!normalize(enactment.text).includes(normalize(a.text))||!normalize(enactment.pdfCleanedText).includes(normalize(a.text)))throw Error('Codified amendment differs from retained enacted PDF');
for(const source of sources){assertCurrentPleaSource(source);let before=source.text;for(const a of amendments.filter(a=>a.sourceKey===source.sourceKey))before=before.replace(a.text,'');if(normalize(before)!==normalize(baseline.sources.find(s=>s.sourceKey===source.sourceKey).text))throw Error('Unexpected change outside the three enacted additions');}
export function pleaQualification(grade){
 if(!['B','C','D'].includes(grade))throw Error('Unreviewed plea application grade');
 return {
  authority:'2026 chapter 404 (S8944), sections 1-4',effectiveDate:'2026-11-20',temporalTrigger:'Pleas entered and sentences imposed on or after the effective date; not the offense date or November 27 publisher revision.',
  splitDateApplication:'A plea entered before November 20, 2026 with sentence imposed on or after that date is not treated as cleared by this packet; the enactment’s application language requires separate review for that split-date case.',
  ordinaryPleaContext:grade==='B'?'B violent indictment: CPL 220.10(5)(d)(i)-(ii) and 220.30(3)(b)(iii)-(iv) distinguish the armed-felony C violent floor from the otherwise applicable D violent floor. Armed-felony status is an additional condition, not inferred from grade. These floors are subject to the new enumerated interest-of-justice exceptions.':grade==='C'?'C violent indictment: CPL 220.10(5)(d)(ii) and 220.30(3)(b)(iv) ordinarily require at least a D violent plea in the covered dispositions, subject to the new enumerated interest-of-justice exceptions.':'These D violent assault/strangulation applications are not the specified weapons offenses in CPL 220.10(5)(d)(iii)-(iv). The general predicate-felony plea rules in 220.10(5)(c) and 220.30(3)(b)(ii) apply only when their prior-conviction conditions are met, subject to the new enumerated exceptions.',
  singleIndictment:{scope:'220.10(5)(i)',overrides:['a','b','c','d','f','h'],notListed:['e','g','g-1'],conditions:'Court permission and consent of the people, with both finding the plea in the interest of justice after reviewing the nature and circumstances of the conduct, available evidence, and defendant history and character. Factors belong on the record; omission does not entitle the defendant to set aside the plea.'},
  multipleIndictments:{scope:'220.30(3)(b)(x)',overrides:['i','ii','iii','iv','v','vi','vii','ix'],notListed:['viii'],conditions:'Court permission and consent of the people, with the same statutory interest-of-justice findings and recorded factors. Failure to record factors does not entitle setting aside the plea.'},
  predicateSentence:{scope:'220.10(5)(j)(i)-(iv)',statuses:['second felony offender','second felony drug offender','second violent felony offender','persistent violent felony offender'],summary:'With court permission, consent of the people and the stated interest-of-justice findings, the plea may carry a sentence authorized for the offense without the listed predicate status. This is conditional, not an automatic reduction. The people may require predicate adjudication or waive it. If they require an adjudication not agreed to as a plea condition, the defendant may withdraw the plea before sentence is imposed. This does not change the conviction’s predicate status for other purposes beyond the lawful imposed term. Failure to record the required factors does not entitle setting aside the plea or sentence.',remainingApplication:'The procedures and individual predicate status under CPL 400.15, 400.16 and 400.21, other applicable sentencing law and judicial limits are not cleared by this source refresh. No nonviolent persistent-offender 70.10 clearance is inferred.'},
  bindings:amendments,commencement:{sourceKey:enactment.sourceKey,sourceUrl:enactment.sourceUrl,rawDocumentRetained:enactment.rawDocumentRetained&&enactment.pdfEvidence.rawDocumentRetained,contentSha256:enactment.contentSha256,pdfSha256:enactment.pdfEvidence.pageSha256,section:'4',text:'This act shall take effect immediately and shall apply to pleas entered and sentences imposed on or after such date.'},publicationReady:false
 };
}
// Only the two refreshed CPL evidence payloads and the new plea qualification may differ.
// Keep every other binding, its order, role and metadata in the independently pinned core.
export function preservedRecordCore(records){
 return records.map(({pleaQualification,...core})=>({...core,bindings:core.bindings.map(b=>{
  if(!sources.some(s=>s.sourceKey===b.sourceKey))return b;
  const {contentSha256,start,end,text,...identityAndRole}=b;return {...identityAndRole,...(Object.hasOwn(b,'text')?{retainedText:true}:{})};
 })}));
}
export function assertUnchangedRecords(records,consumer){
 if(hash(JSON.stringify(preservedRecordCore(records)))!==consumer.preservedRecordCoreSha256)throw Error('Unrelated record or binding changed');
 for(const r of records)for(const s of sources){
  const bindings=r.bindings.filter(b=>b.sourceKey===s.sourceKey),binding=bindings[0];
  if(bindings.length!==1||binding.contentSha256!==s.contentSha256||binding.start!==0||binding.end!==s.text.length||(Object.hasOwn(binding,'text')&&binding.text!==s.text))throw Error('Stale or duplicate plea dependency binding');
 }
 return true;
}
export function build(){
 const consumers=baseline.consumers.map(c=>{const packet=JSON.parse(read('../'+c.packet+'/candidate-review.json'));const current=JSON.parse(read('../'+c.packet+'/candidate-sources.json'));for(const s of sources)assertCurrentPleaSource(current.find(d=>d.sourceKey===s.sourceKey)??{});assertUnchangedRecords(packet.records,c);if(hash(JSON.stringify(current.filter(s=>!sources.some(p=>p.sourceKey===s.sourceKey))))!==c.otherSourceObjectsSha256)throw Error('Unrelated source changed');for(const r of packet.records){if(JSON.stringify(r.pleaQualification)!==JSON.stringify(pleaQualification(r.statutoryGrade[0])))throw Error('Missing or wrong independent plea qualification: '+r.candidateId);for(const s of sources){const binding=r.bindings.find(b=>b.sourceKey===s.sourceKey);if(!binding||binding.contentSha256!==s.contentSha256||binding.start!==0||binding.end!==s.text.length)throw Error('Stale plea dependency binding');}}return {packet:c.packet,records:packet.records.map(r=>({id:r.candidateId,grade:r.statutoryGrade})),sourceHashes:sources.map(s=>({sourceKey:s.sourceKey,contentSha256:s.contentSha256}))};});
 return {status:'candidate_dependency_refresh_no_activation',historicalBase:baseline.baseSha,counts:{packets:consumers.length,affectedMappings:consumers.reduce((n,c)=>n+c.records.length,0),newMappings:0,refreshedUniqueStatutes:2,enactments:1},effectiveDate:'2026-11-20',publisherRevisionDate:'2026-11-27',temporalTrigger:'pleas_entered_and_sentences_imposed',consumers,remainingRequirements:['official_API_comparison','predicate_procedure_and_individual_application','existing_publication_prerequisites'],evidence:{currentSources:pins.currentSources,enactment:pins.enactment,retainedPdf:pins.pdf,historicalArchive:pins.baseline}};
}
if(process.argv[1]===fileURLToPath(import.meta.url)){const output=JSON.stringify(build(),null,2)+'\n';if(process.argv.includes('--write'))fs.writeFileSync(new URL('candidate-refresh.json',here),output);else if(process.argv.includes('--check')){if(read('candidate-refresh.json').toString()!==output)throw Error('Plea refresh report drift');console.log('11 packets, 82 mappings; three enacted additions; no activation');}else throw Error('Choose --write or --check');}
