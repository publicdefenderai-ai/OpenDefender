import {restoreTexasBaselineHistory} from "./fixtures/texas-baseline-history";
import {it,expect} from 'vitest';
import {createHash} from 'node:crypto';
import {readFileSync} from 'node:fs';
import rows from '../shared/texas-media-phishing.json';
import evidence from '../scripts/data-review/output/texas-media-phishing-evidence.json';
import bills from '../scripts/data-review/output/texas-media-phishing-enactments.json';
import {getChargeById} from '../shared/criminal-charges';
import {getChargeExplanation} from '../shared/charge-explanations';
import {resolveGuidanceCharge} from '../shared/guidance-charge-resolution';
import {loadTexasAuthorityManifest} from '../server/data/texas-manifest-loader';
import {expandTexasManifest} from '../server/data/texas-manifest-format';
import {buildTexasManifestRecord,buildTexasSourceDatabaseSeed} from '../server/data/texas-source-database-seed';
import {texasEvidenceKey,TEXAS_MAIL_KEY_ENACTMENT,TEXAS_GIFT_CARD_ENACTMENT,TEXAS_REAL_PROPERTY_ENACTMENT} from '../shared/texas-enactment-identity';
import {validateTexasEnactmentDocument} from '../server/data/texas-enactment-document';
import {validateTexasIncorporatedDocument,extractTexasIncorporatedDocument} from '../server/data/texas-incorporated-document';
const hash=(s:string)=>createHash('sha256').update(s).digest('hex');
const sources=new Map<string,any>(Object.entries(evidence));
const docs=(r:typeof rows[number])=>r.references.map(ref=>{const d=sources.get(texasEvidenceKey(ref));return{...d,retrievedAt:new Date(d.retrievedAt)};});
it('replays all 12 exact conduct/value identities, rejects missing evidence, and keeps saved identity requirements',()=>{
 const m=loadTexasAuthorityManifest();expect(rows).toHaveLength(12);expect(new Set(rows.map(r=>r.id)).size).toBe(12);
 for(const r of rows){const ds=docs(r),c=getChargeById(r.id)!;for(const d of ds)expect(hash(d.text)).toBe(d.textSha256);const at=new Date(Math.max(...ds.map(d=>d.retrievedAt.getTime())));
 expect(buildTexasManifestRecord(c,ds,at)).toEqual(m.catalogRecords.find(x=>x.chargeId===r.id));expect(buildTexasManifestRecord(c,ds.slice(1),at).provisions).toHaveLength(0);
 expect(resolveGuidanceCharge({id:r.id,name:r.name,code:r.code,classification:r.category},'TX')?.id).toBe(r.id);expect(resolveGuidanceCharge({code:r.code,name:r.name,classification:r.category},'TX')).toBeUndefined();
 for(const lang of ['en','es','zh'])expect(getChargeExplanation(r.name,'TX',lang,r.id)).toMatchObject({plainSummary:r.conduct,degreeContext:r.penalty,untranslated:lang!=='en',translationDraft:false});expect(r.conduct+r.penalty).not.toContain('—');}
});
it('preserves all 944 prior records through the historical hold projection; only manifest source labeling evolves',()=>{
 const m=expandTexasManifest(JSON.parse(readFileSync('scripts/data-review/output/tx-source-manifest.json','utf8'))) as any;
 expect(m.source).toBe('Official Texas statutes and enrolled Acts; incorporated U.S. Code definitions from OLRC');
 const prior={...m,source:'Texas Legislative Council TCSS static HTML (tcss.legis.texas.gov/resources)',catalogRecords:m.catalogRecords.slice(0,944)};
 expect(new Set(prior.catalogRecords.map((x:any)=>x.chargeId)).size).toBe(944);expect(hash(JSON.stringify(restoreTexasBaselineHistory(prior)))).toBe('482e456b63240c416c111a9c9c43c801ec2c3d5ce08fa6a6356bc1f257771207');
 const seed=buildTexasSourceDatabaseSeed(loadTexasAuthorityManifest());expect(seed.selectableChargeIds).toHaveLength(1144);expect(m.catalogRecords).toHaveLength(1234);expect(m.catalogRecords.length-seed.selectableChargeIds.length).toBe(90);expect(seed.sources).toHaveLength(492);expect(seed.links).toHaveLength(14619);
 expect(seed.sourcePolicy).toBe('official_texas_statutes_with_incorporated_olrc_definitions');
});
it('pins complete conduct/value ladders and does not substitute the civil attempt or elderly offense',()=>{
 for(const n of [1,2]){const branch=rows.filter(r=>r.code===`32.56(b)(${n})`);expect(branch.map(r=>r.category)).toEqual(['misdemeanor','misdemeanor','felony','felony','felony','felony']);
 expect(branch.map(r=>r.references[1].subdivision)).toEqual(['(c)(1)','(c)(2)','(c)(3)','(c)(4)','(c)(5)','(c)(6)']);}
 for(const r of rows){expect(r.conduct).toContain('Knowingly engaging in financial abuse');expect(r.conduct).toContain('for content provided by another person');expect(r.conduct).toContain('does not assume the separate elderly-victim offense condition');expect(r.penalty).toContain('$750 or more but less than $2,500');expect(r.penalty).toContain('civil action under §100B.002, not this criminal offense');expect(r.conduct).not.toContain('prosecution must negate');}
 for(const r of rows.slice(0,6)){expect(r.conduct).toContain('disseminated to another person');expect(r.conduct).toContain('other computer software with intent to deceive');}
 for(const r of rows.slice(6)){expect(r.conduct).toContain('requires the person to provide the information');expect(r.references.some(x=>x.code==='CP'&&x.subdivision==='(4)')).toBe(true);}
});
it('retains enacted definitions and proves the criminal/civil transition boundary',()=>{
 const bill=bills.documents[0];expect(hash(bill.text)).toBe(bill.textSha256);for(const s of bill.spans){expect(bill.text.slice(s.start,s.end)).toBe(s.text);expect(hash(s.text)).toBe(s.sha256);}
 const criminal=sources.get('PE:32.56:enactment:2025-89-rs-ch1154-sb2373-s2');expect(bill.spans.find(s=>s.section==='2')!.text).toContain(criminal.text.split(' Added by Acts')[0]);
 const cp=sources.get('CP:100B.001:enactment:2025-89-rs-ch1154-sb2373-s1');expect(bill.spans.find(s=>s.section==='1')!.text).toContain(cp.text);
 expect(bill.spans.find(s=>s.section==='3')!.text).toContain('Section 100B.002');expect(bill.spans.find(s=>s.section==='4')!.text).toContain('September 1, 2025');
 for(const identity of [TEXAS_MAIL_KEY_ENACTMENT,TEXAS_GIFT_CARD_ENACTMENT,TEXAS_REAL_PROPERTY_ENACTMENT])expect(()=>validateTexasEnactmentDocument({...criminal,retrievedAt:new Date(criminal.retrievedAt),enactment:identity})).toThrow();
});
it('keeps federal origin, null effective dates and complete incorporated definition subdivisions',()=>{
 const seed=buildTexasSourceDatabaseSeed(loadTexasAuthorityManifest());for(const section of ['153','230']){const source=seed.sources.find(s=>s.sourceKey===`tx:incorporated:USC47:${section}`)!;expect(source.jurisdiction).toBe('US');expect(source.publisher).toBe('Office of the Law Revision Counsel, U.S. House of Representatives');expect(source.canonicalUrl).toBe(`https://uscode.house.gov/us/usc/119-149/t47/s${section}/`);for(const snapshot of seed.snapshots.filter(s=>s.sourceKey===source.sourceKey)){expect(snapshot.jurisdiction).toBe('US');expect(snapshot.effectiveDateStart).toBeNull();expect(snapshot.metadata.currentnessEvidence).toEqual({currentThrough:'Public Law 119-149 (November 23, 2026)',currentThroughDate:'2026-11-23'});}}
 expect(sources.get('USC47:153').text).toContain('(50) Telecommunications');expect(sources.get('USC47:153').text).toContain('(53) Telecommunications service');expect(sources.get('USC47:153').text).toContain('(59) Wire communication');
 expect(sources.get('USC47:230').text).toContain('(2) Interactive computer service');expect(sources.get('USC47:230').text).toContain('(C) transmit, receive, display, forward, cache, search, subset, organize, reorganize, or translate content.');
});
it('rejects source identity, currentness, selected span and paired-hash tampering',()=>{
 for(const key of ['USC47:153','USC47:230','CP:100B.001:enactment:2025-89-rs-ch1154-sb2373-s1']){const d={...sources.get(key),retrievedAt:new Date(sources.get(key).retrievedAt)};expect(()=>validateTexasIncorporatedDocument(d)).not.toThrow();
 for(const changed of [{...d,text:d.text+'x'},{...d,sourceUrl:'https://tcss.legis.texas.gov/resources/CP/htm/CP.100B.htm#100B.001'},{...d,effectiveDateStart:'November 23, 2026'},{...d,incorporatedEvidence:undefined},{...d,incorporatedEvidence:{...d.incorporatedEvidence,currentThrough:null,key:'wrong'}}])expect(()=>validateTexasIncorporatedDocument(changed)).toThrow();}
 const m=loadTexasAuthorityManifest(),row=m.catalogRecords.find(r=>r.chargeId===rows[0].id)!;for(const field of ['currentnessEvidence','incorporatedEvidence','elements','grading','penalty']){const changed=structuredClone(m),r=changed.catalogRecords.find(r=>r.chargeId===row.chargeId)!,p=r.provisions.find(p=>p.lawId==='USC47')!;delete p.metadata[field];expect(()=>buildTexasSourceDatabaseSeed(changed)).toThrow();}
 const changed=structuredClone(m),r=changed.catalogRecords.find(r=>r.chargeId===row.chargeId)!,p=r.provisions.find(p=>p.lawId==='USC47')!;p.content+='x';p.contentHash=hash(JSON.stringify(p.content));expect(()=>buildTexasSourceDatabaseSeed(changed)).toThrow();
});
it('extracts only a complete pinned federal body with its actual current-through statement',()=>{
 const d=sources.get('USC47:230'),header='Text contains those laws in effect through Public Law 119-149 (November 23, 2026).';
 const html=`${header}<h3 class="section-head">§230. ${d.title}</h3><div class="statutory-body-container">${d.text.slice(('§230. '+d.title+' ').length)}</div>`;
 expect(extractTexasIncorporatedDocument(html,{code:'USC47',section:'230'},new Date(d.retrievedAt),d.incorporatedEvidence.release).text).toBe(d.text);
 for(const altered of [html.replace(header,''),html.replace('November 23','November 22'),html.replace('(f) Definitions','</div>(f) Definitions'),html.replace('Interactive computer service','Changed definition')])expect(()=>extractTexasIncorporatedDocument(altered,{code:'USC47',section:'230'},new Date(d.retrievedAt),d.incorporatedEvidence.release)).toThrow();
});

it('does not turn a future fixed-edition fetch into verification without a new live-index check',()=>{
 const d={...sources.get('USC47:230'),retrievedAt:new Date(sources.get('USC47:230').retrievedAt)};
 d.retrievedAt=new Date(d.retrievedAt.getTime()+86400000);expect(()=>validateTexasIncorporatedDocument(d)).toThrow();
});

it('rejects altered release, missing Title 47 currentness and a stale index check',()=>{
 const d={...sources.get('USC47:230'),retrievedAt:new Date(sources.get('USC47:230').retrievedAt)};
 for(const patch of [{release:undefined},{release:{...d.incorporatedEvidence.release,sourceUrl:d.sourceUrl}},{release:{...d.incorporatedEvidence.release,checkedAt:'2000-01-01T00:00:00.000Z'}}])expect(()=>validateTexasIncorporatedDocument({...d,incorporatedEvidence:{...d.incorporatedEvidence,...patch}})).toThrow();
 for(const text of [d.incorporatedEvidence.release.text.replaceAll('119-149','119-150'),d.incorporatedEvidence.release.text.replace('47 - Telecommunications 119-149','47 - Telecommunications 119-121')]){const release={...d.incorporatedEvidence.release,text,textSha256:hash(text)};expect(()=>validateTexasIncorporatedDocument({...d,incorporatedEvidence:{...d.incorporatedEvidence,release}})).toThrow();}
});
