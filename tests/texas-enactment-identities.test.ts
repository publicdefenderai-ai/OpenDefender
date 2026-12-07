import mediaRows from "../shared/texas-media-phishing.json";
import realPropertyRows from "../shared/texas-real-property.json";
import giftCardRows from "../shared/texas-gift-card.json";
import { afterEach, describe, expect, it } from "vitest";
import { createHash } from "node:crypto";
import packet from "../scripts/data-review/output/texas-mail-key-candidate.json";
import { TEXAS_MAIL_KEY_ENACTMENT as identity, texasEvidenceKey, texasEnactmentToken } from "../shared/texas-enactment-identity";
import { selectTexasEnactmentDocument, validateTexasEnactmentDocument } from "../server/data/texas-enactment-document";
import { buildTexasSourceKey, buildTexasManifestRecord, buildTexasSourceDatabaseSeed, provisionFromDocument, type TexasAuthorityManifest } from "../server/data/texas-source-database-seed";
import { loadTexasAuthorityManifest } from "../server/data/texas-manifest-loader";
import { texasReviewedById, texasReviewedCitation, texasReviewedUrl } from "../shared/texas-reviewed";
import { criminalCharges, type CriminalCharge } from "../shared/criminal-charges";
import { texasReviewedSnapshotHashes } from "../server/data/texas-reviewed-hashes";
const full = () => ({ ...packet.document, retrievedAt: new Date(packet.document.retrievedAt) });
const selected = () => selectTexasEnactmentDocument(full(), identity);
const ref = { code: "PE", section: "32.56", subdivision: "(b)", supportRole: "offense", enactment: identity };
const id = "test-only-mail-key-contract";
const charge = { id, jurisdiction: "TX", name: packet.enactment.title, code: "32.56(b)", category: "felony" } as CriminalCharge;
const importedAt = new Date("2026-11-29T00:00:00Z");
function fixture() {
  // Test-only registration exercises the real eligibility chokepoint; no catalog row is shipped.
  texasReviewedById.set(id, { id, officialTitle: packet.enactment.title, references: [ref] } as never);
  criminalCharges.push(charge);
  const record = buildTexasManifestRecord(charge, [selected()], importedAt);
  return { jurisdiction: "TX", generatedAt: importedAt, source: "Texas Legislative Council TCSS static HTML (tcss.legis.texas.gov/resources)", catalogRecords: [record] } as TexasAuthorityManifest;
}
afterEach(() => { texasReviewedById.delete(id); const i = criminalCharges.findIndex(c => c.id === id); if (i >= 0) criminalCharges.splice(i, 1); });

describe("Texas enactment identities", () => {
  it("keeps generic identity and separates same-section enactments without inventing sections", () => {
    expect(buildTexasSourceKey("PE","32.56")).toBe("tx:PE:32.56");
    const sibling = { ...identity, chapter: 19, bill: "S.B. 1809", section: 1 };
    expect(buildTexasSourceKey("PE","32.56",identity)).not.toBe(buildTexasSourceKey("PE","32.56",sibling));
    expect(texasEvidenceKey(ref)).toBe("PE:32.56:enactment:2025-89-rs-ch814-sb1281-s3");
    for (const bad of [null, {}, { ...identity, chapter: "814" }, { ...identity, bill: "__proto__" }, { ...identity, extra: 1 }]) {
      expect(() => texasEnactmentToken(bad as never)).toThrow();
      expect(() => texasReviewedUrl({ ...ref, enactment: bad as never })).toThrow();
    }
    expect(texasReviewedUrl({ ...ref, enactment: sibling })).toContain("SB01809F.htm");
    expect(() => texasReviewedUrl({ ...ref, enactment: { ...identity, chapter: 9999, bill: "S.B. 2373", section: 2 } })).toThrow();
  });
  it("retains all four versions while selecting the exact bill body and reader", () => {
    const doc = selected(); validateTexasEnactmentDocument(doc);
    expect(doc.text).toContain("UNLAWFUL CONDUCT INVOLVING MAIL RECEPTACLE KEY OR LOCK");
    expect(doc.text).not.toContain("GIFT CARD DATA");
    expect(doc.enactmentEvidence!.fullText).toBe(packet.document.text);
    expect(doc.enactmentEvidence!.fullText.slice(doc.enactmentEvidence!.start,doc.enactmentEvidence!.end)).toBe(doc.text);
    expect(texasReviewedUrl(ref)).toBe("https://capitol.texas.gov/tlodocs/89R/billtext/html/SB01281F.htm");
    expect(texasReviewedCitation(ref)).toContain("Ch. 814 (S.B. 1281), Sec. 3");
    expect(texasReviewedCitation(ref)).toContain("subdivision (b)");
    expect(doc.retrievedAt).toEqual(full().retrievedAt);
  });
  it("rejects coordinated full/selected text changes, sibling identities, wrong URLs and spans", () => {
    const mutations = [
      (d: ReturnType<typeof selected>) => { d.text += "x"; },
      (d: ReturnType<typeof selected>) => { d.enactmentEvidence!.fullText += "x"; d.enactmentEvidence!.fullTextSha256 = createHash("sha256").update(d.enactmentEvidence!.fullText).digest("hex"); },
      (d: ReturnType<typeof selected>) => { d.enactmentEvidence!.start++; },
      (d: ReturnType<typeof selected>) => { d.enactmentEvidence!.end--; },
      (d: ReturnType<typeof selected>) => { d.enactment!.chapter = 19; },
      (d: ReturnType<typeof selected>) => { d.sourceUrl = packet.document.sourceUrl; },
      (d: ReturnType<typeof selected>) => { d.title = packet.document.title; },
      (d: ReturnType<typeof selected>) => { delete d.enactment; },
      (d: ReturnType<typeof selected>) => { d.retrievedAt = new Date("invalid"); },
    ];
    for (const mutate of mutations) { const doc=selected(); mutate(doc); expect(() => validateTexasEnactmentDocument(doc)).toThrow(); }
    expect(() => provisionFromDocument(charge, { ...ref, enactment: undefined }, selected(), "offense", importedAt)).toThrow();
    expect(() => provisionFromDocument(charge, { ...ref, enactment: undefined }, full(), "offense", importedAt)).toThrow(/explicit enactment/);
  });
  it("carries exact identities and provenance through real manifest and seed rebuilding", () => {
    const manifest = fixture();
    expect(manifest.catalogRecords[0].disposition).toBe("retain");
    const seed = buildTexasSourceDatabaseSeed(manifest);
    const key = buildTexasSourceKey("PE","32.56",identity);
    expect(seed.sources[0].sourceKey).toBe(key);
    expect(seed.sources[0].apiIdentifier).toBe(key);
    expect(seed.sources[0].canonicalUrl).toBe(texasReviewedUrl(ref));
    expect(seed.snapshots[0].section).toBe("PE/32.56");
    expect(seed.snapshots[0].contentHash).toBe(texasReviewedSnapshotHashes[key]);
    expect(seed.snapshots[0].metadata.enactment).toEqual(identity);
    expect(seed.links[0].snapshotKey).toBe(key);
    expect(seed.links[0].subdivision).toBe("(b)");
    expect(seed.selectableChargeIds).toEqual([id]);
    for (const mutate of [
      (p: typeof manifest.catalogRecords[0]["provisions"][0]) => { p.sourceKey = "tx:PE:32.56"; },
      (p: typeof manifest.catalogRecords[0]["provisions"][0]) => { delete p.metadata.enactment; },
      (p: typeof manifest.catalogRecords[0]["provisions"][0]) => { p.citation = "Tex. Penal Code § 32.56"; },
    ]) { const copy=structuredClone(manifest); mutate(copy.catalogRecords[0].provisions[0]); expect(() => buildTexasSourceDatabaseSeed(copy)).toThrow(); }
  });
  it("does not authorize an unreviewed source-only record", () => {
    for (const scope of packet.scopes) expect(criminalCharges.some(c => c.id === scope.id)).toBe(true);
    const manifest=fixture(); texasReviewedById.delete(id);
    expect(() => buildTexasSourceDatabaseSeed(manifest)).toThrow(/unreviewed/);
  });
  it("leaves generic source and reader behavior unchanged for every committed provision", () => {
    const manifest=loadTexasAuthorityManifest();
    const seed=buildTexasSourceDatabaseSeed(manifest);
    expect(seed.selectableChargeIds).toContain(packet.scopes[0].id);
    for (const record of manifest.catalogRecords.filter(r=>!packet.scopes.some(s=>s.id===r.chargeId) && !giftCardRows.some(s=>s.id===r.chargeId) && !realPropertyRows.some(s=>s.id===r.chargeId) && !mediaRows.some(s=>s.id===r.chargeId))) for (const p of record.provisions) {
      if (p.lawId === "USC10") {
        expect(["1044", "1044a", "1044b", "1044d", "801"]).toContain(p.section);
        expect(p.sourceKey).toBe(`tx:incorporated:USC10:${p.section}`);
        continue;
      }
      if (p.lawId === "USC38") {
        expect(["101", "4215"]).toContain(p.section);
        expect(p.sourceKey).toBe(`tx:incorporated:USC38:${p.section}`);
        continue;
      }
      if (p.lawId === "USC36") {
        expect(p.section).toBe("220506");
        expect(p.sourceKey).toBe("tx:incorporated:USC36:220506");
        continue;
      }
      expect(p.sourceKey).toBe(`tx:${p.lawId}:${p.section}`);
      expect(buildTexasSourceKey(p.lawId,p.section)).toBe(p.sourceKey);
      expect(p.metadata.enactment).toBeUndefined();
    }
    expect(texasReviewedUrl({ code:"PE",section:"32.56" })).toBe(packet.document.sourceUrl);
  });
});
