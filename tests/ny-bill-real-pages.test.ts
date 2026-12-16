import fs from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {describe,it,expect} from 'vitest';
import manifest from './fixtures/ny-bill-pages/manifest.json';
import {extractBillPage,compareBillPage,retainedBillBaseline,assemblyBillIdentity,senateBillIdentity} from '../scripts/source-monitor/ny-bill-compare.mjs';
import {buildInventory,hash} from '../scripts/source-monitor/ny-tx-inventory.mjs';
import {observe,nextState,createTransport} from '../scripts/source-monitor/ny-tx-compare.mjs';
const root=new URL('./fixtures/ny-bill-pages/',import.meta.url);
const bytes=(n:number)=>gunzipSync(fs.readFileSync(new URL(manifest[n].file,root)));
const html=(n:number)=>bytes(n).toString('utf8');
const inventory=await buildInventory('NY');
const source=(n:number)=>inventory.sources.find(s=>s.url===manifest[n].url)??{url:manifest[n].url,kind:'ny-bill',billBaselines:[]};
const parse=(n:number,body=html(n))=>extractBillPage(body,manifest[n].url);
const transport=(body:string)=>createTransport({fetcher:async()=>new Response(body,{headers:{'content-type':'text/html'}}),wait:async()=>{}});
const alterFirstPre=(body:string,change:(s:string)=>string)=>body.replace(/(<pre\b[^>]*>)([^]*?)(<\/pre\s*>)/i,(_all,start,text,end)=>start+change(text)+end);

describe('retained official Senate and Assembly page corpus',()=>{
 it('covers every bill URL on the preparation base and routes later additions semantically',()=>{
  const bills=inventory.sources.filter(s=>s.kind==='ny-bill').map(s=>s.url).sort();
  const preparation=manifest.filter(s=>!('scope' in s)).map(s=>s.url);
  for(const url of preparation)expect(bills).toContain(url);
  expect(preparation.filter(u=>u.includes('nyassembly.gov'))).toHaveLength(16);
  expect(preparation.filter(u=>u.includes('nysenate.gov'))).toHaveLength(24);
  for(const s of inventory.sources.filter(s=>s.url.includes('/legislation/bills/')||s.url.includes('nyassembly.gov/leg/')))expect(s.kind).toBe('ny-bill');
 });
 it.each(manifest.map((record,index)=>({record,index})))('preserves exact official bytes and all versions: $record.url',({record,index})=>{
  const raw=bytes(index);expect(raw.length).toBe(record.rawBytes);expect(hash(raw)).toBe(record.rawSha256);
  const result=compareBillPage(source(index),raw.toString('utf8'));
  expect(result.current.versions.map(v=>v.version)).toEqual(record.expectedVersions);
  expect(result.current.sha256).toBe(record.semanticSha256);
  expect(result.status).toBe(record.expectedStatus);
  expect(result.current.signingRows.length).toBeGreaterThan(0);
 });
 it.each(manifest.map((record,index)=>({record,index})))('upgrades raw observations without masking retained differences: $record.url',async({record,index})=>{
  const old=bytes(index),digest=hash(old);
  const previous={status:'document_bytes_changed',failures:0,lastSuccess:{rawSha256:digest,retrievedAt:'2026-12-01T00:00:00Z'},
    fingerprint:hash(JSON.stringify(['document_bytes_changed',null,null,null,null,digest,null]))};
  const response=await observe(source(index),transport(html(index)+'<!-- different request token -->'),{previous,readLegacyBill:()=>old});
  expect(response).toMatchObject({status:record.expectedStatus,billMigration:'prior_page_replayed',observationStatus:'same'});
  expect(nextState(response,previous).notify).toBe(record.expectedStatus==='bill_text_changed');
 });
 it('preserves the omitted A6772A footer as an explicit retained-text difference, not new law',()=>{
  const r=compareBillPage(source(18),html(18));expect(r.status).toBe('bill_text_changed');
  const c=r.comparisons[0];expect(c.after).toContain('EXPLANATION--Matter');
  expect(c.after.startsWith(c.before.replace(/\s+/g,' ').trim())).toBe(true);
  expect(c.after.slice(c.before.replace(/\s+/g,' ').trim().length)).toBe(' EXPLANATION--Matter in ITALICS (underscored) is new; matter in brackets [ ] is old law to be omitted. LBD10224-03-9');
 });
 it('binds joint budget headers to the requested chamber and preserves every page continuation',()=>{
  expect(parse(31).versions.map(v=>v.version)).toEqual(['A2005','A2005A','A2005B','A2005C']);
  expect(parse(39).versions.map(v=>v.version)).toEqual(['S8305','S8305A','S8305B','S8305C']);
  const changed=alterFirstPre(html(31),t=>t.replace('A. 2005','A. 2007'));
  expect(()=>parse(31,changed)).toThrow();
  const continuation=html(33).replace('id="expand-2019-A6144B"','id="expand-2019-A6144A"');
  expect(()=>parse(33,continuation)).toThrow('Unbound bill continuation');
  const wrongPrinted=html(33).replace('A. 6144--B                          2','A. 6144--A                          2');
  expect(()=>parse(33,wrongPrinted)).toThrow('Wrong printed bill continuation identity');
 });
 it('ignores memo continuations and dynamic page furniture without changing bill observations',async()=>{
  const first=html(18),changed=first.replace('hazards presented by camp activities','different sponsor memo language').replace('</head>','<script>window.token="new token"</script></head>');
  expect(changed).not.toBe(first);expect(hash(changed)).not.toBe(hash(first));
  expect(parse(18,changed)).toEqual(parse(18,first));
  const a=await observe(source(18),transport(first)),b=await observe(source(18),transport(changed),{previous:nextState(a)});
  expect(nextState(b,nextState(a)).notify).toBe(false);
 });
 it('rejects missing requested original even if the canonical URL remains original',()=>{
  const body=html(19),changed=body.replace(/(\n\s*)6987(\s*\n)/,'$16987--Z$2').replace('id="expand-2009-S6987"','id="expand-2009-S6987Z"').replace('S. 6987                             2','S. 6987--Z                          2');
  expect(changed).not.toBe(body);expect(()=>parse(19,changed)).toThrow('Missing requested bill text');
  expect(senateBillIdentity(manifest[19].url.replace('original','ORIGINAL/'))).toEqual({year:'2009',bill:'S6987',amendment:''});
 });
 it.each(['session','canonical-name','nested','unclosed','outside-pre'])('rejects malformed Senate structure: %s',kind=>{
  let body=html(16);
  if(kind==='session')body=body.replace('/bills/2009/a2006','/bills/2011/a2006');
  if(kind==='canonical-name')body=body.replace('rel="canonical"','data-rel="canonical"');
  if(kind==='nested')body=body.replace('<pre class="c-bill-fulltext">','<div id="full-text-2009-A2006"><pre class="c-bill-fulltext">').replace('</pre>','</pre></div>');
  if(kind==='unclosed')body=body.replace('</pre>','');
  if(kind==='outside-pre')body=body.replace('</body>','<pre>unbound legal text</pre></body>');
  expect(()=>parse(16,body)).toThrow();
 });
 it('reports changed or missing legislative and signing evidence from actual Senate pages',()=>{
  const original=html(16),changed=alterFirstPre(original,t=>t.replace('AN ACT','AN ACT NOT'));
  expect(compareBillPage(source(16),changed).status).toBe('bill_text_changed');
  expect(compareBillPage(source(16),original.replace(/signed chap\.\d+/i,'signed chap.9999')).status).toBe('bill_signing_changed');
  expect(compareBillPage(source(16),original.replace(/signed chap\.\d+/i,'not signed')).status).toBe('bill_signing_changed');
 });
 it.each(['session','bill','field-name','heading','version','unclosed','direct-parent-text'])('rejects malformed Assembly identity/structure: %s',kind=>{
  let body=html(1);
  if(kind==='session')body=body.replace('name="term" value="2007"','name="term" value="2009"');
  if(kind==='bill')body=body.replace('value="A06011"','value="A06012"');
  if(kind==='field-name')body=body.replace('name="term"','data-name="term"');
  if(kind==='heading')body=body.replace('A06011 Text:','A06012 Text:');
  if(kind==='version')body=body.replace('6011--D','6012--D');
  if(kind==='unclosed')body=body.replace('</PRE>','');
  if(kind==='direct-parent-text')body=body.replace('<pre>','<pre>Substantive unbound text');
  expect(()=>parse(1,body)).toThrow();
 });
 it('binds Assembly amendment from legislative header while the form intentionally uses the base bill',()=>{
  expect(assemblyBillIdentity(manifest[5].url)).toEqual({year:'2017',bill:'A9505',amendment:'D'});
  expect(parse(5).versions[0].version).toBe('A9505D');
  expect(()=>extractBillPage(html(5),manifest[5].url.replace('A09505D','A09505C'))).toThrow();
  expect(assemblyBillIdentity(manifest[5].url+'&term=2019')).toBeNull();
 });
 it('compares Assembly semantic text/signing and never raw bytes or timestamps',async()=>{
  const original=html(1),noise=original.replace('</head>','<script>window.dynamic="changed"</script></head>');
  const a=await observe(source(1),transport(original)),b=await observe(source(1),transport(noise),{previous:nextState(a)});
  expect(a.status).toBe('bill_baseline_incomplete');expect(b.status).toBe('bill_baseline_incomplete');expect(a.rawSha256).not.toBe(b.rawSha256);expect(nextState(b,nextState(a)).notify).toBe(false);
  expect(compareBillPage(source(1),original.replace('Section 1.','Section 999.')).status).toBe('bill_text_changed');
  expect(compareBillPage(source(1),original.replace('signed chap.45','signed chap.46')).status).toBe('bill_signing_changed');
 });
 it('keeps raw-only or signing-row-missing Assembly baselines incomplete',()=>{
  const r=source(1),b=r.billBaselines[0];const missing=retainedBillBaseline({text:b.text,contentSha256:hash(b.text),sourceUrl:r.url});
  expect(missing.complete).toBe(false);expect(compareBillPage({...r,billBaselines:[missing]},html(1)).status).toBe('bill_baseline_incomplete');
 });
});
