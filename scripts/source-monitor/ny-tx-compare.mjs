/** Conservative source comparison. None of these outcomes grants freshness or eligibility. */
import {billHtmlText,compareBillPage} from './ny-bill-compare.mjs';
import {hash} from './ny-tx-inventory.mjs';
import {fetchDocument} from '../data-review/new-york-readiness/review.mjs';
import {parseAnchor} from '../data-review/new-york-scope-inventory/review.mjs';
import {extractDocument} from '../data-review/lib/texas-document-parser.ts';
class CollectionError extends Error { constructor(code) { super(code); this.code=code; } }
import {extractOlrcReleaseEvidence,texasIncorporatedFetchUrl,extractTexasIncorporatedDocument,OLRC_CURRENT_RELEASE_URL} from '../../server/data/texas-incorporated-document.ts';
const normalize = text => text.replace(/\s+/gu,' ').trim();
const safeHosts = new Set(['www.nysenate.gov','legislation.nysenate.gov','www.nycourts.gov','nycourts.gov','www.courts.state.ny.us',
  'tcss.legis.texas.gov','statutes.capitol.texas.gov','capitol.texas.gov','uscode.house.gov','www.nysenate.gov','www.nyassembly.gov',
  'nyassembly.gov','legistar.council.nyc.gov','www.nyc.gov','regs.health.ny.gov','www.tompkinscountyny.gov','healthweb-back.health.ny.gov','www.op.nysed.gov','www.nysed.gov','dos.ny.gov']);
const restrictedHosts = new Map([
  ['www.txcourts.gov',new Set(['/All_Archived_Documents/ccaInformation/opinions/031499a.htm'])],
]);
export function allowedUrl(value) {
  const url = new URL(value);
  const paths=restrictedHosts.get(url.hostname);
  const approved=paths?paths.has(url.pathname) && url.href===url.origin+url.pathname:safeHosts.has(url.hostname);
  if (url.protocol !== 'https:' || !approved || url.username || url.password || url.port) throw new CollectionError('unapproved_source_host');
  url.hash='';return url.href;
}
// These phrases can occur inside statutes and bills. Treat them as access failures
// only in a page-level denial/challenge surface, never by scanning legislative bodies.
export function accessBlockedPage(text,contentType=''){
  if(text.startsWith('%PDF-'))return false;
  const denial=/^(?:access denied|403 forbidden|forbidden|verify you are human|just a moment(?:\.\.\.)?|attention required!?|captcha|sorry, you have been blocked)[.!:]?$/i;
  if(!/<[a-z][^>]*>/i.test(text)){
    const parts=text.trim().split(/\r?\n|:\s*/,2);
    return text.length<1000&&denial.test(parts[0].trim())&&/\b(?:request blocked|reference\s*(?:#|id)|ref\s*#|ray id|captcha|challenge)\b/i.test(text.slice(parts[0].length));
  }
  // Match a gateway heading together with independent provider evidence.
  // A discussion of access restrictions in ordinary legal text is insufficient.
  const visible=value=>normalize(billHtmlText(value.replace(/<[^>]+>/g,' ')));
  const headings=[...text.matchAll(/<(title|h1|h2)\b[^>]*>([^]*?)<\/\1\s*>/gi)].map(m=>visible(m[2]));
  const denied=headings.some(h=>denial.test(h.split(/\s+(?:\||-)\s+/,1)[0]));
  const error1020=/^error(?:\s+code)?\s*:?\s*1020\b/i;
  const code=headings.some(h=>h.split(/\s+(?:\||-)\s+/).some(part=>error1020.test(part)));
  if(!denied&&!code)return false;
  const body=visible(text.replace(/<!--[^]*?-->|<(script|style)\b[^>]*>[^]*?<\/\1\s*>/gi,''));
  const cloudflare=/\bcloudflare\b|\bray id\s*:/i.test(body);
  const challenge=/<(?:form|div)\b[^>]*(?:id|class)=["'][^"']*(?:challenge-form|cf-challenge|cf-error-details|g-recaptcha|h-captcha)[^"']*["']|\/cdn-cgi\/challenge-platform\//i.test(text);
  const gateway=/\breference\s*#\s*[a-z\d][a-z\d.-]*|\byou (?:do not|don['’]t) have permission to access\b|\brequest (?:was )?blocked\b|\berrors\.edgesuite\.net\b/i.test(body);
  const access1020=/\berror(?:\s+code)?\s*:?\s*1020\b/i.test(body)&&/\baccess denied\b/i.test(body);
  return (denied&&(challenge||gateway||cloudflare||access1020))||(code&&(cloudflare||access1020));
}

export function createTransport({fetcher=fetch, apiKey, wait=ms=>new Promise(r=>setTimeout(r,ms)), onResponse=()=>{}, maxBytes=12_000_000, timeoutMs=20_000}={}) {
  const cache = new Map();let requests=0;
  async function get(value,{refresh=false}={}) {
    const url=allowedUrl(value);
    if(refresh)cache.delete(url);
    if (!cache.has(url)) cache.set(url,(async()=>{
      if (requests++) await wait(550);
      const response=await fetcher(url,{redirect:'manual',signal:AbortSignal.timeout(timeoutMs),headers:{'User-Agent':'OpenDefender-SourceComparison/1.0',Accept:'text/html,application/json,application/pdf,text/plain;q=0.9'}});
      if(response.status!==200 || response.redirected) {await response.body?.cancel();throw new CollectionError(response.redirected?'unexpected_redirect':`http_${response.status}`);}
      if (!response.body) throw new CollectionError('empty_response');
      const reader=response.body.getReader(), chunks=[];let bytes=0;
      try {while(true){const {done,value}=await reader.read();if(done)break;bytes+=value.byteLength;if(bytes>maxBytes)throw new CollectionError('response_too_large');chunks.push(value);}}
      finally {await reader.cancel().catch(()=>{});reader.releaseLock();}
      const body=Buffer.concat(chunks), text=body.toString('utf8'),contentType=response.headers.get('content-type')??'';
      if (!bytes) throw new CollectionError('empty_or_access_blocked');
      if (apiKey && [apiKey,encodeURIComponent(apiKey)].some(key=>text.includes(key))) throw new CollectionError('credential_echo');
      if (/html/i.test(contentType) && !/<\/html\s*>/i.test(text)) throw new CollectionError('incomplete_html');
      const rawSha256=hash(body),result={body,text,rawSha256,contentType,retrievedAt:new Date().toISOString()};
      // Never persist request URLs: the NY API URL contains its authentication key.
      onResponse(result);return result;
    })());
    return cache.get(url);
  }
  return {get,requests:()=>requests};
}
export function compareText(source, current) {
  if (!source.versions.length) throw Error('Missing retained text baseline');
  const comparisons=source.versions.map(v=>({retainedSha256:v.sha256,retainedTitle:v.title,
    textStatus:v.text===current.text?'exact':normalize(v.text)===normalize(current.text)?'whitespace_only':'changed',
    titleStatus:!v.title?'not_independently_compared':normalize(v.title)===normalize(current.title)?'same':'changed'}));
  const distinct = new Set(source.versions.map(v=>JSON.stringify([v.sha256,v.title])));
  const status=distinct.size>1?'retained_conflict':comparisons.some(c=>c.textStatus==='changed'||c.titleStatus==='changed')?'text_changed':
    comparisons.some(c=>c.textStatus==='whitespace_only')?'whitespace_only':'text_unchanged';
  return {status,comparisons,current:{...current,sha256:hash(current.text)},
    // Full old/new texts are retained for exact examination; no AI interpretation is applied.
    differences:status==='text_changed'||status==='retained_conflict'?source.versions.map(v=>({beforeSha256:v.sha256,before:v.text,after:current.text})):[]};
}
export function compareEntries(source, entries, printedOccurrences) {
  if (!entries.length || new Set(entries.map(x=>x.id)).size!==entries.length) throw Error('Empty or duplicate inventory');
  const before=new Map(source.entries.map(x=>[x.id,x])),after=new Map(entries.map(x=>[x.id,x]));
  const added=entries.filter(x=>!before.has(x.id)),removed=source.entries.filter(x=>!after.has(x.id));
  const changed=entries.filter(x=>before.has(x.id)&&before.get(x.id).title!==undefined&&x.title!==before.get(x.id).title);
  const multiplicityChanged=source.printedOccurrences!==undefined&&source.printedOccurrences!==printedOccurrences;
  return {status:added.length||removed.length||changed.length||multiplicityChanged?'inventory_changed':'inventory_unchanged',added,removed,changed,multiplicityChanged,entries,printedOccurrences};
}
export function navigationEntries(source, html) {
  if(source.kind==='tx-navigation') {
    const occurrences=[...html.matchAll(/<p class="left"><a name="([0-9A-Z]+\.[0-9A-Z]+)"/g)].map(m=>m[1]);
    if (occurrences.some(id=>id.split('.')[0]!==source.chapter)) throw Error('Wrong Texas chapter identity');
    return {entries:[...new Set(occurrences)].sort().map(id=>({id})),printedOccurrences:occurrences.length};
  }
  if(source.kind==='ny-articles') {
    const ids=[...html.matchAll(/href="(?:https:\/\/www\.nysenate\.gov)?\/legislation\/laws\/PEN\/(P[0-9A-Z]*A[0-9]+)"/g)].map(m=>m[1]);
    return {entries:[...new Set(ids)].sort().map(id=>({id}))};
  }
  const anchors=[...html.matchAll(/<a\b[^>]*class="nys-openleg-result-item-link"[^>]*>[\s\S]*?<\/a>/g)].map(m=>m[0]);
  const entries=anchors.map(a=>parseAnchor(a,source.navigationKind)).map(({id,title,url})=>({id,title,url}));
  if(source.navigationKind==='penal_article') {
    const article=source.url.match(/A([0-9]+)$/)?.[1];
    if(entries.some(e=>e.id.split('.')[0]!==article)) throw Error('Wrong NY article identity');
  }
  return {entries};
}
export async function observe(source, transport, {apiKey, previous, readLegacyBill}={}) {
  try {
    if(source.retainedErrors?.length)return {status:'unavailable',failure:'retained_auxiliary_evidence_invalid',retainedErrors:source.retainedErrors,reviewRequired:true};
    if(source.kind==='tx-stale-dependency') {
      return {status:'unavailable',failure:source.failure,reviewRequired:true};
    }
    let result, raw;
    if(source.kind==='ny-statute') {
      if(!apiKey) return {status:'unavailable',failure:'NY_SENATE_API_KEY_missing',reviewRequired:true};
      const current=await fetchDocument({sourceKey:source.id},apiKey,async url=>{
        raw=await transport.get(url);return new Response(raw.body,{status:200,headers:{'content-type':raw.contentType}});
      });
      result=compareText(source,{text:current.text,title:current.title,publisherActiveDate:current.publisherActiveDate,publisherPublishedDates:current.publisherPublishedDates});
      const metadata={activeDate:current.publisherActiveDate,publishedDates:current.publisherPublishedDates};
      result.publisherMetadata=metadata;
      result.metadataStatus=previous?.lastSuccess?.publisherMetadata===undefined?'no_previous_metadata':
        JSON.stringify(metadata)===JSON.stringify(previous.lastSuccess.publisherMetadata)?'same':'changed';
      if(result.metadataStatus==='changed'&&['text_unchanged','whitespace_only'].includes(result.status)) result.status='publisher_metadata_changed';
    } else if(source.kind==='tx-federal') {
      const index=await transport.get(OLRC_CURRENT_RELEASE_URL);
      const release=extractOlrcReleaseEvidence(index.text,new Date(index.retrievedAt));
      const ref={code:source.code,section:source.section};
      const observedUrl=texasIncorporatedFetchUrl(ref,release,new Date(index.retrievedAt));
      raw=await transport.get(observedUrl);
      // The authority validator requires an index observation at or after document
      // acquisition. Keep real timestamps and fetch a new index, rather than
      // relabelling the earlier observation or weakening that requirement.
      const after=await transport.get(OLRC_CURRENT_RELEASE_URL,{refresh:true});
      const confirmed=extractOlrcReleaseEvidence(after.text,new Date(after.retrievedAt));
      if(confirmed.textSha256!==release.textSha256)throw new CollectionError('federal_release_changed_during_acquisition');
      const current=extractTexasIncorporatedDocument(raw.text,ref,new Date(raw.retrievedAt),confirmed);
      result=compareText(source,{text:current.text,title:current.title,publisherCurrentThrough:current.incorporatedEvidence.currentThrough});
      result.observedUrl=observedUrl;
      result.releaseFingerprint=release.textSha256;
      result.publisherMetadata={currentThrough:current.incorporatedEvidence.currentThrough};
      result.metadataStatus=source.publisherCurrentThrough===current.incorporatedEvidence.currentThrough?'same':'changed';
      if(result.metadataStatus==='changed'&&['text_unchanged','whitespace_only'].includes(result.status))result.status='publisher_metadata_changed';
    } else {
      raw=await transport.get(source.url);
      if(source.kind==='ny-bill') {
        result=compareBillPage(source,raw.text);
        result.billContentSha256=result.current.sha256;
        result.retainedComparisonStatus=result.status;
        const last=previous?.lastSuccess;
        let prior=last?.billContentSha256;
        if(last?.rawSha256&&!prior){
          // The old monitor stored raw document hashes. Only compare equivalent
          // projections. Keep incomplete evidence reviewable even at migration.
          const old=readLegacyBill?.(last.rawSha256);
          if(old!==undefined){
            if(hash(old)!==last.rawSha256)throw new CollectionError('legacy_bill_hash_mismatch');
            try {
              prior=compareBillPage(source,old.toString('utf8')).current.sha256;
              result.billMigration='prior_page_replayed';
            } catch {
              result.billMigration='prior_page_unparseable';
            }
          } else result.billMigration='prior_page_missing';
        }
        result.observationStatus=!prior?'no_prior_semantic_observation':prior===result.billContentSha256?'same':'changed';
        if(['bill_evidence_unchanged','bill_baseline_incomplete'].includes(result.status)&&result.observationStatus==='changed')result.status='bill_observed_content_changed';
      } else if(source.kind==='tx-statute') {
        const url=new URL(source.url);
        if(url.hash!==`#${source.section}`||!url.pathname.startsWith(`/resources/${source.code}/`)) throw Error('Texas source identity mismatch');
        // Reject non-adjacent repeated anchors rather than accepting extractDocument's first group.
        const sectionAnchors=[...raw.text.matchAll(/<p class="left"><a name="([^"]+)"><\/a>/g)].map(m=>m[1]);
        const positions=sectionAnchors.flatMap((id,index)=>id===source.section?[index]:[]);
        if(!positions.length||positions.at(-1)-positions[0]+1!==positions.length) throw Error('Missing or ambiguous section');
        const extracted=extractDocument(raw.text,source.code,source.section,source.url,new Date(raw.retrievedAt));
        if(!extracted?.text) throw Error('Missing or ambiguous section');
        result=compareText(source,{text:extracted.text,title:extracted.title,publisherLatestEffectiveDate:extracted.effectiveDateStart});
      } else if(source.entries) {
        const current=navigationEntries(source,raw.text);result=compareEntries(source,current.entries,current.printedOccurrences);
      } else {
        // Structured sources above validate their own expected identity/container.
        // Phrase heuristics apply only to unstructured document observations.
        if(accessBlockedPage(raw.text,raw.contentType))throw new CollectionError('empty_or_access_blocked');
        const pdf=raw.body.subarray(0,5).toString()==='%PDF-';
        if(/\.pdf(?:$|[?#])/i.test(source.url)&&!pdf) throw Error('Expected PDF content');
        if(!pdf&&!/text\/|json|xml/i.test(raw.contentType)) throw Error('Unexpected document type');
        const prior=previous?.lastSuccess?.rawSha256;
        result={status:source.rawHashes?.length>1?'retained_conflict':source.rawHashes?.length?
          (source.rawHashes[0]===raw.rawSha256?'document_bytes_unchanged':'document_bytes_changed'):
          !prior?'document_baseline_missing':prior===raw.rawSha256?'document_observation_unchanged':'document_observation_changed',
          comparisonBasis:source.rawHashes?.length?'retained_document_bytes':'previous_observation_only_not_reviewed_evidence',
          limitation:source.limitation??'Raw bytes only: extracted excerpts, legal interpretation and effective dates are not verified'};
      }
    }
    return {...result,rawSha256:raw.rawSha256,retrievedAt:raw.retrievedAt,reviewRequired:!['text_unchanged','whitespace_only','inventory_unchanged','document_bytes_unchanged','bill_evidence_unchanged'].includes(result.status)};
  } catch (error) {
    // Do not propagate network/JSON errors that may contain an API key or source content.
    return {status:'unavailable',failure:error instanceof CollectionError?error.code:error?.name==='TimeoutError'?'transport_timeout':'acquisition_or_identity_validation_failed',reviewRequired:true};
  }
}
export function nextState(result, previous) {
  const fields=[result.retainedComparisonStatus??result.status,result.current?.sha256,result.current?.title,result.publisherMetadata,result.entries,
    result.status.startsWith('document')?result.rawSha256:null,result.failure];
  // Preserve pre-existing fingerprints unless quarantined evidence actually exists.
  if(result.retainedErrors?.length)fields.push(result.retainedErrors);
  const fingerprint=hash(JSON.stringify(fields));
  const failures=result.status==='unavailable'?(previous?.failures??0)+1:0;
  // Keep the last good comparison separate from consecutive outage alerts.
  // Backfill only comparable semantic bill observations. Legacy raw pages still need migration.
  const last=previous?.lastSuccess;
  const baseline=last?.fingerprint??previous?.fingerprint;
  const lastSuccess=last?.billContentSha256 && last.fingerprint===undefined && previous.status!=='unavailable'
    ? {...last,fingerprint:previous.fingerprint} : last;
  // The raw-to-semantic transition alone is not a change notification.
  // Always notify on an actual delta, retained conflict or first-ever observation.
  const initializingBill=!!previous?.lastSuccess?.rawSha256&&!previous.lastSuccess.billContentSha256&&
    !!result.billContentSha256&&result.status==='bill_baseline_incomplete'&&result.observationStatus!=='changed';
  return {status:result.status,fingerprint,failures,
    notify:result.status==='unavailable' ? failures===2 || (previous?.fingerprint!==fingerprint&&failures>2) : !initializingBill&&result.reviewRequired&&baseline!==fingerprint,
    lastSuccess:result.status!=='unavailable'&&result.rawSha256?{fingerprint,rawSha256:result.rawSha256,...(result.billContentSha256?{billContentSha256:result.billContentSha256}:{}),...(result.publisherMetadata?{publisherMetadata:result.publisherMetadata}:{}),retrievedAt:result.retrievedAt}:lastSuccess??null};
}

/** A release rollover or failed second index check invalidates all affected federal observations. */
export async function recheckFederalRelease(results,transport) {
  const federal=results.filter(r=>r.kind==='tx-federal'&&r.releaseFingerprint);
  if(!federal.length)return;
  let fingerprint;
  try {const raw=await transport.get(OLRC_CURRENT_RELEASE_URL,{refresh:true});fingerprint=extractOlrcReleaseEvidence(raw.text,new Date(raw.retrievedAt)).textSha256;}catch{}
  for(const r of federal)if(r.releaseFingerprint!==fingerprint){r.status='unavailable';r.failure='federal_release_changed_or_recheck_failed';r.reviewRequired=true;}
}
