import {validateOpinionAuthority} from '../new-york-opinion-captures/review.mjs';
import {assertCurrentPleaSource,pleaQualification} from '../new-york-plea-amendment/review.mjs';
/** Research only: exact offense alternatives and separately bound instruction/history qualifications. */
import fs from 'node:fs';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';
const here=new URL('./',import.meta.url);
export const hash=value=>createHash('sha256').update(value).digest('hex');
const read=name=>fs.readFileSync(new URL(name,here),'utf8');
const normalize=text=>text.replace(/\s+/gu,' ').trim();
const pinBytes=read('pins.json');
if(hash(pinBytes)!=='f4dac5e38364b6c92055e4cdc915c98b6271642d89fccc2871a2277c56ee779a')throw Error('Strangulation pins changed');
const pins=JSON.parse(pinBytes);
export function evidence(sourceBytes=read('candidate-sources.json'),authorityBytes=read('authorities.json')){
 if(hash(sourceBytes)!==pins.sourceFileSha256||hash(authorityBytes)!==pins.authoritiesFileSha256)throw Error('Strangulation evidence package changed');
 const sources=JSON.parse(sourceBytes),authorities=JSON.parse(authorityBytes);
 if(sources.length!==21||authorities.length!==7)throw Error('Evidence accounting changed');
 for(const s of sources){
  const match=/^ny:(PEN|CPL):([0-9]+\.[0-9]+)$/.exec(s.sourceKey);
  if(!match||s.sourceUrl!==`https://www.nysenate.gov/legislation/laws/${match[1]}/${match[2]}`||s.section!==match[2]||hash(s.text)!==pins.sources[s.sourceKey]||s.contentSha256!==pins.sources[s.sourceKey]||!Number.isFinite(Date.parse(s.retrievedAt)))throw Error('Statute identity or evidence changed');
  if(s.effectiveDateStart!==null||!s.text.startsWith('§ '+s.section+' ')||!s.officialTitle)throw Error('Statute provenance changed');
  if(['ny:CPL:220.10','ny:CPL:220.30'].includes(s.sourceKey)){assertCurrentPleaSource(s);continue;}
  if(['121.13','35.00','35.10'].includes(s.section)){
   if(s.pageSha256!==null||s.acquisitionChannel!=='senate_official_reader_text_no_raw_page'||!s.acquisitionLimit.includes('no raw HTML hash or API verification'))throw Error('Reader provenance changed');
  }else if(!/^[a-f0-9]{64}$/.test(s.pageSha256)||s.acquisitionChannel!=='senate_human_page_research_only_not_authority_API')throw Error('Downloaded provenance changed');
 }
 for(const a of authorities){
  if(hash(a.text)!==a.contentSha256||a.rawDocumentRetained!==false||/[【】]/u.test(a.text))throw Error('Authority evidence changed');
  if(a.domDocumentRetained||a.domSha256||a.acquisitionMethod==='official_page_browser_dom_excerpt'||['Carte','Chiddick'].includes(a.id))validateOpinionAuthority(a);
  else if(!Number.isFinite(Date.parse(a.retrievedAt)))throw Error('Authority acquisition changed');
 }
 return {sources,authorities};
}
function span(doc,role,start=0,end=doc.text.length){
 if(!doc||start<0||end<=start||end>doc.text.length)throw Error('Missing exact boundary: '+role);
 return {role,sourceKey:doc.sourceKey,contentSha256:doc.contentSha256,start,end,text:doc.text.slice(start,end)};
}
function select(doc,role,begin,finish){const start=doc.text.indexOf(begin);return span(doc,role,start,finish?doc.text.indexOf(finish,start+begin.length):doc.text.length);}
const existing=[['121.11','a','ny-pen-121-11-a'],['121.11','b','ny-pen-121-11-b'],['121.12','121.11(a)','ny-pen-121-12-12111a'],['121.12','121.11(b)','ny-pen-121-12-12111b']];
const added=[['121.13','121.11(a)','ny-pen-121-13-12111a'],['121.13','121.11(b)','ny-pen-121-13-12111b']];
function commencement(authorities,sources){
 const act=authorities.find(a=>a.chapter==='405'),later=authorities.find(a=>a.chapter==='94');
 if(act.bill!=='S06987A'||act.signatureRow!=='Aug 13, 2010  | signed chap.405'||!normalize(act.text).includes('S 16. This act shall take effect on the ninetieth day after it shall have become a law.'))throw Error('Initial enactment identity changed');
 const effective=new Date(Date.parse(act.signedDate+'T00:00:00Z')+90*86400000).toISOString().slice(0,10);
 if(effective!=='2010-11-11'||effective!==act.effectiveDate)throw Error('Initial commencement changed');
 if(later.bill!=='A06144B'||later.signatureRows.join(' ').indexOf('Jun 12, 2020')<0||!later.signatureRows.includes('signed chap.94')||!later.text.includes('§ 5. This act shall take effect immediately.')||later.effectiveDate!=='2020-06-12')throw Error('Medical defense amendment changed');
 const cleaned=act.text.replace(/^\s*S\. 6987--A\s+\d+\s*$/gm,'').replace(/-\s*\n\s*/g,'');
 const matches=[];
 for(const section of ['121.11','121.12','121.13']){
  const start=cleaned.indexOf('S '+section+' '),end=cleaned.indexOf('S '+({'121.11':'121.12','121.12':'121.13','121.13':'121.14'}[section])+' ',start+1);
  const enacted=cleaned.slice(start,end).replace(/^S /,'§ ');
  const retained=sources.find(s=>s.section===section).text;
  if(start<0||end<=start||normalize(enacted).toLowerCase()!==normalize(retained).toLowerCase())throw Error('Initial offense text does not match: '+section);
  matches.push({section,match:'whitespace_and_enacted_capitalization_only',enactedText:enacted.trim()});
 }
 const laterText=select(later,'2020_medical_defense_amendment','For purposes of [sections]','§ 4.').text.replace(/\[[^\]]*\]/g,'').replace(/\s+([,.;])/g,'$1');
 const defense=sources.find(s=>s.section==='121.14').text.split('\n\n').slice(1).join('\n\n');
 if(normalize(laterText).toLowerCase()!==normalize(defense).toLowerCase())throw Error('Current medical defense amendment does not match');
 return {initial:{sourceKey:act.sourceKey,contentSha256:act.contentSha256,bill:act.bill,chapter:act.chapter,signedDate:act.signedDate,effectiveDate:effective,rule:'Section 16: ninetieth day after enactment; the bill action supplies August 13, 2010.',offenseTextMatches:matches},medicalDefense2020:{sourceKey:later.sourceKey,contentSha256:later.contentSha256,bill:later.bill,chapter:later.chapter,effectiveDate:later.effectiveDate,rule:'Sections 3 and 5 extend the listed defense to 121.13-a, effective immediately on June 12, 2020. This does not change the separately retained elements of 121.11, 121.12 or 121.13.'},limit:'This binds the initial offense enactment and the identified defense amendment. It is not certification of every intervening sentencing, consequence or judicial change. CJI printed dates and Senate revision dates are not independent enactment evidence.'};
}
const courtPins = {
  "121.11": "bc58553fc2127519822b30aacd76359c0f868e9155d5c428199b418a95a65c59",
  "121.12": "6485de1ed7bf8d13a9ad17878a9b3c6335bb243c14d5254b51ffb2daadfb8968",
  "121.13": "4ed9e7c8e6c28bd635c088670c319be6787d59bde0a521b700615fb959057582"
};
const compact = value => value.replace(/\s/gu, '');

export function compareCourt(section, source, court, pdf) {
 const url = 'https://www.nycourts.gov/judges/cji/2-PenalLaw/121/'+section+'.pdf';
 const pages = section==='121.11' ? 3 : 4;
 if (!Object.hasOwn(courtPins,section) || source?.section!==section || source.sourceUrl!==url ||
     source.sourceKey!=='ny:instruction:cji'+section.slice(-2) || source.kind!=='instruction' ||
     court?.section!==section || court.sourceUrl!==url || court.rawDocumentRetained!==true ||
     !Array.isArray(court.pages) || court.pages.length!==pages ||
     court.pages.some(p=>typeof p!=='string' || !p.trim())) throw Error('Court instruction identity mismatch');
 if (hash(pdf)!==court.pageSha256) throw Error('Court PDF mismatch for '+section);
 if (hash(source.text)!==source.contentSha256 || compact(source.text)!==compact(court.pages.join('')))
   throw Error('Court reader text mismatch for '+section);
 const elements=select(source,'instruction_elements','Under our law, a person is guilty',section==='121.11'?'The term “intent”':'Some of the terms').text;
 if (!compact(court.pages[0]).includes(compact(elements))) throw Error('Court element page mismatch for '+section);
 if (section==='121.13' && !normalize(court.pages[1]).includes('loss of impairment of the function of any bodily organ'))
   throw Error('Court injury definition mismatch');
 return {pageSha256:court.pageSha256, pageCount:pages, elementsPage:1, comparison:'full_text_except_whitespace'};
}

function replayCourt(source) {
 const section=source.section;
 const raw=read('court-'+section+'.json');
 if (hash(raw)!==courtPins[section]) throw Error('Court extraction changed for '+section);
 return compareCourt(section,source,JSON.parse(raw),fs.readFileSync(new URL('court-originals/'+section+'.pdf',here)));
}

function buildCandidate({sources,authorities}){
 const get=section=>sources.find(s=>s.sourceKey==='ny:PEN:'+section);
 const getA=id=>authorities.find(a=>a.id===id);
 const chronology=commencement(authorities,sources);
 const bindings=(section,scope)=>{
  const d=get(section),base=get('121.11');
  return [span(d,'offense_and_grade'),select(base,'shared_intent','A person is guilty','\n\na.'),scope.endsWith('a')||scope.endsWith('(a)')?select(base,'conduct_alternative','a. applies','\n\nb.'):select(base,'conduct_alternative','b. blocks','\n\nCriminal obstruction'),
   select(get('15.05'),'intent_definition','1. "Intentionally."','\n\n2.'),span(get('121.14'),'medical_dental_affirmative_defense'),select(get('25.00'),'affirmative_defense_burden','2. When a defense'),
   span(get('35.00'),'justification_is_defense'),select(get('35.10'),'physician_justification','5. A duly licensed','\n6.'),select(get('25.00'),'ordinary_defense_burden','1. When a "defense,"','\n\n2.'),
   ...(section==='121.11'?[]:[select(get('10.00'),'physical_injury_definition','9. "Physical injury"','\n\n10.'),...(section==='121.13'?[select(get('10.00'),'serious_physical_injury_definition','10. "Serious physical injury"','\n\n11.')]:[])])];
 };
 const defense='Section 121.14 supplies an affirmative defense for conduct performed for a valid medical or dental purpose. If raised at trial, the defendant must establish it by a preponderance of the evidence under 25.00(2). The prosecution still must prove the offense elements beyond a reasonable doubt. The separately applicable physician justification in 35.10(5) requires its licensed-physician/direction, recognized-treatment, reasonable-belief and consent or emergency conditions; it is not automatic for any medical label. Under 35.00 and 25.00(1), that ordinary defense, if raised at trial, must be disproved by the prosecution beyond a reasonable doubt. The two defenses and burdens are not interchangeable.';
 const commonLimits=['Official API comparison and outstanding non-CJI source acquisition remain pending','Applicable later-law and judicial currentness review, special sentencing and consequences','Exact legacy identities/citations, informational copy, language review and runtime selector/saved/print/PDF verification'];
 const originals=new Map(Object.keys(courtPins).map(section=>[section,replayCourt(getA('cji'+section.slice(-2)))]));
 const qualifications=[...existing,...added].map(([section,scope,id])=>{
  const cji=getA('cji'+section.slice(-2)),b=bindings(section,scope);
  const summaries={
   '121.11':'Intent to impede normal breathing or blood circulation and the selected act are required. Proof of resulting injury or actual impairment of breathing is not added as a statutory element. Both acts may be alleged; separate research alternatives do not imply mutually exclusive conduct or automatic separate punishments.',
   '121.12':'The selected obstruction act and intent must cause stupor, loss of consciousness for any period, or other physical injury or impairment. Loss of consciousness is one alternative, not a universal requirement. The intent is to impede breathing or circulation, not a separately added intent to cause the resulting injury. Physical injury means impairment of physical condition or substantial pain.',
   '121.13':'The selected obstruction act and intent must cause serious physical injury. Intent to impede breathing or circulation is required; a separate intent to cause serious injury is not added. The result uses the statutory serious-injury definition and is not established merely by the lesser result sufficient for 121.12.'};
  const judicial=section==='121.12'?[select(getA('Carte'),'causation_and_intent','We further find legally sufficient evidence','Finally, viewing'),select(getA('Chiddick'),'substantial_pain','Of course "substantial pain"','Accordingly,')]:[];
  return {id,section,scope,subdivision:section==='121.11'?'('+scope+')':scope,status:'instruction_and_identified_chronology_supplied_review_pending',publicationReady:false,summary:summaries[section],defense,bindings:b,
   instruction:{courtComparison:originals.get(section),sourceKey:cji.sourceKey,sourceUrl:cji.sourceUrl,contentSha256:cji.contentSha256,rawDocumentRetained:false,selectedText:select(cji,'instruction_elements','Under our law, a person is guilty',section==='121.11'?'The term “intent”':'Some of the terms').text},
   chronology,judicial,judicialScope:section==='121.12'?'Carte (Third Department, 2013) applies causation and intent to its particular evidence; Chiddick (Court of Appeals, 2007) addresses substantial pain. Treatment and pain reports are relevant factors, not mandatory boxes or automatic proof. Neither opinion clears every future factual application or substitutes for later-authority review.':null,
   sourceDiscrepancy:section==='121.13'?'Page 2 of the court PDF and its reader text both say "loss of impairment". The candidate uses the PEN 10.00(10) statutory wording "loss or impairment".':null,
   translationDisposition:{en:'research_only',es:'untranslated_English_research_fallback',zh:'untranslated_English_research_fallback'},remainingRequirements:commonLimits};
 });
 const sentenceBindings=[select(get('70.02'),'C_violent_classification','(b) Class C violent','\n\n(c) Class D'),select(get('70.02'),'pre_2027_authorization','* (a) Except as provided','\n\n* (a) The sentence'),select(get('70.02'),'ordinary_C_range','(b) For a class C felony','\n\n(c) For a class D'),select(get('70.45'),'ordinary_C_PRS','(f) such period','\n\n2-a.')];
 const records=added.map(([section,scope,candidateId])=>({candidateId,lawId:'PEN',section,scope,summary:`With intent to impede normal breathing or blood circulation, ${scope.endsWith('(a)')?'applying pressure to the throat or neck':'blocking the nose or mouth'}, and thereby causing serious physical injury.`,statutoryGrade:'C felony',violentClassification:'C_violent_under_70.02',pleaQualification:pleaQualification('C'),sentencingSummary:'Ordinary adult C violent determinate term: 3.5 to 15 years under 70.02(3)(b), plus 2.5 to 5 years of post-release supervision under 70.45(2)(f). The retained authorization is publisher-labelled effective until September 1, 2027; scheduled later authorization is not substituted. Multiple-offender, youth, 60.12 and other applicable sentencing rules require separate review.',fine:'An individual fine under 80.00 may be up to the greater of $5,000 or twice gain, subject to its definition and findings rules. Corporate penalties, restitution and fees are outside this summary.',defense,chronology,limitations:'Research mapping only; no actual fact-specific outcome or complete Article121 clearance. The independent aggravated-officer branch 121.13-a remains queued.',publicationStatus:'blocked_pending_API_later_law_judicial_and_product_review',bindings:[...bindings(section,scope),...sentenceBindings,...sources.filter(s=>!['121.11','121.12','121.13','121.14','15.05','25.00','35.00','35.10','10.00','70.02','70.45'].includes(s.section)).map(s=>span(s,'sentencing_dependency_context'))]}));
 return {status:'candidate_research_no_runtime_activation',sourcePacketHash:hash(JSON.stringify(sources)),authorityPackageHash:pins.authoritiesFileSha256,counts:{newMappings:2,existingQualifiedMappings:4,qualifications:6,retainedSources:21,reusedSources:18,newReaderSources:3,authorities:7,publicationReady:0},records,qualifications,authorities,remainingFamilyScopes:[{section:'121.13-a',owner:'NY research lane / NY-F02',status:'separate_aggravated_officer_branch_not_cleared',sourceUrl:'https://www.nysenate.gov/legislation/laws/PEN/121.13-A',enactmentSourceKey:'ny:enactment:2020:94',reason:'The 2020 Act is retained for the defense amendment and identifies the separate officer offense. Its police/peace status, distinct chokehold route and Executive Law837-t dependency, 2020 commencement and later-law/judicial applications require an independently bound packet. Existing 121.11 conduct and 121.14 defense must not silently stand in for that full branch.'}],scope:'Sections121.11,121.12 and121.13 alternatives with121.14 defense; not complete Article121 or publication approval.',remainingRequirements:commonLimits};
}
export function build(sourceBytes,authorityBytes){return buildCandidate(evidence(sourceBytes,authorityBytes));}
export function validate(packet){if(JSON.stringify(packet)!==JSON.stringify(build()))throw Error('Strangulation candidate mismatch');return true;}
if(process.argv[1]===fileURLToPath(import.meta.url)){
 const target=new URL('candidate-review.json',here);
 if(process.argv.includes('--write'))fs.writeFileSync(target,JSON.stringify(build(),null,2)+'\n');
 else if(process.argv.includes('--check')){validate(JSON.parse(fs.readFileSync(target,'utf8')));console.log('2 new first-degree alternatives; 4 existing alternatives qualified; no publication');}
 else throw Error('Use --write or --check');
}
