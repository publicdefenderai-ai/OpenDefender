import {expect, it} from 'vitest';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {checkEnclosureCourt, compareEnclosure} from '../scripts/data-review/new-york-mischief-trespass-instructions/enclosure-court.mjs';
import {firstPublication} from '../scripts/data-review/new-york-readiness/first-publication.mjs';
import {loadResearch} from '../scripts/data-review/new-york-readiness/review.mjs';
import {buildInventory} from '../scripts/source-monitor/ny-tx-inventory.mjs';

const folder = 'new-york-mischief-trespass-instructions';
const path = 'scripts/data-review/' + folder + '/';
const sha = (s:string|Buffer) => createHash('sha256').update(s).digest('hex');
const read = (name:string) => JSON.parse(readFileSync(path + name, 'utf8'));
const court = read('enclosure-court.json');
const row = read('candidate-instructions.json').records.find((r:any) => r.section === '140.10' && r.subdivision === '(a)');
const definitions = read('../new-york-first-pass/candidate-sources.json').find((s:any) => s.sourceKey === 'ny:PEN:140.00');

it('matches the original excerpt-only record without changing its acquisition or clearing the hold', () => {
  expect(checkEnclosureCourt(row, definitions)).toEqual({
    scope:'140.10(a)', matched:['stay-away-order','knowing-unlawfulness'], publicationReady:false
  });
  expect(row.instructionEvidence.rawDocumentRetained).toBe(false);
  expect(court.pageSha256).toBe(sha(readFileSync(path+'enclosure-court.pdf')));
  expect(court.opinion.rawDocumentRetained).toBe(false);
  expect(court.opinion.sentenceSha256).toMatch(/^[a-f0-9]{64}$/);
});

it('rejects changed court text independently of the file pins', () => {
  for (const [page, phrase, reason] of [
    [0,'entered lawfully','element'],[0,'Cajigas','attribution'],[1,'even by invitation','stay-away-order'],
    [1,'partly open','definition'],[2,'aware that','knowing-unlawfulness'],[2,'did so knowingly','element'],
    [2,'15.05(2)','footnote']
  ] as const) {
    const changed = structuredClone(court);
    changed.pages[page] = changed.pages[page].replace(new RegExp(phrase.replace(/[()]/g,'[$&]').split(' ').join('\\s+')), 'changed');
    expect(changed.pages[page],phrase).not.toEqual(court.pages[page]);
    expect(() => compareEnclosure(row,definitions,changed),phrase).toThrow(reason);
  }
});

it('rejects missing or different subdivisions, substituted dependencies and changed locators', () => {
  expect(() => compareEnclosure(undefined,definitions,court)).toThrow('identity');
  expect(() => compareEnclosure({...row,subdivision:'(g)'},definitions,court)).toThrow('identity');
  expect(() => compareEnclosure(row,row.mentalStateEvidence,court)).toThrow('dependency');
  const changed = structuredClone(row);
  changed.instructionEvidence.excerpts[0].page = 1;
  expect(() => compareEnclosure(changed,definitions,court)).toThrow('knowing-unlawfulness');
  const text = definitions.text.replace('ordinary meaning','unusual meaning');
  expect(() => compareEnclosure(row,{...definitions,text,contentSha256:sha(text)},court)).toThrow('dependency');
});

it('rejects malformed court records and a substituted PDF download URL with an identity error', () => {
  for (const invalid of [null, {}, {...court,pages:null}, {...court,pages:['a',null,'c']},
    {...court,opinion:null}, {...court,downloadUrl:court.downloadUrl.replace('%28a%29','%28g%29')}]) {
    expect(() => compareEnclosure(row,definitions,invalid)).toThrow('identity');
  }
});

it('pins all four new artifacts in both inventories without adding publication approvals', async () => {
  const research = await loadResearch();
  const checkpoint = await firstPublication(research);
  expect(research.inventory.counts.publicationReady).toBe(0);
  const profile = research.inventory.qualificationProfiles.find((p:any) => p.name === folder);
  for (const artifacts of [profile.artifacts,checkpoint.inventory.firstPublicationPrerequisites.artifacts]) {
    for (const file of ['enclosure-court.mjs','enclosure-court.pdf','enclosure-court.json','check-enclosure.py']) {
      const item = artifacts.find((a:any) => a.path === path + file);
      expect(item?.sha256,file).toBe(sha(readFileSync(path + file)));
    }
  }
},30000);

it('routes both sources conservatively to the entire packet without inventing a raw opinion hash', async () => {
  const {sources} = await buildInventory('NY');
  for (const evidence of [court,court.opinion]) {
    const source = sources.find((s:any) => s.url === evidence.sourceUrl);
    expect(source?.rawHashes).toEqual(evidence === court ? [court.pageSha256] : []);
    const affected = source?.dependents.filter((r:any) => r.packet === folder);
    expect(affected.map((r:any) => r.id + r.scope).sort()).toEqual([
      'ny-trespass-after-warning(a)','ny-vandalism(1)','ny-vandalism(3)','ny-vandalism(4)'
    ]);
  }
},30000);
