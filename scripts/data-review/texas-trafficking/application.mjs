/** Offline dependency and amendment application. No runtime or eligibility output. */
import fs from 'node:fs';
import { createHash } from 'node:crypto';
import { gunzipSync } from 'node:zlib';
import { fileURLToPath } from 'node:url';
import { expandTexasManifest } from '../../../server/data/texas-manifest-format.ts';
import { build as compare } from './review.mjs';

const file = name => new URL(name, import.meta.url);
const read = name => fs.readFileSync(file(name));
const hash = data => createHash('sha256').update(data).digest('hex');
function check(value, message) { if (!value) throw Error(message); }

export function opinion(raw = gunzipSync(read('young.html.gz'))) {
  const sha256 = hash(raw);
  check(sha256 === '86ad3c6c786a26b306e6cdc03605761b2bc2abaf172b767eec85179c971fbee1', 'Young capture mismatch');
  const text = raw.toString('latin1').replace(/<[^>]+>/g,'').replace(/&amp;/g,'&').replace(/\s+/g,' ');
  const from = text.indexOf('If amendments to the same statute');
  const end = 'be harmonized such that effect may be given to each.';
  const to = text.indexOf(end,from);
  check(from >= 0 && to > from && text.includes('DEMATRIC D. YOUNG') && text.includes('0314-99 & 0319-99') &&
    text.includes('DELIVERED: March 22, 2000') && text.includes('481.134'), 'Young authority mismatch');
  return {url:'https://www.txcourts.gov/All_Archived_Documents/ccaInformation/opinions/031499a.htm',
    sha256, downloadedFileMtimeUTC:'2026-12-14T00:29:49.116Z', excerpt:text.slice(from,to + end.length),
    scope:'Young v. State, Tex. Crim. App., March 22, 2000. Method only, applying Government Code §311.025(b) to Health and Safety Code §481.134. No Chapter 20A holding.'};
}

// Keep each introductory clause as part of the chain. A nested (A) has no
// independent radius, burden or punishment without the parent clauses.
function split(text, markers, prefix) {
  const offsets = markers.map(marker => text.indexOf(marker+' '));
  check(offsets.every((n,i) => n >= 0 && (!i || n > offsets[i-1])), 'Missing or reordered '+prefix);
  return Object.fromEntries(markers.map((m,i) => [prefix+m,text.slice(offsets[i],offsets[i+1]).trim()]));
}

export function profiles(versions) {
  const [tier,flat,facility,school] = versions;
  check(versions.length===4 && versions.every(v=>hash(v.text)===v.sha256), 'Version hash mismatch');
  check(tier.label==='(b)' && flat.label==='(b)' && facility.label==='(b-1)' && school.label==='(b-1)' &&
    tier.attribution.includes('Ch. 788') && facility.attribution.includes('Ch. 788') &&
    flat.attribution.includes('Ch. 806') && school.attribution.includes('Ch. 806'), 'Grade profile order');
  const scope='20A.02';
  const grade=split(tier.text,['(b)','(1)','(2)','(3)','(4)','(A)','(B)','(C)','(D)'],'');
  const tiers=Object.fromEntries(Object.entries(grade).map(([m,t])=>[
    scope+(m==='(b)'?'':'(b)')+(/^\([A-D]/.test(m)?'(4)':'')+m,t]));
  check(tiers[scope+'(b)'].includes('second degree') && tiers[scope+'(b)(4)(D)'].includes('while the trafficked person was confined') &&
    flat.text.includes('first degree') && !flat.text.includes('second degree'), 'Grade profile mismatch');
  function location(v,letters,vehicle) {
    const root=scope+'(b-1)';
    const top=split(v.text,vehicle?['(b-1)','(1)','(2)','(3)']:['(b-1)','(1)','(2)'],'');
    const places=split(top['(1)'],['(1)',...Array.from(letters,l=>'('+l+')')],'');
    const events=split(top['(2)'],['(2)','(A)','(B)'],'');
    const rules={[root]:top['(b-1)']};
    for(const [group,clauses] of [['(1)',places],['(2)',events]]) {
      check(clauses[group].includes('within 1,000 feet'), 'Missing radius');
      for (const [m,t] of Object.entries(clauses)) rules[root+group+(m===group?'':m)] = t;
    }
    if(vehicle) rules[root+'(3)']=top['(3)'];
    check(rules[root].includes('25 years') && rules[root].includes('any part')===vehicle &&
      (v.text.includes('(H) a correctional facility')===!vehicle) && (v.text.includes('school bus stop')===vehicle), 'Location mismatch');
    return {version:v.sha256,rules};
  }
  return {publishedPairs:[{chapters:[788],grade:'tiered',location:'facility'},{chapters:[806,250],grade:'flat',location:'school'}],
    tiered:{version:tier.sha256,rules:tiers},flat:{version:flat.sha256,rules:{[scope+'(b)']:flat.text}},
    facility:location(facility,'ABCDEFGH',false),school:location(school,'ABCDEFG',true)};
}

function bindManifest(rows) {
  const refs = new Map();
  for (const r of rows) for(const id of r.dependencies) refs.set(id,null);
  const manifest=expandTexasManifest(JSON.parse(read('../output/tx-source-manifest.json')));
  for(const record of manifest.catalogRecords) for(const p of record.provisions) {
    if(!refs.has(p.sourceKey)) continue;
    check(hash(JSON.stringify(p.content))===p.contentHash && !p.metadata?.enactmentEvidence,'Source mismatch '+p.sourceKey);
    const ref={url:p.sourceUrl,sha256:hash(p.content)};
    const prior=refs.get(p.sourceKey);
    check(!prior || (ref.sha256===prior.sha256 && ref.url===prior.url),'Competing dependency '+p.sourceKey);
    refs.set(p.sourceKey,ref);
  }
  for(const [id,ref] of refs) check(ref,'Missing dependency '+id);
  return Object.fromEntries(refs);
}

export function build() {
  const c=compare();
  check(JSON.stringify(c,null,2)+'\n'===read('comparison.json').toString(), 'Replay the underlying comparison first');
  const rules=profiles(c.versions);
  const common=['PE:1.07','PE:6.03','PE:12.32','ED:61.003','HS:481.134','HR:42.002'];
  const rows=c.rows.map((r,i)=>{
    const n=i+1;
    const via=r.via?c.rows.find(x=>x.subdivision===r.via):r;
    check(r.subdivision==='20A.02(a)('+n+')' && via?.subdivision==='20A.02(a)('+(n%2?n:n-1)+')','Unbound conduct');
    const predicates=via.predicates.map(p=>({subdivision:via.subdivision+'('+p.paragraph+')',section:'PE:'+p.section}));
    const labor=[1,2,5,6].includes(n);
    const coercion=labor || n===3 || n===4;
    const sexualConduct=labor || n===4 || n===8;
    const dependencies=[...common,...(n<=4?['PE:12.33']:[]),...(coercion?['PE:49.01','HS:462.001']:[]),
      ...(sexualConduct?['PE:43.25']:[]),...(n>=5?['PE:22.021']:[]),...(n>=7?['PE:43.01']:[]),...predicates.map(p=>p.section)];
    return {subdivision:r.subdivision,via:r.via,conduct:r.mentalState+' '+r.text,predicates,
      definitions:['(4)','(2-a)','(2-b)',...(labor?['(2)']:[]),...(coercion?['(1-a)']:[]),
        ...(sexualConduct?['(3)']:[]),...(n>=5?['(1)','(1-b)']:[])].map(m=>'20A.01'+m),
      dependencies:[...new Set(dependencies.map(k=>'tx:'+k))].sort(),
      tiered:n<=4?{default:'12.33',firstDegreeIf:['(2)','(3)','(4)(A)','(4)(B)','(4)(C)','(4)(D)'].map(m=>'20A.02(b)'+m),firstDegree:'12.32'}:
        {firstDegreeUnder:'20A.02(b)(1)',firstDegree:'12.32'},
      flat:{firstDegree:'12.32'},subjectToSpecialRange:['facility','school'],
      gradeAgreementBeforeAdditionalFacts:n>=5,prosecution:'20A.02(c)',
      sameVictimLimit:r.sameVictimLimit,prostitutionLimitation:r.prostitutionLimitation,
      holds:['historical_transition','combined_amendment_scope','predicate_and_consequence_review','language_and_product_review'],publicationReady:false};
  });
  const continuous={clauses:split(c.continuous.text,[...'abcdef'].map(m=>'('+m+')'),'20A.03'),
    conductOnly:rows.map(r=>r.subdivision),defenseRestrictionOnlyOnAllegedProstitutionFacts:[rows[6].subdivision,rows[7].subdivision],
    punishment:'20A.03(e)',directLocationsRequired:false,holds:['historical_transition','predicate_and_consequence_review','language_and_product_review'],publicationReady:false};
  return {publicationReady:false,comparisonSha256:hash(read('comparison.json')),judicialMethod:opinion(),
    amendments:c.acts.map(a=>({act:a.id,chapter:a.chapter,effective:a.effective,transition:a.transitionSection,
      changes:a.provisions.filter(p=>p.target.startsWith('20A.02(b')).map(p=>({target:p.target,
        changes:[...p.markup.matchAll(/<(u|s)>(.*?)<\/\1>/gs)].filter(m=>m[2].trim()).map(m=>({operation:m[1]==='u'?'insert':'strike',text:m[2].trim()}))}))})),
    rules,dependencies:bindManifest(rows),rows,continuous};
}

if(process.argv[1]===fileURLToPath(import.meta.url)){
  const result=JSON.stringify(build(),null,2)+'\n';
  check(process.argv.length===3,'Use --check or --write');
  if(process.argv[2]==='--write') fs.writeFileSync(file('applications.json'),result);
  else check(process.argv[2]==='--check' && result===read('applications.json').toString(),'Application drift');
  console.log('8 held conduct applications and one continuous review. No activation.');
}
