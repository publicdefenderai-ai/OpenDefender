import { createHash } from "node:crypto";
import { texasIncorporatedSource } from "../../shared/texas-incorporated-sources";
import type { TexasSourceDocument } from "./texas-source-database-seed";
export const OLRC_CURRENT_RELEASE_URL = "https://uscode.house.gov/download.html";
export interface OlrcReleaseEvidence { sourceUrl:string; checkedAt:string; text:string; textSha256:string; htmlSha256:string; }
export interface TexasIncorporatedEvidence { key: string; currentThrough: string | null; fullText?: string; release?:OlrcReleaseEvidence; }
const TITLE_LABELS: Record<string, string> = { USC38: "38 - Veterans' Benefits", USC36: "36 - Patriotic and National Observances, Ceremonies, and Organizations", USC47: "47 - Telecommunications", USC10: "10 - Armed Forces" };
const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
/** A release date is evidence currency, never an offense effective date. */
export function parseOlrcCurrentThrough(value: string) {
  const match = /^Public Law ([1-9]\d*)-([1-9]\d*) \(([A-Z][a-z]+) ([1-9]\d?), (\d{4})\)$/.exec(value);
  if (!match) throw new Error("Invalid OLRC current-through statement");
  const month = MONTHS.indexOf(match[3]);
  const date = new Date(Date.UTC(Number(match[5]), month, Number(match[4])));
  if (month < 0 || date.getUTCMonth() !== month || date.getUTCDate() !== Number(match[4]) || date.getUTCFullYear() !== Number(match[5])) throw new Error("Invalid OLRC release date");
  return { law: `${match[1]}-${match[2]}`, congress: Number(match[1]), number: Number(match[2]), date: date.toISOString().slice(0, 10) };
}
function validateRelease(release: OlrcReleaseEvidence | undefined, retrievedAt: Date, code?: string) {
  if (!release || Object.keys(release).sort().join(",") !== "checkedAt,htmlSha256,sourceUrl,text,textSha256" || release.sourceUrl !== OLRC_CURRENT_RELEASE_URL ||
      typeof release.text !== "string" || hash(release.text) !== release.textSha256 || !/^[a-f0-9]{64}$/.test(release.htmlSha256) ||
      !Number.isFinite(retrievedAt.getTime()) || !Number.isFinite(Date.parse(release.checkedAt)) || Date.parse(release.checkedAt) < retrievedAt.getTime() ||
      release.checkedAt.slice(0,10) !== retrievedAt.toISOString().slice(0,10)) throw new Error("Missing or changed live OLRC current-release evidence");
  const headings = [...release.text.matchAll(/Current Release Point Public Law (\d+-\d+)(?= |$)/g)];
  const statements = [...release.text.matchAll(/All files are current through (Public Law \d+-\d+ \([^)]+\))\./g)];
  if (headings.length !== 1 || statements.length !== 1) throw new Error("Ambiguous OLRC release index");
  const currentThrough = statements[0][1], parsed = parseOlrcCurrentThrough(currentThrough);
  if (headings[0][1] !== parsed.law || parsed.date > retrievedAt.toISOString().slice(0,10)) throw new Error("Inconsistent OLRC release index");
  if (code !== undefined) {
    const label = TITLE_LABELS[code];
    const titles = label ? [...release.text.matchAll(new RegExp(`(?:^| )${label}(?: ٭)? (\\d+-\\d+)(?= |$)`, "g"))] : [];
    if (titles.length !== 1 || titles[0][1] !== parsed.law) throw new Error("Missing or changed live OLRC title currentness");
  }
  return { currentThrough, ...parsed };
}
/** Fetch the current official edition; the retained URL remains the historical review baseline. */
export function texasIncorporatedFetchUrl(ref: { code: string; section: string; enactment?: TexasSourceDocument["enactment"] }, release?: OlrcReleaseEvidence, retrievedAt = new Date()) {
  const source = texasIncorporatedSource(ref);
  if (!source) throw new Error("Unreviewed incorporated source");
  if (source.jurisdiction !== "US") return source.sourceUrl;
  const current = validateRelease(release, retrievedAt, source.code), baseline = parseOlrcCurrentThrough(source.currentThrough!);
  if (current.date < baseline.date || current.congress < baseline.congress || (current.congress === baseline.congress && current.number < baseline.number)) throw new Error("OLRC edition predates reviewed evidence");
  return `https://uscode.house.gov/us/usc/${current.law}/t${source.code.slice(3)}/s${source.section}/`;
}
const hash = (text: string) => createHash("sha256").update(text).digest("hex");
export function validateTexasIncorporatedDocument(document: TexasSourceDocument): void {
  const source = texasIncorporatedSource(document);
  const evidence = document.incorporatedEvidence;
  if (!source || !evidence || document.enactmentEvidence !== undefined ||
      Object.keys(evidence).sort().join(",") !== (source.jurisdiction === "US" ? "currentThrough,key,release" : "currentThrough,fullText,key") ||
      evidence.key !== source.key || (source.jurisdiction !== "US" && evidence.currentThrough !== source.currentThrough) ||
      document.title !== source.title || document.sourceUrl !== texasIncorporatedFetchUrl(document, evidence.release, document.retrievedAt) ||
      document.effectiveDateStart !== source.effectiveDateStart || hash(document.text) !== source.textSha256 ||
      !Number.isFinite(document.retrievedAt.getTime()) ||
      document.retrievedAt.getTime() < Date.parse(source.currentThroughDate ?? source.effectiveDateStart!)) throw new Error("Unverified incorporated source identity, text, or currentness");
  if (source.jurisdiction === "US" && evidence.currentThrough !== validateRelease(evidence.release, document.retrievedAt, source.code).currentThrough) throw new Error("Federal document and live index editions differ");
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
  const sourceUrl = texasIncorporatedFetchUrl(ref, release, retrievedAt);
  const currentThrough = source.jurisdiction === "US" ? validateRelease(release, retrievedAt, source.code).currentThrough : source.currentThrough;
  if (source.jurisdiction === "US") {
    if (!html.includes(`Text contains those laws in effect through ${currentThrough}.`)) throw new Error("Federal current-through statement missing");
    const start = html.indexOf('<h3 class="section-head">');
    const body = html.indexOf('<div class="statutory-body-container">',start);
    const end = html.indexOf('</div>',body);
    if (start < 0 || body < start || end < body) throw new Error("Federal statutory body missing");
    selected = text(html.slice(start,end+6));
  } else {
    fullText = text(html); selected = fullText.slice(source.start!,source.end!);
  }
  const document: TexasSourceDocument = {...ref, title:source.title, text:selected, sourceUrl,
    retrievedAt, effectiveDateStart:source.effectiveDateStart, incorporatedEvidence:{key:source.key,currentThrough,...(fullText === undefined ? {release} : {fullText})}};
  validateTexasIncorporatedDocument(document); return document;
}

export function extractOlrcReleaseEvidence(html:string, checkedAt:Date):OlrcReleaseEvidence {
 const retained=text(html);const evidence={sourceUrl:OLRC_CURRENT_RELEASE_URL,checkedAt:checkedAt.toISOString(),text:retained,textSha256:hash(retained),htmlSha256:hash(html)};
 validateRelease(evidence,checkedAt);return evidence;
}
