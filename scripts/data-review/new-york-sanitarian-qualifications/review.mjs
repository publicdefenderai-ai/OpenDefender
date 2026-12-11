/** Official civil-service title evidence, not operative-regulation or publication clearance. */
import fs from 'node:fs';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';
const here = new URL('./', import.meta.url);
export const hash = value => createHash('sha256').update(value).digest('hex');
const read = file => JSON.parse(fs.readFileSync(new URL(file, here), 'utf8'));
const pins = read('pins.json');
export const stateTitle = 'ny:civil-service:4412200:2023';
export const cityTitle = 'ny:dcas:31215:2015';
export const cityExam = 'ny:dcas:exam:5142';
export function loadEvidence(evidence = read('evidence.json'), readDocument = file => fs.readFileSync(new URL(file, here))) {
  if (evidence.length !== 3 || new Set(evidence.map(d => d.sourceKey)).size !== 3) throw Error('Sanitarian document scope changed');
  for (const d of evidence) {
    const pin = pins[d.sourceKey];
    if (!pin || ['sourceUrl','finalUrl','file'].some(k => d[k] !== pin[k])) throw Error('Sanitarian document identity changed');
    if (d.retrievedAt !== pin.retrievedAt || !Number.isFinite(Date.parse(d.retrievedAt)) || d.dateMeaning !== pin.dateMeaning || d.acquisitionTiming !== 'individual_response_completed' || d.acquisitionChannel !== 'official_https_raw_pdf' || d.rawDocumentRetained !== true) throw Error('Sanitarian acquisition or date meaning changed');
    const bytes = readDocument(d.file);
    if (d.documentSha256 !== pin.documentSha256 || d.pageSha256 !== pin.documentSha256 || hash(bytes) !== pin.documentSha256 || d.byteLength !== pin.byteLength || bytes.length !== pin.byteLength || !bytes.subarray(0,5).equals(Buffer.from('%PDF-'))) throw Error('Sanitarian raw PDF changed');
    if (d.pages.length !== pin.pages.length) throw Error('Sanitarian PDF page count changed');
    for (const [i,p] of d.pages.entries()) {
      if (p.page !== i + 1 || p.contentSha256 !== pin.pages[i] || hash(p.text) !== pin.pages[i]) throw Error('Sanitarian extracted PDF page changed');
      if (/【\d+†|turn\d+(?:search|view)|<script/i.test(p.text)) throw Error('Reader artifact in sanitarian evidence');
    }
  }
  return evidence;
}
export function pageBinding(evidence, key, page, role, startText, endText) {
  const d = evidence.find(d => d.sourceKey === key), p = d?.pages.find(p => p.page === page);
  if (!p) throw Error('Sanitarian evidence page missing');
  const start = startText ? p.text.indexOf(startText) : 0;
  const end = endText ? p.text.indexOf(endText, start + (startText?.length ?? 0)) : p.text.length;
  if (start < 0 || end <= start) throw Error('Sanitarian evidence span missing');
  return {role,sourceKey:key,sourceUrl:d.sourceUrl,documentSha256:d.documentSha256,pageSha256:d.pageSha256,rawDocumentRetained:true,retrievedAt:d.retrievedAt,page,contentSha256:p.contentSha256,start,end,text:p.text.slice(start,end)};
}
export function qualify(record, enactment, evidence = loadEvidence()) {
  const city = record.workerRole === 'nyc-public-health-sanitarian';
  if (record.section !== '120.05' || !['3','11'].includes(record.scope) || !['public-health-sanitarian','nyc-public-health-sanitarian'].includes(record.workerRole) || record.candidateId !== `ny-pen-120-05-${record.scope}-${record.workerRole}`) throw Error('Sanitarian parent identity changed');
  const label = record.bindings.find(b => b.role === 'exact_role_label');
  const conduct = record.bindings.find(b => b.role === 'held_conduct');
  if (!label || !conduct || label.sourceKey !== 'ny:PEN:120.05' || label.contentSha256 !== conduct.contentSha256 || label.text.replace(/\s+/g,' ') !== (city?'New York city public health sanitarian':'public health sanitarian') || !conduct.text.includes(label.text) || !conduct.text.trimStart().startsWith(record.scope + '.')) throw Error('Sanitarian exact subdivision/role binding changed');
  if (enactment?.sourceKey !== 'ny:enactment:2015:472' || enactment.contentSha256 !== '616e4c2580371211f87fef0022243952c06522e56c4266fcb8d7762722d9de3c' || enactment.effectiveDate !== '2016-11-01') throw Error('Sanitarian offense chronology changed');
  const bind = (key,page,role,start,end) => pageBinding(evidence,key,page,role,start,end);
  const authorities = city ? [
    bind(cityTitle,1,'nyc_title_and_duties'),
    bind(cityTitle,5,'nyc_title_qualification_alternatives','Qualification Requirements','Direct Lines of Promotion'),
    bind(cityTitle,5,'distinct_promotion_title_and_training','Direct Lines of Promotion'),
    bind(cityExam,1,'dated_exam_baccalaureate_alternative','EDUCATION AND EXPERIENCE REQUIREMENTS:','READ CAREFULLY AND SAVE FOR FUTURE REFERENCE'),
    bind(cityExam,2,'dated_exam_technician_alternative','2. An associate degree','Note:'),
    bind(cityExam,2,'exam_specific_cutoffs_not_commencement','The education requirement must be met by January 31, 2025.','The college or university must be accredited'),
    bind(cityExam,6,'exam_title_identity','Title Code No. 31215;')
  ] : [
    bind(stateTitle,1,'state_classification_title_and_role'),
    bind(stateTitle,5,'state_entry_qualifications_as_written','Public Health Sanitarian','Senior Sanitarian'),
    bind(stateTitle,5,'state_qualifying_credit_and_experience_definitions','*Qualifying semester credit hours','Note: Classification Standards'),
    bind(stateTitle,5,'state_standard_scope_caution','Note: Classification Standards'),
    bind(stateTitle,6,'state_standard_date_and_currentness_caution')
  ];
  return {
    status:'official_title_evidence_supplied_operative_regulatory_application_still_held',
    publicationReady:false,
    identity:{id:record.candidateId,section:record.section,subdivision:`(${record.scope})`,workerRole:record.workerRole},
    statutoryEvidence:[structuredClone(conduct),structuredClone(label)],
    offenseChronology:{sourceKey:enactment.sourceKey,sourceUrl:enactment.sourceUrl,contentSha256:enactment.contentSha256,effectiveDate:enactment.effectiveDate,meaning:'Initial addition of these role labels by chapter 472. Civil-service revision dates and examination deadlines do not change this offense commencement or resolve later historical application.'},
    titleEvidence:authorities,
    titleScope:city ? 'DCAS title 31215 is Public Health Sanitarian, with two assignment levels. The 2015 specification and exam 5142 are city employment/title evidence, not a new Penal Law definition or proof that any inspector has the statutory role. Associate Public Health Sanitarian 31220 is a separate promotion title; a shared occupational group is not automatic offense coverage.' : 'State Civil Service occupation 4412200 identifies Public Health Sanitarian and distinguishes Senior, Principal and Chief Sanitarians. The July 2023 standard describes state positions and qualifications as written. It does not substitute for the State Sanitary Code, establish local-government qualifications or prove that any employee occupies the statutory role.',
    qualificationSummary:city ? 'The 2015 title specification lists a baccalaureate route with 30 physical/biological-science semester credits, at most 12 applied-science credits, or an associate-degree route with 15 physical/biological-science credits, at most 6 applied credits, plus five years as the specified public-health technician. Its training/promotion notes remain separate. Exam 5142 adds satisfactory completion of a State Health Department-approved public-health training course to its associate-degree/technician route; that dated exam requirement is not silently deleted or generalized to every appointment date.' : 'The July 2023 state standard lists a bachelor’s degree with 30 qualifying semester credits plus either a satisfactory one-year traineeship or one year of specified environmental-health-protection experience. A master’s degree with the qualifying credits substitutes for one year of experience. Its own qualifying-course and experience definitions apply to that standard; it does not import NYC credit caps or supply 10 NYCRR 11.110/.111.',
    dutyAndIntent:record.scope === '3' ? 'Subdivision (3) still requires intent to prevent performance of a lawful duty and resulting physical injury. Neither title credentials nor the listed illustrative tasks prove the lawful duty or obstruction intent, and no separate intent-to-injure element is added.' : 'Subdivision (11) still requires intent to cause physical injury, resulting injury and performance of an assigned duty. Title credentials do not prove those elements. Subdivision (3)’s distinct intent-to-prevent-lawful-duty requirement is not imported.',
    remainingRequirements:[
      'Operative authoritative 10 NYCRR 11.0, 11.110 and 11.111, including applicable versions, grandfathering or exceptions and any training rules. Those texts are not supplied by these employment documents.',
      'Historical and actual statutory-title application, with city/state/local position distinctions; no equivalence for generic inspectors or sanitation workers.',
      'The proposed November 2026 rule supplies no operative amendment here; adoption and effective-date evidence would be required before relying on a change.',
      'Complete source/API, instruction/judicial, language and product review.'
    ]
  };
}
export function build(evidence = loadEvidence(), packet = read('../new-york-medical-public-workers/candidate-review.json')) {
  loadEvidence(evidence);
  const act = packet.enactments.find(a => a.chapter === '472');
  const sourceRows = packet.records.filter(r => r.workerRole.includes('sanitarian'));
  const expectedIds = ['3','11'].flatMap(scope => ['public-health-sanitarian','nyc-public-health-sanitarian'].map(role => `ny-pen-120-05-${scope}-${role}`));
  if (JSON.stringify(sourceRows.map(r => r.candidateId)) !== JSON.stringify(expectedIds)) throw Error('Sanitarian four-application scope changed');
  const records = sourceRows.map(row => ({id:row.candidateId,section:row.section,subdivision:`(${row.scope})`,scope:row.scope,
    status:'official_title_research_supplied_regulatory_application_pending',publicationReady:false,
    qualification:qualify(row,act,evidence)}));
  const holds = records.map(row => ({id:row.id,section:row.section,subdivision:row.subdivision,scope:row.scope,
    status:'operative_regulatory_application_hold',
    requiredAuthorities:['10 NYCRR 11.0','10 NYCRR 11.110','10 NYCRR 11.111'],
    reason:'Operative authoritative regulatory text, applicable versions, grandfathering or exceptions and training requirements remain unacquired; employment documents do not resolve this application.',
    publicationReady:false}));
  return {holds,status:'title_qualification_research_not_publication_clearance',counts:{applications:4,officialDocuments:3,newChargeMappings:0,publicationReady:0},records,
    remainingRequirements:['Operative authoritative state sanitary-code rules and applicable historical versions remain unacquired.',
      'City/state employment documents support title context only; their dates are not offense commencement or proof of present regulatory requirements.',
      'Official API comparison, judicial/instruction application, translations and runtime integration remain required.'],
    scope:'Four existing sanitarian applications; no new identities, no substitute sanitation-worker or generic-inspector classification, no publication/receipt/monitor authority.'};
}
export function validate(packet) {
  if (JSON.stringify(packet) !== JSON.stringify(build())) throw Error('Sanitarian qualification replay changed');
  return true;
}
if (process.argv[1]===fileURLToPath(import.meta.url)) {
  if (process.argv.length!==3 || !['--check','--write'].includes(process.argv[2])) throw Error('Use --check or --write');
  const packet=build();
  if(process.argv[2]==='--write')fs.writeFileSync(new URL('candidate-profile.json',here),JSON.stringify(packet,null,2)+'\n');
  else {validate(read('candidate-profile.json'));console.log(JSON.stringify(packet.counts));}
}
