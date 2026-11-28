import priorities from "../scripts/data-review/output/texas-mail-identity-priorities.json";
import { createHash } from "node:crypto";
import { expect, it } from "vitest";
import rows from "../shared/texas-mail-identity.json";
import evidence from "../scripts/data-review/output/texas-mail-identity-evidence.json";
import enactments from "../scripts/data-review/output/texas-mail-identity-enactments.json";
import { chargeCategories, criminalCharges, getChargeById, getInstructionRef, getVerifiedCitation } from "../shared/criminal-charges";
import { getChargeExplanation } from "../shared/charge-explanations";
import { resolveGuidanceCharge } from "../shared/guidance-charge-resolution";
import { loadTexasAuthorityManifest } from "../server/data/texas-manifest-loader";
import { buildTexasManifestRecord, buildTexasSourceDatabaseSeed, parseTexasCitation } from "../server/data/texas-source-database-seed";

import { texasReviewedCitation } from "../shared/texas-reviewed";
const row=(id:string)=>rows.find(r=>r.id===`tx-pc-${id}`)!;
it("counts 23 scopes without publishing the colliding mail-key section",()=>{
 expect(rows).toHaveLength(23);expect(new Set(rows.map(r=>r.id)).size).toBe(23);expect(rows.filter(r=>r.category==="misdemeanor")).toHaveLength(5);expect(rows.filter(r=>r.category==="felony")).toHaveLength(18);
 expect(rows.filter(r=>r.references[0].section==="31.20")).toHaveLength(20);expect(rows.filter(r=>r.references[0].section==="31.11")).toHaveLength(3);expect(rows.some(r=>r.references[0].section==="32.56")).toBe(false);
 expect(getChargeById("tx-pc-32-56-mail-key-ordinary")).toBeUndefined();expect(getChargeById("tx-pc-32-56-mail-key-repeat")).toBeUndefined();
 expect(priorities.rows.map(r=>r.rank)).toEqual([137,179]);expect(priorities.rows.reduce((n,r)=>n+r.adult,0)).toBe(897);
});
it("distinguishes ordinary addressees, identifying-information addressees and instrument counts",()=>{
 for(const kind of ["deprive","instrument"]){["under-10","10-29","30-plus"].forEach((v,i)=>expect(row(`31-20-${kind}-${v}`).penalty).toMatch([/^Class A/,/^State jail/,/^Third-degree/][i]));expect(row(`31-20-${kind}-under-10`).conduct).toContain("fewer than 10 addressees");}
 ["under-10","10-19","20-49","50-plus"].forEach((v,i)=>expect(row(`31-20-identity-${v}`).penalty).toMatch([/^State jail/,/^Third-degree/,/^Second-degree/,/^First-degree/][i]));
 ["up-to-5","6-9","10-49","50-plus"].forEach((v,i)=>expect(row(`31-20-negotiable-${v}`).penalty).toMatch([/^State jail/,/^Third-degree/,/^Second-degree/,/^First-degree/][i]));
 expect(row("31-20-negotiable-up-to-5").conduct).toContain("Exactly five instruments remain in its lowest tier");expect(row("31-20-negotiable-6-9").conduct).toContain("more than five but fewer than 10");expect(row("31-20-identity-20-49").conduct).toContain("at least 20 but fewer than 50 addressees");
});
it("requires facilitation intent and applies age/disability only to specified lower enhanced tiers",()=>{
 expect(row("31-20-identity-under-10").conduct).toContain("actor must intend to facilitate an offense under §32.51");expect(row("31-20-negotiable-up-to-5").conduct).toContain("specific offense under Chapter 32");
 for(const [kind,ids]of [["identity",["under-10","10-19","20-49"]],["negotiable",["up-to-5","6-9","10-49"]]] as const){ids.forEach((v,i)=>{const r=row(`31-20-${kind}-${v}-vulnerable`);expect(r.penalty).toMatch([/^Third-degree/,/^Second-degree/,/^First-degree/][i]);expect(r.conduct).toContain("KNOWN or had REASON TO BELIEVE");expect(r.conduct).toContain("listed defined conditions OR");});expect(row(`31-20-${kind}-50-plus-vulnerable`)).toBeUndefined();}
 expect(rows.filter(r=>r.id.endsWith("vulnerable"))).toHaveLength(6);
});
it("retains distinct rebuttable presumptions, lawful-business exclusion and the 2025 boundary",()=>{
 for(const r of rows.filter(r=>r.references[0].section==="31.20")){expect(r.conduct).toContain("FIVE ADDRESSEES");expect(r.conduct).toContain("FIVE NEGOTIABLE INSTRUMENTS");expect(r.conduct).toContain("permissive jury inferences");expect(r.conduct).toContain("Neither presumption applies");expect(r.penalty).toContain("If ANY offense element predates");expect(r.penalty).toContain("former mailbox-or-premises restriction");}
});
it("retains the identification-number affirmative defenses and two knowledge alternatives",()=>{
 for(const id of ["alter","known","reasonable"]){const r=row(`31-11-${id}`);expect(r.penalty).toMatch(/^Class A/);expect(r.conduct).toContain("AFFIRMATIVE DEFENSE");expect(r.conduct).toContain("owner’s effective consent");expect(r.conduct).toContain("does not independently prove a separate theft");}
 expect(row("31-11-known").conduct).toContain("while KNOWING");expect(row("31-11-reasonable").conduct).toContain("REASONABLE PERSON IN THE ACTOR’S POSITION");
});
it("round-trips the exact negotiable-instrument citation and binds amendment spans",()=>{
 const ref={code:"BC",section:"3.104",subdivision:null};expect(texasReviewedCitation(ref)).toBe("Tex. Bus. & Com. Code § 3.104");expect(parseTexasCitation(texasReviewedCitation(ref))).toEqual([ref]);expect(parseTexasCitation("Tex. Business & Commerce Code § 3.104")).toEqual([ref]);
 for(const d of enactments.documents){expect(createHash("sha256").update(d.text).digest("hex")).toBe(d.textSha256);for(const s of d.spans){expect(d.text.slice(s.start,s.end)).toBe(s.text);expect(createHash("sha256").update(s.text).digest("hex")).toBe(s.sha256);}}
 const bill=(id:string,sec:string)=>enactments.documents.find(d=>d.id===id)!.spans.find(s=>s.section===sec)!.text;
 expect(bill("SB01281","2")).toContain("[ from another person's mailbox or premises ]");expect(bill("SB01281","4")).toContain("any element");expect(bill("SB01281","5")).toContain("September 1, 2025");expect(bill("HB00037","2")).toContain("September 1, 2019");expect(bill("HB03097","3J.02")).toContain("Subsection (b), Section 31.11");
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
    expect(chargeCategories["Theft Crimes"]).toContain(r.id);
    for(const lang of ["en","es","zh"]) expect(getChargeExplanation(r.name,"TX",lang,r.id)).toMatchObject({plainSummary:r.conduct,degreeContext:r.penalty,untranslated:lang!=="en",translationDraft:false});
    expect(resolveGuidanceCharge({id:r.id,name:r.name,code:r.code,classification:r.category},"TX")).toMatchObject({id:r.id});
    expect(resolveGuidanceCharge({name:r.name,code:r.code,classification:r.category},"TX")).toBeUndefined();
  }
});
