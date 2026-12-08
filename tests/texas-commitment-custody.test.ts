import {restoreTexasBaselineHistory} from "./fixtures/texas-baseline-history";
import escapeRows from "../shared/texas-escape-custody.json";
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
import rows from "../shared/texas-commitment-custody.json";
import evidence from "../scripts/data-review/output/texas-commitment-custody-evidence.json";
import bills from "../scripts/data-review/output/texas-commitment-custody-enactments.json";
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
it("preserves all 854 preceding records and manifest metadata exactly",async()=>{
 const {readFileSync}=await import("node:fs");const {expandTexasManifest}=await import("../server/data/texas-manifest-format");
 const m=expandTexasManifest(JSON.parse(readFileSync("scripts/data-review/output/tx-source-manifest.json","utf8"))) as any;
 const priorIds=[...baseline.recordIds,...orderRows.map(r=>r.id),...inhalantRows.map(r=>r.id),...arsonRows.map(r=>r.id),...propertyRows.map(r=>r.id),...railroadRows.map(r=>r.id),...instrumentRows.map(r=>r.id),...retailRows.map(r=>r.id),...escapeRows.map(r=>r.id)];const ids=new Set(priorIds);const prior={...m,source:"Texas Legislative Council TCSS static HTML (tcss.legis.texas.gov/resources)",catalogRecords:m.catalogRecords.filter((r:any)=>ids.has(r.chargeId))};
 expect(prior.catalogRecords.map((r:any)=>r.chargeId)).toEqual(priorIds);
 expect(prior.catalogRecords).toHaveLength(854);expect(createHash("sha256").update(JSON.stringify(restoreTexasBaselineHistory(prior))).digest("hex")).toBe("42285360a925bd48d98dc7bee8c8cdcc5ece328fd8a66db433b971a1908d0a73");
});
it("covers all three commitment grounds and every sectionwide grade without inventing juvenile convictions",()=>{
 expect(rows).toHaveLength(35);expect(new Set(rows.map(r=>r.id)).size).toBe(35);expect(rows.filter(r=>r.category==="misdemeanor")).toHaveLength(15);expect(rows.filter(r=>r.category==="felony")).toHaveLength(20);
 for(let b=0;b<3;b++){const group=rows.slice(b*5,b*5+5);expect(group.map(r=>r.references[1].subdivision)).toEqual(['(c)','(d)(1)','(d)(2)','(e)(1)','(e)(2)']);expect(group.map(r=>r.penalty.split(':')[0])).toEqual(['Class A misdemeanor','Third-degree felony','Third-degree felony','Second-degree felony','Second-degree felony']);for(const r of group){expect(r.conduct).toContain('KNOWINGLY causing or facilitating');expect(r.conduct).toContain('DOES NOT REQUIRE the actor to be a facility official or employee');}expect(group[1].conduct).toContain('SEPARATELY');expect(group[2].conduct).toContain('AFTER CONVICTION OF A FELONY');expect(group[4].conduct).toContain('independent criminal-conviction');}
 expect(rows[0].conduct).toContain('juvenile adjudication ordinarily is not a criminal conviction');expect(rows[5].conduct).toContain('INVOLUNTARY COMMITMENT FOR MENTAL ILLNESS');expect(rows[10].conduct).toContain('INVOLUNTARY COMMITMENT FOR CHEMICAL DEPENDENCY');
 expect(evidence['FA:51.13'].text).toContain('is not a conviction of crime');
});
it("requires actual custody and the correct commitment without inferring it from outpatient or voluntary services",async()=>{
 for(const r of rows.slice(0,15)){expect(r.conduct).toContain('does not dispense with the actual custody');expect(r.conduct).toContain('ANY DIVISION of TDCJ');}
 for(const r of rows.slice(5,10))expect(r.conduct).toContain('an outpatient order does not automatically establish physical custody');
 for(const r of rows.slice(10,15))expect(r.conduct).toContain('not inferred from participation in treatment');
 const c=(await import('../scripts/data-review/output/texas-commitment-custody-context.json')).default;expect(createHash('sha256').update(c.document.text).digest('hex')).toBe(c.document.textSha256);expect(c.document.text).toContain('only if a specific appropriation');expect(c.scope).toContain('not resolved here');expect(rows.every(r=>r.references.every(x=>x.section!=='572.001'))).toBe(true);
});
it("preserves all three unauthorized-absence elements and the community-service limitation",()=>{
 for(const r of rows.slice(15,17)){expect(r.conduct).toContain('ALL THREE');expect(r.conduct).toContain('DETENTION OR TREATMENT IN A COMMUNITY CORRECTIONS FACILITY OR COUNTY CORRECTIONAL CENTER');expect(r.conduct).toContain('WITHOUT THE APPROVAL');expect(r.conduct).toContain('alone is not enough');expect(r.penalty).toMatch(/^State jail felony/);}
 expect(rows[15].conduct).toContain('FAILS TO REPORT TO');expect(rows[16].conduct).toContain('LEAVES');
});
it("excludes38.11 items only from general contraband and distinguishes three methods and both grades",()=>{
 for(let n=0;n<3;n++){expect(rows[17+n*2].references[0].subdivision).toBe(`(a)(${n+1})`);expect(rows[17+n*2].penalty).toMatch(/^Class C/);expect(rows[18+n*2].penalty).toMatch(/^Class B/);expect(rows[18+n*2].conduct).toContain('EMPLOYEE OR VOLUNTEER');}
 for(const r of rows.slice(17,23)){expect(r.conduct).toContain('ALTERED TO ACCOMMODATE');expect(r.conduct).toContain('EXCLUDES ITEMS SPECIFICALLY PROHIBITED BY §38.11');}
});
it("keeps all drone exemptions, exact height and separate contact/interference conduct",()=>{
 for(let n=0;n<3;n++){const group=rows.slice(23+n*4,27+n*4);expect(group.map(r=>r.penalty.split(':')[0])).toEqual(['Class B misdemeanor','Class A misdemeanor','State jail felony','State jail felony']);for(const r of group){expect(r.references[0].subdivision).toBe(`(b)(${n+1})`);expect(r.conduct).toContain('INTENTIONALLY OR KNOWINGLY');expect(r.conduct).toContain('PRIOR WRITTEN CONSENT');expect(r.conduct).toContain('Under §38.115(c), the offense DOES NOT APPLY');expect(r.conduct).toContain('law-enforcement direction/on its behalf');expect(r.conduct).toContain('does not incorporate §38.114');}expect(group[1].conduct).toContain('PREVIOUSLY BEEN CONVICTED UNDER THIS SECTION');expect(group[2].conduct).toContain('TO A PERSON IN CUSTODY');expect(group[3].conduct).toContain('INTRODUCE CONTRABAND INTO');}
 expect(rows[23].conduct).toContain('Exactly 400 feet is included');expect(rows[27].conduct).toContain('INCLUDING A PERSON OR OBJECT');expect(rows[31].conduct).toContain('CLOSE ENOUGH TO INTERFERE WITH OPERATIONS OR CAUSE A DISTURBANCE');
});
it("binds enacted dates without transplanting a Government Code transition to the new Penal Code offense",()=>{
 for(const b of bills){expect(createHash('sha256').update(b.text).digest('hex')).toBe(b.textSha256);for(const s of b.spans){expect(b.text.slice(s.start,s.end)).toBe(s.text);expect(createHash('sha256').update(s.text).digest('hex')).toBe(s.sha256);}}
 const drone=bills.find(b=>b.id==='HB03075-88R')!;expect(drone.spans.find(s=>s.section==='5')!.text).toContain('Section 423.0045, Government Code');expect(drone.spans.find(s=>s.section==='6')!.text).toContain('September 1, 2023');
 const general=bills.find(b=>b.id==='HB00549-79R')!;expect(general.spans.find(s=>s.section==='3')!.text).toContain('two-thirds');expect(evidence['PE:38.114'].text).toContain('June 17, 2005');
 for(const r of rows.slice(23))expect(r.penalty).toContain('not this newly enacted Penal Code section');
 for(const r of rows){expect(r.conduct).not.toContain('—');expect(r.penalty).not.toContain('—');}
});
