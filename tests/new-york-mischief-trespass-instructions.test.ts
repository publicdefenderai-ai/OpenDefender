import {describe,it,expect} from 'vitest';
import fs from 'node:fs';
import {createHash} from 'node:crypto';
import {build,validate,instructions} from '../scripts/data-review/new-york-mischief-trespass-instructions/review.mjs';
import {loadResearch} from '../scripts/data-review/new-york-readiness/review.mjs';
const hash=(s:string)=>createHash('sha256').update(s).digest('hex');
const packet=JSON.parse(fs.readFileSync('scripts/data-review/new-york-mischief-trespass-instructions/candidate-instructions.json','utf8'));
const bytes=fs.readFileSync('scripts/data-review/new-york-mischief-trespass-instructions/instruction-excerpts.json','utf8');
const sources=JSON.parse(fs.readFileSync('scripts/data-review/new-york-first-pass/candidate-sources.json','utf8'));
describe('Bounded NY mischief and trespass instruction qualifications',()=>{
 it('replays four exact subdivisions on two existing identities',()=>{
  expect(validate(packet)).toBe(true);expect(packet).toEqual(build());
  expect(packet.records.map((r:any)=>[r.id,r.section,r.subdivision])).toEqual([['ny-vandalism','145.00','(1)'],['ny-vandalism','145.00','(3)'],['ny-vandalism','145.00','(4)'],['ny-trespass-after-warning','140.10','(a)']]);
 });
 it('binds exact statute spans and retains original acquisition dates',()=>{
  for(const r of packet.records){const e=r.statutoryEvidence,s=sources.find((s:any)=>s.sourceKey===e.sourceKey);expect(hash(s.text)).toBe(e.contentSha256);expect(s.text.slice(e.start,e.end)).toBe(e.text);expect(s.retrievedAt).toBe(e.retrievedAt);expect(s.text.startsWith(r.statutoryLead)).toBe(true);expect(r.statutoryLead.length).toBeGreaterThan(100);expect(hash(r.mentalStateEvidence.text)).toBe(r.mentalStateEvidence.contentSha256);}
 });
 it('preserves intentional damage rather than mere intentional conduct and the absence-of-right elements',()=>{
  const r=packet.records[0];expect(r.content.en.text).toContain('intentional act alone does not establish intent to damage');expect(r.content.en.text).toContain('Some actual damage');expect(r.content.en.text).toContain('absence of reasonable grounds');expect(r.statutoryLead).toContain('reasonable ground');
  expect(r.instructionEvidence.excerpts[1].text).toContain('some amount of damage is required');
 });
 it('keeps strict250 threshold, recklessness, intoxication exception and lesser valuation',()=>{
  const t=packet.records[1].content.en.text;for(const s of ['exceeding $250','conscious disregard','gross deviation','solely from voluntary intoxication','whichever is less'])expect(t).toContain(s);
  expect(packet.records[1].mentalStateEvidence.text).toContain('solely by reason of voluntary intoxication');
 });
 it('requires both emergency-equipment intents and ongoing specified request',()=>{
  const t=packet.records[2].content.en.text;for(const s of ['both intentional disabling','intent to prevent','while the other person','imminent physical injury','Ownership of the equipment is not a defense'])expect(t).toContain(s);
 });
 it('does not substitute a warning for enclosure or any protective order for a known stay-away order',()=>{
  const t=packet.records[3].content.en.text;for(const s of ['aware','without license or privilege','fenced or enclosed','generic warning does not replace','subject to and aware','stay away from a building','even if invited','not a rule that every protective order'])expect(t).toContain(s);
 });
 it('keeps translated candidates and acquisition limits explicit',()=>{
  for(const r of packet.records){for(const l of ['es','zh'])expect(r.content[l].translationDraft).toBe(true);const s=r.instructionEvidence;expect(s.rawDocumentRetained).toBe(false);expect(s.rawDocumentSha256).toBeNull();expect(s.normalization).toContain('not independently verified enactment chronology');for(const e of s.excerpts)expect(hash(e.text)).toBe(e.excerptSha256);}
  expect(packet.records[1].content.es.text).toContain('superiores a $250');expect(packet.records[1].content.zh.text).toContain('超过250');
 });
 it('rejects coordinated excerpt changes and semantic or span tampering',()=>{
  const p=JSON.parse(bytes);p[0].excerpts[1].text='No actual damage required.';p[0].excerpts[1].excerptSha256=hash(p[0].excerpts[1].text);expect(()=>instructions(JSON.stringify(p,null,2)+'\n')).toThrow();
  for(const mutate of [(p:any)=>p.records[0].subdivision='(2)',(p:any)=>p.records[1].content.en.text='Damage of exactly $250 suffices.',(p:any)=>p.records[3].statutoryEvidence.start++,(p:any)=>p.records[0].instructionEvidence.rawDocumentRetained=true]){const p=structuredClone(packet);mutate(p);expect(()=>validate(p)).toThrow();}
 });
 it('does not inflate offense inventory or remove publication blockers',async()=>{
  const {inventory}=await loadResearch();expect(inventory.packets.some((p:any)=>p.name==='new-york-mischief-trespass-instructions')).toBe(false);expect(inventory.counts.publicationReady).toBe(0);expect(packet.remainingRequirements).toContain('Other145.00 and140.10 subdivisions not cleared by these excerpts');
 });
});
