import {it,expect} from "vitest";
import {createHash} from "node:crypto";
import rows from "../shared/texas-protective-order-followups.json";
import evidence from "../scripts/data-review/output/texas-protective-order-followups-evidence.json";
import {getChargeById} from "../shared/criminal-charges";
import {resolveGuidanceCharge} from "../shared/guidance-charge-resolution";
import {loadTexasAuthorityManifest} from "../server/data/texas-manifest-loader";
import {buildTexasManifestRecord} from "../server/data/texas-source-database-seed";
import {getChargeExplanation} from "../shared/charge-explanations";
it("adds ten scopes: eight bias-order communication/proximity and two repeated violations",()=>{
 expect(rows).toHaveLength(10);expect(new Set(rows.map(r=>r.id)).size).toBe(10);
 expect(rows.filter(r=>r.category==="misdemeanor")).toHaveLength(4);
 expect(rows.filter(r=>r.references[0].section==="25.071").map(r=>r.references[0].subdivision)).toEqual(["(a)(2)(A)","(a)(2)(A)","(a)(2)(B)","(a)(2)(B)","(a)(2)(C)","(a)(2)(C)","(a)(3)","(a)(3)"]);
 expect(rows.some(r=>r.references[0].subdivision==="(a)(1)")).toBe(false);
});
it("requires the precise order and communication, prior and assault boundaries",()=>{
 for(const r of rows.slice(0,8)){expect(r.conduct).toContain("Chapter 7B, Subchapter C");expect(r.conduct).toContain("actual qualifying");expect(r.conduct).toContain("constable service");expect(r.conduct).toContain("prohibits arresting a person protected");if(r.category==="misdemeanor"){expect(r.conduct).toContain("Either finding");expect(r.penalty).toMatch(/^Class A/);}else{expect(r.conduct).toContain("TWO OR MORE prior convictions UNDER §25.071");expect(r.penalty).toMatch(/^Third-degree/);}}
 expect(rows.find(r=>r.id.includes("no-contact-ordinary"))!.conduct).toContain("prohibits ANY communication");
});
it("keeps repeated acts distinct from priors and retains the exact weapon upgrade",()=>{
 for(const r of rows.slice(8)){expect(r.conduct).toContain("TWELVE MONTHS OR LESS");expect(r.conduct).toContain("Two convictions are not required");expect(r.conduct).toContain("unanimously");expect(r.conduct).toContain("one court order or one setting of bond") ;expect(r.penalty).toContain("ANY element");}
 const r=rows[9];expect(r.penalty).toMatch(/^Second-degree/);expect(r.conduct).toContain("WHILE POSSESSING");expect(r.conduct).toContain("(a)(4) firearm possession alone is excluded");expect(r.conduct).toContain("subject to (g)(2)");
});
it("replays exact source-bound records, rejects missing/changed evidence and prevents code-only substitution",()=>{
 const sources=new Map(Object.entries(evidence));const m=loadTexasAuthorityManifest();const at=new Date(Math.max(...Object.values(evidence).map(d=>Date.parse(d.retrievedAt))));
 for(const r of rows){const c=getChargeById(r.id)!;const docs=r.references.map(ref=>{const d=sources.get(ref.code+":"+ref.section)!;expect(createHash("sha256").update(d.text).digest("hex")).toBe(d.textSha256);return {...d,retrievedAt:new Date(d.retrievedAt)};});
 expect(buildTexasManifestRecord(c,docs,at)).toEqual(m.catalogRecords.find(x=>x.chargeId===r.id));
 expect(buildTexasManifestRecord(c,docs.slice(1),at).provisions).toHaveLength(0);
 expect(buildTexasManifestRecord(c,docs.map((d,i)=>i===0?{...d,text:d.text+" changed"}:d),at).provisions).toHaveLength(0);
 expect(resolveGuidanceCharge({id:r.id,name:r.name,code:r.code,classification:r.category},"TX")).toMatchObject({id:r.id});
 expect(resolveGuidanceCharge({name:r.name,code:r.code,classification:r.category},"TX")).toBeUndefined();
 for(const lang of ["en","es","zh"])expect(getChargeExplanation(r.name,"TX",lang,r.id)).toMatchObject({plainSummary:r.conduct,degreeContext:r.penalty,untranslated:lang!=="en",translationDraft:false});
 }
});
it("binds the 2025 F2 amendment and any-element transition to the enrolled Act",async()=>{
 const {default:bill}=await import("../scripts/data-review/output/texas-protective-order-followups-enactments.json");
 expect(createHash("sha256").update(bill.text).digest("hex")).toBe(bill.textSha256);
 for(const s of bill.spans){expect(bill.text.slice(s.start,s.end)).toBe(s.text);expect(createHash("sha256").update(s.text).digest("hex")).toBe(s.sha256);}
 expect(bill.spans.find(s=>s.section==="2")!.text).toContain("Section 25.07(g)(1)(B)");expect(bill.spans.find(s=>s.section==="3")!.text).toContain("any element");expect(bill.spans.find(s=>s.section==="4")!.text).toContain("September 1, 2025");
});
