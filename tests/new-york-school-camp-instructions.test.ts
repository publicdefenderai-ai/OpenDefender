import {describe,it,expect} from 'vitest';
import fs from 'node:fs';
import {createHash} from 'node:crypto';
// @ts-ignore candidate research module
import {build,validate,instructions} from '../scripts/data-review/new-york-school-camp-instructions/review.mjs';
const base='scripts/data-review/new-york-school-camp-instructions/';
describe('NY school/camp instruction boundaries',()=>{
 it('replays exact committed candidate without publication',()=>{
  const p=JSON.parse(fs.readFileSync(base+'candidate-instructions.json','utf8'));
  expect(validate(p)).toBe(true);expect(p.records).toHaveLength(5);
  expect(p.records.map((r:any)=>r.scope)).toEqual(['school-posted','school-city-request','school-outside-city-request','overnight-camp-posted','day-camp-posted']);
  expect(p.records.every((r:any)=>r.id==='ny-trespass-after-warning'&&!r.publicationReady)).toBe(true);
 });
 it('keeps three school qualifications separate from two still-held camp applications',()=>{
  const p=build();expect(p.records.map((r:any)=>r.subdivision)).toEqual(['(b)','(c)','(d)','(b)','(b)']);
  expect(p.records.slice(0,3).every((r:any)=>r.instructionEvidence&&r.status==='instruction_qualification_only')).toBe(true);
  expect(p.records.slice(3).every((r:any)=>r.instructionEvidence?.text.includes('use the previous charge as a model')&&r.status==='camp_regulation_and_application_hold')).toBe(true);
  expect(instructions().campInstruction.sourceUrl).toContain('140-10(b)_2.pdf');
 });
 it('preserves posted rules versus personal requests, and exact requester differences',()=>{
  const [b,c,d]=build().records;
  expect(b.instructionEvidence.text).toContain('aware');expect(b.instructionEvidence.text).toContain('conspicuously posted');
  expect(c.instructionEvidence.text).toContain('within a city');expect(c.instructionEvidence.text).not.toContain('school board member');
  expect(d.instructionEvidence.text).toContain('outside of a city');expect(d.instructionEvidence.text).toContain('school board member or trustee');
  expect(c.instructionEvidence.text).toContain('personally communicated');
 });
 it('binds full statutory lead and each independently sliced subdivision',()=>{
  const p=build(),text=p.dependencies[0].text;
  for(const r of p.records){expect(r.statutoryLead).toContain('knowingly');expect(r.statutoryEvidence.text).toBe(text.slice(r.statutoryEvidence.start,r.statutoryEvidence.end));expect(r.statutoryEvidence.text.startsWith(r.subdivision)).toBe(true);}
  expect(p.records[3].statutoryEvidence.text).toContain('where the building');
 });
 it('retains exact camp definitions and all dependency hashes and acquisition timestamps',()=>{
  const p=build(),original=JSON.parse(fs.readFileSync('scripts/data-review/new-york-first-pass/candidate-sources.json','utf8'));
  for(const s of p.dependencies){expect(createHash('sha256').update(s.text).digest('hex')).toBe(s.contentSha256);if(s.sourceKey!=='ny:PEN:15.05')expect(s).toEqual(original.find((o:any)=>o.sourceKey===s.sourceKey));}
  expect(p.records[3].campDefinition.subdivision).toBe('(1)');expect(p.records[4].campDefinition.subdivision).toBe('(2)');
  expect(p.records[4].summary).toContain('less than twenty-four');expect(p.records[4].summary).toContain('no overnight');expect(p.records[4].summary).toContain('under sixteen');
 });
 it('rejects changed instruction even when its local hash is recomputed',()=>{
  const p=instructions();p.instructions[0].text=p.instructions[0].text.replace('aware','unaware');p.instructions[0].excerptSha256=createHash('sha256').update(p.instructions[0].text).digest('hex');
  expect(()=>instructions(JSON.stringify(p))).toThrow('package mismatch');
 });
 it('rejects promoted camp, lost dependency, changed statutory evidence and changed summary',()=>{
  for(const mutate of [(p:any)=>p.records[3].publicationReady=true,(p:any)=>p.dependencies.pop(),(p:any)=>p.records[0].statutoryEvidence.start++,(p:any)=>p.records[4].summary+=' Any summer activity qualifies.']){const p=build();mutate(p);expect(()=>validate(p)).toThrow();}
 });
 it('does not claim enactment proof or broad permission prohibition',()=>{
  const p=build();expect(p.remainingRequirements.join(' ')).toContain('printed CJI dates are not enactment proof');expect(p.licenseQualification).toContain('No blanket requirement');
  expect(fs.existsSync(base+'candidate-review.json')).toBe(false);
 });
});
