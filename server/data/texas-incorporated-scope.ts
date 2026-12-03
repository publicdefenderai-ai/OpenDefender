import { and, eq, inArray, or, sql, type SQL } from 'drizzle-orm';
import { statuteSourceSnapshots, statuteSources, statuteChargeLinks } from '@shared/schema';
import rows from '../../shared/texas-media-phishing.json';
import { texasReviewedSourceKey } from '../../shared/texas-incorporated-sources';
/** Only this reviewed family may consume these two federal definitions. */
export const texasFederalConsumerIds = rows.map(row=>row.id);
export const texasFederalDependencies = ['153','230'].map(section=>({key:texasReviewedSourceKey({code:'USC47',section}),section:`USC47/${section}`}));
export function isTexasFederalBinding(chargeId:string, sourceKey:string) {
 return texasFederalConsumerIds.includes(chargeId) && texasFederalDependencies.some(d=>d.key===sourceKey);
}
/** TX-owned imported dependencies retain US origin; unrelated US records never enter Texas review. */
export function authoritySnapshotScope(jurisdiction:string, linked=false): SQL {
 const ordinary=eq(statuteSourceSnapshots.jurisdiction,jurisdiction);
 if(jurisdiction!=='TX')return ordinary;
 const consumer=linked ? inArray(statuteChargeLinks.chargeId,texasFederalConsumerIds) : inArray(sql<string>`${statuteSourceSnapshots.metadata}->>'chargeId'`,texasFederalConsumerIds);
 return or(ordinary,and(eq(statuteSourceSnapshots.jurisdiction,'US'),consumer,
   or(...texasFederalDependencies.map(d=>and(eq(statuteSourceSnapshots.section,d.section),
     sql`exists (select 1 from ${statuteSources} where ${statuteSources.id} = ${statuteSourceSnapshots.sourceId} and ${statuteSources.sourceKey} = ${d.key})`)))))!;
}

export function authoritySourceScope(jurisdiction:string): SQL {
 const ordinary=eq(statuteSources.jurisdiction,jurisdiction);
 return jurisdiction==='TX' ? or(ordinary,and(eq(statuteSources.jurisdiction,'US'),inArray(statuteSources.sourceKey,texasFederalDependencies.map(d=>d.key))))! : ordinary;
}
