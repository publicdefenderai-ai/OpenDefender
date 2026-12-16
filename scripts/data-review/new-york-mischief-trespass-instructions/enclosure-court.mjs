import {createHash} from 'node:crypto';
import {readFileSync} from 'node:fs';

const hash = bytes => createHash('sha256').update(bytes).digest('hex');
const read = name => readFileSync(new URL(name, import.meta.url));
const compact = text => text.replace(/\s+/gu, ' ').trim();
const definitionsPin = 'c7cd579ded50b32cd28c39123e520b89acac12d5686a550988560284011efd37';
const pin = 'f4aa03f8eb2e725a8f8b536d35822ebcab527f8eaacdcec78c0362c7c45843dd';

function excerpt(record, page, number, id, start, stop) {
  const from = page.indexOf(start);
  const to = page.indexOf(stop, from + start.length);
  if (from < 0 || to < 0 || from !== page.lastIndexOf(start)) throw Error('Missing or ambiguous enclosure boundary: ' + id);
  const text = page.slice(from, to);
  const item = record.instructionEvidence.excerpts.find(e => e.id === id);
  if (item?.page !== number || item.text !== text || item.excerptSha256 !== hash(text))
    throw Error('Enclosure court excerpt mismatch: ' + id);
}

export function compareEnclosure(record, definitions, court) {
  if (record?.id !== 'ny-trespass-after-warning' || record.section !== '140.10' || record.subdivision !== '(a)' ||
      record.statutoryEvidence?.sourceKey !== 'ny:PEN:140.10' || court?.section !== '140.10(a)' ||
      record.instructionEvidence?.section !== court.section || court.sourceUrl !== record.instructionEvidence.sourceUrl ||
      !Array.isArray(record.instructionEvidence.excerpts) || !Array.isArray(court.pages) ||
      court.pages.length !== 3 || !court.pages.every(page => typeof page === 'string') ||
      !court.opinion || court.sourceUrl !== 'https://www.nycourts.gov/judges/cji/2-PenalLaw/140/140-10(a).pdf' ||
      court.downloadUrl !== court.sourceUrl.replace('(', '%28').replace(')', '%29')) throw Error('Enclosure record or court identity mismatch');
  const [first, second, third] = court.pages.map(compact);
  const fence = 'which is fenced or otherwise enclosed in a manner designed to exclude intruders';
  if (!first.includes('Penal Law § 140.10(a)') || !first.includes('knowingly enters [remains]2 unlawfully in a building [or upon real property] ' + fence) ||
      !first.includes('entered lawfully upon the premises but remained unlawfully after license and privilege to be on the premises terminated') ||
      !compact(record.statutoryLead).endsWith('knowingly enters or remains unlawfully in a building or upon real property') ||
      compact(record.statutoryEvidence.text) !== '(a) ' + fence + '; or' ||
      !third.includes('which was fenced or otherwise enclosed in a manner designed to exclude intruders; and 2. That the defendant did so knowingly.'))
    throw Error('Enclosure element or remaining alternative mismatch');

  excerpt(record, second, 2, 'stay-away-order', 'A person who is subject to and knows', '6]');
  excerpt(record, third, 3, 'knowing-unlawfulness', 'A person KNOWINGLY', '9 In order');
  if (!first.includes('The January, 2013, revision') || !first.includes('People v Cajigas,19 NY3d 697 (2012)') ||
      !second.includes('6 See footnote 1.') || court.opinion.citation !== 'People v Cajigas, 19 NY3d 697, 701 (2012)' ||
      court.opinion.rawDocumentRetained !== false) throw Error('Enclosure opinion attribution mismatch');

  const mental = record.mentalStateEvidence;
  if (definitions?.sourceKey !== 'ny:PEN:140.00' || definitions.contentSha256 !== definitionsPin || hash(definitions.text) !== definitionsPin ||
      mental?.sourceKey !== 'ny:PEN:15.05' || hash(mental.text) !== mental.contentSha256)
    throw Error('Enclosure statutory dependency mismatch');
  const definition = compact(definitions.text);
  const partial = 'in a building which is only partly open to the public';
  if (!definition.includes('2. "Building,"') || !definition.includes('5. "Enter or remain unlawfully."') ||
      !definition.includes(partial) || !second.includes(partial) ||
      !second.includes('4 See Penal Law § 140.00(2). 5 See Penal Law § 140.00(5).') ||
      !compact(mental.text).includes('2. "Knowingly." A person acts knowingly') || !third.includes('9 See Penal Law § 15.05(2).'))
    throw Error('Enclosure definition or footnote mismatch');
  return {scope:court.section, matched:['stay-away-order','knowing-unlawfulness'], publicationReady:false};
}

export function checkEnclosureCourt(record, definitions) {
  const bytes = read('enclosure-court.json');
  if (hash(bytes) !== pin) throw Error('Enclosure acquisition changed');
  const court = JSON.parse(bytes);
  if (hash(read('enclosure-court.pdf')) !== court.pageSha256) throw Error('Enclosure PDF changed');
  return compareEnclosure(record, definitions, court);
}
