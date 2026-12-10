import {validateOpinionAuthority} from '../new-york-opinion-captures/review.mjs';
/** Bounded predicate-procedure qualifications; no sentencing determination or activation. */
import fs from 'node:fs';
import {createHash} from 'node:crypto';
import {gunzipSync} from 'node:zlib';
import {fileURLToPath} from 'node:url';
const here=new URL('./',import.meta.url),read=n=>JSON.parse(fs.readFileSync(new URL(n,here),'utf8'));
export const hash=t=>createHash('sha256').update(t).digest('hex');
const pins=read('pins.json');
const norm=t=>t.replace(/\s+/gu,' ').trim();
const decodeHtml=text=>text.replace(/&(#x[0-9a-f]+|#[0-9]+|[a-z]+);/gi,(_,entity)=>{
 if(entity.startsWith('#'))return String.fromCodePoint(entity[1].toLowerCase()==='x'?parseInt(entity.slice(2),16):Number(entity.slice(1)));
 const entities={sect:'§',quot:'"',apos:"'",amp:'&',lt:'<',gt:'>',nbsp:' '};
 if(!(entity in entities))throw Error('Unsupported retained HTML entity');return entities[entity];
});
function retainedElement(html,tag,className){
 const matches=[...html.matchAll(new RegExp(`<${tag}[^>]*class="[^"<>]*\\b${className}\\b[^"<>]*"[^>]*>([\\s\\S]*?)<\\/${tag}>`,'g'))];
 if(matches.length!==1)throw Error('Ambiguous retained HTML element: '+className);
 const text=matches[0][1].replace(/<br\s*\/?\s*>/gi,'\n');
 if(/<[^>]+>/.test(text))throw Error('Unexpected retained statute markup');
 return decodeHtml(text).trim();
}
export function assertRetainedStatute(source,html){
 const section=retainedElement(html,'h2','nys-openleg-result-title-headline');
 const title=norm(retainedElement(html,'h3','nys-openleg-result-title-short'));
 const text=retainedElement(html,'div','nys-openleg-result-text');
 if(section!==`SECTION ${source.section}`||!text.startsWith(`§ ${source.section} `))throw Error('Retained statute section mismatch');
 if(source.officialTitle!==title||/^§/.test(source.officialTitle))throw Error('Retained statute title mismatch');
 if(source.text!==text||source.contentSha256!==hash(text))throw Error('Retained statute text mismatch');
 return true;
}
// Every typed range is read from the current clause actually retained in its evidence span.
export function rangeFromEvidence(evidence,grade){
 const words={two:2,three:3,five:5,seven:7,eight:8,ten:10,twelve:12,fifteen:15,sixteen:16,twenty:20,'twenty-five':25};
 const matches=[...norm(evidence.text).matchAll(new RegExp(`For a class ${grade} (?:violent felony offense|felony), (?:the term|the minimum period) must be at least ([a-z-]+) years and must not exceed ([a-z-]+) years`,'g'))];
 if(matches.length!==1||!matches[0].slice(1).every(word=>word in words))throw Error('Current grade range evidence missing or ambiguous');
 return matches[0].slice(1).map(word=>words[word]);
}
function exactSection(text,number,next){
 const start=new RegExp(`(?:^|\\n)\\s*§\\s+${number}\\.`).exec(text);
 if(!start)throw Error('Missing enactment section '+number);
 const offset=start.index+start[0].indexOf('§');
 const tail=text.slice(offset);const finish=next?new RegExp(`(?:^|\\n)\\s*§\\s+${next}\\.`).exec(tail):null;
 if(next&&!finish)throw Error('Missing enactment section boundary');
 const end=finish?offset+finish.index:text.length;
 return {start:offset,end,text:text.slice(offset,end)};
}
export function extensionEvidence(act){
 const partStart=act.text.indexOf('PART A'),partEnd=act.text.indexOf('PART B',partStart+6);
 if(partStart<0||partEnd<partStart||act.text.slice(partStart,partEnd)!==act.partAText)throw Error('Part A extraction mismatch');
 const sunset=exactSection(act.partAText,'17','18'),commencement=exactSection(act.partAText,'24');
 const t=norm(sunset.text);
 if(!t.includes('Subdivision d of section 74 of chapter 3 of the laws of 1995')||!t.includes('enacting the sentencing reform act of 1995')||!t.includes('shall be deemed repealed on September 1, [2025] 2027;'))throw Error('Part A section 17 sunset evidence missing');
 if(norm(commencement.text)!=='§ 24. This act shall take effect immediately.')throw Error('Part A section 24 commencement mismatch');
 return {sunset:{sourceKey:act.sourceKey,contentSha256:act.partASha256,part:'A',section:'17',...sunset},commencement:{sourceKey:act.sourceKey,contentSha256:act.partASha256,part:'A',section:'24',...commencement},scheduledSunset:'2027-09-01'};
}
export function pleaDateEvidence(act){
 const clip=exactSection(act.text,'4');
 if(norm(clip.text)!=='§ 4. This act shall take effect immediately and shall apply to pleas entered and sentences imposed on or after such date.')throw Error('Plea commencement clip mismatch');
 const row=norm(decodeHtml(act.signatureRowHtml.replace(/<[^>]*>/g,' ')));
 if(row!=='Nov 20, 2026 signed chap.404'||act.signedDate!=='2026-11-20'||act.effectiveDate!==act.signedDate)throw Error('Plea signing date mismatch');
 return {sourceKey:act.sourceKey,contentSha256:act.contentSha256,section:'4',...clip,effectiveDate:act.signedDate,signatureRowSha256:act.signatureRowSha256};
}
export function postreleaseYears(evidence){
 const match=norm(evidence.text).match(/^2\. Period of post-release supervision for other than felony sex offenses\. The period of post-release supervision for a determinate sentence, other than a determinate sentence imposed for a felony sex offense as defined in paragraph \(a\) of subdivision one of section 70\.80 of this article, shall be ([a-z]+) years except that:/);
 if(!match||match[1]!=='five')throw Error('Postrelease supervision evidence mismatch');
 return 5;
}
export function validateReusedSources(sources){
 const expected=['ny:PEN:60.12','ny:PEN:70.02','ny:PEN:70.45'];
 if(sources.length!==expected.length||new Set(sources.map(s=>s.sourceKey)).size!==expected.length)throw Error('Reused statute identity/version invalid');
 for(const s of sources){
  if(!expected.includes(s.sourceKey)||s.sourceKey!==`ny:PEN:${s.section}`||s.sourceUrl!==`https://www.nysenate.gov/legislation/laws/PEN/${s.section}`||hash(s.text)!==s.contentSha256)throw Error('Reused statute identity/version invalid');
 }
 return true;
}
export function build(sources=read('candidate-sources.json'),cases=read('judicial-excerpts.json'),act=read('enactment.json')){
 const values={'candidate-sources.json':sources,'judicial-excerpts.json':cases,'enactment.json':act,'parents.json':read('parents.json'),'reused-sources.json':read('reused-sources.json')};
 for(const [n,v] of Object.entries(values))if(hash(JSON.stringify(v,null,2)+'\n')!==pins[n])throw Error('Pinned evidence changed: '+n);
 if(sources.length!==8||new Set(sources.map(s=>s.sourceKey)).size!==8)throw Error('Eight unique predicate sources required');
 for(const s of sources){
  if(s.sourceKey!==`ny:${s.lawId}:${s.section}`||s.sourceUrl!==`https://www.nysenate.gov/legislation/laws/${s.lawId}/${s.section}`||hash(s.text)!==s.contentSha256||!Number.isFinite(Date.parse(s.retrievedAt)))throw Error('Statute identity/version invalid');
  const raw=gunzipSync(fs.readFileSync(new URL(s.rawArtifact,here)));if(hash(raw)!==s.pageSha256)throw Error('Raw statute changed');
  assertRetainedStatute(s,raw.toString());
 }
 const page=gunzipSync(fs.readFileSync(new URL('A3005C.html.gz',here))).toString();
 if(hash(page)!==act.pageSha256||hash(act.text)!==act.contentSha256||hash(act.partAText)!==act.partASha256||hash(act.signatureRowHtml)!==act.signatureRowSha256||!page.includes(act.signatureRowHtml)||!act.signatureRowHtml.includes('May 09, 2025')||!act.signatureRowHtml.includes('signed chap.55'))throw Error('Enacted provenance mismatch');
 const extension=extensionEvidence(act),pleaCommencement=pleaDateEvidence(read('../new-york-plea-amendment/enactment.json'));
 for(const c of cases){if(hash(c.text)!==c.contentSha256||c.rawDocumentRetained!==false||c.pageSha256!==null||!c.sourceUrl.startsWith('https://www.nycourts.gov/reporter/')||!c.acquisitionLimitation||/[【】]/u.test(c.text))throw Error('Judicial excerpt provenance mismatch');if(c.domDocumentRetained||c.domSha256||c.acquisitionMethod==='official_page_browser_dom_excerpt'||['wright','hernandez','young'].includes(c.id))validateOpinionAuthority(c);}
 validateReusedSources(values['reused-sources.json']);
 const all=[...sources,...values['reused-sources.json']],byKey=new Map(all.map(s=>[s.sourceKey,s]));
 const bind=(key,role,startText,endText)=>{
  const s=byKey.get(key);if(!s)throw Error('Missing statutory dependency');
  const start=s.text.indexOf(startText),end=endText?s.text.indexOf(endText,start+startText.length):s.text.length;if(start<0||end<=start)throw Error('Missing span '+role);
  return {role,sourceKey:key,contentSha256:s.contentSha256,start,end,text:s.text.slice(start,end)};
 };
 const rules=[
  {id:'predicate_status',text:'The present conviction and qualifying prior convictions determine which predicate statute can apply. Section 70.04 requires a current violent felony and a qualifying predicate violent conviction; section 70.06 covers a second felony offender other than a second violent felony offender; section 70.08 requires the specified present conviction and two or more qualifying predicate violent convictions. The date of the prior sentence, commission dates, ten-year rule, incarceration exclusions, qualifying elements and statutory exclusions matter. A count of arrests or convictions alone does not establish the status. Foreign equivalence and multiple-prior sequencing are not resolved for a particular record here.',evidence:[bind('ny:PEN:70.04','second_violent_definition','1. Definition','* 2.'),bind('ny:PEN:70.06','second_felony_definition','1. Definition','2. Authorized'),bind('ny:PEN:70.08','persistent_violent_definition','1. Definition','2. Authorized')]},
  {id:'notice_and_hearing',text:'The prosecutor files the specified predicate statement before sentence. The defendant receives it and is asked whether particular allegations are controverted; uncontroverted allegations are deemed admitted. Sufficient uncontroverted allegations permit the finding without a further hearing. A hearing is required when an allegation is controverted and the uncontroverted allegations are insufficient. The at-least-two-day adjournment applies on the defendant’s request when the statement was received less than two days before the preliminary examination, not as a universal objection deadline. Section 400.16 incorporates subdivisions 2 through 8 of section 400.15 for persistent violent status.',evidence:[bind('ny:CPL:400.15','second_violent_notice_hearing','2.  Statement','7.  Manner'),bind('ny:CPL:400.16','persistent_violent_incorporation','§ 400.16',null),bind('ny:CPL:400.21','second_felony_notice_hearing','2. Statement','7. Manner')]},
  {id:'proof_and_judicial_limits',text:'The statutes place the predicate burden on the People beyond a reasonable doubt using trial-admissible evidence, address challenges to unconstitutional convictions, and make the resulting predicate finding binding in later proceedings. Their printed court-without-jury language is not treated here as a universal constitutional answer after Erlinger. The retained opinions distinguish the prior-conviction fact and tolling calculation from findings about actual conduct; their issue, court and procedural limits remain attached. Wright preserves the defendant’s personal opportunity to controvert a predicate statement even when counsel declines to do so.',evidence:[bind('ny:CPL:400.15','proof_challenges_future_use','7.  Manner',null),bind('ny:CPL:400.21','proof_challenges_future_use','7. Manner',null)],judicialAuthorities:['wright','hernandez','young','gardner']},
  {id:'drug_exclusion',text:'None of these 82 present assault or strangulation convictions is a current Article 220 or 222 drug felony. The second-felony-drug definitions in sections 70.70(1)(b) and 70.71(1)(b) therefore do not apply to the present conviction merely because a prior conviction involved drugs. Qualifying prior drug convictions can still matter under the separately applicable predicate rules.',evidence:[bind('ny:PEN:70.70','current_nonclassA_drug_definition','1. For the purposes','2. Except'),bind('ny:PEN:70.71','current_classA_drug_definition','1. For the purposes','2. ')]},
  {id:'plea_exception_separate',text:'The 2026 chapter 404 exceptions remain conditional on their court permission, People’s consent, findings and date requirements. Section 220.10(5)(j) can authorize a nonpredicate sentence for the listed statuses; it does not erase the prior convictions or automatically waive predicate adjudication. Its consent/waiver and pre-sentence plea-withdrawal provisions remain distinct from proof and hearing rules when adjudication is required. The temporal trigger is pleas entered and sentences imposed on or after November 20, 2026, not the date of the offense. Section 70.10 nonviolent persistent-offender applications remain outside this profile.',reusedPacket:'new-york-plea-amendment',reusedPacketSha256:hash(fs.readFileSync(new URL('../new-york-plea-amendment/candidate-refresh.json',here))),enactmentSha256:hash(fs.readFileSync(new URL('../new-york-plea-amendment/enactment.json',here)))},
  {id:'printed_reference',text:'The retained CPL 400.15(2) page prints section 70.04(1)(c)(v); the retained section 70.04 places the incarceration provision at (1)(b)(v). The source text is preserved unchanged. This discrepancy is visible rather than silently repaired in an evidence quotation.',evidence:[bind('ny:CPL:400.15','printed_cross_reference','2.  Statement','3.  Preliminary'),bind('ny:PEN:70.04','actual_tolling_location','(v) In calculating the ten year period', '(vi)')]}
 ];
 const rangeEvidence=[bind('ny:PEN:70.04','current_second_violent_range','* 3. Term','* NB Effective until'),bind('ny:PEN:70.06','current_second_felony_violent_range','* 6. Determinate','* NB Repealed'),bind('ny:PEN:70.08','current_persistent_violent_range','* 3. Minimum','* NB Effective until')];
 const gradeProfiles=Object.fromEntries(['B','C','D'].map(grade=>[grade,{grade,secondFelony:rangeFromEvidence(rangeEvidence[1],grade),secondViolent:rangeFromEvidence(rangeEvidence[0],grade),persistentViolentMinimum:rangeFromEvidence(rangeEvidence[2],grade),secondFelonyTerm:'determinate_present_violent_conviction',secondViolentTerm:'determinate',persistentViolentMaximum:'life',persistentViolentTerm:'indeterminate',automaticApplication:false,evidence:rangeEvidence}]));
 const presentViolentDefinition=bind('ny:PEN:70.02','current_violent_classification','1. Definition','2. Authorized');
 const specialSentence=bind('ny:PEN:60.12','separate_domestic_violence_sentencing','§ 60.12',null);
 const prs=bind('ny:PEN:70.45','postrelease_supervision','2. Period', '2-a.');
 const parents=values['parents.json'];if(parents.length!==82||new Set(parents.map(r=>r.id)).size!==82)throw Error('Affected inventory mismatch');
 const records=parents.map(p=>{
  const packet=read(`../${p.packet}/candidate-review.json`),r=packet.records.find(r=>(r.candidateId??r.id)===p.id);
  if(!r||hash(JSON.stringify(r))!==p.parentRecordSha256||r.section!==p.section||r.scope!==p.subdivision)throw Error('Parent mapping changed');
  const grade=p.grade[0];if(!gradeProfiles[grade]||!/^12[01]\./.test(p.section))throw Error('Unexpected predicate profile consumer');
  return {...p,profileKey:grade,currentConvictionDrugStatus:'excluded',status:'research_supplied_conditional_application_not_clearance',publicationReady:false};
 });
 const caseScopes=[
  {id:'wright',result:'Remittal to afford the defendant the personal opportunity to explain the predicate challenge; Erlinger merits expressly not reached.'},
  {id:'hernandez',result:'Majority includes incarceration between commission of the prior and present felonies, including presentence incarceration; Erlinger claim unpreserved. No constitutional merits holding.'},
  {id:'young',result:'First Department discussed preservation and waiver arguments, then assumed preservation and no express waiver and reached the merits: Erlinger does not render the §70.06(1)(b)(v) tolling provision unconstitutional. The judgment was affirmed. This is not a Court of Appeals resolution of every disputed fact.'},
  {id:'gardner',result:'Second Department reversed the resentence and remitted. For the second felony and second violent felony offender statutes, it held that the Constitution does not require a jury to determine whether the predicate falls within the ten-year lookback period, including incarceration tolling. It distinguished those calculations from findings about underlying conduct or means that increase punishment. It does not decide authority to empanel a jury.'}
 ];
 return {status:'qualification_research_no_publication_or_activation',scope:'82 existing mappings across 11 packets; no offense, catalog or receipt changes. Current predicate procedures and conditional ranges only, not a determination of any person’s history.',counts:{records:82,newStatuteKeys:8,judicialExcerpts:4,newMappings:0},records,gradeProfiles,presentViolentDefinition,specialSentence,sourceBindings:all.map(s=>({sourceKey:s.sourceKey,contentSha256:s.contentSha256})),statements:rules,postreleaseSupervision:{years:postreleaseYears(prs),text:'For these ordinary determinate predicate sentences, section 70.45(2) specifies five years of postrelease supervision. The section’s exceptions, special sentencing provisions and actual sentence must be assessed separately. The persistent-violent life sentence is indeterminate, not this determinate PRS profile.',evidence:prs},judicialContext:cases.map(c=>({...c,...caseScopes.find(s=>s.id===c.id)})),chronology:{extension:{sourceKey:act.sourceKey,contentSha256:act.contentSha256,signedDate:act.signedDate,part:'A',sections:['17','24'],scheduledSunset:extension.scheduledSunset,evidence:[extension.sunset,extension.commencement]},meaning:'Part A section 17 extends the cited 1995 Act sunset; section 24 takes effect immediately. Current and scheduled September 2027 statutory variants remain separate. This extension alone does not reconstruct every original commencement or older offense-date rule.',pleaExceptionEffectiveDate:pleaCommencement.effectiveDate,pleaCommencement,pleaTrigger:'pleas_entered_and_sentences_imposed',currentRangeWindowEndExclusive:extension.scheduledSunset},holds:[{id:'predicate_historical_and_equivalence',status:'source_and_application_review_remaining',scope:'Original commencement and intervening historical variants are not fully retained; published interpretive authorities governing foreign essential-element equivalence and multiple-prior sequencing are not supplied in this packet. These specific research gaps do not turn unknown individual facts into a blanket source hold.',owner:'NY research lane',clearsHold:false},{id:'predicate_jury_scope',status:'bounded_judicial_authority_no_universal_clearance',scope:'Disputed facts outside the retained tolling/prior-conviction decisions and any controlling later authority; no exhaustive subsequent-authority review claimed',owner:'NY research lane',clearsHold:false}],remainingRequirements:['Official API comparison','Resolve any applicable historical, foreign-equivalence or sequencing question using the actual prior record','Apply judicial limits to the issue and forum; retain any unresolved constitutional application','Case-specific history, consent, findings and dates are application predicates, not missing-source blockers for a conditional explanation','Independent copy and Spanish/Chinese review, then product integration and behavior checks; all current publication holds remain']};
}
export function validate(p){if(JSON.stringify(p)!==JSON.stringify(build()))throw Error('Predicate qualification drift');return true;}
if(process.argv[1]===fileURLToPath(import.meta.url)){if(process.argv.includes('--write'))fs.writeFileSync(new URL('candidate-profile.json',here),JSON.stringify(build(),null,2)+'\n');else if(process.argv.includes('--check')){validate(read('candidate-profile.json'));console.log('82 conditional predicate qualifications; eight acquired statutes; no activation.');}else throw Error('Use --write or --check');}
