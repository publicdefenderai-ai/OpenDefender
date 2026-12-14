import {describe,it,expect} from 'vitest';
// @ts-ignore candidate-only module
import {build,validate,html,sourceRecords} from '../scripts/data-review/new-york-property-preview/review.mjs';
// @ts-ignore offline draft layer
import {applyLanguage,presentationFields} from '../scripts/data-review/new-york-property-preview/language.mjs';
// @ts-ignore replayed research
import {loadResearch} from '../scripts/data-review/new-york-readiness/review.mjs';
describe('withheld NY property presentation',()=>{
 it('assembles four exact identities without narrowing the full state or authorizing selection',async()=>{
  const p=await build();expect(await validate(p)).toBe(true);
  expect(p.records.map((r:any)=>[r.id,r.section])).toEqual([
   ['ny-petit-larceny','155.25'],['ny-criminal-possession-of-stolen-property','165.40'],['ny-vandalism','145.00'],['ny-trespass-after-warning','140.10']]);
  expect(p.fullStateCounts).toMatchObject({recordMappings:200,consequenceStatements:13,heldApplications:37,uniqueStatuteKeys:140,publicationReady:0});
  expect(p.records.every((r:any)=>!r.runtimeSelectable&&!r.publicationReady&&r.requiresFreshSelectionOnFutureIntegration)).toBe(true);
  expect(p.fullStateHolds).toEqual((await loadResearch()).inventory.holds);
 });
 it('keeps every parent subdivision and separate camp/railroad hold',async()=>{
  const p=await build(),m=p.records[2],t=p.records[3];
  expect(m.presentation.en.subdivisionQualifications.map((q:any)=>q.subdivision).sort()).toEqual(['(1)','(2)','(3)','(4)']);
  expect(t.presentation.en.subdivisionQualifications).toHaveLength(9);
  expect([...new Set(t.presentation.en.subdivisionQualifications.map((q:any)=>q.subdivision))].sort()).toEqual(['(a)','(b)','(c)','(d)','(e)','(f)','(g)']);
  expect(t.holds.map((h:any)=>h.scope).sort()).toEqual(['140.10(g)','day-camp-posted','overnight-camp-posted']);
  expect(m.presentation.en.ownershipQualifications).toHaveLength(4);
  expect(m.presentation.en.ownershipQualifications[0].text.text).toContain('absence of a right to act');
 });
 it('replaces rather than appends imperative legacy actions and uses the exact proposed trespass citation',async()=>{
  const p=await build();
  expect(p.records[3].citation.url).toBe('https://www.nysenate.gov/legislation/laws/PEN/140.10');
  expect(p.records[3].citation.label).toBe('N.Y. Penal Law § 140.10');
  expect(JSON.stringify(p.records)).not.toContain('§ 140.05');
  for(const r of p.records)for(const l of ['en','es','zh']){
   expect(r.presentation[l].informationReplacement).toBe('replace_entire_legacy_urgentActions_array');
   expect(r.presentation[l]).not.toHaveProperty('urgentActions');
  }
  expect(p.records[0].presentation.en.information.find((i:any)=>i.key==='claim-of-right').text.text).toContain('prosecution must disprove beyond a reasonable doubt');
  expect(p.records[1].presentation.en.information.find((i:any)=>i.key==='alternative-intents').text.text).toContain('permissive inference of intent');
 });
 it('pins 71 fields per language to the original records, evidence and holds',async()=>{
  const p=await build(), inputs=await sourceRecords();
  expect(p.qualificationHolds).toEqual(inputs.research.inventory.qualificationHolds);
  for(const [i,r] of p.records.entries()){
   const {languageReview,presentation,...base}=r;
   const {presentation:raw,...original}=inputs.records[i];
   expect(base).toEqual(original);
   expect(languageReview).toMatchObject({publicationReady:false,clearsHold:false,status:'candidate_pending_independent_review',evidenceLanguage:'en'});
   for(const l of ['en','es','zh']){
    const v=presentation[l];
    expect(v.information).toEqual(raw[l].information);
    for(const group of ['chronology','subdivisionQualifications','ownershipQualifications']){
     const metadata=({label,text,...rest}:any)=>rest;
     expect(v[group].map(metadata)).toEqual(raw[l][group].map(metadata));
    }
    for(const row of [...v.subdivisionQualifications,...v.ownershipQualifications])expect(row.label.text.length).toBeGreaterThan(0);
   }
  }
  for(const l of ['en','es','zh']){
   const fields=p.records.flatMap((r:any)=>presentationFields(r.presentation[l]));
   expect(fields).toHaveLength(71);
   for(const item of fields){
    expect(item).toMatchObject({language:l,englishFallback:false,translationDraft:l!=='en'});
    expect(item.text).not.toMatch(/Do not manufacture|in145|exceeding250|deleted145|first-pass|follow-up|candidate|packet|candidato|候选文本/i);
    if(l==='zh')expect(item.text).toMatch(/\p{Script=Han}/u);
   }
   if(l!=='en')for(const [i,english] of p.records.flatMap((r:any)=>presentationFields(r.presentation.en)).entries()){
    expect(fields[i].text).not.toBe(english.text);
   }
  }
 });
 it('keeps explicit day, overnight, school, housing and rail distinctions in all three languages', async()=>{
  const p=await build();
  for(const [l,inside,outside,posted,overnight,day,nonpassive,summer,age16,age18,limit,trustee] of [
   ['en','inside a city','outside a city','posted','overnight','summer day','nonpassive','June 1 and September 15','under 16','under 18','less than 24','trustee'],
   ['es','dentro de una ciudad','fuera de las ciudades','visibl','alojamiento nocturno','diurno de verano','no pasivas','1 de junio y el 15 de septiembre','menores de 16','menores de 18','menos de 24','síndico escolar'],
   ['zh','城市内','城市以外','醒目','过夜','暑期日间','非被动','6月1日至9月15日','未满16岁','未满18岁','不足24','学校理事'],
  ]){
   const rows=p.records[3].presentation[l].subdivisionQualifications;
   const branch=(key:string)=>rows.find((q:any)=>q.application===key);
   const b=rows.filter((q:any)=>q.subdivision==='(b)');
   expect(b.map((q:any)=>q.application).sort()).toEqual(['day-camp-posted','overnight-camp-posted','school-posted']);
   expect(new Set(b.map((q:any)=>q.label.text)).size).toBe(3);
   for(const q of b)expect(q.text.text).toContain(posted);
   const night=branch('overnight-camp-posted'),summerDay=branch('day-camp-posted');
   for(const q of [night,summerDay])expect(q.status).toBe('camp_regulation_and_application_hold');
   expect(branch('(g)').status).toBe('partial_candidate_instruction_gloss_held');
   for(const token of [overnight,age18,'1392(1)'])expect(night.text.text).toContain(token);
   for(const token of [day,nonpassive,summer,age16,limit,'1392(2)'])expect(summerDay.text.text).toContain(token);
   const c=branch('school-city-request'),d=branch('school-outside-city-request');
   expect(c.subdivision).toBe('(c)');expect(d.subdivision).toBe('(d)');
   expect(c.text.text).toContain(inside);expect(c.text.text).not.toContain(trustee);
   expect(d.text.text).toContain(outside);expect(d.text.text).toContain(trustee);
   expect(branch('(e)').text.text).toContain('140.10(e)');expect(branch('(f)').text.text).toContain('140.10(f)');
  }
 });
 it('distinguishes damages, ordinary limits, alternative fines and automatic versus conditional changes',async()=>{
  const p=await build();
  for(const [l,amount,capA,capB,months,twice,threshold,date,automatic,conditional] of [
   ['en','$1,000','$1,000','$500','three months','twice','exceeding $250','April 12, 2019','automatically','not automatic'],
   ['es','$1,000','$1,000','$500','tres meses','doble','superiores a $250','12 de abril de 2019','automáticamente','no es automático'],
   ['zh','1,000美元','1,000美元','500美元','三个月','两倍','超过250美元','2019年4月12日','自动改为','并非自动'],
  ]){
   for(const [i,r] of p.records.entries()){
    const v=r.presentation[l],penalty=v.ordinaryPenalty.text;
    for(const token of [twice,'80.05(5)','80.00',i<3?'364':months,i<3?capA:capB])expect(penalty).toContain(token);
    if(i<2)expect(v.conduct.text).toContain(amount);
    if(i===2){
     expect(v.conduct.text).toContain(threshold);
     const own=(s:string)=>v.ownershipQualifications.find((q:any)=>q.subdivision===s).text.text;
     expect(own('(2)')).toContain('145.13');expect(own('(3)')).toContain(threshold);
     expect(own('(1)')).not.toContain('250');expect(own('(4)')).toContain('145.00(4)');
    }
    if(i===3){
     expect(v.chronology.map((q:any)=>q.id)).toEqual(['class-b-maximum']);
     expect(v.chronology[0].text.text).toContain('70.15(2)');continue;
    }
    const rule=(key:string)=>v.chronology.find((q:any)=>q.id===key).text.text;
    for(const key of ['ameliorative-application','prior-one-year-sentence','other-prior-sentence'])expect(rule(key)).toContain(date);
    expect(rule('prior-one-year-sentence')).toContain(automatic);
    expect(rule('other-prior-sentence')).toContain(conditional);
    expect(rule('other-prior-sentence')).toContain('440.20');
    expect(rule('further-relief')).toContain('440.10(1)(j)');
   }
  }
 });
 it('preserves partial ownership and distinguishes people already sentenced',async()=>{
  const p=await build();
  const {es,zh}=p.records[2].presentation;
  for(const [view,term] of [[es,'interés de propiedad'],[zh,'享有所有权权益']]){
   expect(view.conduct.text).toContain(term);
   expect(view.ownershipQualifications.find((q:any)=>q.subdivision==='(4)').text.text).toContain(term);
  }
  expect(es.ownershipQualifications.find((q:any)=>q.subdivision==='(1)').text.text).toContain('puede contar');
  expect(es.chronology.find((q:any)=>q.id==='other-prior-sentence').text.text).toContain('persona condenada');
 });
 it('checks each English chronology explanation against its own research statement',async()=>{
  const anchors:Record<string,[string,string,string]> = {
   'class-a-maximum':['364 days','not a mandatory','not mandatory'],
   'class-b-maximum':['three months','does not replace','did not replace'],
   'ameliorative-application':['not limited to conduct after April 12, 2019','before, on or after','before, on or after'],
   'prior-one-year-sentence':['364 days','by operation of law','automatically'],
   'other-prior-sentence':['440.20','distinct from the automatic','not automatic'],
   'further-relief':['440.10(1)(j)','does not grant','not guaranteed'],
  };
  for(const r of (await build()).records){
   const rows=r.presentation.en.chronology;
   expect(rows.map((x:any)=>x.id)).toEqual(r.chronology.statements.map((s:any)=>s.id));
   for(const [i,{id,summary}] of r.chronology.statements.entries()){
    const [shared,sourceMeaning,draftMeaning]=anchors[id];
    expect(summary).toContain(shared);
    expect(summary).toContain(sourceMeaning);
    expect(rows[i].text.text).toContain(shared);
    expect(rows[i].text.text).toContain(draftMeaning);
   }
  }
 });
 it('rejects upstream drift before applying shared language or swapping subdivision applications',async()=>{
  const {records}=await sourceRecords();
  for(const change of [
   (r:any)=>r.grade='A',
   (r:any)=>r.presentation.en.subdivisionQualifications[4].application='day-camp-posted',
   (r:any)=>r.presentation.en.subdivisionQualifications[8].evidence.campDefinition=null,
   (r:any)=>r.presentation.zh.conduct.text='other source',
   (r:any)=>r.holds.pop(),
  ]){
   const source=structuredClone(records[3]);change(source);
   expect(()=>applyLanguage(source)).toThrow('evidence or scope changed');
  }
 });
 it('rejects dropped qualifications, changed citations, injected legacy actions and false clearance even when inventoryHash is retained',async()=>{
  const original=await build();
  for(const mutation of [
   (p:any)=>p.records[2].presentation.en.subdivisionQualifications.pop(),
   (p:any)=>p.records[2].presentation.zh.ownershipQualifications[0].text.text='替换',
   (p:any)=>p.records[3].presentation.es.subdivisionQualifications[5].text.translationDraft=false,
   (p:any)=>p.records[0].languageReview.clearsHold=true,
   (p:any)=>p.records[3].citation.url='https://www.nysenate.gov/legislation/laws/PEN/140.05',
   (p:any)=>p.records[0].presentation.en.urgentActions=['Talk to the judge'],
   (p:any)=>p.records[3].holds=[],
   (p:any)=>p.records[0].publicationReady=true,
   (p:any)=>p.records[0].presentation.en.information[0].evidence=[],
  ]){const changed=structuredClone(original);mutation(changed);await expect(validate(changed)).rejects.toThrow('does not match');}
 });
 it('retains actual chronology statements and nonempty presentation text in every language',async()=>{
  const p=await build();
  expect(p.records[0].chronology.statements.find((s:any)=>s.id==='ameliorative-application').summary).toContain('not limited to conduct after April 12, 2019');
  for(const r of p.records)for(const l of ['en','es','zh']){
   const v=r.presentation[l];
   for(const item of [v.title,v.conduct,v.ordinaryPenalty,...v.information.map((x:any)=>x.text),...v.chronology.map((x:any)=>x.text),...v.subdivisionQualifications.map((x:any)=>x.text),...v.ownershipQualifications.map((x:any)=>x.text)])expect(item.text.trim().length).toBeGreaterThan(0);
   expect(v.chronology.map((x:any)=>x.evidence)).toEqual(r.chronology.statements.map((x:any)=>x.evidence));
  }
  expect(html(p)).toContain('not limited to conduct after April 12, 2019');expect(html(p)).not.toContain('undefined');
 });
 it('renders only escaped research copy with obvious withheld/fallback/draft labels',async()=>{
  const p=await build();p.records[0].officialTitle='<script>unsafe</script>';p.records[0].presentation.en.title.text='<script>unsafe</script>';
  const original=html(p);
  expect(original).not.toContain('[English fallback]');
  expect(original.match(/\[Draft translation\]/g)).toHaveLength(142);
  expect(original.match(/<h5>[^<]+<strong lang="en">\[Draft translation\]/g)).toHaveLength(34);
  expect(original.match(/<section lang="zh-Hans">/g)).toHaveLength(4);
  expect(original).not.toContain('lang="zh"');
  p.records[0].presentation.zh.title={...p.records[0].presentation.en.title,englishFallback:true};
  const rendered=html(p);expect(rendered).not.toContain('<script>');expect(rendered).toContain('&lt;script&gt;');
  expect(rendered).toContain('all four identities withheld');expect(rendered).toContain('[English fallback]');expect(rendered).toContain('[Draft translation]');
  expect(rendered).toContain('Ownership');expect(rendered).toContain('§140.10(b) 暑期日间营地');expect(rendered).toContain('camp_regulation_and_application_hold');
 });
});
