import {beforeEach,it,expect,vi} from 'vitest';
import {PgDialect} from 'drizzle-orm/pg-core';
import {loadTexasAuthorityManifest} from '../server/data/texas-manifest-loader';
import {authoritySnapshotScope,authoritySourceScope,isTexasFederalBinding,texasFederalConsumerIds} from '../server/data/texas-incorporated-scope';
const fixture=vi.hoisted(()=>({links:[] as any[],metadata:{} as any,queries:[] as any[]}));
vi.mock('../server/db',()=>({db:{select:()=>({from:()=>{const query={innerJoin:()=>query,where:(q:any)=>{fixture.queries.push(q);return Object.assign(Promise.resolve(fixture.links),{orderBy:()=>Object.assign(Promise.resolve(fixture.links),{limit:async()=>[{metadata:fixture.metadata}]})});}};return query;}})}}));
import {getCurrentAuthoritySelectableChargeIds,getAuthorityChargeProvenance,getPendingAuthoritySourceSnapshots} from '../server/services/authority-source-database';
const ids=['tx-pc-32-56-mail-key-ordinary','tx-pc-32-56-gift-use-under-5','tx-pc-32-56-false-property-instrument','tx-pc-32-56-media-under-100'];
const records=loadTexasAuthorityManifest().catalogRecords.filter(r=>ids.includes(r.chargeId));
const links=records.flatMap(r=>r.provisions.map(p=>({chargeId:r.chargeId,sourceKey:p.sourceKey,supportRole:p.supportRole,citation:p.citation,subdivision:p.subdivision,contentHash:p.contentHash})));
beforeEach(()=>{fixture.links=links;fixture.metadata={selectableChargeIds:ids,catalogRecords:records};});
it('uses the actual eligibility supplement for all four same-number enactments',async()=>{
 expect(records).toHaveLength(4);expect(await getCurrentAuthoritySelectableChargeIds('TX')).toEqual(new Set(ids));
 for(const id of ids){fixture.links=links.filter(l=>!(l.chargeId===id&&l.sourceKey.includes(':enactment:')));expect(await getCurrentAuthoritySelectableChargeIds('TX')).toEqual(new Set(ids.filter(x=>x!==id)));}
});
it('requires the federal binding exact key, consumer, hash and subdivision',async()=>{
 const id=ids[3],key='tx:incorporated:USC47:153';
 for(const patch of [{sourceKey:'us:usc:47:153'},{chargeId:ids[0]},{contentHash:'incorrect'},{subdivision:'(1)'}]){fixture.links=links.map(l=>l.chargeId===id&&l.sourceKey===key?{...l,...patch}:l);expect(await getCurrentAuthoritySelectableChargeIds('TX')).toEqual(new Set(ids.slice(0,3)));}
 expect(isTexasFederalBinding(id,key)).toBe(true);expect(isTexasFederalBinding(ids[0],key)).toBe(false);expect(isTexasFederalBinding(id,'us:usc:47:153')).toBe(false);
});
it('scopes linked eligibility/provenance/retirement and metadata review queries to the same exact consumers and sources',()=>{
 const dialect=new PgDialect();for(const linked of [true,false]){const q=dialect.sqlToQuery(authoritySnapshotScope('TX',linked));expect(q.params).toEqual(expect.arrayContaining(['TX','US','tx:incorporated:USC47:153','tx:incorporated:USC47:230','USC47/153','USC47/230',...texasFederalConsumerIds]));expect(q.sql).toContain('exists (select 1');expect(q.sql).toContain(linked?'"statute_charge_links"."charge_id"':"->>'chargeId'");expect(q.params).not.toContain(ids[0]);}
 const other=dialect.sqlToQuery(authoritySnapshotScope('NY',true));expect(other.params).toEqual(['NY']);expect(other.sql).not.toContain('USC47');
});

it('returns exact enacted primary citations and incorporated definition provenance',async()=>{
 for(const id of ids){const row=records.find(r=>r.chargeId===id)!;fixture.links=row.provisions.map(p=>({...p,sourceKey:p.sourceKey,chargeId:id}));
 const result=await getAuthorityChargeProvenance('TX',id);expect(result?.citation).toBe(row.provisions[0].citation);expect(result?.sources).toHaveLength(row.provisions.length);}
 const q=new PgDialect().sqlToQuery(authoritySourceScope('TX'));expect(q.params).toEqual(['TX','US','tx:incorporated:USC38:101','tx:incorporated:USC38:4215','tx:incorporated:USC36:220506','tx:incorporated:USC47:153','tx:incorporated:USC47:230','tx:incorporated:USC10:1044','tx:incorporated:USC10:1044a','tx:incorporated:USC10:1044b','tx:incorporated:USC10:1044d','tx:incorporated:USC10:801']);
});

it('uses the narrow scope in the actual pending-review query',async()=>{
 fixture.links=[];fixture.queries=[];expect(await getPendingAuthoritySourceSnapshots('TX')).toEqual([]);
 const q=new PgDialect().sqlToQuery(fixture.queries[0]);expect(q.params).toEqual(expect.arrayContaining(['TX','US','tx:incorporated:USC47:153','tx:incorporated:USC47:230',...texasFederalConsumerIds]));expect(q.sql).toContain("->>'chargeId'");
});

it('enforces Title 10 dependencies through actual eligibility and provenance without cross-family substitution',async()=>{
 const id='tx-pc-32-45-misapplication-under-100',row=loadTexasAuthorityManifest().catalogRecords.find(r=>r.chargeId===id)!;
 const own=row.provisions.map(p=>({chargeId:id,sourceKey:p.sourceKey,supportRole:p.supportRole,citation:p.citation,subdivision:p.subdivision,contentHash:p.contentHash}));
 fixture.metadata={selectableChargeIds:[id],catalogRecords:[row]};fixture.links=own;
 expect(await getCurrentAuthoritySelectableChargeIds('TX')).toEqual(new Set([id]));
 const key='tx:incorporated:USC10:1044b';for(const patch of [{sourceKey:'tx:incorporated:USC47:230'},{chargeId:ids[3]},{sourceKey:'us:usc:10:1044b'},{contentHash:'wrong'}]){fixture.links=own.map(l=>l.sourceKey===key?{...l,...patch}:l);expect(await getCurrentAuthoritySelectableChargeIds('TX')).toEqual(new Set());}
 fixture.links=row.provisions.map(p=>({...p,chargeId:id}));const result=await getAuthorityChargeProvenance('TX',id);expect(result?.sources).toHaveLength(row.provisions.length);expect(result?.citation).toBe(row.provisions[0].citation);
});

it('enforces the Olympic-mark dependency in actual eligibility without cross-family substitution',async()=>{
 const id='tx-pc-32-23-b1-under-100',row=loadTexasAuthorityManifest().catalogRecords.find(r=>r.chargeId===id)!;
 const own=row.provisions.map(p=>({chargeId:id,sourceKey:p.sourceKey,supportRole:p.supportRole,citation:p.citation,subdivision:p.subdivision,contentHash:p.contentHash}));fixture.metadata={selectableChargeIds:[id],catalogRecords:[row]};fixture.links=own;expect(await getCurrentAuthoritySelectableChargeIds('TX')).toEqual(new Set([id]));const key='tx:incorporated:USC36:220506';for(const patch of [{sourceKey:'tx:incorporated:USC10:1044b'},{chargeId:'tx-pc-32-56-media-under-100'},{sourceKey:'us:usc:36:220506'},{contentHash:'wrong'}]){fixture.links=own.map(l=>l.sourceKey===key?{...l,...patch}:l);expect(await getCurrentAuthoritySelectableChargeIds('TX')).toEqual(new Set());}fixture.links=row.provisions.map(p=>({...p,chargeId:id}));const result=await getAuthorityChargeProvenance('TX',id);expect(result?.sources).toHaveLength(row.provisions.length);
});

it('enforces military-priority Title 38 sources in actual eligibility and provenance',async()=>{
 const id='tx-pc-32-54-fraudulent-priority',row=loadTexasAuthorityManifest().catalogRecords.find(r=>r.chargeId===id)!;
 const own=row.provisions.map(p=>({chargeId:id,sourceKey:p.sourceKey,supportRole:p.supportRole,citation:p.citation,subdivision:p.subdivision,contentHash:p.contentHash}));fixture.metadata={selectableChargeIds:[id],catalogRecords:[row]};fixture.links=own;expect(await getCurrentAuthoritySelectableChargeIds('TX')).toEqual(new Set([id]));for(const key of ['tx:incorporated:USC38:101','tx:incorporated:USC38:4215'])for(const patch of [{sourceKey:'tx:incorporated:USC10:1044b'},{chargeId:'tx-pc-32-54-fraudulent-advertising'},{sourceKey:'us:usc:38:101'},{contentHash:'wrong'}]){fixture.links=own.map(l=>l.sourceKey===key?{...l,...patch}:l);expect(await getCurrentAuthoritySelectableChargeIds('TX')).toEqual(new Set());}fixture.links=row.provisions.map(p=>({...p,chargeId:id}));const result=await getAuthorityChargeProvenance('TX',id);expect(result?.sources).toHaveLength(row.provisions.length);
});

it('does not allow a stored legacy Texas baseline ID to authorize selection or provenance',async()=>{const row=loadTexasAuthorityManifest().catalogRecords.find(r=>r.chargeId==='tx-money-laundering')!;fixture.metadata={selectableChargeIds:[row.chargeId],catalogRecords:[{...row,disposition:'retain'}]};fixture.links=row.provisions.map(p=>({...p,chargeId:row.chargeId}));expect(await getCurrentAuthoritySelectableChargeIds('TX')).toEqual(new Set());expect(await getAuthorityChargeProvenance('TX',row.chargeId)).toBeNull();});
