import records from '../../shared/texas-baseline-hold.json';
/** Historical fingerprint projection only; runtime eligibility always uses current hold dispositions. */
export function restoreTexasBaselineHistory<T>(manifest:T):T {
 if(!manifest || typeof manifest!=="object" || !("catalogRecords" in manifest) || !Array.isArray(manifest.catalogRecords))return manifest;
 const old=new Map(records.map(row=>[row.id,row]));
 return {...manifest,catalogRecords:manifest.catalogRecords.map((row:any)=>{const baseline=old.get(row.chargeId);return baseline?{...row,disposition:baseline.historicalDisposition,dispositionReason:baseline.historicalDispositionReason}:row;})};
}
