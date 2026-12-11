import {restoreTexasBaselineHistory} from "./fixtures/texas-baseline-history";
import {it,expect} from "vitest";
import {createHash} from "node:crypto";
import {readFileSync} from "node:fs";
import rows from "../shared/texas-real-property.json";
import evidence from "../scripts/data-review/output/texas-real-property-evidence.json";
import bills from "../scripts/data-review/output/texas-real-property-enactments.json";
import packet from "../scripts/data-review/output/texas-mail-key-candidate.json";
import {getChargeById} from "../shared/criminal-charges";
import {getChargeExplanation} from "../shared/charge-explanations";
import {resolveGuidanceCharge} from "../shared/guidance-charge-resolution";
import {loadTexasAuthorityManifest} from "../server/data/texas-manifest-loader";
import {expandTexasManifest} from "../server/data/texas-manifest-format";
import {buildTexasManifestRecord,buildTexasSourceDatabaseSeed} from "../server/data/texas-source-database-seed";
import {texasEvidenceKey,TEXAS_REAL_PROPERTY_ENACTMENT,TEXAS_GIFT_CARD_ENACTMENT,TEXAS_MAIL_KEY_ENACTMENT,texasEnactmentReader} from "../shared/texas-enactment-identity";
import {selectTexasEnactmentDocument,validateTexasEnactmentDocument} from "../server/data/texas-enactment-document";
import {CHARGE_CITATIONS} from "../shared/criminal-charge-citations";
const hash=(s:string)=>createHash('sha256').update(s).digest('hex');
const key='PE:32.56:enactment:2025-89-rs-ch817-sb1333-s2';
function full(){return{...packet.document,retrievedAt:new Date(packet.document.retrievedAt)};}
it('replays each exact subdivision and rejects absent or tampered evidence',()=>{
 const m=loadTexasAuthorityManifest(),sources=new Map(Object.entries(evidence));const at=new Date(Math.max(...Object.values(evidence).map(d=>Date.parse(d.retrievedAt))));
 for(const r of rows){const c=getChargeById(r.id)!;const docs=r.references.map(ref=>{const d=sources.get(texasEvidenceKey(ref))!;expect(hash(d.text)).toBe(d.textSha256);return{...d,retrievedAt:new Date(d.retrievedAt)};});
 expect(buildTexasManifestRecord(c,docs,at)).toEqual(m.catalogRecords.find(x=>x.chargeId===r.id));
 expect(buildTexasManifestRecord(c,docs.slice(1),at).provisions).toHaveLength(0);expect(buildTexasManifestRecord(c,docs.map((d,i)=>i===0?{...d,text:d.text+'x'}:d),at).provisions).toHaveLength(0);
 expect(resolveGuidanceCharge({id:r.id,name:r.name,code:r.code,classification:r.category},'TX')?.id).toBe(r.id);expect(resolveGuidanceCharge({name:r.name,code:r.code,classification:r.category},'TX')).toBeUndefined();
 for(const lang of ['en','es','zh'])expect(getChargeExplanation(r.name,'TX',lang,r.id)).toMatchObject({plainSummary:r.conduct,degreeContext:r.penalty,untranslated:lang!=='en',translationDraft:false});expect(r.conduct+r.penalty).not.toContain('—');}
 expect(CHARGE_CITATIONS[rows[0].id].alternateCitations?.[0]).toContain('Ch. 817 (S.B. 1333), Sec. 2');
});
it('preserves every prior record, metadata through the historical hold projection',()=>{
 const m=expandTexasManifest(JSON.parse(readFileSync('scripts/data-review/output/tx-source-manifest.json','utf8'))) as any;const prior={...m,source:"Texas Legislative Council TCSS static HTML (tcss.legis.texas.gov/resources)",catalogRecords:m.catalogRecords.slice(0,941)};
 expect(prior.catalogRecords).toHaveLength(941);expect(new Set(prior.catalogRecords.map((r:any)=>r.chargeId)).size).toBe(941);expect(hash(JSON.stringify(restoreTexasBaselineHistory(prior)))).toBe('7bccf814b88d503390cc65ed3b26c580acfb8017acc540d6453300d68e3304ec');
 const seed=buildTexasSourceDatabaseSeed(loadTexasAuthorityManifest());expect(seed.selectableChargeIds).toHaveLength(1144);expect(m.catalogRecords.length-seed.selectableChargeIds.length).toBe(90);
 expect(seed.sources.filter(s=>s.sourceKey.startsWith('tx:PE:32.56')).map(s=>s.sourceKey).sort()).toEqual(['tx:PE:32.56:enactment:2025-89-rs-ch1154-sb2373-s2','tx:'+key,'tx:PE:32.56:enactment:2025-89-rs-ch19-sb1809-s1','tx:PE:32.56:enactment:2025-89-rs-ch814-sb1281-s3'].sort());
});
it('keeps the instrument offense distinct from both residential transaction branches',()=>{
 expect(rows).toHaveLength(3);expect(rows.map(r=>r.code)).toEqual(['32.56(a)','32.57(a)(1)','32.57(a)(2)']);expect(rows.map(r=>r.category)).toEqual(['misdemeanor','felony','felony']);
 expect(rows[0].conduct).toContain('intent to enter or remain');expect(rows[0].conduct).toContain('knowingly presenting to another person');expect(rows[0].conduct).toContain('not only residential');expect(rows[0].penalty).toContain('Class A misdemeanor');
 expect(rows[1].conduct).toContain('while knowing');expect(rows[1].conduct).toContain('offering person’s lack of title or authority');
 for(const r of rows.slice(1)){expect(r.conduct).toContain('residential real property');expect(r.penalty).toContain('First-degree felony');expect(r.penalty).toContain('without a monetary-value threshold');expect(r.references.some(x=>x.section==='12.32')).toBe(true);}
});
it('limits the professional-role exception and preserves the prosecution burden',()=>{
 expect(rows[1].conduct).toContain('limited to (a)(2), not this');const r=rows[2];expect(r.conduct).toContain('both conditions hold');expect(r.conduct).toContain('lender, title company');expect(r.conduct).toContain('employee or agent');expect(r.conduct).toContain('lack of knowledge');expect(r.conduct).toContain('prosecution must negate the exception');expect(r.conduct).toContain('beyond a reasonable doubt');expect(r.conduct).toContain('not a defendant-burden affirmative defense');
 expect(r.references.map(x=>x.code+':'+x.section)).toEqual(expect.arrayContaining(['PE:2.02','OC:1101.002','OC:1101.351']));
});
it('pins the selected codified body and both new offenses to the full enrolled Act',()=>{
 const bill=bills.documents[0];expect(hash(bill.text)).toBe(bill.textSha256);for(const s of bill.spans){expect(bill.text.slice(s.start,s.end)).toBe(s.text);expect(hash(s.text)).toBe(s.sha256);}
 const enacted=bill.spans.find(s=>s.section==='2')!.text;expect(enacted).toContain(evidence[key].text);expect(enacted).toContain(evidence['PE:32.57'].text.split(' Added by Acts')[0]);expect(enacted).toContain('felony of the first degree');expect(bill.spans.find(s=>s.section==='5')!.text).toContain('September 1, 2025');
 const transition=bill.spans.find(s=>s.section==='4')!.text;expect(transition).toContain('Section 28.03');expect(transition).toContain('any element');expect(transition).not.toContain('32.57');for(const r of rows)expect(r.penalty).toContain('expressly concerns amended §28.03, not these new');
});
it('rejects paired sibling substitutions',()=>{
 const doc=selectTexasEnactmentDocument(full(),TEXAS_REAL_PROPERTY_ENACTMENT);validateTexasEnactmentDocument(doc);expect(doc.text).toBe(evidence[key].text);expect(doc.sourceUrl).toContain('SB01333F.htm');
 for(const siblingId of [TEXAS_MAIL_KEY_ENACTMENT,TEXAS_GIFT_CARD_ENACTMENT]){const sibling=selectTexasEnactmentDocument(full(),siblingId);expect(()=>validateTexasEnactmentDocument({...doc,text:sibling.text})).toThrow();expect(()=>validateTexasEnactmentDocument({...doc,enactmentEvidence:sibling.enactmentEvidence})).toThrow();expect(()=>validateTexasEnactmentDocument({...doc,enactment:siblingId})).toThrow();
 const source=new Map(Object.entries(evidence));const docs=rows[0].references.map(ref=>{const d=source.get(texasEvidenceKey(ref))!;return ref.enactment?sibling:{...d,retrievedAt:new Date(d.retrievedAt)};});expect(buildTexasManifestRecord(getChargeById(rows[0].id)!,docs,new Date(packet.document.retrievedAt)).provisions).toHaveLength(0);}
 const unknown={...TEXAS_REAL_PROPERTY_ENACTMENT,chapter:9999,bill:'S.B. 2373'};expect(()=>selectTexasEnactmentDocument(full(),unknown)).toThrow();expect(()=>texasEnactmentReader({code:'PE',section:'32.56',enactment:unknown})).toThrow();
});
