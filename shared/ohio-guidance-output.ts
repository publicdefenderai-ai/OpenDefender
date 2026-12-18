import { selectionMatches } from './guidance-selection';
import type { GuidanceViewModel } from "./guidance-view-model";
import { isReviewedOhioChargeId } from "./ohio-reviewed-identity";

type SavedPlan = Pick<GuidanceViewModel, "caseData" | "chargeClassifications">;

export function isOhioPlan(plan: SavedPlan) {
  const state = plan.caseData.jurisdiction.trim().toUpperCase();
  return state === "OH" || state === "OHIO" ||
    plan.chargeClassifications.some(charge => charge.id?.startsWith("oh-"));
}

export function requiresOhioChargeConfirmation(plan: SavedPlan) {
  return isOhioPlan(plan) && (plan.chargeClassifications.length > 0 || plan.caseData.charges.trim() !== "");
}

export function ohioReselectionNotice(language: string) {
  if (language.startsWith("es")) return "Se necesita confirmar la selección del cargo. Confirme el cargo en la lista actual de Ohio antes de imprimir o exportar la hoja de ruta.";
  if (language.startsWith("zh")) return "需要确认所选指控。请先在俄亥俄州当前罪名列表中确认罪名，再打印或导出案件路线图。";
  return "Charge selection needs to be confirmed. Confirm the charge in the current Ohio list before printing or exporting the roadmap.";
}

export class OhioChargeConfirmationError extends Error {
  constructor() {
    super("Select a currently available Ohio charge before exporting.");
  }
}

export function ohioChargesAreCurrent(plan: SavedPlan, currentIds: ReadonlySet<string>) {
  const ids = new Set(plan.chargeClassifications.map(charge => charge.id));
  if (!ids.size || [...ids].some(id => !id || !isReviewedOhioChargeId(id) || !currentIds.has(id))) return false;
  return selectionMatches(plan);
}
