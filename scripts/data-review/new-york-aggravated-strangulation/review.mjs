import {assertCurrentPleaSource,pleaQualification} from '../new-york-plea-amendment/review.mjs';
/** Research only. Independent officer, conduct and result bindings; no activation. */
import fs from 'node:fs';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';
import {capturedOpinion} from './opinion-evidence.mjs';
const here=new URL('./',import.meta.url);
export const hash=value=>createHash('sha256').update(value).digest('hex');
const read=name=>fs.readFileSync(new URL(name,here),'utf8');
const normalize=text=>text.replace(/\s+/gu,' ').trim();
const pinBytes=read('pins.json');
if(hash(pinBytes)!=='4a36d9a38962d66802fc51213ae427ab7b98b6bc3453e806c9098942d9ac9c1e')throw Error('Aggravated strangulation pins changed');
const pins=JSON.parse(pinBytes);
const newReaders=new Set(['ny:PEN:121.13-A','ny:EXC:837-T','ny:PEN:35.30']);
export function evidence(sourceBytes=read('candidate-sources.json'),authorityBytes=read('authorities.json')){
 if(hash(sourceBytes)!==pins.sourceFileSha256||hash(authorityBytes)!==pins.authoritiesFileSha256)throw Error('Aggravated strangulation evidence package changed');
 return validateEvidenceRecords(JSON.parse(sourceBytes),JSON.parse(authorityBytes));
}
export function validateEvidenceRecords(sources,authorities){
 if(sources.length!==25||authorities.length!==4)throw Error('Evidence accounting changed');
 const prior=[...JSON.parse(read('../new-york-strangulation/candidate-sources.json')),...JSON.parse(read('../new-york-officer-firefighter/candidate-sources.json')),...JSON.parse(read('../new-york-trespass-order/candidate-sources.json'))];
 const seen=new Set();
 for(const s of sources){
  const match=/^ny:(PEN|CPL|EXC):([0-9]+(?:\.[0-9]+)?(?:-[A-Z]+)?)$/.exec(s.sourceKey);
  if(!match||seen.has(s.sourceKey)||s.sourceUrl!==`https://www.nysenate.gov/legislation/laws/${match[1]}/${match[2]}`||s.section!==match[2]||hash(s.text)!==pins.sources[s.sourceKey]||s.contentSha256!==pins.sources[s.sourceKey])throw Error('Statute identity or evidence changed');
  seen.add(s.sourceKey);
  if(newReaders.has(s.sourceKey)){
   if(s.retrievedAt!==null||s.batchCapturedAt!=='2026-12-10T05:36:41.402Z'||s.acquisitionTiming!=='batch_capture_individual_retrieval_unknown')throw Error('Reader acquisition timing changed');
   if(s.effectiveDateStart!==null||s.pageSha256!==null||s.acquisitionChannel!=='senate_official_reader_text_no_raw_page'||!s.acquisitionLimit.includes('No raw HTML hash or API verification')||!s.text.toUpperCase().startsWith('§ '+s.section.toUpperCase()))throw Error('Reader provenance changed');
  }else if(JSON.stringify(s)!==JSON.stringify(prior.find(p=>p.sourceKey===s.sourceKey)))throw Error('Reused source changed');
 }
 const authorityKeys=['ny:enactment:2020:94','ny:cji:121.13-A:obstruction','ny:cji:121.13-A:chokehold','ny:opinion:2023:05960'];
 if(JSON.stringify(authorities.map(a=>a.sourceKey))!==JSON.stringify(authorityKeys))throw Error('Authority identity changed');
 for(const a of authorities){
  if(hash(a.text)!==pins.authorities[a.sourceKey]||a.contentSha256!==pins.authorities[a.sourceKey])throw Error('Authority evidence changed');
  if(a.id?.startsWith('cji-')){
   const suffix=a.id==='cji-obstruction'?'1':'2';
   if(a.sourceUrl!==`https://www.nycourts.gov/judges/cji/2-PenalLaw/121/121.13-a%5B${suffix}%5D.pdf`||a.rawDocumentRetained!==false||a.retrievedAt!==null||a.batchCapturedAt!=='2026-12-10T05:36:41.402Z'||a.acquisitionTiming!=='batch_capture_individual_retrieval_unknown')throw Error('Instruction provenance changed');
  }else if(a.id==='PBA2023'){
   if(hash(read('opinion-capture.json'))!==pins.captureFileSha256)throw Error('Opinion capture pin changed');
   const captured=capturedOpinion();
   if(a.sourceUrl!==captured.capture.url||a.retrievedAt!==null||a.capturedAt!==captured.capture.capturedAt||a.acquisitionTiming!=='browser_dom_capture_individual_response_time_unknown'||a.rawDocumentRetained!==false||a.domDocumentRetained!==true||a.domSha256!==captured.capture.domSha256||a.visibleTextSha256!==captured.capture.visibleTextSha256||a.text!==captured.text||JSON.stringify(a.sourceBounds)!==JSON.stringify(captured.sourceBounds))throw Error('Opinion capture binding changed');
   if(JSON.stringify(a.publisherPaginationAnomalies)!==JSON.stringify([{marker:'{**40 NY3d at 17}',usedAsPinpoint:false},{marker:'{**40 NY3d at 14}',usedAsPinpoint:false}]))throw Error('Publisher pagination disclosure changed');
  }else if(!Number.isFinite(Date.parse(a.retrievedAt)))throw Error('Authority acquisition changed');
 }

 const oldAct=JSON.parse(read('../new-york-strangulation/authorities.json')).find(a=>a.chapter==='94');
 if(JSON.stringify(authorities[0])!==JSON.stringify(oldAct))throw Error('Reused enacted evidence changed');
 return {sources,authorities};
}
function span(doc,role,start=0,end=doc.text.length){
 if(!doc||start<0||end<=start||end>doc.text.length)throw Error('Missing exact boundary: '+role);
 return {role,sourceKey:doc.sourceKey,contentSha256:doc.contentSha256,start,end,text:doc.text.slice(start,end)};
}
function select(doc,role,begin,finish){const start=doc.text.indexOf(begin);return span(doc,role,start,finish?doc.text.indexOf(finish,start+begin.length):doc.text.length);}
export function chronology(sources,authorities){
 const act=authorities[0],current=sources.find(s=>s.sourceKey==='ny:PEN:121.13-A');
 if(act.bill!=='A06144B'||act.chapter!=='94'||act.signedDate!=='2020-06-12'||act.effectiveDate!=='2020-06-12'||!act.signatureRows.includes('signed chap.94')||!act.signatureRows.some(s=>s.startsWith('Jun 12, 2020')))throw Error('Enactment identity changed');
 const offense=select(act,'enacted_offense','§ 121.13-A AGGRAVATED','§  3.');
 if(normalize(offense.text).toLowerCase()!==normalize(current.text).toLowerCase())throw Error('Current offense does not match enacted text');
 const effect=select(act,'commencement','§ 5. This act shall take effect immediately.');
 const classification=select(act,'enacted_C_violent_classification','AGGRAVATED STRANGULATION AS DEFINED','burglary in the second degree');
 return {bill:act.bill,chapter:act.chapter,effectiveDate:act.effectiveDate,signatureRows:act.signatureRows,evidence:[offense,classification,effect],textMatch:'whitespace_and_enacted_capitalization_only',limit:'The immediate June 12, 2020 commencement is supported by the passed amended Act and signing action, not Senate page-revision metadata or an earlier unpassed bill version. This does not certify every intervening dependency, consequence, sentencing or judicial change.'};
}
export function build(sourceBytes,authorityBytes){
 const {sources,authorities}=evidence(sourceBytes,authorityBytes);
 const get=key=>sources.find(s=>s.sourceKey===key),pen=s=>get('ny:PEN:'+s),act=chronology(sources,authorities);
 const cjiObstruction=authorities.find(a=>a.id==='cji-obstruction'),cjiChokehold=authorities.find(a=>a.id==='cji-chokehold'),opinion=authorities.find(a=>a.id==='PBA2023');
 const unresolved='The separate chokehold CJI expressly leaves whether PEN 15.15 requires a culpable mental state for the court to determine. The 2023 PBA opinion describes state-law intent in a local-law preemption comparison; it does not supply a criminal-trial instruction resolving this route here. No strict-liability conclusion or automatic transfer of the 121.11 intent requirement is made. This application remains held for instruction/judicial reconciliation.';
 const judicial={sourceCapture:{domSha256:opinion.domSha256,visibleTextSha256:opinion.visibleTextSha256,sourceBounds:opinion.sourceBounds,capturedAt:opinion.capturedAt,rawHttpResponseRetained:false},paginationLimit:'The official page contains anomalous reporter labels 14 and 17 within lower-court references; they are not used as PBA opinion pinpoints and no substitute numbers are invented.',sourceKey:opinion.sourceKey,sourceUrl:opinion.sourceUrl,contentSha256:opinion.contentSha256,bindings:[select(opinion,'state_and_local_comparison','As to the relevant substantive criminal offenses','We have long recognized'),select(opinion,'justification_context','Plaintiffs argue that the justification defenses','We therefore reject')],scope:'PBA (Court of Appeals, 2023) rejects a facial preemption/vagueness challenge to NYC Administrative Code §10-181. Its state-law comparison is retained with that scope. The local misdemeanor has different elements; its diaphragm/torso restraint and arrest descriptions are not imported as extra statutory elements of §121.13-a. This is not a complete later-authority search or final resolution of the CJI mental-state note.'};
 const defense='Section 121.14 includes this offense and supplies a valid-medical-or-dental-purpose affirmative defense. Under §25.00(2), the defendant bears the preponderance burden for that affirmative defense; the prosecution retains the offense-element burden beyond a reasonable doubt. Separately, justification under §35.00 is an ordinary defense with the §25.00(1) prosecution burden when raised. Officer use of force under §35.30 depends on its actual arrest/escape, necessity, reasonable-belief, deadly-force and innocent-person limits; officer status alone does not establish justification. The CJI also identifies conditional physician justification under §35.10(5). These distinct rules are not an automatic exemption.';
 const common=[span(pen('121.13-A'),'offense_and_grade'),select(pen('10.00'),'serious_physical_injury_definition','10. "Serious physical injury"','\n\n11.'),select(pen('10.00'),'deadly_physical_force_definition','11. "Deadly physical force"','\n\n12.'),span(pen('121.14'),'medical_dental_affirmative_defense'),select(pen('25.00'),'affirmative_defense_burden','2. When a defense'),span(pen('35.00'),'justification_is_defense'),select(pen('25.00'),'ordinary_defense_burden','1. When a "defense,"','\n\n2.'),select(pen('35.30'),'officer_force_conditions','1. A police officer','\n3.'),select(pen('35.10'),'physician_justification','5. A duly licensed','\n6.'),select(pen('70.02'),'C_violent_classification','(b) Class C violent','\n\n(c) Class D'),select(pen('70.02'),'pre_2027_authorization','* (a) Except as provided','\n\n* (a) The sentence'),select(pen('70.02'),'ordinary_C_range','(b) For a class C felony','\n\n(c) For a class D'),select(pen('70.45'),'ordinary_C_PRS','(f) such period','\n\n2-a.'),span(pen('80.00'),'individual_fine_context')];
 const records=[];
 for(const role of ['police','peace'])for(const conduct of ['12111a','12111b','chokehold']){
  const choke=conduct==='chokehold',cji=choke?cjiChokehold:cjiObstruction;
  const status=role==='police'?[select(get('ny:CPL:1.20'),'police_status','34. "Police officer."','34-a.'),select(get('ny:EXC:846-H'),'referenced_agency_certification','(d) The council','\n\n2.')]:[select(get('ny:CPL:1.20'),'peace_status_reference','33. "Peace officer"','34. "Police officer."'),span(get('ny:CPL:2.10'),'peace_officer_categories')];
  const conductBindings=choke?[select(get('ny:EXC:837-T'),'chokehold_definition','b. uses a chokehold','\nc.'),span(pen('15.15'),'unresolved_culpability_construction')]:[select(pen('121.11'),'shared_intent','A person is guilty','\n\na.'),conduct==='12111a'?select(pen('121.11'),'inherited_act','a. applies','\n\nb.'):select(pen('121.11'),'inherited_act','b. blocks','\n\nCriminal obstruction'),select(pen('15.05'),'intent_definition','1. "Intentionally."','\n\n2.')];
  const candidateId=`ny-pen-121-13-a-${role}-${conduct}`;
  records.push({candidateId,lawId:'PEN',section:'121.13-A',scope:`${role} officer; ${choke?'separate chokehold route, EXC §837-t(1)(b)':'incorporated §121.11('+(conduct==='12111a'?'a':'b')+')'}; resulting serious physical injury or death`,officerRole:role,conductRoute:conduct,statutoryGrade:'C felony',violentClassification:'C_violent_under_70.02',summary:`A qualifying ${role} officer ${choke?'uses a chokehold or similar restraint applying pressure to the throat or windpipe in a manner that may hinder breathing or reduce intake of air':conduct==='12111a'?'with intent to impede normal breathing or blood circulation applies pressure to another person’s throat or neck':'with intent to impede normal breathing or blood circulation blocks another person’s nose or mouth'}, thereby causing serious physical injury or death. ${choke?'The separate culpability issue remains unresolved.':'No separate intent to cause the resulting injury or death is added by this candidate.'}`,roleQualification:role==='police'?'CPL §1.20(34) categories include their specified appointment, employment, assignment and agency-certification conditions. The whole definition is retained; uniform or job label alone does not establish the statutory category. EXC §846-h certification is distinct from voluntary accreditation.':'CPL §2.10 enumerates designated peace-officer categories with their own appointments, scope limits and date notes. It does not include every public employee, guard or person assisting an officer. The applicable category and date remain necessary predicates.',resultAlternatives:['serious_physical_injury','death'],pleaQualification:pleaQualification('C'),sentencingSummary:'Ordinary adult C violent determinate term: 3.5 to 15 years under §70.02(3)(b), plus 2.5 to 5 years of post-release supervision under §70.45(2)(f). The retained authorization is labelled effective until September 1, 2027; scheduled later authorization is not substituted. Multiple-offender, youth, §60.12 and other special sentencing rules require separate review.',fine:'Individual fine under §80.00: up to the greater of $5,000 or twice gain, subject to the definition and findings conditions. Corporate penalties, restitution and fees are not supplied by this summary.',defense,chronology:act,bindings:[...common,...status,...conductBindings,...sources.filter(s=>['60.01','60.05','60.12','65.00','70.00','85.00','220.10','220.30'].includes(s.section)).map(s=>span(s,'sentencing_dependency_context'))],instruction:{sourceKey:cji.sourceKey,sourceUrl:cji.sourceUrl,contentSha256:cji.contentSha256,rawDocumentRetained:false,elements:select(cji,'instruction_definition','Under our law, a person is guilty','The following'),...(choke?{culpabilityNote:select(cji,'unresolved_culpability','2 Whether Penal Law','3 Penal Law')}:{}),limit:'Reader-rendered full instruction retained; raw PDF and visual acquisition are unavailable. The instructions print 10.10(10), while the candidate definition comes from the retained statute §10.00(10). The chokehold form lists three elements but later refers to both; no two-element instruction is adopted.'},judicial,additionalDependencyHold:choke?unresolved:null,publicationStatus:choke?'held_for_culpability_reconciliation_and_publication_prerequisites':'blocked_pending_API_later_law_judicial_and_product_review',limitations:'Research alternative, not a separately numbered statutory subdivision or automatic separate count. Serious injury and death are retained alternatives, not disjoint offenses. The statute does not expressly impose an arrest-only limit. Actual role, conduct, causation and defenses remain conditional facts, not a requirement to know every future user’s facts before drafting conditional guidance.',translationDisposition:{en:'research_only',es:'untranslated_English_research_fallback',zh:'untranslated_English_research_fallback'}});
 }
 return {status:'candidate_research_no_runtime_activation',sourcePacketHash:hash(JSON.stringify(sources)),authorityPackageHash:pins.authoritiesFileSha256,counts:{newMappings:6,retainedSources:25,reusedSources:22,newReaderSources:3,authorities:4,newAuthorities:3,heldCulpabilityApplications:2,publicationReady:0},records,authorities,heldApplications:records.filter(r=>r.additionalDependencyHold).map(r=>({candidateId:r.candidateId,section:r.section,scope:r.scope,status:'held_for_culpability_reconciliation',reason:r.additionalDependencyHold,owner:'NY research / NY-F02',clearsHold:false})),scope:'Six independently bound status/conduct applications of §121.13-a. These complete the currently enumerated conduct routes at research level, not all Article 121 publication, judicial, chronological, consequence or operational requirements.',publicationPrerequisites:['Official API comparison and raw CJI acquisition/reconciliation','Chokehold culpability and current judicial/instruction reconciliation','Applicable dependency chronology, special sentencing and consequences','Exact legacy/citation identity, informational copy and translations','Selector, saved-screen, print/PDF integration and separate operational approval']};
}
export function validate(packet){if(JSON.stringify(packet)!==JSON.stringify(build()))throw Error('Aggravated strangulation candidate mismatch');return true;}
if(process.argv[1]===fileURLToPath(import.meta.url)){
 const out=new URL('candidate-review.json',here);
 if(process.argv.includes('--write'))fs.writeFileSync(out,JSON.stringify(build(),null,2)+'\n');
 else if(process.argv.includes('--check')){validate(JSON.parse(fs.readFileSync(out,'utf8')));console.log('6 officer/conduct applications; 2 culpability holds retained; no publication');}
 else throw Error('Use --write or --check');
}
