import {describe,it,expect} from 'vitest';
import fs from 'node:fs';
import {build,validatePacket,hash} from '../scripts/data-review/new-york-sex-forgery/review.mjs';
const root='scripts/data-review/new-york-sex-forgery/';
const sources=JSON.parse(fs.readFileSync(root+'candidate-sources.json','utf8'));
const amendments=JSON.parse(fs.readFileSync(root+'candidate-amendments.json','utf8'));
const packet=build(sources,amendments);
const row=(scope:string,ground:string)=>packet.records.find((r:any)=>r.scope===scope&&r.ground===ground)!;
const binding=(r:any,role:string)=>r.bindings.find((b:any)=>b.role===role);
describe('New York sexual misconduct and forged-instrument research',()=>{
 it('enumerates research alternatives and specialized holds independently',()=>{
  const expected=['1','2','3'].flatMap(s=>['force','age','mental-disability','mental-incapacity','physical-helplessness'].map(g=>`${s}:${g}`));
  expect(packet.records.map((r:any)=>`${r.scope}:${r.ground}`)).toEqual([...expected,'4:animal','4:dead-human-body','whole:utter','whole:possess']);
  expect(packet.heldApplications).toHaveLength(18);
  for(const s of ['1','2','3'])expect(packet.heldApplications.filter((r:any)=>r.scope===s).map((r:any)=>r.consentScope)).toEqual(['e','f','g','i','j','k'].map(g=>`130.05(3)(${g})`));
  expect(packet.excludedConsentGrounds[0].scope).toBe('130.05(3)(h)');expect(packet.counts.publishedChoices).toBe(0);
 });
 it('re-slices every statutory and amendment context binding',()=>{
  const docs=[...sources,...amendments];for(const d of docs)expect(hash(d.text)).toBe(d.contentSha256);
  for(const r of [...packet.records,...packet.heldApplications])for(const b of r.bindings){const d=docs.find((d:any)=>d.sourceKey===b.sourceKey);expect(b.contentSha256).toBe(d.contentSha256);expect(b.end).toBeGreaterThan(b.start);if(b.text)expect(b.text).toBe(d.text.slice(b.start,b.end));}
  for(const b of packet.amendmentBindings){const d=amendments.find((d:any)=>d.sourceKey===b.sourceKey);expect(d.text.slice(b.start,b.end)).toBe(b.text);}
  for(const d of sources)expect(d.effectiveDateStart).toBeNull();
 });
 it('retains each contact definition without adding penetration',()=>{
  for(const s of ['1','2','3']){const b=binding(row(s,'force'),'contact_definition').text;expect(b).toContain('contact between');expect(b).not.toContain('penetration');expect(binding(row(s,'force'),'forcible_compulsion_definition').text).toContain('immediate death');expect(row(s,'force').summary).toContain('intentional');}
 });
 it('keeps ordinary incapacity grounds and limits distinct',()=>{
  for(const s of ['1','2','3']){
   expect(binding(row(s,'age'),'consent_ground').text).toContain('less than seventeen');
   expect(binding(row(s,'mental-incapacity'),'incapacity_definition').text).toContain('without his consent');
   expect(binding(row(s,'physical-helplessness'),'incapacity_definition').text).toContain('physically unable to communicate');
   expect(row(s,'age').summary).toContain('does not import');
  }
 });
 it('does not broaden affirmative defenses, marriage defenses or corroboration',()=>{
  for(const s of ['1','2','3'])for(const g of ['force','age','mental-disability','mental-incapacity','physical-helplessness']){
   const r=row(s,g);expect(!!binding(r,'affirmative_defense')).toBe(['mental-disability','mental-incapacity','physical-helplessness'].includes(g));
   expect(!!binding(r,'marriage_defense')).toBe(['age','mental-disability'].includes(g));
   expect(!!binding(r,'corroboration_rule')).toBe(['mental-disability','mental-incapacity'].includes(g));
  }
 });
 it('separately maps both 130.20(4) objects without inventing a jury instruction',()=>{
  for(const g of ['animal','dead-human-body']){expect(binding(row('4',g),'conduct_subdivision').text).toContain('an animal or a dead human');expect(binding(row('4',g),'sexual_conduct_definition').text).toContain('aggravated sexual contact');expect(row('4',g).summary).toContain('Judicial construction');}
 });
 it('requires both knowledge and intent, including harm, for each forged-instrument act',()=>{
  for(const g of ['utter','possess']){const r=row('whole',g);expect(r.summary).toContain('knowing it is forged AND');expect(r.summary).toContain('causing harm');expect(r.summary).toContain('Knowledge does not itself establish intent');expect(binding(r,'same_instrument_limitation').text).toContain('may not be convicted\nof both');}
 });
 it('keeps A-misdemeanor maximum and gain fine bounded',()=>{
  for(const r of packet.records){expect(r.statutoryGrade).toBe('class A misdemeanor');expect(binding(r,'ordinary_imprisonment').text).toContain('sixty-four days');expect(binding(r,'ordinary_fine').text).toContain('one thousand dollars');expect(binding(r,'alternative_gain_fine').text).toContain('double the');}
 });
 it('binds the amendment and actual commencement rather than publisher update date',()=>{
  const rewrite=packet.amendmentBindings[0].text.replace(/\s+/g,' ');expect(rewrite).toContain('VAGINAL SEXUAL CONTACT');expect(rewrite).toContain('3. HE OR SHE ENGAGES IN ANAL');expect(rewrite).toContain('4. He or she');
  const date=packet.amendmentBindings[1].text.replace(/\s+/g,' ');expect(date).toContain('SEPTEMBER 1, 2024');expect(date).toContain('COMMITTED on or after');expect(date).toContain('SHALL NOT BE CONSTRUED TO APPLY RETROACTIVELY');
 });
 it('preserves all ten reused documents exactly',()=>{
  const originals=new Map();for(const name of ['new-york-first-pass','new-york-person-order','new-york-assault-injury'])for(const d of JSON.parse(fs.readFileSync(`scripts/data-review/${name}/candidate-sources.json`,'utf8')))if(!originals.has(d.sourceKey))originals.set(d.sourceKey,d);
  const reused=['130.20','170.20','10.00','15.05','25.00','60.01','65.00','70.15','80.05','80.00'];for(const section of reused)expect(sources.find((s:any)=>s.section===section)).toEqual(originals.get('ny:PEN:'+section));
 });
 for(const what of ['grade','ground','defense','span','dependency','hold','date','amendment'])it('rejects '+what+' tampering',()=>{
  const p=structuredClone(packet),a=structuredClone(amendments);if(what==='grade')p.records[0].statutoryGrade='felony';if(what==='ground')p.records[0].ground='age';if(what==='defense')p.records[0].defense+=' cleared';if(what==='span')p.records[0].bindings[0].end--;if(what==='dependency')p.records[0].bindings.pop();if(what==='hold')p.heldApplications.pop();if(what==='date')p.amendmentBindings[1].text=p.amendmentBindings[1].text.replace('SEPTEMBER','JANUARY');if(what==='amendment')a[0].text+=' altered';expect(()=>validatePacket(p,sources,a)).toThrow();
 });
});
