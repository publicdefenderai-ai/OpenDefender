import { texasIncorporatedSource } from "../../shared/texas-incorporated-sources";
import { extractTexasIncorporatedDocument, extractOlrcReleaseEvidence, texasIncorporatedFetchUrl, OLRC_CURRENT_RELEASE_URL, type OlrcReleaseEvidence } from "../../server/data/texas-incorporated-document";
import { selectTexasEnactmentDocument } from "../../server/data/texas-enactment-document";
import { compactTexasManifest } from "../../server/data/texas-manifest-format";
/**
 * Import and verify the complete Texas catalog against the Texas Legislative
 * Council's TCSS static HTML resources. This is the only Texas authority
 * retrieval path. The committed manifest is later seeded without network calls.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { criminalCharges } from "../../shared/criminal-charges";
import {
  buildTexasManifestRecord,
  buildTexasSourceUrl,
  texasReferencesForCharge,
  type TexasAuthorityManifest,
  type TexasSourceDocument,
} from "../../server/data/texas-source-database-seed";

const TCSS_BASE = "https://tcss.legis.texas.gov/resources";
const RATE_LIMIT_MS = 350;

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function fetchChapter(url: string): Promise<{ html: string } | { error: string }> {
  try {
    const response = await fetch(url, {
      signal: AbortSignal.timeout(20000),
      headers: {
        "User-Agent": "OpenDefender-TexasAuthorityImporter/1.0 (legal-aid-platform)",
        Accept: "text/html, */*",
        Referer: "https://statutes.capitol.texas.gov/",
      },
    });
    if (!response.ok) return { error: `HTTP ${response.status}` };
    return { html: await response.text() };
  } catch (error) {
    return { error: error instanceof Error ? error.message : String(error) };
  }
}

export { extractDocument, extractLatestEffectiveDate } from "./lib/texas-document-parser";
import { extractDocument } from "./lib/texas-document-parser";

export async function main(): Promise<void> {
  const importedAt = new Date();
  const txCharges = criminalCharges.filter((charge) => charge.jurisdiction === "TX");
  const cache = new Map<string, string | null>();
  const errors = new Map<string, string>();
  let requests = 0;

  // Choose federal URLs from a fresh official index, never from a pinned historical edition.
  let olrcRelease: OlrcReleaseEvidence | undefined;
  const needsOlrc = txCharges.some(charge => texasReferencesForCharge(charge).some(ref => texasIncorporatedSource(ref)?.jurisdiction === "US"));
  if (needsOlrc) {
    const result = await fetchChapter(OLRC_CURRENT_RELEASE_URL);
    if (!("error" in result)) {
      try { olrcRelease = extractOlrcReleaseEvidence(result.html, new Date()); } catch { /* Federal dependencies remain withheld. */ }
    }
  }

  for (const charge of txCharges) {
    const references = texasReferencesForCharge(charge);
    for (const reference of references) {
      const chapter = reference.section.split(".")[0];
      const incorporated = texasIncorporatedSource(reference);
      const chapterKey = incorporated?.key ?? `${reference.code}.${chapter}`;
      if (cache.has(chapterKey)) continue;
      if (requests > 0) await sleep(RATE_LIMIT_MS);
      let chapterUrl: string;
      try { chapterUrl = incorporated ? texasIncorporatedFetchUrl(reference, olrcRelease, importedAt) : `${TCSS_BASE}/${reference.code}/htm/${reference.code}.${chapter}.htm`; }
      catch { cache.set(chapterKey, null); errors.set(chapterKey, "Missing verified OLRC current edition"); continue; }
      const result = await fetchChapter(chapterUrl);
      requests++;
      if ("error" in result) {
        cache.set(chapterKey, null);
        errors.set(chapterKey, result.error);
        console.error(`[FAIL] ${chapterKey}: ${result.error}`);
      } else {
        cache.set(chapterKey, result.html);
        console.log(`[OK] ${chapterKey}`);
      }
    }
  }

  // Recheck after acquisition. A release rolling over during the run will fail
  // each affected document's edition/header comparison instead of accepting stale text.
  if (needsOlrc) {
    olrcRelease = undefined;
    const result = await fetchChapter(OLRC_CURRENT_RELEASE_URL);
    if (!("error" in result)) {
      try { olrcRelease = extractOlrcReleaseEvidence(result.html, new Date()); } catch { /* Federal dependencies remain withheld. */ }
    }
  }
  const catalogRecords = txCharges.map((charge) => {
    const references = texasReferencesForCharge(charge);
    const documents: TexasSourceDocument[] = [];
    for (const reference of references) {
      const chapter = reference.section.split(".")[0];
      const incorporated = texasIncorporatedSource(reference);
      const chapterKey = incorporated?.key ?? `${reference.code}.${chapter}`;
      const html = cache.get(chapterKey);
      const sourceUrl = buildTexasSourceUrl(reference.code, chapter, reference.section);
      if (!html) continue;
      if (incorporated) {
        try { documents.push(extractTexasIncorporatedDocument(html, reference, importedAt, olrcRelease)); } catch { /* Missing verified dependency withholds the record below. */ }
        continue;
      }
      const document = extractDocument(
        html,
        reference.code,
        reference.section,
        sourceUrl,
        importedAt,
      );
      if (document) documents.push(reference.enactment === undefined ? document : selectTexasEnactmentDocument(document, reference.enactment));
    }
    const record = buildTexasManifestRecord(
      charge,
      documents,
      importedAt,
      references.some((reference) => !cache.get(texasIncorporatedSource(reference)?.key ?? `${reference.code}.${reference.section.split(".")[0]}`))
        ? "TCSS could not be retrieved for one or more required provisions."
        : undefined,
    );
    console.log(
      `[${record.disposition}] ${record.chargeId}${record.canonicalTitle ? `: ${record.canonicalTitle}` : ""}`,
    );
    return record;
  });

  const manifest: TexasAuthorityManifest = {
    jurisdiction: "TX",
    generatedAt: importedAt,
    source: "Official Texas statutes and enrolled Acts; incorporated U.S. Code definitions from OLRC",
    catalogRecords,
  };
  const outputPath = path.join(process.cwd(), "scripts/data-review/output/tx-source-manifest.json");
  fs.mkdirSync(path.dirname(outputPath), { recursive: true });
  fs.writeFileSync(outputPath, JSON.stringify(compactTexasManifest(manifest), null, 2) + "\n");
  console.log(JSON.stringify({
    outputPath,
    catalogRecords: catalogRecords.length,
    retained: catalogRecords.filter((record) =>
      record.disposition === "retain" || record.disposition === "exact_alias_rename").length,
    withheld: catalogRecords.filter((record) =>
      record.disposition !== "retain" && record.disposition !== "exact_alias_rename").length,
    sources: new Set(catalogRecords.flatMap((record) =>
      record.provisions.map((provision) => provision.sourceKey))).size,
    snapshots: catalogRecords.reduce((sum, record) => sum + record.provisions.length, 0),
    requests,
    chapterErrors: Object.fromEntries(errors),
  }, null, 2));
}

if (process.argv[1] && path.resolve(process.argv[1]) === path.resolve(fileURLToPath(import.meta.url))) {
  main().catch((error) => {
    console.error("Texas source database import failed:", error);
    process.exit(1);
  });
}