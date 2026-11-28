import priorities from "../scripts/data-review/output/texas-supervision-obstruction-priorities.json";
import { createHash } from "node:crypto";
import { expect, it } from "vitest";
import rows from "../shared/texas-supervision-obstruction.json";
import evidence from "../scripts/data-review/output/texas-supervision-obstruction-evidence.json";
import enactments from "../scripts/data-review/output/texas-supervision-obstruction-enactments.json";
import { chargeCategories, criminalCharges, getChargeById, getInstructionRef, getVerifiedCitation } from "../shared/criminal-charges";
import { getChargeExplanation } from "../shared/charge-explanations";
import { resolveGuidanceCharge } from "../shared/guidance-charge-resolution";
import { loadTexasAuthorityManifest } from "../server/data/texas-manifest-loader";
import { buildTexasManifestRecord, buildTexasSourceDatabaseSeed, parseTexasCitation } from "../server/data/texas-source-database-seed";

const row=(id:string)=>rows.find(r=>r.id===`tx-pc-${id}`)!;
it("independently accounts for six hindering scopes and two scopes for each other section",()=>{
 expect(rows).toHaveLength(10);expect(new Set(rows.map(r=>r.id)).size).toBe(10);
 expect(rows.filter(r=>r.references[0].section==="38.05")).toHaveLength(6);
 expect(rows.filter(r=>r.references[0].section==="38.112")).toHaveLength(2);expect(rows.filter(r=>r.references[0].section==="38.14")).toHaveLength(2);
 expect(rows.filter(r=>r.category==="felony")).toHaveLength(7);
 for(const k of ["harbor","means","warn"]){expect(row(`38-05-${k}-ordinary`).penalty).toMatch(/^Class A/);expect(row(`38-05-${k}-known-felony`).penalty).toMatch(/^Third-degree/);}
 expect(row("38-112-ordinary").penalty).toMatch(/^State jail/);expect(row("38-112-super-intensive").penalty).toMatch(/^Third-degree/);expect(row("38-14-take").penalty).toMatch(/^Third-degree/);expect(row("38-14-attempt").penalty).toMatch(/^State jail/);
 expect(priorities.rows.map(r=>r.rank)).toEqual([167,169,194]);expect(priorities.rows.reduce((n,r)=>n+r.adult,0)).toBe(982);
});
it("requires actual qualifying felony status and knowledge, and limits the warning defense",()=>{
 for(const k of ["harbor","means","warn"]){const r=row(`38-05-${k}-known-felony`);expect(r.conduct).toContain("actor must KNOW");expect(r.conduct).toContain("actual");expect(r.conduct).toContain("alleged by petition");expect(r.conduct).toContain("actor’s own felony history does not substitute");}
 expect(row("38-05-warn-ordinary").conduct).toContain("bring the person into compliance");expect(row("38-05-means-ordinary").conduct).not.toContain("is a statutory defense");
});
it("keeps monitoring prerequisites, medical necessity and special program distinct",()=>{
 for(const r of rows.filter(r=>r.references[0].section==="38.112")){expect(r.conduct).toContain("REQUIRED");expect(r.conduct).toContain("KNOWINGLY");expect(r.conduct).toContain("health care provider");expect(r.conduct).toContain("MEDICAL NECESSITY");expect(r.conduct).toContain("technical failure");expect(r.penalty).toContain("stacking is not automatic");expect(r.penalty).toContain("September 1, 2023");expect(r.references.some(x=>x.section==="42.08"&&x.subdivision==="(b-1)")).toBe(true);}
 expect(row("38-112-super-intensive").conduct).toContain("not merely on ordinary parole");
});
it("preserves force, the listed person's weapon, the excessive-force defense and 2019 transition",()=>{
 for(const r of rows.filter(r=>r.references[0].section==="38.14")){expect(r.conduct).toContain("WITH FORCE");expect(r.conduct).toContain("that protected person’s firearm");expect(r.conduct).toContain("EXCEEDING the amount permitted by law");expect(r.conduct).toContain("permissive inference");expect(r.penalty).toContain("removed the former additional intention-to-harm element");expect(r.penalty).toContain("If ANY element occurred earlier");}
 expect(row("38-14-attempt").conduct).toContain("do not apply a further generic attempt-grade reduction");
});
it("binds enrolled amendments and retains the earlier-law transition",()=>{
 for(const d of enactments.documents){expect(createHash("sha256").update(d.text).digest("hex")).toBe(d.textSha256);for(const s of d.spans){expect(d.text.slice(s.start,s.end)).toBe(s.text);expect(createHash("sha256").update(s.text).digest("hex")).toBe(s.sha256);}}
 const bill=(id:string,sec:string)=>enactments.documents.find(d=>d.id===id)!.spans.find(s=>s.section===sec)!.text;
 expect(bill("SB01754","1")).toContain("[ with the intention of harming");expect(bill("SB01754","2")).toContain("any element");expect(bill("SB01004","3")).toContain("September 1, 2023");expect(bill("HB00008","4.01")).toContain("any element");
});
it("withdraws the unbounded felony identity without substituting one of six successors",()=>{
 expect(getChargeById("tx-accessory-after-the-fact")).toBeUndefined();
 for(const c of [{id:"tx-accessory-after-the-fact",name:"Accessory After the Fact",code:"MPC § 2.07 / TX accessory statute",classification:"felony"},{name:"Hindering Apprehension or Prosecution",code:"38.05",classification:"felony"},{name:"Accessory After the Fact",code:"MPC § 2.07 / TX accessory statute",classification:"felony"}])expect(resolveGuidanceCharge(c,"TX")).toBeUndefined();
 const m=loadTexasAuthorityManifest();expect(m.catalogRecords.find(r=>r.chargeId==="tx-accessory-after-the-fact")).toMatchObject({disposition:"require_exact_reselection",provisions:[]});expect(buildTexasSourceDatabaseSeed(m).selectableChargeIds).not.toContain("tx-accessory-after-the-fact");
 const stale=structuredClone(m);stale.catalogRecords.find(r=>r.chargeId==="tx-accessory-after-the-fact")!.disposition="exact_alias_rename";expect(()=>buildTexasSourceDatabaseSeed(stale)).toThrow("Legacy Texas hindering identity requires exact reselection");
});
it("rebuilds exact records, rejects changed/missing evidence, and preserves saved-ID and language boundaries", () => {
  const sources=new Map(Object.entries(evidence)); const manifest=loadTexasAuthorityManifest();
  const generatedAt=new Date(Math.max(...Object.values(evidence).map(doc=>Date.parse(doc.retrievedAt))));
  for (const r of rows) {
    const charge=getChargeById(r.id)!;
    const docs=r.references.map(ref=>{
      const d=sources.get(ref.code+":"+ref.section)!;
      expect(d.textSha256).toBe(createHash("sha256").update(d.text).digest("hex"));
      expect(d.snapshotHash).toBe(createHash("sha256").update(JSON.stringify(d.text)).digest("hex"));
      return {...d,retrievedAt:new Date(d.retrievedAt)};
    });
    expect(buildTexasManifestRecord(charge,docs,generatedAt)).toEqual(manifest.catalogRecords.find(record=>record.chargeId===r.id));
    expect(buildTexasManifestRecord(charge,docs.slice(1),generatedAt).provisions).toHaveLength(0);
    expect(buildTexasManifestRecord(charge,docs.map((d,i)=>i===0?{...d,text:d.text+" changed"}:d),generatedAt).provisions).toHaveLength(0);
    expect(getVerifiedCitation(charge)).toBe(r.citation);expect(getInstructionRef(charge)).toBeNull();
    expect(chargeCategories["Public Order"]).toContain(r.id);
    for(const lang of ["en","es","zh"]) expect(getChargeExplanation(r.name,"TX",lang,r.id)).toMatchObject({plainSummary:r.conduct,degreeContext:r.penalty,untranslated:lang!=="en",translationDraft:false});
    expect(resolveGuidanceCharge({id:r.id,name:r.name,code:r.code,classification:r.category},"TX")).toMatchObject({id:r.id});
    expect(resolveGuidanceCharge({name:r.name,code:r.code,classification:r.category},"TX")).toBeUndefined();
  }
});
