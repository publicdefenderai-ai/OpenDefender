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
// The item is listed for information. Keep its redline separate from employment evidence.
export function compareProposal(source = read('committee-26-16.json'), readDocument = file => fs.readFileSync(new URL(file, here))) {
  if (hash(JSON.stringify(source)) !== 'abcec4e4eced6f3727db2a5d645e4554dcfb970d212329302773c3fe0a1bd4c2') {
    throw Error('Sanitarian committee acquisition changed');
  }
  const bytes = readDocument(source.file);
  if (bytes.length !== source.byteLength || hash(bytes) !== source.documentSha256 || source.pageSha256 !== source.documentSha256) {
    throw Error('Sanitarian committee PDF changed');
  }
  if (source.pages.some(page => hash(page.text) !== page.contentSha256)) throw Error('Committee page hash mismatch');
  const bind = (page, role, start, end) => pageBinding([source], source.sourceKey, page, role, start, end);
  return {
    status:'proposal_for_information_only',
    item:'26-16', scheduledMeeting:'2026-12-17', sourceKey:source.sourceKey,
    operativeEvidence:false, clearsHold:false, publicationReady:false,
    adoption:'The draft specifies effectiveness upon publication of a Notice of Adoption in the New York State Register. This agenda supplies neither that notice nor an effective date.',
    bindings:[
      bind(1, 'scheduled_information_item', 'For Information', 'III.'),
      bind(104, 'conditional_effectiveness', 'Pursuant to the authority', 'Section 11.44'),
      bind(106, 'proposed_11_110_a', 'Section 11.110', 'Section 11.111'),
      bind(106, 'proposed_11_111_a_start', 'Section 11.111'),
      bind(107, 'proposed_11_111_a_end', 'engineering technology, environmental biology', '(b) may be'),
      bind(107, 'proposed_11_111_b', '(b) may be', 'Section 11.112')
    ],
    limitations:'Page text preserves brackets but loses underlining. The PDF controls the redline. The excerpt omits other definition text and supplies no section 11.0 baseline.'
  };
}

// The hashes identify visible text, never raw HTML. Keep the publisher's notice with the sections.
export function compareAgencyText(pages = read('part-11-browser.json'), notice = read('title-10-notice.json')) {
  if (hash(JSON.stringify(notice)) !== '5b5e41b36dbca6e880ad66e049ca30e6da5b2f26406fe3aa5c6d191dcb668dc3') {
    throw Error('Title 10 authority notice changed');
  }
  // Validate the structure before the text pin so a refreshed pin cannot hide a shifted label.
  const expected = [
    ['11.0', 5, 'Section 11.0 Purpose, scope and construction. '],
    ['11.110', 3, ''],
    ['11.111', 2, 'A public health sanitarian:\n\n']
  ];
  if (pages.length !== expected.length) throw Error('Unexpected Part 11 section count');
  for (const [index,page] of pages.entries()) {
    if (page.observedOn !== notice.observedOn || page.timeZone !== notice.timeZone) {
      throw Error('Part 11 observation date or time zone differs from Title 10 notice');
    }
    const [section,count,leadIn] = expected[index];
    if (page.section !== section || page.paragraphs.length !== count+1) throw Error('Unexpected Part 11 section or paragraph count');
    for (const [i,text] of page.paragraphs.slice(1).entries()) {
      const marker = (i === 0 ? leadIn : '') + '(' + String.fromCharCode(97+i) + ') ';
      if (!text.startsWith(marker) || !text.slice(marker.length).trim()) throw Error('Unexpected Part 11 paragraph marker');
    }
  }
  if (hash(JSON.stringify(pages)) !== 'd571541dc394956402049874c2b873df21d06e34140eeed2c111a56f9e30e77f') {
    throw Error('Part 11 browser transcription changed');
  }
  const sections = pages.map(({sourceKey, section, date, title, url, paragraphs}) => ({
    sourceKey, section, displayedEffectiveDate:date, title, sourceUrl:url, rawDocumentRetained:false,
    paragraphs:paragraphs.slice(1).map((text,i) => {
      const letter = String.fromCharCode(97+i);
      return {citation:'10 NYCRR '+section+'('+letter+')',paragraph:i+2,contentSha256:hash(text),text};
    })
  }));
  return {
    notice, sections, status:'agency_hosted_unofficial_comparison_only',
    observedOn:notice.observedOn, timeZone:notice.timeZone, rawDocumentRetained:false,
    acquisition:'Browser transcription of the Title 10 notice and section headings, displayed dates and body paragraphs. Day precision only.',
    operativeEvidence:false, clearsHold:false, publicationReady:false
  };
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
      'December 17 committee item 26-16 is a proposal only. The comparison supplies no operative amendment or automatic equivalence between a proposed occupational title and the Penal Law labels.',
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
  const proposal = compareProposal();
  const agency = compareAgencyText();
  const comparison = {
    status:'agency_text_and_proposal_comparison_only', operativeEvidence:false, clearsHold:false,
    proposalSourceKey:proposal.sourceKey, proposalStatus:proposal.status, agencyStatus:agency.status,
    agencyReferences:agency.sections.map(s=>({
      sourceKey:s.sourceKey, status:agency.status, paragraphs:s.paragraphs.map(p=>({citation:p.citation,contentSha256:p.contentSha256}))
    })),
    agencyScope:[
      '11.0(a)-(c) describes minimum entry and first supervisory qualifications. Civil-service titles and classifications are separate and may not fall below the applicable minimum.',
      '11.0(d) addresses professionals employed by local health departments on June 2, 2008 in a described entry or supervisory title, for the title and level held. The displayed August 20, 2008 date is distinct. Paragraph (e) describes Public Health Council review of specified disapprovals for substantial evidence.',
      '11.110(a) describes applying natural and social sciences to environmental factors affecting public health. Paragraphs (b) and (c) separately define natural and applied science.',
      '11.111(a) describes a baccalaureate from a regionally accredited or New York State-registered institution, 30 natural science credits with up to 12 applied, and satisfactory completion of approved training within two years of appointment.',
      '11.111(b) describes a public health technician with five years of experience satisfactory to the local commissioner of health or public health director plus satisfactory completion of approved training. No two-year deadline is stated in (b).'
    ],
    proposalSections:[
      {citation:'10 NYCRR 11.0', roles:[], scope:'No operative applicability, grandfathering or exception text supplied.'},
      {citation:'10 NYCRR 11.110(a)', roles:['proposed_11_110_a'], scope:'Proposed title change from public health sanitarian to environmental health specialist. The asterisks mark omitted material.'},
      {citation:'10 NYCRR 11.111(a)', roles:['proposed_11_111_a_start','proposed_11_111_a_end'], scope:'Proposed degree route with 30 science credits, removal of the 12-credit applied-science cap and approved training within two years of appointment.'},
      {citation:'10 NYCRR 11.111(b)', roles:['proposed_11_111_b'], scope:'Proposed technician route changing five years to two, with satisfactory experience and approved training. The two-year training deadline appears in (a).'}
    ]
  };
  const records = sourceRows.map(row => ({id:row.candidateId,section:row.section,subdivision:`(${row.scope})`,scope:row.scope,
    status:'official_title_research_supplied_regulatory_application_pending',publicationReady:false,
    qualification:{...qualify(row,act,evidence),regulatoryComparison:{
      ...structuredClone(comparison),
      titleApplication:row.workerRole==='nyc-public-health-sanitarian'
        ? 'These pages supply no separate NYC definition. DCAS qualification alternatives and the dated exam do not determine the city label or resolve which version applies.'
        : 'The agency text describes a profession. It does not equate every state or local inspector with a public health sanitarian or replace the specific title and duty inquiry.'
    }}}));
  const holds = records.map(row => ({id:row.id,section:row.section,subdivision:row.subdivision,scope:row.scope,
    status:'operative_regulatory_application_hold',
    requiredAuthorities:['10 NYCRR 11.0','10 NYCRR 11.110','10 NYCRR 11.111'],
    reason:'Employment documents do not resolve this application. The agency labels its pages unofficial. The official compilation, applicable version, title, grandfathering or exceptions and training requirement still need confirmation. The committee item supplies no adoption evidence.',
    publicationReady:false}));
  return {holds,agency,proposal,status:'title_qualification_research_not_publication_clearance',counts:{applications:4,officialDocuments:4,employmentDocuments:3,committeeProposals:1,unofficialSectionComparisons:3,newChargeMappings:0,publicationReady:0},records,
    remainingRequirements:['The three unofficial section transcriptions supplement the historical medical packet. Official compilation and applicable historical versions remain unconfirmed.',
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
