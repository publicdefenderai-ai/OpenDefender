import { createHash } from 'node:crypto';
import { expect, it } from 'vitest';
import { loadTexasAuthorityManifest } from '../server/data/texas-manifest-loader';
import { buildTexasManifestRecord, buildTexasSourceDatabaseSeed, type TexasSourceDocument } from '../server/data/texas-source-database-seed';
import { getChargeById } from '../shared/criminal-charges';
import { extractOlrcReleaseEvidence, extractTexasIncorporatedDocument, texasIncorporatedFetchUrl, validateTexasIncorporatedDocument, type TexasIncorporatedEvidence } from '../server/data/texas-incorporated-document';
const hash = (text: string) => createHash('sha256').update(text).digest('hex');
const manifest = loadTexasAuthorityManifest();
const federal = [...new Map(manifest.catalogRecords.flatMap(r => r.provisions).filter(p => p.lawId.startsWith('USC')).map(p => [p.sourceKey, p])).values()];
const acquired = new Date('2026-12-03T12:00:00.000Z');
// Synthetic later release: tests do not claim that Public Law 119-150 is published.
const currentThrough = 'Public Law 119-150 (December 1, 2026)';
const index = 'Current Release Point Public Law 119-150 All files are current through '+currentThrough+'. 10 - Armed Forces ٭ 119-150 36 - Patriotic and National Observances, Ceremonies, and Organizations ٭ 119-150 38 - Veterans\' Benefits 119-150 47 - Telecommunications 119-150';
const release = () => extractOlrcReleaseEvidence(index, acquired);
function html(p: typeof federal[number], statement = currentThrough) {
 const heading = `§${p.section}. ${p.officialTitle}`;
 expect(p.content!.startsWith(heading+' ')).toBe(true);
 return `Text contains those laws in effect through ${statement}.<h3 class="section-head">${heading}</h3><div class="statutory-body-container">${p.content!.slice(heading.length+1)}</div>`;
}
it('accepts a later current edition only when every reviewed section body still matches', () => {
 expect(federal.length).toBeGreaterThanOrEqual(2);
 for (const p of federal) {
  const ref = {code:p.lawId, section:p.section};
  const d = extractTexasIncorporatedDocument(html(p), ref, acquired, release());
  expect(d.text).toBe(p.content);
  expect(d.sourceUrl).toBe(`https://uscode.house.gov/us/usc/119-150/t${p.lawId.slice(3)}/s${p.section}/`);
  expect(texasIncorporatedFetchUrl(ref,release(),acquired)).toBe(d.sourceUrl);
  expect(d.incorporatedEvidence!.currentThrough).toBe(currentThrough);
  expect(d.effectiveDateStart).toBeNull();
  for (const changed of [{...d,text:d.text+' changed'}, {...d,sourceUrl:p.sourceUrl}, {...d,sourceUrl:d.sourceUrl.replace('uscode.house.gov','example.org')}, {...d,section:'9999'}]) expect(()=>validateTexasIncorporatedDocument(changed)).toThrow();
  expect(()=>extractTexasIncorporatedDocument(html(p)+' ',ref,acquired,release())).not.toThrow();
  expect(()=>extractTexasIncorporatedDocument(html(p).replace('statutory-body-container">','statutory-body-container">changed '),ref,acquired,release())).toThrow();
  expect(()=>extractTexasIncorporatedDocument(html(p,'Public Law 119-149 (November 23, 2026)'),ref,acquired,release())).toThrow();
 }
});
it('fails closed for missing, stale, ambiguous, regressed and inconsistent index evidence',()=>{
 const p=federal[0], ref={code:p.lawId,section:p.section};
 const badIndexes = [index.replace('Current Release Point Public Law 119-150','Current Release Point Public Law 119-151'),index+' '+index,index.replaceAll('December 1','February 30'),index.replaceAll('December 1, 2026','December 4, 2026'),index.replaceAll('119-150','119-148').replace('December 1, 2026','November 22, 2026'),index.replace(`${p.lawId.slice(3)} - `,'99 - '),index.replace(new RegExp(`(${p.lawId.slice(3)} - [^0-9]+)119-150`),'$1119-149')];
 for(const changed of badIndexes) expect(()=>texasIncorporatedFetchUrl(ref,extractOlrcReleaseEvidence(changed,acquired),acquired)).toThrow();
 for(const changed of [undefined,{...release(),checkedAt:'2026-12-02T12:00:00.000Z'},{...release(),checkedAt:null},{...release(),text:index+'x'},{...release(),sourceUrl:'https://example.org'}]) expect(()=>texasIncorporatedFetchUrl(ref,changed as any,acquired)).toThrow();
 expect(()=>texasIncorporatedFetchUrl({code:'USC99',section:'1'},release(),acquired)).toThrow();
});
it('retains the new checked edition in rebuilt manifest and seed provenance without rewriting prior evidence',()=>{
 const row=manifest.catalogRecords.find(r=>r.provisions.some(p=>p.lawId.startsWith('USC')))!;
 const documents:TexasSourceDocument[]=row.provisions.map(p=>p.lawId.startsWith('USC')?extractTexasIncorporatedDocument(html(p),{code:p.lawId,section:p.section},acquired,release()):({code:p.lawId,section:p.section,title:p.officialTitle,text:p.content!,sourceUrl:p.sourceUrl,retrievedAt:p.retrievedAt!,effectiveDateStart:p.effectiveDateStart,...(p.metadata.enactment?{enactment:p.metadata.enactment as any,enactmentEvidence:p.metadata.enactmentEvidence as any}:{}),...(p.metadata.incorporatedEvidence?{incorporatedEvidence:p.metadata.incorporatedEvidence as TexasIncorporatedEvidence}:{})}));
 const rebuilt=buildTexasManifestRecord(getChargeById(row.chargeId)!,documents,acquired);
 expect(rebuilt.provisions).toHaveLength(row.provisions.length);
 const updated={...manifest,generatedAt:acquired,catalogRecords:[rebuilt]};
 const seed=buildTexasSourceDatabaseSeed(updated);
 expect(seed.selectableChargeIds).toContain(row.chargeId);
 for(const p of rebuilt.provisions.filter(p=>p.lawId.startsWith('USC'))){
  expect(p.metadata.currentnessEvidence).toEqual({currentThrough,currentThroughDate:'2026-12-01'});
  expect(seed.sources.find(s=>s.sourceKey===p.sourceKey)!.metadata.currentThrough).toBe(currentThrough);
  expect(seed.snapshots.find(s=>s.sourceKey===p.sourceKey)!.sourceUrl).toContain('/119-150/');
 }
 const tampered=structuredClone(updated), p=tampered.catalogRecords[0].provisions.find(p=>p.lawId.startsWith('USC'))!;
 p.content+=' altered';p.contentHash=hash(JSON.stringify(p.content));expect(()=>buildTexasSourceDatabaseSeed(tampered)).toThrow();
 expect(row.provisions.find(p=>p.lawId.startsWith('USC'))!.sourceUrl).toContain('/119-149/');
});
