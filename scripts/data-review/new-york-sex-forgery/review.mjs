import fs from 'node:fs';
import path from 'node:path';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';
const here=path.dirname(fileURLToPath(import.meta.url));
const read=f=>JSON.parse(fs.readFileSync(path.join(here,f),'utf8'));
export const hash=t=>createHash('sha256').update(t).digest('hex');
const key=r=>'ny:PEN:'+r;
const compact=s=>s.replace(/\s+/g,' ');
export const ordinaryGrounds=['force','age','mental-disability','mental-incapacity','physical-helplessness'];
export const specializedGrounds=['e','f','g','i','j','k'];
const groundLetters={age:'a','mental-disability':'b','mental-incapacity':'c','physical-helplessness':'d'};
const contactNames={'1':'vaginal','2':'oral','3':'anal'};
export const plans=[...['1','2','3'].flatMap(scope=>ordinaryGrounds.map(ground=>({section:'130.20',scope,ground}))),...['animal','dead-human-body'].map(ground=>({section:'130.20',scope:'4',ground})),...['utter','possess'].map(ground=>({section:'170.20',scope:'whole',ground}))];
export function validateSources(sources){const seen=new Set();for(const s of sources){
 const m=/^ny:PEN:([0-9]+\.[0-9]+)$/.exec(s.sourceKey);
 if(!m||seen.has(s.sourceKey)||s.section!==m[1]||s.sourceUrl!==`https://www.nysenate.gov/legislation/laws/PEN/${m[1]}`)throw Error('Source identity mismatch');seen.add(s.sourceKey);
 if(hash(s.text)!==s.contentSha256||!/^[a-f0-9]{64}$/.test(s.pageSha256)||!s.officialTitle||!s.text.startsWith('§ '+s.section+' '))throw Error('Source integrity mismatch');
 if(s.effectiveDateStart!==null||!Number.isFinite(Date.parse(s.retrievedAt))||s.acquisitionChannel!=='senate_human_page_research_only_not_authority_API')throw Error('Research provenance mismatch');
}}
function validateAmendments(a){if(a.length!==2)throw Error('Amendment count mismatch');for(const [i,bill]of ['S3161','S8008'].entries()){const d=a[i];if(d.sourceKey!==`ny:bill:2023:${bill}`||d.sourceUrl!==`https://www.nysenate.gov/legislation/bills/2023/${bill}`||hash(d.text)!==d.contentSha256||!/^[a-f0-9]{64}$/.test(d.pageSha256)||!Number.isFinite(Date.parse(d.retrievedAt)))throw Error('Amendment integrity mismatch');}}
function span(d,role,start=0,end=d.text.length){if(!d||start<0||end<=start||end>d.text.length)throw Error('Missing exact evidence boundary');return {role,sourceKey:d.sourceKey,contentSha256:d.contentSha256,start,end,...(role.endsWith('_context')?{}:{text:d.text.slice(start,end)})};}
function selected(d,role,a,b){const start=d.text.indexOf(a);return span(d,role,start,b?d.text.indexOf(b,start):d.text.length);}
function sub(d,n,role='conduct_subdivision'){const matches=[...d.text.matchAll(/^(\d+)\. /gm)];const i=matches.findIndex(m=>m[1]===n);if(i<0)throw Error('Missing subdivision');return span(d,role,matches[i].index,i+1<matches.length?matches[i+1].index-2:d.text.lastIndexOf('\n\n'));}
const common=['10.00','15.05','25.00','60.01','65.00','70.15','80.05','80.00'];
function record(p,sources,amendments){const docs=new Map(sources.map(s=>[s.sourceKey,s]));const d=docs.get(key(p.section));const sex=p.section==='130.20';const deps=[...common,...(sex?['130.00','130.05','130.10','130.16']:['170.00','170.35'])];
 const b=[span(d,'statutory_identity',0,d.text.indexOf('\n\n')),span(d,'grading',d.text.lastIndexOf('\n\n')+2)];
 if(sex){b.push(selected(d,'shared_conduct_preamble','A person','\n\n1.'));b.push(sub(d,p.scope));}else b.push(selected(d,'conduct_subdivision','A person','\n\nCriminal possession'));
 for(const ref of deps)b.push(span(docs.get(key(ref)),'dependency_context'));
 b.push(selected(docs.get(key('70.15')),'ordinary_imprisonment','1. Class A','\n\n1-a.'));
 b.push(selected(docs.get(key('80.05')),'ordinary_fine','1. Class A','\n\n2.'));
 b.push(selected(docs.get(key('80.05')),'alternative_gain_fine','5. Alternative','\n\n6.'));
 let summary,defense='No 130.10(1) lack-of-knowledge affirmative defense is inferred for this ground.',corroboration=sex?'The special 130.16 mental-incapacity corroboration rule is not generalized to this ground.':'Article 130 corroboration rules are not applied to this forgery offense.';
 if(sex&&p.scope!=='4'){
  const definitions=docs.get(key('130.00'));const consent=docs.get(key('130.05'));
  b.push(p.scope==='1'?selected(definitions,'contact_definition','1. "Vaginal','\n\n2.'):p.scope==='2'?selected(definitions,'contact_definition','2. (a)','\n\n(b)'):selected(definitions,'contact_definition','(b) "Anal','\n\n3.'));
  b.push(selected(consent,'consent_element','1. Whether','\n\n2.'));
  if(p.ground==='force'){
   b.push(selected(consent,'consent_ground','(a) Forcible','\n\n(b)'));
   b.push(selected(definitions,'forcible_compulsion_definition','8. "Forcible','\n\n9.'));
   summary=`${contactNames[p.scope]} sexual contact without consent through forcible compulsion: intentional compulsion by physical force or the qualifying immediate-harm/kidnapping threat. Contact is not rewritten as penetration. The judicial intentional-compulsion requirement and charging-theory limits remain separately cited CJI requirements.`;
  }else{
   b.push(selected(consent,'incapacity_route','(b) Incapacity','\n\n(c)'));
   const letter=groundLetters[p.ground];const start=consent.text.indexOf(`(${letter}) `,consent.text.indexOf('3. A person'));b.push(span(consent,'consent_ground',start,consent.text.indexOf(`\n\n(${String.fromCharCode(letter.charCodeAt(0)+1)})`,start)));
   const meanings={age:'a person less than seventeen years old','mental-disability':'a mental disease or defect rendering the person incapable of appraising the nature of their conduct','mental-incapacity':'temporary inability to appraise or control conduct owing to a substance administered without consent or another act committed upon the person without consent','physical-helplessness':'unconsciousness or another physical inability to communicate unwillingness'};
   summary=`${contactNames[p.scope]} sexual contact without consent based solely on ${meanings[p.ground]}. No penetration requirement is added. This mapping does not import the distinct sexual-abuse nonacquiescence or specified third-degree-rape expressed-refusal test.`;
   if(p.ground!=='age'){const n={'mental-disability':'5','mental-incapacity':'6','physical-helplessness':'7'}[p.ground];b.push(selected(definitions,'incapacity_definition',`${n}. "`,`\n\n${Number(n)+1}.`));b.push(selected(docs.get(key('130.10')),'affirmative_defense','1. In any','\n\n2.'));defense='Under 130.10(1), lack of knowledge of the facts or conditions responsible for mental disability, mental incapacity or physical helplessness is an affirmative defense when lack of consent is based solely on that incapacity. Section 25.00 distinguishes its burden from an ordinary defense.';}
   if(['age','mental-disability'].includes(p.ground)){b.push(selected(docs.get(key('130.10')),'marriage_defense','4. In any',null));b.push(selected(definitions,'marriage_definition','4. For','\n\n5.'));defense+=' The separate 130.10(4) marriage defense applies to the specified age/mental-disability grounds, with the marriage definition and applicable law needing date-specific review; it is not extended to every incapacity or to forcible compulsion.';}
   if(['mental-disability','mental-incapacity'].includes(p.ground)){b.push(span(docs.get(key('130.16')),'corroboration_rule'));corroboration='Where lack of consent rests solely on mental defect or mental incapacity, 130.16 requires evidence beyond the complainant’s testimony tending to establish the specified attempted contact and connect the defendant. Physical helplessness or age alone is not substituted for those statutory grounds.';}
  }
 }else if(sex){summary=`Sexual conduct with ${p.ground==='animal'?'an animal':'a dead human body'} under 130.20(4). The incorporated definition includes the enumerated contact forms; this is not narrowed to intercourse alone. Judicial construction and the interaction of article definitions remain publication prerequisites.`;b.push(selected(docs.get(key('130.00')),'sexual_conduct_definition','10. "Sexual conduct','\n\n11.'));}
 else{summary=`${p.ground==='utter'?'Uttering':'Possessing'} a forged instrument, knowing it is forged AND intending to defraud, deceive or injure another. Knowledge does not itself establish intent. Under the cited CJI judicial limitation, the intent includes causing harm; mere deception is not automatically enough. The person need not be the forger.`;b.push(selected(docs.get(key('170.00')),'forged_definition','7. "Forged','\n\n8.'));b.push(span(docs.get(key('170.35')),'same_instrument_limitation'));defense='Being the forger is not a defense to possession, but 170.35 bars conviction of both forgery and criminal possession concerning the same instrument. This does not authorize duplicative convictions for the two alternative acts mapped here.';}
 if(sex){for(const a of amendments)b.push(span(a,'enactment_context'));}
 return {candidateId:`ny-pen-${p.section.replace('.','-')}-${p.scope}-${p.ground}`,section:p.section,scope:p.scope,ground:p.ground,officialTitle:d.officialTitle,summary,statutoryGrade:'class A misdemeanor',defense,corroboration,
 sentencingSummary:'If imprisonment is imposed, no more than 364 days. Ordinary individual fine up to $1,000, or an alternative fine up to twice gain under 80.05(5), incorporating 80.00(2)–(3). Corporate fines, restitution, fees, registration consequences and special dispositions are not resolved here.',
 chronology:sex?'The 2024 contact/renumbering framework applies to offenses committed on or after September 1, 2024 under the retained enactment chain. Later dependency amendments and individual offense-date law still require review; the Senate page revision date is not the effective date.':'Current-section research only. The 2021 vaccine-card definition and other dependency chronology must be matched to the offense date before publication.',publicationStatus:'blocked_pending_API_legal_dates_CJI_and_product_review',bindings:b};}
function held(sources){const d=sources.find(s=>s.sourceKey===key('130.05'));return ['1','2','3'].flatMap(scope=>specializedGrounds.map(ground=>{const start=d.text.indexOf(`(${ground}) `);const next=ground==='k'?d.text.length:d.text.indexOf(`\n\n(${String.fromCharCode(ground.charCodeAt(0)+1)})`,start);return {candidateId:`ny-pen-130-20-${scope}-institution-${ground}-held`,section:'130.20',scope,consentScope:`130.05(3)(${ground})`,status:'held_specialized_status_and_dependency_review',reason:'Institutional/custodial employee, status, duty, notice, marriage and incorporated-law predicates remain unreviewed. Ordinary incapacity mappings do not clear this application.',bindings:[span(d,'held_consent_ground',start,next)]};}));}
function amendmentBindings(a){
 const start=a[0].text.search(/§\s+51\./),end=a[0].text.search(/§\s+52\./);
 return [span(a[0],'130.20_2024_rewrite',start,end),span(a[1],'amended_commencement',a[1].text.search(/§\s+45\./))];
}
function expected(sources,a){return {status:'candidate_research_no_runtime_activation',baseCommit:'38842e5c4aa002db4ea940352785af79dde8ee1b',sourcePacketHash:hash(JSON.stringify(sources)),amendmentPacketHash:hash(JSON.stringify(a)),counts:{primarySections:2,mappedAlternatives:19,heldApplications:18,retainedStatutes:16,reusedStatutes:10,newlyAcquiredStatutes:6,retainedAmendments:2,publishedChoices:0,verifiedLiveChoices:null},records:plans.map(p=>record(p,sources,a)),heldApplications:held(sources),excludedConsentGrounds:[{scope:'130.05(3)(h)',reason:'Its enumerated treatment-provider offenses do not include 130.20; it is not an additional 130.20 mapping or hold.'}],amendmentBindings:amendmentBindings(a)};}
export function validatePacket(p,sources,a){validateSources(sources);validateAmendments(a);if(JSON.stringify(p)!==JSON.stringify(expected(sources,a)))throw Error('Candidate meaning or binding mismatch');const used=new Set();for(const r of p.records){if(!compact(r.bindings.find(b=>b.role==='grading').text).includes(r.statutoryGrade))throw Error('Unsupported grade');for(const b of r.bindings)used.add(b.sourceKey);}if(used.size!==18||new Set([...p.records,...p.heldApplications].map(r=>r.candidateId)).size!==37)throw Error('Unused source or duplicate identity');if(!compact(p.amendmentBindings[0].text).includes('4. He or she')||!p.amendmentBindings[1].text.includes('SEPTEMBER 1, 2024'))throw Error('Missing enactment boundary');}
export function build(sources=read('candidate-sources.json'),a=read('candidate-amendments.json')){const p=expected(sources,a);validatePacket(p,sources,a);return p;}
if(process.argv[1]&&path.resolve(process.argv[1])===fileURLToPath(import.meta.url)){const output=JSON.stringify(build(),null,2)+'\n';const target=path.join(here,'candidate-review.json');if(process.argv.includes('--check')){if(fs.readFileSync(target,'utf8')!==output)throw Error('Artifact drift');console.log('19 research alternatives,18 held applications,16 statutes and2 amendments replayed; no activation.');}else fs.writeFileSync(target,output);}
