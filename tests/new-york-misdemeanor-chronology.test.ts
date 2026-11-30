import {describe,it,expect} from 'vitest';
import fs from 'node:fs';
import {createHash} from 'node:crypto';
import {build,validate} from '../scripts/data-review/new-york-misdemeanor-chronology/review.mjs';
const dir='scripts/data-review/new-york-misdemeanor-chronology/';
const packet=JSON.parse(fs.readFileSync(dir+'candidate-chronology.json','utf8'));
const docs=JSON.parse(fs.readFileSync(dir+'enactments.json','utf8'));
const sources=JSON.parse(fs.readFileSync('scripts/data-review/new-york-first-pass/candidate-sources.json','utf8'));
const sha=(s:string)=>createHash('sha256').update(s).digest('hex');
const statement=(id:string)=>packet.statements.find((s:any)=>s.id===id);
describe('NY first-pass misdemeanor imprisonment chronology',()=>{
 it('replays exact four identities without altering offense mappings',()=>{
  expect(validate(packet)).toBe(true);expect(packet.records.map((r:any)=>r.id)).toEqual(['ny-petit-larceny','ny-criminal-possession-of-stolen-property','ny-vandalism','ny-trespass-after-warning']);expect(packet.statements).toHaveLength(6);
  expect(packet.records.filter((r:any)=>r.grade==='A').map((r:any)=>r.ordinaryImprisonmentMaximum)).toEqual(['364 days','364 days','364 days']);expect(packet.records.find((r:any)=>r.section==='140.10').ordinaryImprisonmentMaximum).toBe('three months');
 });
 it('dates two distinct chapters from signing plus their respective commencement clauses',()=>{
  expect(docs.map((d:any)=>[d.chapter,d.part,d.signedDate])).toEqual([['55','OO','2019-04-12'],['59','MMM','2019-04-12']]);expect(packet.effectiveDate).toBe('2019-04-12');
  expect(packet.enactmentEvidence[0].commencement.text).toContain('take effect immediately');expect(packet.enactmentEvidence[1].commencement.text.replace(/\s+/g,' ')).toContain('same date and in the same manner as part OO');
 });
 it('uses final amendment deletions and corrected cross-reference rather than unamended PartOO',()=>{
  expect(packet.finalAmendment.text).toContain('[severe]');expect(packet.finalAmendment.text).toContain('[(i)] (J)');expect(statement('other-prior-sentence').evidence.text).not.toContain('severe');expect(statement('further-relief').evidence.text).toContain('paragraph (j)');
 });
 it('distinguishes automatic sentence change, a motion, and conviction vacatur',()=>{
  expect(statement('ameliorative-application').evidence.text).toContain('before, on or after');expect(statement('prior-one-year-sentence').evidence.text).toContain('operation of law');expect(statement('prior-one-year-sentence').summary).toContain('does not itself vacate');expect(statement('other-prior-sentence').evidence.text).toContain('may be set aside');expect(statement('other-prior-sentence').summary).toContain('not a promise');expect(statement('further-relief').summary).toContain('outside this packet');
 });
 it('binds all exact spans and hashes',()=>{
  const all=[...docs,...sources];const bindings=[...packet.statements.map((s:any)=>s.evidence),...packet.enactmentEvidence.map((e:any)=>e.commencement),packet.finalAmendment];for(const b of bindings){const d=all.find((d:any)=>d.sourceKey===b.sourceKey);expect(sha(d.text)).toBe(b.contentSha256);expect(d.text.slice(b.start,b.end)).toBe(b.text);}
 });
 it('rejects changed dates, chapter identity, statements and spans',()=>{
  for(const f of [(p:any)=>p.effectiveDate='2019-04-19',(p:any)=>p.records[3].ordinaryImprisonmentMaximum='364 days',(p:any)=>p.statements[2].summary+=' automatic vacatur',(p:any)=>p.enactmentEvidence[1].commencement.end--]){const p=structuredClone(packet);f(p);expect(()=>validate(p)).toThrow();}
  const changed=structuredClone(docs);changed[1].chapter='55';expect(()=>build(changed)).toThrow();changed[1]=structuredClone(docs[1]);changed[1].signedDate='2019-04-19';expect(()=>build(changed)).toThrow();
 });
 it('rejects coordinated claimed date and signing mutations',()=>{
  const changed=structuredClone(docs);for(const d of changed){d.signedDate='2019-04-19';d.signatureEvidence=d.signatureEvidence.replace('Apr 12','Apr 19');}const altered=structuredClone(packet);altered.effectiveDate='2019-04-19';expect(()=>validate(altered,changed)).toThrow();
 });
 it('rejects rehashed legislative or statutory tampering',()=>{
  const changed=structuredClone(docs);changed[0].text=changed[0].text.replace('immediately','after ninety days');changed[0].contentSha256=sha(changed[0].text);expect(()=>build(changed)).toThrow();
  const altered=structuredClone(sources);const statute=altered.find((s:any)=>s.sourceKey==='ny:PEN:70.15');statute.text=statute.text.replace(/three\s+months/,'six months');expect(statute.text).not.toBe(sources.find((s:any)=>s.sourceKey==='ny:PEN:70.15').text);statute.contentSha256=sha(statute.text);expect(()=>build(docs,altered)).toThrow();
 });
 it('does not mint new dates or charge authority in retained first-pass evidence',()=>{
  expect(sources.find((s:any)=>s.sourceKey==='ny:PEN:70.15').effectiveDateStart).toBeNull();expect(packet.status).toBe('chronology_research_not_publication_approval');expect(packet.records.every((r:any)=>r.status==='research_only_other_publication_requirements_remain')).toBe(true);
 });
});
