import {restoreTexasBaselineHistory} from "./fixtures/texas-baseline-history";
import baseline from "./fixtures/texas-manifest-compaction-baseline.json";
import orderRows from "../shared/texas-protective-order-followups.json";
import inhalantRows from "../shared/texas-drug-test-inhalants.json";
import {it,expect} from "vitest";
import {createHash} from "node:crypto";
import rows from "../shared/texas-arson-damage.json";
import evidence from "../scripts/data-review/output/texas-arson-damage-evidence.json";
import bills from "../scripts/data-review/output/texas-arson-damage-enactments.json";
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
it("preserves all 750 preceding records and manifest metadata exactly",async()=>{
 const {readFileSync}=await import("node:fs");const {expandTexasManifest}=await import("../server/data/texas-manifest-format");
 const m=expandTexasManifest(JSON.parse(readFileSync("scripts/data-review/output/tx-source-manifest.json","utf8"))) as any;
 const priorIds=[...baseline.recordIds,...orderRows.map(r=>r.id),...inhalantRows.map(r=>r.id)];const ids=new Set(priorIds);const prior={...m,source:"Texas Legislative Council TCSS static HTML (tcss.legis.texas.gov/resources)",catalogRecords:m.catalogRecords.filter((r:any)=>ids.has(r.chargeId))};
 expect(prior.catalogRecords.map((r:any)=>r.chargeId)).toEqual(priorIds);
 expect(prior.catalogRecords).toHaveLength(750);expect(createHash("sha256").update(JSON.stringify(restoreTexasBaselineHistory(prior))).digest("hex")).toBe("29f1800aa64dfb7b0e426578d9f187b812d4d6f903cc48904215f9c3601321b5");
});
it("keeps eleven distinct conduct scopes without inventing graded duplicate identities",()=>{
 expect(rows).toHaveLength(11);expect(new Set(rows.map(r=>r.id)).size).toBe(11);expect(rows.filter(r=>r.category==="felony")).toHaveLength(10);expect(rows.filter(r=>r.category==="misdemeanor")).toHaveLength(1);
 expect(rows.slice(0,7).map(r=>r.references[0].subdivision)).toEqual(["(a)(1)","(a)(2)(A)","(a)(2)(B)","(a)(2)(C)","(a)(2)(D)","(a)(2)(E)","(a)(2)(F)"]);
 for(const r of rows.slice(0,7)){expect(r.conduct).toContain("WITH INTENT");expect(r.penalty).toMatch(/^Second-degree/);expect(r.penalty).toContain("BY REASON OF");expect(r.penalty).toContain("OR the intended target");expect(r.penalty).toContain("5–99 years or life");}
 expect(rows[6].conduct).toContain("Recklessness concerns the danger");
});
it("distinguishes the controlled-burn exception and the narrow prior-permit defense",()=>{
 expect(rows[0].conduct).toContain("EXCEPTS controlled burning");expect(rows[0].conduct).toContain("owner consent");expect(rows[0].conduct).toContain("limited to a designated area");
 expect(rows[1].conduct).toContain("DEFENSE specific to this city-limit branch");expect(rows[1].conduct).toContain("BEFORE the fire/explosion");
 for(const r of rows)expect(r.conduct).toContain("another person has an interest the actor is not entitled to infringe");
});
it("keeps drug-fire damage and intentional-fire reckless results distinct",()=>{
 const drug=rows[7];expect(drug.code).toBe("28.02(a-1)");expect(drug.conduct).toContain("RECKLESSLY");expect(drug.conduct).toContain("actual damage");expect(drug.penalty).toContain("§28.02(e), third-degree");
 for(const r of rows.slice(8,10)){expect(r.conduct).toContain("INTENTIONALLY");expect(r.conduct).toContain("reckless RESULT");expect(r.penalty).toContain("§28.02(f)");expect(r.penalty).toContain("not automatically this (a-2) branch");expect(r.penalty).toContain("September 1, 2009");}
 expect(rows[9].code).toBe("28.02(a-2)(2)");expect(rows[9].penalty).toMatch(/^State jail felony/);
});
it("retains ordinary Class C and the precise dated smuggling punishment condition",()=>{
 expect(rows[10].penalty).toMatch(/^Class C misdemeanor/);expect(rows[10].penalty).toContain("fine up to $500");expect(rows[10].conduct).toContain("WITHOUT the owner’s effective consent");expect(rows[10].conduct).toContain("not an accident alone");
 for(const r of rows.slice(7)){expect(r.penalty).toContain("§20.05(a)(2)");expect(r.penalty).toContain("knowingly encouraging or inducing");expect(r.penalty).toContain("by concealing, harboring or shielding");expect(r.penalty).toContain("February 6, 2024");expect(r.penalty).toContain("any offense element");expect(r.references.some(d=>d.section==="28.10")).toBe(true);}
 expect(rows.slice(0,7).some(r=>r.references.some(d=>d.section==="28.10"))).toBe(false);
});
it("binds enacted arson amendments and the non-emergency third-special-session SB4",()=>{
 expect(bills).toHaveLength(4);
 for(const bill of bills){expect(createHash("sha256").update(bill.text).digest("hex")).toBe(bill.textSha256);for(const s of bill.spans){expect(bill.text.slice(s.start,s.end)).toBe(s.text);expect(createHash("sha256").update(s.text).digest("hex")).toBe(s.sha256);}}
 expect(bills[0].spans.find(s=>s.section==="3")!.text).toContain("September 1, 2005");
 expect(bills[1].spans.find(s=>s.section==="2")!.text).toContain("any element");expect(bills[1].spans.find(s=>s.section==="3")!.text).toContain("September 1, 2009");
 expect(bills[2].session).toBe("883");expect(bills[2].spans.find(s=>s.section==="7")!.text).toContain("28.10");expect(bills[2].spans.find(s=>s.section==="13")!.text).toContain("91st day");expect(bills[2].text).toContain("Yeas 92, Nays 54");
 expect(evidence["PE:28.10"].text).toContain("February 6, 2024");
});

it("requires the area/time finding and first-degree cap for arson disaster punishment",()=>{
 for(const r of rows.slice(0,10)){expect(r.references.some(d=>d.section==="12.50")).toBe(true);expect(r.penalty).toContain("at the time of the offense");expect(r.penalty).toContain("first-degree felony is NOT increased");expect(r.penalty).toContain("special smuggling minimums do not apply to arson");}
 expect(rows[10].references.some(d=>d.section==="12.50")).toBe(false);
 expect(bills[2].spans.find(s=>s.section==="2")!.text).toContain("Section 28.02");expect(bills[3].spans.find(s=>s.section==="1")!.text).toContain("Section 28.02");
});
