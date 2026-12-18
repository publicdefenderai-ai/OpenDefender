import type { GuidanceViewModel } from './guidance-view-model';
import { normalizeJurisdictionCode } from './guidance-jurisdiction';
import { authorityJurisdictions } from './guidance-fact-policy';
import { ohioChargesAreCurrent, requiresOhioChargeConfirmation } from './ohio-guidance-output';
import { selectionMatches } from './guidance-selection';

type Plan = Pick<GuidanceViewModel, 'caseData' | 'chargeClassifications'>;

// Always recheck catalog identities, including mixed selections. The older
// title-only fallback outside authority states has no catalog ID to refresh.
export function catalogState(plan: Plan) {
  if (requiresOhioChargeConfirmation(plan)) return 'OH';
  const state = normalizeJurisdictionCode(plan.caseData.jurisdiction).toUpperCase();
  if (plan.chargeClassifications.some(c => c.id) || /(?:^|,\s*)[a-z]{2}-[a-z0-9]+(?:-[a-z0-9]+)*(?=,|$)/i.test(plan.caseData.charges)) return state || 'UNKNOWN';
  if (authorityJurisdictions.has(state) && (plan.chargeClassifications.length || plan.caseData.charges.trim())) return state;
}

export function selectionIsCurrent(plan: Plan, ids?: ReadonlySet<string>) {
  if (!catalogState(plan)) return true;
  if (!ids || !plan.chargeClassifications.length) return false;
  if (requiresOhioChargeConfirmation(plan)) return ohioChargesAreCurrent(plan, ids);
  return plan.chargeClassifications.every(c => c.id && ids.has(c.id)) && selectionMatches(plan);
}

export function selectionNotice(language: string) {
  if (language.startsWith('es')) return 'No se pudieron confirmar todos los cargos en la lista actual. Puede volver a intentarlo o iniciar una nueva sesión para seleccionar los cargos.';
  if (language.startsWith('zh')) return '无法在当前列表中确认所有指控。您可以重试或开始新会话，重新选择指控。';
  return 'Charge selection needs to be confirmed. We could not match every charge to the current list. You can retry or start a new session to select charges.';
}

export class ChargeConfirmationError extends Error {}
