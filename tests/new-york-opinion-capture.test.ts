import {describe,it,expect} from 'vitest';
import fs from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {createHash} from 'node:crypto';
// @ts-ignore research module
import {capturedOpinion,extractOpinion,validateOpinionAuthority} from '../scripts/data-review/new-york-opinion-captures/review.mjs';
// @ts-ignore research module
import {build,evidence} from '../scripts/data-review/new-york-strangulation/review.mjs';
const directory='scripts/data-review/new-york-opinion-captures/';
const hash=(value:string)=>createHash('sha256').update(value).digest('hex');
const authority=(id:string)=>['Carte','Chiddick'].includes(id)?evidence().authorities.find((a:any)=>a.id===id):JSON.parse(fs.readFileSync('scripts/data-review/new-york-predicate-procedures/judicial-excerpts.json','utf8')).find((a:any)=>a.id===id);
const read=(id:string)=>({dom:gunzipSync(fs.readFileSync(directory+id+'-dom.html.gz')).toString('utf8'),visible:fs.readFileSync(directory+id+'-visible.txt','utf8')});
describe('Official NY opinion browser captures',()=>{
 for(const id of ['Carte','Chiddick','wright','hernandez','young'])describe(id,()=>{
  it('replays the retained DOM against independently captured visible text',()=>{
   const v=capturedOpinion(id),a=authority(id);
   expect(validateOpinionAuthority(a)).toBe(true);expect(v.text).not.toMatch(/[【】]/u);
   expect(a.retrievedAt).toBeNull();expect(a.rawDocumentRetained).toBe(false);expect(a.domDocumentRetained).toBe(true);
   expect(a.contentSha256).toBe(hash(v.text));expect(a.capturedAt).toBe(v.capture.capturedAt);
   expect(read(id).dom).not.toMatch(/<(?:script|iframe)\b|data-cf-beacon|_cf_chl|cloudflareinsights/i);
   expect(a.acquisitionMethod).toBe('official_page_browser_dom_excerpt');
   expect(v.text).toContain(({Carte:'People v Johnson',Chiddick:'Matter of Philip A.',wright:'CPL 400.15',hernandez:'Penal Law',young:'Erlinger'} as Record<string,string>)[id]);
  });
  it('rejects altered text and coordinated annotation contamination before pin checks',()=>{
   const {dom,visible}=read(id);expect(extractOpinion(id,dom,visible).text).toBe(capturedOpinion(id).text);
   const word=({Carte:'We further find legally sufficient evidence',Chiddick:'Of course',wright:"the plain meaning of the statutory text",hernandez:'Those potentially qualifying felony convictions',young:'when defendant was read the predicate felony statement'} as Record<string,string>)[id];
   expect(()=>extractOpinion(id,dom,visible.replace(word,'Wrong quotation'))).toThrow('DOM and visible text differ');
   const contaminated=word+'【0†reader link†example.com】';
   expect(()=>extractOpinion(id,dom.replace(word,contaminated),visible.replace(word,contaminated))).toThrow('Reader annotation');
  });
  it('rejects missing or duplicated boundaries and wrong court opinion identity',()=>{
   const {dom,visible}=read(id),c=capturedOpinion(id).capture;
   expect(()=>extractOpinion(id,dom.replace(c.first,''),visible)).toThrow('boundary');
   expect(()=>extractOpinion(id,dom+c.first,visible)).toThrow('boundary');
   expect(()=>extractOpinion(id,dom,visible+c.last)).toThrow('boundary');
   expect(()=>extractOpinion(id,dom.replace(c.identity,'Different opinion'),visible)).toThrow('identity');
  });
  it('rejects coordinated text/hash edits, false raw acquisition and shifted extraction spans',()=>{
   const a=authority(id);expect(validateOpinionAuthority(a)).toBe(true);
   for(const change of [
    (v:any)=>{v.text+=' changed';v.contentSha256=hash(v.text);},
    (v:any)=>{v.retrievedAt=v.capturedAt;},(v:any)=>{v.rawDocumentRetained=true;},
    (v:any)=>{v.acquisitionMethod='official_page_reader_excerpt';},
    (v:any)=>{v.publisherEdition='wrong edition';},(v:any)=>{v.court='wrong court';},(v:any)=>{v.decisionDate='1900-01-01';},
    (v:any)=>{v.domSha256='a'.repeat(64);},(v:any)=>{v.sourceUrl+='?wrong';},
    (v:any)=>{v.sourceBounds.domStart++;},(v:any)=>{v.sourceKey='ny:judicial:Other';}
   ]){const bad=structuredClone(a);change(bad);expect(()=>validateOpinionAuthority(bad)).toThrow('differs from captured source');}
  });
 });
 it('preserves every charge record and all qualification wording outside the replaced evidence',()=>{
  // Baseline includes #407 plus the three original CJI comparisons, updated acquisition scope and printed discrepancy.
  const p=build();expect(hash(JSON.stringify(p.records))).toBe('af3d5d511112fe55fcbeda81602ce4614bea74cb50268056a45a5f7813d8ad7a');
  expect(hash(JSON.stringify(p.qualifications.map(({judicial,...q}:any)=>q)))).toBe('cfb5ec1aab643b02560d8b4adaf316b534ac81fe7fb1abe175a02261a5bf0369');
  expect(p.qualifications.every((q:any)=>q.publicationReady===false)).toBe(true);
  const authorities=new Map(p.authorities.map((a:any)=>[a.sourceKey,a]));
  for(const q of p.qualifications)for(const b of q.judicial){const a:any=authorities.get(b.sourceKey);expect(a.text.slice(b.start,b.end)).toBe(b.text);expect(b.contentSha256).toBe(a.contentSha256);expect(b.text).not.toMatch(/[【】]/u);}
 });

 it('preserves the complete predicate profile outside the reacquired judicial context',()=>{
  const {judicialContext,...profile}=JSON.parse(fs.readFileSync('scripts/data-review/new-york-predicate-procedures/candidate-profile.json','utf8'));
  expect(hash(JSON.stringify(profile))).toBe('5fc5d4fe256e15cb543e3bb7b6c44c19811f5e0169b7cb82c448c4741d919594');
  expect(judicialContext.map((c:any)=>c.id)).toEqual(['wright','hernandez','young','gardner']);
 });
 it('contains no known reader citation markers in the NY JSON evidence packets',()=>{
  const root='scripts/data-review/';
  const scan=(directory:string)=>{for(const file of fs.readdirSync(directory,{withFileTypes:true})){const path=directory+'/'+file.name;if(file.isDirectory())scan(path);else if(file.name.endsWith('.json'))expect(fs.readFileSync(path,'utf8'),path).not.toMatch(/【[0-9]+†/u);}};
  for(const name of fs.readdirSync(root))if(name.startsWith('new-york-')&&fs.statSync(root+name).isDirectory())scan(root+name);
 });
});

it('rejects unsupported identities claiming a DOM capture',()=>{
 expect(()=>validateOpinionAuthority({...authority('young'),id:'unregistered',domDocumentRetained:true})).toThrow('Unsupported opinion identity');
});
