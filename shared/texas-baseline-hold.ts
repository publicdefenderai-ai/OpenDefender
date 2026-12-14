import { texasReviewedById } from "./texas-reviewed";
import records from './texas-baseline-hold.json';
// Already withheld in the manifest. Apply the same hold to direct lookups
// and old roadmaps without changing the eleven historical dispositions.
const nonsupport = {
  id: 'tx-failure-to-pay-child-support',
  names: ['Criminal Nonsupport / Failure to Pay Child Support', 'Criminal Nonsupport'],
  codes: ['25.05'],
};
const heldRecords = [...records, nonsupport];
/** Historical section matches are not reviewed conduct/grade authorization. No successor aliases. */
export const TEXAS_BASELINE_HOLD_IDS = new Set<string>(heldRecords.map(row=>row.id));
type SavedCharge = {id?:string;name?:string;code?:string};
const texas=(jurisdiction?:string)=>['TX','TEXAS'].includes(jurisdiction?.trim().toUpperCase()??'');
const labels=new Set(heldRecords.flatMap(row=>[...row.names,...row.codes]).map(value=>value.trim().toLowerCase()));
const matches=(value?:string)=>typeof value==='string'&&labels.has(value.trim().toLowerCase().replace(/^(?:tex\.\s*)?penal code\s*(?:§\s*)?/i,'').replace(/^§\s*/,''));
export function isHeldTexasBaseline(charge:SavedCharge,jurisdiction?:string):boolean {
 if(charge.id)return TEXAS_BASELINE_HOLD_IDS.has(charge.id);
 return texas(jurisdiction)&&(matches(charge.name)||matches(charge.code));
}
export function hasHeldTexasBaseline(plan:{caseData:{jurisdiction:string;charges:string};chargeClassifications:SavedCharge[]}):boolean {
 if(plan.chargeClassifications.some(charge=>isHeldTexasBaseline(charge,plan.caseData.jurisdiction)))return true;
 if(!texas(plan.caseData.jurisdiction))return false;
 const raw=plan.caseData.charges.trim();
 const tokens=raw.split(',').map(value=>value.trim());
 if(tokens.some(value=>TEXAS_BASELINE_HOLD_IDS.has(value)))return true;
 // Only a complete serialization of actual reviewed names/IDs disambiguates commas.
 const reviewed=plan.chargeClassifications.map(charge=>charge.id?texasReviewedById.get(charge.id):undefined);
 if(reviewed.length>0&&reviewed.every(Boolean)) {
  // An older display label can accompany an exact §25.05 ID. Do not let
  // unrelated reviewed IDs mask a separate historical selection.
  if(tokens.length===reviewed.length && tokens.every((token,i)=>{
    const row=reviewed[i]!;
    return token===row.id || token===row.name || (row.references[0].section==='25.05' &&
      [...nonsupport.names,...nonsupport.codes].some(alias=>alias.toLowerCase()===token.toLowerCase()));
  }))return false;
  const names=reviewed.map(row=>row!.name),ids=reviewed.map(row=>row!.id);
  if([names.join(', '),names.join(','),ids.join(', '),ids.join(',')].includes(raw))return false;
 }

 // Exact historical tokens only. A substring in a different reviewed name is not an alias.
 return plan.caseData.charges.split(',').some(value=>TEXAS_BASELINE_HOLD_IDS.has(value.trim())||matches(value));
}
export function texasBaselineNotice(language:string):string {
 if(language.startsWith('es'))return 'Se necesita confirmar la selección del cargo. Esta hoja de ruta contiene un cargo histórico de Texas cuya información no está verificada. El contenido guardado no está disponible para mostrar, imprimir ni exportar hasta que se confirme la selección.';
 if(language.startsWith('zh'))return '需要确认所选指控。此路线图包含信息尚未核实的得克萨斯州历史罪名。确认选择前，无法显示、打印或导出已保存的内容。';
 return 'Charge selection needs to be confirmed. This roadmap contains a historical Texas charge whose information is not verified. Saved content is unavailable for display, printing or export until the selection is confirmed.';
}
export class TexasBaselineConfirmationError extends Error {
 constructor(){super('Confirm the Texas charge selection before exporting.');}
}
