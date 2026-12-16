import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {retainedBillBaseline} from '../../source-monitor/ny-bill-compare.mjs';

const digest = value => createHash('sha256').update(value).digest('hex');
const bytes = readFileSync(new URL('camp-offense.json', import.meta.url));
const pin = '30eaefff21a4f8db63bda5d0155c1e66cc39a71b30f2423eca53a14f328f2bdb';
const compact = text => text.replace(/-\s*\n\s*/g, '').replace(/\s+/g, ' ').trim();
const acts = {
  initial: {url:'https://nyassembly.gov/leg/?default_fld=&leg_video=&bn=A01578B&term=1999&Summary=Y&Actions=Y&Text=Y', version:'A1578B', signature:'10/04/2000 signed chap.533', date:'2000-10-04', prior:'192 of the laws of 1987', commencement:3, line:23},
  correction: {url:'https://nyassembly.gov/leg/?default_fld=&leg_video=&bn=A01867&term=2001&Summary=Y&Actions=Y&Text=Y', version:'A1867', signature:'09/19/2001 signed chap.350', date:'2001-09-19', prior:'533 of the laws of 2000', commencement:7, line:50}
};

function sectionOne(record, act) {
  const baseline = retainedBillBaseline(record);
  if (record.sourceUrl !== act.url || !baseline?.complete || baseline.version !== act.version ||
      baseline.signature !== act.signature) throw Error('Camp bill identity or signing changed');
  // Page numbering restarts on page two. Only the first ten lines define the section boundary.
  const lines = [...record.text.matchAll(/^ +(\d+) +(.+)$/gm)];
  const part = lines.slice(0,10);
  if (part.length !== 10 || part.some((m,i) => Number(m[1]) !== i+1) ||
      compact(part.slice(0,3).map(m=>m[2]).join('\n')) !==
      'Section 1. Subdivision (b) of section 140.10 of the penal law, as amended by chapter '+act.prior+', is amended to read as follows:' ||
      !compact(part[9][2]).startsWith('§ 2. Subdivision 5 of section 240.35 ')) throw Error('Camp offense boundary changed');
  const last = lines.at(-1);
  if (Number(last[1]) !== act.line || compact(last[2]) !== '§ '+act.commencement+'. This act shall take effect immediately.')
    throw Error('Camp offense commencement changed');
  return compact(part.slice(3,9).map(m=>m[2]).join('\n'));
}

export function compareCampOffense({initial, correction}, conduct) {
  const original = sectionOne(initial, acts.initial);
  const edited = sectionOne(correction, acts.correction);
  const added = html => compact([...html.matchAll(/<U>([^<]+)<\/U>/gi)].map(m=>m[1]).join('\n'));
  const opening = html => html.split(/^ +10 +/m)[0].split(/^ +4 +\(b\)/m).at(-1);
  const first = added(opening(initial.selectedBlockHtml));
  if (first !== "or a children's overnight camp as defined in section one thousand three hundred ninety-one of the public health law or a summer day camp as defined in section one thousand three hundred ninety-six of the public health law" ||
      added(opening(correction.selectedBlockHtml)) !== 'ninety-two ninety-two' ||
      compact([...opening(correction.selectedBlockHtml).matchAll(/<S>([^<]+)<\/S>/gi)].map(m=>m[1]).join('\n')) !== 'ninety-one ninety-six')
    throw Error('Camp offense amendment marks changed');
  if (edited.replace(/\[(ninety-one|ninety-six)\] ninety-two/g,'$1') !== original)
    throw Error('Camp prior text does not match chapter 533');
  const current = edited.replace(/\[(ninety-one|ninety-six)\] /g,'');
  if (conduct.sourceKey !== 'ny:PEN:140.10' || current !== compact(conduct.text))
    throw Error('Camp correction differs from retained 140.10(b)');
  return Object.entries(acts).map(([key,act]) => ({
    bill:act.version, signed:act.signature, effectiveDate:act.date, commencementSection:act.commencement,
    amendingSection:1, text:key==='initial' ? original : current,
    contentSha256:(key==='initial' ? initial : correction).contentSha256
  }));
}

export function campOffense(conduct) {
  if (digest(bytes)!==pin) throw Error('Camp offense evidence changed');
  const [initial,correction] = compareCampOffense(JSON.parse(bytes),conduct);
  const application = former => ({
    section:'140.10', subdivision:'(b)', evidenceSha256:pin,
    initial:{...initial,printedReference:former}, correction:{...correction,printedReference:'PBH §1392'},
    publicationReady:false
  });
  return {overnight:application('PBH §1391'), day:application('PBH §1396')};
}
