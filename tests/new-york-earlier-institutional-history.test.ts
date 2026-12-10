import {describe,it,expect} from 'vitest';
import fs from 'node:fs';
import {build,validate,hash,prose} from '../scripts/data-review/new-york-earlier-institutional-history/review.mjs';
import {build as applications} from '../scripts/data-review/new-york-institutional-consent/review.mjs';
import {loadResearch} from '../scripts/data-review/new-york-readiness/review.mjs';
const read=(f:string)=>JSON.parse(fs.readFileSync(new URL(`../scripts/data-review/new-york-earlier-institutional-history/${f}`,import.meta.url),'utf8'));
describe('earlier institutional ground history',()=>{
 it('pins five actual enacted versions and applicable commencement dates',()=>{
  const p=build();expect(validate(read('candidate-chronology.json'))).toBe(true);
  expect(p.evidence.map((e:any)=>[e.bill,e.signedDate,e.effectiveDate])).toEqual([
   ['1999-s8238','2000-10-19','2001-02-01'],['2007-s5012a','2007-07-18','2007-11-01'],['2011-s2812c','2011-03-31','2011-03-31'],['2011-s5455b','2011-07-20','2011-11-01'],['2021-a2395','2021-08-02','2021-08-02']]);
  expect(p.counts).toEqual({existingApplications:9,newMappings:0,newStatutorySources:0,newEnactments:5,publishedChoices:0});
 });
 it('retains whole commencement exceptions, layered Part C rule, and exact source spans',()=>{
  const p=build(),acts=read('enactments.json');
  for(const b of [...p.evidence.flatMap((e:any)=>[e.amendment,e.commencement]),...p.wrappers]){const a=acts.find((a:any)=>a.sourceKey===b.sourceKey);expect(a.text.slice(b.start,b.end)).toBe(b.text);expect(b.contentSha256).toBe(a.contentSha256);}
  expect(prose(p.evidence[0].commencement.text)).toContain('(d) provided further');
  expect(prose(p.evidence[2].commencement.text)).toContain('34. the amendments');
  expect(prose(p.evidence[2].commencement.text)).not.toContain('one hundred twenty-seven-q');
  expect(prose(p.evidence[4].commencement.text)).toContain('30. the amendments');
  expect(prose(p.wrappers[0].text)).toContain('Subparts A and B');expect(prose(p.wrappers[1].text)).toContain('Parts A through E');
  expect(prose(p.evidence[3].commencement.text)).toContain('offenses committed on or after such date');
 });
 it('does not confuse provider additions, supervision expansion, nonmarriage or the later terminology act',()=>{
  const p=build();
  expect(prose(p.evidence[1].amendment.text)).toContain('received written notice');
  expect(prose(p.evidence[1].amendment.text)).toContain('(iv) a person, including a volunteer');
  expect(prose(p.evidence[3].amendment.text)).toContain('supervises the victim at the time of the offense or has supervised the victim');
  expect(prose(p.grounds.e.currentGround.text)).not.toContain('not married');
  for(const g of ['f','g'])expect(prose(p.grounds[g].currentGround.text)).toContain('not married');
  expect(p.reconciliation.historicalMarriageDefense).toContain('based solely');expect(p.reconciliation.historicalMarriageDefense).not.toContain('children and family');expect(p.reconciliation.historicalMarriageDefense).not.toContain('paragraph (j)');expect(p.reconciliation.currentMarriageDefense).toContain('paragraph (j)');
  expect(p.evidence[4].bill).toBe('2021-a2395');expect(prose(p.evidence[4].amendment.text)).toContain('incarcerated individuals');
 });
 it('closes g initial date but retains e/f initial uncertainty and all publication boundaries',()=>{
  const p=applications();
  expect(p.records.filter((r:any)=>['e','f','g'].includes(r.ground)).map((r:any)=>[r.scope,r.ground])).toEqual([['1','e'],['1','f'],['1','g'],['2','e'],['2','f'],['2','g'],['3','e'],['3','f'],['3','g']]);
  for(const r of p.records){const g=r.chronology.institutionalGround;expect(r.chronology.contactRewrite.effectiveDate).toBe('2024-09-01');if(['e','f'].includes(r.ground)){expect(g.effectiveDate).toBeNull();expect(g.status).toContain('1996_initial_enactment_still_held');}if(r.ground==='g'){expect(g.effectiveDate).toBe('2001-02-01');expect(g.latestRetainedGroundAmendment).toBe('2011-11-01');}if(r.ground==='i')expect(g.effectiveDate).toBe('2013-01-16');if(r.ground==='j')expect(g.effectiveDate).toBe('2018-05-12');if(r.ground==='k')expect(g.effectiveDate).toBe('2025-11-01');expect(r.publicationStatus).toMatch(/^blocked/);}
  expect(hash(JSON.stringify(p.records.map(({chronology,...r}:any)=>r)))).toBe('0f67eff1e369b62c648212c319a0cbe4c13afdc707a49763e925e5376019981a');
 });
 it('rejects substituted bill editions, signature dates, guessed dates and coordinated text/signature tampering',()=>{
  for(const [i,key,value]of [[3,'bill','2011-s5455'],[1,'bill','2007-s5012'],[4,'bill','2021-s8216'],[2,'effectiveDate','2011-04-01'],[0,'effectiveDate','2000-10-19'],[3,'effectiveDate','2011-07-20']]as const){const a=read('enactments.json');a[i][key]=value;expect(()=>build(a)).toThrow();}
  for(const field of ['text','signatureRowHtml']){const a=read('enactments.json');a[2][field]+=' changed';a[2][field==='text'?'contentSha256':'signatureRowSha256']=hash(a[2][field]);expect(()=>build(a)).toThrow();}
  expect(()=>build(read('enactments.json').slice(0,4))).toThrow();const packet=build();packet.grounds.e.effectiveDate='1996-01-01';expect(()=>validate(packet)).toThrow();
 });
 it('rejects a changed retained source even with its recomputed hash',()=>{
  for(const key of ['ny:PEN:130.05','ny:PEN:130.10']){const s=JSON.parse(fs.readFileSync(new URL('../scripts/data-review/new-york-institutional-consent/candidate-sources.json',import.meta.url),'utf8'));const x=s.find((x:any)=>x.sourceKey===key);x.text+=' changed';x.contentSha256=hash(x.text);expect(()=>build(undefined,s)).toThrow();}
 });
 it('keeps the whole-state inventory and every original institutional hold',async()=>{
  const {inventory}=await loadResearch();expect(inventory.counts).toMatchObject({packets:20,recordMappings:200,consequenceStatements:13,heldApplications:35,uniqueStatuteKeys:132,retainedTextVersions:132,publicationReady:0});for(const r of applications().records)expect(inventory.holds.some((h:any)=>h.id===r.candidateId+'-held')).toBe(true);
 });
});
