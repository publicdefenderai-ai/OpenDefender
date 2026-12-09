import { describe, expect, it } from "vitest";
import { loadTexasAuthorityManifest } from "../server/data/texas-manifest-loader";
import { buildTexasSourceDatabaseSeed } from "../server/data/texas-source-database-seed";

describe("committed Texas deployment seed", () => {
  it("loads the committed manifest without live TCSS access", () => {
    const manifest = loadTexasAuthorityManifest();
    const seed = buildTexasSourceDatabaseSeed(manifest);

    expect(manifest.source).toBe(
      "Official Texas statutes and enrolled Acts; incorporated U.S. Code definitions from OLRC",
    );
    expect(manifest.catalogRecords).toHaveLength(1174);
    expect(seed.selectableChargeIds).toHaveLength(1084);
    expect(seed.sources.every((source) =>
      ["tx:incorporated:USC38:101", "tx:incorporated:USC38:4215", "tx:incorporated:USC36:220506", "tx:incorporated:USC47:153", "tx:incorporated:USC47:230", "tx:incorporated:USC10:1044", "tx:incorporated:USC10:1044a", "tx:incorporated:USC10:1044b", "tx:incorporated:USC10:1044d", "tx:incorporated:USC10:801"].includes(source.sourceKey)
        ? source.canonicalUrl === `https://uscode.house.gov/us/usc/119-149/t${source.sourceKey.split(":")[2].slice(3)}/s${source.sourceKey.split(":").at(-1)}/`
        : source.sourceKey.includes("ch1154-sb2373")
          ? source.canonicalUrl === "https://capitol.texas.gov/tlodocs/89R/billtext/html/SB02373F.htm"
          : source.sourceKey === "tx:PE:32.56:enactment:2025-89-rs-ch814-sb1281-s3"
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