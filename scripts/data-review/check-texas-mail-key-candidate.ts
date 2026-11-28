import { createHash } from "node:crypto";
import candidate from "./output/texas-mail-key-candidate.json";
import bills from "./output/texas-mail-identity-enactments.json";
import { extractTexasEnactment } from "./lib/texas-enactment";
import { criminalCharges } from "../../shared/criminal-charges";

export function checkTexasMailKeyCandidate(packet: typeof candidate = candidate) {
  const expectedScopes = [
    { id: "tx-pc-32-56-mail-key-ordinary", conductSubdivision: "(b)", gradingSubdivision: "(c)", degree: "F3", condition: "Ordinary offense; repeat condition not established." },
    { id: "tx-pc-32-56-mail-key-repeat", conductSubdivision: "(b)", gradingSubdivision: "(c)", degree: "F2", condition: "Shown at trial that the actor has previously been convicted of an offense under this section." },
  ];
  if (JSON.stringify(packet.scopes) !== JSON.stringify(expectedScopes)) throw new Error("Research scope mapping changed");
  const hash = (text: string) => createHash("sha256").update(text).digest("hex");
  if (hash(packet.document.text) !== packet.document.textSha256) throw new Error("Section text changed");
  const extracted = extractTexasEnactment(packet.document.text, packet.enactment);
  const bill = bills.documents.find(d => d.id === "SB01281")!;
  if (hash(bill.text) !== bill.textSha256) throw new Error("Bill text changed");
  for (const span of bill.spans) {
    if (bill.text.slice(span.start, span.end) !== span.text || hash(span.text) !== span.sha256) throw new Error("Bill span changed");
  }
  const enacted = bill.spans.find(s => s.section === "3")!.text;
  // The enrolled section contains the identical codified body, independent of sibling-version order.
  if (!enacted.includes(extracted.text)) throw new Error("Codified and enacted mail-key text differ");
  for (const phrase of ["intent to harm or defraud another or to deprive another of that person's property", "obtains, possesses, duplicates, transfers, or uses", "previously convicted of an offense under this section", "felony of the third degree", "felony of the second degree"]) {
    if (!extracted.text.includes(phrase)) throw new Error(`Missing mail-key predicate: ${phrase}`);
  }
  if (!bill.spans.find(s => s.section === "4")!.text.includes("any element") || !bill.spans.find(s => s.section === "5")!.text.includes("September 1, 2025")) throw new Error("Transition evidence missing");
  if (packet.status !== "research_only_not_eligible" || packet.scopes.some(row => criminalCharges.some(charge => charge.id === row.id))) throw new Error("Held scope became catalog eligible");
  return { scopes: packet.scopes.length, enactedTextSha256: extracted.sha256, catalogAdditions: 0 };
}
if (process.argv[1]?.endsWith("check-texas-mail-key-candidate.ts")) console.log(JSON.stringify(checkTexasMailKeyCandidate()));
