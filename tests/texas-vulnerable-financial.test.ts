import {restoreTexasBaselineHistory} from "./fixtures/texas-baseline-history";
import {it,expect} from "vitest";
import {createHash} from "node:crypto";
import {readFileSync} from "node:fs";
import rows from "../shared/texas-vulnerable-financial.json";
import evidence from "../scripts/data-review/output/texas-vulnerable-financial-evidence.json";
import bills from "../scripts/data-review/output/texas-vulnerable-financial-enactments.json";
import context from "../scripts/data-review/output/texas-vulnerable-financial-context.json";
import {getChargeById} from "../shared/criminal-charges";
import {getChargeExplanation} from "../shared/charge-explanations";
import {resolveGuidanceCharge} from "../shared/guidance-charge-resolution";
import {loadTexasAuthorityManifest} from "../server/data/texas-manifest-loader";
import {expandTexasManifest} from "../server/data/texas-manifest-format";
import {buildTexasManifestRecord,buildTexasSourceDatabaseSeed} from "../server/data/texas-source-database-seed";
const hash=(s:string)=>createHash('sha256').update(s).digest('hex');
it('replays every method and grade, rejects changed evidence and requires exact saved IDs',()=>{
 const m=loadTexasAuthorityManifest(),sources=new Map(Object.entries(evidence));const at=new Date(Math.max(...Object.values(evidence).map(d=>Date.parse(d.retrievedAt))));
 for(const r of rows){const c=getChargeById(r.id)!;const docs=r.references.map(ref=>{const d=sources.get(ref.code+':'+ref.section)!;expect(hash(d.text)).toBe(d.textSha256);return{...d,retrievedAt:new Date(d.retrievedAt)};});
 expect(buildTexasManifestRecord(c,docs,at)).toEqual(m.catalogRecords.find(x=>x.chargeId===r.id));
 expect(buildTexasManifestRecord(c,docs.slice(1),at).provisions).toHaveLength(0);
 expect(buildTexasManifestRecord(c,docs.map((d,i)=>i===0?{...d,text:d.text+'x'}:d),at).provisions).toHaveLength(0);
 expect(resolveGuidanceCharge({id:r.id,name:r.name,code:r.code,classification:r.category},'TX')?.id).toBe(r.id);
 expect(resolveGuidanceCharge({name:r.name,code:r.code,classification:r.category},'TX')).toBeUndefined();
 for(const lang of ['en','es','zh'])expect(getChargeExplanation(r.name,'TX',lang,r.id)).toMatchObject({plainSummary:r.conduct,degreeContext:r.penalty,untranslated:lang!=='en',translationDraft:false});
 expect(r.conduct+r.penalty).not.toContain('—');
 }
});
it('preserves all891 preceding records through the historical hold projection',()=>{
 const m=expandTexasManifest(JSON.parse(readFileSync('scripts/data-review/output/tx-source-manifest.json','utf8'))) as any;
 const prior={...m,source:"Texas Legislative Council TCSS static HTML (tcss.legis.texas.gov/resources)",catalogRecords:m.catalogRecords.slice(0,891)};
 expect(prior.catalogRecords).toHaveLength(891);expect(new Set(prior.catalogRecords.map((r:any)=>r.chargeId)).size).toBe(891);
 expect(hash(JSON.stringify(restoreTexasBaselineHistory(prior)))).toBe('a8c76ad194d6b9e7ff6d9bc7ede376253a2788e89882c5f9e9f22257311f4d2b');
 const seed=buildTexasSourceDatabaseSeed(loadTexasAuthorityManifest());expect(seed.selectableChargeIds).toEqual(expect.arrayContaining(rows.map(r=>r.id)));expect(m.catalogRecords.length-seed.selectableChargeIds.length).toBe(90);
});
it('binds all protected-person definitions and mental states without treating poor outcomes as guilt',()=>{
 expect(rows).toHaveLength(9);expect(rows.filter(r=>r.category==='misdemeanor')).toHaveLength(2);
 for(const r of rows.slice(0,3)){expect(r.code).toBe('32.53(b)');expect(r.references[1].subdivision).toBe('(c)');expect(r.references.some(x=>x.section==='32.53'&&x.subdivision==='(a)(1)')).toBe(true);expect(r.conduct).toContain('Intentionally, knowingly or recklessly');expect(r.conduct).toContain('illegal or improper use');expect(r.conduct).toContain('monetary or personal benefit');expect(r.penalty).toContain('shall run concurrently');expect(r.penalty).toContain('jointly prosecuted criminal episode');}
 expect(rows[0].conduct).toContain('14 years');expect(rows[1].conduct).toContain('65 years');expect(rows[2].conduct).toContain('substantially unable');expect(rows[2].references.map(r=>r.section)).toEqual(expect.arrayContaining(['1355.001','112.042','591.003','261.001','92.001','571.003']));expect(rows[2].penalty).toContain('not an assertion that every listed definition existed in 2011');
});
it('covers every financial-abuse threshold with its actual grade and punishment',()=>{
 const group=rows.slice(3);expect(group.map(r=>r.references[1].subdivision)).toEqual(['(d)(1)','(d)(2)','(d)(3)','(d)(4)','(d)(5)','(d)(6)']);
 expect(group.map(r=>r.penalty.split(':')[0])).toEqual(['Class B misdemeanor','Class A misdemeanor','State jail felony','Third-degree felony','Second-degree felony','First-degree felony']);
 for(const [i,threshold]of ['less than $100','$100 or more but less than $750','$750 or more but less than $2,500','$2,500 or more but less than $30,000','$30,000 or more but less than $150,000','$150,000 or more'].entries())expect(group[i].conduct).toContain(threshold);
 expect(group[5].penalty).toContain('5–99 years or life');expect(group[2].penalty).toContain('§12.35(c)');
});
it('limits the presumption and relationship requirements and retains value rules',()=>{
 for(const r of rows.slice(3)){expect(r.conduct).toContain('does not universally require');expect(r.conduct).toContain('paid or unpaid caregiver');expect(r.conduct).toContain('knew or should have known');expect(r.conduct).toContain('at the offense time');expect(r.conduct).toContain('may, but need not');expect(r.conduct).toContain('beyond reasonable doubt');expect(r.conduct).toContain('not a presumption for every relative');expect(r.conduct).toContain('deemed value of $750 or more but less than $2,500');expect(r.conduct).toContain('preponderance');expect(r.conduct).toContain('not arbitrary addition');expect(r.penalty).toContain('does not itself impose the mandatory-concurrency');}
});
it('pins complete enrolled texts, exact sections and distinct commencement rules',()=>{
 for(const d of bills.documents){expect(hash(d.text)).toBe(d.textSha256);for(const s of d.spans){expect(d.text.slice(s.start,s.end)).toBe(s.text);expect(hash(s.text)).toBe(s.sha256);}}
 expect(bills.documents.find(d=>d.id==='SB00688')!.spans.find(s=>s.section==='13')!.text).toContain('September 1, 2011');
 expect(bills.documents.find(d=>d.id==='HB01156')!.spans.find(s=>s.section==='2')!.text).toContain('September 1, 2021');
 const amendment=bills.documents.find(d=>d.id==='SB00576')!;expect(amendment.spans.find(s=>s.section==='5')!.text).toContain('any element');expect(amendment.spans.find(s=>s.section==='6')!.text).toContain('September 1, 2023');
 for(const r of rows.slice(3))expect(r.penalty).toContain('underlying offense was not newly created in 2023');
});
it('retains the actual facial-challenge opinion without treating it as application clearance',()=>{
 expect(hash(context.text)).toBe(context.textSha256);expect(context.sourceUrl).toContain('search.txcourts.gov');expect(context.text).toContain('as applied');expect(context.scope).toContain('Not a merits verdict');expect(context.scope).toContain('not a holding on section32.55');
});
