/** Offline storage conversion only: never fetches evidence or touches a database. */
import { readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { compactTexasManifest } from "../../server/data/texas-manifest-format";

export function main(args = process.argv.slice(2)): void {
  if (args.some(arg => arg !== "--write" && arg !== "--check") || args.length > 1) {
    throw new Error("Use --check (default) or --write; this command only converts the committed Texas manifest");
  }
  const path = resolve("scripts/data-review/output/tx-source-manifest.json");
  const current = readFileSync(path, "utf8");
  const compact = JSON.stringify(compactTexasManifest(JSON.parse(current)), null, 2) + "\n";
  if (args.includes("--write")) writeFileSync(path, compact);
  else if (current !== compact) throw new Error("Texas manifest is not in canonical compact form; use --write for offline conversion");
  console.log(`Texas compact manifest: ${Buffer.byteLength(compact)} bytes; ${args.includes("--write") ? "written without evidence changes" : "matches"}`);
}
if (process.argv[1] && resolve(process.argv[1]) === resolve(fileURLToPath(import.meta.url))) main();
