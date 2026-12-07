import {restoreTexasBaselineHistory} from "./fixtures/texas-baseline-history";
import retailRows from "../shared/texas-organized-retail.json";
import instrumentRows from "../shared/texas-theft-instruments.json";
import railroadRows from "../shared/texas-railroad-interference.json";
import propertyRows from "../shared/texas-property-interference.json";
import arsonRows from "../shared/texas-arson-damage.json";
import baseline from "./fixtures/texas-manifest-compaction-baseline.json";
import orderRows from "../shared/texas-protective-order-followups.json";
import inhalantRows from "../shared/texas-drug-test-inhalants.json";
import {it,expect} from "vitest";
import {createHash} from "node:crypto";
import rows from "../shared/texas-escape-custody.json";
import evidence from "../scripts/data-review/output/texas-escape-custody-evidence.json";
import bills from "../scripts/data-review/output/texas-escape-custody-enactments.json";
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
 expect(resolveGuidanceCharge({name:r.name,code:r.code,classification:r.category},"TX")).toBeUndefined();
 for(const lang of ["en","es","zh"])expect(getChargeExplanation(r.name,"TX",lang,r.id)).toMatchObject({plainSummary:r.conduct,degreeContext:r.penalty,untranslated:lang!=="en",translationDraft:false});
 }
});
it("preserves all 838 preceding records and manifest metadata exactly",async()=>{
 const {readFileSync}=await import("node:fs");const {expandTexasManifest}=await import("../server/data/texas-manifest-format");
 const m=expandTexasManifest(JSON.parse(readFileSync("scripts/data-review/output/tx-source-manifest.json","utf8"))) as any;
 const priorIds=[...baseline.recordIds,...orderRows.map(r=>r.id),...inhalantRows.map(r=>r.id),...arsonRows.map(r=>r.id),...propertyRows.map(r=>r.id),...railroadRows.map(r=>r.id),...instrumentRows.map(r=>r.id),...retailRows.map(r=>r.id)];const ids=new Set(priorIds);const prior={...m,source:"Texas Legislative Council TCSS static HTML (tcss.legis.texas.gov/resources)",catalogRecords:m.catalogRecords.filter((r:any)=>ids.has(r.chargeId))};
 expect(prior.catalogRecords.map((r:any)=>r.chargeId)).toEqual(priorIds);
 expect(prior.catalogRecords).toHaveLength(838);expect(createHash("sha256").update(JSON.stringify(restoreTexasBaselineHistory(prior))).digest("hex")).toBe("f3ee7cdadd3c42ca03b787245b32383036cf4fdf003e0fb9725fcc1b2837124e");
});
it("retains sixteen independently graded custody and implement scopes",()=>{
 expect(rows).toHaveLength(16);expect(new Set(rows.map(r=>r.id)).size).toBe(16);expect(rows.filter(r=>r.category==="misdemeanor")).toHaveLength(2);
 expect(rows.map(r=>r.penalty.split(":")[0])).toEqual(["Class A misdemeanor","Third-degree felony","Third-degree felony","Third-degree felony","Second-degree felony","First-degree felony","First-degree felony","Class A misdemeanor","Third-degree felony","Third-degree felony","Second-degree felony","Second-degree felony","Third-degree felony","Second-degree felony","Third-degree felony","Second-degree felony"]);
 expect(rows.slice(0,7).map(r=>r.references[1].subdivision)).toEqual(["(b)","(c)(1)","(c)(2)","(c)(3)","(d)","(e)(1)","(e)(2)"]);
 expect(rows.slice(7,12).every(r=>r.code==="38.07(a)")).toBe(true);expect(rows.some(r=>r.code.startsWith("38.07(b)"))).toBe(false);
});
it("requires actual custody without turning every alternate predicate into an arrest",async()=>{
 const context=(await import("../scripts/data-review/output/texas-escape-custody-court-context.json")).default;
 expect(createHash("sha256").update(context.text).digest("hex")).toBe(context.textSha256);expect(context.text).toContain("That is not always the case");expect(context.scope).toContain("arrest theory charged");
 for(const r of rows.slice(0,7)){expect(r.conduct).toContain("LAWFULLY detained");expect(r.conduct).toContain("LAWFUL court order");expect(r.conduct).toContain("§§6.02(b)-(c)");expect(r.conduct).toContain("EXCLUDES ordinary community-supervision/parole");expect(r.conduct).toContain("does not remove the actual-custody requirement");}
 expect(rows[3].conduct).toContain("OTHER THAN A HALFWAY HOUSE");expect(rows[4].conduct).toContain("TO EFFECT THE ESCAPE");expect(rows[6].conduct).toContain("Mere weapon possession is not");
});
it("keeps facilitation employee status, nonsecure/secure conviction distinction and either actor weapon predicate",()=>{
 for(const r of rows.slice(7,12))expect(r.conduct).toContain("OFFICIAL OR EMPLOYEE OF A CORRECTIONAL FACILITY KNOWINGLY");
 expect(rows[9].conduct).toContain("OTHER THAN A SECURE");expect(rows[9].conduct).toContain("AFTER CONVICTION OF A FELONY");expect(rows[10].conduct).toContain("ACTOR OR THE PERSON IN CUSTODY");expect(rows[11].conduct).toContain("Pretrial felony custody alone is not");
 expect(evidence["PE:38.07"].text).toContain("the actor or the person in custody used or threatened to use a deadly weapon to effect the escape");
});
it("preserves separate introduction and inmate alternatives plus intent for useful objects",()=>{
 for(const r of rows.slice(12)){expect(r.conduct).toContain("WITH INTENT TO FACILITATE ESCAPE");expect(r.conduct).toContain("when relying on the person-in-custody recipient alternative");expect(r.conduct).toContain("Introduction into a correctional facility and provision to an inmate are separate");expect(r.penalty).toContain("Actual use or threatened use is not required");expect(r.penalty).toContain("no automatic extension to §38.09");expect(r.references.some(x=>x.section==="38.08")).toBe(false);}
 expect(rows[12].conduct).toContain("introduces into");expect(rows[14].conduct).toContain("person in custody OR an inmate");expect(rows[13].conduct).toContain("a deadly weapon");
});
it("binds differing2007 and2011 transitions and2015 agency nomenclature",()=>{
 expect(bills).toHaveLength(3);for(const b of bills){expect(createHash("sha256").update(b.text).digest("hex")).toBe(b.textSha256);for(const s of b.spans){expect(b.text.slice(s.start,s.end)).toBe(s.text);expect(createHash("sha256").update(s.text).digest("hex")).toBe(s.sha256);}}
 expect(bills[0].spans.find(s=>s.section==="2")!.text).toContain("any element of the offense was committed before");expect(bills[1].spans.find(s=>s.section==="45")!.text).toContain("any element of the violation occurs on or after");expect(bills[2].spans.find(s=>s.section==="143")!.text).toContain("Texas Juvenile Justice Department");expect(bills[2].spans.find(s=>s.section==="151")!.text).toContain("September 1, 2015");
 for(const r of rows){expect(r.conduct).not.toContain("—");expect(r.penalty).not.toContain("—");expect(r.penalty).not.toContain("new 2025");}
});

it("keeps the full contracted-confinement definition distinct from community corrections",()=>{
 expect(evidence["PE:1.07"].text).toContain("(C) a confinement facility operated under contract with any division of the Texas Department of Criminal Justice");
 for(const r of rows.slice(7)){expect(r.conduct).toContain("confinement facilities operated under contract with any division of the Texas Department of Criminal Justice");expect(r.conduct).toContain("community corrections facilities operated by community supervision/corrections departments");expect(r.conduct).not.toContain("TDCJ-contract community corrections");}
});
