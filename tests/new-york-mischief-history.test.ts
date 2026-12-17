import {it,expect} from 'vitest';
import {createHash} from 'node:crypto';
import {readFileSync} from 'node:fs';
import {build,compareMischief} from '../scripts/data-review/new-york-mischief-history/review.mjs';
import {buildInventory} from '../scripts/source-monitor/ny-tx-inventory.mjs';
import {loadResearch} from '../scripts/data-review/new-york-readiness/review.mjs';
import {firstPublication} from '../scripts/data-review/new-york-readiness/first-publication.mjs';

const folder='new-york-mischief-history';
const path='scripts/data-review/'+folder+'/';
const read=(f:string)=>JSON.parse(readFileSync(path+f,'utf8'));
const sha=(s:string)=>createHash('sha256').update(s).digest('hex');
const data=read('A614.json');
const source=read('../new-york-first-pass/candidate-sources.json').find((s:any)=>s.sourceKey==='ny:PEN:145.00');
const scopes=['(1)','(2)','(3)','(4)(a)','(4)(b)'];

it('assigns the 2008 addition only to the two emergency alternatives',()=>{
  const p=build();
  expect(p).toEqual(read('candidate-profile.json'));
  expect(p).toMatchObject({chapter:'L. 2008 ch. 69',signedDate:'2008-05-07',effectiveDate:'2008-07-06'});
  expect(p.records.map((r:any)=>r.subdivision)).toEqual(scopes);
  expect(p.records.slice(0,3).every((r:any)=>r.amendment==='existing_branch_amended_section'&&!r.ownership)).toBe(true);
  expect(p.records[2].provision.text).toContain('exceeding two hundred fifty dollars');
  expect(p.records[3].provision.text).toContain('emergency medical');
  expect(p.records[4].provision.text).toContain('imminent');
  for(const r of p.records.slice(3)){
    expect(r.ownership.text).toContain('ownership interest');
    expect(r.sharedEmergencyElements.text).toContain('intentionally disables');
    expect(r.amendment).toBe('new_emergency_branch');
  }
  for(const r of p.records)expect(source.text.slice(r.provision.start,r.provision.end)).toBe(r.provision.text);
});

it('checks signing, changes in meaning, markup and commencement beyond file integrity',()=>{
  const d=structuredClone(data);
  d.bill.signatureRowHtml=d.bill.signatureRowHtml.replace('05/07','05/08');
  d.bill.signatureRowSha256=sha(d.bill.signatureRowHtml);
  expect(()=>compareMischief(d,source)).toThrow('action');
  for(const [a,b,reason] of [['(a) is','(x) is','subdivision start'],['sixtieth','seventieth','effective clause'],['>participates<','>participating<','markup'],['ownership','partnership','differs']]){
    const c=structuredClone(data);
    const bill=c.bill;
    bill.selectedBlockHtml=bill.selectedBlockHtml.replace(a,b);
    bill.selectedBlockSha256=sha(bill.selectedBlockHtml);
    bill.text=bill.text.replace(a.replace(/[<>]/g,''),b.replace(/[<>]/g,''));
    bill.contentSha256=sha(bill.text);
    expect(()=>compareMischief(c,source),a).toThrow(reason);
  }
  expect(()=>compareMischief({...data,rows:data.rows.slice(1)},source)).toThrow('scope');
});

it('keeps the five applications in both inventories and records a complete, monitorable bill',async()=>{
  const research=await loadResearch();
  const bounded=await firstPublication(research);
  for(const inventory of [research.inventory,bounded.inventory]){
    const row=inventory.records.find((r:any)=>r.id==='ny-vandalism');
    const items=row.researchQualifications.filter((q:any)=>q.profile===folder);
    expect(items.map((q:any)=>q.qualification.subdivision)).toEqual(scopes);
    expect(items.every((q:any)=>!q.publicationReady&&!q.qualification.clearsHold)).toBe(true);
    expect(inventory.counts.publicationReady).toBe(0);
  }
  const profile=research.inventory.qualificationProfiles.find((p:any)=>p.name===folder);
  for(const artifacts of [profile.artifacts,bounded.inventory.firstPublicationPrerequisites.artifacts]){
    for(const file of ['review.mjs','candidate-profile.json','A614.json']){
      expect(artifacts.find((a:any)=>a.path===path+file)?.sha256).toBe(sha(readFileSync(path+file,'utf8')));
    }
  }
  const bill=(await buildInventory('NY')).sources.find((s:any)=>s.url===data.bill.sourceUrl);
  expect(bill.billBaselines).toMatchObject([{complete:true,version:'A614',signature:'05/07/2008 signed chap.69'}]);
  expect(bill.dependents.map((d:any)=>d.scope).sort()).toEqual(scopes);
},30000);

it('rejects new markup on existing conduct with unchanged visible text and recomputed hash',()=>{
  for(const word of ['damages','abandoned','Recklessly']){
    const c=structuredClone(data);
    const html=c.bill.selectedBlockHtml;
    c.bill.selectedBlockHtml=html.replace(word,'<B><U>'+word+'</U></B>');
    expect(c.bill.selectedBlockHtml).not.toBe(html);
    c.bill.selectedBlockSha256=sha(c.bill.selectedBlockHtml);
    expect(()=>compareMischief(c,source)).toThrow(/markup/);
  }
});
