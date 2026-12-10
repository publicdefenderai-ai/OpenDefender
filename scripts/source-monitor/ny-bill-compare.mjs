/** Compare legislative evidence, not dynamic Senate page furniture. No authority updates. */
import {createHash} from 'node:crypto';
const hash = value => createHash('sha256').update(value).digest('hex');
export const normalizeBillText = value => value.replace(/\s+/gu, ' ').trim();
export function isSenateBillPage(value) {
  const url=new URL(value);
  return url.hostname==='www.nysenate.gov'&&url.pathname.startsWith('/legislation/bills/');
}
export function senateBillIdentity(value) {
  const url = new URL(value);
  if (url.protocol !== 'https:' || url.hostname !== 'www.nysenate.gov' || url.search || url.hash) return null;
  const match = /^\/legislation\/bills\/(\d{4})\/(?:\d{4}-)?([as])(0*\d+)([a-z]?)(?:\/amendment\/([a-z]))?\/?$/i.exec(url.pathname);
  if (!match || (match[4] && match[5] && match[4].toUpperCase() !== match[5].toUpperCase())) return null;
  const prefixedYear = /\/bills\/\d{4}\/(\d{4})-/.exec(url.pathname)?.[1];
  if (prefixedYear && prefixedYear !== match[1]) return null;
  return {year:match[1], bill:match[2].toUpperCase()+Number(match[3]), amendment:(match[5]||match[4]).toUpperCase()};
}
function decode(value) {
  const entities = {amp:'&',quot:'"',apos:"'",nbsp:' ',lt:'<',gt:'>',sect:'§',ndash:'–',mdash:'—',lsquo:'‘',rsquo:'’',ldquo:'“',rdquo:'”',hellip:'…'};
  return value.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (whole, key) => {
    if (key[0] === '#') {
      const n = key[1].toLowerCase()==='x' ? parseInt(key.slice(2),16) : Number(key.slice(1));
      if (!Number.isInteger(n)||n<1||n>0x10ffff||(n>=0xd800&&n<=0xdfff)) throw Error('Unsupported bill entity');
      return String.fromCodePoint(n);
    }
    if (!(key in entities)) throw Error('Unsupported bill entity');
    return entities[key];
  });
}
export function billHtmlText(html) {
  return decode(html.replace(/<br\s*\/?\s*>/gi,'\n').replace(/<\/(?:td|th)>/gi,' ').replace(/<[^>]*>/g,'')).trim();
}
function header(text) {
  if (!/^S\s+T\s+A\s+T\s+E\s+O\s+F\s+N\s+E\s+W\s+Y\s+O\s+R\s+K\b/.test(text.trim())) return null;
  const prefix = text.slice(0,1400), number = /^\s*(\d+)(?:--([A-Z]))?\s*$/m.exec(prefix);
  const chamber = /^[ \t]*I[ \t]+N[ \t]+S[ \t]+E[ \t]+N[ \t]+A[ \t]+T[ \t]+E[ \t]*$/m.test(prefix)?'S':/^[ \t]*I[ \t]+N[ \t]+A[ \t]+S[ \t]+S[ \t]+E[ \t]+M[ \t]+B[ \t]+L[ \t]+Y[ \t]*$/m.test(prefix)?'A':null;
  if (!number || !chamber) throw Error('Ambiguous bill header');
  return chamber+Number(number[1])+(number[2]??'');
}
export function retainedBillBaseline(record) {
  if (typeof record.text!=='string' || !record.contentSha256) return null;
  if (hash(record.text)!==record.contentSha256) throw Error('Retained bill text hash mismatch');
  if (record.signatureRowHtml && record.signatureRowSha256 && hash(record.signatureRowHtml)!==record.signatureRowSha256) throw Error('Retained signing hash mismatch');
  const signature = record.signatureRowHtml ? normalizeBillText(billHtmlText(record.signatureRowHtml)) : null;
  const version = header(record.text);
  const identity=record.sourceUrl?senateBillIdentity(record.sourceUrl):null;
  if(version&&identity&&version!==identity.bill&&version.replace(/[A-Z]$/,'')!==identity.bill)throw Error('Retained bill identity mismatch');
  return {text:record.text,sha256:record.contentSha256,version,signature,
    complete:!!version&&!record.part&&!!signature,
    limitation:version&&!record.part&&signature?null:'Only partial text, a mixed excerpt, or no independently retained signing row; raw page hashes do not supply a semantic baseline.'};
}
function attribute(tag, name) {
  const match = new RegExp(`\\b${name}\\s*=\\s*(["'])(.*?)\\1`,'i').exec(tag);
  return match ? decode(match[2]) : null;
}
export function extractBillPage(html, sourceUrl) {
  const identity = senateBillIdentity(sourceUrl);
  if (!identity) throw Error('Unsupported Senate bill URL');
  const canonicals = [...html.matchAll(/<link\b[^>]*>/gi)].map(m=>m[0]).filter(t=>attribute(t,'rel')?.toLowerCase()==='canonical');
  if (canonicals.length!==1) throw Error('Missing or ambiguous bill canonical identity');
  const canonical = senateBillIdentity(attribute(canonicals[0],'href'));
  if (!canonical || canonical.year!==identity.year || canonical.bill!==identity.bill || (identity.amendment&&canonical.amendment!==identity.amendment)) throw Error('Wrong bill page identity');
  const blocks = [...html.matchAll(/<pre\b[^>]*>([\s\S]*?)<\/pre\s*>/gi)];
  if (!blocks.length || blocks.length!==[...html.matchAll(/<pre\b/gi)].length) throw Error('Incomplete bill text blocks');
  const versions=[]; let active=null;
  for (const block of blocks) {
    const text=billHtmlText(block[1]);
    if (!text) continue;
    if (/^BILL\s+NUMBER\s*:/i.test(text)) { active=null;continue; }
    const version=header(text);
    if (version) {
      if (version.replace(/[A-Z]$/,'')!==identity.bill && version!==identity.bill) throw Error('Wrong bill text identity');
      if (versions.some(v=>v.version===version)) throw Error('Duplicate bill version');
      active={version,text};versions.push(active);
    } else {
      const page=/^([SA])\.\s*(\d+)(?:--([A-Z]))?\s+(\d+)\b/.exec(text);
      if (!active||!page||page[1]+Number(page[2])+(page[3]??'')!==active.version) throw Error('Unbound bill continuation');
      active.text+='\n\n'+text;
    }
  }
  if (!versions.length) throw Error('No legislative bill text');
  const signingRows=[...html.matchAll(/<tr\b[^>]*>[\s\S]*?<\/tr\s*>/gi)].filter(m=>/c-bill--actions-table--row/.test(m[0]))
    .map(m=>normalizeBillText(billHtmlText(m[0]))).filter(t=>/\bsigned\s+chap\.\s*\d+/i.test(t));
  return {identity,versions:versions.map(v=>({...v,text:normalizeBillText(v.text)})).sort((a,b)=>a.version.localeCompare(b.version)),
    signingRows:[...new Set(signingRows)].sort()};
}
export function compareBillPage(source, html) {
  const extracted=extractBillPage(html,source.url), baselines=source.billBaselines??[];
  const complete=baselines.filter(b=>b.complete), signatures=[...new Set(complete.map(b=>b.signature))];
  const conflicts=complete.some(a=>complete.some(b=>a.version===b.version&&normalizeBillText(a.text)!==normalizeBillText(b.text)))||signatures.length>1;
  const comparisons=complete.map(b=>({version:b.version,before:b.text,after:extracted.versions.find(v=>v.version===b.version)?.text??null,
    matches:normalizeBillText(b.text)===extracted.versions.find(v=>v.version===b.version)?.text}));
  const textChanged=comparisons.some(c=>!c.matches);
  const signingChanged=!!signatures.length&&JSON.stringify(signatures.sort())!==JSON.stringify(extracted.signingRows);
  const status=conflicts?'retained_conflict':textChanged&&signingChanged?'bill_text_and_signing_changed':textChanged?'bill_text_changed':signingChanged?'bill_signing_changed':
    !complete.length||baselines.some(b=>!b.complete)?'bill_baseline_incomplete':'bill_evidence_unchanged';
  return {status,current:{...extracted,sha256:hash(JSON.stringify(extracted))},comparisons,
    signingComparison:{before:signatures,after:extracted.signingRows},comparisonBasis:'bill_text_and_signing_rows_not_raw_page_bytes',
    incompleteBaselines:baselines.filter(b=>!b.complete),reviewRequired:status!=='bill_evidence_unchanged'};
}
