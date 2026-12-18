import {removalChange} from '../scripts/data-review/new-york-theft-court/extortion.mjs';
import {expect,it} from 'vitest';
import {readFileSync} from 'node:fs';
import {build,originals,compare,evidenceFiles} from '../scripts/data-review/new-york-theft-court/review.mjs';
import {loadResearch,hash} from '../scripts/data-review/new-york-readiness/review.mjs';
import {firstPublication} from '../scripts/data-review/new-york-readiness/first-publication.mjs';
import {newYorkInventory} from '../scripts/source-monitor/ny-tx-inventory.mjs';

const name='new-york-theft-court';
const root='scripts/data-review/'+name+'/';
const read=(file:string)=>readFileSync(root+file);
const json=(file:string)=>JSON.parse(read(file).toString());
const laws=()=>json('../new-york-first-pass/candidate-sources.json');
const prior=()=>json('../new-york-informational-copy/stolen-property-instruction-excerpts.json');

it('keeps every statutory alternative separate and confines claim of right to two routes',()=>{
  const result=build();
  expect(result).toEqual(json('candidate-profile.json'));
  const [theft,possession]=result.records;
  expect([theft.id,possession.id]).toEqual(['ny-petit-larceny','ny-criminal-possession-of-stolen-property']);
  expect(theft.routes.map((r:any)=>r.subdivision.slice(9))).toEqual([
    '(a)','(a)','(a)','(a)','(b)','(c)','(d)',...['i','ii','iii','iv','v','vi','vii','viii','ix'].map(i=>'(e)('+i+')'),
    '(f)','(g)(i)','(g)(ii)','(g)(iii)'
  ]);
  expect(theft.routes.filter((r:any)=>r.claimOfRight).map((r:any)=>r.role)).toEqual(['trespassory_taking','embezzlement']);
  expect(theft.routes.map((r:any)=>r.source?.page??null)).toEqual([3,3,4,3,1,1,3,3,3,3,3,3,3,4,4,4,4,2,2,2]);
  for (const row of theft.routes) {
    const part=row.subdivision.match(/\([a-z]+\)$/)[0];
    expect(row.binding.text.startsWith(part+' ')).toBe(true);
    if (/\([eg]\)/.test(row.subdivision)) {
      expect(row.leadIn.text).toMatch(row.role==='extortion' ? /^\(e\) By extortion/ : /^\(g\) By deed theft/);
      expect(row.leadIn.end).toBeLessThanOrEqual(row.binding.start);
    }
    expect(row.source).toEqual(expect.objectContaining({page:expect.any(Number)}));
  }
  expect(possession.applications.map((r:any)=>[r.subdivision,r.inference,r.source.page,r.permissive])).toEqual([
    ['165.55(1)','intent',2,true],['165.55(2)','knowledge_property_was_stolen',2,true],
    ['165.55(3)','knowledge_property_was_stolen',1,true],['165.55(4)','knowledge_property_was_stolen',1,true]
  ]);
});

it('rejects swapped originals, altered page strings and even recomputed statutory hashes',()=>{
  const docs=originals();
  for(const [key,doc] of Object.entries<any>(docs)){
    expect(()=>originals((f:string)=>f===key+'.pdf'?Buffer.from('other'):read(f))).toThrow('PDF changed');
    for(let i=0;i<doc.pages.length;i++){
      const changed=structuredClone(doc);
      changed.pages[i]+=' changed';
      expect(()=>originals((f:string)=>f===key+'.json'?Buffer.from(JSON.stringify(changed,null,2)+'\n'):read(f))).toThrow('extraction changed');
    }
  }
  for(const section of ['155.00','155.05','155.15','155.25','155.30','155.40','165.40','165.55']){
    const src=laws(),s=src.find((r:any)=>r.section===section);
    s.text+=' changed';s.contentSha256=hash(s.text);
    expect(()=>compare(docs,src,prior())).toThrow('Statutory source mismatch: '+section);
  }
});

it('checks the underlying words independently of file pins and the printed order of the inferences',()=>{
  for (const [key,index] of [['fourth',2],['fourth',3],['second',2],['claim',1],['theories',2],['possession',1],['inferences',0],['inferences',1]] as const){
    const docs=originals();docs[key].pages[index]='unrelated';
    expect(()=>compare(docs,laws(),prior())).toThrow(/passage mismatch|Court sentence mismatch|Wrong permissive/);
  }
  const wrong=prior();wrong.excerpts[0].page=3;
  expect(()=>compare(originals(),laws(),wrong)).toThrow('passage mismatch');
});

it('checks both inventories, monitor baselines, same 37 holds and no approval',async()=>{
  const research=await loadResearch(),bounded=await firstPublication(research);
  expect(research.inventory.holds).toHaveLength(37);
  const profile=research.inventory.qualificationProfiles.find((p:any)=>p.name===name);
  for (const artifacts of [profile.artifacts,bounded.inventory.firstPublicationPrerequisites.artifacts]){
    for(const f of [...evidenceFiles,'review.mjs','candidate-profile.json']){
      expect(artifacts.find((a:any)=>a.path===root+f)?.sha256).toBe(hash(read(f)));
    }
  }
  for(const {inventory} of [research,bounded]){
    const held=inventory.qualificationHolds.filter((h:any)=>h.profile===name);
    expect(held.map((h:any)=>h.subdivision)).toEqual([
      '155.05(2)(c)',...['i','ii','iii','iv','v','vi','vii','viii','ix'].map(i=>'155.05(2)(e)('+i+')'),
      '155.05(2)(f)',...['i','ii','iii'].map(i=>'155.05(2)(g)('+i+')')
    ]);
    expect(held.every((h:any)=>h.id==='ny-petit-larceny' && h.reason && !h.clearsHold)).toBe(true);
    expect(inventory.counts.publicationReady).toBe(0);
    const parents=inventory.records.filter((r:any)=>r.researchQualifications?.some((q:any)=>q.profile===name));
    expect(parents.map((p:any)=>p.id).sort()).toEqual(['ny-criminal-possession-of-stolen-property','ny-petit-larceny']);
  }
  const monitor=await newYorkInventory();
  const bill=monitor.find((s:any)=>s.url===json('removal-bill.json').sourceUrl);
  expect(bill?.billBaselines).toMatchObject([{version:'A3412A',complete:true,signature:'Oct 08, 2021 signed chap.447'}]);
  expect(bill?.retainedErrors).toEqual([]);
  expect(bill?.dependents.some((r:any)=>r.id==='ny-petit-larceny')).toBe(true);
  for(const doc of Object.values<any>(originals())){
    const source=monitor.find((s:any)=>s.url===doc.sourceUrl);
    expect(source?.rawHashes).toEqual([doc.pageSha256]);
    expect(source.dependents.some((d:any)=>d.id===(doc.sourceUrl.includes('/155/')?'ny-petit-larceny':'ny-criminal-possession-of-stolen-property'))).toBe(true);
  }
},30000);

it('keeps nine separate extortion alternatives held and limits the second-degree links to three',()=>{
  const rows=build().records[0].routes.filter((r:any)=>r.role==='extortion');
  expect(rows.map((r:any)=>r.secondDegree?.candidateId??null)).toEqual([
    'ny-pen-155-40-2a','ny-pen-155-40-2b',null,null,null,null,null,'ny-pen-155-40-2c',null
  ]);
  for(const row of rows){
    expect(row.pending).toContain('No automatic petit-larceny');
    expect(row.fourthDegree).toMatchObject({candidateId:'ny-pen-155-30-6',scope:'6',statutoryGrade:'E felony'});
    expect(row.source.document).toBe('fourth');
    expect(row.claimOfRight).toBeUndefined();
    if(row.secondDegree){
      const {binding,scope,model,statutoryGrade}=row.secondDegree;
      expect(binding.text.startsWith(scope.slice(1)+' ')).toBe(true);
      expect(binding.text.match(/\([abc]\)/g)).toEqual([scope.slice(1)]);
      expect(model[2]).toMatchObject({document:'second',page:3});
      expect(statutoryGrade).toBe('C felony');
    }
  }
  expect(rows[5].binding.text).toContain('benefit of the group');
  expect(rows[8].binding.text.replace(/\s+/g,' ')).toContain('would not in itself materially benefit');
  expect(rows[7].binding.text).toContain('performing');
  expect(rows[7].secondDegree.binding.text).toContain('engaging');
});

it('attaches the removal change and limited charge defense only to (iv), checking text and signing',()=>{
  const rows=build().records[0].routes;
  const iv=rows.find((r:any)=>r.subdivision==='155.05(2)(e)(iv)');
  expect(rows.filter((r:any)=>r.amendment||r.defense)).toEqual([iv]);
  expect(iv.amendment).toMatchObject({chapter:447,signed:'2021-10-08',effective:'2021-11-07'});
  expect(iv.amendment.additions).toEqual(['OR REMOVAL PROCEEDINGS','OR HER']);
  const degrees=read('../new-york-property-degrees/candidate-review.json');
  expect(build().degreeResearchSha256).toBe(hash(degrees));
  expect(()=>compare(originals(),laws(),prior(),Buffer.concat([degrees,Buffer.from(' ') ]))).toThrow('Property degree research changed');
  expect(iv.defense.section).toBe('155.15(2)');
  expect(iv.defense.binding.text.replace(/\s+/g,' ')).toMatch(/reasonably believed.*sole purpose.*reasonable action/);
  const bill=json('removal-bill.json');
  expect(()=>removalChange(bill,{text:iv.binding.text.replace('removal','other')})).toThrow('clause mismatch');
  const signatureRowHtml=bill.signatureRowHtml.replace('Oct 08','Oct 09');
  expect(()=>removalChange({...bill,signatureRowHtml,signatureRowSha256:hash(signatureRowHtml)},iv.binding)).toThrow('identity mismatch');
});
