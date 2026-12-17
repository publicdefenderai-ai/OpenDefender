/** Replay chapter 69 against the retained statute. No authorization or runtime changes. */
import {readFileSync,writeFileSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {createHash} from 'node:crypto';
import {retainedBillBaseline, billHtmlText, normalizeBillText as compact} from '../../source-monitor/ny-bill-compare.mjs';

const read = name => readFileSync(new URL(name,import.meta.url),'utf8');
const sha = value => createHash('sha256').update(value).digest('hex');
const pin = '7d98a623e7b0a3bcddaaea4d0c32b2d68bf4ba25a8c51cb96ea02d043411f8bb';
const scopes = ['(1)','(2)','(3)','(4)(a)','(4)(b)'];
const url = 'https://nyassembly.gov/leg/?default_fld=&leg_video=&bn=A00614&term=2007&Summary=Y&Actions=Y&Text=Y';

function lines(page,count) {
  const numbered = [...page.matchAll(/^[ \t]+(\d+)[ \t]+(.+)$/gm)];
  if (numbered.length !== count || numbered.some((m,i)=>Number(m[1])!==i+1))
    throw Error('Mischief bill line numbering changed');
  return numbered.map(m=>compact(m[2]));
}

export function compareMischief({bill,checked,rows},source) {
  if (bill.sourceUrl !== url || !source || source.sourceKey !== 'ny:PEN:145.00' ||
      source.sourceKey !== checked.sourceKey || sha(source.text) !== checked.contentSha256 ||
      source.contentSha256 !== checked.contentSha256 || sha(compact(source.text)) !== checked.normalizedSha256)
    throw Error('Mischief statute or bill identity mismatch');
  if (rows.length !== scopes.length || rows.some((r,i)=>r.id!=='ny-vandalism'||r.section!=='145.00'||r.subdivision!==scopes[i]))
    throw Error('Mischief scope mismatch');
  const baseline = retainedBillBaseline(bill);
  if (!baseline?.complete || baseline.version !== 'A614' || baseline.signature !== '05/07/2008 signed chap.69')
    throw Error('Mischief action or version mismatch');
  const pages = bill.text.split(/\nA\. 614 +2\s*\n/);
  if (pages.length !== 2 || !pages[0].includes('2007-2008 Regular Sessions')) throw Error('Mischief bill page mismatch');
  const first = lines(pages[0].slice(pages[0].indexOf('     1    Section 1.')),20);
  const second = lines('\n     '+pages[1].trimStart(),6);
  if (first.slice(0,2).join(' ') !== 'Section 1. Section 145.00 of the penal law, as amended by chapter 496 of the laws of 1983, is amended to read as follows:' ||
      second.slice(4).join(' ') !== '§ 2. This act shall take effect on the sixtieth day after it shall have become a law.')
    throw Error('Mischief enactment or effective clause mismatch');
  // Read addition and deletion marks on every numbered line, including
  // corrections to existing text. The line counter restarts on page two.
  const printed = [...bill.selectedBlockHtml.matchAll(/^[ \t]+(\d+)[ \t]+(.+)$/gm)];
  const whole = line => /^<B><U>[^<>]+<\/U><\/B>$/i.test(line);
  const inline = new Map([[5,['U:or']],[6,['U:she','U:or she']],
    [8,['S:particpates','U:participates']],[12,['S:.','U:; or']]]);
  if (printed.length !== 26) throw Error('Mischief markup line count changed');
  const changes = printed.map((match,i)=>{
    const line = match[2].trim();
    const marks = [...line.matchAll(/<B><([US])>([^<>]+)<\/\1><\/B>/gi)];
    const additions = marks.map(m=>m[1].toUpperCase()+':'+compact(m[2]));
    const added = whole(line);
    const expectedNumber = i<20 ? i+1 : i-19;
    const residual = marks.reduce((s,m)=>s.replace(m[0],''),line);
    if (Number(match[1])!==expectedNumber || /[<>]/.test(residual) ||
        added!==(i>=12 && i<23) ||
        (!added && JSON.stringify(additions)!==JSON.stringify(inline.get(i+1)??[])))
      throw Error('Mischief amendment markup mismatch');
    return added ? 'new_emergency_branch' : 'existing_branch_amended_section';
  });
  // Bind the markup classification to the actual provision starts.
  const branchLines = [/^1\. Intentionally /, /^2\. Intentionally /, /^3\. Recklessly /, /\(a\) is\b/, /\(b\) is\b/]
    .map(marker => {
      const indices = first.flatMap((line,index)=>marker.test(line)?[index]:[]);
      if (indices.length!==1) throw Error('Mischief subdivision start missing or duplicated');
      return indices[0];
    });
  if (branchLines.some((line,i)=>i>0 && line<=branchLines[i-1]))
    throw Error('Mischief subdivision starts out of order');
  if (!bill.selectedBlockHtml.includes('[<B><S>particpates</S></B>] <B><U>participates</U></B>') ||
      !bill.selectedBlockHtml.includes('[<B><S>.</S></B>]<B><U>; or</U></B>') ||
      compact(billHtmlText(bill.selectedBlockHtml)) !== compact(bill.text))
    throw Error('Mischief amendment markup mismatch');
  const enacted = [...first.slice(2),...second.slice(0,4)].join(' ')
    .replace('[particpates] ','').replace('[.]','').replace('exceed- ing','exceeding').replace('phys- ical','physical');
  if (enacted !== compact(source.text)) throw Error('Mischief enacted section differs from retained text');
  const effective = new Date('2008-05-07T00:00:00Z');
  effective.setUTCDate(effective.getUTCDate()+60);
  const starts = ['1. Intentionally damages','2. Intentionally participates','3. Recklessly damages','(a) is','(b) is'];
  const offsets = starts.map(label => source.text.indexOf(label));
  offsets.push(source.text.indexOf('The fact that the defendant'));
  const common = source.text.indexOf('4. With intent');
  const grade = source.text.indexOf('Criminal mischief in the fourth degree is a class');
  const span = (start,end) => {
    if (start<0 || end<=start) throw Error('Mischief statute boundary missing');
    return {sourceKey:source.sourceKey, contentSha256:source.contentSha256, start,end,text:source.text.slice(start,end)};
  };
  return {
    status:'amendment_replay_only', evidenceSha256:pin, chapter:'L. 2008 ch. 69', bill:'A614',
    signedDate:'2008-05-07', effectiveDate:effective.toISOString().slice(0,10),
    lead:span(0,offsets[0]), grade:span(grade,source.text.length),
    records:rows.map((r,i)=>({...r, amendment:changes[branchLines[i]],
      provision:span(offsets[i],i===2?common:offsets[i+1]),
      ...(i>=3?{sharedEmergencyElements:span(common,offsets[3]),ownership:span(offsets[5],grade)}:{}),
      clearsHold:false,publicationReady:false})),
    remainingRequirements:['Earlier versions and applicable dates','Judicial and instruction scope','Language and product review']
  };
}

export function build(){
  const bytes=read('A614.json');
  if(sha(bytes)!==pin)throw Error('Mischief evidence changed');
  const source=JSON.parse(read('../new-york-first-pass/candidate-sources.json')).find(s=>s.sourceKey==='ny:PEN:145.00');
  return compareMischief(JSON.parse(bytes),source);
}

if(process.argv[1]===fileURLToPath(import.meta.url)){
  const result=JSON.stringify(build(),null,2)+'\n';
  if(process.argv[2]==='--write')writeFileSync(new URL('candidate-profile.json',import.meta.url),result);
  else if(process.argv[2]!=='--check' || read('candidate-profile.json')!==result)throw Error('Use --check against current mischief profile');
  console.log('§145.00, five applications, no publication');
}
