/** Compare legislative evidence, not dynamic Senate page furniture. No authority updates. */
import {createHash} from 'node:crypto';
import {JSDOM} from 'jsdom';
const hash = value => createHash('sha256').update(value).digest('hex');
export const normalizeBillText = value => value.replace(/\s+/gu, ' ').trim();
export function isSenateBillPage(value) {
  const url=new URL(value);
  return url.hostname==='www.nysenate.gov'&&url.pathname.startsWith('/legislation/bills/');
}
export function senateBillIdentity(value) {
  const url = new URL(value);
  if (url.protocol !== 'https:' || url.hostname !== 'www.nysenate.gov' || url.search || url.hash || url.username || url.password || url.port) return null;
  const match = /^\/legislation\/bills\/(\d{4})\/(?:\d{4}-)?([as])(0*\d+)([a-z]?)(?:\/amendment\/([a-z]|original))?\/?$/i.exec(url.pathname);
  if (!match || (match[4] && match[5] && match[4].toUpperCase() !== match[5].toUpperCase())) return null;
  const prefixedYear = /\/bills\/\d{4}\/(\d{4})-/.exec(url.pathname)?.[1];
  if (prefixedYear && prefixedYear !== match[1]) return null;
  return {year:match[1], bill:match[2].toUpperCase()+Number(match[3]), amendment:(match[5]?.toLowerCase()==='original'?'':match[5]||match[4]).toUpperCase()};
}
// Decode named references using the existing inert HTML parser, including the
// full HTML entity set. Unknown names stay literal, as in a browser; no text is erased.
function decode(value) {
  return value.replace(/&(#x[0-9a-f]+|#\d+|[a-z][a-z0-9]+);/gi, (whole, key) => {
    if (key[0] === '#') {
      const n = key[1].toLowerCase()==='x' ? parseInt(key.slice(2),16) : Number(key.slice(1));
      if (!Number.isInteger(n)||n<1||n>0x10ffff||(n>=0xd800&&n<=0xdfff)) throw Error('Unsupported bill entity');
      return String.fromCodePoint(n);
    }
    return JSDOM.fragment(whole).textContent;
  });
}

export function billHtmlText(html) {
  return decode(html.replace(/<br\s*\/?\s*>/gi,'\n').replace(/<\/(?:td|th)>/gi,' ').replace(/<[^>]*>/g,'')).trim();
}

// Keep legal added/deleted ranges independently from flat text. Whitespace is not
// legislative content, and adjacent equivalent tags therefore produce the same ranges.
export function legislativeHtml(html){
  const clean=html.replace(/<!--[^]*?-->|<style\b[^>]*>[^]*?<\/style\s*>/gi,'');
  const markers=[],stack=[];let text='',pendingSpace=false;
  const append=value=>{for(const ch of decode(value)){
    if(/\s/u.test(ch)){pendingSpace=!!text;continue;}
    if(pendingSpace){text+=' ';pendingSpace=false;}
    const kinds=[...new Set(stack.flatMap(t=>t.kinds))].sort(),start=text.length;text+=ch;
    if(kinds.length){const kind=kinds.join('+'),last=markers.at(-1);if(last&&last.kind===kind&&last.end===start)last.end=text.length;else markers.push({kind,start,end:text.length});}
  }};
  let consumed=0;
  for(const match of clean.matchAll(/<[^>]*>|[^<]+/g)){
    if(match.index!==consumed)throw Error('Malformed legislative markup');consumed+=match[0].length;
    const token=match[0];if(!token.startsWith('<')){append(token);continue;}
    const tag=/^<\s*(\/?)\s*([a-z][a-z0-9]*)\b([^>]*)>/i.exec(token);if(!tag)throw Error('Malformed legislative markup');
    const name=tag[2].toLowerCase(),closing=!!tag[1];
    if(closing){
      const i=stack.findLastIndex(t=>t.name===name);
      if(i>=0){
        if(!stack[i].kinds.length){stack.splice(i,1);continue;}
        // Publisher HTML can omit formatting end tags inside an amendment marker.
        // Close those implicitly, but never cross another active legal marker.
        if(stack.slice(i+1).some(t=>t.kinds.length))throw Error('Crossed legislative markers');
        stack.splice(i);
      }
      // The Assembly printer emits redundant closing S/B tags at some page breaks.
      // An unmatched close has no active range to end, matching HTML behavior.
      continue;
    }
    if(name==='br'){append(' ');continue;}
    const kinds=[];if(['u','ins'].includes(name))kinds.push('added');if(['s','strike','del'].includes(name))kinds.push('deleted');
    const decoration=/text-decoration(?:-line)?\s*:\s*([^;]+)/i.exec(attribute(token,'style')??'')?.[1]??'';
    if(/\bunderline\b/i.test(decoration))kinds.push('added');if(/\bline-through\b/i.test(decoration))kinds.push('deleted');
    if(kinds.length)stack.push({name,kinds});
    // Ordinary formatting can sit inside a marked span; it is not itself legal markup.
    else if(stack.length&&!/^(?:area|base|basefont|br|col|embed|hr|img|input|link|meta|param|source|track|wbr)$/.test(name)&&!token.endsWith('/>'))stack.push({name,kinds:[]});
  }
  if(consumed!==clean.length)throw Error('Malformed legislative markup');
  if(stack.some(t=>t.kinds.length))throw Error('Unclosed legislative markup');
  return {text,markup:markers};
}
function joinLegislative(blocks){
  let text='';const markup=[];
  for(const block of blocks){if(!block.text)continue;const offset=text.length+(text?1:0);if(text)text+=' ';text+=block.text;for(const m of block.markup)markup.push({...m,start:m.start+offset,end:m.end+offset});}
  return {text,markup};
}

export function isAssemblyBillPage(value) {
  const url=new URL(value);
  return ['nyassembly.gov','www.nyassembly.gov'].includes(url.hostname)&&url.pathname==='/leg/';
}
export function assemblyBillIdentity(value) {
  const url=new URL(value);
  if(url.protocol!=='https:'||!isAssemblyBillPage(value)||url.hash||url.username||url.password||url.port)return null;
  const allowed=new Set(['bn','term','Summary','Actions','Text','default_fld','leg_video']);
  if([...url.searchParams.keys()].some(k=>!allowed.has(k)||url.searchParams.getAll(k).length!==1))return null;
  if(['Summary','Actions','Text'].some(k=>url.searchParams.get(k)!=='Y'))return null;
  if(['default_fld','leg_video'].some(k=>url.searchParams.has(k)&&url.searchParams.get(k)!==''))return null;
  const m=/^([AS])0*(\d+)([A-Z]?)$/.exec(url.searchParams.get('bn')??''),year=url.searchParams.get('term');
  return m&&/^\d{4}$/.test(year)?{year,bill:m[1]+Number(m[2]),amendment:m[3]}:null;
}
function header(text, identity) {
  if(!/^STATEOFNEWYORK/.test(text.trim().slice(0,90).replace(/\s+/g,'')))return null;
  const lines=text.split('\n').slice(0,15), joint=lines.find(l=>/^\s*[SA]\.\s*\d+(?:--[A-Z])?\s+[SA]\.\s*\d+(?:--[A-Z])?\s*$/.test(l));
  if(joint){
    const versions=[...joint.matchAll(/([SA])\.\s*(\d+)(?:--([A-Z]))?/g)].map(m=>m[1]+Number(m[2])+(m[3]??''));
    if(new Set(versions.map(v=>v[0])).size!==2)throw Error('Ambiguous joint bill header');
    const matches=versions.filter(v=>identity&&baseBill(v)===identity.bill);
    if(matches.length!==1)throw Error('Ambiguous joint bill header');
    return matches[0];
  }
  const numbers=lines.filter(l=>/^\s*\d+(?:--[A-Z])?\s*$/.test(l));
  const chambers=lines.map(l=>l.replace(/\s/g,'')).filter(l=>['INSENATE','INASSEMBLY'].includes(l));
  if(numbers.length!==1||chambers.length!==1)throw Error('Ambiguous bill header');
  const m=/^\s*(\d+)(?:--([A-Z]))?\s*$/.exec(numbers[0]);
  return (chambers[0]==='INSENATE'?'S':'A')+Number(m[1])+(m[2]??'');
}
const baseBill=version=>version.replace(/^([AS]\d+)[A-Z]?$/,'$1');
const identityFor=url=>url?(senateBillIdentity(url)??assemblyBillIdentity(url)):null;
export function retainedBillBaseline(record) {
  if (typeof record.text!=='string' || !record.contentSha256) return null;
  if (hash(record.text)!==record.contentSha256) throw Error('Retained bill text hash mismatch');
  if (record.signatureRowHtml && (!record.signatureRowSha256 || hash(record.signatureRowHtml)!==record.signatureRowSha256)) throw Error('Retained signing hash mismatch');
  const signature = record.signatureRowHtml ? normalizeBillText(billHtmlText(record.signatureRowHtml)) : null;
  const url=record.sourceUrl??record.url,identity=identityFor(url);
  if(!identity||record.sourceUrl&&record.url&&record.sourceUrl!==record.url)throw Error('Missing or invalid retained bill URL identity');
  const version = header(record.text,identity);
  if(version&&baseBill(version)!==identity.bill)throw Error('Retained bill identity mismatch');
  if(isAssemblyBillPage(url)&&identity.amendment&&version!==identity.bill+identity.amendment)throw Error('Retained Assembly amendment mismatch');
  let markup=null;
  if(record.selectedBlockHtml!==undefined){
    if(typeof record.selectedBlockHtml!=='string')throw Error('Unsupported retained bill HTML');
    const expected=record.selectedBlockSha256??(record.blockHashes?.length===1?record.blockHashes[0]:null);
    if(!expected||hash(record.selectedBlockHtml)!==expected)throw Error('Retained bill HTML hash mismatch');
    const semantic=legislativeHtml(record.selectedBlockHtml);
    if(semantic.text!==normalizeBillText(record.text))throw Error('Retained bill text/HTML mismatch');
    markup=semantic.markup;
  }
  const requestedVersion=identity.amendment||/\/amendment\/original\/?$/i.test(url)?identity.bill+identity.amendment:null;
  const versionRelation=!requestedVersion?'bill_page_version_bound_by_retained_header':version===requestedVersion?'matches_requested_version':'other_exact_retained_version_on_same_bill_page';
  const textComplete=!!version&&!record.part,signingComplete=!!signature,markupComplete=markup!==null;
  return {text:record.text,sha256:record.contentSha256,version,requestedVersion,versionRelation,signature,markup,textComplete,signingComplete,markupComplete,
    complete:textComplete&&signingComplete&&markupComplete,
    limitation:textComplete&&signingComplete&&markupComplete?null:'Partial/mixed text, signing evidence or original legislative markup is missing; raw page hashes and new downloads do not supply a historic semantic baseline.'};
}
function attribute(tag, name) {
  const match = new RegExp(`(?:^|[\\s<])${name}\\s*=\\s*(["'])(.*?)\\1`,'i').exec(tag);
  return match ? decode(match[2]) : null;
}
// Senate text containers are authoritative boundaries. Their IDs sometimes repeat the
// active version on historical panels, so actual headers and expand IDs bind each version.
function senateGroups(html, identity) {
  const stack=[],groups=[],loose=[];
  const cleaned=html.replace(/<!--[^]*?-->|<script\b[^>]*>[^]*?<\/script\s*>|<style\b[^>]*>[^]*?<\/style\s*>/gi,'');
  let preCount=0;
  for(const m of cleaned.matchAll(/<pre\b[^>]*>([^]*?)<\/pre\s*>|<\/?div\b[^>]*>/gi)){
    const tag=m[0];
    if(/^<pre\b/i.test(tag)){
      preCount++;const text=billHtmlText(m[1]);if(!text)continue;
      const group=stack.findLast(x=>x.kind==='text'),memo=stack.some(x=>x.kind==='memo');
      if(memo){if(group)throw Error('Memo nested inside bill text');continue;}
      const expand=stack.findLast(x=>x.id?.startsWith('expand-'));
      if(group)group.blocks.push({text,semantic:legislativeHtml(m[1]),expand:expand?.id});else loose.push({text,html:m[1]});
    }else if(/^<\//.test(tag)){if(!stack.length)throw Error('Unbalanced bill containers');stack.pop();}
    else{
      const id=attribute(tag,'id'),entry={id,kind:id?.startsWith('full-text-')?'text':id?.startsWith('sponsor-memo-')?'memo':null,blocks:[]};
      if(entry.kind==='text'){
        if(stack.some(x=>x.kind==='text'||x.kind==='memo'))throw Error('Nested bill text containers');
        const m=/^full-text-(\d{4})-([AS]\d+)[A-Z]?$/.exec(id);
        if(!m||m[1]!==identity.year||m[2]!==identity.bill)throw Error('Wrong bill container identity');
        groups.push(entry);
      }
      stack.push(entry);
    }
  }
  if(preCount!==[...cleaned.matchAll(/<pre\b/gi)].length||stack.length)throw Error('Incomplete bill text containers');
  if(groups.length){if(loose.length)throw Error('Unbound bill text outside containers');return groups;}
  // Small legacy pages may expose pre blocks directly; bind continuations explicitly.
  let active=null,memo=false;
  for(const {text,html} of loose){
    // Legacy pages lack sponsor-memo containers. Recognize the memo before
    // interpreting its visual formatting as legislative additions/deletions.
    if(/^BILL\s+NUMBER\s*:/i.test(text)){memo=true;active=null;continue;}
    const version=header(text,identity);
    const block={text,semantic:legislativeHtml(html)};
    if(version){active={legacy:true,blocks:[block]};groups.push(active);memo=false;}
    else if(memo)throw Error('Unbound memorandum continuation');
    else{
      const m=/^([SA])\.\s*(\d+)(?:--([A-Z]))?\s+\d+\b/.exec(text);
      if(!active||!m||m[1]+Number(m[2])+(m[3]??'')!==header(active.blocks[0].text,identity))throw Error('Unbound bill continuation');
      active.blocks.push(block);
    }
  }
  return groups;
}
function checkPrintedPageIdentities(text,version){
  for(const line of text.split('\n')){
    if(!/^\s*[SA]\.\s*\d+(?:--[A-Z])?\s+\d+(?:\s+[SA]\.\s*\d+(?:--[A-Z])?)?\s*$/.test(line))continue;
    const identities=[...line.matchAll(/([SA])\.\s*(\d+)(?:--([A-Z]))?/g)].map(m=>m[1]+Number(m[2])+(m[3]??''));
    if(!identities.includes(version))throw Error('Wrong printed bill continuation identity');
  }
}
function senatePage(html,sourceUrl) {
  const identity=senateBillIdentity(sourceUrl);
  if(!identity)throw Error('Unsupported Senate bill URL');
  const canonicals=[...html.matchAll(/<link\b[^>]*>/gi)].map(m=>m[0]).filter(t=>attribute(t,'rel')?.toLowerCase()==='canonical');
  if(canonicals.length!==1)throw Error('Missing or ambiguous bill canonical identity');
  const canonical=senateBillIdentity(attribute(canonicals[0],'href'));
  if(!canonical||canonical.year!==identity.year||canonical.bill!==identity.bill||((identity.amendment||/\/amendment\/original\/?$/i.test(sourceUrl))&&canonical.amendment!==identity.amendment))throw Error('Wrong bill page identity');
  const versions=[];
  for(const group of senateGroups(html,identity)){
    if(!group.blocks.length)throw Error('Empty bill text container');
    const version=header(group.blocks[0].text,identity);
    if(!version||baseBill(version)!==identity.bill||versions.some(v=>v.version===version))throw Error('Wrong or duplicate bill text identity');
    for(const block of group.blocks.slice(1)){
      if(header(block.text,identity))throw Error('New header inside bill continuation');
      if(!group.legacy&&(!block.expand||block.expand!==`expand-${identity.year}-${version}`))throw Error('Unbound bill continuation');
    }
    for(const block of group.blocks)checkPrintedPageIdentities(block.text,version);
    versions.push({version,...joinLegislative(group.blocks.map(b=>b.semantic))});
  }
  if(!versions.length||((identity.amendment||/\/amendment\/original\/?$/i.test(sourceUrl))&&!versions.some(v=>v.version===identity.bill+identity.amendment)))throw Error('Missing requested bill text');
  const signingRows=[...html.matchAll(/<tr\b[^>]*>[^]*?<\/tr\s*>/gi)].filter(m=>/c-bill--actions-table--row/.test(m[0])).map(m=>normalizeBillText(billHtmlText(m[0]))).filter(t=>/\bsigned\s+chap\.\s*\d+/i.test(t));
  return {identity,versions:versions.sort((a,b)=>a.version.localeCompare(b.version)),signingRows:[...new Set(signingRows)].sort()};
}
function assemblyPage(html,sourceUrl){
  const identity=assemblyBillIdentity(sourceUrl);if(!identity)throw Error('Unsupported Assembly bill URL');
  const inputs=[...html.matchAll(/<input\b[^>]*>/gi)].map(m=>m[0]);
  const values=name=>inputs.filter(t=>attribute(t,'name')===name).map(t=>attribute(t,'value'));
  if(values('term').length!==1||values('term')[0]!==identity.year||values('bn').length!==1)throw Error('Wrong Assembly session identity');
  const bn=/^([AS])0*(\d+)([A-Z]?)$/.exec(values('bn')[0]??'');
  if(!bn||bn[1]+Number(bn[2])!==identity.bill||(bn[3]&&identity.amendment&&bn[3]!==identity.amendment))throw Error('Wrong Assembly bill identity');
  const headings=[...html.matchAll(/<h3\b[^>]*>([^]*?)<\/h3\s*>/gi)];
  const section=name=>{const found=headings.filter(m=>attribute(m[0].slice(0,m[0].indexOf('>')+1),'id')===`jump_to_${name}`);if(found.length!==1)throw Error('Missing Assembly '+name+' section');const m=found[0];if(!new RegExp('^'+bn[1]+'0*'+Number(bn[2])+bn[3]+' '+name+':$').test(billHtmlText(m[1])))throw Error('Wrong Assembly section identity');const end=headings.find(h=>h.index>m.index)?.index??html.length;return html.slice(m.index+m[0].length,end);};
  const body=section('Text'),stack=[],leaves=[];
  // Assembly wraps the page-sized PRE elements in one outer PRE. Retain leaf blocks
  // and reject unmatched tags rather than parsing the CSS or navigation as legislation.
  for(const m of body.matchAll(/<\/?pre\b[^>]*>/gi)){
    if(/^<\//.test(m[0])){const prior=stack.pop();if(!prior)throw Error('Unbalanced Assembly PRE');if(!prior.hasChild)leaves.push(body.slice(prior.start,m.index));else{const outside=prior.direct+body.slice(prior.cursor,m.index);if(billHtmlText(outside.replace(/<style\b[^>]*>[^]*?<\/style\s*>/gi,'')))throw Error('Unbound Assembly text between pages');}if(stack.length)stack.at(-1).cursor=m.index+m[0].length;}
    else{if(stack.length){const parent=stack.at(-1);parent.direct+=body.slice(parent.cursor,m.index);parent.hasChild=true;}stack.push({start:m.index+m[0].length,cursor:m.index+m[0].length,direct:'',hasChild:false});}
  }
  if(stack.length||!leaves.length)throw Error('Incomplete Assembly bill text');
  const text=leaves.map(b=>billHtmlText(b)).join('\n\n'),version=header(text,identity);
  if(!version||baseBill(version)!==identity.bill||(identity.amendment&&version!==identity.bill+identity.amendment))throw Error('Wrong Assembly legislative text');
  for(const leaf of leaves.slice(1)){const t=billHtmlText(leaf),m=/^([SA])\.\s*(\d+)(?:--([A-Z]))?\s+\d+\b/.exec(t);if(!m||![...t.split('\n')[0].matchAll(/([SA])\.\s*(\d+)(?:--([A-Z]))?/g)].some(x=>x[1]+Number(x[2])+(x[3]??'')===version))throw Error('Wrong Assembly continuation');}
  const signingRows=[...section('Actions').matchAll(/<tr\b[^>]*>[^]*?<\/tr\s*>/gi)].map(m=>normalizeBillText(billHtmlText(m[0]))).filter(t=>/\bsigned\s+chap\.\s*\d+/i.test(t));
  return {identity,versions:[{version,...joinLegislative(leaves.map(legislativeHtml))}],signingRows:[...new Set(signingRows)].sort()};
}
export function extractBillPage(html,sourceUrl){return isAssemblyBillPage(sourceUrl)?assemblyPage(html,sourceUrl):senatePage(html,sourceUrl);}
export function compareBillPage(source, html) {
  const extracted=extractBillPage(html,source.url),baselines=source.billBaselines??[];
  const texts=baselines.filter(b=>b.textComplete),signed=baselines.filter(b=>b.signingComplete),signatures=[...new Set(signed.map(b=>b.signature))];
  const conflicts=texts.some(a=>texts.some(b=>a.version===b.version&&(normalizeBillText(a.text)!==normalizeBillText(b.text)||(a.markupComplete&&b.markupComplete&&JSON.stringify(a.markup)!==JSON.stringify(b.markup)))))||signatures.length>1;
  const comparisons=texts.map(b=>{const current=extracted.versions.find(v=>v.version===b.version);return {
    version:b.version,requestedVersion:b.requestedVersion,versionRelation:b.versionRelation,before:b.text,after:current?.text??null,matches:normalizeBillText(b.text)===current?.text,
    markupStatus:!b.markupComplete?'not_retained':JSON.stringify(b.markup)===JSON.stringify(current?.markup)?'same':'changed',
    beforeMarkup:b.markup,afterMarkup:current?.markup??null};});
  const textChanged=comparisons.some(c=>!c.matches),markupChanged=comparisons.some(c=>c.markupStatus==='changed');
  const signingChanged=!!signatures.length&&JSON.stringify(signatures.sort())!==JSON.stringify(extracted.signingRows);
  const changedComponents=[...(textChanged?['text']:[]),...(markupChanged?['markup']:[]),...(signingChanged?['signing']:[])];
  const status=conflicts?'retained_conflict':textChanged&&signingChanged?'bill_text_and_signing_changed':textChanged?'bill_text_changed':markupChanged?'bill_markup_changed':signingChanged?'bill_signing_changed':
    !baselines.length||baselines.some(b=>!b.complete)?'bill_baseline_incomplete':'bill_evidence_unchanged';
  return {status,current:{...extracted,sha256:hash(JSON.stringify(extracted))},comparisons,changedComponents,
    signingComparison:{before:signatures,after:extracted.signingRows},comparisonBasis:'bill_text_legislative_markup_and_signing_rows_not_raw_page_bytes',
    incompleteBaselines:baselines.filter(b=>!b.complete),reviewRequired:status!=='bill_evidence_unchanged'};
}
