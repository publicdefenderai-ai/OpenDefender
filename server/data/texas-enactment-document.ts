import { createHash } from "node:crypto";
import { extractTexasEnactment } from "../../scripts/data-review/lib/texas-enactment";
import { texasEnactmentCitation, texasEnactmentReader, texasEnactmentToken, TEXAS_MAIL_KEY_ENACTMENT, TEXAS_GIFT_CARD_ENACTMENT, TEXAS_REAL_PROPERTY_ENACTMENT, TEXAS_MEDIA_ENACTMENT, type TexasEnactmentIdentity } from "../../shared/texas-enactment-identity";
import type { TexasSourceDocument } from "./texas-source-database-seed";

export const TEXAS_MAIL_KEY_FULL_HASH = "a020c7002719ab80b9e50b8580d4e84ee0b2d2892491f1f8badba3351cc2a7a0";
export const TEXAS_MAIL_KEY_SELECTED_HASH = "4133b92730e6ca5800b46638abbb2a56d134fce0bce28a9de23fc2a952f2f554";
export const TEXAS_GIFT_CARD_SELECTED_HASH = "870ca5fe4e6178961cd859ddbf62d4ad7bda9630462a3ad2e0a19e9c806fb036";
export const TEXAS_REAL_PROPERTY_SELECTED_HASH = "2310feef972fa7f6686bb58e131291e5d3ccb8c884a0275223101755eb52d7b8";
export const TEXAS_MEDIA_SELECTED_HASH = "8267be1e962fca9acd769fe4d72f2bad41049134c426240d265b10c2b60545d2";
const selections = [
  { identity: TEXAS_MEDIA_ENACTMENT, title: "FINANCIAL ABUSE USING ARTIFICIALLY GENERATED MEDIA OR PHISHING.", hash: TEXAS_MEDIA_SELECTED_HASH },
  { identity: TEXAS_REAL_PROPERTY_ENACTMENT, title: "FALSE, FRAUDULENT, OR FICTITIOUS DOCUMENT CONVEYING REAL PROPERTY INTEREST.", hash: TEXAS_REAL_PROPERTY_SELECTED_HASH },
  { identity: TEXAS_MAIL_KEY_ENACTMENT, title: "UNLAWFUL CONDUCT INVOLVING MAIL RECEPTACLE KEY OR LOCK.", hash: TEXAS_MAIL_KEY_SELECTED_HASH },
  { identity: TEXAS_GIFT_CARD_ENACTMENT, title: "FRAUDULENT USE, POSSESSION, OR TAMPERING WITH GIFT CARD, GIFT CARD PACKAGING, OR GIFT CARD DATA OR REDEMPTION INFORMATION.", hash: TEXAS_GIFT_CARD_SELECTED_HASH },
];
const URL = "https://tcss.legis.texas.gov/resources/PE/htm/PE.32.htm#32.56";
const DATE = "September 1, 2025";
export interface TexasEnactmentEvidence {
  fullText: string;
  fullTextSha256: string;
  fullSourceUrl: string;
  start: number;
  end: number;
  selectedTextSha256: string;
}
const hash = (text: string) => createHash("sha256").update(text).digest("hex");
/** Explicit projection; never selects a version from a title, first match, or generic source key. */
export function selectTexasEnactmentDocument(document: TexasSourceDocument, enactment: TexasEnactmentIdentity): TexasSourceDocument {
  const reader = texasEnactmentReader({ ...document, enactment })!;
  const selection = selections.find(item => texasEnactmentToken(item.identity) === texasEnactmentToken(enactment));
  if (!selection) throw new Error("Unreviewed Texas enactment projection");
  if (document.enactment !== undefined || document.enactmentEvidence !== undefined ||
      document.sourceUrl !== URL || document.effectiveDateStart !== DATE ||
      hash(document.text) !== TEXAS_MAIL_KEY_FULL_HASH || !Number.isFinite(document.retrievedAt.getTime()) ||
      document.retrievedAt.getTime() < Date.parse(DATE)) throw new Error("Unverified full Texas enactment source");
  const selected = extractTexasEnactment(document.text, { section: document.section,
    act: texasEnactmentCitation(enactment), title: selection.title, effectiveDate: DATE });
  if (selected.sha256 !== selection.hash) throw new Error("Unverified selected Texas enactment text");
  return { ...document, title: selection.title, text: selected.text, sourceUrl: reader.url,
    enactment: { ...enactment }, enactmentEvidence: { fullText: document.text,
      fullTextSha256: TEXAS_MAIL_KEY_FULL_HASH, fullSourceUrl: document.sourceUrl,
      start: selected.start, end: selected.end, selectedTextSha256: selected.sha256 } };
}
export function validateTexasEnactmentDocument(document: TexasSourceDocument): void {
  if (document.enactment === undefined || !document.enactmentEvidence) throw new Error("Missing Texas enactment evidence");
  const evidence = document.enactmentEvidence;
  const projected = selectTexasEnactmentDocument({ code: document.code, section: document.section,
    title: "", text: evidence.fullText, sourceUrl: evidence.fullSourceUrl,
    retrievedAt: document.retrievedAt, effectiveDateStart: document.effectiveDateStart }, document.enactment);
  if (document.title !== projected.title || document.text !== projected.text || document.sourceUrl !== projected.sourceUrl ||
      evidence.fullTextSha256 !== projected.enactmentEvidence!.fullTextSha256 ||
      evidence.start !== projected.enactmentEvidence!.start || evidence.end !== projected.enactmentEvidence!.end ||
      evidence.selectedTextSha256 !== projected.enactmentEvidence!.selectedTextSha256) {
    throw new Error("Texas enactment projection changed");
  }
}
