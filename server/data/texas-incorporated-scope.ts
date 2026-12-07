import credentialRows from "../../shared/texas-credential-fraud.json";
import counterfeitRows from "../../shared/texas-counterfeit-objects.json";
import { and, eq, inArray, or, sql, type SQL } from 'drizzle-orm';
import { statuteSourceSnapshots, statuteSources, statuteChargeLinks } from '@shared/schema';
import rows from '../../shared/texas-media-phishing.json';
import fiduciaryRows from '../../shared/texas-fiduciary-property.json';
import { texasReviewedSourceKey } from '../../shared/texas-incorporated-sources';
/** Each dependency admits only its independently reviewed consuming family. */
export const texasFederalConsumerIds = rows.map(row=>row.id);
export const texasFederalDependencies = [
 ...["101","4215"].map(section=>({key:texasReviewedSourceKey({code:"USC38",section}),section:`USC38/${section}`,consumerIds:credentialRows.filter(row=>row.id.startsWith("tx-pc-32-54-") && row.id.endsWith("-priority")).map(row=>row.id)})),
 {key:texasReviewedSourceKey({code:"USC36",section:"220506"}),section:"USC36/220506",consumerIds:counterfeitRows.filter(row=>row.code.startsWith("32.23(")).map(row=>row.id)},
 ...['153','230'].map(section=>({key:texasReviewedSourceKey({code:'USC47',section}),section:`USC47/${section}`,consumerIds:texasFederalConsumerIds})),
 ...['1044','1044a','1044b','1044d','801'].map(section=>({key:texasReviewedSourceKey({code:'USC10',section}),section:`USC10/${section}`,consumerIds:fiduciaryRows.filter(row=>row.code==='32.45(b)').map(row=>row.id)})),
];
export function isTexasFederalBinding(chargeId:string, sourceKey:string) {
 return texasFederalDependencies.some(d=>d.key===sourceKey && d.consumerIds.includes(chargeId));
}
/** TX-owned imported dependencies retain US origin; unrelated US records never enter Texas review. */
export function authoritySnapshotScope(jurisdiction:string, linked=false): SQL {
 const ordinary=eq(statuteSourceSnapshots.jurisdiction,jurisdiction);
 if(jurisdiction!=='TX')return ordinary;
 return or(ordinary,and(eq(statuteSourceSnapshots.jurisdiction,'US'),
   or(...texasFederalDependencies.map(d=>and(eq(statuteSourceSnapshots.section,d.section),
     linked ? inArray(statuteChargeLinks.chargeId,d.consumerIds) : inArray(sql<string>`${statuteSourceSnapshots.metadata}->>'chargeId'`,d.consumerIds),
     sql`exists (select 1 from ${statuteSources} where ${statuteSources.id} = ${statuteSourceSnapshots.sourceId} and ${statuteSources.sourceKey} = ${d.key})`)))))!;
}

export function authoritySourceScope(jurisdiction:string): SQL {
 const ordinary=eq(statuteSources.jurisdiction,jurisdiction);
 return jurisdiction==='TX' ? or(ordinary,and(eq(statuteSources.jurisdiction,'US'),inArray(statuteSources.sourceKey,texasFederalDependencies.map(d=>d.key))))! : ordinary;
}
