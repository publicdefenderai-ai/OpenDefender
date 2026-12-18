/** Bounded view of the existing collector. This is not a publication decision. */
import {evidenceFiles} from '../new-york-theft-court/review.mjs';
import {originalFiles} from './property-court.mjs';
import {checkBindings} from './qualifications.mjs';
import fs from 'node:fs';
import path from 'node:path';
import {pathToFileURL,fileURLToPath} from 'node:url';
import {createHash} from 'node:crypto';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'../../..');
const digest=s=>createHash('sha256').update(s).digest('hex');
export const firstIds=['ny-petit-larceny','ny-criminal-possession-of-stolen-property','ny-vandalism','ny-trespass-after-warning'];
const artifactSpecs=[
 ['new-york-theft-court','candidate-profile.json',evidenceFiles],
 ['new-york-stolen-property-inferences','candidate-profile.json',['candidate-sources.json','comparison.json','instruction-checks.json']],
 ['new-york-first-pass','candidate-review.json',['candidate-sources.json','overlay-baseline.json','baseline.json']],
 ['new-york-informational-copy','candidate-copy.json',['claim-of-right-judicial-excerpts.json','stolen-property-instruction-excerpts.json']],
 ['new-york-misdemeanor-chronology','candidate-chronology.json',['enactments.json']],
 ['new-york-mischief-history','candidate-profile.json',['A614.json']],
 ['new-york-mischief-trespass-instructions','candidate-instructions.json',['instruction-excerpts.json','enclosure-court.mjs','enclosure-court.json','enclosure-court.pdf','check-enclosure.py']],
 ['new-york-property-remaining-instructions','candidate-instructions.json',['railroad-court.mjs','railroad-court.json','railroad-court.pdf','railroad.mjs','railroad.json','S3451B.pdf','check-railroad.py','instruction-excerpts.json']],
 ['new-york-school-camp-instructions','candidate-instructions.json',['instruction-excerpts.json','camp-offense.mjs','camp-offense.json','camp-followup.mjs','camp-followup-evidence.json','camp-regulations.mjs','camp-regulations.json','regulations/historical.pdf','regulations/committee.pdf','regulations/adoption.pdf','camp-comparison.mjs','camp-browser.json','regulations/final.pdf','check-camp-pages.py','camp-court.json','court/camp.pdf']]
];
async function replayArtifacts(){
 const artifacts=[];const packets={};
 for(const [folder,file,extra]of artifactSpecs){
  const dir=path.join(root,'scripts/data-review',folder),raw=fs.readFileSync(path.join(dir,file),'utf8');
  const module=await import(pathToFileURL(path.join(dir,'review.mjs')).href),packet=JSON.parse(raw);
  if(JSON.stringify(module.build())!==JSON.stringify(packet))throw Error('First-publication prerequisite replay mismatch');
  packets[folder]=packet;
  for(const f of [file,...extra,...originalFiles(folder),'review.mjs']){const relative=`scripts/data-review/${folder}/${f}`;artifacts.push({path:relative,sha256:digest(fs.readFileSync(path.join(root,relative))),status:'replayed_research_not_legal_clearance'});}
 }
 for(const shared of ['property-court.mjs','check-property-court.py']){
  const relative='scripts/data-review/new-york-readiness/'+shared;
  artifacts.push({path:relative,sha256:digest(fs.readFileSync(path.join(root,relative))),status:'replayed_research_not_legal_clearance'});
 }
 return {artifacts,packets};
}
export async function firstPublication(research){
 const {artifacts,packets}=await replayArtifacts();
 const first=packets['new-york-first-pass'].records;
 if(first.length!==4||first.some((r,i)=>r.id!==firstIds[i]))throw Error('Unexpected first-pass identity scope');
 const needed=new Set(first.flatMap(r=>r.bindings.map(b=>b.sourceKey)));
 // Knowledge definition used by the merged instruction packet is not in all parent bindings.
 needed.add('ny:PEN:15.05');
 needed.add('ny:PEN:145.13');
 // Keep the obtain and claim-of-right evidence even if the original parent bindings change.
 needed.add('ny:PEN:155.00');
 needed.add('ny:PEN:155.15');
 needed.add('ny:PEN:155.30');
 needed.add('ny:PEN:155.40');
 const inferences=packets['new-york-stolen-property-inferences'].records;
 for(const row of inferences)for(const b of row.bindings)needed.add(b.sourceKey);
 const sources=research.sources.filter(s=>needed.has(s.sourceKey));
 if(sources.length!==needed.size)throw Error('Missing bounded comparison dependency');
 for(const s of sources){if(s.sourceKey!==`ny:${s.lawId}:${s.section}`||!s.versions.length)throw Error('Invalid bounded identity');for(const v of s.versions)if(digest(v.text)!==v.contentSha256)throw Error('Bounded source hash mismatch');}
 checkBindings(packets['new-york-mischief-history'],sources);
 checkBindings(packets['new-york-theft-court'],sources);
 const instructionRecords=packets['new-york-mischief-trespass-instructions'].records;
 for(const r of instructionRecords){const b=r.mentalStateEvidence,s=sources.find(s=>s.sourceKey===b.sourceKey);if(!s?.versions.some(v=>v.contentSha256===b.contentSha256))throw Error('Instruction dependency missing from retained versions');}
 const ownership=research.inventory.dependencyProfiles?.find(p=>p.name==='new-york-property-ownership');
 if(!ownership||!sources.find(s=>s.sourceKey==='ny:PEN:145.13')?.versions.some(v=>v.contentSha256===ownership.definitionHash))throw Error('Ownership dependency missing');
 for(const r of [...first,...inferences])for(const b of r.bindings){const s=sources.find(s=>s.sourceKey===b.sourceKey);if(!s.versions.some(v=>v.contentSha256===b.contentSha256))throw Error('Parent binding missing from retained versions');}
 const byId=new Map(research.inventory.records.filter(r=>r.packet==='new-york-first-pass').map(r=>[r.id,r]));
 const scopes={
  'ny-petit-larceny':{proposedScope:'155.25 with applicable155.05 theories and judicially qualified155.15; no value ceiling invented',unresolved:['Court models and claim-of-right research supplied. Extortion models supplied. All nine extortion alternatives remain held. Incorporated provisions, chronology, defense and higher-degree application remain open']},
  'ny-criminal-possession-of-stolen-property':{proposedScope:'165.40 knowing possession and either statutory intent with separate 165.55(1) intent and (2)–(4) knowledge research',unresolved:['Additional knowledge inferences excluded from product copy pending review. Offense and dependency chronology and higher-degree boundaries remain open.']},
  'ny-vandalism':{proposedScope:'145.00(1)–(4) research applications with separate subdivision qualifications; no product scope approved',unresolved:['2008 chapter 69 and 145.00(2) abandoned-building research supplied; certification/application, chronology, translation review and product integration remain pending; parent candidate cannot be installed wholesale']},
  'ny-trespass-after-warning':{proposedScope:'140.10(a)–(g) research applications with school/camp/housing/railroad distinctions; no product scope approved',unresolved:['School and housing instruction research supplied; camp instruction/regulatory applicability and railroad-purpose gloss remain held; chronology and product integration remain pending; parent candidate cannot be installed wholesale','Exact citation correction140.05→140.10 remains candidate-only; generic warning does not establish subsection(a)']}
 };
 const records=firstIds.map(id=>{
  const r=byId.get(id);if(!r)throw Error('Missing first-pass inventory row');
  return {...r,...scopes[id],evidenceStatus:'research_supplied_not_publication_clearance',publicationReady:false,remainingRequirements:['API_source_comparison','offense_date_and_amendment_application','judicial_and_CJI_limits','exact_legacy_identity_and_citation_reconciliation','informational_content_and_translations','selector_saved_guidance_print_export_tests','explicit_bounded_product_scope_and_owner_review','existing_holds_preserved_no_automatic_ID_substitution']};
 });
 const incorporated=[
  {packet:'new-york-theft-court',scope:'155.25 theory routes including 155.30(6) and 155.40(2) boundaries and 165.40 with 165.55(1) through (4)',path:'scripts/data-review/new-york-theft-court/candidate-profile.json'},
  {pr:442,scope:'145.00(1)–(3) and (4)(a)–(b), chapter 69',path:'scripts/data-review/new-york-mischief-history/candidate-profile.json'},
  {pr:332,scope:'145.00(2);140.10(e)–(g)',path:'scripts/data-review/new-york-property-remaining-instructions/candidate-instructions.json'},
  {pr:334,scope:'140.10(b)–(d) school/camp applications',path:'scripts/data-review/new-york-school-camp-instructions/candidate-instructions.json'}
 ].map(x=>({...x,status:'replayed_research_incorporated_product_integration_pending',clearsHold:false}));
 const selectedSources=sources.map(({versions,...s})=>({...s,retainedConflict:versions.length>1||versions.some(v=>v.officialTitles.length>1),versions:versions.map(({text,...v})=>v)}));
 const inventory={...research.inventory,registrationPrerequisite:{status:'outside_this_four_identity_scope'},scope:'first_four_identity_prerequisite_comparison_only',parentResearchInventorySha256:digest(JSON.stringify(research.inventory)),counts:{inheritedContextPackets:research.inventory.packets.length,recordMappings:4,heldApplications:0,uniqueStatuteKeys:sources.length,retainedTextVersions:sources.reduce((n,s)=>n+s.versions.length,0),conflictingKeys:sources.filter(s=>s.versions.length>1||s.versions.some(v=>v.officialTitles.length>1)).length,publicationReady:0},records,holds:[],sources:selectedSources,firstPublicationPrerequisites:{artifacts,incorporated,scopeLimits:'The empty holds array means this collector view has no separate held-alternative rows; subdivision qualifications, supplemental qualification holds and all outstanding publication requirements remain in records and qualificationHolds. No hold is removed. All retained versions/occurrences for selected keys are compared, including conflicts.',completedResearch:['Informational copy candidate and supported claim-of-right/stolen-property qualifications','2019 imprisonment-amendment chain; not every offense/dependency chronology','145.00(1)–(4) and140.10(a)–(g) research qualifications, with camp and railroad limits retained'],nextSteps:['Run this bounded API comparison in an already approved credential environment; return all three artifacts with their inventory hash','Review actual source differences once; an equal comparison does not approve dates or content','Prepare separate product integration only after resolving applicable subdivision holds; complete language review and selector/saved-guidance/print/PDF tests','Only separately approved release and production reconciliation may change availability']}};
 return {inventory,sources};
}
