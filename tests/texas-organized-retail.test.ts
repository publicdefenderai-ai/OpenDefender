import {restoreTexasBaselineHistory} from "./fixtures/texas-baseline-history";
import instrumentRows from "../shared/texas-theft-instruments.json";
import railroadRows from "../shared/texas-railroad-interference.json";
import propertyRows from "../shared/texas-property-interference.json";
import arsonRows from "../shared/texas-arson-damage.json";
import baseline from "./fixtures/texas-manifest-compaction-baseline.json";
import orderRows from "../shared/texas-protective-order-followups.json";
import inhalantRows from "../shared/texas-drug-test-inhalants.json";
import {it,expect} from "vitest";
import {createHash} from "node:crypto";
import rows from "../shared/texas-organized-retail.json";
import evidence from "../scripts/data-review/output/texas-organized-retail-evidence.json";
import bills from "../scripts/data-review/output/texas-organized-retail-enactments.json";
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
it("preserves all 814 preceding records and manifest metadata exactly",async()=>{
 const {readFileSync}=await import("node:fs");const {expandTexasManifest}=await import("../server/data/texas-manifest-format");
 const m=expandTexasManifest(JSON.parse(readFileSync("scripts/data-review/output/tx-source-manifest.json","utf8"))) as any;
 const priorIds=[...baseline.recordIds,...orderRows.map(r=>r.id),...inhalantRows.map(r=>r.id),...arsonRows.map(r=>r.id),...propertyRows.map(r=>r.id),...railroadRows.map(r=>r.id),...instrumentRows.map(r=>r.id)];const ids=new Set(priorIds);const prior={...m,source:"Texas Legislative Council TCSS static HTML (tcss.legis.texas.gov/resources)",catalogRecords:m.catalogRecords.filter((r:any)=>ids.has(r.chargeId))};
 expect(prior.catalogRecords.map((r:any)=>r.chargeId)).toEqual(priorIds);
 expect(prior.catalogRecords).toHaveLength(814);expect(createHash("sha256").update(JSON.stringify(restoreTexasBaselineHistory(prior))).digest("hex")).toBe("80dc1982dfe6a8ceb3d30637bc808f559b73dbdc36b859d7fc15de575f567681");
});
it("binds four distinct conduct branches and the unusually low retail grading thresholds",()=>{
 expect(rows).toHaveLength(24);expect(new Set(rows.map(r=>r.id)).size).toBe(24);expect(rows.filter(r=>r.category==="misdemeanor")).toHaveLength(8);expect(rows.filter(r=>r.category==="felony")).toHaveLength(16);
 const grades=["Class B misdemeanor","Class A misdemeanor","State jail felony","Third-degree felony","Second-degree felony","First-degree felony"];
 for(let b=0;b<4;b++)for(let n=0;n<6;n++){const r=rows[b*6+n];expect(r.references[0]).toMatchObject({section:"31.16",subdivision:`(a)(${b+1})`});expect(r.penalty.split(":")[0]).toBe(grades[n]);expect(r.references[1].subdivision).toBe(`(d)(${n+1})`);}
 expect(evidence["PE:31.16"].text).toContain("Class B misdemeanor if the total value of the property involved in the offense is less than $100");
 expect(evidence["PE:31.16"].text).toContain("felony of the first degree if the total value of the property involved in the offense is $150,000 or more");
 expect(rows[0].conduct).toContain("Acting in concert");
 expect(rows[6].conduct).toContain("TWO OR MORE OCCASIONS WITHIN A 180-DAY PERIOD");expect(rows[6].conduct).toContain("does not itself require concerted action");
 expect(rows[12].conduct).toContain("COMMITTED BY ANOTHER PERSON");expect(rows[12].conduct).toContain("KNOWINGLY obtaining a benefit");
 expect(rows[18].conduct).toContain("OVERWHELM THE SECURITY RESPONSE");expect(rows[18].conduct).toContain("OR avoiding detection or apprehension");
});
it("distinguishes the merchant enactment from the same-number infrastructure definition",()=>{
 const t=evidence["PE:31.01"].text;expect(t).toContain('(15) "Critical infrastructure facility"');expect(t).toContain('Ch. 815 (S.B. 1300), Sec. 3 (15) "Merchant" means any business that sells items to the public.');
 for(const r of rows){expect(r.references.find(x=>x.section==="31.01")?.subdivision).toBeNull();expect(r.conduct).toContain("not the separately enacted critical-infrastructure definition");}
 // Substituting the sibling definition changes the committed source hash and rejects the record.
 const r=rows[0],at=new Date(Math.max(...Object.values(evidence).map(d=>Date.parse(d.retrievedAt))));const docs=r.references.map(x=>{const d=(evidence as Record<string,typeof evidence["PE:31.01"]>)[x.code+":"+x.section];return {...d,retrievedAt:new Date(d.retrievedAt),text:x.section==="31.01"?d.text.replace('"Merchant" means any business that sells items to the public.','"Merchant" means a critical infrastructure facility.'):d.text};});
 expect(buildTexasManifestRecord(getChargeById(r.id)!,docs,at).provisions).toHaveLength(0);
});
it("retains permissive presumptions, qualified solicitation and purpose-limited deferred enhancements",()=>{
 for(const r of rows){expect(r.conduct).toContain("permits, but does not require");expect(r.conduct).toContain("predicate facts beyond a reasonable doubt");expect(r.conduct).toContain("would not encourage an unpredisposed person");expect(r.penalty).toContain("guilty/no-contest plea in return for deferred adjudication");expect(r.penalty).toContain("purpose-limited enhancement rule");expect(r.references.some(x=>x.section==="2.05")).toBe(true);expect(r.references.some(x=>x.section==="12.50")).toBe(false);}
});
it("uses the special sales-tax and rental valuation rules without presuming an actor's benefit is total value",()=>{
 for(const r of rows){expect(r.penalty).toContain("INCLUDING applicable sales tax");expect(r.penalty).toContain("rental price INCLUDING tax plus replacement cost");expect(r.penalty).toContain("Proven consideration or legal interest is deducted");expect(r.penalty).toContain("not merely the actor’s benefit");}
 expect(evidence["PE:31.08"].text).toContain("including applicable sales tax");expect(evidence["PE:31.08"].text).toContain("plus the cost of replacing");
});
it("binds the 2025 rewrite and any-element transition to exact enrolled spans",()=>{
 expect(bills).toHaveLength(1);const b=bills[0];expect(createHash("sha256").update(b.text).digest("hex")).toBe(b.textSha256);for(const s of b.spans){expect(b.text.slice(s.start,s.end)).toBe(s.text);expect(createHash("sha256").update(s.text).digest("hex")).toBe(s.sha256);}
 expect(b.spans.find(s=>s.section==="3")!.text).toContain('"Merchant" means any business that sells items to');expect(b.spans.find(s=>s.section==="5")!.text).toContain("180-day period");expect(b.spans.find(s=>s.section==="6")!.text).toContain("any element");expect(b.spans.find(s=>s.section==="7")!.text).toContain("September 1, 2025");
 for(const r of rows){expect(r.penalty).toContain("ANY offense element");expect(r.penalty).toContain("September 1, 2025");expect(r.conduct).not.toContain("—");expect(r.penalty).not.toContain("—");}
});
