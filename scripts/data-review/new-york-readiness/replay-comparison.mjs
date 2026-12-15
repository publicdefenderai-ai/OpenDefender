// Recheck one complete Senate API collection offline. Nothing here grants eligibility.
import fs from 'node:fs';
import path from 'node:path';
import {isDeepStrictEqual} from 'node:util';
import {fileURLToPath} from 'node:url';
import {compareDocument, hash, loadResearch, repo} from './review.mjs';
import {firstPublication} from './first-publication.mjs';

function externalDirectory(directory) {
  if (!path.isAbsolute(directory)) throw Error('Absolute directory required');
  const real = fs.realpathSync(directory);
  if (!fs.statSync(real).isDirectory()) throw Error('Expected a directory');
  for (let p = real; ; p = path.dirname(p)) {
    if (p === repo || fs.existsSync(path.join(p, '.git'))) throw Error('Checkout path');
    if (path.dirname(p) === p) return real;
  }
}

function read(directory, name) {
  const file = path.join(directory, name);
  const stat = fs.lstatSync(file);
  if (!stat.isFile() || stat.size > 64 * 1024 * 1024) throw Error('Expected a bounded regular file');
  return JSON.parse(fs.readFileSync(file, 'utf8'));
}

function verifyDocument(source, document) {
  if (!document || document.sourceKey !== source.sourceKey || document.sourceUrl !== source.sourceUrl ||
      typeof document.title !== 'string' || !document.title.trim() ||
      typeof document.text !== 'string' || document.text.trim().length < 60 ||
      typeof document.retrievedAt !== 'string' || !Number.isFinite(Date.parse(document.retrievedAt)) ||
      new Date(document.retrievedAt).toISOString() !== document.retrievedAt) {
    throw Error('Invalid API document for ' + source.sourceKey);
  }
  return compareDocument(source, document);
}

// Index exact keys in nested bindings and key lists once, even if all sources change.
// A profile may carry a shared statute in its context or reuse another packet's key.
export function buildScopeIndex(inventory) {
  const sourceKeys = new Set(inventory.sources.map(s => s.sourceKey));
  const bindings = new Map();
  function index(value, owner) {
    if (typeof value === 'string' && sourceKeys.has(value)) {
      if (!bindings.has(value)) bindings.set(value, new Set());
      bindings.get(value).add(owner);
    } else if (value && typeof value === 'object') {
      for (const child of Object.values(value)) index(child, owner);
    }
  }
  const profiles = [...inventory.dependencyProfiles, ...inventory.qualificationProfiles];
  for (const profile of profiles) index(profile, profile.name);
  const rows = ['records','consequences','holds'].flatMap(kind => inventory[kind].map(row => {
    const links = [row.dependencyResearch, ...(row.researchQualifications ?? [])].filter(Boolean);
    for (const link of links) index(link, link);
    return {kind, row, links};
  }));
  for (const hold of inventory.qualificationHolds) index(hold, hold.profile);

  return source => {
    const packets = new Set(source.versions.flatMap(v => v.occurrences.map(o => o.packet)));
    const direct = bindings.get(source.sourceKey) ?? new Set();
    const affectedProfiles = new Set(profiles.filter(p => packets.has(p.name) || direct.has(p.name)).map(p => p.name));
    const packetScope = [];
    const holdProfiles = new Set([...packets, ...affectedProfiles, ...[...direct].filter(name => typeof name === 'string')]);
    const parents = new Set();
    for (const {kind, row, links} of rows) {
      const relevant = links.filter(link => direct.has(link) || packets.has(link.profile) || affectedProfiles.has(link.profile));
      if (!packets.has(row.packet) && !relevant.length) continue;
      const {packet, id, section, scope, subdivision} = row;
      // Parent statute excerpts also occur in profile applications. Preserve broad
      // routing, but show the profile's subdivisions only for its own sources.
      const dependency = row.dependencyResearch;
      const showApplications = dependency && (packets.has(dependency.profile) || direct.has(dependency));
      packetScope.push({kind, packet, id, section, scope, subdivision,
        ...(showApplications ? {applications:dependency.applications} : {})});
      parents.add(id);
      for (const link of relevant) holdProfiles.add(link.profile);
    }
    // Some supplemental holds have their own IDs, others use the parent ID.
    for (const {profile, id, section, scope, subdivision, status} of inventory.qualificationHolds) {
      if (holdProfiles.has(profile) || parents.has(id)) {
        packetScope.push({kind:'qualificationHolds', profile, id, section, subdivision, scope, status});
      }
    }
    return {packets:[...packets].sort(), scopeStatus:packetScope.length ? 'review_required' : 'scope_unknown', packetScope};
  };
}

const failures = {
  path: 'Artifact path must be an existing absolute directory outside Git checkouts.',
  checkout: 'Checkout replay failed. Check local research and qualification files before collecting again.',
  artifacts: 'Artifact validation failed. Check all three files and their inventory against this revision.',
  routing: 'Difference routing failed. Check the local source and profile links.',
  comparison: 'Comparison mismatch. The saved report does not reproduce from the supplied documents.',
};

export async function replayComparison(directory) {
  let stage = 'path';
  try {
    const input = externalDirectory(directory);
    stage = 'checkout';
    const research = await loadResearch();
    const first = await firstPublication(research);
    const propertyKeys = new Set(first.sources.map(s => s.sourceKey));
    const inventoryHash = hash(JSON.stringify(research.inventory));

    stage = 'artifacts';
    const inventory = read(input, 'inventory.json');
    const candidate = read(input, 'api-candidate.json');
    const report = read(input, 'comparison.json');
    // Match the collector's serialized representation. JSON omits undefined fields.
    if (hash(JSON.stringify(inventory)) !== inventoryHash ||
        candidate.status !== 'candidate_only_not_runtime_authority' ||
        candidate.inventoryHash !== inventoryHash || !Array.isArray(candidate.documents) ||
        candidate.documents.length !== research.sources.length) throw Error();

    const comparisons = research.sources.map((source, i) => verifyDocument(source, candidate.documents[i]));
    const differences = comparisons.filter(c => c.status !== 'text_comparison_only');
    const counts = {requested: research.sources.length, completed: comparisons.length,
      differences: differences.length, publicationReady: 0};
    stage = 'comparison';
    if (!isDeepStrictEqual(report, {status: 'complete_comparison_not_publication_approval',
      inventoryHash, counts, comparisons})) throw Error();

    stage = 'routing';
    const route = buildScopeIndex(research.inventory);
    const byKey = new Map(research.sources.map(s => [s.sourceKey, s]));
    const items = differences.map(({sourceKey, status, versions}) => ({
      sourceKey, status, versions, propertyCheckpoint:propertyKeys.has(sourceKey), ...route(byKey.get(sourceKey))
    }));
    return {
      status: 'offline_replay_only', inventoryHash, candidateHash: hash(JSON.stringify(candidate)),
      counts, propertyCheckpoint: {
        ids: first.inventory.records.map(r => r.id),
        keys: [...propertyKeys],
        differences: items.filter(i => i.propertyCheckpoint).map(i => i.sourceKey),
        publicationReady: 0
      },
      differences: items
    };
  } catch {
    // Never pass through raw file contents, paths or parser messages.
    throw new Error(failures[stage]);
  }
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try {
    if (process.argv.length !== 3) throw Error(failures.path);
    const result = await replayComparison(process.argv[2]);
    console.log(JSON.stringify(result, null, 2));
    if (result.counts.differences) process.exitCode = 2;
  } catch (error) {
    console.error(Object.values(failures).includes(error.message) ? error.message : 'NY API replay incomplete.');
    process.exitCode = 1;
  }
}
