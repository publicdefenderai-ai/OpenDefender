import { createHash } from "node:crypto";
import { describe, it, expect } from "vitest";
import candidate from "../scripts/data-review/output/texas-mail-key-candidate.json";
import { extractTexasEnactment } from "../scripts/data-review/lib/texas-enactment";
import { checkTexasMailKeyCandidate } from "../scripts/data-review/check-texas-mail-key-candidate";
import { loadTexasAuthorityManifest } from "../server/data/texas-manifest-loader";
import { texasReviewedRecords } from "../shared/texas-reviewed";

describe("enactment-specific mail-key research", () => {
 it("replays enacted conduct and grading without adding eligible records", () => {
  expect(checkTexasMailKeyCandidate()).toMatchObject({scopes:2,artifactScope:"historical_research_only",currentCatalogAssessed:false});
  expect(candidate.scopes.map(r=>r.degree)).toEqual(["F3","F2"]);
  expect(candidate.scopes.every(r=>r.conductSubdivision==="(b)"&&r.gradingSubdivision==="(c)")).toBe(true);
  expect(candidate.scopes[1].condition).toContain("under this section");
  const manifest=loadTexasAuthorityManifest();
  for(const row of candidate.scopes){expect(manifest.catalogRecords.find(r=>r.chargeId===row.id)?.disposition).toBe("exact_alias_rename");expect(texasReviewedRecords.find(r=>r.id===row.id)?.references[0]).toMatchObject({section:"32.56",subdivision:"(b)",enactment:{chapter:814,bill:"S.B. 1281",section:3}});}
  // Historical candidate replay itself remains read-only; separate published rows supply eligibility.
 });
 it("rejects altered research grades, prior conditions and subdivision bindings",()=>{
  for(const field of ["degree","condition","conductSubdivision","gradingSubdivision"] as const){
   const packet=structuredClone(candidate);packet.scopes[1][field]+=" changed";
   expect(()=>checkTexasMailKeyCandidate(packet)).toThrow(/scope mapping/);
  }
 });
 it("rejects coordinated date and footer changes even with a recomputed source hash",()=>{
  const packet=structuredClone(candidate);
  const oldFooter=`Added by ${packet.enactment.act}, eff. ${packet.enactment.effectiveDate}.`;
  packet.enactment.effectiveDate="September 2, 2025";
  packet.document.effectiveDateStart=packet.enactment.effectiveDate;
  packet.document.text=packet.document.text.replace(oldFooter,`Added by ${packet.enactment.act}, eff. ${packet.enactment.effectiveDate}.`);
  expect(packet.document.text).not.toBe(candidate.document.text);
  packet.document.textSha256=createHash("sha256").update(packet.document.text).digest("hex");
  expect(()=>checkTexasMailKeyCandidate(packet)).toThrow(/Enactment identity/);
 });
 it.each(["code","section","sourceUrl","effectiveDateStart"] as const)("rejects changed document %s",field=>{
  const packet=structuredClone(candidate);packet.document[field]+=" changed";
  expect(()=>checkTexasMailKeyCandidate(packet)).toThrow(/Document identity/);
 });
 it("extracts the mail-key body, never the first gift-card (b)/(c)",()=>{
  const r=extractTexasEnactment(candidate.document.text,candidate.enactment);
  expect(candidate.document.text.slice(r.start,r.end)).toBe(r.text);
  expect(r.text).toContain('"Postal service"');expect(r.text).not.toContain("gift card");expect(r.text).not.toContain("artificially generated");
 });
 it.each(["act","title","effectiveDate","section"] as const)("rejects a mismatched %s",field=>{
  expect(()=>extractTexasEnactment(candidate.document.text,{...candidate.enactment,[field]:candidate.enactment[field]+" changed"})).toThrow();
 });
 it("rejects duplicate enactment blocks and conflicting history",()=>{
  expect(()=>extractTexasEnactment(candidate.document.text+" "+candidate.document.text,candidate.enactment)).toThrow(/duplicate/);
  expect(()=>extractTexasEnactment(candidate.document.text.replace(`Added by ${candidate.enactment.act},`,"Added by a different Act,"),candidate.enactment)).toThrow(/history/);
 });
 it("rejects missing mail text even when sibling references name its Act",()=>{
  const r=extractTexasEnactment(candidate.document.text,candidate.enactment);
  expect(()=>extractTexasEnactment(candidate.document.text.slice(0,r.start)+candidate.document.text.slice(r.end),candidate.enactment)).toThrow();
 });
});
