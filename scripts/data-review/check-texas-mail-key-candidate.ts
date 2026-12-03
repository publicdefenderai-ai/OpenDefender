import { createHash } from "node:crypto";
import candidate from "./output/texas-mail-key-candidate.json";
import bills from "./output/texas-mail-identity-enactments.json";
import { extractTexasEnactment } from "./lib/texas-enactment";


const EXPECTED_ENACTMENT = {
  section: "32.56",
  act: "Acts 2025, 89th Leg., R.S., Ch. 814 (S.B. 1281), Sec. 3",
  title: "UNLAWFUL CONDUCT INVOLVING MAIL RECEPTACLE KEY OR LOCK.",
  effectiveDate: "September 1, 2025",
} as const;

export function checkTexasMailKeyCandidate(packet: typeof candidate = candidate) {
  for (const field of Object.keys(EXPECTED_ENACTMENT) as (keyof typeof EXPECTED_ENACTMENT)[]) {
    if (packet.enactment[field] !== EXPECTED_ENACTMENT[field]) throw new Error("Enactment identity changed");
  }
  if (packet.document.code !== "PE" || packet.document.section !== EXPECTED_ENACTMENT.section ||
      packet.document.sourceUrl !== "https://tcss.legis.texas.gov/resources/PE/htm/PE.32.htm#32.56" ||
      packet.document.effectiveDateStart !== EXPECTED_ENACTMENT.effectiveDate) throw new Error("Document identity changed");
  const expectedScopes = [
    { id: "tx-pc-32-56-mail-key-ordinary", conductSubdivision: "(b)", gradingSubdivision: "(c)", degree: "F3", condition: "Ordinary offense; repeat condition not established." },
    { id: "tx-pc-32-56-mail-key-repeat", conductSubdivision: "(b)", gradingSubdivision: "(c)", degree: "F2", condition: "Shown at trial that the actor has previously been convicted of an offense under this section." },
  ];
  if (JSON.stringify(packet.scopes) !== JSON.stringify(expectedScopes)) throw new Error("Research scope mapping changed");
  const hash = (text: string) => createHash("sha256").update(text).digest("hex");
  if (hash(packet.document.text) !== packet.document.textSha256) throw new Error("Section text changed");
  const extracted = extractTexasEnactment(packet.document.text, EXPECTED_ENACTMENT);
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
  if (!bill.spans.find(s => s.section === "4")!.text.includes("any element") || !bill.spans.find(s => s.section === "5")!.text.includes(EXPECTED_ENACTMENT.effectiveDate)) throw new Error("Transition evidence missing");
  if (packet.status !== "research_only_not_eligible") throw new Error("Historical candidate status changed");
  // This retained research artifact remains immutable; later catalog publication is verified separately.
  return { scopes: packet.scopes.length, enactedTextSha256: extracted.sha256, artifactScope: "historical_research_only", currentCatalogAssessed: false };
}
if (process.argv[1]?.endsWith("check-texas-mail-key-candidate.ts")) console.log(JSON.stringify(checkTexasMailKeyCandidate()));
