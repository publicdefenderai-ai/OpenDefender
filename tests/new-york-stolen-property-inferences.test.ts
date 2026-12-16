import {expect, it} from 'vitest';
import {readFileSync} from 'node:fs';
import {build, verifyAdditionalPages} from '../scripts/data-review/new-york-stolen-property-inferences/review.mjs';
import {loadResearch,hash} from '../scripts/data-review/new-york-readiness/review.mjs';
import {firstPublication} from '../scripts/data-review/new-york-readiness/first-publication.mjs';
import {newYorkInventory} from '../scripts/source-monitor/ny-tx-inventory.mjs';

const name='new-york-stolen-property-inferences';
const root='scripts/data-review/'+name+'/';
const id='ny-criminal-possession-of-stolen-property';
const read=(file:string)=>JSON.parse(readFileSync(root+file,'utf8'));

it('keeps one intent and three knowledge inferences on the same fifth-degree parent',()=>{
  const p=build();
  expect(p).toEqual(read('candidate-profile.json'));
  expect(p.records.map((r:any)=>[r.subdivision,r.inference,r.instruction.page,r.instruction.footnote])).toEqual([
    ['(1)','intent',2,6], ['(2)','knowledge_property_was_stolen',2,3],
    ['(3)','knowledge_property_was_stolen',1,2], ['(4)','knowledge_property_was_stolen',1,1]
  ]);
  const statute=JSON.parse(readFileSync('scripts/data-review/new-york-first-pass/candidate-sources.json','utf8'))
    .find((r:any)=>r.sourceKey==='ny:PEN:165.55');
  const paragraphs=statute.text.split('\n\n').slice(1);
  for(const [i,r] of p.records.entries()){
    expect(r).toMatchObject({id,section:'165.40',permissive:true,requiresPredicateProofBeyondReasonableDoubt:true,
      publicationReady:false,clearsHold:false,instruction:{rawDocumentRetained:false}});
    expect(r.bindings.map((b:any)=>b.sourceKey)).toEqual(['ny:PEN:165.40','ny:PEN:165.55',...(i===1?['ny:GBS:52']:[])]);
    expect(r.bindings[1].text).toBe(paragraphs[i].trim());
    expect(r.bindings[1].contentSha256).toBe(hash(statute.text));
    expect(r.condition).toContain(['Knowing possession','reasonable inquiry','two or more stolen','at least three'][i]);
  }
  expect(p.records[3].condition).toContain('issuer or its agent');
  expect(p.records[3].condition).toContain('stolen or forged credit card');
  expect(p.records[1].bindings[2].text).toContain('(3) designated');
  expect(()=>verifyAdditionalPages(['missing'])).toThrow('two court pages');
  expect(()=>verifyAdditionalPages(['',''])).toThrow('Court sentence mismatch');
});

it('requires the broker source in the broad and bounded comparisons without changing any charge or hold',async()=>{
  const research=await loadResearch();
  const bounded=await firstPublication(research);
  for(const view of [research,bounded]){
    const profile=view.inventory.qualificationProfiles.find((item:any)=>item.name===name);
    expect(profile?.remainingRequirements).toEqual(build().remainingRequirements);
    for(const requirement of ['Higher degrees','offense-date applicability','independent application review','authority API comparison','language review','integration']){
      expect(profile.remainingRequirements.join(' ')).toContain(requirement);
    }
    const rows=view.inventory.records.filter((r:any)=>r.researchQualifications?.some((q:any)=>q.profile===name));
    expect(rows.map((r:any)=>r.id)).toEqual([id]);
    expect(rows[0].researchQualifications.filter((q:any)=>q.profile===name)).toHaveLength(4);
    expect(view.inventory.counts.publicationReady).toBe(0);
    expect(view.sources.filter((s:any)=>s.sourceKey==='ny:GBS:52')).toHaveLength(1);
  }
  expect(research.inventory.holds).toHaveLength(37);
  expect(bounded.inventory.qualificationHolds).toEqual(research.inventory.qualificationHolds);
  const artifacts=bounded.inventory.firstPublicationPrerequisites.artifacts;
  for(const file of ['review.mjs','candidate-sources.json','comparison.json','instruction-checks.json','candidate-profile.json']){
    expect(artifacts).toContainEqual(expect.objectContaining({path:root+file,sha256:hash(readFileSync(root+file))}));
  }
  const faulty=structuredClone(research);
  faulty.sources=faulty.sources.filter((s:any)=>s.sourceKey!=='ny:GBS:52');
  await expect(firstPublication(faulty)).rejects.toThrow('Missing bounded comparison dependency');
},30000);

it('routes the definition and the separate instruction to the fifth-degree identity in the disabled monitor',async()=>{
  const sources=await newYorkInventory();
  for(const key of ['ny:GBS:52','NY:document:https://www.nycourts.gov/judges/cji/2-PenalLaw/165/AC.CPSP.Presumptions.pdf']){
    const hits=sources.filter((s:any)=>s.id===key);
    expect(hits.flatMap((s:any)=>s.dependents)).toContainEqual(expect.objectContaining({id,packet:name}));
  }
},30000);
