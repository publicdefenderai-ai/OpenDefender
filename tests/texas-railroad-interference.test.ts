import {restoreTexasBaselineHistory} from "./fixtures/texas-baseline-history";
import propertyRows from "../shared/texas-property-interference.json";
import arsonRows from "../shared/texas-arson-damage.json";
import baseline from "./fixtures/texas-manifest-compaction-baseline.json";
import orderRows from "../shared/texas-protective-order-followups.json";
import inhalantRows from "../shared/texas-drug-test-inhalants.json";
import {it,expect} from "vitest";
import {createHash} from "node:crypto";
import rows from "../shared/texas-railroad-interference.json";
import evidence from "../scripts/data-review/output/texas-railroad-interference-evidence.json";
import bills from "../scripts/data-review/output/texas-railroad-interference-enactments.json";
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
it("preserves all 772 preceding records and manifest metadata exactly",async()=>{
 const {readFileSync}=await import("node:fs");const {expandTexasManifest}=await import("../server/data/texas-manifest-format");
 const m=expandTexasManifest(JSON.parse(readFileSync("scripts/data-review/output/tx-source-manifest.json","utf8"))) as any;
 const priorIds=[...baseline.recordIds,...orderRows.map(r=>r.id),...inhalantRows.map(r=>r.id),...arsonRows.map(r=>r.id),...propertyRows.map(r=>r.id)];const ids=new Set(priorIds);const prior={...m,source:"Texas Legislative Council TCSS static HTML (tcss.legis.texas.gov/resources)",catalogRecords:m.catalogRecords.filter((r:any)=>ids.has(r.chargeId))};
 expect(prior.catalogRecords.map((r:any)=>r.chargeId)).toEqual(priorIds);
 expect(prior.catalogRecords).toHaveLength(772);expect(createHash("sha256").update(JSON.stringify(restoreTexasBaselineHistory(prior))).digest("hex")).toBe("15b79ff8a29ba46a3d78c3079827217967f47f65c35030cd1ccb20ff201d58cf");
});
it("adds twenty-four exact conduct/grade scopes with independently asserted counts",()=>{
 expect(rows).toHaveLength(24);expect(new Set(rows.map(r=>r.id)).size).toBe(24);expect(rows.filter(r=>r.category==="misdemeanor")).toHaveLength(11);expect(rows.filter(r=>r.category==="felony")).toHaveLength(13);
 expect(rows.filter(r=>r.code==="28.07(b)(1)")).toHaveLength(2);expect(rows.filter(r=>r.code==="28.07(b)(2)(A)")).toHaveLength(1);
 for(const sub of ["B","C","D"])expect(rows.filter(r=>r.code===`28.07(b)(2)(${sub})`)).toHaveLength(7);
});
it("keeps projectile targets and injury grades separate from property-loss branches",()=>{
 for(const r of rows.slice(0,2)){expect(r.conduct).toContain("AT A TRAIN OR RAIL-MOUNTED WORK EQUIPMENT");expect(r.conduct).toContain("does not make lack of effective owner consent an element");expect(r.references.some(d=>d.subdivision==="(c)")).toBe(true);}
 expect(rows[0].penalty).toMatch(/^Class B/);expect(rows[1].penalty).toMatch(/^Third-degree/);expect(rows[1].conduct).toContain("CAUSES BODILY INJURY TO ANOTHER");
 for(const r of rows.slice(3))expect(r.conduct).toContain("not automatically this separate branch");
});
it("preserves knowledge, exact labor qualification and no value ladder for entry",()=>{
 const r=rows[2];expect(r.penalty).toMatch(/^Class C/);expect(r.conduct).toContain("KNOWING that it is railroad property");expect(r.conduct).toContain("OR IS SEEKING TO REPRESENT");expect(r.conduct).toContain("AS LONG AS");expect(r.conduct).toContain("status alone does not establish");expect(r.conduct).toContain("does not automatically excuse separate tampering");expect(r.conduct).toContain("does not turn this entry/remain branch into a value-graded felony");expect(r.references.some(d=>d.subdivision==="(f)")).toBe(true);
});
it("retains every loss threshold and its own exact conduct subdivision",()=>{
 for(const offset of [3,10,17]){const group=rows.slice(offset,offset+7);expect(group.map(r=>r.penalty.split(":")[0])).toEqual(["Class C misdemeanor","Class B misdemeanor","Class A misdemeanor","State jail felony","Third-degree felony","Second-degree felony","First-degree felony"]);
 expect(group.map(r=>r.references[1].subdivision)).toEqual(["(e)","(e)(1)","(e)(2)","(e)(3)","(e)(4)","(e)(5)","(e)(6)"]);
 for(const r of group){expect(r.conduct).toContain("WITHOUT the owner’s effective consent");expect(r.conduct).toContain("No aggregation of unrelated incidents");expect(r.conduct).toContain("greater than $750 but less than $2,500");expect(r.penalty).toContain("any offense element");}}
 expect(rows[3].conduct).toContain("moving, altering or interfering");expect(rows[10].conduct).toContain("TRACK OR RIGHT-OF-WAY");expect(rows[17].conduct).toContain("MOVES ON TRACKS");
});
it("binds the culpability default without treating every unspecific verb as strict liability",()=>{
 for(const r of rows.filter(r=>r.id!=="tx-pc-28-07-entry")){expect(r.conduct).toContain("unless the definition plainly dispenses with it");expect(r.conduct).toContain("intent, knowledge or recklessness");expect(r.conduct).toContain("criminal negligence alone");expect(r.references.some(d=>d.section==="6.02")).toBe(true);}
});
it("keeps chapter punishment condition and dates bounded without arson-only enhancement",()=>{
 for(const r of rows){expect(r.references.some(d=>d.section==="12.50")).toBe(false);if(/^Class [ABC]|^State jail/.test(r.penalty)){expect(r.penalty).toContain("knowingly encouraging or inducing");expect(r.penalty).toContain("February 6, 2024");expect(r.references.some(d=>d.section==="28.10")).toBe(true);}else expect(r.references.some(d=>d.section==="28.10")).toBe(false);}
 for(const b of bills){expect(createHash("sha256").update(b.text).digest("hex")).toBe(b.textSha256);for(const s of b.spans){expect(b.text.slice(s.start,s.end)).toBe(s.text);expect(createHash("sha256").update(s.text).digest("hex")).toBe(s.sha256);}}
 expect(bills[0].spans.find(s=>s.section==="7")!.text).toContain("28.07(e)");expect(bills[0].spans.find(s=>s.section==="30")!.text).toContain("any element");expect(bills[0].spans.find(s=>s.section==="31")!.text).toContain("September 1, 2015");
});
it("retains federal statutory context as labeled context rather than a blanket access determination",async()=>{
 const {default:context}=await import("../scripts/data-review/output/texas-railroad-labor-context.json");expect(context.scope).toContain("does not determine");expect(context.documents).toHaveLength(2);
 for(const d of context.documents){expect(d.url).toMatch(/^https:\/\/www.govinfo.gov\//);expect(d.edition).toBe("2024");expect(createHash("sha256").update(d.text).digest("hex")).toBe(d.textSha256);for(const s of d.spans){expect(d.text.slice(s.start,s.end)).toBe(s.text);expect(createHash("sha256").update(s.text).digest("hex")).toBe(s.sha256);}}
 expect(context.documents[1].text).toContain("organize and bargain collectively");expect(rows[2].conduct).toContain("applicable agreement and governing federal law");
});

it("keeps the complete railroad relationship definition and readable authored punctuation",()=>{
 for(const r of rows){expect(r.conduct).toContain("owned, leased, operated or possessed");expect(r.conduct).not.toContain("—");expect(r.penalty).not.toContain("—");}
});
