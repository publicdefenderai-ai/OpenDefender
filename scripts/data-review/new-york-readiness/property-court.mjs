/** Compare prior excerpts without rewriting the original reader-only evidence. */
import {createHash} from 'node:crypto';
import {readFileSync} from 'node:fs';

const pins = {
  "b": "61e531caaf06514bbab24bdf8a2d18134f11e7b63bf9ec1d77fe5194e115cd6f",
  "c": "3a459fb953461b472dcf1db006b180b8c8f126846d47eb4dd7cc966616ae2b1d",
  "d": "f7e10eebda3dc45c7fe2fa0f12c9078cb90d7c8e0ef6524ccc87c4aa3fbe51f7",
  "e": "2f65078ab1049471c3ecb199a60274c35c6e8d8d84b36cb8e783bed50c26a37a",
  "f": "f9195dadcb152af6ac143c19d2b3545569b0b1d9ac51a71fff4004d50406b0aa",
  "1": "6f6b77f3b7bb44cae6aa220e06d3c5337924d195d2271dcce9b8d50ab9aaf22c",
  "2": "abbfa5f6cad046cf1e5f36f9c2761b329cfa38b3c7fb37c85aee24d326069288",
  "3": "3628e214df59af2270599096959fbaf24c76db4b36bd9d05da55adf4973981a4",
  "4": "7ab86f16da3c6b9a95248b8f575542694a486be230b2e8d7041d66465fa964a0"
};
const groups = {
  'new-york-school-camp-instructions': 'bcd',
  'new-york-property-remaining-instructions': 'ef2',
  'new-york-mischief-trespass-instructions': '134'
};
const hash = bytes => createHash('sha256').update(bytes).digest('hex');
const compact = text => text.replace(/\s+/gu,' ').trim();
const sectionFor = key => (/[1-4]/.test(key) ? '145.00' : '140.10')+'('+key+')';

export function originalFiles(packet) {
  return [...(groups[packet] ?? '')].flatMap(key=>['court-'+key+'.json','court-originals/'+key+'.pdf']);
}

export function compareOriginal(key, court, row, pdf) {
  const section = sectionFor(key);
  const url = 'https://www.nycourts.gov/judges/cji/2-PenalLaw/'+section.slice(0,3)+'/'+section.replace('.','-')+'.pdf';
  if (!pins[key] || !row || court?.section!==section || (row.section ?? '140.10'+row.subdivision)!==section ||
      row.sourceUrl!==url || court.sourceUrl!==url || court.downloadUrl!==url.replace('(','%28').replace(')','%29') ||
      court.rawDocumentRetained!==true || !Array.isArray(court.pages) ||
      !compact(court.pages[0] ?? '').includes('Penal Law § '+section)) throw Error('Court subdivision identity mismatch');
  if (hash(pdf)!==court.pageSha256) throw Error('Court PDF changed for '+section);
  const school = groups['new-york-school-camp-instructions'].includes(key) && !row.excerpts;
  const excerpts = row.excerpts ?? [row];
  if (!excerpts.length || court.matches?.length!==excerpts.length) throw Error('Court excerpt count changed');
  return excerpts.map((item,i)=>{
    const id = school ? item.id ?? 'school' : item.id;
    const page = school ? item.page ?? 3 : item.page;
    if (typeof id !== 'string' || !id.trim() || !Number.isInteger(page) || page < 1)
      throw Error('Missing court excerpt id or page for '+section);
    if (court.matches[i].id!==id || court.matches[i].page!==page || !court.pages[page-1] ||
        !item.text || hash(item.text)!==item.excerptSha256) throw Error('Court excerpt identity or page changed');
    // Only these superscript footnote calls interrupt retained sentences.
    // Do not strip numbers from substantive text or the full source pages.
    let expected = item.text;
    if (key==='f' && id==='request') expected = expected.replace('[remains] unlawfully','[remains]2 unlawfully');
    if (key==='4' && id==='dual-intent') expected = expected.replace('equipment. Further','equipment.3 Further')+'4';
    if (!compact(court.pages[page-1]).includes(expected)) throw Error('Court excerpt mismatch for '+section+' '+id);
    return {section,id,page,publicationReady:false};
  });
}

export function replayOriginals(packet) {
  if (!groups[packet]) throw Error('Unknown court packet');
  const read = name => readFileSync(new URL('../'+packet+'/'+name,import.meta.url));
  const source = JSON.parse(read('instruction-excerpts.json'));
  return [...groups[packet]].flatMap(key=>{
    const bytes=read('court-'+key+'.json');
    if (hash(bytes)!==pins[key]) throw Error('Court extraction changed for '+sectionFor(key));
    const rows=(source.instructions ?? source).filter(row=>(row.section ?? '140.10'+row.subdivision)===sectionFor(key));
    if (rows.length!==1) throw Error('Expected exactly one instruction for '+sectionFor(key));
    return compareOriginal(key,JSON.parse(bytes),rows[0],read('court-originals/'+key+'.pdf'));
  });
}
