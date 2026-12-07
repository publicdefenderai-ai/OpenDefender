import context from '../scripts/data-review/output/texas-homicide-replacements-context.json';
import {hasHeldTexasBaseline} from '../shared/texas-baseline-hold';
import{it,expect}from'vitest';import{createHash}from'node:crypto';import{readFileSync}from'node:fs';
import rows from'../shared/texas-homicide-replacements.json';import evidence from'../scripts/data-review/output/texas-homicide-replacements-evidence.json';import bills from'../scripts/data-review/output/texas-homicide-replacements-enactments.json';
import{getChargeById,getSelectableCharges,getChargesByJurisdiction}from'../shared/criminal-charges';import{getChargeExplanation}from'../shared/charge-explanations';import{resolveGuidanceCharge}from'../shared/guidance-charge-resolution';import{loadTexasAuthorityManifest}from'../server/data/texas-manifest-loader';import{expandTexasManifest}from'../server/data/texas-manifest-format';import{buildTexasManifestRecord,buildTexasSourceDatabaseSeed}from'../server/data/texas-source-database-seed';import{texasEvidenceKey}from'../shared/texas-enactment-identity';
const hash=(s:string)=>createHash('sha256').update(s).digest('hex'),sources=new Map<string,any>(Object.entries(evidence));
it('replays all three identities and withholds missing evidence or unresolved saved selections',()=>{const m=loadTexasAuthorityManifest();expect(rows).toHaveLength(3);for(const r of rows){const ds=r.references.map(ref=>{const d=sources.get(texasEvidenceKey(ref));expect(hash(d.text)).toBe(d.textSha256);return{...d,retrievedAt:new Date(d.retrievedAt)};});const at=new Date(Math.max(...Object.values(evidence).map(d=>Date.parse(d.retrievedAt))));expect(buildTexasManifestRecord(getChargeById(r.id)!,ds,at)).toEqual(m.catalogRecords.find(x=>x.chargeId===r.id));expect(buildTexasManifestRecord(getChargeById(r.id)!,ds.slice(1),at).provisions).toHaveLength(0);expect(resolveGuidanceCharge({id:r.id,name:r.name,code:r.code,classification:r.category},'TX')?.id).toBe(r.id);expect(resolveGuidanceCharge({name:r.name,code:r.code,classification:r.category},'TX')).toBeUndefined();for(const lang of ['en','es','zh'])expect(getChargeExplanation(r.name,'TX',lang,r.id)).toMatchObject({plainSummary:r.conduct,degreeContext:r.penalty,untranslated:lang!=='en',translationDraft:false});expect(r.conduct+r.penalty).not.toContain('—');}});
it('preserves 1133 prior records and all current holds unchanged with independently asserted new totals',()=>{const m=expandTexasManifest(JSON.parse(readFileSync('scripts/data-review/output/tx-source-manifest.json','utf8')))as any;const prior={...m,catalogRecords:m.catalogRecords.slice(0,1133)};expect(new Set(prior.catalogRecords.map((r:any)=>r.chargeId)).size).toBe(1133);expect(hash(JSON.stringify(prior))).toBe('400d45bdf3d72286596bee4475bd016eb25519884a4c39a1dd6a44aa76065dbd');const s=buildTexasSourceDatabaseSeed(loadTexasAuthorityManifest());expect(m.catalogRecords).toHaveLength(1136);expect(s.selectableChargeIds).toHaveLength(1046);expect(s.sources).toHaveLength(442);expect(s.links).toHaveLength(12838);expect(m.catalogRecords.length-s.selectableChargeIds.length).toBe(90);});





it('independently binds reckless, infrastructure and negligent scopes and keeps legacy identities held',()=>{
 expect(rows.map(r=>r.code)).toEqual(['19.04(a)','19.04(b)','19.05(a)']);
 expect(rows.map(r=>r.penalty.split(':')[0])).toEqual(['Second-degree felony under §19.04(b)','First-degree felony under §19.04(b)','State jail felony under §19.05(b)']);
 expect(rows[0].conduct).toContain('aware of and consciously disregard');
 expect(rows[1].conduct).toContain('at least two hours or affect at least 1,000');
 expect(rows[1].conduct).toContain('does not additionally require');
 expect(rows[2].conduct).toContain('ought to be aware');expect(rows[2].conduct).toContain('ordinary civil carelessness');
 for(const r of rows){expect(r.conduct).toContain('unless the other cause was clearly sufficient');expect(r.conduct).toContain('mother');expect(r.conduct).toContain('assisted reproduction');expect(r.penalty).toContain('December 1, 2013');expect(r.conduct+r.penalty).not.toContain('—');expect(resolveGuidanceCharge({id:r.id,name:r.name,code:r.code,classification:'felony'},'Texas')?.id).toBe(r.id);expect(hasHeldTexasBaseline({caseData:{jurisdiction:'TX',charges:r.name},chargeClassifications:[{id:r.id,name:r.name,code:r.code}]} as any)).toBe(false);}
 for(const id of ['tx-involuntary-manslaughter','tx-criminally-negligent-homicide']){expect(getChargeById(id)).toBeUndefined();expect(resolveGuidanceCharge({id},'TX')).toBeUndefined();expect(hasHeldTexasBaseline({caseData:{jurisdiction:'TX',charges:id},chargeClassifications:[]} as any)).toBe(true);}
 expect(rows[2].penalty).toContain('two final ordinary state-jail priors');expect(rows[2].penalty).toContain('at the prosecutor’s request');expect(rows[2].penalty).toContain('not §19.05');
});
it('pins actual enactment transition and limited official majority holding',()=>{
 for(const b of bills){expect(hash(b.text)).toBe(b.textSha256);for(const s of b.spans){expect(b.text.slice(s.start,s.end)).toBe(s.text);expect(hash(s.text)).toBe(s.sha256);}}
 expect(bills[0].spans.find(s=>s.section==='3')?.text).toContain('any element');expect(bills[0].spans.find(s=>s.section==='4')?.text).toContain('September 1, 2023');
 expect(context).toHaveLength(1);expect(hash(context[0].text)).toBe(context[0].textSha256);expect(context[0].text).toContain('unanimous Court');expect(context[0].text).toContain('Publish');expect(context[0].scope).toContain('not a categorical exemption');
});
