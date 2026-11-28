import {describe,it,expect} from 'vitest';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {makeInventory,loadResearch,compareDocument,fetchDocument,collect,validateOutput,hash,normalize,repo} from '../scripts/data-review/new-york-readiness/review.mjs';
const text='§ 140.05 Trespass. A person knowingly enters or remains unlawfully in or upon premises. Trespass is a violation.';
function fixture(versions=[text],titles:string[]=[]){return makeInventory(versions.map((text,i)=>({name:'fixture-'+i,packet:{records:[{id:'ny-example-'+i,section:'140.05',scope:'whole',publicationStatus:'blocked'}],heldAlternatives:[]},sources:[{sourceKey:'ny:PEN:140.05',sourceUrl:'https://www.nysenate.gov/legislation/laws/PEN/140.05',text,contentSha256:hash(text),officialTitle:titles[i]??'Trespass',retrievedAt:'2026-11-20T00:00:00Z',pageSha256:'a'.repeat(64)}],packetHash:'b'.repeat(64),sourcesHash:'c'.repeat(64)})));}
const response=(body:any)=>new Response(JSON.stringify({success:true,result:{lawId:'PEN',docLevelId:'140.05',title:'Trespass',text,...body}}),{status:200});
const candidate=(body=text)=>({sourceKey:'ny:PEN:140.05',title:'Trespass',text:body,contentSha256:hash(body)});
describe('NY candidate-only publication prerequisite tooling',()=>{
 it('replays all merged packets without freezing a manual source count',async()=>{
  const prepared=await loadResearch();const inventory=prepared.inventory;
  expect(inventory.packets.map((p:any)=>p.name)).toContain('new-york-sex-forgery');expect(inventory.records.some((r:any)=>r.section==='130.20')).toBe(true);
  expect(inventory.records.every((r:any)=>r.readiness==='not_publication_ready')).toBe(true);expect(inventory.counts.publicationReady).toBe(0);
  expect(new Set(prepared.sources.map((s:any)=>s.sourceKey)).size).toBe(prepared.sources.length);
  expect(inventory.holds.some((h:any)=>h.consentScope==='130.05(3)(k)')).toBe(true);
  expect(inventory.registrationPrerequisite.evidence[0].text).toContain('an attempt to commit');expect(inventory.registrationPrerequisite.evidence[0].text).toContain('130.20');
 });
 it('deduplicates identities while preserving all acquisition occurrences',()=>{const f=fixture([text,text]);expect(f.sources).toHaveLength(1);expect(f.sources[0].versions).toHaveLength(1);expect(f.sources[0].versions[0].occurrences).toHaveLength(2);});
 it('does not choose between conflicting retained versions',()=>{const f=fixture([text,text.replace('violation','misdemeanor')]);expect(f.inventory.counts.conflictingKeys).toBe(1);const result=compareDocument(f.sources[0],candidate());expect(result.status).toBe('retained_conflict_requires_review');expect(result.versions.map((v:any)=>v.result)).toEqual(['exact_match','text_difference']);});
 it('preserves title conflicts even with identical source text',()=>{
  const one=fixture([text,text],['Trespass','Different title']);const source=one.sources[0];expect(one.inventory.counts.conflictingKeys).toBe(1);expect(source.versions).toHaveLength(1);const result=compareDocument(source,candidate());expect(result.status).toBe('retained_conflict_requires_review');expect(result.versions[0].retainedTitles).toEqual(['Trespass','Different title']);expect(result.versions[0].titleResult).toBe('title_difference');
 });
 it('rejects URL-encoded credential echoes',async()=>{const key='fixture+secret&value';await expect(fetchDocument(fixture().sources[0],key,async()=>response({text:text+encodeURIComponent(key)}))).rejects.toThrow('Official API acquisition failed');});
 it('normalizes only whitespace, not punctuation, numbers, case or negation',()=>{
  expect(normalize(' a\n b ')).toBe('a b');const s=fixture().sources[0];expect(compareDocument(s,candidate(text.replaceAll(' ','\n'))).versions[0].result).toBe('whitespace_only_match');
  for(const body of [text.replace('140.05','140.15'),text.replace('unlawfully','lawfully'),text.replace('violation.','violation!'),text.toUpperCase()])expect(compareDocument(s,candidate(body)).status).toBe('difference_requires_review');
 });
 it('forces official identity URL, no redirects and a timeout',async()=>{let url='',opts:any;const d=await fetchDocument(fixture().sources[0],'secret-fixture',async(u:any,o:any)=>{url=u;opts=o;return response({});});expect(new URL(url).origin).toBe('https://legislation.nysenate.gov');expect(opts.redirect).toBe('error');expect(opts.signal).toBeDefined();expect(JSON.stringify(d)).not.toContain('secret-fixture');});
 it('rejects wrong200 identity, missing body and echoed credentials without leaking them',async()=>{for(const f of [async()=>response({docLevelId:'140.15'}),async()=>response({lawId:'CPL'}),async()=>response({text:'short'}),async()=>response({text:text+'secret-fixture'}),async()=>{throw Error('https://example/?key=secret-fixture');}]){await expect(fetchDocument(fixture().sources[0],'secret-fixture',f)).rejects.toThrow('Official API acquisition failed for PEN:140.05');}});
 it('rejects oversized responses before parsing',async()=>{await expect(fetchDocument(fixture().sources[0],'secret-fixture',async()=>new Response('x'.repeat(2_000_001)))).rejects.toThrow('Official API acquisition failed');});
 it('rejects unsupported identities without making a request',async()=>{let calls=0;await expect(fetchDocument({sourceKey:'ny:EVIL:140.05'},'secret-fixture',async()=>{calls++;return response({});})).rejects.toThrow('Unsupported');expect(calls).toBe(0);});
 it('requires a new external directory, rejecting checkouts and symlink bypasses',()=>{
  expect(()=>validateOutput(path.join(repo,'new-output'))).toThrow();expect(()=>validateOutput('relative')).toThrow();const base=fs.mkdtempSync(path.join(os.tmpdir(),'ny-boundary-'));try{fs.mkdirSync(path.join(base,'other'));fs.writeFileSync(path.join(base,'other','.git'),'gitdir: elsewhere');expect(()=>validateOutput(path.join(base,'other','new'))).toThrow();fs.symlinkSync(repo,path.join(base,'link'));expect(()=>validateOutput(path.join(base,'link','new'))).toThrow();expect(()=>validateOutput(base)).toThrow();}finally{fs.rmSync(base,{recursive:true,force:true});}
 });
 it('fetches each unique key once and never marks successful text comparison publication-ready',async()=>{
  const base=fs.mkdtempSync(path.join(os.tmpdir(),'ny-collect-'));try{let calls=0;const report=await collect(path.join(base,'candidate'),{apiKey:'secret-fixture',prepared:fixture([text,text]),fetcher:async()=>{calls++;return response({activeDate:'2026-11-20',publishedDates:['2026-11-20','secret-fixture']});},wait:async()=>{}});expect(calls).toBe(1);expect(report.counts).toEqual({requested:1,completed:1,differences:0,publicationReady:0});const body=fs.readFileSync(path.join(base,'candidate','api-candidate.json'),'utf8');expect(body).not.toContain('secret-fixture');expect(report.comparisons[0].publicationReady).toBe(false);}finally{fs.rmSync(base,{recursive:true,force:true});}
 });
 it('writes no completed artifacts on acquisition failure and does not retry',async()=>{
  const base=fs.mkdtempSync(path.join(os.tmpdir(),'ny-failure-'));try{let calls=0;await expect(collect(path.join(base,'candidate'),{apiKey:'secret-fixture',prepared:fixture(),fetcher:async()=>{calls++;throw Error('secret-fixture');},wait:async()=>{}})).rejects.toThrow('no complete artifacts');expect(calls).toBe(1);expect(fs.readdirSync(path.join(base,'candidate'))).toEqual([]);}finally{fs.rmSync(base,{recursive:true,force:true});}
 });
 it('fails without a key before creating output',async()=>{const base=fs.mkdtempSync(path.join(os.tmpdir(),'ny-no-key-'));try{await expect(collect(path.join(base,'candidate'),{apiKey:'',prepared:fixture()})).rejects.toThrow('unavailable');expect(fs.existsSync(path.join(base,'candidate'))).toBe(false);}finally{fs.rmSync(base,{recursive:true,force:true});}});
 it('rejects changed retained hashes and wrong canonical URLs',()=>{const fake={name:'fake',packet:{records:[]},sources:[{sourceKey:'ny:PEN:140.05',sourceUrl:'https://example.com/',text,contentSha256:hash(text)}]};expect(()=>makeInventory([fake])).toThrow('Invalid retained source');});
});
