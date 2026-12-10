import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {gunzipSync} from 'node:zlib';
import {describe,it,expect} from 'vitest';
import manifest from './fixtures/ny-bill-pages/manifest.json';
import denials from './fixtures/source-denials/manifest.json';
import {retainedBillBaseline,compareBillPage,legislativeHtml,billHtmlText} from '../scripts/source-monitor/ny-bill-compare.mjs';
import {buildInventory,hash,newYorkAuxiliaryRecord,mergeSources,walk} from '../scripts/source-monitor/ny-tx-inventory.mjs';
import {observe,nextState,createTransport,accessBlockedPage} from '../scripts/source-monitor/ny-tx-compare.mjs';
import {collect} from '../scripts/source-monitor/ny-tx-monitor.mjs';
const folder=new URL('./fixtures/ny-bill-pages/',import.meta.url);
const html=(n:number)=>gunzipSync(fs.readFileSync(new URL(manifest[n].file,folder))).toString();
const inventory=await buildInventory('NY');
const source=(n:number)=>inventory.sources.find(s=>s.url===manifest[n].url)!;
const transport=(body:string)=>createTransport({fetcher:async()=>new Response(body,{headers:{'content-type':'text/html'}}),wait:async()=>{}});
const swapFirstAdded=(s:string)=>s.replace('<U>','<S>').replace('</U>','</S>');
const record=(n:number)=>{const b=source(n).billBaselines.find(b=>b.textComplete)!;return {url:source(n).url,text:b.text,contentSha256:hash(b.text)};};
const jointText=billHtmlText([...html(31).matchAll(/<pre\b[^>]*>([^]*?)<\/pre\s*>/gi)].find(m=>/S\.\s*1505/.test(m[1]))![1]);
const jointRecord={url:source(31).url,text:jointText,contentSha256:hash(jointText)};

describe('independent bill evidence boundaries',()=>{
 it('checks url-only records, including joint bill headers, and rejects another bill',()=>{
  expect(retainedBillBaseline(record(2)).version).toBe('A6062A');
  expect(retainedBillBaseline(jointRecord).version).toMatch(/^A2005/);
  expect(()=>retainedBillBaseline({...record(2),url:source(1).url})).toThrow('identity');
  expect(()=>retainedBillBaseline({...jointRecord,url:source(1).url})).toThrow();
  expect(()=>retainedBillBaseline({...record(2),sourceUrl:source(1).url})).toThrow('identity');
  expect(()=>retainedBillBaseline({...record(2),url:undefined})).toThrow('identity');
  for(const url of [undefined,'not-a-url']){const malformed=newYorkAuxiliaryRecord({...record(2),url},'test/missing-url.json');expect(mergeSources([malformed])[0].retainedErrors).toHaveLength(1);}
 });
 it('binds retained historical amendments by their own header, never the requested version implicitly',()=>{
  const r=record(19),baseline=retainedBillBaseline(r);
  expect(baseline.requestedVersion).toBe('S6987');expect(baseline.version).toBe('S6987A');
  expect(baseline.versionRelation).toBe('other_exact_retained_version_on_same_bill_page');
  const compared=compareBillPage({...source(19),billBaselines:[baseline]},html(19));
  expect(compared.comparisons[0]).toMatchObject({version:'S6987A',requestedVersion:'S6987',matches:true,versionRelation:'other_exact_retained_version_on_same_bill_page'});
 });
 it.each(['wrong-bill','bad-text-hash','bad-signature-hash','bad-raw-hash'])('isolates a %s baseline without losing healthy observations',async kind=>{
  const good=source(2),r:any=record(1);
  if(kind==='wrong-bill'){r.text=record(2).text;r.contentSha256=hash(r.text);}
  if(kind==='bad-text-hash')r.contentSha256='0'.repeat(64);
  if(kind==='bad-signature-hash'){r.signatureRowHtml='<tr>signed chap.1</tr>';r.signatureRowSha256='0'.repeat(64);}
  if(kind==='bad-raw-hash')r.pageSha256='not a hash';
  const bad=newYorkAuxiliaryRecord(r,'test/retained-record.json');
  expect(bad.retainedErrors).toHaveLength(1);expect(bad.rawHashes).toEqual([]);expect(bad.billBaselines).toEqual([]);
  const merged=mergeSources([source(1),bad]);expect(merged[0].retainedErrors).toHaveLength(1);
  expect(merged[0].billBaselines.length).toBeGreaterThan(0);
  const dir=fs.mkdtempSync(path.join(os.tmpdir(),'od-isolated-bill-'));
  try{
   const text='Section text remains unchanged. This synthetic fixture has enough complete statutory content for acquisition validation.',statute={id:'ny:PEN:1.01',state:'NY',kind:'ny-statute',url:'https://www.nysenate.gov/legislation/laws/PEN/1.01',versions:[{text,sha256:hash(text),title:'TITLE.'}],artifacts:[],dependents:[]};
   const sources=[...merged,good,statute],prepared={scope:'NY',sources,inventorySha256:hash(JSON.stringify(sources)),limitations:[]};
   const report=await collect({state:'NY',prepared,directory:path.join(dir,'run'),apiKey:'synthetic-fixture-key',wait:async()=>{},fetcher:async(url:string)=>url===good.url?new Response(html(2),{headers:{'content-type':'text/html'}}):new Response(JSON.stringify({success:true,result:{lawId:'PEN',docLevelId:'1.01',title:'TITLE.',text,activeDate:'2026-12-01',publishedDates:[]}}),{headers:{'content-type':'application/json'}})});
   expect(report.counts.attempted).toBe(3);expect(report.counts.unavailable).toBe(1);expect(report.counts.networkRequests).toBe(2);
   expect(report.results[0]).toMatchObject({status:'unavailable',failure:'retained_auxiliary_evidence_invalid'});
   expect(report.results[0].retainedErrors[0].recordSha256).toBe(hash(JSON.stringify(r)));
   expect(report.results[1].status).toBe('bill_evidence_unchanged');expect(report.results[2].status).toBe('text_unchanged');
  }finally{fs.rmSync(dir,{recursive:true,force:true});}
 });
 it('includes failed-record identity in alert fingerprints',()=>{
  const a={status:'unavailable',failure:'retained_auxiliary_evidence_invalid',retainedErrors:[{recordSha256:'a'}],reviewRequired:true},b={...a,retainedErrors:[{recordSha256:'b'}]};
  expect(nextState(a).fingerprint).not.toBe(nextState(b).fingerprint);
 });
 it('preserves actual uppercase added/deleted Assembly ranges when flattened words do not change',()=>{
  const original=html(2),changed=swapFirstAdded(original);expect(changed).not.toBe(original);
  const a=compareBillPage(source(2),original),b=compareBillPage(source(2),changed);
  expect(a.status).toBe('bill_evidence_unchanged');expect(b.status).toBe('bill_markup_changed');
  expect(b.comparisons[0].matches).toBe(true);expect(b.changedComponents).toEqual(['markup']);
  expect(a.current.versions[0].text).toBe(b.current.versions[0].text);expect(a.current.sha256).not.toBe(b.current.sha256);
 });
 it('normalizes adjacent/nested equivalent tags while preserving added versus deleted words',()=>{
  const a=legislativeHtml('One <U><b>new</b> word</U> and <S>old</S>.');
  const b=legislativeHtml('One <ins>new</ins> <u>word</u> and <del>old</del>.');
  expect(a).toEqual(b);expect(a.markup.map(m=>a.text.slice(m.start,m.end))).toEqual(['new','word','old']);
  expect(legislativeHtml('One <U><S>both</S></U>').markup[0].kind).toBe('added+deleted');
  expect(()=>legislativeHtml('<U>unclosed')).toThrow('Unclosed');
  expect(()=>legislativeHtml('word <')).toThrow('Malformed');
  expect(legislativeHtml('<span title="text-decoration: underline">word</span>').markup).toEqual([]);
  expect(legislativeHtml('<span style="text-decoration: underline">word</span>').markup[0].kind).toBe('added');
 });
 it('rejects tampered retained markup independently of retained plain-text hashes',()=>{
  const text='STATE OF NEW YORK\n123\nIN SENATE\nWord';
  expect(()=>retainedBillBaseline({url:'https://www.nysenate.gov/legislation/bills/2025/S123',text,contentSha256:hash(text),selectedBlockHtml:'<u>'+text+'</u>',selectedBlockSha256:'0'.repeat(64)})).toThrow('HTML hash');
 });
 it('does not turn absent historical markup into a clean baseline, and detects later marker changes',async()=>{
  const s=source(1),original=html(1),changed=swapFirstAdded(original);
  const first=await observe(s,transport(original)),same=await observe(s,transport(original),{previous:nextState(first)});
  expect(first.status).toBe('bill_baseline_incomplete');expect(first.incompleteBaselines.some(b=>!b.markupComplete)).toBe(true);
  expect(nextState(same,nextState(first)).notify).toBe(false);
  const change=await observe(s,transport(changed),{previous:nextState(same,nextState(first))});
  expect(change.status).toBe('bill_observed_content_changed');expect(change.observationStatus).toBe('changed');
  expect(change.incompleteBaselines.length).toBeGreaterThan(0);expect(nextState(change,nextState(same)).notify).toBe(true);
 });
 it('compares full retained words despite missing signing evidence and reports both limitations and changes',()=>{
  const r=record(2),baseline=retainedBillBaseline(r),s={...source(2),billBaselines:[baseline]};
  expect(baseline.textComplete).toBe(true);expect(baseline.signingComplete).toBe(false);
  const same=compareBillPage(s,html(2)),changed=compareBillPage(s,html(2).replace('AN ACT','AN ACT NOT'));
  expect(same.status).toBe('bill_baseline_incomplete');expect(same.comparisons[0].matches).toBe(true);
  expect(changed.status).toBe('bill_text_changed');expect(changed.comparisons[0].matches).toBe(false);
  expect(changed.incompleteBaselines).toHaveLength(1);
 });
 it('preserves full-text conflicts even when the signing baseline is incomplete',()=>{
  const r=record(2),a=retainedBillBaseline(r),text=r.text.replace('AN ACT','AN ACT NOT'),b=retainedBillBaseline({...r,text,contentSha256:hash(text)});
  expect(compareBillPage({...source(2),billBaselines:[a,b]},html(2)).status).toBe('retained_conflict');
 });
 it('does not confuse legal references to access denial with an actual challenge page',async()=>{
  const legal=html(2).replace('AN ACT','AN ACT concerning access denied, 403 forbidden, CAPTCHA and verify you are human');
  expect(accessBlockedPage(legal,'text/html')).toBe(false);expect((await observe(source(2),transport(legal))).status).toBe('bill_text_changed');
  for(const page of ['Access denied','<html><title>Just a moment...</title><body>Check</body></html>','<html><h1>403 Forbidden</h1></html>','<html><form id="challenge-form">Verify you are human</form></html>']){
   expect((await observe(source(2),transport(page))).status).toBe('unavailable');
  }
 });
});


describe('source comparison regression boundaries',()=>{
 it('resolves nested section excerpts against full bill evidence without mistaking the parent hash for an excerpt hash',()=>{
  const parent=record(2),excerpt={url:parent.url,section:'1',text:'AN ACT',contentSha256:parent.contentSha256};
  const full=newYorkAuxiliaryRecord(parent,'full.json'),ref=newYorkAuxiliaryRecord(excerpt,'reference.json');
  const resolved=mergeSources([full,ref])[0];expect(resolved.retainedErrors).toEqual([]);expect(resolved.billBaselines).toHaveLength(1);expect(resolved.billReferences).toHaveLength(1);
  expect(mergeSources([ref])[0].retainedErrors[0].code).toBe('unresolved_retained_bill_reference');
  for(const patch of [{text:'Not a real retained passage'},{contentSha256:'0'.repeat(64)}]){
   const changed=newYorkAuxiliaryRecord({...excerpt,...patch},'reference.json');
   expect(mergeSources([full,changed])[0].retainedErrors[0].code).toBe('unresolved_retained_bill_reference');
  }
 });
 it('keeps the complete current inventory free of phantom or unresolved auxiliary records',()=>{
  expect(inventory.sources.filter(s=>s.retainedErrors.length)).toEqual([]);
  expect(inventory.sources.some(s=>s.id.startsWith('NY:invalid-bill:'))).toBe(false);
 });
 it('replays captured HTTP denials and separately labels synthetic successful-status challenge checks',async()=>{
  for(const capture of denials){
   const bytes=fs.readFileSync(new URL(`./fixtures/source-denials/${capture.file}`,import.meta.url));
   expect(hash(bytes)).toBe(capture.fixtureSha256);
   const t=createTransport({fetcher:async()=>new Response(bytes,{status:capture.status,headers:{'content-type':capture.contentType}}),wait:async()=>{}});
   expect(await observe(source(2),t)).toMatchObject({status:'unavailable',failure:'http_403'});
   if(capture.retention==='complete_response_body')expect(hash(bytes)).toBe(capture.sha256);
   else {
    expect(bytes.toString()).not.toMatch(/__cf_chl|cRay|cH:|cN:|\?ray=/);
    const simulated=createTransport({fetcher:async()=>new Response(bytes,{status:200,headers:{'content-type':capture.contentType}}),wait:async()=>{}});
    expect((await observe({id:'raw',kind:'document',url:capture.url,rawHashes:[]},simulated)).status).toBe('unavailable');
   }
  }
 });
 it('keeps every retained statutory title free of raw-document denial false positives',async()=>{
  const both=await buildInventory('both');let checked=0;
  for(const s of both.sources.filter(s=>['ny-statute','tx-statute'].includes(s.kind)))for(const v of s.versions){
   const escaped=v.title.replaceAll('&','&amp;').replaceAll('<','&lt;');
   expect(accessBlockedPage(`<html><title>${escaped}</title><body>Statutory text.</body></html>`),v.title).toBe(false);checked++;
  }
  expect(checked).toBeGreaterThan(500);
 });
 it('lets statutory parsers accept valid structured content with denial-like titles',async()=>{
  const title='Forbidden weapons; possession',text='Sec. 1.01. '+title+' (a) A person commits an offense. Acts 2025, eff. September 1, 2025.';
  const source={id:'tx:PE:1.01',kind:'tx-statute',url:'https://tcss.legis.texas.gov/resources/PE/htm/PE.1.htm#1.01',code:'PE',section:'1.01',versions:[{text,title,sha256:hash(text)}]};
  const page=`<html><title>${title}</title><body><h1>Access denied</h1><p class="left"><a name="1.01"></a><a>Sec. 1.01. ${title}</a> (a) A person commits an offense. Acts 2025, eff. September 1, 2025.</p><p class="left"><a name="1.02"></a>Next</p></body></html>`;
  expect((await observe(source,transport(page))).status).toBe('text_unchanged');
  const api=createTransport({fetcher:async()=>new Response(JSON.stringify({success:true,result:{lawId:'PEN',docLevelId:'1.01',title,text,activeDate:'2026-12-01',publishedDates:[]}}),{headers:{'content-type':'application/json'}}),wait:async()=>{}});
  expect((await observe({...source,id:'ny:PEN:1.01',kind:'ny-statute'},api,{apiKey:'synthetic'})).status).toBe('text_unchanged');
 });
 it('preserves all seven-field legacy fingerprints when no retained error exists',()=>{
  for(const r of <any[]>[
   {status:'text_changed',current:{sha256:'a',title:'Title'},reviewRequired:true},
   {status:'document_bytes_changed',rawSha256:'b',reviewRequired:true},
   {status:'unavailable',failure:'http_403',reviewRequired:true},
   {status:'inventory_changed',entries:[{id:'1'}],reviewRequired:true}
  ]){
   const old=hash(JSON.stringify([r.status,r.current?.sha256,r.current?.title,r.publisherMetadata,r.entries,r.status.startsWith('document')?r.rawSha256:null,r.failure]));
   const previous={fingerprint:old,failures:3};
   for(const retainedErrors of [undefined,[]]){
    const next=nextState({...r,retainedErrors},previous);expect(next.fingerprint).toBe(old);expect(next.notify).toBe(false);
   }
  }
 });
 it('inherits bill identity through nested version arrays without creating quarantined phantom sources',()=>{
  const r=record(2),{url,...version}=r;
  const parent={url,versions:[version,{versions:[structuredClone(version)]}]};
  const collected:any[]=[];
  walk(parent,(v:any,context:any)=>{const item=newYorkAuxiliaryRecord(v,'nested.json',context);if(item)collected.push(item);});
  const merged=mergeSources(collected);
  expect(merged).toHaveLength(1);expect(merged[0].url).toBe(url);expect(merged[0].retainedErrors).toEqual([]);
  expect(merged[0].billBaselines).toHaveLength(1);expect(merged[0].billBaselines[0].text).toBe(version.text);
  const wrong={...version,text:record(1).text,contentSha256:hash(record(1).text)};
  expect(newYorkAuxiliaryRecord(wrong,'nested.json',{inheritedUrl:url}).retainedErrors).toHaveLength(1);
  expect(newYorkAuxiliaryRecord({...version,url:'invalid'},'nested.json',{inheritedUrl:url}).retainedErrors).toHaveLength(1);
  expect(newYorkAuxiliaryRecord(version,'orphan.json').retainedErrors).toHaveLength(1);
 });
 it('implicitly closes ordinary formatting while rejecting crossed or unclosed legal markers',()=>{
  const expected=legislativeHtml('One <U>added words</U> then <S>old words</S>.');
  for(const formatting of ['font','p','b','i','span']){
   expect(legislativeHtml(`One <U><${formatting}>added words</U> then <S><${formatting}>old words</S>.`)).toEqual(expected);
  }
  expect(legislativeHtml('<U><font><p>added</U> plain')).toEqual(legislativeHtml('<U>added</U> plain'));
  expect(legislativeHtml('<u><font>new <s>both</font> still both</s></u>')).toEqual(legislativeHtml('<u>new <s>both still both</s></u>'));
  for(const bad of ['<U><S>crossed</U></S>','<U><font>unclosed','<span style="text-decoration:underline"><s>crossed</span></s>'])expect(()=>legislativeHtml(bad)).toThrow();
  const body=html(2),omitted=body.replace('<U>','<U><font>');expect(omitted).not.toBe(body);
  expect(compareBillPage(source(2),omitted).current).toEqual(compareBillPage(source(2),body).current);
 });
 it('validates bill containers before interpreting denial-like titles or headings',async()=>{
  const original=html(2);
  for(const title of ['Forbidden weapons; possession','Access denied to confidential records','Attention required for permits']){
   const legal=original.replace(/<title>[^]*?<\/title>/i,`<title>${title}</title>`).replace('</body>','<h1>Access denied</h1><div id="challenge-form">Publisher widget</div></body>');
   expect((await observe(source(2),transport(legal))).status).toBe('bill_evidence_unchanged');
  }
  for(const page of ['Access denied: request blocked (ref #123)','A differently branded gateway error','<html><title>Temporary service issue</title></html>'])expect((await observe(source(2),transport(page))).status).toBe('unavailable');
 });
 it('requires a complete denial heading and independent challenge evidence only for raw documents',async()=>{
  const raw={id:'raw',kind:'document',url:'https://www.nysenate.gov/document',rawHashes:[]};
  const plain='Access denied: request blocked (ref #123)';
  expect(accessBlockedPage(plain,'text/plain')).toBe(true);
  const t=createTransport({fetcher:async()=>new Response(plain,{headers:{'content-type':'text/plain'}}),wait:async()=>{}});
  expect((await observe(raw,t)).status).toBe('unavailable');
  const challenge='<html><h1>Access denied</h1><div id="challenge-form">Check</div></html>';
  expect((await observe(raw,transport(challenge))).status).toBe('unavailable');
  for(const legal of ['<html><title>Forbidden weapons; possession</title><div id="challenge-form">Widget</div></html>','<html><h1>Access denied</h1><p>A legal discussion.</p></html>']){
   expect(accessBlockedPage(legal)).toBe(false);expect((await observe(raw,transport(legal))).status).toBe('document_baseline_missing');
  }
 });
});
