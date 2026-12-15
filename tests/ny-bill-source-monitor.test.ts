import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {collect,readPrevious,exitCode} from '../scripts/source-monitor/ny-tx-monitor.mjs';
import {describe,it,expect} from 'vitest';
import {senateBillIdentity,isSenateBillPage,billHtmlText,retainedBillBaseline,extractBillPage,compareBillPage} from '../scripts/source-monitor/ny-bill-compare.mjs';
import {buildInventory,hash,mergeSources} from '../scripts/source-monitor/ny-tx-inventory.mjs';
import {createTransport,observe,nextState} from '../scripts/source-monitor/ny-tx-compare.mjs';
const url='https://www.nysenate.gov/legislation/bills/2013/2013-s4160a';
const bill='S T A T E   O F   N E W   Y O R K\n_______\n4160--A\n2013-2014 Regular Sessions\nI N S E N A T E\nAn act: a person is not guilty under § 1.';
const signing='<tr class="c-bill--actions-table--row"><td>Jul 31, 2013</td><td>signed chap.259</td></tr>';
const record={sourceUrl:url,text:bill,contentSha256:hash(bill),signatureRowHtml:signing,signatureRowSha256:hash(signing),selectedBlockHtml:bill,selectedBlockSha256:hash(bill)};
const source=(overrides:any={})=>({id:`NY:document:${url}`,state:'NY',kind:'ny-bill',url,billBaselines:[retainedBillBaseline(record)],...overrides});
const escape=(s:string)=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const page=(text=bill,row=signing,token='one')=>`<html><head><link rel="canonical" href="${url}"></head><body><script>window._cf_chl_opt={token:'${token}'}</script><div>Navigation ${token}</div><pre>BILL NUMBER:S4160A\nMemorandum.</pre><pre>${escape(text)}</pre><table>${row}</table></body></html>`;
const transport=(body:string)=>createTransport({fetcher:async()=>new Response(body,{headers:{'content-type':'text/html'}}),wait:async()=>{}});

describe('NY Senate stable bill comparison',()=>{
 it('accepts official URL forms and rejects different sessions/hosts',()=>{
  expect(senateBillIdentity(url)).toEqual({year:'2013',bill:'S4160',amendment:'A'});
  expect(senateBillIdentity('https://www.nysenate.gov/legislation/bills/2009/A06772/amendment/A')).toEqual({year:'2009',bill:'A6772',amendment:'A'});
  expect(senateBillIdentity('https://www.nysenate.gov/legislation/bills/2013/2011-s4160a')).toBeNull();
  expect(senateBillIdentity(url.replace('www.nysenate.gov','example.com'))).toBeNull();
  expect(isSenateBillPage(url+'?unexpected=1')).toBe(true);
  expect(()=>extractBillPage(page(),url+'?unexpected=1')).toThrow();
 });
 it('ignores token and navigation bytes while retaining exact legal text and signing evidence',async()=>{
  const a=await observe(source(),transport(page()));const b=await observe(source(),transport(page(bill,signing,'two')),{previous:nextState(a)});
  expect(a.status).toBe('bill_evidence_unchanged');expect(b.status).toBe('bill_evidence_unchanged');
  expect(a.rawSha256).not.toBe(b.rawSha256);expect(a.current.sha256).toBe(b.current.sha256);expect(nextState(b,nextState(a)).notify).toBe(false);
 });
 it.each([['negation',bill.replace('not guilty','guilty')],['number',bill.replace('§ 1','§ 2')],['punctuation',bill.replace('act:','act;')],['case',bill.replace('person','PERSON')]])('reports a %s text change',(_kind,text)=>{
  const r=compareBillPage(source(),page(text));expect(r.status).toBe('bill_text_changed');expect(r.comparisons[0].before).toBe(bill);expect(r.comparisons[0].after).toContain(text.slice(-20));
 });
 it.each([['date',signing.replace('Jul 31','Jul 30')],['chapter',signing.replace('259','260')],['removed','']])('reports %s signing evidence',(_kind,row)=>{
  expect(compareBillPage(source(),page(bill,row)).status).toBe('bill_signing_changed');
 });
 it('reports both text and signing changes',()=>{
  expect(compareBillPage(source(),page(bill.replace('not guilty','guilty'),signing.replace('259','260'))).status).toBe('bill_text_and_signing_changed');
 });
 it('binds an amended version by identity rather than page position',()=>{
  const earlier=bill.replaceAll('4160--A','4160').replace('not guilty','guilty');
  const text=page().replace('<pre>BILL NUMBER',`<pre>${escape(earlier)}</pre><pre>BILL NUMBER`);
  expect(compareBillPage(source(),text).status).toBe('bill_evidence_unchanged');
  expect(()=>compareBillPage(source(),page(earlier))).toThrow('Missing requested bill text');
 });
 it('preserves multi-page text and rejects wrong or duplicate version continuations',()=>{
  const extra='S. 4160--A 2\nSection 2. This act shall take effect immediately.';
  const s=source({billBaselines:[retainedBillBaseline({...record,text:bill+'\n\n'+extra,contentSha256:hash(bill+'\n\n'+extra),selectedBlockHtml:bill+'\n\n'+extra,selectedBlockSha256:hash(bill+'\n\n'+extra)})]});
  expect(compareBillPage(s,page().replace('</pre><table>',`</pre><pre>${escape(extra)}</pre><table>`)).status).toBe('bill_evidence_unchanged');
  expect(()=>extractBillPage(page().replace('</pre><table>',`</pre><pre>${extra.replace('4160','9999')}</pre><table>`),url)).toThrow();
  expect(()=>extractBillPage(page().replace('</pre><table>',`</pre><pre>${escape(bill)}</pre><table>`),url)).toThrow();
 });
 it.each(['wrong-session','wrong-number','missing-canonical','unclosed-pre','unrecognized-pre'])('rejects %s structure',kind=>{
  let html=page();
  if(kind==='wrong-session')html=html.replaceAll('/2013/','/2015/');
  if(kind==='wrong-number')html=html.replace('4160a','9999a');
  if(kind==='missing-canonical')html=html.replace('rel="canonical"','rel="other"');
  if(kind==='unclosed-pre')html=html.replace('</pre><table>','<table>');
  if(kind==='unrecognized-pre')html=html.replace('<table>','<pre>Unknown content</pre><table>');
  expect(()=>extractBillPage(html,url)).toThrow();
 });
 it('never uses a raw hash or partial excerpt as a complete bill baseline',async()=>{
  const partial=retainedBillBaseline({...record,text:'PART OO\nAn excerpt.',contentSha256:hash('PART OO\nAn excerpt.'),part:'OO',selectedBlockHtml:undefined,selectedBlockSha256:undefined});
  const s=source({billBaselines:[partial],rawHashes:[hash(page())]});
  const a=await observe(s,transport(page()));const b=await observe(s,transport(page(bill,signing,'two')),{previous:nextState(a)});
  expect(a.status).toBe('bill_baseline_incomplete');expect(b.reviewRequired).toBe(true);expect(nextState(b,nextState(a)).notify).toBe(false);
  expect(compareBillPage(source({billBaselines:[]}),page()).status).toBe('bill_baseline_incomplete');
 });
 it('rejects tampered retained evidence and preserves baseline conflicts',()=>{
  expect(()=>retainedBillBaseline({...record,text:bill+'x'})).toThrow();
  expect(()=>retainedBillBaseline({...record,sourceUrl:url.replace('s4160','a4160')})).toThrow();
  expect(()=>retainedBillBaseline({...record,signatureRowHtml:signing+'x'})).toThrow();
  const changed=bill.replace('not guilty','guilty');
  expect(compareBillPage(source({billBaselines:[retainedBillBaseline(record),retainedBillBaseline({...record,text:changed,contentSha256:hash(changed),selectedBlockHtml:changed,selectedBlockSha256:hash(changed)})]}),page()).status).toBe('retained_conflict');
 });
 it('alerts on a real change in other observed bill text, without promoting it to reviewed evidence',async()=>{
  const earlier=bill.replaceAll('4160--A','4160');
  const one=page().replace('<pre>BILL NUMBER',`<pre>${escape(earlier)}</pre><pre>BILL NUMBER`);
  const two=one.replace('An act: a person is not guilty','An act: a person is guilty');
  const first=await observe(source(),transport(one));const later=await observe(source(),transport(two),{previous:nextState(first)});
  expect(later.status).toBe('bill_observed_content_changed');expect(nextState(later,nextState(first)).notify).toBe(true);
 });
 it('keeps blocked responses unavailable, not changed or unchanged',async()=>{
  const t=createTransport({fetcher:async()=>new Response('Forbidden',{status:403}),wait:async()=>{}});
  const r=await observe(source(),t);expect(r.status).toBe('unavailable');expect(r.failure).toBe('http_403');
 });
 it('decodes legal entities without erasing punctuation or unknown literal references',()=>{
  expect(billHtmlText('§ 1 &amp; 2 &sect; &#167; &#xA7; &quot;not&quot;')).toBe('§ 1 & 2 § § § "not"');
  expect(billHtmlText('&copy; &frac12; &NotEqualTilde; &unknown;')).toBe('© ½ ≂̸ &unknown;');
 });
 it('persists semantic observation state across collector runs and retains both raw pages',async()=>{
  const dir=fs.mkdtempSync(path.join(os.tmpdir(),'od-bill-monitor-'));
  const s=source();const prepared={scope:'NY',sources:[s],inventorySha256:hash(JSON.stringify([s])),limitations:[]};
  try {
    const first=await collect({directory:path.join(dir,'first'),state:'NY',prepared,wait:async()=>{},fetcher:async()=>new Response(page(),{headers:{'content-type':'text/html'}})});
    const prior=readPrevious(path.join(dir,'first/state.json'),'NY');
    expect(prior.observations[s.id].lastSuccess.billContentSha256).toBe(first.results[0].current.sha256);
    const later=await collect({directory:path.join(dir,'later'),state:'NY',prepared,previousFile:path.join(dir,'first/state.json'),wait:async()=>{},fetcher:async()=>new Response(page(bill,signing,'two'),{headers:{'content-type':'text/html'}})});
    expect(exitCode(later)).toBe(0);expect(later.counts.notifications).toBe(0);expect(later.results[0].rawSha256).not.toBe(first.results[0].rawSha256);
    expect(fs.existsSync(path.join(dir,'first/raw',first.results[0].rawSha256))).toBe(true);
    expect(fs.existsSync(path.join(dir,'later/raw',later.results[0].rawSha256))).toBe(true);
  }finally{fs.rmSync(dir,{recursive:true,force:true});}
 });
 it('routes every retained Senate bill page through semantic comparison and preserves dependents',async()=>{
  const i=await buildInventory('NY');const bills=i.sources.filter(s=>s.url.includes('www.nysenate.gov/legislation/bills/'));
  expect(bills.length).toBeGreaterThanOrEqual(22);
  for(const s of bills){expect(s.kind).toBe('ny-bill');expect(s.dependents.length).toBeGreaterThan(0);}
  const complete=bills.filter(s=>s.billBaselines.some(b=>b.textComplete));expect(complete.length).toBeGreaterThanOrEqual(15);
  expect(complete.find(s=>s.url.endsWith('/2011/S3451'))?.billBaselines).toContainEqual(
    expect.objectContaining({version:'S3451B',textComplete:true,signingComplete:true,markupComplete:true,complete:true,markup:[]})
  );
  for(const s of complete)for(const b of s.billBaselines.filter(b=>b.textComplete)){
    const url=s.url.replace(/\/amendment\/(?:original|[a-z])$/i,'');
    const sample=`<html><link rel="canonical" href="${url}"><pre>${escape(b.text)}</pre><tr class="c-bill--actions-table--row"><td>${escape(b.signature??'')}</td></tr></html>`;
    const compared=compareBillPage({...s,url,billBaselines:[b]},sample);
    expect(compared.comparisons).toHaveLength(1);
    expect(compared.comparisons[0].matches).toBe(true);
    // This reconstruction keeps the text and signing row but omits any legislative markup.
    const expected=b.markup?.length?'bill_markup_changed':b.signature&&b.markup!==null?'bill_evidence_unchanged':'bill_baseline_incomplete';
    expect(compared.status,s.url).toBe(expected);
    expect(compared.reviewRequired).toBe(expected!=='bill_evidence_unchanged');
  }
  expect(mergeSources([source(),source()])[0].billBaselines).toHaveLength(1);
 });
});

it('decodes named bill entities and ignores unrelated link attributes without access alerts',async()=>{
 const text=bill+' Copyright ©; one half ½; not equal ≂̸.';
 const named=page(text).replace('©','&copy;').replace('½','&frac12;').replace('≂̸','&NotEqualTilde;').replace('<head>','<head><link rel="alternate" href="https://example.com/&copy;">');
 const baseline=retainedBillBaseline({...record,text,contentSha256:hash(text),selectedBlockHtml:text,selectedBlockSha256:hash(text)});
 const s=source({billBaselines:[baseline]});const a=await observe(s,transport(named)),b=await observe(s,transport(named),{previous:nextState(a)});
 expect(a.status).toBe('bill_evidence_unchanged');expect(b.status).toBe('bill_evidence_unchanged');expect(nextState(b,nextState(a)).notify).toBe(false);
 expect(compareBillPage(s,named.replace('&frac12;','&frac14;')).status).toBe('bill_text_changed');
});
it('alerts once per semantic change across incomplete-baseline status transitions',async()=>{
 const s=source({billBaselines:[]});let previous:any;const notices:boolean[]=[];
 for(const text of [bill,bill+' New.',bill+' New.',bill+' New.',bill+' Other.',bill+' Other.']){
  const r=await observe(s,transport(page(text)),{previous});previous=nextState(r,previous);notices.push(previous.notify);
  expect(r.reviewRequired).toBe(true);expect(r.incompleteBaselines).toEqual([]);
 }
 expect(notices).toEqual([true,true,false,false,true,false]);expect(s.billBaselines).toEqual([]);
});
it('accepts either chamber order in a joint header and rejects a duplicate chamber',()=>{
 const a=bill.replace('4160--A\n2013-2014 Regular Sessions\nI N S E N A T E','A. 123--B    S. 4160--A\n2013-2014 Regular Sessions');
 const b=a.replace('A. 123--B    S. 4160--A','S. 4160--A    A. 123--B');
 expect(extractBillPage(page(a),url).versions[0].version).toBe('S4160A');
 expect(extractBillPage(page(b),url).versions[0].version).toBe('S4160A');
 expect(()=>extractBillPage(page(a.replace('A. 123--B','S. 123--B')),url)).toThrow('Ambiguous');
 const assemblyUrl='https://www.nyassembly.gov/leg/?bn=A00123B&term=2013&Summary=Y&Actions=Y&Text=Y';
 expect(retainedBillBaseline({url:assemblyUrl,text:a,contentSha256:hash(a)}).version).toBe('A123B');
 const changed=a.replace('A. 123--B','A. 123--C');
 expect(()=>retainedBillBaseline({url:assemblyUrl,text:changed,contentSha256:hash(changed)})).toThrow('amendment');
});
it.each(['Attention Required! | Cloudflare','Access Denied | Publisher','403 Forbidden - Gateway','Just a moment... | Security'])('classifies a branded block title as unavailable: %s',async title=>{
 const r=await observe(source(),transport(`<html><title>${title}</title><body>Request blocked.</body></html>`));
 expect(r.status).toBe('unavailable');expect(r.failure).toBe('acquisition_or_identity_validation_failed');
});
