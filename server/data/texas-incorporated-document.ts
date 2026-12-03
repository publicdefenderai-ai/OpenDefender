import { createHash } from "node:crypto";
import { texasIncorporatedSource } from "../../shared/texas-incorporated-sources";
import type { TexasSourceDocument } from "./texas-source-database-seed";
export const OLRC_CURRENT_RELEASE_URL = "https://uscode.house.gov/download.html";
export interface OlrcReleaseEvidence { sourceUrl:string; checkedAt:string; text:string; textSha256:string; htmlSha256:string; }
export interface TexasIncorporatedEvidence { key: string; currentThrough: string | null; fullText?: string; release?:OlrcReleaseEvidence; }
function validateRelease(release:OlrcReleaseEvidence | undefined, currentThrough:string, retrievedAt:Date, code?: string) {
  if (!release || Object.keys(release).sort().join(",") !== "checkedAt,htmlSha256,sourceUrl,text,textSha256" || release.sourceUrl !== OLRC_CURRENT_RELEASE_URL ||
      typeof release.text !== "string" || hash(release.text) !== release.textSha256 || !/^[a-f0-9]{64}$/.test(release.htmlSha256) ||
      !Number.isFinite(Date.parse(release.checkedAt)) || Date.parse(release.checkedAt) < retrievedAt.getTime() ||
      release.checkedAt.slice(0,10) !== retrievedAt.toISOString().slice(0,10) ||
      !release.text.includes(`Current Release Point Public Law 119-149`) ||
      !release.text.includes(`All files are current through ${currentThrough}.`) ||
      (code !== undefined && !release.text.includes(({USC47:"47 - Telecommunications 119-149", USC10:"10 - Armed Forces ٭ 119-149"} as Record<string,string>)[code] ?? "UNREVIEWED_TITLE"))) throw new Error("Missing or changed live OLRC current-release evidence");
}
const hash = (text: string) => createHash("sha256").update(text).digest("hex");
export function validateTexasIncorporatedDocument(document: TexasSourceDocument): void {
  const source = texasIncorporatedSource(document);
  const evidence = document.incorporatedEvidence;
  if (!source || !evidence || document.enactmentEvidence !== undefined ||
      Object.keys(evidence).sort().join(",") !== (source.jurisdiction === "US" ? "currentThrough,key,release" : "currentThrough,fullText,key") ||
      evidence.key !== source.key || evidence.currentThrough !== source.currentThrough ||
      document.title !== source.title || document.sourceUrl !== source.sourceUrl ||
      document.effectiveDateStart !== source.effectiveDateStart || hash(document.text) !== source.textSha256 ||
      !Number.isFinite(document.retrievedAt.getTime()) ||
      document.retrievedAt.getTime() < Date.parse(source.currentThroughDate ?? source.effectiveDateStart!)) throw new Error("Unverified incorporated source identity, text, or currentness");
  if (source.jurisdiction === "US") validateRelease(evidence.release, source.currentThrough!, document.retrievedAt, source.code);
  if (source.jurisdiction === "TX" && (typeof evidence.fullText !== "string" || hash(evidence.fullText) !== source.fullTextSha256 ||
      evidence.fullText.slice(source.start!, source.end!) !== document.text)) throw new Error("Incorporated enactment span changed");
}
function text(html: string) {
  return html.replace(/<[^>]*>/g, " ").replace(/&#x([0-9a-f]+);/gi, (_,v) => String.fromCodePoint(parseInt(v,16)))
    .replace(/&#([0-9]+);/g, (_,v) => String.fromCodePoint(Number(v))).replace(/&nbsp;/g," ").replace(/&amp;/g,"&").replace(/\s+/g," ").trim();
}
/** Exact publisher/currentness and retained text hashes; changed upstream text fails closed. */
export function extractTexasIncorporatedDocument(html: string, ref: {code:string; section:string; enactment?: TexasSourceDocument["enactment"]}, retrievedAt: Date, release?:OlrcReleaseEvidence): TexasSourceDocument {
  const source = texasIncorporatedSource(ref);
  if (!source) throw new Error("Unreviewed incorporated source");
  let selected: string, fullText: string | undefined;
  if (source.jurisdiction === "US") {
    if (!html.includes(`Text contains those laws in effect through ${source.currentThrough}.`)) throw new Error("Federal current-through statement missing");
    const start = html.indexOf('<h3 class="section-head">');
    const body = html.indexOf('<div class="statutory-body-container">',start);
    const end = html.indexOf('</div>',body);
    if (start < 0 || body < start || end < body) throw new Error("Federal statutory body missing");
    selected = text(html.slice(start,end+6));
  } else {
    fullText = text(html); selected = fullText.slice(source.start!,source.end!);
  }
  const document: TexasSourceDocument = {...ref, title:source.title, text:selected, sourceUrl:source.sourceUrl,
    retrievedAt, effectiveDateStart:source.effectiveDateStart, incorporatedEvidence:{key:source.key,currentThrough:source.currentThrough,...(fullText === undefined ? {release} : {fullText})}};
  validateTexasIncorporatedDocument(document); return document;
}

export function extractOlrcReleaseEvidence(html:string, checkedAt:Date):OlrcReleaseEvidence {
 const retained=text(html);const evidence={sourceUrl:OLRC_CURRENT_RELEASE_URL,checkedAt:checkedAt.toISOString(),text:retained,textSha256:hash(retained),htmlSha256:hash(html)};
 validateRelease(evidence,"Public Law 119-149 (November 23, 2026)",checkedAt);return evidence;
}
