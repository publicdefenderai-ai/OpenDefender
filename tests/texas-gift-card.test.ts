import {restoreTexasBaselineHistory} from "./fixtures/texas-baseline-history";
import {it,expect} from "vitest";
import {createHash} from "node:crypto";
import {readFileSync} from "node:fs";
import rows from "../shared/texas-gift-card.json";
import evidence from "../scripts/data-review/output/texas-gift-card-evidence.json";
import bills from "../scripts/data-review/output/texas-gift-card-enactments.json";
import mailEvidence from "../scripts/data-review/output/texas-mail-key-evidence.json";
import packet from "../scripts/data-review/output/texas-mail-key-candidate.json";
import {getChargeById} from "../shared/criminal-charges";
import {getChargeExplanation} from "../shared/charge-explanations";
import {resolveGuidanceCharge} from "../shared/guidance-charge-resolution";
import {loadTexasAuthorityManifest} from "../server/data/texas-manifest-loader";
import {expandTexasManifest} from "../server/data/texas-manifest-format";
import {buildTexasManifestRecord,buildTexasSourceDatabaseSeed, type TexasSourceDocument} from "../server/data/texas-source-database-seed";
import {texasEvidenceKey,TEXAS_GIFT_CARD_ENACTMENT,TEXAS_MAIL_KEY_ENACTMENT,texasEnactmentReader} from "../shared/texas-enactment-identity";
import {selectTexasEnactmentDocument,validateTexasEnactmentDocument} from "../server/data/texas-enactment-document";
import {CHARGE_CITATIONS} from "../shared/criminal-charge-citations";
const hash=(s:string)=>createHash('sha256').update(s).digest('hex');
const giftKey='PE:32.56:enactment:2025-89-rs-ch19-sb1809-s1';
const mailKey='PE:32.56:enactment:2025-89-rs-ch814-sb1281-s3';
function full(){return{...packet.document,retrievedAt:new Date(packet.document.retrievedAt)};}
it('replays all 16 source-bound scopes and rejects missing or changed evidence',()=>{
 const m=loadTexasAuthorityManifest(),sources=new Map(Object.entries(evidence));const at=new Date(Math.max(...Object.values(evidence).map(d=>Date.parse(d.retrievedAt))));
 for(const r of rows){const c=getChargeById(r.id)!;const docs=r.references.map(ref=>{const d=sources.get(texasEvidenceKey(ref))!;expect(hash(d.text)).toBe(d.textSha256);return{...d,retrievedAt:new Date(d.retrievedAt)};});
 expect(buildTexasManifestRecord(c,docs,at)).toEqual(m.catalogRecords.find(x=>x.chargeId===r.id));
 expect(buildTexasManifestRecord(c,docs.slice(1),at).provisions).toHaveLength(0);
 expect(buildTexasManifestRecord(c,docs.map((d,i)=>i===0?{...d,text:d.text+'x'}:d),at).provisions).toHaveLength(0);
 expect(resolveGuidanceCharge({id:r.id,name:r.name,code:r.code,classification:r.category},'TX')?.id).toBe(r.id);
 expect(resolveGuidanceCharge({name:r.name,code:r.code,classification:r.category},'TX')).toBeUndefined();
 for(const lang of ['en','es','zh'])expect(getChargeExplanation(r.name,'TX',lang,r.id)).toMatchObject({plainSummary:r.conduct,degreeContext:r.penalty,untranslated:lang!=='en',translationDraft:false});
 expect(CHARGE_CITATIONS[r.id].alternateCitations?.[0]).toContain('Ch. 19 (S.B. 1809), Sec. 1');expect(r.conduct+r.penalty).not.toContain('—');
 }
});
it('preserves every prior record, metadata through the historical hold projection',()=>{
 const m=expandTexasManifest(JSON.parse(readFileSync('scripts/data-review/output/tx-source-manifest.json','utf8'))) as any;
 const prior={...m,source:"Texas Legislative Council TCSS static HTML (tcss.legis.texas.gov/resources)",catalogRecords:m.catalogRecords.slice(0,925)};
 expect(prior.catalogRecords).toHaveLength(925);expect(new Set(prior.catalogRecords.map((r:any)=>r.chargeId)).size).toBe(925);
 expect(hash(JSON.stringify(restoreTexasBaselineHistory(prior)))).toBe('ba266dbd735d1064adc9ca1cdd3bf3901989f12ea084deb07a41ca3b6507fb4d');
 const seed=buildTexasSourceDatabaseSeed(loadTexasAuthorityManifest());expect(seed.selectableChargeIds).toEqual(expect.arrayContaining(rows.map(r=>r.id)));expect(m.catalogRecords.length-seed.selectableChargeIds.length).toBe(90);
 expect(seed.sources.filter(s=>s.sourceKey.startsWith('tx:PE:32.56')).map(s=>s.sourceKey).sort()).toEqual(expect.arrayContaining(['tx:'+giftKey,'tx:'+mailKey]));
});
it('keeps all four conduct subdivisions and all four actual count grades',()=>{
 expect(rows).toHaveLength(16);expect(rows.every(r=>r.category==='felony')).toBe(true);
 for(const n of [1,2,3,4]){const group=rows.filter(r=>r.code===`32.56(b)(${n})`);expect(group).toHaveLength(4);expect(group.map(r=>r.references[1].subdivision)).toEqual(['(e)(1)','(e)(2)','(e)(3)','(e)(4)']);expect(group.map(r=>r.penalty.split(' under')[0])).toEqual(['State jail felony','Third-degree felony','Second-degree felony','First-degree felony']);expect(group.map(r=>r.conduct).every(s=>s.includes('intent to harm or defraud'))).toBe(true);}
 for(const r of rows){expect(r.conduct).toContain('activated or inactivated');expect(r.conduct).toContain('issuer that did not issue the card');expect(r.conduct).toContain('unactivated gift cards, counterfeit gift cards, digital imprints or gift-card redemption information');expect(r.conduct).toContain('packaging alone is not automatically');expect(r.conduct).toContain('nor count duplicate representations');}
 for(const r of rows.filter(r=>r.code==='32.56(b)(3)')){expect(r.conduct).toContain('with knowledge');expect(r.conduct).toContain('obtained in violation of subsection (b)(1)');}
 for(const r of rows.filter(r=>r.code==='32.56(b)(4)'))expect(r.conduct).toContain('without the required placement or attempted placement');
});
it('preserves the rebuttable presumption and its limited lawful-business exclusion',()=>{
 for(const r of rows){expect(r.conduct).toContain('three or more gift cards');expect(r.conduct).toContain('information obtained from three or more gift cards');expect(r.conduct).toContain('may, but need not');expect(r.conduct).toContain('beyond reasonable doubt');expect(r.conduct).toContain('not blanket immunity');expect(r.conduct).toContain('does not presume the required intent');expect(r.references.some(x=>x.section==='2.05')).toBe(true);expect(r.references.some(x=>x.section==='6.01')).toBe(true);}
});
it('pins the exact codified gift-card body to the enrolled statute and actual commencement',()=>{
 const doc=evidence[giftKey],bill=bills.documents[0];expect(hash(bill.text)).toBe(bill.textSha256);for(const s of bill.spans){expect(bill.text.slice(s.start,s.end)).toBe(s.text);expect(hash(s.text)).toBe(s.sha256);}
 expect(bill.spans.find(s=>s.section==='1')!.text).toContain(doc.text);expect(bill.spans.find(s=>s.section==='2')!.text).toContain('September 1, 2025');
 expect(doc.enactmentEvidence.fullText).toBe(packet.document.text);expect(doc.enactmentEvidence.fullText.slice(doc.enactmentEvidence.start,doc.enactmentEvidence.end)).toBe(doc.text);
 for(const r of rows){expect(r.references.slice(0,5).every(x=>x.enactment?.chapter===19)).toBe(true);expect(r.penalty).toContain('S.B. 1809 §2');expect(r.penalty).not.toContain('any element');}
});
it('rejects cross-swapped sibling bodies, spans and identities without enabling unreviewed siblings',()=>{
 const gift=selectTexasEnactmentDocument(full(),TEXAS_GIFT_CARD_ENACTMENT),mail=selectTexasEnactmentDocument(full(),TEXAS_MAIL_KEY_ENACTMENT);validateTexasEnactmentDocument(gift);validateTexasEnactmentDocument(mail);
 expect(mail.text).toBe(mailEvidence[mailKey].text);expect(gift.text).toBe(evidence[giftKey].text);
 const first=rows[0],sources=new Map(Object.entries(evidence));const docs=first.references.map(ref=>{const d=sources.get(texasEvidenceKey(ref))!;return ref.enactment ? mail : {...d,retrievedAt:new Date(d.retrievedAt)};});
 expect(buildTexasManifestRecord(getChargeById(first.id)!,docs,new Date(packet.document.retrievedAt)).provisions).toHaveLength(0);

 for(const [target,sibling]of [[gift,mail],[mail,gift]]){
  expect(()=>validateTexasEnactmentDocument({...target,text:sibling.text})).toThrow();
  expect(()=>validateTexasEnactmentDocument({...target,enactmentEvidence:sibling.enactmentEvidence})).toThrow();
  expect(()=>validateTexasEnactmentDocument({...target,enactment:sibling.enactment})).toThrow();
  const d=structuredClone(target);d.enactmentEvidence!.fullText+='x';d.enactmentEvidence!.fullTextSha256=hash(d.enactmentEvidence!.fullText);expect(()=>validateTexasEnactmentDocument(d)).toThrow();
 }
 for(const id of [{...TEXAS_GIFT_CARD_ENACTMENT,chapter:9999,bill:'S.B. 2373',section:2}]){expect(()=>selectTexasEnactmentDocument(full(),id)).toThrow();expect(()=>texasEnactmentReader({code:'PE',section:'32.56',enactment:id})).toThrow();}
 expect(texasEnactmentReader({code:'PE',section:'32.56',enactment:TEXAS_GIFT_CARD_ENACTMENT})!.url).toContain('SB01809F.htm');
});
