import {restoreTexasBaselineHistory} from "./fixtures/texas-baseline-history";
import arsonRows from "../shared/texas-arson-damage.json";
import baseline from "./fixtures/texas-manifest-compaction-baseline.json";
import orderRows from "../shared/texas-protective-order-followups.json";
import inhalantRows from "../shared/texas-drug-test-inhalants.json";
import {it,expect} from "vitest";
import {createHash} from "node:crypto";
import rows from "../shared/texas-property-interference.json";
import evidence from "../scripts/data-review/output/texas-property-interference-evidence.json";
import bills from "../scripts/data-review/output/texas-property-interference-enactments.json";
import {getChargeById,chargeCategories} from "../shared/criminal-charges";
import {resolveGuidanceCharge} from "../shared/guidance-charge-resolution";
import {loadTexasAuthorityManifest} from "../server/data/texas-manifest-loader";
import {buildTexasManifestRecord} from "../server/data/texas-source-database-seed";
import {getChargeExplanation} from "../shared/charge-explanations";
it("replays exact records, rejects missing/changed evidence, and requires exact saved IDs",()=>{
 const sources=new Map(Object.entries(evidence));const m=loadTexasAuthorityManifest();const at=new Date(Math.max(...Object.values(evidence).map(d=>Date.parse(d.retrievedAt))));
 for(const r of rows){const c=getChargeById(r.id)!;const docs=r.references.map(ref=>{const d=sources.get(ref.code+":"+ref.section)!;expect(createHash("sha256").update(d.text).digest("hex")).toBe(d.textSha256);return {...d,retrievedAt:new Date(d.retrievedAt)};});
 expect(buildTexasManifestRecord(c,docs,at)).toEqual(m.catalogRecords.find(x=>x.chargeId===r.id));
 expect(buildTexasManifestRecord(c,docs.slice(1),at).provisions).toHaveLength(0);
 expect(buildTexasManifestRecord(c,docs.map((d,i)=>i===0?{...d,text:d.text+" changed"}:d),at).provisions).toHaveLength(0);
 expect(resolveGuidanceCharge({id:r.id,name:r.name,code:r.code,classification:r.category},"TX")).toMatchObject({id:r.id});
 expect(resolveGuidanceCharge({name:r.name,code:r.code,classification:r.category},"TX")).toBeUndefined();expect(chargeCategories["Property Crimes"]).toContain(r.id);
 for(const lang of ["en","es","zh"])expect(getChargeExplanation(r.name,"TX",lang,r.id)).toMatchObject({plainSummary:r.conduct,degreeContext:r.penalty,untranslated:lang!=="en",translationDraft:false});
 }
});
it("preserves all 761 preceding records and manifest metadata exactly",async()=>{
 const {readFileSync}=await import("node:fs");const {expandTexasManifest}=await import("../server/data/texas-manifest-format");
 const m=expandTexasManifest(JSON.parse(readFileSync("scripts/data-review/output/tx-source-manifest.json","utf8"))) as any;
 const priorIds=[...baseline.recordIds,...orderRows.map(r=>r.id),...inhalantRows.map(r=>r.id),...arsonRows.map(r=>r.id)];const ids=new Set(priorIds);const prior={...m,source:"Texas Legislative Council TCSS static HTML (tcss.legis.texas.gov/resources)",catalogRecords:m.catalogRecords.filter((r:any)=>ids.has(r.chargeId))};
 expect(prior.catalogRecords.map((r:any)=>r.chargeId)).toEqual(priorIds);
 expect(prior.catalogRecords).toHaveLength(761);expect(createHash("sha256").update(JSON.stringify(restoreTexasBaselineHistory(prior))).digest("hex")).toBe("2f69875c793ab671a718005f6ade7cdcdeabacb39b65ffc0dabc99c32847783d");
});
it("adds eleven exact grading scopes with independent categories and thresholds",()=>{
 expect(rows).toHaveLength(11);expect(new Set(rows.map(r=>r.id)).size).toBe(11);expect(rows.filter(r=>r.category==="misdemeanor")).toHaveLength(3);expect(rows.filter(r=>r.category==="felony")).toHaveLength(8);
 expect(rows.slice(0,7).map(r=>r.penalty.split(":")[0])).toEqual(["Class C misdemeanor","Class B misdemeanor","Class A misdemeanor","State jail felony","Third-degree felony","Second-degree felony","First-degree felony"]);
 expect(rows.slice(0,7).map(r=>r.references.find(d=>/^\(b\)\(\d\)$/.test(d.subdivision??""))?.subdivision)).toEqual(["(b)(1)","(b)(2)","(b)(3)","(b)(4)","(b)(5)","(b)(6)","(b)(7)"]);
});
it("binds all three graffiti methods, lack of consent, intent and aggregation conditions",()=>{
 for(const r of rows.slice(0,8)){expect(r.conduct).toContain("INTENTIONALLY OR KNOWINGLY");expect(r.conduct).toContain("TANGIBLE");expect(r.conduct).toContain("Without the owner’s effective consent");expect(r.conduct).toContain("ONE SCHEME or CONTINUING COURSE OF CONDUCT");
 for(const n of [1,2,3])expect(r.references.some(d=>d.section==="28.08"&&d.subdivision===`(a)(${n})`&&d.supportRole==="offense")).toBe(true);
 expect(r.conduct).toContain("harder to erase");expect(r.conduct).toContain("regardless of the manufacturer");expect(r.conduct).toContain("not assumed to be zero");}
});
it("requires both protected-location conditions and retains complete educational definitions",()=>{
 for(const r of rows.slice(0,8)){expect(r.conduct).toContain("BOTH");expect(r.conduct).toContain("at least $750 but less than $30,000");expect(r.conduct).toContain("medical/dental unit or other agency");expect(r.references.some(d=>d.code==="HS"&&d.section==="481.134"&&d.subdivision==="(a)(2)")).toBe(true);expect(r.references.some(d=>d.code==="ED"&&d.section==="61.003")).toBe(true);}
 expect(rows[7].penalty).toMatch(/^State jail/);expect(rows[2].penalty).toMatch(/^Class A/);
});
it("requires actual electrical outage and preserves alternative duration/meter thresholds",()=>{
 for(const r of rows.slice(8)){expect(r.conduct).toContain("ELECTRICAL");expect(r.conduct).toContain("AS A RESULT");expect(r.conduct).toContain("AT LEAST TWO HOURS OR");expect(r.conduct).toContain("AT LEAST 1,000 RETAIL METERS");expect(r.conduct).toContain("shorter outage can qualify");expect(r.conduct).toContain("without that resulting outage does not establish");}
 expect(rows[8].penalty).toMatch(/^Second-degree/);expect(rows[9].penalty).toMatch(/^First-degree/);expect(rows[9].conduct).toContain("$100,000 OR MORE");expect(rows[10].conduct).toContain("no $100,000 minimum");
});
it("retains the full drone definition and does not confuse attack attempt with completed offense",()=>{
 for(const r of rows.slice(8)){expect(r.conduct).toContain("aircraft, watercraft, ground vehicle or robotic device");expect(r.conduct).toContain("OR operating autonomously");expect(r.conduct).toContain("completed offense still requires the resulting outage");expect(r.references.some(d=>d.code==="CR"&&d.section==="2B.0253")).toBe(true);}
});
it("applies only the scoped Chapter28 punishment enhancement, with no arson-only rule",()=>{
 for(const r of rows){expect(r.references.some(d=>d.section==="12.50")).toBe(false);if(/^Class [ABC]|^State jail/.test(r.penalty)){expect(r.penalty).toContain("knowingly encouraging or inducing");expect(r.penalty).toContain("February 6, 2024");expect(r.references.some(d=>d.section==="28.10")).toBe(true);}else expect(r.references.some(d=>d.section==="28.10")).toBe(false);}
});
it("binds enacted value thresholds, original offense commencement and technical drone recodification",()=>{
 expect(bills).toHaveLength(4);for(const b of bills){expect(createHash("sha256").update(b.text).digest("hex")).toBe(b.textSha256);for(const s of b.spans){expect(b.text.slice(s.start,s.end)).toBe(s.text);expect(createHash("sha256").update(s.text).digest("hex")).toBe(s.sha256);}}
 expect(bills[0].spans.find(s=>s.section==="31")!.text).toContain("September 1, 2015");expect(bills[0].spans.find(s=>s.section==="30")!.text).toContain("any element");
 expect(bills[1].spans.find(s=>s.section==="4")!.text).toContain("September 1, 2023");expect(bills[1].spans.find(s=>s.section==="3")!.text).toContain("any element");
 expect(bills[2].spans.find(s=>s.section==="17.002")!.text).toContain("2B.0253");expect(bills[2].spans.find(s=>s.section==="23.001")!.text).toContain("September 1, 2025");
 expect(rows[8].penalty).toContain("does not create a new 2025 damage offense");
});
