/** Replayed research qualifications attached to the full inventory; never clearance. */
import {evidenceFiles} from '../new-york-theft-court/review.mjs';
import {originalFiles} from './property-court.mjs';
import fs from 'node:fs';
import path from 'node:path';
import {pathToFileURL,fileURLToPath} from 'node:url';
import {createHash} from 'node:crypto';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const hash=x=>createHash('sha256').update(x).digest('hex');
export const qualificationSpecs=[
 ['new-york-theft-court','candidate-profile.json','records','theft_court_models',evidenceFiles],
 ['new-york-stolen-property-inferences','candidate-profile.json','records','stolen_property_conditional_inferences',['candidate-sources.json','comparison.json','instruction-checks.json']],
 ['new-york-predicate-procedures','candidate-profile.json','records','predicate_procedure_and_conditional_sentence',['candidate-sources.json','reused-sources.json','judicial-excerpts.json','enactment.json','parents.json','pins.json']],
 ['new-york-sanitarian-qualifications','candidate-profile.json','records','sanitarian_title_qualification',['evidence.json','pins.json','evidence/nyc-title-31215.pdf','evidence/nyc-exam-5142.pdf','evidence/state-title-4412200.pdf','part-11-browser.json','title-10-notice.json','committee-26-16.json','evidence/committee-26-16.pdf','check-committee-pages.py']],
 ['new-york-strangulation','candidate-review.json','qualifications','strangulation_instruction_and_chronology',[
  'authorities.json','pins.json','candidate-sources.json','check-court.py',
  ...['121.11','121.12','121.13'].flatMap(section=>['court-'+section+'.json','court-originals/'+section+'.pdf'])
 ]],
 ['new-york-religious-property','candidate-profile.json','records','religious_property_incorporation_and_application',['enactment.json','pins.json','candidate-sources.json']],
 ['new-york-informational-copy','candidate-copy.json','rows','informational_copy',['claim-of-right-judicial-excerpts.json','stolen-property-instruction-excerpts.json']],
 ['new-york-misdemeanor-chronology','candidate-chronology.json','records','2019_misdemeanor_imprisonment_chronology',['enactments.json']],
 ['new-york-mischief-history','candidate-profile.json','records','mischief_amendment_2008',['A614.json']],
 ['new-york-mischief-trespass-instructions','candidate-instructions.json','records','instruction_qualifications',['instruction-excerpts.json','enclosure-court.mjs','enclosure-court.json','enclosure-court.pdf','check-enclosure.py']],
 ['new-york-property-remaining-instructions','candidate-instructions.json','records','instruction_qualifications',['railroad-court.mjs','railroad-court.json','railroad-court.pdf','railroad.mjs','railroad.json','S3451B.pdf','check-railroad.py','instruction-excerpts.json']],
 ['new-york-school-camp-instructions','candidate-instructions.json','records','instruction_qualifications',['instruction-excerpts.json','camp-offense.mjs','camp-offense.json','camp-followup.mjs','camp-followup-evidence.json','camp-regulations.mjs','camp-regulations.json','regulations/historical.pdf','regulations/committee.pdf','regulations/adoption.pdf','camp-comparison.mjs','camp-browser.json','regulations/final.pdf','check-camp-pages.py','camp-court.json','court/camp.pdf']]
];
export async function loadQualifications(){
 const profiles=[];
 for(const [name,file,rowsField,kind,extra]of qualificationSpecs){
  const directory=path.join(root,name),raw=fs.readFileSync(path.join(directory,file),'utf8'),packet=JSON.parse(raw);
  const module=await import(pathToFileURL(path.join(directory,'review.mjs')).href);
  if(JSON.stringify(module.build())!==JSON.stringify(packet))throw Error('Qualification research replay mismatch');
  const artifacts=[file,'review.mjs',...extra,...originalFiles(name)].map(f=>({path:`scripts/data-review/${name}/${f}`,sha256:hash(fs.readFileSync(path.join(directory,f)))}));
  if(originalFiles(name).length)for(const shared of ['property-court.mjs','check-property-court.py']){
   artifacts.push({path:'scripts/data-review/new-york-readiness/'+shared,sha256:hash(fs.readFileSync(path.join(root,'new-york-readiness',shared)))});
  }
  profiles.push({name,kind,rowsField,packetHash:hash(raw),artifacts,packet});
 }
 return profiles;
}
export function checkBindings(value,sources){
 if(!value||typeof value!=='object')return;
 if(typeof value.sourceKey==='string'&&/^ny:(PEN|CPL|FCT|PBH|RPA|COR|JUD|VAT|GBS|RCO|RPT|EDN|MHY|SOS|PBG|CVP|GMU|PBS|EXC):/.test(value.sourceKey)){
  const source=sources.find(s=>s.sourceKey===value.sourceKey);
  if(!source)throw Error('Qualification statute missing from comparison');
  if(value.contentSha256){
   const version=source.versions.find(v=>v.contentSha256===value.contentSha256);
   if(!version||hash(version.text)!==version.contentSha256)throw Error('Qualification version missing from comparison');
   if(Number.isInteger(value.start)&&Number.isInteger(value.end)&&version.text.slice(value.start,value.end)!==value.text)throw Error('Qualification statute span mismatch');
  }
 }
 for(const child of Object.values(value))checkBindings(child,sources);
}
export function attachQualifications(research,profiles){
 const inventory=structuredClone(research.inventory);
 const qualified=[];
 for(const p of profiles){
  checkBindings(p.packet,research.sources);
  const rows=p.packet[p.rowsField];if(!Array.isArray(rows))throw Error('Qualification rows missing');
  for(const row of rows){
   const matches=inventory.records.filter(r=>r.id===row.id&&r.section===row.section);
   if(matches.length!==1)throw Error('Qualification parent identity ambiguous or absent');
   const r=matches[0];
   (r.researchQualifications??=[]).push({profile:p.name,kind:p.kind,packetHash:p.packetHash,status:'research_supplied_product_integration_and_review_pending',publicationReady:false,qualification:structuredClone(row)});
  }
  qualified.push({name:p.name,kind:p.kind,packetHash:p.packetHash,artifacts:p.artifacts,rows:rows.length,context:Object.fromEntries(Object.entries(p.packet).filter(([key])=>key!==p.rowsField)),status:'replayed_research_not_publication_clearance',remainingRequirements:p.packet.remainingRequirements??[],scope:p.packet.scope??null,holds:p.packet.holds??[],statements:p.packet.statements??[]});
 }
 inventory.qualificationProfiles=qualified;
 inventory.counts.qualificationProfiles=qualified.length;
 // These are supplemental qualification holds, not new charge rows or replacements
 // for the existing full-state held applications.
 inventory.qualificationHolds=profiles.flatMap(p=>[
  ...(p.packet.holds??[]).map(h=>({profile:p.name,...h,clearsHold:false})),
  ...p.packet[p.rowsField].filter(r=>r.status?.includes('hold')).map(r=>({profile:p.name,id:r.id,section:r.section,subdivision:r.subdivision,scope:r.scope,status:r.status,clearsHold:false}))
 ]);
 const registration=inventory.consequences.filter(c=>c.section==='130.20');
 inventory.registrationPrerequisite={...inventory.registrationPrerequisite,researchStatus:registration.length?'research_supplied_integration_and_application_review_pending':'research_not_supplied',researchStatements:registration.map(c=>({packet:c.packet,id:c.id,scope:c.scope})),meaning:'Retained registration research is supplied separately from offense mappings. Its limits, duration/risk distinctions, duties, exemptions, conduct-date application, translations and product integration still require review; an API match is not clearance.'};
 return {...research,inventory};
}
