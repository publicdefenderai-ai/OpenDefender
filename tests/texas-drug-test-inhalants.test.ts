import {restoreTexasBaselineHistory} from "./fixtures/texas-baseline-history";
import baseline from "./fixtures/texas-manifest-compaction-baseline.json";
import orderRows from "../shared/texas-protective-order-followups.json";
import {it,expect} from "vitest";
import {createHash} from "node:crypto";
import rows from "../shared/texas-drug-test-inhalants.json";
import evidence from "../scripts/data-review/output/texas-drug-test-inhalants-evidence.json";
import bill from "../scripts/data-review/output/texas-drug-test-inhalants-enactments.json";
import {getChargeById,chargeCategories} from "../shared/criminal-charges";
import {resolveGuidanceCharge} from "../shared/guidance-charge-resolution";
import {loadTexasAuthorityManifest} from "../server/data/texas-manifest-loader";
import {buildTexasManifestRecord} from "../server/data/texas-source-database-seed";
import {getChargeExplanation} from "../shared/charge-explanations";
it("adds twelve misdemeanor scopes with independently stated method and grade counts",()=>{
 expect(rows).toHaveLength(12);expect(new Set(rows.map(r=>r.id)).size).toBe(12);expect(rows.every(r=>r.category==="misdemeanor")).toBe(true);
 expect(rows.filter(r=>r.references[0].section==="481.133")).toHaveLength(5);expect(rows.filter(r=>r.references[0].section==="485.031")).toHaveLength(2);expect(rows.filter(r=>r.references[0].section==="485.033")).toHaveLength(5);
 expect(rows.filter(r=>r.penalty.startsWith("Class A"))).toHaveLength(6);expect(rows.filter(r=>r.penalty.startsWith("Class B"))).toHaveLength(6);
});
it("requires designed falsification, lawful drug tests and intended use or delivery",()=>{
 for(const r of rows.slice(0,5)){expect(r.conduct).toContain("DESIGNED TO FALSIFY");expect(r.conduct).toContain("LAWFULLY ADMINISTERED");expect(r.references[0].subdivision).toBe(r.penalty.startsWith("Class B")?"(a)":"(b)");}
 expect(rows[1].conduct).toContain("possessing with intent to use");expect(rows[3].conduct).toContain("possessing with intent to deliver");expect(rows[4].conduct).toContain("manufacturing with intent to deliver");
});
it("keeps both unlawful-use conditions and all overdose-defense exclusions",()=>{
 for(const r of rows.slice(5,7)){expect(r.conduct).toContain("BOTH contrary");expect(r.conduct).toContain("AND designed");expect(r.conduct).toContain("first requester");expect(r.conduct).toContain("remain until help arrives and cooperate");expect(r.conduct).toContain("ongoing emergency");expect(r.conduct).toContain("prior conviction or deferred adjudication");expect(r.conduct).toContain("eighteen months preceding the date of the current offense");expect(r.conduct).toContain("Evidence for offenses lacking the defense remains admissible");}
});
it("requires contemporaneous recipient knowledge and does not extend the separate defense",()=>{
 for(const r of rows.slice(7)){expect(r.conduct).toContain("Ordinary equipment alone is not enough");expect(r.conduct).toContain("does not extend it automatically");expect(r.conduct).toContain("pesticides, food/drugs/cosmetics and alcoholic beverages");}
 for(const r of rows.slice(9)){expect(r.conduct).toContain("AT THE TIME");expect(r.conduct).toContain("KNOW the recipient");expect(r.references.some(r=>r.subdivision==="(b)(2)")).toBe(true);}
});
it("binds the complete 2021 defense and transition to the enrolled Act",()=>{
 expect(createHash("sha256").update(bill.text).digest("hex")).toBe(bill.textSha256);
 for(const s of bill.spans){expect(bill.text.slice(s.start,s.end)).toBe(s.text);expect(createHash("sha256").update(s.text).digest("hex")).toBe(s.sha256);}
 expect(bill.spans.find(s=>s.section==="12")!.text).toContain("485.031");expect(bill.spans.find(s=>s.section==="13")!.text).toContain("any element");expect(bill.spans.find(s=>s.section==="14")!.text).toContain("September 1, 2021");
});
it("replays exact records, rejects missing/changed evidence, and requires exact saved IDs",()=>{
 const sources=new Map(Object.entries(evidence));const m=loadTexasAuthorityManifest();const at=new Date(Math.max(...Object.values(evidence).map(d=>Date.parse(d.retrievedAt))));
 for(const r of rows){const c=getChargeById(r.id)!;const docs=r.references.map(ref=>{const d=sources.get(ref.code+":"+ref.section)!;expect(createHash("sha256").update(d.text).digest("hex")).toBe(d.textSha256);return {...d,retrievedAt:new Date(d.retrievedAt)};});
 expect(buildTexasManifestRecord(c,docs,at)).toEqual(m.catalogRecords.find(x=>x.chargeId===r.id));
 expect(buildTexasManifestRecord(c,docs.slice(1),at).provisions).toHaveLength(0);
 expect(buildTexasManifestRecord(c,docs.map((d,i)=>i===0?{...d,text:d.text+" changed"}:d),at).provisions).toHaveLength(0);
 expect(resolveGuidanceCharge({id:r.id,name:r.name,code:r.code,classification:r.category},"TX")).toMatchObject({id:r.id});
 expect(resolveGuidanceCharge({name:r.name,code:r.code,classification:r.category},"TX")).toBeUndefined();expect(chargeCategories["Drug Crimes"]).toContain(r.id);
 for(const lang of ["en","es","zh"])expect(getChargeExplanation(r.name,"TX",lang,r.id)).toMatchObject({plainSummary:r.conduct,degreeContext:r.penalty,untranslated:lang!=="en",translationDraft:false});
 }
});
it("preserves all 738 preceding records and manifest metadata exactly",async()=>{
 const {readFileSync}=await import("node:fs");const {expandTexasManifest}=await import("../server/data/texas-manifest-format");
 const m=expandTexasManifest(JSON.parse(readFileSync("scripts/data-review/output/tx-source-manifest.json","utf8"))) as any;
 const priorIds=[...baseline.recordIds,...orderRows.map(r=>r.id)];const ids=new Set(priorIds);const prior={...m,source:"Texas Legislative Council TCSS static HTML (tcss.legis.texas.gov/resources)",catalogRecords:m.catalogRecords.filter((r:any)=>ids.has(r.chargeId))};
 expect(prior.catalogRecords.map((r:any)=>r.chargeId)).toEqual(priorIds);
 expect(prior.catalogRecords).toHaveLength(738);expect(createHash("sha256").update(JSON.stringify(restoreTexasBaselineHistory(prior))).digest("hex")).toBe("3017c78782aa5058ffd9642f33dd20d79c20b80001a2265131db33701bdd2894");
});
