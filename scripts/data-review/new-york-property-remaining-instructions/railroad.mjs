import {createHash} from 'node:crypto';
import {readFileSync} from 'node:fs';

const digest = value => createHash('sha256').update(value).digest('hex');
const read = name => readFileSync(new URL(name, import.meta.url));
const pin = 'ef1c05ded914795bb75aaa0ac2c4be00a55c0755c399e9d7a2e6eb05d07a84e6';
const compact = text => text.replace(/\s+/g,' ').trim();

function lines(page, first, last) {
  const rows = page.split('\n').filter(line => /^\s*\d+\s+/.test(line));
  return compact(Array.from({length:last-first+1}, (_,i) => {
    const line = rows.find(row => Number(row.trim().split(/\s+/)[0]) === first+i);
    if (!line) throw Error('Missing railroad bill line');
    return line.replace(/^\s*\d+\s+/, '');
  }).join(' '));
}

export function compareRailroad({bill,print}, statute) {
  if (bill.bill !== 'S3451B' || bill.chapter !== '176' ||
      compact(bill.signatureRowHtml.replace(/<[^>]+>/g,' ')) !== 'Jul 20, 2011 signed chap.176' ||
      bill.signedDate !== '2011-07-20' || !/^\s*3451--B\s*$/m.test(bill.text) ||
      !/^\s*3451--B\s*$/m.test(print.pages[0])) throw Error('Railroad signing or version mismatch');
  // The final print blocks contain plain text, including the printed line breaks.
  if (bill.selectedBlockHtml.trim() !== bill.text) throw Error('Railroad Senate block mismatch');
  const amendment = lines(print.pages[0],1,7);
  const commencement = lines(print.pages[1],12,13);
  const text = compact(bill.text);
  if (!text.includes(amendment) || !text.endsWith(commencement) ||
      commencement !== 'S 3. This act shall take effect on the one hundred eightieth day after it shall have become a law.' ||
      !amendment.startsWith('Section 1. Subdivision (g) of section 140.10 of the penal law,')) {
    throw Error('Railroad print and bill mismatch');
  }
  const provision = amendment.split('as follows: ')[1].replace('rail- road','railroad')
    .replace('conspicu- ously','conspicuously').replace('eight- y-three-b','eighty-three-b');
  const deleted = ', pursuant to section eighty-three-b of the railroad law, by the city or county in which such property is located';
  if (!provision.includes('['+deleted+']') || statute.sourceKey !== 'ny:PEN:140.10' ||
      compact(statute.text) !== provision.replace('['+deleted+']','')) throw Error('Railroad deletion or current text mismatch');
  const effective = new Date(bill.signedDate+'T00:00:00Z');
  effective.setUTCDate(effective.getUTCDate()+180);
  return {
    scope:'140.10(g)', bill:bill.bill, chapter:'L. 2011 ch. 176', signedDate:bill.signedDate,
    effectiveDate:effective.toISOString().slice(0,10), evidenceSha256:pin,
    amendment:{section:1,page:1,lines:[1,7],deleted},
    commencement:{section:3,page:2,lines:[12,13],daysAfterEnactment:180},
    status:'amendment_only_initial_history_pending', clearsHold:false, publicationReady:false
  };
}

export function railroadChronology(statute) {
  const bytes = read('railroad.json');
  if (digest(bytes) !== pin) throw Error('Railroad evidence changed');
  const source = JSON.parse(bytes);
  if (digest(read('S3451B.pdf')) !== source.print.pageSha256 ||
      digest(source.bill.text) !== source.bill.contentSha256 ||
      digest(source.bill.selectedBlockHtml) !== source.bill.selectedBlockSha256 ||
      digest(source.bill.signatureRowHtml) !== source.bill.signatureRowSha256) throw Error('Railroad hash mismatch');
  return compareRailroad(source,statute);
}
