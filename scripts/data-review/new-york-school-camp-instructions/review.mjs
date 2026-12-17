import {replayOriginals} from '../new-york-readiness/property-court.mjs';
/** Candidate-only subdivision qualifications. Never writes runtime or receipt paths. */
import fs from 'node:fs';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';
import {campFollowup} from './camp-followup.mjs';
const here=new URL('./',import.meta.url),hash=s=>createHash('sha256').update(s).digest('hex');
const bytes=fs.readFileSync(new URL('instruction-excerpts.json',here),'utf8');
export function instructions(input=bytes){
 if(hash(input)!=='78be91affd37080286e81827f16695895a87e93fb9310fe9e541e3040925350a')throw Error('Instruction package mismatch');
 const p=JSON.parse(input);for(const s of p.instructions)if(hash(s.text)!==s.excerptSha256)throw Error('Excerpt mismatch');return p;
}
const specs=[
 ['school-posted','b','school','The school application of §140.10(b) concerns a building used as an elementary or secondary school and conspicuously posted entry/use rules. The instruction requires awareness both of lacking license or privilege and of violating those rules. Mere presence, a generic warning, or a rule violation without the required knowledge does not replace these elements.'],
 ['school-city-request','c','school','Section 140.10(c) concerns a school building or real property within a city whose population exceeds one million. It requires a personally communicated request to leave by a principal, custodian or other person in charge, and awareness of both the lack of license or privilege and violation of that request. Posted rules alone do not establish this branch.'],
 ['school-outside-city-request','d','school','Section 140.10(d) concerns a school building or real property outside a city whose population exceeds one million. Its personal-request list expressly includes a school board member or trustee, as well as a principal, custodian or other person in charge. Awareness of the lack of license or privilege and violation of that request remains required.'],
 ['overnight-camp-posted','b','overnight','The overnight-camp application of §140.10(b) requires the specified building use and conspicuously posted entry/use rules, together with knowing unlawful entry or remaining. PBH §1392(1) defines the camp by supervised organized activities for persons under eighteen and provision for overnight occupancy, subject to the commissioner’s exception power. The definition of the overall camp property does not remove the offense branch’s building requirement. The camp instruction text is supplied in the follow-up; operative regulatory and case-specific applicability remain held.'],
 ['day-camp-posted','b','day','The summer-day-camp application of §140.10(b) retains the building and conspicuously posted-rule requirements. PBH §1392(2) specifies scheduled use between June 1 and September 15 by children under sixteen, supervised organized activities involving nonpassive recreation with significant injury risk as defined by departmental rules, less than twenty-four hours per day, and no overnight provision. Regulatory definitions and exception powers remain material; not every summer activity is a qualifying camp. The separately defined traveling camp is not silently substituted. The camp instruction text is supplied in the follow-up; operative regulatory and case-specific applicability remain held.']
];
export function build(){
 replayOriginals('new-york-school-camp-instructions');
 const sources=JSON.parse(fs.readFileSync(new URL('../new-york-first-pass/candidate-sources.json',here),'utf8'));
 const mental=JSON.parse(fs.readFileSync(new URL('../new-york-trespass-order/candidate-sources.json',here),'utf8')).find(x=>x.sourceKey==='ny:PEN:15.05');
 const deps=['ny:PEN:140.10','ny:PEN:140.00','ny:PBH:1392'].map(k=>sources.find(x=>x.sourceKey===k)).concat(mental);
 for(const s of deps)if(!s||hash(s.text)!==s.contentSha256)throw Error('Statutory source mismatch');
 const statute=deps[0],e=instructions(),followup=campFollowup(deps,e.instructions.find(s=>s.subdivision==='(b)'));
 const records=specs.map(([scope,subdivision,kind,summary])=>{
  const start=statute.text.indexOf(`(${subdivision}) `),end=statute.text.indexOf(`(${String.fromCharCode(subdivision.charCodeAt(0)+1)}) `,start+4);
  if(start<0||end<=start)throw Error('Subdivision missing');
  return {scope,id:'ny-trespass-after-warning',section:'140.10',subdivision:`(${subdivision})`,status:kind==='school'?'instruction_qualification_only':'camp_regulation_and_application_hold',summary,statutoryLead:statute.text.slice(0,statute.text.indexOf('(a) ')),statutoryEvidence:{sourceKey:statute.sourceKey,contentSha256:statute.contentSha256,retrievedAt:statute.retrievedAt,start,end,text:statute.text.slice(start,end)},instructionEvidence:kind==='school'?e.instructions.find(s=>s.subdivision===`(${subdivision})`):followup.applications.find(s=>s.scope===scope).instructionEvidence,...(kind==='school'?{}:{campQualification:followup.applications.find(s=>s.scope===scope)}),campDefinition:kind==='school'?null:{sourceKey:'ny:PBH:1392',subdivision:kind==='overnight'?'(1)':'(2)'},publicationReady:false};
 });
 return {status:'candidate_only_no_publication_or_activation',instructionPackageSha256:hash(bytes),records,dependencies:deps,campFollowup:followup,licenseQualification:'PEN §140.00(5) governs license or privilege, including lawful personal orders for public premises and school permission/legitimate-purpose qualifications. No blanket requirement to produce identification or written permission is inferred for every school visitor. School-specific wording is not automatically applied to camps.',remainingRequirements:['Complete CJI document acquisition; operative regulatory definitions/exceptions and case-specific camp application','Remaining school and definition chronology, earlier conduct and applicable versions, since printed CJI dates are not enactment proof','API comparison and exact identity/citation integration','Language and product review; this packet is English research, not translated published content','All runtime holds and prior separate qualification holds remain unchanged']};
}
export function validate(p){if(JSON.stringify(p)!==JSON.stringify(build()))throw Error('Instruction candidate mismatch');return true;}
if(process.argv[1]===fileURLToPath(import.meta.url)){const out=new URL('candidate-instructions.json',here);if(process.argv.includes('--write'))fs.writeFileSync(out,JSON.stringify(build(),null,2)+'\n');else if(process.argv.includes('--check')){validate(JSON.parse(fs.readFileSync(out,'utf8')));console.log('3 school qualifications + 2 camp follow-ups with regulation/application holds / 1 existing identity; no publication');}else throw Error('Use --write or --check');}
