import { normalizeJurisdictionCode } from "./guidance-jurisdiction";
/** Exact unsupported legacy identities; no automatic successor mapping. */
import heldIds from './new-york-placeholder-hold-ids.json';
export const NEW_YORK_PLACEHOLDER_HOLD_IDS = new Set<string>(heldIds);
/**
 * Historical NY labels that are intentionally not auto-promoted to a current
 * offense. They are retained only so saved cases can show a reselect notice;
 * the user must choose the exact current charge before charge-specific
 * guidance is generated.
 */
export const NY_CHARGE_IDS_REQUIRING_RESELECTION = new Set([
  ...NEW_YORK_PLACEHOLDER_HOLD_IDS,
  'ny-distribution-of-controlled-substance',
  'ny-manufacturing-controlled-substance',
  'ny-drug-trafficking',
  'ny-possession-of-drug-paraphernalia',
  'ny-maintaining-drug-house',
  'ny-personal-use-of-cannabis',
  'ny-marijuana-unlawful-possession',
  'ny-unlawful-possession-of-cannabis-second-degree',
  'ny-drug-school-zone-enhancement',
  // Rows whose API result is a missing section or a materially different
  // offense/penalty provision. These remain historical inputs only.
  'ny-wire-fraud',
  'ny-mail-fraud',
  'ny-probation-violation',
  'ny-open-container-violation',
  'ny-minor-in-possession',
  'ny-illegal-fireworks',
  'ny-juvenile-transfer-adult-court',
  'ny-juvenile-delinquency-felony',
  'ny-juvenile-delinquency-misdemeanor',
  'ny-auto-burglary',
  'ny-credit-card-fraud',
  'ny-embezzlement',
  'ny-failure-to-appear',
  'ny-driving-without-insurance',
  'ny-expired-inspection',
  'ny-truancy',
  'ny-littering',
  'ny-hunting-fishing-no-license',
  'ny-animal-at-large',
  'ny-illegal-camping',
  'ny-panhandling',
  'ny-gang-enhancement',
  // These labels require elements/grade/penalty that the mapped provision
  // does not independently establish; keep them as historical inputs only.
  'ny-bank-robbery',
  'ny-felon-in-possession-of-firearm',
  'ny-attempted-murder',
  'ny-attempted-robbery',
  'ny-attempted-sexual-assault',
]);

const labels = [
  'MPC § 5.03 / NY conspiracy statute', 'Criminal Conspiracy', 'Conspiracy in the sixth degree',
  'NY habitual offender / recidivist statute', 'Prior Felony / Recidivist Sentencing Enhancement',
  'Sentence of imprisonment for persistent violent felony offender; criteria',
  'NY money laundering statute', 'Money Laundering', 'Money laundering in the first degree',
];
type SavedCharge = {id?: string; name?: string; code?: string};
const isNewYork = (jurisdiction?: string) => normalizeJurisdictionCode(jurisdiction ?? '') === 'ny';
const matchesLabel=(value:string)=>labels.some(label=>value.trim().toLowerCase()===label.toLowerCase());
export function isHeldNewYorkPlaceholder(charge:SavedCharge,jurisdiction?:string):boolean {
  if(typeof charge.id === "string" && charge.id.trim()) return NY_CHARGE_IDS_REQUIRING_RESELECTION.has(charge.id.trim().toLowerCase());
  return isNewYork(jurisdiction) && [charge.name,charge.code].some(value=>typeof value==='string'&&matchesLabel(value));
}
export function hasHeldNewYorkPlaceholder(plan:{newYorkReselectionRequired?:boolean;caseData:{jurisdiction:string;charges:string};chargeClassifications:SavedCharge[]}):boolean {
  if(plan.newYorkReselectionRequired)return true;
  if(plan.chargeClassifications.some(charge=>isHeldNewYorkPlaceholder(charge,plan.caseData.jurisdiction)))return true;
  // Older saves can retain only selected IDs/names in this comma-separated field.
  // Match exact historical labels/IDs, not an arbitrary substring such as a name
  // embedded in a different reviewed charge. Empty/no-charge plans remain usable.
  if(!isNewYork(plan.caseData.jurisdiction))return false;
  return plan.caseData.charges.split(',').some(value=>NY_CHARGE_IDS_REQUIRING_RESELECTION.has(value.trim().toLowerCase())||matchesLabel(value));
}
// Run before normalization, which can discard legacy classifications with no name.
// Exact held IDs remain held even if the old case and roadmap disagree on state.
export function requiresNewYorkReselection(
  raw: {caseData?: {jurisdiction?: unknown; charges?: unknown}; chargeClassifications?: unknown; newYorkReselectionRequired?: unknown},
  saved?: {jurisdiction?: unknown; charges?: unknown},
): boolean {
  // Sticky for this saved roadmap: enrichment may omit earlier evidence.
  // A fresh selection generates a new roadmap. Generic labels alone cannot
  // identify NY without a jurisdiction, unlike a state-specific ID.
  if (raw.newYorkReselectionRequired === true) return true;
  const ny = [raw.caseData?.jurisdiction, saved?.jurisdiction]
    .some(state => typeof state === 'string' && isNewYork(state));
  const held = (value: unknown): boolean => {
    if (typeof value === 'string') return value.split(',').some(part =>
      NY_CHARGE_IDS_REQUIRING_RESELECTION.has(part.trim().toLowerCase()) || (ny && matchesLabel(part)));
    if (!value || typeof value !== 'object') return false;
    const charge = value as SavedCharge;
    return (typeof charge.id === 'string' && NY_CHARGE_IDS_REQUIRING_RESELECTION.has(charge.id.trim().toLowerCase())) ||
      (ny && isHeldNewYorkPlaceholder(charge, 'NY'));
  };
  return [saved?.charges, raw.caseData?.charges, raw.chargeClassifications]
    .some(list => Array.isArray(list) ? list.some(held) : held(list));
}

export function newYorkPlaceholderNotice(language:string):string {
  if(language.startsWith('es'))return 'Se necesita confirmar la selección del cargo. Esta hoja de ruta contiene un cargo histórico de Nueva York cuya información no está verificada. El contenido guardado no está disponible para mostrar, imprimir ni exportar hasta que se confirme la selección.';
  if(language.startsWith('zh'))return '需要确认所选指控。此路线图包含信息尚未核实的纽约州历史罪名。确认选择前，无法显示、打印或导出已保存的内容。';
  return 'Charge selection needs to be confirmed. This roadmap contains a historical New York charge whose information is not verified. Saved content is unavailable for display, printing or export until the selection is confirmed.';
}
export class NewYorkPlaceholderConfirmationError extends Error {
  constructor(){super('Confirm the New York charge selection before exporting.');}
}
