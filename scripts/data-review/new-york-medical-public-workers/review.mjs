/** Research follow-up for medical/public-health worker assault applications. No runtime writes. */
import fs from 'node:fs';import {createHash} from 'node:crypto';import {fileURLToPath} from 'node:url';
import {build as parentBuild} from '../new-york-assault-injury/review.mjs';
const here=new URL('./',import.meta.url),read=f=>JSON.parse(fs.readFileSync(new URL(f,here),'utf8'));
export const hash=s=>createHash('sha256').update(s).digest('hex');
const parent=parentBuild(),parentSources=read('../new-york-assault-injury/candidate-sources.json');
const common=parentSources.filter(s=>['120.05','10.00','15.05','25.00','60.01','60.05','60.12','65.00','70.00','70.02','70.45','80.00','85.00','1.20','220.10','220.30'].includes(s.section));
const roles=[
  {
    "id": "registered-nurse",
    "label": "registered nurse",
    "family": "nursing",
    "deps": [
      "ny:EDN:6902",
      "ny:EDN:6903",
      "ny:EDN:6905"
    ]
  },
  {
    "id": "practical-nurse",
    "label": "licensed practical nurse",
    "family": "nursing",
    "deps": [
      "ny:EDN:6902",
      "ny:EDN:6903",
      "ny:EDN:6906"
    ]
  },
  {
    "id": "ems-paramedic",
    "label": "emergency medical service paramedic",
    "family": "ems",
    "deps": [
      "ny:PBH:3001",
      "ny:PBH:3002"
    ]
  },
  {
    "id": "ems-technician",
    "label": "emergency medical service technician",
    "family": "ems",
    "deps": [
      "ny:PBH:3001",
      "ny:PBH:3002"
    ]
  },
  {
    "id": "public-health-sanitarian",
    "label": "public health sanitarian",
    "family": "sanitarian",
    "deps": []
  },
  {
    "id": "nyc-public-health-sanitarian",
    "label": "New York city public health sanitarian",
    "family": "sanitarian",
    "deps": []
  },
  {
    "id": "hospital-emergency-personnel",
    "label": "medical or related personnel in a hospital emergency department",
    "family": "emergency_department",
    "deps": [
      "ny:PBH:2801"
    ]
  }
];
const pins={"318": {"sourceKey": "ny:enactment:2010:318", "bill": "2009-a3103a", "sourceUrl": "https://www.nysenate.gov/legislation/bills/2009/a3103", "contentSha256": "a8423dd6febc6cd03a7c09a7a21bb94c92886e186105f0ced484c649b12b0891", "signatureRowSha256": "454c3de46b92beef52249d51f2f84266e1bcbf103b52ede0c2e12588d88dd027", "signedDate": "2010-08-13", "effectiveDate": "2010-11-01"}, "487": {"sourceKey": "ny:enactment:2015:487", "bill": "2015-s4839", "sourceUrl": "https://www.nysenate.gov/legislation/bills/2015/2015-s4839", "contentSha256": "eb1d171392b52725a2bec1d8b1c3c671c06e4463b24bd7ef48c22cb8fbf5aae5", "signatureRowSha256": "ef55d8a93e25f908d8d4944500c93423647cf625320cfffa61f363a472d3228c", "signedDate": "2015-11-20", "effectiveDate": "2016-02-18"}, "472": {"sourceKey": "ny:enactment:2015:472", "bill": "2015-s3343", "sourceUrl": "https://www.nysenate.gov/legislation/bills/2015/2015-s3343", "contentSha256": "616e4c2580371211f87fef0022243952c06522e56c4266fcb8d7762722d9de3c", "signatureRowSha256": "459729ffbea2d79b65420412305649e87cd87091136c18b6f93e334cddd5436c", "signedDate": "2015-11-20", "effectiveDate": "2016-11-01"}};
const newSourceHashes={"ny:PBH:3001": "54ac8b76ba3888f1d204d3a3296443185daac0e045a57917b8cc95fa4b8c8bda", "ny:PBH:3002": "50c8169f87629891534fd4c234ab39736dd9733e592651d865b65fdfffa04eee", "ny:EDN:6905": "5e927eacd328d02a6df677ca95a78b8b4c4af1645cf0aca3bf62af17f623477d", "ny:EDN:6906": "fd2aab99b07abd20d37ba190f6e8408be740654dc76a00b587b935910864674d"};
const healthcare=read('../new-york-healthcare-assault/candidate-sources.json').filter(s=>['ny:EDN:6902','ny:EDN:6903','ny:PBH:2801'].includes(s.sourceKey));
function sourceCheck(sources){
 if(sources.length!==23||new Set(sources.map(s=>s.sourceKey)).size!==23)throw Error('Source scope changed');
 for(const s of sources){const m=/^ny:(PEN|CPL|PBH|EDN):([0-9]+(?:\.[0-9]+)?)$/.exec(s.sourceKey);if(!m||s.section!==m[2]||s.sourceUrl!==`https://www.nysenate.gov/legislation/laws/${m[1]}/${m[2]}`||hash(s.text)!==s.contentSha256||!s.text.startsWith('§ '+s.section)||!Number.isFinite(Date.parse(s.retrievedAt)))throw Error('Invalid statute evidence');}
 for(const [key,digest] of Object.entries(newSourceHashes))if(sources.find(s=>s.sourceKey===key)?.contentSha256!==digest)throw Error('Reviewed definition version changed');
 for(const s of [...common,...healthcare])if(JSON.stringify(sources.find(x=>x.sourceKey===s.sourceKey))!==JSON.stringify(s))throw Error('Reused evidence replaced');
}
const span=(s,role,start=0,end=s.text.length)=>({role,sourceKey:s.sourceKey,contentSha256:s.contentSha256,start,end,text:s.text.slice(start,end)});
export function build(sources=read('candidate-sources.json'),acts=read('enactments.json'),instructions=read('instruction-excerpts.json'),judicial=read('judicial-excerpt.json')){
 sourceCheck(sources);
 if(acts.length!==3||new Set(acts.map(a=>a.chapter)).size!==3)throw Error('Enactment count');
 for(const a of acts){const pin=pins[a.chapter];if(!pin||Object.entries(pin).some(([k,v])=>a[k]!==v)||hash(a.text)!==pin.contentSha256||hash(a.signatureRowHtml)!==pin.signatureRowSha256||!a.signatureRowHtml.includes('signed chap.'+a.chapter))throw Error('Enactment identity or commencement changed');}
 const reusedAct=read('../new-york-process-server/enactments.json').find(a=>a.chapter==='472');if(JSON.stringify(acts.find(a=>a.chapter==='472'))!==JSON.stringify(reusedAct))throw Error('Reused enactment changed');
 for(const [file,obj,pin] of [['instruction-excerpts.json',instructions,'34a1b7d2d5f7e28f1300a74e7fbc72fe722b1d961804eeccf72198bce87d5ed0'],['judicial-excerpt.json',judicial,'affc59422f07f4dbb304dfcb4b7b244be1de4f54ad11ef8eafcfc7195d831779']]){const raw=fs.readFileSync(new URL(file,here),'utf8');if(hash(raw)!==pin||JSON.stringify(obj)!==JSON.stringify(JSON.parse(raw)))throw Error('Judicial or instruction excerpt changed');}
 const sentence=parent.records.find(r=>r.section==='120.05'&&r.scope==='1');
 const records=['3','11'].flatMap(scope=>roles.filter(role=>scope==='3'||role.family!=='emergency_department').map(role=>{
  const held=parent.heldAlternatives.find(h=>h.scope===scope),conduct=held.bindings.find(b=>b.role==='held_conduct');
  const pattern=role.label.split(' ').join('\\s+'),match=new RegExp(pattern).exec(conduct.text);if(!match)throw Error('Role missing from exact subdivision');
  const roleBinding=span(sources.find(s=>s.sourceKey==='ny:PEN:120.05'),'exact_role_label',conduct.start+match.index,conduct.start+match.index+match[0].length);
  const bindings=[...held.bindings,roleBinding,...common.filter(s=>s.section!=='120.05').map(s=>span(s,'shared_sentencing_definition_context')),...role.deps.map(k=>span(sources.find(s=>s.sourceKey===k),'role_definition_context'))];
  for(const b of bindings){const s=sources.find(s=>s.sourceKey===b.sourceKey);if(!s||s.contentSha256!==b.contentSha256||s.text.slice(b.start,b.end)!==b.text)throw Error('Subdivision binding changed');}
  const chapter=role.family==='nursing'?'318':role.family==='sanitarian'?'472':role.family==='ems'&&scope==='11'?'487':null,act=acts.find(a=>a.chapter===chapter);
  const applicableLimits=[];
  if(role.family==='sanitarian')applicableLimits.push('Official 10 NYCRR 11.110/.111 definition and qualifications remain unacquired; the CJI points to them if status is disputed. The CJI identifies no separate NYC-title definition. No generic inspector, sanitation worker, educational credential or third-party job posting substitutes for actual statutory title/application review.');
  if(role.family==='ems')applicableLimits.push('PBH 3001/3002 provide Article 30 EMS and training-rule context, not an automatic definition of every Penal Law title. PBH 3001 does not itself define paramedic as a standalone title. Current certification/regulatory requirements and actual role remain application prerequisites; a certified first responder or ambulance driver is not automatically treated as one of these two roles.');
  if(role.family==='nursing')applicableLimits.push('EDN 6902 distinguishes registered-professional and licensed-practical practice. EDN 6903 references 6905/6906 for their titles. These provisions do not establish an individual license or actual assigned/lawful duties. Generic nursing work or a nurse-practitioner label is not an automatic substitute for proof of the charged title.');
  if(role.family==='emergency_department')applicableLimits.push('The express location is a hospital emergency department, not any hospital department, clinic or healthcare workplace. PBH 2801 is contextual and does not define every aspect of medical or related personnel or automatically import its Article 28 scope into this offense. Actual role/location and judicial application remain required.');
  if(!act)applicableLimits.push('Initial commencement for this role in subdivision 3 is not independently established by a retained session law here. CJI historical dates are leads only; historical application remains held.');
  return {candidateId:`ny-pen-120-05-${scope}-${role.id}`,section:'120.05',scope,workerRole:role.id,roleLabel:role.label,
   summary:scope==='3'?`With intent to prevent ${role.family==='ems'?'an':'a'} ${role.label} from performing a lawful duty, causing physical injury to that person. Actual statutory role, lawful duty and obstruction intent must be established; occupational status or physical injury alone does not replace the intent element. No separate intent-to-cause-injury requirement is added to this subdivision.`:`With intent to cause physical injury to ${role.family==='ems'?'an':'a'} ${role.label}, causing physical injury to that person while the person is performing an assigned duty. This is the specified-worker alternative, not a transit-worker claim; train/bus operational-duty qualifiers are not silently imposed on this role. It does not add subdivision 3’s separate intent to prevent a duty.`,
   statutoryGrade:'D felony',violentClassification:'D_violent_under_70.02',sentencingSummary:sentence.sentencingSummary,pleaQualification:sentence.pleaQualification,fine:sentence.fine,limitations:sentence.limitations,applicableLimits,
   animalMeans:scope==='3'?'The statutory animal clause is optional and requires circumstances evincing obstruction intent, not merely accidental release. The hospital emergency-personnel label is not repeated in that express means list; no separate automatic animal application is inferred for that role.':'No identical express animal clause is asserted for subdivision 11.',
   chronology:act?{status:'initial_commencement_bound_historical_application_not_globally_cleared',effectiveDate:act.effectiveDate,enactmentKey:act.sourceKey,enactmentHash:act.contentSha256,rule:chapter==='487'?'Ninetieth day after November 20, 2015 is February 18, 2016; enacted text, not the memorandum’s additional convictions wording, controls.':chapter==='318'?'First November after August 13, 2010 is November 1, 2010.':'First November after November 20, 2015 is November 1, 2016; later consolidation does not erase this initial enactment.'}:{status:'held_missing_independent_initial_enactment',effectiveDate:null},
   instruction:instructions.find(i=>i.scope===scope),judicialQualification:scope==='3'&&role.family==='ems'?{evidence:judicial,summary:'Bueno affirmed sufficiency on its particular EMT-return-to-ambulance facts. The majority did not require a separate intent to injure under subdivision 3. This is not a rule that any on-duty injury proves obstruction intent, and it is not automatically transferred to subdivision 11 or another occupation.'}:null,
   translationDisposition:{en:'research_source_language',es:'untranslated',zh:'untranslated'},publicationStatus:'blocked_pending_API_role_application_dates_full_CJI_language_product_review',bindings};
 }));
 return {status:'candidate_research_no_runtime_or_activation',baseCommit:'1bd5ad5d0091932d59c0b3e22ab52bcad5401a56',sourcePacketHash:hash(JSON.stringify(sources)),enactments:acts,counts:{records:13,subdivisions:2,reusedSources:19,newSources:4,sources:23,enactedChapters:3,reusedEnactedChapters:1,publishedChoices:0},records,
 priorHoldDispositions:['3','11'].map(scope=>({candidateId:`ny-pen-120-05-${scope}-held`,replacementCandidateIds:records.filter(r=>r.scope===scope).map(r=>r.candidateId),status:'partial_medical_worker_research_supplied_other_roles_and_publication_still_blocked',reason:'Only enumerated medical/public-health roles are mapped; other public-servant/transit roles and unresolved medical-role qualifications remain held. Original subdivision hold stays visible.'})),
 publicationPrerequisites:['Official API comparison remains outstanding','Sanitarian regulations/NYC-title application, current EMS qualification and actual lawful/assigned duty remain unresolved where stated','Three older subdivision 3 role commencements lack retained primary enactments; later historical definitions/sentencing need applicable versions','Full CJI packaging, judicial application, language and runtime product integration remain required','Other roles within subdivisions 3/11 and all existing statewide holds remain in scope']};
}
export function validate(packet,sources,acts,instructions,judicial){if(JSON.stringify(packet)!==JSON.stringify(build(sources,acts,instructions,judicial)))throw Error('Medical-worker candidate changed');return true;}
if(process.argv[1]===fileURLToPath(import.meta.url)){
 const p=build();if(process.argv.includes('--write'))fs.writeFileSync(new URL('candidate-review.json',here),JSON.stringify(p,null,2)+'\n');else if(process.argv.includes('--check')){validate(read('candidate-review.json'));console.log('13 medical/public-health role mappings; 23 sources; no publication');}else throw Error('Use --write or --check');
}
