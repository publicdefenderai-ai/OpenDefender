// Recheck one complete Senate API collection offline. Nothing here grants eligibility.
import fs from 'node:fs';
import path from 'node:path';
import {isDeepStrictEqual} from 'node:util';
import {fileURLToPath} from 'node:url';
import {compareDocument, hash, loadResearch} from './review.mjs';
import {firstPublication} from './first-publication.mjs';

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

export async function replayComparison(directory) {
  const research = await loadResearch();
  const inventory = read(directory, 'inventory.json');
  const candidate = read(directory, 'api-candidate.json');
  const report = read(directory, 'comparison.json');
  const inventoryHash = hash(JSON.stringify(research.inventory));
  if (!isDeepStrictEqual(inventory, research.inventory) ||
      candidate.status !== 'candidate_only_not_runtime_authority' ||
      candidate.inventoryHash !== inventoryHash || !Array.isArray(candidate.documents) ||
      candidate.documents.length !== research.sources.length) {
    throw Error('Full collection required against the current research inventory');
  }

  // Recreate every comparison, including retained conflicts and title-only changes.
  const comparisons = research.sources.map((source, i) => verifyDocument(source, candidate.documents[i]));
  const differences = comparisons.filter(c => c.status !== 'text_comparison_only');
  const counts = {requested: research.sources.length, completed: comparisons.length,
    differences: differences.length, publicationReady: 0};
  if (!isDeepStrictEqual(report, {status: 'complete_comparison_not_publication_approval',
    inventoryHash, counts, comparisons})) throw Error('Comparison report does not replay');

  const first = await firstPublication(research);
  const propertyKeys = new Set(first.sources.map(s => s.sourceKey));
  const byKey = new Map(research.sources.map(s => [s.sourceKey, s]));
  const items = differences.map(({sourceKey, status, versions}) => {
    const source = byKey.get(sourceKey);
    const packets = new Set(source.versions.flatMap(v => v.occurrences.map(o => o.packet)));
    return {
      sourceKey, status, versions, propertyCheckpoint: propertyKeys.has(sourceKey),
      // Conservative routing only. Packet co-membership does not prove legal applicability.
      packets: [...packets].sort(),
      packetScope: ['records','consequences','holds'].flatMap(kind =>
        inventory[kind].filter(row => packets.has(row.packet))
          .map(({packet, id, section, scope}) => ({kind, packet, id, section, scope})))
    };
  });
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
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try {
    if (process.argv.length !== 3) throw Error('One artifact directory required');
    const result = await replayComparison(process.argv[2]);
    console.log(JSON.stringify(result, null, 2));
    if (result.counts.differences) process.exitCode = 2;
  } catch {
    console.error('NY API replay incomplete. Verify all three files against the full current inventory.');
    process.exitCode = 1;
  }
}
