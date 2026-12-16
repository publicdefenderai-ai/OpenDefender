import {campOffense} from './camp-offense.mjs';
/** Exact camp applications and bounded definition chronology, not publication clearance. */
import {compareCampSources,campApplication} from './camp-comparison.mjs';
import {campRegulations, regulationSources} from './camp-regulations.mjs';
import fs from 'node:fs';
import {createHash} from 'node:crypto';
const here = new URL('./', import.meta.url);
const hash = value => createHash('sha256').update(value).digest('hex');
const normalize = value => value.replace(/\s+/gu, ' ').trim();
const evidenceBytes = fs.readFileSync(new URL('camp-followup-evidence.json', here), 'utf8');
const sourcePins = {
  'ny:PEN:140.10': '28d5b89296324f1cb0e1a13a5031ee4ad72c51684cba3ac335a8f7a5f4ec1467',
  'ny:PBH:1392': 'f857900c1706f99c23f8e6d094aacdce05f9941b5b2afa60001772e55a49f104'
};
export function followupEvidence(bytes = evidenceBytes) {
  if (hash(bytes) !== 'ef1715955a8729794e96585a67511aa4ab2fb50b348b91e4679d061d859cdff4') throw Error('Camp follow-up evidence package changed');
  const evidence = JSON.parse(bytes);
  const {instruction, enactment} = evidence;
  if (hash(instruction.text) !== instruction.textSha256 || hash(enactment.text) !== enactment.contentSha256 ||
      hash(enactment.signatureRowHtml) !== enactment.signatureRowSha256) throw Error('Camp evidence hash mismatch');
  if (instruction.sourceUrl !== 'https://www.nycourts.gov/judges/cji/2-PenalLaw/140/140-10%28b%29_2.pdf' ||
      instruction.pageCount !== 1 || instruction.printedDateNotEnactmentProof !== '2000-10-04' ||
      !instruction.text.includes('use the previous charge as a model') || !instruction.text.includes('Public Health Law § 1392')) throw Error('Camp instruction identity changed');
  if (enactment.bill !== 'A06772A' || enactment.chapter !== '439' || enactment.signedDate !== '2009-09-16' ||
      enactment.effectiveDate !== '2011-04-01' || !enactment.signatureRowHtml.includes('Sep 16, 2009') ||
      !enactment.signatureRowHtml.includes('signed chap.439') || !enactment.text.includes('6772--A') ||
      !normalize(enactment.text).includes('S 3. This act shall take effect April 1, 2011.')) throw Error('Camp enacted identity or commencement changed');
  return evidence;
}
export function verifyCourtFiles(instruction, docs = JSON.parse(fs.readFileSync(new URL('camp-court.json',here))),
                                 read = file => fs.readFileSync(new URL(file,here))) {
  const page = docs.camp;
  if (page.sourceUrl !== instruction.sourceUrl || page.pageCount !== 1 ||
      normalize(page.pages[1]) !== normalize(instruction.text)) throw Error('Camp court file differs from retained reader');
  if (hash(read('court/camp.pdf')) !== page.pageSha256) throw Error('Camp court PDF changed');
  if (hash(JSON.stringify(docs,null,2)+'\n') !== '790ef4e07d03414c31fe5ca434dfb805c13ca17d830b3add9d720358d07f275a') throw Error('Court acquisition changed');
  return {
    sourceUrl:page.sourceUrl,rawDocumentRetained:true,pageSha256:page.pageSha256,
    retrievedAt:page.retrievedAt,page:1,pageTextSha256:hash(page.pages[1]),readerTextSha256:instruction.textSha256,
    match:'Complete court PDF text matches the retained camp instruction after whitespace normalization. The printed date is a document label.'
  };
}
function span(source, role, startText, endText) {
  const start = source.text.indexOf(startText);
  const end = endText ? source.text.indexOf(endText, start + startText.length) : source.text.length;
  if (start < 0 || end <= start) throw Error('Camp exact source span missing');
  return {role, sourceKey: source.sourceKey, contentSha256: source.contentSha256, retrievedAt: source.retrievedAt,
    start, end, text: source.text.slice(start, end)};
}
export function campFollowup(sources, schoolInstruction, bytes = evidenceBytes) {
  const evidence = followupEvidence(bytes);
  const docs = new Map();
  for (const [key, pin] of Object.entries(sourcePins)) {
    const matches = sources.filter(source => source.sourceKey === key);
    if (matches.length !== 1 || matches[0].contentSha256 !== pin || hash(matches[0].text) !== pin) throw Error('Camp retained source changed');
    docs.set(key, matches[0]);
  }
  // The one-page camp instruction explicitly incorporates this school model.
  if (schoolInstruction.subdivision !== '(b)' || schoolInstruction.excerptSha256 !== '505a3d3ae57d7591f3145d314abd9f2f65e0518035c67c7b4cb1f3715c4ebb02' ||
      hash(schoolInstruction.text) !== schoolInstruction.excerptSha256) throw Error('Camp model instruction changed');
  const definition = docs.get('ny:PBH:1392');
  const day = span(definition, 'summer_day_camp_definition', '2. "Summer day camp"', '\n\n3.');
  const overnight = span(definition, 'overnight_camp_definition', '1. "Children\'s overnight camp"', '\n\n2.');
  const traveling = span(definition, 'separately_defined_traveling_camp', '3. "Traveling summer day camp"', '\n\n4.');
  // Enacted uppercase denotes added language. Remove bracketed deletions and line-wrap hyphens only.
  const cleanedAct = evidence.enactment.text.replace(/\[[^\]]*\]/g, '').replace(/-\s*\n\s*/g, '');
  const start = cleanedAct.indexOf('2.  "Summer');
  const end = cleanedAct.indexOf('S 2.', start);
  if (start < 0 || end <= start || normalize(cleanedAct.slice(start, end)).toLowerCase() !== normalize(day.text).toLowerCase()) throw Error('Enacted day-camp definition differs from retained current text');
  const conduct = span(docs.get('ny:PEN:140.10'), 'posted_camp_building_conduct', '(b) ', '\n\n(c) ');
  const offense = campOffense(conduct);
  const regulations = regulationSources();
  const consolidated = compareCampSources(regulations);
  const common = {
    instructionEvidence: evidence.instruction,
    courtFile:verifyCourtFiles(evidence.instruction),
    incorporatedModel: schoolInstruction,
    conduct,
    knowledgeQualification: 'The camp instruction incorporates the school model with the appropriate camp reference and PBH §1392 definition. Its knowledge explanation requires awareness of both lacking license or privilege and violating the conspicuously posted rules. The statutory building requirement remains; the broader definition of camp property does not make every outdoor tract a building.',
    unresolved: ['Applicable conduct-date versions of the regulatory definitions and exclusions, commissioner determinations and exception rules',
      'Actual building use, age, supervision, activities, posted rules and license/privilege facts',
      'Earlier-conduct application of the original references and the 2001 amendment, including definition versions',
      'Complete source/API comparison, judicial application, translations and runtime integration'],
    applicationBoundary: 'The factual predicates guide conditional application. Publishing an accurate conditional explanation does not require knowing every future user’s facts. Regulatory version and scope confirmation and incomplete source, chronology and integration review are separate publication prerequisites.',
    publicationReady: false
  };
  return {
    status: 'instruction_text_and_definition_amendment_supplied_regulation_and_application_hold',
    evidencePackageSha256: hash(bytes),
    enactment: evidence.enactment,
    consolidated,
    acquisitionLimits: evidence.acquisitionLimits,
    applications: [
      {scope: 'overnight-camp-posted', consolidatedApplication: campApplication('overnight-camp-posted',consolidated), regulatoryEvidence: campRegulations('overnight-camp-posted', regulations), section: '140.10', subdivision: '(b)', ...common,
        offenseChronology: offense.overnight, definitionEvidence: overnight,
        definitionQualification: 'PBH §1392(1) covers the specified camp property occupied by persons under eighteen under general supervision for organized indoor or outdoor activities, with provision for overnight occupancy. Its commissioner exception power remains. The 2009 day-camp amendment does not establish an overnight-definition commencement.',
        chronology: {status: 'initial_overnight_definition_unresolved', effectiveDate: null}},
      {scope: 'day-camp-posted', consolidatedApplication: campApplication('day-camp-posted',consolidated), regulatoryEvidence: campRegulations('day-camp-posted', regulations), section: '140.10', subdivision: '(b)', ...common,
        offenseChronology: offense.day, definitionEvidence: day, travelingCampEvidence: traveling,
        definitionQualification: 'PBH §1392(2) retains scheduled June 1 through September 15 use by children under sixteen, general supervision, organized indoor or outdoor group activities involving nonpassive recreation with significant injury risk as defined by departmental rules, less than twenty-four hours per day, and no overnight provision. The exception power remains. Section 1392(3) separately describes a traveling summer day camp with a May 15 through September 15 period; its label or calendar is not automatically substituted for the subsection (2) application.',
        chronology: {status: '2009_day_definition_amendment_bound_not_initial_offense_date', sourceKey: evidence.enactment.sourceKey,
          contentSha256: evidence.enactment.contentSha256, effectiveDate: '2011-04-01', enactedText: cleanedAct.slice(start, end).trim(),
          meaning: 'Chapter 439 section 1 matches the retained day-camp definition; section 3 takes effect April 1, 2011. This date concerns the definition amendment, not the initial camp-trespass offense or a complete intervening-law certification.'}}
    ],
    printedDateDisposition: 'The CJI label October 4, 2000 is retained as document text only. It is not a substitute for the independent chapter 533 and chapter 350 signing and commencement evidence.',
    baselineDisposition: 'The original November 30 instruction package remains an unchanged historical acquisition record. The later court PDF matches the official reader text. The regulatory/application hold is not cleared.'
  };
}
