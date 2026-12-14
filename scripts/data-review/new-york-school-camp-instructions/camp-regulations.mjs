/** Distinct evidence from the county-hosted text, committee, Register and adoption PDF. Never fill a gap in the final notice from a draft. */
import fs from 'node:fs';
import {createHash} from 'node:crypto';

const read = file => fs.readFileSync(new URL(file, import.meta.url));
const hash = value => createHash('sha256').update(value).digest('hex');
const metadataHash = '201ed5018ec4fd144ebfec5b29226599dd2b8a392f1fee53ba8f49d8b0fa3ccf';

export function regulationSources(bytes = read('camp-regulations.json'), readPdf = read) {
  if (hash(bytes) !== metadataHash) throw Error('Camp regulatory source or page extraction changed');
  const docs = JSON.parse(bytes);
  for (const [key, doc] of Object.entries(docs)) {
    if (hash(readPdf('regulations/' + key + '.pdf')) !== doc.pageSha256) throw Error('Camp regulatory PDF changed');
  }
  return docs;
}

export function excerpt(docs, source, page, from, until) {
  const doc = docs[source], text = doc?.pages[page];
  if (!text) throw Error('Missing camp regulatory page');
  const start = text.indexOf(from);
  const end = until ? text.indexOf(until, start + from.length) : text.length;
  if (start < 0 || end <= start || text.indexOf(from, start + 1) !== -1) throw Error('Missing or ambiguous camp regulatory boundary');
  return {source, pdfSha256:doc.pageSha256, page, pageTextSha256:hash(text), start, end, text:text.slice(start,end)};
}

export function campRegulations(scope, docs) {
  const day = scope === 'day-camp-posted';
  if (!day && scope !== 'overnight-camp-posted') throw Error('Unknown camp application');
  const span = (...args) => excerpt(docs, ...args);
  const definition = day ? [
    span('historical',8,'(a) Summer day camp','(b) A traveling'),
    span('historical',9,'(l) Nonpassive recreational'),
    span('historical',10,'physical contact with another','(m) Acceptable training')
  ] : [span('historical',8,'(c) A children’s overnight camp','(d) A developmental')];
  const final = span('adoption',14,'7-2.3 Applicability and Exclusions.', 'Subdivision (g) of section 7-2.4');
  return {
    scope, penalSubdivision:'140.10(b)', publicHealthSubdivision:day?'1392(2)':'1392(1)',
    publicationReady:false, clearsHold:false,
    historicalEdition:{amendmentsEffective:'2016-06-22', cover:span('historical',1,'CHAPTER 1'), definition,
      application:[span('historical',10,'7-2.3 Application.'),span('historical',11,'(6) school districts','7-2.4 Permit.')],
      limits:day
        ? 'The 2016 §7-2.2(a) text specifies two or more activities, including at least one within (l). Its duration/overnight connector differs from PBH §1392(2). Keep both statutory conditions. Traveling camp rules are separate.'
        : 'The 2016 §7-2.2(c) definition does not displace the supervision requirement in PBH §1392(1). The former 72-hour exclusion concerned sanitary-code coverage.'},
    committee:{meeting:'2026-09-17', status:'agenda_redline_only', proposedNumber:day?'(a)(3)':'(a)(2)',
      evidence:[span('committee',11,'Section 7-2.3 is amended'),span('committee',12,'(6) day programs providing')]},
    adoption:{filing:889, notice:'HLT-46-25-00015-A', effective:'2026-10-07',
      identity:span('adoption',14,'NOTICE OF ADOPTION\nChildren’s Camps','New subdivision (d)'),
      changedDefinitions:span('adoption',14,'New subdivisions (o)', 'Section 7-2.3 is amended'),
      exclusions:final,
      comparison:span('adoption',15,'Final rule as compared with last published rule:', 'Text of rule and any required statements'),
      publishedParagraphs:[1,5,6,7], omittedParagraphs:[2,3,4,8,9,10,11],
      application:day
        ? 'Review the fewer-than-ten, drop-in, single-purpose day program and team venue exclusions independently. The Register summary omits the operating-days provision supplied separately by the adopted text at (3).'
        : 'Review the fewer-than-ten, unscheduled or drop-in program and team venue exclusions, including lodging venues. The single-purpose day program provision does not itself cover overnight programs. The Register summary omits the 72-hour provision supplied separately by the adopted text at (2).'},
    boundary:'Section 7-2.3 governs sanitary-code coverage. No automatic exemption from Penal Law §140.10(b) is inferred. Keep the posted building, knowledge, privilege and applicable statutory definition requirements.',
    remaining:'Confirm the definitions and exclusions in force on the conduct date and the scope of any commissioner determination or exception. Offense chronology, instruction and product holds remain.'
  };
}
