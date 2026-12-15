import {createHash} from 'node:crypto';
import {readFileSync} from 'node:fs';

const hash = bytes => createHash('sha256').update(bytes).digest('hex');
const read = name => readFileSync(new URL(name, import.meta.url));
const compact = text => text.replace(/\s+/gu, ' ').trim();
const pin = '797fd2341751e39b64753ec9d1b6b2b522f511a69dcd5e2573cd3d4abe4eb09d';

function between(text, start, end) {
  const offset = text.indexOf(start);
  const stop = text.indexOf(end, offset + start.length);
  if (offset < 0 || stop < 0 || offset !== text.lastIndexOf(start)) throw Error('Missing or ambiguous CJI boundary');
  return text.slice(offset, stop).trim();
}

// Compare the original excerpt acquisition independently with the later PDF.
// Page one's footnotes interrupt the sentence that continues on page two.
export function compareCourt(record, court) {
  if (record.id !== 'ny-trespass-after-warning' || record.section !== '140.10' || record.subdivision !== '(g)' ||
      court.section !== '140.10(g)' || record.instructionEvidence.sourceUrl !== court.sourceUrl ||
      decodeURI(court.downloadUrl) !== court.sourceUrl || court.pages.length !== 3)
    throw Error('Railroad court identity mismatch');
  const [first, second, last] = court.pages.map(compact);
  const zone = between(first, 'Under our law, a person is guilty', 'The following terms')
    .replace('[or remains]2', '[or remains]');
  const gloss = between(first, 'Under our law, a person enters', '1 The Laws of 2011') + ' ' +
    between(second, 'permission from someone', '3 [NOTE:');
  const retained = record.instructionEvidence.excerpts;
  for (const [id,page,text] of [['zone',1,zone], ['unresolved-gloss','1–2',gloss]]) {
    const item = retained.find(e => e.id === id);
    if (item?.page !== page || item.text !== text || item.excerptSha256 !== hash(text))
      throw Error('Railroad court excerpt mismatch: '+id);
  }
  if (record.chronology?.effectiveDate !== '2012-01-16' ||
      !first.includes('(Committed on or after January 16, 2012)1') ||
      !first.includes('The Laws of 2011, chapter 176, effective January 16, 2012') ||
      !first.includes('on or after October 4, 2000 and prior to the January 16, 2012 amendment') ||
      !second.includes('3 See Penal Law § 140.00 (5). 4 See Penal Law § 140.00 (5). 5 See Penal Law § 15.05 (2).') ||
      !second.includes('1. That on or about') || !last.startsWith('2. That the defendant did so knowingly.'))
    throw Error('Railroad date, footnote or element mismatch');
  const statute = record.dependencies.find(s => s.sourceKey === 'ny:PEN:140.00');
  if (!statute || hash(statute.text) !== statute.contentSha256) throw Error('Railroad statutory dependency changed');
  const definition = compact(statute.text).split('5. "Enter or remain unlawfully."')[1];
  if (!definition?.includes('in a building which is only partly open to the public') ||
      !definition.includes('purpose relating to the operation of the school') || /railroad/i.test(definition) ||
      !second.includes('on real property which is only partly open to the public') ||
      record.incorporatedExcerptIds.join() !== 'zone' || record.status !== 'partial_candidate_instruction_gloss_held')
    throw Error('Reconcile railroad instruction and statutory scope before changing the hold');
  return {scope:court.section, pdfSha256:court.pageSha256, matched:['zone','unresolved-gloss'],
    held:'railroad-purpose-gloss', unresolvedFootnotes:[3,4], publicationReady:false};
}

export function checkRailroadCourt(record) {
  const bytes = read('railroad-court.json');
  if (hash(bytes) !== pin) throw Error('Railroad court acquisition changed');
  const court = JSON.parse(bytes);
  if (hash(read('railroad-court.pdf')) !== court.pageSha256) throw Error('Railroad court PDF changed');
  return compareCourt(record, court);
}
