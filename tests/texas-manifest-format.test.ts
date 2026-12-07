import {restoreTexasBaselineHistory}from"./fixtures/texas-baseline-history";
import { createHash } from "node:crypto";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterEach, describe, expect, it } from "vitest";
import baseline from "./fixtures/texas-manifest-compaction-baseline.json";
import { compactTexasManifest, expandTexasManifest, TEXAS_COMPACT_FORMAT } from "../server/data/texas-manifest-format";
import { loadTexasAuthorityManifest, TEXAS_MANIFEST_PATH } from "../server/data/texas-manifest-loader";
import { buildTexasSourceDatabaseSeed } from "../server/data/texas-source-database-seed";

const hash = (value: unknown) => createHash("sha256").update(JSON.stringify(value)).digest("hex");
const textHash = (text: string) => createHash("sha256").update(text).digest("hex");
const dirs: string[] = [];
afterEach(() => { for (const dir of dirs.splice(0)) rmSync(dir, { recursive: true, force: true }); });
function file(value: unknown) {
  const dir = mkdtempSync(join(tmpdir(), "texas-manifest-format-")); dirs.push(dir);
  const path = join(dir, "manifest.json"); writeFileSync(path, JSON.stringify(value)); return path;
}
const retained = "Exact text § 1.\r\n  Two spaces. 中文 — no normalization.\n";
function small() {
  const provision = { sourceKey: "tx:PE:1", content: retained, contentHash: hash(retained), hashBasis: "source_content", retrievedAt: "2024-01-02T03:04:05.006Z", effectiveDateStart: "2020-09-01", effectiveDateEnd: null, supportRole: "offense", subdivision: "(a)", metadata: { marker: "first" } };
  return { jurisdiction: "TX", generatedAt: "2024-02-03T04:05:06.007Z", source: "fixture", catalogRecords: [
    { chargeId: "one", provisions: [provision] },
    { chargeId: "two", provisions: [{ ...provision, retrievedAt: "2024-02-01T00:00:00.000Z", supportRole: "grading", subdivision: "(d)(2)", metadata: { marker: "second" } }] },
  ] };
}
const stored = () => JSON.parse(readFileSync(TEXAS_MANIFEST_PATH, "utf8"));

describe("Texas content-only storage encoding", () => {
  it("deduplicates exact bytes without coalescing acquisition, role, subdivision or metadata", () => {
    const original = small(); const compact = compactTexasManifest(original);
    expect(compact.format).toBe(TEXAS_COMPACT_FORMAT);
    expect(Object.keys(compact.contentBySha256 as object)).toEqual([textHash(retained)]);
    expect(expandTexasManifest(compact)).toEqual(original);
    expect(JSON.stringify(expandTexasManifest(compact))).toBe(JSON.stringify(original));
    expect(compactTexasManifest(compact)).toEqual(compact);
    const expanded = expandTexasManifest(compact) as typeof original;
    expanded.catalogRecords[0].provisions[0].metadata.marker = "changed";
    expect(expanded.catalogRecords[1].provisions[0].metadata.marker).toBe("second");
    expect(original.catalogRecords[0].provisions[0].metadata.marker).toBe("first");
  });
  it("keeps runtime Date serialization identical to the former JSON writer", () => {
    const raw = small(); const runtime = { ...raw, generatedAt: new Date(raw.generatedAt) };
    expect(expandTexasManifest(compactTexasManifest(runtime))).toEqual(JSON.parse(JSON.stringify(runtime)));
    expect(expandTexasManifest(raw)).toEqual(raw);
  });
  it.each([
    ["unknown format", (x: any) => { x.format = "texas-content-v2"; }],
    ["missing table", (x: any) => { delete x.contentBySha256; }],
    ["array table", (x: any) => { x.contentBySha256 = []; }],
    ["null table", (x: any) => { x.contentBySha256 = null; }],
    ["non-string value", (x: any) => { x.contentBySha256[textHash(retained)] = 123; }],
    ["modified text", (x: any) => { x.contentBySha256[textHash(retained)] += " changed"; }],
    ["missing reference", (x: any) => { delete x.catalogRecords[0].provisions[0].contentRef; }],
    ["unknown reference", (x: any) => { x.catalogRecords[0].provisions[0].contentRef = "0".repeat(64); }],
    ["mixed content/reference", (x: any) => { x.catalogRecords[0].provisions[0].content = retained; }],
    ["snapshot mismatch", (x: any) => { x.catalogRecords[0].provisions[0].contentHash = "0".repeat(64); }],
    ["wrong hash basis", (x: any) => { x.catalogRecords[0].provisions[0].hashBasis = "reference_metadata"; }],
    ["unused content", (x: any) => { x.contentBySha256[textHash("unused")] = "unused"; }],
    ["short hash", (x: any) => { x.contentBySha256.abc = "abc"; }],
    ["prototype key", (x: any) => { Object.defineProperty(x.contentBySha256, "__proto__", { value: retained, enumerable: true }); }],
    ["constructor reference", (x: any) => { x.catalogRecords[0].provisions[0].contentRef = "constructor"; }],
    ["missing format", (x: any) => { delete x.format; }],
    ["non-array provisions", (x: any) => { x.catalogRecords[0].provisions = {}; }],
  ])("rejects %s", (_name, mutate) => {
    const compact = compactTexasManifest(small()); mutate(compact);
    expect(() => expandTexasManifest(compact)).toThrow();
  });
  it("rejects a dangling reference in an otherwise legacy file and never repairs a bad hash", () => {
    const raw: any = small(); raw.catalogRecords[0].provisions[0].contentRef = textHash(retained);
    expect(() => expandTexasManifest(raw)).toThrow();
    delete raw.catalogRecords[0].provisions[0].contentRef;
    raw.catalogRecords[0].provisions[0].contentHash = "bad";
    expect(() => compactTexasManifest(raw)).toThrow();
  });
  it("retains loader header, timestamp, identity and disposition rejection", () => {
    for (const mutate of [
      (x: any) => { x.jurisdiction = "OH"; },
      (x: any) => { x.generatedAt = "invalid"; },
      (x: any) => { x.source = "untrusted"; },
      (x: any) => { x.catalogRecords[1].chargeId = x.catalogRecords[0].chargeId; },
      (x: any) => { x.catalogRecords[0].disposition = "approved"; },
    ]) { const x = stored(); mutate(x); expect(() => loadTexasAuthorityManifest(file(x))).toThrow(); }
  });
  it("preserves the historical manifest fingerprint and applies current holds to the baseline seed", () => {
    const raw = stored(); const expanded = expandTexasManifest(raw) as any;
    const baselineIds = new Set(baseline.recordIds);
    const projected = { ...expanded, source: "Texas Legislative Council TCSS static HTML (tcss.legis.texas.gov/resources)", catalogRecords: expanded.catalogRecords.filter((r: any) => baselineIds.has(r.chargeId)) };
    expect(projected.catalogRecords.map((r: any) => r.chargeId)).toEqual(baseline.recordIds);
    expect(new Set(projected.catalogRecords.map((r: any) => r.chargeId)).size).toBe(728);
    expect(projected.generatedAt).toBe(baseline.generatedAt);
    expect(hash(restoreTexasBaselineHistory(projected))).toBe(baseline.expandedJsonSha256);
    const loaded = loadTexasAuthorityManifest();
    const runtime = { ...loaded, source: "Texas Legislative Council TCSS static HTML (tcss.legis.texas.gov/resources)" as const, catalogRecords: loaded.catalogRecords.filter(r => baselineIds.has(r.chargeId)) };
    expect(hash(restoreTexasBaselineHistory(runtime))).toBe(baseline.runtimeManifestSha256);
    const seed = buildTexasSourceDatabaseSeed(runtime);
    expect(hash(seed)).toBe("0b9944f32de6773751ff4b8775c2a4218a0e1325e8c8ac512b27b7a511f4968d");
    expect([runtime.catalogRecords.length, seed.sources.length, seed.snapshots.length, seed.links.length, seed.selectableChargeIds.length]).toEqual([728,311,8354,8354,638]);
    expect(JSON.stringify(compactTexasManifest(raw), null, 2) + "\n").toBe(readFileSync(TEXAS_MANIFEST_PATH,"utf8"));
  });
  it("loads the expanded legacy shape with identical Dates and complete seed output", () => {
    const compactLoaded = loadTexasAuthorityManifest();
    const legacyLoaded = loadTexasAuthorityManifest(file(expandTexasManifest(stored())));
    expect(legacyLoaded).toEqual(compactLoaded);
    expect(JSON.stringify(buildTexasSourceDatabaseSeed(legacyLoaded))).toBe(JSON.stringify(buildTexasSourceDatabaseSeed(compactLoaded)));
    expect(legacyLoaded.generatedAt).toBeInstanceOf(Date);
    expect(legacyLoaded.catalogRecords.find(r=>r.provisions.length)!.provisions[0].retrievedAt).toBeInstanceOf(Date);
  });
  it("does not bypass reviewed-source validation even if a changed text is rehashed", () => {
    const raw = stored(); const record = raw.catalogRecords.find((r: any) => r.chargeId === "tx-pc-31-20-deprive-under-10");
    const provision = record.provisions[0]; const changed = raw.contentBySha256[provision.contentRef] + " changed";
    const key = textHash(changed); raw.contentBySha256[key] = changed;
    provision.contentRef = key; provision.contentHash = hash(changed);
    const loaded = loadTexasAuthorityManifest(file(raw));
    expect(() => buildTexasSourceDatabaseSeed(loaded)).toThrow("Incomplete or unreviewed Texas evidence");
  });
});
