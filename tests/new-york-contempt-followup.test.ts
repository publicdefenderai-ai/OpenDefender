import {describe,it,expect} from 'vitest';
import fs from 'node:fs';
import {build,validatePacket,hash} from '../scripts/data-review/new-york-trespass-order/review.mjs';
import {buildFollowup} from '../scripts/data-review/new-york-trespass-order/contempt-followup.mjs';
import {fetchCandidateDocument} from '../scripts/data-review/new-york-trespass-order/collect-api.mjs';
import {loadResearch} from '../scripts/data-review/new-york-readiness/review.mjs';
const read=(f:string)=>JSON.parse(fs.readFileSync(new URL(`../scripts/data-review/new-york-trespass-order/${f}`,import.meta.url),'utf8'));
const sources=read('candidate-sources.json');
const normalized=(s:string)=>s.replace(/\s+/g,' ');
describe('remaining contempt alternatives and independent limits',()=>{
 it('adds exactly three subdivisions without changing ten prior mappings or original holds',()=>{
  const p=build();expect(p.records.slice(10).map((r:any)=>[r.candidateId,r.scope])).toEqual([['ny-pen-215-50-5','5'],['ny-pen-215-50-6','6'],['ny-pen-215-50-7','7']]);
  expect(hash(JSON.stringify(p.records.slice(0,10)))).toBe('3b51245d1a0a8b7b838a92ae70b306082324e3f486a48110128b686f2acb103f');expect(hash(JSON.stringify(p.heldAlternatives))).toBe('0297d1e3baff001b8b67a1a6d799f52bf19c0f2e020a5f5556ae99f83c5e7d75');
  expect(p.counts).toMatchObject({subdivisionMappings:13,heldPrimaryAlternatives:3,retainedSources:21,publishedChoices:0});
  expect(p.priorHoldDispositions.map((d:any)=>[d.candidateId,d.replacementCandidateIds])).toEqual(['5','6','7'].map(n=>[`ny-pen-215-50-${n}-held`,[`ny-pen-215-50-${n}`]]));
 });
 it('preserves knowing false publication and the limited Pennekamp constitutional holding',()=>{
  const r=buildFollowup(sources).records[0],q=r.limitations.application;
  expect(r.bindings.find((b:any)=>b.role==='conduct_subdivision').text).toContain('Knowingly publishing');expect(r.summary).toContain('mere error');expect(q).toContain('despite assumed deliberate factual distortion');expect(q).toContain('did not decide New York §215.50(5)');expect(q).not.toContain('facially unconstitutional');
  const e=r.limitations.judicialEvidence.find((e:any)=>e.id==='pennekamp');expect(normalized(e.text)).toContain('the petitioners deliberately distorted the facts');expect(e.text).toContain('Reversed.');expect(e.text).not.toContain('On the basis of two editorials and a cartoon');
 });
 it('keeps jury authority, intentional refusal and separate civil process distinct',()=>{
  const r=buildFollowup(sources).records[1],t=normalized(r.bindings.find((b:any)=>b.role==='conduct_subdivision').text);
  for(const phrase of ['articles sixteen, seventeen, eighteen, or eighteen-a','special statute establishing commissioners of jurors','refuses to be sworn'])expect(t).toContain(phrase);
  expect(r.summary).toContain('intentional refusal');expect(r.limitations.application).toContain('Nonresponse alone is not proof of criminal intent');expect(r.limitations.application).toContain('civil preponderance standard is not the criminal burden');expect(r.limitations.unresolved.join(' ')).toContain('not exhaustively retained');
  expect(r.bindings.filter((b:any)=>b.sourceKey.startsWith('ny:JUD:')).map((b:any)=>b.sourceKey)).toEqual(['ny:JUD:509','ny:JUD:516','ny:JUD:517','ny:JUD:527']);
  const civil=sources.find((s:any)=>s.sourceKey==='ny:JUD:527').text;expect(civil).toContain('received the juror');expect(civil).toContain('civil penalty');expect(civil).toContain('preponderance');
  const cji=r.limitations.judicialEvidence.find((e:any)=>e.id==='cji6').text;expect(cji).toContain('conscious objective or purpose');expect(cji).toContain('limited to and set forth');
 });
 it('preserves the 200-foot and specific-trial boundaries without reinstating the vacated facial injunction',()=>{
  const r=buildFollowup(sources).records[2],t=normalized(r.bindings.find((b:any)=>b.role==='conduct_subdivision').text);
  for(const phrase of ['public street or sidewalk','two hundred feet','trial being held in such courthouse'])expect(t).toContain(phrase);expect(t).not.toContain('class A misdemeanor');expect(t).not.toContain('Criminal contempt in the second degree is');
  expect(r.limitations.application).toContain('vacated the district court’s facial injunction');expect(r.limitations.application).toContain('non-intrusive, non-disruptive');expect(r.limitations.application).toContain('did not decide the constitutionality of every other application');expect(r.limitations.application).toContain('No categorical strict-liability');expect(r.bindings.some((b:any)=>b.sourceKey==='ny:PEN:15.15')).toBe(true);
  const e=r.limitations.judicialEvidence.find((e:any)=>e.id==='picard');expect(normalized(e.text)).toContain('craft a narrower injunction');expect(normalized(e.text)).toContain('unconnected to any specific trial');expect(r.limitations.unresolved.join(' ')).toContain('post-remand injunction');
 });
 it('keeps sentencing, evidence acquisition and historical limitations explicit',()=>{
  for(const r of buildFollowup(sources).records){expect(r.statutoryGrade).toBe('class A misdemeanor');expect(r.sentencingSummary).toContain('364 days');expect(r.sentencingSummary).toContain('$1,000');expect(r.chronology.status).toContain('held');expect(r.chronology.qualification).toContain('not proof of the original act');expect(r.publicationStatus).toMatch(/^blocked/);expect(r.translationDisposition).toEqual({en:'research_draft',es:'untranslated',zh:'untranslated'});for(const b of r.bindings){const s=sources.find((s:any)=>s.sourceKey===b.sourceKey);expect(s.text.slice(b.start,b.end)).toBe(b.text);expect(s.contentSha256).toBe(b.contentSha256);}}
  for(const e of read('contempt-evidence.json').filter((e:any)=>e.id.startsWith('cji')||e.id==='jury-rule')){expect(e.retainedRawPdf).toBe(false);expect(e.acquisition).toContain('no raw PDF');expect(e.rawPdfSha256).toBeUndefined();}
 });
 it('rejects coordinated evidence mutation, wrong case/source identity and deleted application restrictions',()=>{
  for(const field of ['text','sourceUrl','rawPdfSha256']){const e=read('contempt-evidence.json');e[0][field]+=' changed';if(field==='text')e[0].contentSha256=hash(e[0].text);expect(()=>buildFollowup(sources,e)).toThrow();}
  const s=structuredClone(sources);s[0].text+=' changed';s[0].contentSha256=hash(s[0].text);expect(()=>buildFollowup(s)).toThrow();const duplicates=structuredClone(sources);duplicates[20]=duplicates[19];expect(()=>buildFollowup(duplicates)).toThrow();
  for(const field of ['limitations','chronology','publicationStatus']){const p=build();delete p.records[12][field];expect(()=>validatePacket(p,sources)).toThrow();}
 });
 it('supports only the exact added jury API identities without a real credential or network call',async()=>{
  for(const section of ['509','516','517','527']){const s=sources.find((s:any)=>s.sourceKey===`ny:JUD:${section}`);const fixture=async()=>({ok:true,json:async()=>({success:true,result:{lawId:'JUD',docLevelId:section,title:'Fixture section',text:'Fixture statutory body '.repeat(8)}})})as any;expect((await fetchCandidateDocument(s,'test-token',fixture)).section).toBe(section);await expect(fetchCandidateDocument({...s,sourceKey:'ny:JUD:999'},'test-token',fixture)).rejects.toThrow('Exact batch');}
 });
 it('accounts for the full state and carries all three qualified follow-ups without clearing any hold',async()=>{
  const {inventory:i}=await loadResearch();expect(i.counts).toMatchObject({packets:20,recordMappings:200,consequenceStatements:13,heldApplications:35,uniqueStatuteKeys:132,retainedTextVersions:132,conflictingKeys:0,publicationReady:0});
  for(const n of ['5','6','7']){const id=`ny-pen-215-50-${n}`,h=i.holds.find((h:any)=>h.id===id+'-held');expect(h.researchFollowups[0].replacementCandidateIds).toEqual([id]);const r=i.records.find((r:any)=>r.id===id);expect(r.retainedLimits.limitations.unresolved.length).toBeGreaterThan(0);expect(r.readiness).toBe('not_publication_ready');}
 });
});
