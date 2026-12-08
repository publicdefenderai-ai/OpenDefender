import {restoreTexasBaselineHistory} from "./fixtures/texas-baseline-history";
import {it,expect} from "vitest";
import {createHash} from "node:crypto";
import {readFileSync} from "node:fs";
import rows from "../shared/texas-document-writing.json";
import evidence from "../scripts/data-review/output/texas-document-writing-evidence.json";
import bills from "../scripts/data-review/output/texas-document-writing-enactments.json";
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
it('preserves all 900 prior records, metadata through the historical hold projection',()=>{
 const m=expandTexasManifest(JSON.parse(readFileSync('scripts/data-review/output/tx-source-manifest.json','utf8'))) as any;
 const prior={...m,source:"Texas Legislative Council TCSS static HTML (tcss.legis.texas.gov/resources)",catalogRecords:m.catalogRecords.slice(0,900)};
 expect(prior.catalogRecords).toHaveLength(900);expect(new Set(prior.catalogRecords.map((r:any)=>r.chargeId)).size).toBe(900);
 expect(hash(JSON.stringify(restoreTexasBaselineHistory(prior)))).toBe('b48bc68f83509ce71ba6724d33b44c86e89613bd133f928d965587abb1bc40fe');
 const seed=buildTexasSourceDatabaseSeed(loadTexasAuthorityManifest());expect(seed.selectableChargeIds).toEqual(expect.arrayContaining(rows.map(r=>r.id)));expect(m.catalogRecords.length-seed.selectableChargeIds.length).toBe(90);
});
it('independently checks every grade and enhancement boundary',()=>{
 expect(rows).toHaveLength(25);expect(rows.filter(r=>r.category==='misdemeanor')).toHaveLength(9);
 const titles=['Class C misdemeanor','Class B misdemeanor','Class A misdemeanor','State jail felony','Third-degree felony','Second-degree felony','First-degree felony'];
 const ordinary=rows.filter(r=>r.code==='32.46(a)(1)'&&!r.id.endsWith('elderly-medicaid'));
 expect(ordinary.map(r=>r.references[1].subdivision)).toEqual(['(b)(1)','(b)(2)','(b)(3)','(b)(4)','(b)(5)','(b)(6)','(b)(7)']);expect(ordinary.map(r=>r.penalty.split(':')[0])).toEqual(titles);
 const enhanced=rows.filter(r=>r.code==='32.46(a)(1)'&&r.id.endsWith('elderly-medicaid'));expect(enhanced.map(r=>r.penalty.split(':')[0])).toEqual(titles.slice(1));
 expect(rows.some(r=>r.id==='tx-pc-32-46-document-300000-plus-elderly-medicaid')).toBe(false);
 expect(rows.filter(r=>r.code==='32.46(a)(2)').map(r=>r.penalty.split(':')[0])).toEqual(['State jail felony','Third-degree felony']);
 expect(rows.filter(r=>r.id.includes('32-47-price')).map(r=>r.penalty.split(':')[0])).toEqual(titles);
 for(const r of enhanced){expect(r.conduct).toContain('65 years old or older');expect(r.conduct).toContain('not include Medicare');expect(r.conduct).toContain('not (b)(7)');expect(r.references.some(x=>x.section==='22.04'&&x.subdivision==='(c)(2)')).toBe(true);}
});
it('retains actual consent, knowledge and fictitious-process predicates',()=>{
 for(const r of rows.filter(r=>r.code.startsWith('32.46'))){expect(r.conduct).toContain('intent to defraud or harm');expect(r.conduct).toContain('actor knows');expect(r.conduct).toContain('Advanced age alone does not establish incapacity');expect(r.conduct).toContain('Failure to perform a promise alone is not sufficient');expect(r.penalty).toContain('September 1, 2021');}
 for(const r of rows.filter(r=>r.code==='32.46(a)(2)')){expect(r.conduct).toContain('without the public servant’s effective consent');expect(r.conduct).toContain('not expressly created or established');expect(r.conduct).toContain('erroneous filing in a real court alone does not establish');}
});
it('keeps governmental-record exclusion without importing a chapter-limited definition',()=>{
 for(const r of rows.filter(r=>r.code==='32.47(a)')){expect(r.conduct).toContain('other than a governmental record');expect(r.conduct).toContain('does not expressly incorporate Chapter 37');expect(r.references.some(x=>x.section==='37.01')).toBe(false);}
 const special=rows.filter(r=>r.id.includes('writing-will')||r.id.includes('writing-recordable'));expect(special.map(r=>r.references[1].subdivision)).toEqual(['(d)(1)','(d)(2)']);expect(special.every(r=>r.penalty.startsWith('State jail felony:'))).toBe(true);
});
it('preserves both conjunctions and uses price difference instead of property value',()=>{
 const ordinary=rows.find(r=>r.id==='tx-pc-32-47-writing-ordinary')!;expect(ordinary.conduct).toContain('writing was not attached');expect(ordinary.conduct).toContain('actor did not act');expect(ordinary.conduct).toContain('does not automatically assign');
 for(const r of rows.filter(r=>r.id.includes('32-47-price'))){expect(r.conduct).toContain('Both conditions are required');expect(r.conduct).toContain('price difference, not the whole property value');expect(r.conduct).toContain('does not automatically establish this difference');expect(r.references.some(x=>x.section==='32.02')).toBe(false);}
});
it('pins full enrolled texts, exact commencement and any-element transitions',()=>{
 for(const d of bills.documents){expect(hash(d.text)).toBe(d.textSha256);for(const s of d.spans){expect(d.text.slice(s.start,s.end)).toBe(s.text);expect(hash(s.text)).toBe(s.sha256);}}
 expect(bills.documents.find(d=>d.id==='SB00109')!.spans.find(s=>s.section==='9')!.text).toContain('September 1, 2021');
 expect(bills.documents.find(d=>d.id==='HB00427')!.spans.find(s=>s.section==='3')!.text).toContain('September 1, 2019');
 expect(bills.documents.find(d=>d.id==='SB00109')!.spans.find(s=>s.section==='8')!.text).toContain('any element');expect(bills.documents.find(d=>d.id==='HB00427')!.spans.find(s=>s.section==='2')!.text).toContain('any element');
});
