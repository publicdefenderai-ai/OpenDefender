/** Offline only. Compare independent snapshots by ID. Never derive a replacement charge. */
import fs from 'node:fs';
import {fileURLToPath} from 'node:url';
import {CHARGE_CITATIONS} from '../../../shared/criminal-charge-citations.ts';
import {
  criminalCharges, NY_CHARGE_IDS_REQUIRING_RESELECTION, getChargeById, normalizeChargeId,
  getVerifiedCitation, getVerifiedSourceUrl, getInstructionRef, getInstructionUrl, getInstructionPaywall
} from '../../../shared/criminal-charges.ts';
import {citationKeys, trainingOverlays, buildOverlayInventory} from '../new-york-first-pass/overlay-inventory.mjs';
import {loadResearch,hash} from '../new-york-readiness/review.mjs';
import {mappedPenalRecords} from '../new-york-scope-inventory/review.mjs';

const read = file => JSON.parse(fs.readFileSync(new URL(file,import.meta.url)));
const digest = v => hash(JSON.stringify(v));
const same = (a,b) => JSON.stringify(a)===JSON.stringify(b);
const unique = entries => [...new Set(entries)].sort();
const index = (rows,key='id') => {
  const byId = new Map(rows.map(r=>[r[key],r]));
  if (byId.size !== rows.length || rows.some(r=>!r[key])) throw Error('Missing or duplicate NY identity');
  return byId;
};
const expectedApplications = new Map([
  ['ny-petit-larceny',['155.25',[]]],
  ['ny-criminal-possession-of-stolen-property',['165.40',[]]],
  ['ny-vandalism',['145.00',['(1)','(2)','(3)','(4)']]],
  ['ny-trespass-after-warning',['140.10',['(a)','(b)/school-posted','(b)/day-camp-posted',
    '(b)/overnight-camp-posted','(c)/school-city-request','(d)/school-outside-city-request','(e)','(f)','(g)']]]
]);
const local = new Map([['ny-alcohol-in-park',['10-125','10-125']],['ny-curfew-violation',['722','10-222']]]);
const placeholders = ['ny-conspiracy','ny-money-laundering','ny-recidivist-enhancement'];

export async function loadInputs() {
  const raw = criminalCharges.filter(c=>c.jurisdiction==='NY' || c.id.startsWith('ny-'));
  return {
    raw:raw.map(({id,jurisdiction,name,code,category})=>({id,jurisdiction,name,code,category})),
    overlays:Object.entries(CHARGE_CITATIONS).filter(([id])=>id.startsWith('ny-')).map(([id,v])=>({id,...v})),
    held:[...NY_CHARGE_IDS_REQUIRING_RESELECTION],
    visible:raw.map(c=>({id:c.id,normalized:normalizeChargeId(c.id),resolved:getChargeById(c.id)?.id??null,
      citation:getVerifiedCitation(c),source:getVerifiedSourceUrl(c),instruction:getInstructionRef(c),
      link:getInstructionUrl(c),paywall:getInstructionPaywall(c)})),
    ledger:read('../../../docs/state-completion/new-york.json').catalog.rows,
    baseline:read('../new-york-first-pass/baseline.json'),
    training:read('../new-york-first-pass/overlay-baseline.json'),
    manifest:read('../output/ny-source-manifest.json'),
    first:read('../new-york-first-pass/candidate-review.json'),
    research:await loadResearch()
  };
}

function checkProvision(record,baseline) {
  const {chargeId:id,provisions}=record;
  if (local.has(id)) {
    const [code,section]=local.get(id), p=provisions[0];
    if (record.catalogCode!==code || record.apiStatus!=='local_ordinance' || provisions.length!==1 ||
        p.lawId!=='NYC' || p.section!==section || p.sourceKey!=='ny:NYC:'+section ||
        p.content!==null || p.hashBasis!=='reference_metadata' || p.retrievedAt!==null ||
        p.effectiveDateStart!==null || p.effectiveDateEnd!==null || p.metadata.chargeId!==id ||
        p.metadata.catalogCode!==code) throw Error('NYC metadata-only boundary changed');
    const {fingerprint,manifestImportedAt,...reference}=p.metadata;
    if (digest(reference)!==p.contentHash) throw Error('NYC reference metadata changed');
  } else {
    for (const p of provisions) {
      if (!p.content || p.hashBasis!=='source_content' || digest(p.content)!==p.contentHash) throw Error('NY source text changed');
    }
  }
  if (provisions.length!==baseline.provisions.length || baseline.provisions.some((p,i)=>
      Object.keys(p).some(k=>p[k]!==provisions[i][k]))) throw Error('Manifest provision identity changed');
  const expected=placeholders.includes(id)?'require_exact_reselection':baseline.disposition;
  if (record.disposition!==expected) throw Error('Manifest reselection status changed');
  return provisions.map(({sourceKey,lawId,section,subdivision,supportRole,hashBasis,contentHash})=>
    ({sourceKey,lawId,section,subdivision,supportRole,hashBasis,contentHash}));
}

function exactCandidate(row,first,research) {
  const expected=expectedApplications.get(row.id);
  const r=first.get(row.id);
  if (!expected || !r || row.packet!=='new-york-first-pass' || row.section!==expected[0] ||
      row.section!==r.section || row.scope!==r.scope || row.publicationStatus!==r.publicationStatus ||
      row.readiness!=='not_publication_ready') throw Error('Unreviewed exact-ID application');
  const key='ny:PEN:'+row.section;
  const source=research.sources.find(s=>s.sourceKey===key);
  const versions=source?.versions.filter(v=>v.occurrences.some(o=>o.packet===row.packet));
  if (versions?.length!==1 || hash(versions[0].text)!==versions[0].contentSha256) throw Error('Unverified exact-ID source');
  const v=versions[0];
  const span=b=>{
    if (b.sourceKey!==key || b.contentSha256!==v.contentSha256 ||
        !Number.isInteger(b.start) || !Number.isInteger(b.end) || b.start<0 || b.start>=b.end ||
        b.end>v.text.length || b.text!==v.text.slice(b.start,b.end)) throw Error('Exact-ID source span changed');
    return {start:b.start,end:b.end,textSha256:hash(b.text)};
  };
  const primary=r.bindings.filter(b=>b.sourceKey===key);
  if (!same(primary.map(b=>b.role),['conduct','grading'])) throw Error('Missing exact-ID conduct or grading');
  const applications=row.researchQualifications.filter(q=>q.kind==='instruction_qualifications').map(q=>{
    const a=q.qualification;
    const marker=row.section==='145.00'?a.subdivision.slice(1,-1)+'.':a.subdivision;
    if (q.publicationReady!==false || (a.publicationReady!==undefined && a.publicationReady!==false) || a.section!==row.section ||
        a.id!==row.id || !a.statutoryEvidence.text.startsWith(marker+' ')) throw Error('Wrong qualification identity');
    return {branch:[a.subdivision,a.scope].filter(Boolean).join('/'),status:a.status,
      profile:q.profile,span:span(a.statutoryEvidence)};
  });
  if (!same(applications.map(a=>a.branch).sort(),[...expected[1]].sort())) throw Error('Incomplete exact-ID subdivision coverage');
  return {id:row.id,scope:row.scope,sourceKey:key,sourceUrl:source.sourceUrl,contentSha256:v.contentSha256,
    bindings:primary.map(b=>({role:b.role,...span(b)})),applications,publicationReady:false,
    proposedOverlay:r.proposedCitationOverlay??null};
}

// Section overlap is a review lead only. Never use a catalog code, title, hash or
// overlay to select a candidate, even if there is just one row for that provision.
export function compare({raw,overlays,held,visible,ledger,baseline,training,manifest,first,research}) {
  const catalog=index(raw), prior=index(baseline.rows), recorded=index(ledger), authority=index(manifest.catalogRecords,'chargeId');
  const citations=index(overlays), observations=index(visible), ids=unique([...prior.keys()]);
  if (ids.length!==121 || [catalog,recorded,authority,observations].some(map=>!same(unique([...map.keys()]),ids)))
    throw Error('NY catalog identity set changed');
  if (held.length!==new Set(held).size) throw Error('Duplicate NY reselection ID');
  const historical=buildOverlayInventory(training,baseline);
  if (!same(first.citationOverlayInventory,historical)) throw Error('Historical training inventory changed');
  const priorConflicts=historical.rows.filter(r=>r.sectionStatus==='section_identity_mismatch').map(r=>r.id);
  const currentTraining=trainingOverlays(Object.fromEntries(citations));
  if (!same(currentTraining,training.map(r=>priorConflicts.includes(r.id)?{...r,confidence:'needs_review'}:r)))
    throw Error('NY training overlay drift');
  const initial=index(first.records), candidates=index(research.inventory.records);
  const linked=unique([...candidates.keys()].filter(id=>catalog.has(id)));
  if (!same(linked,unique([...expectedApplications.keys()])) || !same(linked,unique([...initial.keys()])))
    throw Error('Exact-ID candidate set changed');
  const sourceRows=new Map();
  for (const s of research.inventory.sources.filter(s=>s.lawId==='PEN')) {
    for (const row of mappedPenalRecords(research,s.section)) {
      if (sourceRows.has(row.id) || !row.scope || row.readiness!=='not_publication_ready') throw Error('Ambiguous NY research identity');
      sourceRows.set(row.id,{id:row.id,packet:row.packet,scope:row.scope,sourceKey:s.sourceKey,
        ...(row.ground?{ground:row.ground}:{}),publicationReady:false});
    }
  }
  if (sourceRows.size!==candidates.size) throw Error('NY research lacks source identity');
  const allHolds=research.inventory.holds, supplemental=research.inventory.qualificationHolds;
  if (research.inventory.counts.publicationReady!==0 || allHolds.length!==research.inventory.counts.heldApplications ||
      supplemental.some(h=>h.clearsHold!==false)) throw Error('NY readiness boundary changed');
  // The qualification collector has two independent kinds of holds. Compare its
  // flattened output to the replayed profiles rather than freezing a statewide count.
  const holdIdentity=h=>JSON.stringify([h.profile,h.id,h.section,h.scope,h.status]);
  const profileHolds=research.inventory.qualificationProfiles.flatMap(profile=>[
    ...profile.holds.map(h=>({...h,profile:profile.name})),
    ...research.inventory.records.flatMap(r=>(r.researchQualifications??[])
      .filter(q=>q.profile===profile.name && q.qualification.status?.includes('hold'))
      .map(q=>({...q.qualification,profile:profile.name})))
  ]);
  if (!same(profileHolds.map(holdIdentity).sort(),supplemental.map(holdIdentity).sort())) throw Error('NY supplemental hold drift');
  const compareSection=keys=>[...sourceRows.values()].filter(x=>keys.includes(x.sourceKey.toUpperCase())).map(x=>x.id);
  const rows=ids.map(id=>{
    const c=catalog.get(id),base=prior.get(id),m=authority.get(id),o=citations.get(id),live=observations.get(id);
    if (c.jurisdiction!=='NY' || !o || [base,m].some(r=>r.catalogLabel!==c.name || r.catalogCode!==c.code || r.catalogCategory!==c.category) ||
        !same(recorded.get(id),{id,name:c.name,code:c.code,category:c.category})) throw Error('NY catalog fields changed');
    const provisions=checkProvision(m,base);
    const reselection=m.disposition==='require_exact_reselection';
    if (reselection!==held.includes(id) || live.normalized!==id || live.resolved!==(reselection?null:id))
      throw Error('NY shared identity or hold differs from manifest');
    const manifestKeys=unique(provisions.map(p=>('ny:'+p.lawId+':'+p.section).toUpperCase()));
    const overlayKeys=unique(citationKeys(o.citation).map(k=>k.toUpperCase()));
    const mismatch=manifestKeys.length>0 && !same(manifestKeys,overlayKeys);
    const exposed=[live.citation,live.source,live.instruction,live.link,live.paywall].some(v=>v!==null);
    if ((mismatch && o.confidence!=='needs_review') || ((mismatch || reselection || o.confidence==='needs_review') && exposed))
      throw Error('Disputed NY citation or instruction exposed');
    const exact=candidates.has(id)?exactCandidate(candidates.get(id),initial,research):null;
    if (exact && (reselection || local.has(id) || !manifestKeys.includes(exact.sourceKey.toUpperCase()))) throw Error('Exact candidate lacks matching authority identity');
    return {id,name:c.name,catalogCode:c.code,category:c.category,manifestDisposition:m.disposition,provisions,
      requiresReselection:reselection,placeholderHold:placeholders.includes(id),referenceOnly:local.has(id),
      citation:o.citation,confidence:o.confidence,overlayKeys,manifestKeys,
      comparison:!manifestKeys.length?'no_retained_provision':mismatch?'section_conflict':'same_section_scope_unreviewed',
      historicalMismatch:priorConflicts.includes(id),exactCandidate:exact,
      sectionOverlapOnly:{manifest:compareSection(manifestKeys),overlay:compareSection(overlayKeys)},
      publicationReady:false,automaticReplacement:null};
  });
  if (digest(baseline)!=='5c3bd5a203c7bced0d97950a361756ba48b943454914f9c5443fb8637c7b3e73' ||
      digest(manifest)!=='2811a3086eaea3cd0240284419a6e41d3616f6ce4e34ba4cfa430d35c109f378') throw Error('Reviewed NY baseline or manifest changed');
  const overlayIdentity=overlays.map(({id,citation,sourceUrl,instructionRef,instructionUrl})=>({id,citation,sourceUrl,instructionRef,instructionUrl})).sort((a,b)=>a.id<b.id?-1:a.id>b.id?1:0);
  if (digest(overlayIdentity)!=='38920c92a653ce620874e09e6e49757d7c08b1adfb2484e6fc62cc75bf801be2') throw Error('Reviewed NY overlay identity changed');
  const extras=overlayIdentity.filter(o=>!catalog.has(o.id)).map(o=>({...o,publicationReady:false,automaticReplacement:null}));
  const retired=held.filter(id=>!catalog.has(id)).sort();
  if (digest(retired)!=='f515b0c63d0ca1fdcc4eb7b6f311deaa78521bd105dd35cc43d3d826b7df92bd') throw Error('NY historical reselection IDs changed');
  if (digest(first)!=='4f2ab35752acc37ec77f96eb3c03a425515bcb155ab1114171d3721fa2354cbb') throw Error('NY first-pass packet changed');
  const conflicts=rows.filter(r=>r.comparison==='section_conflict');
  return {status:'offline_identity_comparison_only',publicationReady:false,
    counts:{catalog:rows.length,overlays:overlays.length,overlayOnly:extras.length,historicalConflicts:priorConflicts.length,
      sectionConflicts:conflicts.length,referenceOnly:rows.filter(r=>r.referenceOnly).length,
      manifestReselections:rows.filter(r=>r.requiresReselection).length,additionalSharedHolds:retired.length,
      exactCandidates:linked.length,researchMappings:candidates.size,heldApplications:allHolds.length,
      qualificationHolds:supplemental.length,publicationReady:0},
    rows,overlayOnly:extras,additionalSharedHolds:retired,research:[...sourceRows.values()],
    holds:allHolds,qualificationHolds:supplemental,sectionConflicts:conflicts.map(r=>r.id)};
}
if (process.argv[1]===fileURLToPath(import.meta.url)) {
  const mode=process.argv[2];
  if (process.argv.length!==3 || !['--report','--check'].includes(mode)) throw Error('Use --report or --check');
  const result=compare(await loadInputs());
  console.log(JSON.stringify(mode==='--check'?result.counts:result,null,2));
}
