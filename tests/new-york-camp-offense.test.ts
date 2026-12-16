import {expect, it} from 'vitest';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {compareCampOffense} from '../scripts/data-review/new-york-school-camp-instructions/camp-offense.mjs';
import {firstPublication} from '../scripts/data-review/new-york-readiness/first-publication.mjs';
import {loadResearch} from '../scripts/data-review/new-york-readiness/review.mjs';
import {buildInventory} from '../scripts/source-monitor/ny-tx-inventory.mjs';

const folder = 'new-york-school-camp-instructions';
const path = 'scripts/data-review/' + folder + '/';
const sha = (s:string|Buffer) => createHash('sha256').update(s).digest('hex');
const read = (name:string) => JSON.parse(readFileSync(path + name, 'utf8'));

const bills = read('camp-offense.json');
const apps = read('candidate-instructions.json').campFollowup.applications;
const conduct = apps[0].conduct;

it('keeps offense and definition dates separate for the two posted camp applications', () => {
  expect(compareCampOffense(bills,conduct).map((v:any)=>[v.bill,v.effectiveDate,v.commencementSection]))
    .toEqual([['A1578B','2000-10-04',3],['A1867','2001-09-19',7]]);
  expect(apps.map((r:any) => [r.scope,r.offenseChronology.initial.printedReference,r.chronology.effectiveDate]))
    .toEqual([['overnight-camp-posted','PBH §1391',null],['day-camp-posted','PBH §1396','2011-04-01']]);
  for (const app of apps) {
    expect(app.offenseChronology).toMatchObject({section:'140.10',subdivision:'(b)',publicationReady:false,correction:{printedReference:'PBH §1392'}});
    expect(app.publicationReady).toBe(false);
  }
});

it.each([
  ['initial','chapter  192','chapter  193',/boundary/],
  ['correction','immediately','tomorrow',/commencement/],
  ['initial','elementary','primary',/prior text/],
  ['correction','<U>ninety-two</U>','ninety-two',/marks/]
] as const)('rejects repinned %s evidence changing %s', (key, before, after, reason) => {
  const copy = structuredClone(bills);
  const bill = copy[key];
  expect(bill.selectedBlockHtml).toContain(before);
  bill.selectedBlockHtml = bill.selectedBlockHtml.replace(before,after);
  bill.text = bill.text.replace(before,after);
  bill.contentSha256 = sha(bill.text);
  bill.selectedBlockSha256 = sha(bill.selectedBlockHtml);
  expect(()=>compareCampOffense(copy,conduct)).toThrow(reason);
});

it('rejects an unrelated signing row and a changed current subdivision', () => {
  const copy = structuredClone(bills);
  copy.initial.signatureRowHtml = copy.initial.signatureRowHtml.replace('chap.533','chap.534');
  copy.initial.signatureRowSha256 = sha(copy.initial.signatureRowHtml);
  expect(()=>compareCampOffense(copy,conduct)).toThrow(/signing/);
  expect(()=>compareCampOffense(bills,{...conduct,text:conduct.text+' drift'})).toThrow(/correction differs/);
});

it('pins both offense artifacts in both inventories', async () => {
  const research = await loadResearch();
  const checkpoint = await firstPublication(research);
  expect(research.inventory.counts.publicationReady).toBe(0);
  const profile = research.inventory.qualificationProfiles.find((p:any) => p.name === folder);
  for (const artifacts of [profile.artifacts,checkpoint.inventory.firstPublicationPrerequisites.artifacts]) {
    for (const file of ['camp-offense.mjs','camp-offense.json']) {
      const item = artifacts.find((a:any) => a.path === path + file);
      expect(item?.sha256,file).toBe(sha(readFileSync(path + file)));
    }
  }
},30000);

it('retains both signed bill baselines for the school and camp packet', async () => {
  const {sources} = await buildInventory('NY');
  for (const evidence of [bills.initial,bills.correction]) {
    const source = sources.find((s:any) => s.url === evidence.sourceUrl);
    expect(source?.billBaselines).toMatchObject([{complete:true, text:evidence.text}]);
    expect(source?.dependents.some((r:any)=>r.packet===folder && r.id==='ny-trespass-after-warning')).toBe(true);
  }
},30000);
