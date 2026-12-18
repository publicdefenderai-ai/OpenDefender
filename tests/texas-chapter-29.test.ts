import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { expect, it } from 'vitest';
import evidence from '../scripts/data-review/output/texas-robbery-restraint-evidence.json';
import { applications, bill, comparison } from '../scripts/data-review/output/texas-chapter-29-comparison.json';
import { juggingSource, texasInventory } from '../scripts/source-monitor/ny-tx-inventory.mjs';
import packet from '../shared/texas-robbery-restraint.json';
import { classifyChargesForGuidance, getChargeById } from '../shared/criminal-charges';
import { getChargeExplanation } from '../shared/charge-explanations';
import { normalizeGuidance } from '../shared/guidance-view-model';
import { resolveGuidanceCharge } from '../shared/guidance-charge-resolution';

const digest = (s: string) => createHash('sha256').update(s).digest('hex');
const rows = packet.filter(r => r.code.startsWith('29.'));
const robbery = 'tx-robbery-in-the-second-degree';
const aggravated = 'tx-robbery-in-the-first-degree';
const ordinary = 'tx-pc-29-04-ordinary';
const vehicle = 'tx-pc-29-04-vehicle';
const combined = 'tx-pc-29-04-robbery';

it('matches the exact current sources across all five IDs independently of the section census', () => {
  const raw = readFileSync('scripts/data-review/output/texas-chapter-29-comparison.json','utf8');
  expect(digest(raw)).toBe('7ff237192c4be44ae55aeea075134164c0f6229b42aab6ef9ee627744e4c239b');
  expect(rows.map(r => r.id)).toEqual([robbery, aggravated, ordinary, vehicle, combined]);
  const used = new Set(rows.flatMap(r => r.references.map(v => v.code + ':' + v.section)));
  expect(comparison).toHaveLength(23);
  expect(comparison.map(c => c.key)).toEqual([...used].sort());
  for (const c of comparison) {
    const retained = evidence[c.key as keyof typeof evidence];
    expect(c.match, c.key).toBe(true);
    expect(c.sourceUrl).toBe(retained.sourceUrl);
    expect(c.textSha256).toBe(digest(retained.text));
    expect(c.chapterSha256).toMatch(/^[0-9a-f]{64}$/);
    expect(Date.parse(c.acquiredAt)).toBeGreaterThanOrEqual(Date.parse(retained.retrievedAt));
  }
});

it('routes from manifest grades independently of missing or incomplete comparison data', () => {
  const records = [ordinary,vehicle,combined].map((chargeId,i) => ({
    chargeId, provisions:[{lawId:'PE',section:'29.04',supportRole:'grading',subdivision:['(b)','(b)(1)','(b)(2)'][i]}]
  }));
  expect(juggingSource([], () => { throw Error('unexpected read'); })).toBeNull();
  for (const load of [() => { throw Error('missing'); }, () => null, () => ({bill:{...bill,html:'changed'}})]) {
    const invalid = juggingSource(records, load)!;
    expect(invalid.retainedErrors).toMatchObject([{code:'jugging_enactment_invalid'}]);
    expect(invalid.rawHashes).toEqual([]);
    expect(invalid.dependents).toHaveLength(3);
  }
  const partial = juggingSource(records, () => ({bill,applications:[]}))!;
  expect(partial.dependents.map((r:{id:string})=>r.id)).toEqual([ordinary,vehicle,combined]);
});

it('matches H.B. 1902 §§1–2 in full and routes the act only to the three jugging grades', () => {
  expect(bill.sourceUrl).toBe('https://capitol.texas.gov/tlodocs/89R/billtext/html/HB01902F.htm');
  expect(digest(bill.html)).toBe(bill.htmlSha256);
  const text = bill.html.replace(/<[^>]+>/g,' ').replace(/&#xA0;/gi,' ').replace(/\s+/g,' ').trim();
  expect(text).toMatch(/^89\(R\) HB 1902 - Enrolled version/);
  const section = evidence['PE:29.04'].text.split(' Added by Acts');
  expect(section).toHaveLength(2);
  expect(section[1]).toBe(' 2025, 89th Leg., R.S., Ch. 394 (H.B. 1902), Sec. 1, eff. September 1, 2025.');
  expect(text).toContain('SECTION 1. Chapter 29, Penal Code, is amended by adding Section 29.04 to read as follows: ' +
    section[0] + ' SECTION 2. This Act takes effect September 1, 2025.');
  const source = texasInventory().find(v => v.id === 'TX:document:' + bill.sourceUrl)!;
  expect(source.rawHashes).toEqual([bill.htmlSha256]);
  expect(source.retainedErrors).toEqual([]);
  expect(source.dependents.map((d: {id:string; scope:string}) => [d.id,d.scope])).toEqual([
    [ordinary, '29.04(b)'], [vehicle, '29.04(b)(1)'], [combined, '29.04(b)(2)']
  ]);
});

it('checks each robbery theory separately under every grade and every §29.03 aggravator', () => {
  const jugging = ['29.04(a)(1)', '29.04(a)(2)'];
  const expected = [
    {id:ordinary, conduct:jugging, grade:'29.04(b)', ordinaryPunishment:'12.35'},
    {id:vehicle, conduct:[...jugging,'30.04(a)'], grade:'29.04(b)(1)', ordinaryPunishment:'12.34'}
  ];
  for (const branch of ['29.02(a)(1)','29.02(a)(2)']) {
    expected.push({id:robbery, conduct:[branch], grade:'29.02(b)', ordinaryPunishment:'12.33'},
      {id:combined, conduct:[...jugging,branch], grade:'29.04(b)(2)', ordinaryPunishment:'12.32'});
    for (const condition of ['29.03(a)(1)','29.03(a)(2)','29.03(a)(3)(A)','29.03(a)(3)(B)']) {
      expected.push({id:aggravated, conduct:[branch,condition], grade:'29.03(b)', ordinaryPunishment:'12.32'});
    }
  }
  expect(applications).toHaveLength(14);
  expect(applications).toEqual(expect.arrayContaining(expected));
  for (const {id,conduct,grade,ordinaryPunishment} of applications) {
    const row = rows.find(r => r.id === id)!;
    const bound = row.references.filter(r => r.code === 'PE');
    expect(bound[0].section + bound[0].subdivision).toBe(row.code);
    expect(bound[1].section + bound[1].subdivision).toBe(grade);
    expect(bound.some(r => r.section === ordinaryPunishment && r.supportRole === 'penalty')).toBe(true);
    if (conduct.includes('29.03(a)(3)(B)')) {
      expect(bound.some(r => r.section === '29.03' && r.subdivision?.split(', ').includes('(c)'))).toBe(true);
    }
    for (const scope of conduct) {
      const ref = scope.replace(/\([AB]\)$/,''); // §29.03(a)(3) binds both lettered branches.
      expect(bound.some(r => r.subdivision?.split(', ').some(s => r.section + s === ref)), scope).toBe(true);
    }
  }
});

const facts = [
  [robbery, 'Robbery', '29.02(a)', 'Second-degree felony', 'two to 20 years'],
  [aggravated, 'Aggravated robbery', '29.03(a)', 'First-degree felony', 'five to 99 years or life'],
  [ordinary, 'Jugging (ordinary grade)', '29.04(a)', 'State jail felony', '180 days to two years'],
  [vehicle, 'Jugging (vehicle burglary during the offense)', '29.04(a)', 'Third-degree felony', 'two to ten years'],
  [combined, 'Jugging (robbery during the offense)', '29.04(a)', 'First-degree felony', 'five to 99 years or life']
] as const;

it.each(facts)('checks scoped guidance and saved identity for %s', (id,name,code,grade,range) => {
  const citation = 'Tex. Penal Code § ' + code;
  const charge = getChargeById(id)!;
  const saved = normalizeGuidance(JSON.parse(JSON.stringify({
    caseData: {jurisdiction:'TX', charges:id, custodyStatus:'released', caseStage:'arrest'},
    chargeClassifications: classifyChargesForGuidance([id])
  })));
  expect(saved.chargeClassifications).toHaveLength(1);
  const item = saved.chargeClassifications[0];
  expect(item).toMatchObject({id,name,verifiedCitation:citation,classification:'felony'});
  expect(resolveGuidanceCharge(item,'TX')?.id).toBe(id);
  expect(resolveGuidanceCharge(item,'NY')).toBeUndefined();
  expect(charge.maxPenalty.startsWith(grade)).toBe(true);
  expect(charge.maxPenalty).toContain(range);
  expect(charge.maxPenalty).toContain('$10,000');
  expect(item.maxPenalty).toBe(charge.maxPenalty);
  if ([robbery, aggravated, combined].includes(id)) {
    for (const token of ['intent to obtain or maintain control','recklessly causing bodily injury',
      'Recklessness alone does not satisfy','immediate flight','a completed taking is not required',
      '§29.01(2)','personal property','severed from land','documents such as money']) {
      expect(charge.description).toContain(token);
    }
  }
  if (id === aggravated) {
    expect(charge.description).toContain('65 or older');
    expect(charge.description).toContain('substantial inability to protect');
    expect(charge.maxPenalty).toContain('Jury-recommended supervision');
  }
  if (code === '29.04(a)') {
    for (const token of ['money','two or more criminal instruments','without substantially deviating',
      '§201.101(1)(A)–(E)','commercial business is a separate alternative','September 1, 2025',
      'not assigned to earlier conduct']) expect(charge.description).toContain(token);
    expect(charge.maxPenalty).toContain('cumulative-punishment questions require case-specific review');
    expect(resolveGuidanceCharge({name,code,classification:'felony'},'TX')).toBeUndefined();
  }
  if (id === vehicle) expect(charge.description).toContain('intent to commit a felony or theft');
  for (const language of ['en','es','zh']) {
    expect(getChargeExplanation(name,'TX',language,id)).toMatchObject({
      plainSummary:charge.description, degreeContext:charge.maxPenalty, untranslated:language!=='en'
    });
  }
});
