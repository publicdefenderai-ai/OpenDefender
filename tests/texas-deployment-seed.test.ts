import { describe, expect, it } from "vitest";
import { loadTexasAuthorityManifest } from "../server/data/texas-manifest-loader";
import { buildTexasSourceDatabaseSeed } from "../server/data/texas-source-database-seed";

describe("committed Texas deployment seed", () => {
  it("loads the committed manifest without live TCSS access", () => {
    const manifest = loadTexasAuthorityManifest();
    const seed = buildTexasSourceDatabaseSeed(manifest);

    expect(manifest.source).toBe(
      "Texas Legislative Council TCSS static HTML (tcss.legis.texas.gov/resources)",
    );
    expect(manifest.catalogRecords).toHaveLength(944);
    expect(seed.selectableChargeIds).toHaveLength(865);
    expect(seed.sources.every((source) =>
      source.sourceKey === "tx:PE:32.56:enactment:2025-89-rs-ch814-sb1281-s3"
        ? source.canonicalUrl === "https://capitol.texas.gov/tlodocs/89R/billtext/html/SB01281F.htm"
        : source.sourceKey === "tx:PE:32.56:enactment:2025-89-rs-ch19-sb1809-s1"
          ? source.canonicalUrl === "https://capitol.texas.gov/tlodocs/89R/billtext/html/SB01809F.htm"
          : source.sourceKey === "tx:PE:32.56:enactment:2025-89-rs-ch817-sb1333-s2"
            ? source.canonicalUrl === "https://capitol.texas.gov/tlodocs/89R/billtext/html/SB01333F.htm"
            : source.canonicalUrl.startsWith("https://tcss.legis.texas.gov/resources/"),
    )).toBe(true);
    expect(seed.snapshots.every((snapshot) =>
      snapshot.metadata.attorneyReview === "pending",
    )).toBe(true);
  });
});