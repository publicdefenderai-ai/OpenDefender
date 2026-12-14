import {beforeAll,describe,expect,it} from 'vitest';
import {resolveGuidanceCharge} from '../shared/guidance-charge-resolution';
// @ts-ignore Offline ESM inventory
import {compare,loadInputs} from '../scripts/data-review/new-york-identity-review/review.mjs';

const original=[
  'ny-alcohol-in-park','ny-computer-fraud','ny-conspiracy','ny-curfew-violation','ny-fake-id','ny-forgery',
  'ny-harassment-stalking','ny-insurance-fraud','ny-money-laundering','ny-possession-of-prohibited-weapon',
  'ny-recidivist-enhancement','ny-solicitation','ny-theft-by-receiving','ny-trespass-after-warning'
];
const additional=['ny-aggravated-assault','ny-assault-with-deadly-weapon','ny-dui-third-offense','ny-sexual-exploitation-of-minor'];
const placeholders=['ny-conspiracy','ny-money-laundering','ny-recidivist-enhancement'];
let input:any, report:any;
const row=(id:string)=>report.rows.find((r:any)=>r.id===id);
const record=(x:any,id:string)=>x.manifest.catalogRecords.find((r:any)=>r.chargeId===id);
const exact=(x:any,id:string)=>x.research.inventory.records.find((r:any)=>r.id===id);
const modify=(edit:(x:any)=>void)=>()=>{
  const x=structuredClone(input);
  edit(x);
  compare(x);
};

beforeAll(async()=>{input=await loadInputs();report=compare(input);});
describe('NY identity comparison',()=>{
  it('accounts for the catalog, all overlays and original dispositions without giving publication permission',()=>{
    expect(report.counts).toMatchObject({catalog:121,overlays:130,overlayOnly:9,historicalConflicts:14,sectionConflicts:18,
      referenceOnly:2,manifestReselections:30,additionalSharedHolds:9,exactCandidates:4,publicationReady:0});
    expect(report.rows.filter((r:any)=>r.historicalMismatch).map((r:any)=>r.id)).toEqual(original);
    expect(report.sectionConflicts).toEqual([...original,...additional].sort());
    expect(report.rows.filter((r:any)=>r.placeholderHold).map((r:any)=>r.id)).toEqual(placeholders);
    for(const id of placeholders)expect(row(id)).toMatchObject({requiresReselection:true,exactCandidate:null});
    for(const r of [...report.rows,...report.overlayOnly]){
      expect(r.publicationReady).toBe(false);
      expect(r.automaticReplacement).toBeNull();
    }
    expect(report.holds).toEqual(input.research.inventory.holds);
    expect(report.qualificationHolds).toEqual(input.research.inventory.qualificationHolds);
    expect(report.research.map((r:any)=>r.id).sort()).toEqual(input.research.inventory.records.map((r:any)=>r.id).sort());
  });
  it('preserves exact conduct and grade and does not reduce either multi-branch identity',()=>{
    const ids=report.rows.filter((r:any)=>r.exactCandidate).map((r:any)=>r.id);
    expect(ids).toEqual(['ny-criminal-possession-of-stolen-property','ny-petit-larceny','ny-trespass-after-warning','ny-vandalism']);
    for(const id of ids){
      const r=row(id).exactCandidate;
      expect(r.id).toBe(id);
      expect(r.bindings.map((b:any)=>b.role)).toEqual(['conduct','grading']);
      expect(r.publicationReady).toBe(false);
    }
    expect(row('ny-vandalism').exactCandidate.applications.map((a:any)=>a.branch).sort()).toEqual(['(1)','(2)','(3)','(4)']);
    const t=row('ny-trespass-after-warning').exactCandidate;
    expect(t.applications.map((a:any)=>a.branch).sort()).toEqual(['(a)','(b)/day-camp-posted','(b)/overnight-camp-posted','(b)/school-posted',
      '(c)/school-city-request','(d)/school-outside-city-request','(e)','(f)','(g)']);
    expect(t.proposedOverlay).toMatchObject({status:'candidate_only_not_runtime',citation:'N.Y. Penal Law § 140.10',replacesCitation:'N.Y. Penal Law § 140.05'});
    expect(row('ny-trespass-after-warning').sectionOverlapOnly.overlay).toEqual(['ny-pen-140-05-whole']);
  });
  it('never converts a title, a single section overlap, another statute or a grading provision into an exact match',()=>{
    expect(row('ny-theft-by-receiving').sectionOverlapOnly.overlay).toEqual(['ny-criminal-possession-of-stolen-property']);
    expect(row('ny-theft-by-receiving').exactCandidate).toBeNull();
    expect(row('ny-assault-in-the-second-degree').sectionOverlapOnly.manifest.length).toBeGreaterThan(1);
    expect(row('ny-assault-in-the-second-degree').exactCandidate).toBeNull();
    expect(row('ny-felony-murder').comparison).toBe('same_section_scope_unreviewed');
    expect(row('ny-felony-murder').provisions.map((p:any)=>[p.supportRole,p.subdivision])).toEqual([['offense','125.25(3)'],['grading',null]]);
    expect(row('ny-assault-with-deadly-weapon').provisions[0].subdivision).toBe('120.10(1)');
  });
  it.each([
    ['ny-curfew-violation','722','10-222','NY:FCT:712'],
    ['ny-alcohol-in-park','10-125','10-125','NY:ABC:106']
  ])('requires local source evidence for %s even when a code or hash appears to match',(id,code,section,overlay)=>{
    const r=row(id);
    expect(r).toMatchObject({catalogCode:code,manifestKeys:['NY:NYC:'+section],overlayKeys:[overlay],referenceOnly:true,
      exactCandidate:null,confidence:'needs_review',publicationReady:false});
    expect(r.provisions[0].hashBasis).toBe('reference_metadata');
    expect(r.sectionOverlapOnly).toEqual({manifest:[],overlay:[]});
    expect(modify(x=>{record(x,id).provisions[0].hashBasis='source_content';})).toThrow('metadata-only boundary');
    expect(modify(x=>{record(x,id).provisions[0].metadata.catalogCode=section+'-other';})).toThrow('metadata-only boundary');
    expect(modify(x=>{record(x,id).provisions[0].contentHash=record(x,'ny-petit-larceny').provisions[0].contentHash;})).toThrow('reference metadata');
  });
  it('detects missing or duplicated catalog rows, unsafe visibility and detached holds',()=>{
    expect(modify(x=>x.raw.pop())).toThrow('identity set');
    expect(modify(x=>x.raw.push(x.raw[0]))).toThrow('duplicate');
    expect(modify(x=>x.overlays.push(x.overlays[0]))).toThrow('duplicate');
    expect(modify(x=>x.held.splice(x.held.indexOf('ny-minor-in-possession'),1))).toThrow('hold differs');
    expect(modify(x=>x.held.splice(x.held.indexOf('ny-drug-trafficking'),1))).toThrow('historical reselection');
    expect(modify(x=>x.research.inventory.qualificationHolds.pop())).toThrow('supplemental hold');
    expect(modify(x=>x.research.inventory.holds.pop())).toThrow('readiness boundary');
    expect(modify(x=>{x.visible.find((v:any)=>v.id==='ny-aggravated-assault').link='wrong';})).toThrow('instruction exposed');
    expect(modify(x=>{x.overlays.find((v:any)=>v.id==='ny-aggravated-assault').confidence='high';})).toThrow('instruction exposed');
  });
  it('rejects drifting exact scope, swapped sources, missing subdivisions and borrowed identifiers',()=>{
    expect(modify(x=>{exact(x,'ny-vandalism').scope='1';})).toThrow('exact-ID application');
    expect(modify(x=>{x.first.records[0].bindings[0].start++;})).toThrow('source span');
    expect(modify(x=>{
      const a=exact(x,'ny-trespass-after-warning').researchQualifications;
      a.splice(a.findIndex((q:any)=>q.qualification.scope==='school-posted'),1);
    })).toThrow('subdivision coverage');
    expect(modify(x=>{exact(x,'ny-petit-larceny').id='ny-petty-theft';})).toThrow('candidate set');
    expect(modify(x=>{exact(x,'ny-petit-larceny').lawId='NYC';})).toThrow('source identity');
    expect(modify(x=>{record(x,'ny-vandalism').provisions[0].content+=' changed';})).toThrow('source text');
    expect(modify(x=>{record(x,'ny-conspiracy').disposition='retain';})).toThrow('reselection status');
  });
});

describe('NY saved guidance without a jurisdiction',()=>{
  it.each(['120.10','125.25','1192','265.01','240.20','240.35','165.15','1801','405'])('does not select a first match for %s',(code)=>{
    const answer={code,name:'Saved label',classification:'misdemeanor'};
    expect(resolveGuidanceCharge(answer)).toBeUndefined();
    expect(resolveGuidanceCharge(answer,'  ')).toBeUndefined();
  });
  it('preserves unique and exact identities while refusing an explicit state conflict',()=>{
    const saved={code:'155.25',name:'Petit Larceny',classification:'misdemeanor'};
    expect(resolveGuidanceCharge(saved)?.id).toBe('ny-petit-larceny');
    const exact={...saved,id:'ny-assault-in-the-first-degree',code:'120.10'};
    expect(resolveGuidanceCharge(exact)?.id).toBe(exact.id);
    expect(resolveGuidanceCharge(exact,'New York')?.id).toBe(exact.id);
    expect(resolveGuidanceCharge(exact,'TX')).toBeUndefined();
    expect(resolveGuidanceCharge({...saved,id:'oh-criminal-trespass'},'NY')).toBeUndefined();
  });
});
