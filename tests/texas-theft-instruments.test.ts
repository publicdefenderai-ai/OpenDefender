import {restoreTexasBaselineHistory} from "./fixtures/texas-baseline-history";
import railroadRows from "../shared/texas-railroad-interference.json";
import propertyRows from "../shared/texas-property-interference.json";
import arsonRows from "../shared/texas-arson-damage.json";
import baseline from "./fixtures/texas-manifest-compaction-baseline.json";
import orderRows from "../shared/texas-protective-order-followups.json";
import inhalantRows from "../shared/texas-drug-test-inhalants.json";
import {it,expect} from "vitest";
import {createHash} from "node:crypto";
import rows from "../shared/texas-theft-instruments.json";
import evidence from "../scripts/data-review/output/texas-theft-instruments-evidence.json";
import bills from "../scripts/data-review/output/texas-theft-instruments-enactments.json";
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
it("preserves all 796 preceding records and manifest metadata exactly",async()=>{
 const {readFileSync}=await import("node:fs");const {expandTexasManifest}=await import("../server/data/texas-manifest-format");
 const m=expandTexasManifest(JSON.parse(readFileSync("scripts/data-review/output/tx-source-manifest.json","utf8"))) as any;
 const priorIds=[...baseline.recordIds,...orderRows.map(r=>r.id),...inhalantRows.map(r=>r.id),...arsonRows.map(r=>r.id),...propertyRows.map(r=>r.id),...railroadRows.map(r=>r.id)];const ids=new Set(priorIds);const prior={...m,source:"Texas Legislative Council TCSS static HTML (tcss.legis.texas.gov/resources)",catalogRecords:m.catalogRecords.filter((r:any)=>ids.has(r.chargeId))};
 expect(prior.catalogRecords.map((r:any)=>r.chargeId)).toEqual(priorIds);
 expect(prior.catalogRecords).toHaveLength(796);expect(createHash("sha256").update(JSON.stringify(restoreTexasBaselineHistory(prior))).digest("hex")).toBe("1db55d4ffc9a48cef97b9ce564eff0a408257fca738680108509931f5f1fc148");
});
it("adds eighteen bounded scopes and preserves the unsupported lower-than-ClassC gap",()=>{
 expect(rows).toHaveLength(18);expect(new Set(rows.map(r=>r.id)).size).toBe(18);expect(rows.filter(r=>r.category==="misdemeanor")).toHaveLength(9);expect(rows.filter(r=>r.category==="felony")).toHaveLength(9);
 expect(rows.slice(0,7).map(r=>r.penalty.split(":")[0])).toEqual(["First-degree felony","Second-degree felony","Third-degree felony","State jail felony","Class A misdemeanor","Class B misdemeanor","Class C misdemeanor"]);
 expect(getChargeById("tx-pc-16-01-possess-intended-c")).toBeUndefined();
});
it("requires the specific intended offense, both object definitions and intent beyond lawful possession",()=>{
 for(const r of rows.slice(0,7)){expect(r.references[0].subdivision).toBe("(a)(1)");expect(r.conduct).toContain("WITH INTENT TO USE IT IN COMMISSION OF AN OFFENSE");expect(r.conduct).toContain("specifically established intended offense");expect(r.conduct).toContain("NOT OTHERWISE BE AN OFFENSE");expect(r.conduct).toContain("specially designed, made or adapted");expect(r.conduct).toContain("separate alternative");expect(r.conduct).toContain("lawful locksmith work or possession alone is not criminalized");expect(r.penalty).toContain("ONE CATEGORY BELOW");}
 expect(rows[0].conduct).toContain("capital felony");expect(rows[4].conduct).toContain("state jail felony");expect(rows[6].conduct).toContain("Class B misdemeanor");
});
it("retains knowledge-plus-intent and the fixedSJ grade for each supply method",()=>{
 expect(rows.slice(7,12).map(r=>r.id)).toEqual(["tx-pc-16-01-manufacture","tx-pc-16-01-adapt","tx-pc-16-01-sell","tx-pc-16-01-install","tx-pc-16-01-set-up"]);
 for(const r of rows.slice(7,12)){expect(r.conduct).toContain("WITH KNOWLEDGE OF ITS CHARACTER");expect(r.conduct).toContain("aid or permit another");expect(r.references[0].subdivision).toBe("(a)(2)");expect(r.penalty).toMatch(/^State jail felony/);expect(r.penalty).toContain("does NOT apply");}
});
it("requires theft intent for all retail instruments and knowledge for distribution methods",()=>{
 for(const r of rows.slice(12,17)){expect(r.penalty).toMatch(/^Class A/);expect(r.conduct).toContain("WITH INTENT TO USE THE INSTRUMENT TO COMMIT THEFT");expect(r.conduct).toContain("metal/foil-lined shopping bag");expect(r.conduct).toContain("essential component");expect(r.conduct).toContain("lawful bag, tool or transaction is not automatically an offense");expect(r.penalty).toContain("not a merchandise-value ladder");}
 expect(rows[12].references[0].subdivision).toBe("(b)(1)");for(const r of rows.slice(13,17)){expect(r.references[0].subdivision).toBe("(b)(2)");expect(r.conduct).toContain("knowingly");}
});
it("keeps the coin-equipment limit, consent, intent and correct disaster ClassA floor",()=>{
 const r=rows[17];expect(r.code).toBe("30.03(a)");expect(r.conduct).toContain("WITHOUT the owner’s effective consent");expect(r.conduct).toContain("WITH INTENT TO OBTAIN PROPERTY OR SERVICES");expect(r.conduct).toContain("not every electronic payment device automatically qualifies");expect(r.penalty).toContain("minimum confinement to 180 days");expect(r.penalty).toContain("does not automatically reclassify the offense as a felony");expect(r.penalty).toContain("AT THE TIME");expect(r.references.some(d=>d.section==="12.50")).toBe(true);
 for(const r of rows.slice(0,17))expect(r.references.some(d=>d.section==="12.50")).toBe(false);
 for(const r of rows)expect(r.references.some(d=>d.section==="28.10")).toBe(false);
});
it("binds the2011 changes and transition without treating relocated definitions as a new offense",()=>{
 expect(bills).toHaveLength(4);for(const b of bills){expect(createHash("sha256").update(b.text).digest("hex")).toBe(b.textSha256);for(const s of b.spans){expect(b.text.slice(s.start,s.end)).toBe(s.text);expect(createHash("sha256").update(s.text).digest("hex")).toBe(s.sha256);}}
 expect(bills[0].spans.find(s=>s.section==="1")!.text).toContain("mechanical security device");expect(bills[0].spans.find(s=>s.section==="2")!.text).toContain("any element");expect(bills[0].spans.find(s=>s.section==="3")!.text).toContain("September 1, 2011");
 expect(bills[1].spans.find(s=>s.section==="4")!.text).toContain("31.15(a)");expect(bills[1].spans.find(s=>s.section==="6")!.text).toContain("September 1, 2011");
 for(const r of rows){expect(r.conduct).not.toContain("—");expect(r.penalty).not.toContain("—");}
});
