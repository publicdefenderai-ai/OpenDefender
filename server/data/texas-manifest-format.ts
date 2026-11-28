import { createHash } from "node:crypto";

// This is a storage encoding only. Runtime records, contentHash, source identities,
// acquisition dates and per-charge dependency metadata remain expanded and unchanged.
export const TEXAS_COMPACT_FORMAT = "texas-content-v1";
type ObjectValue = Record<string, unknown>;
const own = (value: object, key: string) => Object.prototype.hasOwnProperty.call(value, key);
const digest = (value: string) => createHash("sha256").update(value, "utf8").digest("hex");

function object(value: unknown, label: string): ObjectValue {
  if (value === null || typeof value !== "object" || Array.isArray(value)) {
    throw new Error(`Invalid Texas manifest ${label}`);
  }
  return value as ObjectValue;
}
function records(value: ObjectValue): ObjectValue[] {
  if (!Array.isArray(value.catalogRecords)) throw new Error("Invalid Texas manifest catalog records");
  return value.catalogRecords.map((record) => object(record, "record"));
}
function provisions(record: ObjectValue): ObjectValue[] {
  if (!Array.isArray(record.provisions)) throw new Error("Invalid Texas manifest provisions");
  return record.provisions.map((provision) => object(provision, "provision"));
}

/** Expand stored JSON. No file/network access, date refresh, caching or shared mutable provisions. */
export function expandTexasManifest(input: unknown): ObjectValue {
  const raw = object(input, "root");
  if (!own(raw, "format")) {
    if (own(raw, "contentBySha256")) throw new Error("Texas content table requires its format marker");
    for (const record of records(raw)) for (const provision of provisions(record)) {
      if (own(provision, "contentRef")) throw new Error("Texas content reference requires its format marker");
    }
    return raw; // Existing expanded files retain their original validation boundary.
  }
  if (raw.format !== TEXAS_COMPACT_FORMAT) throw new Error("Unsupported Texas manifest storage format");
  const table = object(raw.contentBySha256, "content table");
  const contentHashes = new Map<string, string>();
  for (const [key, text] of Object.entries(table)) {
    if (!/^[a-f0-9]{64}$/.test(key) || typeof text !== "string" || digest(text) !== key) {
      throw new Error("Invalid Texas manifest content-table hash");
    }
    // The existing snapshot hash is SHA-256(JSON.stringify(text)), not raw-text SHA-256.
    contentHashes.set(key, digest(JSON.stringify(text)));
  }
  const used = new Set<string>();
  const expandedRecords = records(raw).map((record) => ({
    ...record,
    provisions: provisions(record).map((provision) => {
      const key = provision.contentRef;
      if (own(provision, "content") || typeof key !== "string" || !own(table, key)) {
        throw new Error("Missing or mixed Texas manifest content reference");
      }
      if (provision.hashBasis !== "source_content" || provision.contentHash !== contentHashes.get(key)) {
        throw new Error("Texas manifest content reference does not match its retained snapshot hash");
      }
      used.add(key);
      // Replace in situ to retain JSON field order as well as exact values.
      return Object.fromEntries(Object.entries(provision).map(([field, value]) =>
        field === "contentRef" ? ["content", table[key]] : [field, value]));
    }),
  }));
  if (used.size !== Object.keys(table).length) throw new Error("Texas manifest has unused content-table entries");
  return Object.fromEntries(Object.entries(raw)
    .filter(([key]) => key !== "format" && key !== "contentBySha256")
    .map(([key, value]) => [key, key === "catalogRecords" ? expandedRecords : value]));
}

/** Deterministic lossless encoding of the JSON form of a runtime or legacy manifest. */
export function compactTexasManifest(input: unknown): ObjectValue {
  // Dates serialize exactly as in the previous JSON writer; no new timestamps are generated.
  const raw = expandTexasManifest(JSON.parse(JSON.stringify(input)));
  const table = new Map<string, string>();
  const compactRecords = records(raw).map((record) => ({
    ...record,
    provisions: provisions(record).map((provision) => {
      const text = provision.content;
      if (typeof text !== "string" || own(provision, "contentRef")) {
        throw new Error("Texas compaction requires expanded string content");
      }
      const key = digest(text);
      if (table.has(key) && table.get(key) !== text) throw new Error("Texas content hash collision");
      table.set(key, text);
      return Object.fromEntries(Object.entries(provision).map(([field, value]) =>
        field === "content" ? ["contentRef", key] : [field, value]));
    }),
  }));
  const result = {
    ...raw,
    catalogRecords: compactRecords,
    format: TEXAS_COMPACT_FORMAT,
    contentBySha256: Object.fromEntries([...table].sort(([a], [b]) => a.localeCompare(b))),
  };
  expandTexasManifest(result); // Reject bad retained hashes instead of silently repairing them.
  return result;
}
