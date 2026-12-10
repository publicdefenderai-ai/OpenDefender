/** Research follow-up for six exact public-service assault applications. No runtime writes. */
import fs from 'node:fs';import {createHash} from 'node:crypto';import {fileURLToPath} from 'node:url';
import {build as parentBuild} from '../new-york-assault-injury/review.mjs';
const here=new URL('./',import.meta.url),read=f=>JSON.parse(fs.readFileSync(new URL(f,here),'utf8'));
export const hash=s=>createHash('sha256').update(s).digest('hex');
const parent=parentBuild(),parentSources=read('../new-york-assault-injury/candidate-sources.json');
const common=parentSources.filter(s=>['120.05','10.00','15.05','25.00','60.01','60.05','60.12','65.00','70.00','70.02','70.45','80.00','85.00','1.20','220.10','220.30'].includes(s.section));
const specs=[
  {
    "scope": "3-a",
    "alternative": "investigation",
    "act": "434",
    "dependencies": [
      "ny:SOS:2",
      "ny:SOS:61"
    ],
    "summary": "With intent to prevent the investigation or response, causing physical injury to an employee of a local social services district directly involved in investigating or responding to alleged abuse or neglect of a child, vulnerable elderly person, or incompetent or physically disabled person. The actor must not be that child or protected person. Employee status alone is insufficient: the specified investigation or response and direct involvement must be established. The statute expressly includes releasing or failing to control an animal under circumstances evincing intent that it obstruct the employee’s lawful activities; an accidental animal incident alone does not establish that intent."
  },
  {
    "scope": "3-a",
    "alternative": "assistance",
    "act": "434",
    "dependencies": [
      "ny:SOS:2",
      "ny:SOS:61"
    ],
    "summary": "With intent to prevent an employee of a local social services district directly involved in providing public assistance and care from performing their job, causing physical injury to that employee. This alternative requires intent to prevent performance of the job; it does not add a separate intent-to-cause-injury element. The investigation alternative’s protected-person actor exclusion is not transferred here. It is not a rule covering every public employee or service. The statute expressly includes releasing or failing to control an animal under circumstances evincing intent that it obstruct the employee’s lawful activities; an accidental animal incident alone does not establish that intent."
  },
  {
    "scope": "11-a",
    "alternative": "investigation",
    "act": "434",
    "dependencies": [
      "ny:SOS:2",
      "ny:SOS:61"
    ],
    "summary": "With intent to cause physical injury, causing physical injury to an employee of a local social services district directly involved in investigating or responding to alleged abuse or neglect of a child, vulnerable elderly person, or incompetent or physically disabled person. The actor must not be that child or protected person. Employee status alone is insufficient: the specified investigation or response and direct involvement must be established."
  },
  {
    "scope": "11-a",
    "alternative": "assistance",
    "act": "434",
    "dependencies": [
      "ny:SOS:2",
      "ny:SOS:61"
    ],
    "summary": "With intent to prevent an employee of a local social services district directly involved in providing public assistance and care from performing their job, causing physical injury to that employee. This alternative requires intent to prevent performance of the job; it does not add a separate intent-to-cause-injury element. The investigation alternative’s protected-person actor exclusion is not transferred here. It is not a rule covering every public employee or service."
  },
  {
    "scope": "3-b",
    "alternative": "nycha",
    "act": "197",
    "dependencies": [
      "ny:PBG:401"
    ],
    "summary": "With intent to prevent a New York City Housing Authority employee from performing lawful duties while located on housing project grounds, real property or a building owned, managed or operated by that authority, causing physical injury to that employee. Both the actual employment and qualifying location are required; not any housing worker, private landlord, tenant or off-site encounter."
  },
  {
    "scope": "11-b",
    "alternative": "nycha",
    "act": "197",
    "dependencies": [
      "ny:PBG:401"
    ],
    "summary": "With intent to cause physical injury, causing physical injury to a New York City Housing Authority employee performing lawful duties while on housing project grounds, real property or a building owned, managed or operated by that authority. Both the actual employment and qualifying location are required; not any housing worker, private landlord, tenant or off-site encounter."
  }
];
const pins={"434": {"sourceKey": "ny:enactment:2012:434", "bill": "2011-s7720", "sourceUrl": "https://www.nysenate.gov/legislation/bills/2011/s7720", "contentSha256": "c780c7a6e955669643d273426883a8fefcbf3b8afc28f8c58f442b26943c6ac9", "signatureRowSha256": "133675e999a3cfaca3cfd6bcd66d42520aafa6212cc7dae5d370b37ad5bfbf1c", "signedDate": "2012-08-17", "effectiveDate": "2012-11-01"}, "197": {"sourceKey": "ny:enactment:2014:197", "bill": "2013-s3965a", "sourceUrl": "https://www.nysenate.gov/legislation/bills/2013/2013-s3965a", "contentSha256": "151a6b8baf4afc229906bb8b1d26608d385e59460991cd2ea82915f852731c06", "signatureRowSha256": "56588d61e1ebde0863cfbd2611f37226f91fc50a981d38f21c1b4bf2ef59b501", "signedDate": "2014-08-04", "effectiveDate": "2014-09-03"}};
const newSourceHashes={"ny:SOS:2": "7fcbc3e2dd2205d6597b084b87245f32883631076e17cf1838a9dfb1191b5b4f", "ny:SOS:61": "f5ed95aff7770e9c58b53d03d031b4e067f80eb884f1dea5f9e3a5dc5157f300", "ny:PBG:401": "6c3a8984d40618f64a56831c0bbe904ad8064f5b66b34c74d5ccdd2afe45667e"};
function sourceCheck(sources){
 if(sources.length!==19||new Set(sources.map(s=>s.sourceKey)).size!==19)throw Error('Source scope changed');
 for(const s of sources){const m=/^ny:(PEN|CPL|SOS|PBG):([0-9]+(?:\.[0-9]+)?)$/.exec(s.sourceKey);if(!m||s.section!==m[2]||s.sourceUrl!==`https://www.nysenate.gov/legislation/laws/${m[1]}/${m[2]}`||hash(s.text)!==s.contentSha256||!s.text.startsWith('§ '+s.section)||!Number.isFinite(Date.parse(s.retrievedAt)))throw Error('Invalid statute evidence');}
 for(const [key,digest] of Object.entries(newSourceHashes))if(sources.find(s=>s.sourceKey===key)?.contentSha256!==digest)throw Error('Reviewed definition version changed');
 for(const s of common)if(JSON.stringify(sources.find(x=>x.sourceKey===s.sourceKey))!==JSON.stringify(s))throw Error('Parent evidence replaced');
}
const span=(s,role,start=0,end=s.text.length)=>({role,sourceKey:s.sourceKey,contentSha256:s.contentSha256,start,end,text:s.text.slice(start,end)});
export function build(sources=read('candidate-sources.json'),acts=read('enactments.json'),instructions=read('instruction-excerpts.json')){
 sourceCheck(sources);
 if(acts.length!==2||new Set(acts.map(a=>a.chapter)).size!==2)throw Error('Enactment count');
 for(const a of acts){const pin=pins[a.chapter];if(!pin||Object.entries(pin).some(([k,v])=>a[k]!==v)||hash(a.text)!==pin.contentSha256||hash(a.signatureRowHtml)!==pin.signatureRowSha256||!a.signatureRowHtml.includes('signed chap.'+a.chapter))throw Error('Enactment identity or commencement changed');}
 const raw=fs.readFileSync(new URL('instruction-excerpts.json',here),'utf8');if(hash(raw)!=='d3ea6a6614dc4cfca25ebca71941c7e087574e5e790017db0e2bb5a7ab72d975'||JSON.stringify(instructions)!==JSON.stringify(JSON.parse(raw)))throw Error('Instruction excerpts changed');
 const sentence=parent.records.find(r=>r.section==='120.05'&&r.scope==='1');
 const records=specs.map(p=>{
  const held=parent.heldAlternatives.find(h=>h.scope===p.scope);if(!held)throw Error('Missing original hold');
  const bindings=[...held.bindings,...common.filter(s=>s.section!=='120.05').map(s=>span(s,'shared_sentencing_definition_context')),...p.dependencies.map(k=>span(sources.find(s=>s.sourceKey===k),'employment_definition_context'))];
  for(const b of bindings){const s=sources.find(s=>s.sourceKey===b.sourceKey);if(!s||s.contentSha256!==b.contentSha256||s.text.slice(b.start,b.end)!==b.text)throw Error('Parent subdivision binding changed');}
  const act=acts.find(a=>a.chapter===p.act),social=p.act==='434';
  return {candidateId:`ny-pen-120-05-${p.scope}-${p.alternative}`,section:'120.05',scope:p.scope,alternative:p.alternative,summary:p.summary,statutoryGrade:'D felony',violentClassification:'D_violent_under_70.02',sentencingSummary:sentence.sentencingSummary,pleaQualification:sentence.pleaQualification,fine:sentence.fine,limitations:sentence.limitations,
   employmentLimits:social?'SOS §2(7), (18) and §61 provide contextual definitions of the district and public assistance and care. The definitions are stated for the Social Services Law; this research does not automatically import every definition into the Penal Law, decide actual employment or create a new age/disability threshold. The investigation branch retains the statute’s exact protected-person categories.':'PBG §401 establishes NYCHA identity, not any particular employer relationship, property ownership, management, operation or lawful duty. Chapter 197 §2 expressly preserves other assault provisions applicable to police, peace or special officers; no exclusivity is inferred.',
   chronology:{effectiveDate:act.effectiveDate,signedDate:act.signedDate,enactmentKey:act.sourceKey,enactmentHash:act.contentSha256,rule:social?'First November after August 17, 2012 is November 1, 2012.':'The thirtieth day after August 4, 2014 is September 3, 2014.',limits:'Initial branch commencement only; earlier conduct and historical definitions or sentencing require applicable versions.'},
   instruction:instructions.find(i=>i.scope===p.scope)??{status:'full_instruction_acquisition_and_review_remain_required',scope:p.scope},translationDisposition:{en:'research_source_language',es:'untranslated',zh:'untranslated'},publicationStatus:'blocked_pending_API_applicable_dates_full_CJI_language_and_product_review',bindings};
 });
 return {status:'candidate_research_no_runtime_or_activation',baseCommit:'885fdb7cf22b6591550897ebd4bb8196ce44cce2',sourcePacketHash:hash(JSON.stringify(sources)),enactments:acts,counts:{records:6,subdivisions:4,reusedSources:16,newSources:3,sources:19,enactedChapters:2,publishedChoices:0},records,
 priorHoldDispositions:[...new Set(records.map(r=>r.scope))].map(scope=>({candidateId:`ny-pen-120-05-${scope}-held`,replacementCandidateIds:records.filter(r=>r.scope===scope).map(r=>r.candidateId),status:'statutory_dependency_and_initial_enactment_research_supplied_publication_still_blocked',reason:'Each alternative has its own intent, employee-duty and actor/location predicates; original hold remains visible with this research follow-up.'})),
 publicationPrerequisites:['Official API source comparison remains outstanding','Actual employment, location, lawful duty and applicable definition/sentencing versions require review; no automatic factual determination','Full CJI packaging and legal application review remain; retained excerpts are not full documents','Reviewed language and actual selector/saved-guidance/print/export integration remain; no runtime content supplied','Other specialized assault branches and all existing state holds remain in scope']};
}
export function validate(packet,sources,acts,instructions){if(JSON.stringify(packet)!==JSON.stringify(build(sources,acts,instructions)))throw Error('Public-service assault candidate changed');return true;}
if(process.argv[1]===fileURLToPath(import.meta.url)){
 const p=build();if(process.argv.includes('--write'))fs.writeFileSync(new URL('candidate-review.json',here),JSON.stringify(p,null,2)+'\n');else if(process.argv.includes('--check')){validate(read('candidate-review.json'));console.log('6 alternatives across 4 subdivisions; 19 sources; 2 enacted chapters; no publication');}else throw Error('Use --write or --check');
}
