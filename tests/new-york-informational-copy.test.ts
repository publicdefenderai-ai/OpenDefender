import {describe,it,expect} from 'vitest';
import fs from 'node:fs';
import {build,validate} from '../scripts/data-review/new-york-informational-copy/review.mjs';
import {loadResearch,hash} from '../scripts/data-review/new-york-readiness/review.mjs';
const packet=JSON.parse(fs.readFileSync('scripts/data-review/new-york-informational-copy/candidate-copy.json','utf8'));
const sourceText=fs.readFileSync('scripts/data-review/new-york-first-pass/candidate-sources.json','utf8');
const sources=JSON.parse(sourceText);
const item=(key:string)=>packet.rows.flatMap((r:any)=>r.items).find((x:any)=>x.key===key);
describe('NY first-publication informational copy candidate',()=>{
 it('replays four exact identities with nine statements and no extra offense mapping',()=>{
  expect(validate(packet)).toBe(true);expect(packet).toEqual(build());
  expect(packet.rows.map((r:any)=>[r.id,r.section])).toEqual([['ny-petit-larceny','155.25'],['ny-criminal-possession-of-stolen-property','165.40'],['ny-vandalism','145.00'],['ny-trespass-after-warning','140.10']]);
  expect(packet.rows.flatMap((r:any)=>r.items)).toHaveLength(9);
 });
 it('binds each statement to exact primary source text without a new acquisition date',()=>{
  expect(packet.retainedSourcesSha256).toBe(hash(sourceText));
  for(const r of packet.rows)for(const i of r.items){const s=sources.find((s:any)=>s.sourceKey===i.evidence.sourceKey);expect(hash(s.text)).toBe(i.evidence.contentSha256);expect(s.text.slice(i.evidence.start,i.evidence.end)).toBe(i.evidence.text);expect(i.evidence.text.length).toBeGreaterThan(60);}
 });
 it('requires whole-array replacement and neutral heading rather than retaining old instructions',()=>{
  expect(packet.rows.every((r:any)=>r.replacementMode==='replace_entire_urgentActions_array_not_append')).toBe(true);
  expect(packet.presentation.replaceImperativeHeading).toBe(true);
  expect(packet.presentation.labels).toEqual({en:'Information about this charge',es:'Información sobre este cargo',zh:'有关此项指控的信息'});
  for(const r of packet.rows)for(const i of r.items)expect(i.content.en.text).not.toMatch(/^(Contact|Do not|Leave|Keep|Gather|Preserve|Ask|Seek)\b/);
 });
 it('preserves dual larceny intent and limits claim-of-right to its stated modes',()=>{
  expect(item('larceny-intent').content.en.text).toContain('deprive another');expect(item('larceny-intent').content.en.text).toContain('or appropriate');
  expect(item('claim-of-right').content.en.text).toContain('trespassory taking or embezzlement');expect(item('claim-of-right').content.en.text).toContain('affirmative defense');expect(item('claim-of-right').content.en.text).toContain('does not establish this defense for every');
 });
 it('preserves knowledge and both alternative stolen-property intents',()=>{
  expect(item('knowledge').content.en.text).toContain('knowing possession');expect(item('alternative-intents').content.en.text).toContain('other than an owner');expect(item('alternative-intents').content.en.text).toContain('or to impede');
 });
 it('keeps threshold strictly greater and ownership rule confined to emergency equipment',()=>{
  expect(item('reckless-threshold').content.en.text).toContain('exceeding $250');expect(item('reckless-threshold').content.es.text).toContain('superiores a $250');expect(item('reckless-threshold').content.zh.text).toContain('超过250');
  expect(item('reckless-threshold').content.en.text).toContain('subdivision (1) does not');expect(item('emergency-equipment').content.en.text).toContain('Under subdivision (4)');expect(item('emergency-equipment').evidence.text).toContain('ownership interest');
 });
 it('does not turn any warning into third-degree trespass or assume expiry grants permission',()=>{
  expect(item('specified-premises').content.en.text).toContain('(a)–(g)');expect(item('specified-premises').content.en.text).toContain('generic warning alone does not replace');expect(item('public-premises').content.en.text).toContain('lawful order personally communicated');expect(item('public-premises').content.en.text).toContain('another authorized person');
  expect(JSON.stringify(packet.rows)).not.toContain('warning expires');
 });
 it('marks Spanish and Chinese as draft translations, not verified published text',()=>{
  for(const r of packet.rows)for(const i of r.items){expect(i.content.en.translationDraft).toBe(false);for(const lang of ['es','zh']){expect(i.content[lang].translationDraft).toBe(true);expect(i.content[lang].text.length).toBeGreaterThan(30);}}
 });
 it('rejects changed translations, identities, scope evidence and retained action mode',()=>{
  for(const mutate of [(p:any)=>p.rows[0].items[0].content.zh.text+=' changed',(p:any)=>p.rows[3].section='140.05',(p:any)=>p.rows[0].items[0].evidence.start++,(p:any)=>p.rows[0].items[0].evidence.text+=' altered',(p:any)=>p.rows[0].replacementMode='append',(p:any)=>p.presentation.replaceImperativeHeading=false]){const p=structuredClone(packet);mutate(p);expect(()=>validate(p)).toThrow();}
 });
 it('does not duplicate parent rows in API inventory or clear publication requirements',async()=>{
  const {inventory}=await loadResearch();expect(inventory.packets.some((p:any)=>p.name==='new-york-informational-copy')).toBe(false);expect(inventory.records.filter((r:any)=>r.packet==='new-york-first-pass')).toHaveLength(4);expect(inventory.counts.publicationReady).toBe(0);expect(inventory.records.every((r:any)=>r.remainingRequirements.includes('informational_content_and_translations'))).toBe(true);
 });
});
