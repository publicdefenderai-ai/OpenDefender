/** Read retained evidence only. No importer, database, receipt or runtime writes. */
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {createHash} from 'node:crypto';
import {expandTexasManifest} from '../../server/data/texas-manifest-format.ts';
import {loadResearch} from '../data-review/new-york-readiness/review.mjs';
import {isSenateBillPage,isAssemblyBillPage,retainedBillBaseline,normalizeBillText} from './ny-bill-compare.mjs';
import {parseAnchor} from '../data-review/new-york-scope-inventory/review.mjs';
export const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
export const hash = value => createHash('sha256').update(value).digest('hex');
const read = file => JSON.parse(fs.readFileSync(path.join(root, file), 'utf8'));
const unique = items => [...new Map(items.map(x => [JSON.stringify(x), x])).values()];
export function walk(value, visit, inheritedUrl) {
  if (!value || typeof value !== 'object') return;
  if (!Array.isArray(value)) visit(value,{inheritedUrl});
  const ownUrl=value.sourceUrl??value.url;
  for (const child of Object.values(value)) walk(child, visit,typeof ownUrl==='string'?ownUrl:inheritedUrl);
}
export function mergeSources(items) {
  const sources = new Map();
  for (const item of items) {
    const previous = sources.get(item.id);
    if (previous && ['state','kind','url','code','section'].some(k => previous[k] !== item[k])) throw Error('Conflicting source identity');
    if (!previous) sources.set(item.id, {...item, versions: [], dependents: [], artifacts: [], rawHashes: [], billBaselines: [], billReferences: [], retainedErrors: []});
    const s = sources.get(item.id);
    if ((item.rawHashes ?? []).some(h => !/^[a-f0-9]{64}$/.test(h))) throw Error('Invalid retained raw-document hash');
    for (const v of item.versions ?? []) {
      if (typeof v.text !== 'string' || hash(v.text) !== v.sha256) throw Error('Retained source hash mismatch');
    }
    for (const field of ['versions','dependents','artifacts','rawHashes','billBaselines','billReferences','retainedErrors']) s[field] = unique([...s[field], ...(item[field] ?? [])]);
  }
  // A bound excerpt carries its parent's hash, not the hash of the excerpt.
  // Resolve it against the independently validated full baseline after collection.
  for(const s of sources.values())for(const ref of s.billReferences){
    if(!s.billBaselines.some(b=>b.sha256===ref.contentSha256&&normalizeBillText(b.text).includes(normalizeBillText(ref.text)))){
      s.retainedErrors=unique([...s.retainedErrors,{artifact:ref.artifact,recordSha256:ref.recordSha256,code:'unresolved_retained_bill_reference'}]);
    }
  }
  return [...sources.values()].sort((a,b) => a.id.localeCompare(b.id));
}
function references(row, packet, id = row.candidateId ?? row.id ?? null) {
  const found = [];
  walk(row, v => { if (typeof v.sourceKey === 'string') found.push({key: v.sourceKey, dependent: {
    id, packet, scope: row.scope ?? row.subdivision ?? row.publisherSubdivision ?? null, role: v.role ?? 'research_dependency',
    binding: 'retained_reference', start: Number.isInteger(v.start) ? v.start : null, end: Number.isInteger(v.end) ? v.end : null,
  }}); });
  return found;
}
// Auxiliary evidence is independently quarantined. Canonical research replay remains
// strict, while one malformed bill record cannot discard unrelated NY observations.
export function newYorkAuxiliaryRecord(record,artifact,{inheritedUrl}={}){
  const hasOwnUrl=Object.hasOwn(record,'sourceUrl')||Object.hasOwn(record,'url');
  const billText=typeof record.text==='string'&&/^STATEOFNEWYORK/.test(record.text.trim().slice(0,90).replace(/\s+/g,''));
  // Version objects inherit their enclosing record's identity. Unrelated nested
  // objects do not become independent document sources merely through ancestry.
  const url=hasOwnUrl?(record.sourceUrl??record.url):billText?inheritedUrl:undefined;
  if(typeof url!=='string'||!/^https?:/.test(url)){
    if(typeof record.text!=='string'||!/^STATEOFNEWYORK/.test(record.text.trim().slice(0,90).replace(/\s+/g,'')))return null;
    const recordSha256=hash(JSON.stringify(record));
    return {id:`NY:invalid-bill:${recordSha256}`,state:'NY',kind:'ny-bill',url:typeof url==='string'?url:null,artifacts:[artifact],billBaselines:[],rawHashes:[],dependents:[],
      retainedErrors:[{artifact,recordSha256,code:'retained_auxiliary_evidence_invalid'}]};
  }
  if(url.includes('/legislation/laws/'))return null;
  const item={id:`NY:document:${url}`,state:'NY',kind:'document',url,artifacts:[artifact],billBaselines:[],billReferences:[],rawHashes:[],retainedErrors:[],dependents:[]};
  try{
    const bill=isSenateBillPage(url)||isAssemblyBillPage(url);if(bill)item.kind='ny-bill';
    const raw=record.rawDocumentRetained===false?null:record.pageSha256??null;
    if(raw!==null&&!/^[a-f0-9]{64}$/.test(raw))throw Error('Invalid retained document hash');
    const reference=bill&&!billText&&typeof record.section==='string'&&typeof record.text==='string'&&record.text.trim()&&record.contentSha256;
    if(reference){
      if(!/^[a-f0-9]{64}$/.test(record.contentSha256))throw Error('Invalid bill reference hash');
      item.billReferences.push({artifact,recordSha256:hash(JSON.stringify(record)),contentSha256:record.contentSha256,text:record.text,section:record.section});
    }
    const baseline=bill&&!reference?retainedBillBaseline(hasOwnUrl?record:{...record,sourceUrl:url}):null;
    if(baseline)item.billBaselines.push(baseline);if(raw)item.rawHashes.push(raw);
  }catch{
    item.rawHashes=[];item.billBaselines=[];
    item.retainedErrors.push({artifact,recordSha256:hash(JSON.stringify(record)),code:'retained_auxiliary_evidence_invalid'});
  }
  return item;
}
export async function newYorkInventory() {
  // Reuse the full research replay and its deduplicated, conflict-preserving inventory.
  const research = await loadResearch();
  const items = [];
  for (const s of research.sources) items.push({id:s.sourceKey, state:'NY',kind:'ny-statute',url:s.sourceUrl,
    code:s.lawId,section:s.section,versions:s.versions.flatMap(v => v.officialTitles.map(title => ({text:v.text,title,sha256:v.contentSha256}))),
    artifacts:unique(s.versions.flatMap(v => v.occurrences.map(o => `scripts/data-review/${o.packet}/candidate-sources.json`))), dependents:[]});
  const dirs = fs.readdirSync(path.join(root,'scripts/data-review')).filter(n => /^new-york-[a-z-]+$/.test(n));
  for (const dir of dirs) {
    const directory = `scripts/data-review/${dir}`;
    const files = fs.readdirSync(path.join(root,directory)).filter(n => n.endsWith('.json') && !['baseline.json','overlay-baseline.json','navigation.json','candidate-scope.json','overlay-inventory.json'].includes(n));
    const packetSources = [], refs = [], allRows = [], auxiliary = [];
    for (const file of files) {
      const artifact = `${directory}/${file}`, value = read(artifact);
      walk(value, (v,context) => {
        if (typeof v.sourceKey === 'string' && /^ny:[A-Z]+:[0-9]/.test(v.sourceKey) && typeof v.sourceUrl === 'string' && typeof v.text === 'string' && v.contentSha256 && v.start === undefined) {
          const [,code,section] = v.sourceKey.split(':');
          if (v.sourceUrl !== `https://www.nysenate.gov/legislation/laws/${code}/${section}`) throw Error('NY retained URL identity mismatch');
          packetSources.push({id:v.sourceKey,state:'NY',kind:'ny-statute',url:v.sourceUrl,code,section,
            versions:[{text:v.text,title:v.officialTitle ?? v.title ?? '',sha256:v.contentSha256}],artifacts:[artifact]});
        }
        if ((v.candidateId || (typeof v.id==='string' && v.id.startsWith('ny-'))) && (v.scope || v.subdivision || v.publisherSubdivision || v.bindings)) {
          allRows.push({id:v.candidateId ?? v.id,packet:dir,scope:v.scope ?? v.subdivision ?? v.publisherSubdivision ?? null,role:'packet_dependency',binding:'conservative_packet_association'});
          refs.push(...references(v,dir));
        }
        const auxiliaryRecord=newYorkAuxiliaryRecord(v,artifact,context);
        if(auxiliaryRecord)auxiliary.push(auxiliaryRecord);
      });
    }
    for (const s of packetSources) {
      const exact = refs.filter(r => r.key === s.id).map(r => r.dependent);
      // Conservative associations are labelled, never asserted to prove legal applicability.
      items.push({...s,dependents:unique([...exact, ...allRows.filter(r => !exact.some(e => e.id === r.id)), ...(allRows.length?[]:[{id:null,packet:dir,scope:null,role:'supplemental_statute',binding:'packet_only_requires_application_review'}])])});
    }
    for (const s of auxiliary) items.push({...s,dependents:unique(allRows.length ? allRows : [{id:null,packet:dir,scope:null,role:'supplemental_authority',binding:'packet_only_requires_application_review'}])});
  }
  const navigation = read('scripts/data-review/new-york-scope-inventory/navigation.json');
  for (const n of navigation) items.push({id:`NY:navigation:${n.id}`,state:'NY',kind:'ny-navigation',url:n.url,
    navigationKind:n.kind, entries:n.anchors.map(a => parseAnchor(a,n.kind)).map(({id,title,url}) => ({id,title,url})),
    artifacts:['scripts/data-review/new-york-scope-inventory/navigation.json'],rawHashes:[n.pageSha256],dependents:[]});
  // Detect new Penal articles as well as changes inside already retained articles.
  items.push({id:'NY:penal-root',state:'NY',kind:'ny-articles',url:'https://www.nysenate.gov/legislation/laws/PEN',
    entries:navigation.filter(n => n.kind === 'penal_article').map(n => ({id:n.id})),dependents:[]});
  return mergeSources(items);
}
export function livestockExcerptErrors(act,artifact) {
  const expected='0b9bf31ab945dd66b978d1e5ababfdc9479571d9ed31940d5e761ddd9a22e1a6';
  return typeof act.text==='string' && hash(act.text)===expected && act.textSha256===expected ? []
    : [{artifact,recordSha256:hash(JSON.stringify(act)),code:'retained_livestock_excerpt_mismatch'}];
}

// The manifest owns routing even when the comparison artifact is unavailable.
export function juggingSource(records, load = read) {
  const dependents = records.flatMap(row => row.provisions.filter(p =>
    p.lawId === 'PE' && p.section === '29.04' && p.supportRole === 'grading' && /^\(b\)(?:\(\d+\))?$/.test(p.subdivision)
  ).map(p => ({
    id:row.chargeId, packet:'texas-robbery-restraint', scope:p.section + p.subdivision,
    role:'enactment', binding:'jugging_grade'
  })));
  if (!dependents.length) return null;
  const artifact='scripts/data-review/output/texas-chapter-29-comparison.json';
  const url='https://capitol.texas.gov/tlodocs/89R/billtext/html/HB01902F.htm';
  let bill;
  try { bill = load(artifact)?.bill; } catch { /* Surface an unreadable bill on its source only. */ }
  const valid = bill?.sourceUrl === url && typeof bill.html === 'string' && bill.html.length > 0
    && hash(bill.html) === bill.htmlSha256;
  return {id:'TX:document:'+url, state:'TX', kind:'document', url, dependents, artifacts:[artifact],
    rawHashes:valid ? [bill.htmlSha256] : [],
    retainedErrors:valid ? [] : [{artifact,code:'jugging_enactment_invalid'}]};
}

export function texasInventory(raw = read('scripts/data-review/output/tx-source-manifest.json'), ledger = read('docs/state-completion/texas.json')) {
  const manifest = expandTexasManifest(raw), items = [];
  for (const r of manifest.catalogRecords) for (const p of r.provisions) {
    if (typeof p.content !== 'string' || hash(JSON.stringify(p.content)) !== p.contentHash) throw Error('Texas retained snapshot mismatch');
    const enactment = p.metadata?.enactmentEvidence;
    // For same-number enactments compare the entire retained chapter section, not the first sibling.
    const text = enactment?.fullText ?? p.content, url = enactment?.fullSourceUrl ?? p.sourceUrl;
    if (enactment && hash(text) !== enactment.fullTextSha256) throw Error('Texas enactment evidence mismatch');
    const federal = p.lawId.startsWith('USC');
    const chapter = /^https:\/\/tcss\.legis\.texas\.gov\/resources\/([A-Z]+)\/htm\/\1\.[0-9A-Z]+\.htm#[^#]+$/.test(url);
    items.push({id:p.sourceKey,state:'TX',kind:chapter?'tx-statute':federal?'tx-federal':'document',url,code:p.lawId,section:p.section,
      versions:chapter||federal?[{text,title:enactment?'':p.officialTitle,sha256:hash(text)}]:[],
      publisherCurrentThrough:p.metadata?.incorporatedEvidence?.currentThrough??null,
      artifacts:['scripts/data-review/output/tx-source-manifest.json'],dependents:[{id:r.chargeId,packet:'tx-source-manifest',scope:p.subdivision,
        role:p.supportRole,binding:'exact_manifest_provision',retainedEffectiveDate:p.effectiveDateStart ?? null}],
      limitation:chapter||federal?null:'Non-TCSS dependency: raw-document observation only, not current-law comparison'});
    if (enactment) items.push({id:`TX:document:${p.sourceUrl}`,state:'TX',kind:'document',url:p.sourceUrl,
      dependents:[{id:r.chargeId,packet:'tx-source-manifest',scope:p.subdivision,role:'enactment',binding:'exact_manifest_provision'}]});
  }
  const jugging = juggingSource(manifest.catalogRecords);
  if (jugging) items.push(jugging);
  // Research-only livestock paths have no selectable IDs. Route changes to
  // each conduct subdivision and disease path, including the statutory cross-reference.
  const livestockPath='scripts/data-review/output/texas-mischief-livestock-holds.json';
  const livestock=read(livestockPath);
  const heldScopes=key=>livestock.applications.filter(row=>row.dependencies.includes(key)).map(row=>({
    id:null,packet:'texas-mischief-livestock',scope:row.subdivision+' / '+row.grading+' / '+row.path,
    role:'research_dependency',binding:'held_application'
  }));
  // Keep the held baseline independently visible if the catalog is refreshed.
  const weaponEvidence='scripts/data-review/output/texas-mischief-weapons-evidence.json';
  const retained={...livestock.captures,'tx:PE:28.03':read(weaponEvidence)['PE:28.03']};
  for(const [id,d] of Object.entries(retained)) {
    const artifacts=id==='tx:PE:28.03'?[livestockPath,weaponEvidence]:[livestockPath];
    items.push({id,state:'TX',kind:'tx-statute',url:d.sourceUrl,code:d.code,section:d.section,
      versions:[{text:d.text,title:d.title,sha256:d.textSha256}],artifacts,dependents:heldScopes(id)});
  }
  items.push({id:'TX:document:'+livestock.act.sourceUrl,state:'TX',kind:'document',url:livestock.act.sourceUrl,
    rawHashes:[livestock.act.htmlSha256],artifacts:[livestockPath],retainedErrors:livestockExcerptErrors(livestock.act,livestockPath),
    dependents:heldScopes('tx:act:SB00705F')});
  // Unpublished direct-trafficking research has no charge IDs yet. Retain
  // scope associations separately from the manifest's exact bindings.
  const comparisonPath='scripts/data-review/texas-trafficking/comparison.json';
  const comparison=read(comparisonPath);
  const directScopes=comparison.rows.map(row=>row.subdivision);
  const continuousScopes=[...'abcdef'].map(letter=>'20A.03('+letter+')');
  const familyScopes=[...directScopes,...continuousScopes];
  const affected=scopes=>[...new Set(scopes)].map(scope=>({id:null,packet:'texas-trafficking',scope,
    role:'research_dependency',binding:'conservative_family_association'}));
  for(const d of Object.values(comparison.statutes)){
    items.push({id:'tx:'+d.code+':'+d.section,state:'TX',kind:'tx-statute',url:d.url,code:d.code,section:d.section,
      versions:[{text:d.text,title:d.title,sha256:d.sha256}],artifacts:[comparisonPath],
      dependents:affected(d.section==='20A.03'?continuousScopes:familyScopes)});
  }
  const captures=read('scripts/data-review/texas-trafficking/captures.json');
  const enactmentPath='scripts/data-review/output/texas-trafficking-enactments.json';
  const enrolled=read(enactmentPath);
  for(const act of comparison.acts){
    const d=captures[act.id];
    const reused=act.id==='HB01778';
    const projected=reused?read('scripts/data-review/output/texas-sexual-commerce-enactments.json').documents.find(b=>b.id===act.id):enrolled.find(b=>b.id===act.id);
    if(!projected || projected.sourceUrl!==d.sourceUrl || (projected.rawHtmlSha256??projected.htmlSha256)!==d.rawHtmlSha256 ||
      hash(projected.text)!==projected.textSha256) throw Error('Trafficking enactment baseline mismatch');
    items.push({id:'TX:document:'+d.sourceUrl,state:'TX',kind:'document',url:d.sourceUrl,rawHashes:[d.rawHtmlSha256],
      artifacts:reused?[comparisonPath]:[comparisonPath,enactmentPath],// Keep exact amendment targets alongside the conduct and continuous rows to review.
      dependents:affected([...act.provisions.map(p=>p.target),...familyScopes])});
  }
  // Reused predicates and definitions must still point to their pinned manifest
  // versions. Continuous conduct can depend on any of the eight routes.
  const applicationPath='scripts/data-review/texas-trafficking/applications.json';
  const application=read(applicationPath);
  const associations=scopes=>affected(scopes).map(r=>({...r,packet:'texas-trafficking-application'}));
  const statutesByKey=new Map(items.filter(i=>i.kind==='tx-statute').map(i=>[i.id,i]));
  function associate(id,ref,artifact,dependents,stalePrefix) {
    const statute=statutesByKey.get(id);
    // Report drift separately, without stopping unrelated comparisons.
    if(statute) items.push({...statute,artifacts:[artifact],dependents});
    if(!statute || statute.url!==ref.url || !statute.versions.some(v=>v.sha256===ref.sha256)){
      items.push({id:stalePrefix+id,state:'TX',kind:'tx-stale-dependency',
        url:ref.url,artifacts:[artifact],dependents,expectedSha256:ref.sha256,
        failure:statute?'trafficking_dependency_changed':'trafficking_dependency_missing'});
    }
  }
  for(const [id,ref] of Object.entries(application.dependencies)){
    const scopes=application.rows.filter(r=>r.dependencies.includes(id)).map(r=>r.subdivision);
    associate(id,ref,applicationPath,associations([...scopes,...continuousScopes]),'TX:trafficking-dependency:');
  }
  const predicatePath='scripts/data-review/texas-trafficking/predicates.json';
  const predicates=read(predicatePath);
  for(const [id,ref] of Object.entries(predicates.dependencies)){
    const scopes=ref.scopes.flatMap(s=>s==='20A.03(a)'?continuousScopes:[s]);
    const dependents=affected(scopes).map(d=>({...d,packet:'texas-trafficking-predicates'}));
    const capture=predicates.captures[id];
    if(capture) {
      items.push({id,state:'TX',kind:'tx-statute',url:capture.url,code:capture.code,section:capture.section,
        versions:[{text:capture.text,title:capture.title,sha256:capture.sha256}],artifacts:[predicatePath],dependents});
    } else {
      associate(id,ref,predicatePath,dependents,'TX:trafficking-predicate-dependency:');
    }
  }
  const method=application.judicialMethod;
  items.push({id:'TX:document:'+method.url,state:'TX',kind:'document',url:method.url,
    rawHashes:[method.sha256],artifacts:[applicationPath],dependents:associations(familyScopes)});
  // Enrolled Acts are retained separately from section manifests. Monitor their complete
  // bytes, and conservatively associate the corresponding family without guessing applicability.
  for (const file of fs.readdirSync(path.join(root,'scripts/data-review/output')).filter(n => /^texas-.*-enactments\.json$/.test(n))) {
    // This research-only family already has exact amendment targets above.
    // The generic fallback would also add a misleading null-scope row.
    if(file==='texas-trafficking-enactments.json') continue;
    const family=file.replace(/-enactments\.json$/,''), sharedFile=`shared/${family}.json`;
    const rows=fs.existsSync(path.join(root,sharedFile))?read(sharedFile):[];
    const dependents=Array.isArray(rows)?rows.filter(r=>typeof r.id==='string').map(r=>({id:r.id,packet:family,scope:r.code??null,role:'enactment',binding:'conservative_family_association'})):[];
    walk(read(`scripts/data-review/output/${file}`),v=>{
      const url=v.sourceUrl??v.url;
      if(typeof url!=='string'||!url.startsWith('https://capitol.texas.gov/tlodocs/')||typeof v.text!=='string')return;
      if(v.textSha256&&hash(v.text)!==v.textSha256)throw Error('Retained enactment text hash mismatch');
      items.push({id:`TX:document:${url}`,state:'TX',kind:'document',url,
        rawHashes:v.rawHtmlSha256?[v.rawHtmlSha256]:v.htmlSha256?[v.htmlSha256]:[],
        artifacts:[`scripts/data-review/output/${file}`],dependents:dependents.length?dependents:[{id:null,packet:family,scope:null,role:'enactment',binding:'packet_only_requires_application_review'}]});
    });
  }
  for (const n of ledger.penalChapters) {
    const chapter = n.sourceUrl.match(/PE\.([0-9A-Z]+)\.htm$/)?.[1];
    if (!chapter) throw Error('Unrecognized retained Texas chapter');
    const ids = [...new Set([...n.primaryOffenseSections,...n.dependencyOnlySections,...n.noPrimaryOffenseBinding])].sort();
    if (ids.length !== n.uniqueSectionNumbers) throw Error('Texas inventory denominator mismatch');
    items.push({id:`TX:navigation:PE:${chapter}`,state:'TX',kind:'tx-navigation',url:n.sourceUrl,code:'PE',chapter,
      entries:ids.map(id => ({id})),printedOccurrences:n.printedSectionOccurrences,rawHashes:[n.sourceSha256],
      dependents:[],artifacts:['docs/state-completion/texas.json']});
  }
  // Current code-universe/index checks complement section polling. Initial observations are never approvals.
  for (const s of ledger.officialSources.filter(s => !s.url.includes('#'))) items.push({id:`TX:index:${s.url}`,state:'TX',kind:'document',url:s.url,dependents:[],
    limitation:'Index change requires inventory review; no exhaustive outside-code or new-enactment census is claimed'});
  items.push({id:'TX:OLRC-current-release',state:'TX',kind:'document',url:'https://uscode.house.gov/download.html',
    dependents:items.filter(s=>s.code?.startsWith('USC')).flatMap(s=>s.dependents),limitation:'Current-release index must be reviewed with incorporated federal dependencies; pinned historical URLs alone cannot establish currentness'});
  return mergeSources(items);
}
export async function buildInventory(state='both') {
  if (!['NY','TX','both'].includes(state)) throw Error('Use NY, TX or both');
  const sources = [...(state!=='TX'?await newYorkInventory():[]),...(state!=='NY'?texasInventory():[])];
  const inventory = {schemaVersion:1,scope:state,status:'monitoring_inventory_not_legal_approval',sources,
    limitations:['Tracks retained state research and enumerated navigation, not an exhaustive statewide legal-change census.',
      'New enactments, court decisions, regulations, local law and unenumerated outside-code scope still require discovery and legal review.',
      'Document-only observations and missing baselines never establish unchanged legal content.']};
  return {...inventory,inventorySha256:hash(JSON.stringify(inventory))};
}
