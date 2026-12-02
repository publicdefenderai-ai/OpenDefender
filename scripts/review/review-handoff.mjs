#!/usr/bin/env node
// Local, read-only Git comparison. This report is not legal review or test approval.
import { spawnSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';

function git(repo, args, allowed = [0]) {
  const result = spawnSync('git', ['--no-pager', '-C', repo, ...args], {
    encoding: 'utf8', maxBuffer: 32 * 1024 * 1024,
    env: { ...process.env, GIT_OPTIONAL_LOCKS: '0' },
  });
  if (result.error || !allowed.includes(result.status)) {
    throw new Error(`Local Git command failed: ${args[0]} (exit ${result.status ?? 'unavailable'})`);
  }
  return { text: result.stdout, status: result.status };
}
function commit(repo, ref) {
  if (typeof ref !== 'string' || !ref.trim() || ref.includes('\0')) throw new Error('A nonempty commit reference is required');
  // --end-of-options prevents a supplied reference becoming a Git option; no shell is used.
  return git(repo, ['rev-parse', '--verify', '--end-of-options', `${ref}^{commit}`]).text.trim();
}
function comparison(repo, from, to) {
  const args = ['diff', '--no-ext-diff', '--no-textconv', '--no-renames'];
  const changedFiles = git(repo, [...args, '--name-only', '-z', from, to, '--']).text.split('\0').filter(Boolean);
  const diffstat = git(repo, [...args, '--stat', from, to, '--']).text.trimEnd();
  return { from, to, changedFiles, diffstat,
    // Path hints only: absence here does not establish that legal evidence is unchanged.
    sourceEvidencePaths: changedFiles.filter(path => /(^|\/)(?:data-review|citation-research)(\/|$)|(?:source|evidence|enactment|receipt|manifest|eligibility)/i.test(path)),
  };
}
export function reviewHandoff({ repo = process.cwd(), base, head }) {
  const baseSha = commit(repo, base), headSha = commit(repo, head);
  const result = git(repo, ['merge-base', '--all', baseSha, headSha], [0, 1]);
  const mergeBases = result.text.trim().split('\n').filter(Boolean);
  const [behind, ahead] = git(repo, ['rev-list', '--left-right', '--count', `${baseSha}...${headSha}`]).text.trim().split(/\s+/).map(Number);
  return {
    schemaVersion: 1,
    advisory: 'Local Git metadata only. No network refresh, merge simulation, legal approval, test result, receipt authorization or production verification is implied.',
    requested: { base, head }, baseSha, headSha, mergeBases, ahead, behind,
    relationship: baseSha === headSha ? 'identical' : !mergeBases.length ? 'unrelated' : behind === 0 ? 'head-descends-from-base' : ahead === 0 ? 'head-is-behind-base' : 'diverged',
    reviewDiff: mergeBases.length === 1 ? comparison(repo, mergeBases[0], headSha) : null,
    reviewDiffUnavailableReason: mergeBases.length === 0 ? 'No common ancestor' : mergeBases.length > 1 ? 'Multiple merge bases; no arbitrary ancestor selected' : null,
    // Unlike reviewDiff, this may include base-only work absent from the head tree.
    baseToHeadTreeDiff: comparison(repo, baseSha, headSha),
  };
}
function main(args) {
  const options = {};
  for (let i = 0; i < args.length; i += 2) {
    const name = args[i];
    if (!['--base', '--head', '--repo'].includes(name) || args[i + 1] === undefined || Object.hasOwn(options, name.slice(2))) {
      throw new Error('Usage: review-handoff.mjs --base REF --head REF [--repo PATH]');
    }
    options[name.slice(2)] = args[i + 1];
  }
  console.log(JSON.stringify(reviewHandoff(options), null, 2));
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  try { main(process.argv.slice(2)); }
  catch (error) { console.error(error instanceof Error ? error.message : 'Review comparison failed'); process.exitCode = 1; }
}
