import {describe, it, expect} from 'vitest';
import fs from 'node:fs';
import {createHash} from 'node:crypto';
// @ts-ignore offline research module
import {campFollowup, followupEvidence} from '../scripts/data-review/new-york-school-camp-instructions/camp-followup.mjs';
// @ts-ignore offline research module
import {build, validate, instructions} from '../scripts/data-review/new-york-school-camp-instructions/review.mjs';
const base = 'scripts/data-review/new-york-school-camp-instructions/';
const hash = (s: string) => createHash('sha256').update(s).digest('hex');
describe('NY camp definition and instruction follow-up', () => {
  it('replays five applications under one existing identity with both camp holds retained', () => {
    const p = JSON.parse(fs.readFileSync(base + 'candidate-instructions.json', 'utf8'));
    expect(validate(p)).toBe(true);
    expect(p.records).toHaveLength(5);
    expect(new Set(p.records.map((r: any) => r.id))).toEqual(new Set(['ny-trespass-after-warning']));
    expect(p.records.slice(3).map((r: any) => [r.scope, r.subdivision, r.publicationReady])).toEqual([
      ['overnight-camp-posted', '(b)', false], ['day-camp-posted', '(b)', false]
    ]);
  });
  it('binds the actual camp instruction and its separate school model', () => {
    const p = build();
    for (const r of p.records.slice(3)) {
      expect(r.instructionEvidence.sourceUrl).toContain('140-10%28b%29_2.pdf');
      expect(r.instructionEvidence.text).toContain('Public Health Law § 1392');
      expect(r.campQualification.incorporatedModel).toEqual(instructions().instructions[0]);
      expect(r.campQualification.incorporatedModel.text).toContain('without license or privilege');
      expect(r.campQualification.incorporatedModel.text).toContain('and in violation of such rules');
    }
  });
  it('does not equate the whole camp property with the required building', () => {
    for (const r of build().campFollowup.applications) {
      expect(r.conduct.text).toContain('where the building');
      expect(r.knowledgeQualification).toContain('does not make every outdoor tract a building');
      expect(r.conduct.text).toContain('conspicuously posted');
      expect(r.applicationBoundary).toContain('does not require knowing every future user’s facts');
      expect(r.applicationBoundary).toContain('separate publication prerequisites');
    }
  });
  it('keeps overnight and day definitions independently bound', () => {
    const p = build(), [overnight, day] = p.campFollowup.applications;
    const source = p.dependencies.find((s: any) => s.sourceKey === 'ny:PBH:1392');
    for (const r of [overnight, day]) expect(r.definitionEvidence.text).toBe(source.text.slice(r.definitionEvidence.start, r.definitionEvidence.end));
    expect(overnight.definitionEvidence.text).toContain('under eighteen');
    expect(overnight.definitionEvidence.text).toContain('provisions are made for overnight occupancy');
    expect(day.definitionEvidence.text).toContain('under sixteen');
    expect(day.definitionEvidence.text).toContain('no provisions are made for overnight occupancy');
    expect(day.definitionEvidence.text).toContain('less than twenty-four');
    expect(day.definitionEvidence.text).toContain('June first and September fifteenth');
    expect(day.definitionEvidence.text).toContain('nonpassive recreational activities');
    expect(day.definitionEvidence.text).toContain('power to except by');
  });
  it('does not transfer the traveling-camp calendar or label into the day branch', () => {
    const day = build().campFollowup.applications[1];
    expect(day.travelingCampEvidence.text).toContain('May fifteenth');
    expect(day.definitionQualification).toContain('not automatically substituted');
    expect(day.definitionEvidence.text).not.toContain('May fifteenth');
  });
  it('establishes April 1, 2011 only for the signed definition amendment', () => {
    const {enactment, applications} = build().campFollowup;
    expect(enactment.bill).toBe('A06772A');expect(enactment.chapter).toBe('439');
    expect(enactment.signedDate).toBe('2009-09-16');expect(enactment.signatureRowHtml).toContain('signed chap.439');
    expect(enactment.text).toContain('S 3. This act shall take effect April 1, 2011.');
    expect(applications[0].chronology.effectiveDate).toBeNull();
    expect(applications[1].chronology.effectiveDate).toBe('2011-04-01');
    expect(applications[1].chronology.meaning).toContain('not the initial camp-trespass offense');
    expect(applications[1].chronology.enactedText).not.toContain('[primarily]');
  });
  it('retains the printed 2000 label without promoting it to enacted chronology', () => {
    const p = build().campFollowup;
    expect(p.applications[0].instructionEvidence.printedDateNotEnactmentProof).toBe('2000-10-04');
    expect(p.printedDateDisposition).toContain('not a substitute');
    expect(p.applications.every((r: any) => r.unresolved.some((s: string) => s.includes('2001 amendment')))).toBe(true);
  });
  it('discloses reader-only instruction acquisition and retains the original acquisition package', () => {
    const e = followupEvidence();
    expect(e.instruction.acquisition).toContain('No full-PDF byte hash or visual inspection');
    expect(e.instruction.pageSha256).toBeUndefined();
    expect(hash(fs.readFileSync(base + 'instruction-excerpts.json', 'utf8'))).toBe('78be91affd37080286e81827f16695895a87e93fb9310fe9e541e3040925350a');
    expect(build().campFollowup.baselineDisposition).toContain('regulatory/application hold is not cleared');
  });
  it.each(['instruction', 'enactment'])('rejects coordinated %s text/hash changes', field => {
    const e = followupEvidence();e[field].text += ' changed';
    e[field][field === 'instruction' ? 'textSha256' : 'contentSha256'] = hash(e[field].text);
    expect(() => followupEvidence(JSON.stringify(e))).toThrow('package changed');
  });
  it('rejects changed definitions even with matching recomputed hashes', () => {
    const p = build(), sources = structuredClone(p.dependencies);
    const d = sources.find((s: any) => s.sourceKey === 'ny:PBH:1392');
    d.text = d.text.replace('under sixteen', 'under eighteen');d.contentSha256 = hash(d.text);
    expect(() => campFollowup(sources, instructions().instructions[0])).toThrow('retained source changed');
  });
  it('rejects lost dependencies, source-span shifts and unauthorized readiness changes', () => {
    for (const mutate of [
      (p: any) => p.dependencies.pop(),
      (p: any) => p.records[3].campQualification.definitionEvidence.start++,
      (p: any) => p.records[4].campQualification.chronology.effectiveDate = '2000-10-04',
      (p: any) => p.records[3].publicationReady = true
    ]) {const p = build();mutate(p);expect(() => validate(p)).toThrow();}
  });
  it('attaches both follow-ups without inflating full-state mappings or clearing original holds', async () => {
    // @ts-ignore offline research module
    const {loadResearch} = await import('../scripts/data-review/new-york-readiness/review.mjs');
    const {inventory} = await loadResearch();
    expect(inventory.counts).toMatchObject({recordMappings: 200, heldApplications: 35, uniqueStatuteKeys: 132, publicationReady: 0});
    const row = inventory.records.find((r: any) => r.id === 'ny-trespass-after-warning');
    expect(row.researchQualifications.filter((r: any) => r.qualification.campQualification)).toHaveLength(2);
    expect(inventory.qualificationHolds.filter((r: any) => r.status === 'camp_regulation_and_application_hold')).toHaveLength(2);
  });
  it('includes the new public authorities in maintenance with explicit affected applications', async () => {
    // @ts-ignore maintenance module
    const {newYorkInventory} = await import('../scripts/source-monitor/ny-tx-inventory.mjs');
    const sources = await newYorkInventory();
    for (const suffix of ['140-10%28b%29_2.pdf', '/2009/A6772/amendment/A']) {
      const s = sources.find((r: any) => r.url.endsWith(suffix));expect(s).toBeDefined();
      expect(s.dependents.some((d: any) => d.id === 'ny-trespass-after-warning' && d.scope === 'day-camp-posted')).toBe(true);
    }
  });
});
