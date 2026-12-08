import {restoreTexasBaselineHistory} from "./fixtures/texas-baseline-history";
import { CHARGE_CITATIONS } from "../shared/criminal-charge-citations";
import { it, expect } from "vitest";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import rows from "../shared/texas-mail-key.json";
import evidence from "../scripts/data-review/output/texas-mail-key-evidence.json";
import packet from "../scripts/data-review/output/texas-mail-key-candidate.json";
import { texasEvidenceKey } from "../shared/texas-enactment-identity";
import { getChargeById } from "../shared/criminal-charges";
import { getChargeExplanation } from "../shared/charge-explanations";
import { resolveGuidanceCharge } from "../shared/guidance-charge-resolution";
import { texasReviewedCitation, texasReviewedUrl } from "../shared/texas-reviewed";
import { expandTexasManifest } from "../server/data/texas-manifest-format";
import { loadTexasAuthorityManifest } from "../server/data/texas-manifest-loader";
import { buildTexasManifestRecord, buildTexasSourceDatabaseSeed } from "../server/data/texas-source-database-seed";
const sources=new Map(Object.entries(evidence));
const at=new Date(Math.max(...Object.values(evidence).map(d=>Date.parse(d.retrievedAt))));
it("replays both exact enactment records and requires new exact saved IDs",()=>{
 const m=loadTexasAuthorityManifest();
 for(const row of rows){const charge=getChargeById(row.id)!;const docs=row.references.map(ref=>{const d=sources.get(texasEvidenceKey(ref))!;return{...d,retrievedAt:new Date(d.retrievedAt)};});
 expect(buildTexasManifestRecord(charge,docs,at)).toEqual(m.catalogRecords.find(r=>r.chargeId===row.id));
 expect(buildTexasManifestRecord(charge,docs.slice(1),at).provisions).toHaveLength(0);
 expect(buildTexasManifestRecord(charge,docs.map((d,i)=>i===0?{...d,text:d.text+'x'}:d),at).provisions).toHaveLength(0);
 expect(resolveGuidanceCharge({id:row.id,name:row.name,code:row.code,classification:row.category},"TX")?.id).toBe(row.id);
 expect(resolveGuidanceCharge({name:row.name,code:row.code,classification:row.category},"TX")).toBeUndefined();
 expect(texasReviewedCitation(row.references[0])).toContain('Ch. 814 (S.B. 1281), Sec. 3');
 expect(texasReviewedUrl(row.references[0])).toBe('https://capitol.texas.gov/tlodocs/89R/billtext/html/SB01281F.htm');
 expect(CHARGE_CITATIONS[row.id].sourceUrl).toBe(texasReviewedUrl(row.references[0]));
 expect(CHARGE_CITATIONS[row.id].alternateCitations?.[0]).toContain('Ch. 814 (S.B. 1281), Sec. 3');
 for(const lang of ['en','es','zh'])expect(getChargeExplanation(row.name,'TX',lang,row.id)).toMatchObject({plainSummary:row.conduct,degreeContext:row.penalty,untranslated:lang!=='en',translationDraft:false});
 }
});
it("preserves every preceding record, metadata through the historical hold projection",()=>{
 const m=expandTexasManifest(JSON.parse(readFileSync('scripts/data-review/output/tx-source-manifest.json','utf8'))) as any;
 const prior={...m,source:"Texas Legislative Council TCSS static HTML (tcss.legis.texas.gov/resources)",catalogRecords:m.catalogRecords.slice(0,889)};
 expect(prior.catalogRecords).toHaveLength(889);
 expect(new Set(prior.catalogRecords.map((r:any)=>r.chargeId)).size).toBe(889);
 expect(createHash('sha256').update(JSON.stringify(restoreTexasBaselineHistory(prior))).digest('hex')).toBe('5ccbb6412f1a3d4bbdfd56fb11e671a2cc20a3021409374161e6262a25e392c9');
 const seed=buildTexasSourceDatabaseSeed(loadTexasAuthorityManifest());expect(seed.selectableChargeIds).toEqual(expect.arrayContaining(rows.map(r=>r.id)));expect(m.catalogRecords.length-seed.selectableChargeIds.length).toBe(90);
 expect(seed.sources.filter(s=>s.sourceKey==='tx:PE:32.56')).toHaveLength(0);
 expect(seed.sources.filter(s=>s.sourceKey==='tx:PE:32.56:enactment:2025-89-rs-ch814-sb1281-s3')).toHaveLength(1);
});
it("covers all methods and intent alternatives without importing sibling or mail-theft presumptions",()=>{
 expect(rows.map(r=>r.id)).toEqual(packet.scopes.map(r=>r.id));
 for(const r of rows){expect(r.conduct).toContain('obtaining, possessing, duplicating, transferring or using');expect(r.conduct).toContain('HARM OR DEFRAUD');expect(r.conduct).toContain('OR TO DEPRIVE');expect(r.conduct).toContain('USPS contractor');expect(r.conduct).toContain('commercial courier');expect(r.conduct).toContain('delivered but not yet received');expect(r.conduct).toContain('left to be collected');expect(r.references.filter(x=>x.section==='1.07').map(x=>x.subdivision)).toEqual(['(a)(25)','(a)(39)']);expect(r.conduct).toContain('actual care, custody, control or management');expect(r.conduct).toContain('loss, disadvantage or injury');expect(r.conduct).toContain('Possession alone without the required intent is not this offense');expect(r.conduct).toContain('not elements or presumptions');expect(r.references.slice(0,3).every(x=>x.enactment?.chapter===814)).toBe(true);expect(r.references.map(x=>x.subdivision).slice(0,3)).toEqual(['(b)','(c)','(a)']);expect(r.conduct+r.penalty).not.toContain('—');}
});
it("keeps separate ordinary and same-enactment prior grades, ordinary ranges and dated applicability",()=>{
 expect(rows[0].penalty).toContain('2–10 years');expect(rows[1].penalty).toContain('2–20 years');
 expect(rows[0].conduct).toContain('prior-conviction condition is not established');expect(rows[1].conduct).toContain('shown at trial');expect(rows[1].conduct).toContain('prior offense’s actual statutory identity');expect(rows[1].conduct).toContain('different number alone as disqualifying');expect(rows[1].conduct).not.toContain('does not establish that predicate');
 for(const r of rows){expect(r.penalty).toContain('up to $10,000');expect(r.penalty).toContain('September 1, 2025');expect(r.penalty).toContain('any offense element');expect(r.penalty).toContain('not applied retroactively');expect(r.penalty).toContain('not presumed or automatically stacked');}
});
