/** Offline presentation assembly only; deliberately not a runtime charge importer. */
import {applyLanguage, presentationFields} from './language.mjs';
import {fileURLToPath} from 'node:url';
import {createHash} from 'node:crypto';
import {loadResearch} from '../new-york-readiness/review.mjs';
import {build as firstPass} from '../new-york-first-pass/review.mjs';
const hash=x=>createHash('sha256').update(x).digest('hex');
const languages=['en','es','zh'];
const ids=['ny-petit-larceny','ny-criminal-possession-of-stolen-property','ny-vandalism','ny-trespass-after-warning'];
function localized(content,language){
 const actual=content?.[language];
 if(actual)return {...actual,language,englishFallback:false};
 if(!content?.en)throw Error('Missing presentation text');
 return {...content.en,language:'en',englishFallback:language!=='en',translationDraft:false};
}
export async function sourceRecords(){
 const research=await loadResearch(),parent=firstPass();
 if(JSON.stringify(parent.records.map(r=>r.id))!==JSON.stringify(ids))throw Error('Unexpected property preview scope');
 const records=parent.records.map(r=>{
  const inventory=research.inventory.records.find(x=>x.id===r.id&&x.section===r.section);
  if(!inventory)throw Error('Missing parent inventory');
  const qualifications=inventory.researchQualifications??[];
  const copy=qualifications.find(q=>q.kind==='informational_copy')?.qualification;
  const chronology=qualifications.find(q=>q.kind==='2019_misdemeanor_imprisonment_chronology')?.qualification;
  if(!copy||!chronology||copy.replacementMode!=='replace_entire_urgentActions_array_not_append')throw Error('Missing qualified property presentation prerequisite');
  const chronologyProfile=research.inventory.qualificationProfiles.find(p=>p.kind==='2019_misdemeanor_imprisonment_chronology');
  const chronologyStatements=chronology.applicableStatements.map(id=>{const statement=chronologyProfile?.statements.find(s=>s.id===id);if(!statement?.summary||!statement.evidence)throw Error('Missing applicable chronology statement');return statement;});
  const ownership=research.inventory.dependencyProfiles.flatMap(p=>p.applications.filter(a=>a.id===r.id).map(a=>({profile:p.name,packetHash:p.packetHash,...a})));
  const instructions=qualifications.filter(q=>q.kind==='instruction_qualifications').map(q=>({profile:q.profile,packetHash:q.packetHash,...q.qualification}));
  const citation={label:`N.Y. Penal Law § ${r.section}`,url:`https://www.nysenate.gov/legislation/laws/PEN/${r.section}`,status:'proposed_exact_section_not_verified_runtime_citation'};
  const holds=research.inventory.qualificationHolds.filter(h=>h.id===r.id||h.scope?.startsWith(r.section+'('));
  return {id:r.id,section:r.section,officialTitle:r.officialTitle,scope:r.scope,grade:r.grade,citation,
   publicationReady:false,runtimeSelectable:false,requiresFreshSelectionOnFutureIntegration:true,
   chronology:{...chronology,statements:chronologyStatements,context:chronologyProfile.context},bindings:r.bindings,holds,remainingRequirements:inventory.remainingRequirements,
   presentation:Object.fromEntries(languages.map(language=>[language,{
    title:localized({en:{text:r.officialTitle,translationDraft:false}},language),
    conduct:localized({en:{text:r.proposedConduct,translationDraft:false}},language),
    ordinaryPenalty:localized({en:{text:r.proposedOrdinaryPenalty,translationDraft:false}},language),
    chronology:chronologyStatements.map(statement=>({id:statement.id,text:localized({en:{text:statement.summary,translationDraft:false}},language),evidence:statement.evidence})),
    information:copy.items.map(item=>({key:item.key,scope:item.scope,text:localized(item.content,language),evidence:item.evidence??item.bindings??null})),
    subdivisionQualifications:instructions.map(q=>({subdivision:q.subdivision,application:q.scope??q.subdivision,status:q.status,profile:q.profile,packetHash:q.packetHash,text:localized(q.content??{en:{text:q.summary,translationDraft:false}},language),evidence:q})),
    ownershipQualifications:ownership.map(q=>({subdivision:q.subdivision,profile:q.profile,packetHash:q.packetHash,text:localized({en:{text:q.summary,translationDraft:false}},language),evidence:q})),
    informationReplacement:'replace_entire_legacy_urgentActions_array',
   }]))};
 });
 return {research,records};
}
export async function build(){
 const {research,records:original}=await sourceRecords();
 const records=original.map(applyLanguage);
 return {status:'offline_withheld_property_presentation_not_runtime_data',inventoryHash:hash(JSON.stringify(research.inventory)),fullStateCounts:research.inventory.counts,fullStateHolds:research.inventory.holds,qualificationHolds:research.inventory.qualificationHolds,records,
  boundaries:['Four existing property identities are an integration rehearsal, not the full New York scope or a publication decision.','Every record remains withheld. No legacy saved selection is implicitly mapped or affirmed.','The ordinary adult penalty does not decide special sentencing or the unresolved duplicate-number deed prior-conviction question.','English fallbacks and draft translations are labelled separately; no complete translation review is asserted.','All source API, chronology, instruction/application, language, product-path and owner approvals remain required.']};
}
export async function validate(packet){
 if(JSON.stringify(packet)!==JSON.stringify(await build()))throw Error('Property presentation does not match reviewed candidate inputs');
 return true;
}
const escape=x=>String(x).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export function html(packet){
 const langTag=l=>l==='zh'?'zh-Hans':escape(l);
 const inline=x=>`${escape(x.text)}${x.englishFallback?' <strong lang="en">[English fallback]</strong>':''}${x.translationDraft?' <strong lang="en">[Draft translation]</strong>':''}`;
 const text=x=>`<p lang="${langTag(x.language)}">${inline(x)}</p>`;
 const headings=[
  ['Sentencing dates and limits','Information','Specific circumstances','Ownership'],
  ['Fechas y límites de las penas','Información','Circunstancias específicas','Propiedad'],
  ['判刑日期及上限','相关信息','具体情形','所有权'],
 ];
 function languageView(r,l,i){
  const view=r.presentation[l],h=headings[i];
  const branches=rows=>rows.map(q=>`<h5>§${escape(r.section+q.subdivision)} ${inline(q.label)}</h5>`+
    (q.status?`<small lang="en">${escape(q.application)} / ${escape(q.status)}</small>`:'')+text(q.text)).join('');
  return `<section lang="${langTag(l)}"><h3>${l}</h3>${text(view.title)}${text(view.conduct)}${text(view.ordinaryPenalty)}
   <h4>${h[0]}</h4>${view.chronology.map(q=>text(q.text)).join('')}
   <h4>${h[1]}</h4>${view.information.map(q=>text(q.text)).join('')}
   ${view.subdivisionQualifications.length?`<h4>${h[2]}</h4>${branches(view.subdivisionQualifications)}`:''}
   ${view.ownershipQualifications.length?`<h4>${h[3]}</h4>${branches(view.ownershipQualifications)}`:''}</section>`;
 }
 return '<!doctype html><html lang="en"><meta charset="utf-8"><title>Withheld NY property preview</title><h1>Research preview - all four identities withheld</h1><p>Drafts pending independent review. No publication, selection, receipt or production approval. Source evidence and hold details are in English.</p>'+
  packet.records.map(r=>`<article><h2>${escape(r.id)}</h2><p>${escape(r.citation.label)} - proposed citation only</p>
   <p>Publication ready: false. Fresh selection required for any later integration.</p>
   ${languages.map((l,i)=>languageView(r,l,i)).join('')}
   <h3>Outstanding requirements</h3><pre>${escape(JSON.stringify({holds:r.holds,requirements:r.remainingRequirements},null,2))}</pre></article>`).join('')+'</html>';
}
if(process.argv[1]===fileURLToPath(import.meta.url)){
 const [mode,...extra]=process.argv.slice(2);if(extra.length||!['--json','--html','--check'].includes(mode))throw Error('Use --json, --html or --check; output is stdout only');
 const packet=await build();
 if(mode==='--check'){
  await validate(packet);
  const byLanguage=Object.fromEntries(languages.map(l=>{
   const fields=packet.records.flatMap(r=>presentationFields(r.presentation[l]));
   return [l,{fields:fields.length,translationsPendingReview:fields.filter(x=>x.translationDraft).length,
     englishFallbacks:fields.filter(x=>x.englishFallback).length}];
  }));
  console.log(JSON.stringify({records:packet.records.length,byLanguage,
   unresolvedQualifications:packet.records.flatMap(r=>r.holds).length,
   publicationReady:packet.records.filter(r=>r.publicationReady).length},null,2));
 }else console.log(mode==='--json'?JSON.stringify(packet,null,2):html(packet));
}
