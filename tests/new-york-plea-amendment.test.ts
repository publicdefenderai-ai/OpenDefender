import {describe,it,expect} from 'vitest';
import fs from 'node:fs';
// @ts-ignore research-only module
import {build,sources,baseline,enactment,amendments,pleaQualification,assertCurrentPleaSource,assertUnchangedRecords,hash} from '../scripts/data-review/new-york-plea-amendment/review.mjs';
// @ts-ignore research-only module
import {validateSources} from '../scripts/data-review/new-york-assault-injury/review.mjs';
const folder='scripts/data-review/new-york-plea-amendment/';
describe('2026 chapter404 exact plea dependency refresh',()=>{
 it('replays all 11 affected packets, 82 unchanged identities and grades without stale source copies',()=>{
  const report=build();expect(report).toEqual(JSON.parse(fs.readFileSync(folder+'candidate-refresh.json','utf8')));
  expect(report.counts).toEqual({packets:11,affectedMappings:82,newMappings:0,refreshedUniqueStatutes:2,enactments:1});
  const grades:Record<string,number>={};for(const c of report.consumers){const before=baseline.consumers.find((x:any)=>x.packet===c.packet);expect(c.records.map((r:any)=>r.id)).toEqual(before.candidateIds);for(const r of c.records){expect(r.grade).toBe(before.grades[r.id]);grades[r.grade]=(grades[r.grade]??0)+1;}}
  expect(grades).toEqual({'C felony':8,'D felony':70,'B felony':4});
 });
 it('binds all three actual additions exactly to the retained enacted PDF, preserving the older versions',()=>{
  expect(amendments.map((a:any)=>a.scope)).toEqual(['5(i)','5(j)(i)-(iv)','3(b)(x)']);
  for(const a of amendments){const s=sources.find((s:any)=>s.sourceKey===a.sourceKey);expect(s.text.slice(a.start,a.end)).toBe(a.text);expect(enactment.text.replace(/-\s*\n\s*/g,'').replace(/\s+/g,'').toLowerCase()).toContain(a.text.replace(/\s+/g,'').toLowerCase());}
  expect(baseline.sources.map((s:any)=>s.contentSha256)).toEqual(['540259702b36aad755698df1439c79a465bfe4bbed6eeefd829416385a6432a1','18e99a95d39ab35b2ee2606ce57939b997251b765339073af118a589f6f8b3eb']);
  expect(hash(fs.readFileSync(folder+'S8944.pdf'))).toBe('38044e02ec72bdf8010500283c43e6aa5060f3fd49d9ef35c58a45cc362aa776');
  expect(enactment.signatureRow).toContain('Nov 20, 2026');expect(enactment.signatureRow).toContain('signed chap.404');
  expect(enactment.text.replace(/\s+/g,' ')).toContain('This act shall take effect immediately and shall apply to pleas');
  expect(enactment.text).toContain('entered and sentences imposed on or after such date');
  expect(enactment.signatureRowHtml).toContain('signed chap.404');expect(enactment.rawDocumentRetained).toBe(true);expect(enactment.pdfEvidence.rawDocumentRetained).toBe(true);
 });
 it('does not silently broaden either override list or substitute a publisher/offense date',()=>{
  for(const grade of ['B','C','D']){const q=pleaQualification(grade);expect(q.singleIndictment.overrides).toEqual(['a','b','c','d','f','h']);expect(q.singleIndictment.notListed).toEqual(['e','g','g-1']);expect(q.multipleIndictments.overrides).toEqual(['i','ii','iii','iv','v','vi','vii','ix']);expect(q.multipleIndictments.notListed).toEqual(['viii']);expect(q.effectiveDate).toBe('2026-11-20');expect(q.temporalTrigger).toContain('Pleas entered and sentences imposed');expect(q.temporalTrigger).toContain('not the offense date');expect(q.splitDateApplication).toContain('not treated as cleared');expect(q.publicationReady).toBe(false);}
 });
 it('independently distinguishes B/C floors from the D assault and strangulation applications',()=>{
  expect(pleaQualification('B').ordinaryPleaContext).toContain('armed-felony C violent floor');expect(pleaQualification('B').ordinaryPleaContext).toContain('additional condition');expect(pleaQualification('C').ordinaryPleaContext).toContain('at least a D violent plea');expect(pleaQualification('D').ordinaryPleaContext).toContain('not the specified weapons offenses');expect(pleaQualification('D').ordinaryPleaContext).toContain('only when their prior-conviction conditions are met');expect(()=>pleaQualification('A')).toThrow();
 });
 it('binds the predicate and armed/nonarmed plea contexts to their actual subparagraphs',()=>{
  const text=sources.find((s:any)=>s.sourceKey==='ny:CPL:220.30').text;
  const predicate=text.slice(text.indexOf('(ii) Where it appears'),text.indexOf('(iii) A plea'));
  const armed=text.slice(text.indexOf('(iii) A plea'),text.indexOf('(iv) Except'));
  const ordinary=text.slice(text.indexOf('(iv) Except'),text.indexOf('(v) A plea'));
  expect(predicate).toContain('predicate felony conviction');expect(armed).toContain('also an armed felony');expect(ordinary).toContain('Except as provided in subparagraph (iii)');
  expect(pleaQualification('D').ordinaryPleaContext).toContain('220.30(3)(b)(ii)');expect(pleaQualification('D').ordinaryPleaContext).not.toContain('(b)(iii)');
  expect(pleaQualification('B').ordinaryPleaContext).toContain('220.30(3)(b)(iii)-(iv)');
  for(const grade of ['B','C','D'])expect(pleaQualification(grade).commencement.rawDocumentRetained).toBe(true);
 });
 it('rejects changes to unrelated offense and sentencing bindings while accepting only the exact CPL refresh',()=>{
  const consumer=baseline.consumers.find((c:any)=>c.packet==='new-york-assault-injury');
  const records=JSON.parse(fs.readFileSync('scripts/data-review/'+consumer.packet+'/candidate-review.json','utf8')).records;
  expect(assertUnchangedRecords(records,consumer)).toBe(true);
  for(const key of ['ny:PEN:120.05','ny:PEN:70.02'])for(const mode of ['text','hash','role','drop']){
   const altered=structuredClone(records),list=altered[0].bindings,index=list.findIndex((b:any)=>b.sourceKey===key);expect(index).toBeGreaterThanOrEqual(0);
   if(mode==='drop')list.splice(index,1);else if(mode==='text')list[index].text+=' changed';else if(mode==='hash')list[index].contentSha256='0'.repeat(64);else list[index].role='wrong_role';
   expect(()=>assertUnchangedRecords(altered,consumer)).toThrow('Unrelated record or binding');
  }
  for(const mode of ['text','duplicate','role']){const altered=structuredClone(records),b=altered[0].bindings.find((b:any)=>b.sourceKey==='ny:CPL:220.10');if(mode==='text')b.text+=' changed';else if(mode==='duplicate')altered[0].bindings.push({...b});else b.role='wrong';expect(()=>assertUnchangedRecords(altered,consumer)).toThrow();}
 });
 it('retains consent, findings, conditional withdrawal and future-predicate limits, with unreviewed procedures still assigned',()=>{
  const q=pleaQualification('D');expect(q.predicateSentence.statuses).toEqual(['second felony offender','second felony drug offender','second violent felony offender','persistent violent felony offender']);expect(q.predicateSentence.summary).toContain('court permission, consent of the people');expect(q.predicateSentence.summary).toContain('not an automatic reduction');expect(q.predicateSentence.summary).toContain('not agreed to as a plea condition');expect(q.predicateSentence.summary).toContain('before sentence is imposed');expect(q.predicateSentence.summary).toContain('does not change the conviction’s predicate status');expect(q.predicateSentence.summary).toContain('does not entitle');expect(q.predicateSentence.remainingApplication).toContain('400.15, 400.16 and 400.21');expect(q.predicateSentence.remainingApplication).toContain('No nonviolent persistent-offender 70.10 clearance');
 });
 it('rejects changed current source text, dates, identities and invented raw hashes without relaxing other sources',()=>{
  for(const s of sources){assertCurrentPleaSource(s);for(const change of [{text:s.text+'x'},{pageSha256:'0'.repeat(64)},{retrievedAt:'2026-11-23T00:00:00Z'},{sourceKey:'ny:CPL:220.31'},{effectiveDateStart:'2026-11-27'}])expect(()=>assertCurrentPleaSource({...s,...change})).toThrow();}
  const packet=JSON.parse(fs.readFileSync('scripts/data-review/new-york-assault-injury/candidate-sources.json','utf8'));validateSources(packet);packet.find((s:any)=>s.sourceKey==='ny:PEN:120.05').pageSha256=null;expect(()=>validateSources(packet)).toThrow('Source integrity');
 });
 it('exposes qualifications in the read-only readiness inventory and does not treat historical evidence as current',async()=>{
  // @ts-ignore research module
  const {loadResearch}=await import('../scripts/data-review/new-york-readiness/review.mjs');const r=await loadResearch();expect(r.inventory.counts).toMatchObject({recordMappings:200,uniqueStatuteKeys:132,conflictingKeys:0,publicationReady:0});
  const rows=r.inventory.records;expect(rows.filter((x:any)=>x.retainedLimits.pleaQualification)).toHaveLength(82);
  // @ts-ignore monitor module
  const {newYorkInventory}=await import('../scripts/source-monitor/ny-tx-inventory.mjs');const inventory=await newYorkInventory();
  for(const source of sources){const s=inventory.find((s:any)=>s.id===source.sourceKey);expect(s.versions).toHaveLength(1);expect(s.versions[0].sha256).toBe(source.contentSha256);expect(s.artifacts.some((p:string)=>p.endsWith('/baseline.json'))).toBe(false);}
  const act=inventory.find((s:any)=>s.url==='https://www.nysenate.gov/legislation/bills/2025/S8944');expect(act.rawHashes).toEqual(['c3495c69d3050bf6cd4fb79662f3b6c64752518f4ee5f5c3a4fd2a310c27d778']);
  const pdf=inventory.find((s:any)=>s.url==='https://legislation.nysenate.gov/pdf/bills/2025/S8944');expect(pdf.rawHashes).toEqual(['38044e02ec72bdf8010500283c43e6aa5060f3fd49d9ef35c58a45cc362aa776']);
 });
});
