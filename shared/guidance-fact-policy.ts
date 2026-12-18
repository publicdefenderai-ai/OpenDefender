import { getChargeById } from './criminal-charges';
import type { GuidanceViewModel } from './guidance-view-model';
import { canOfferCharge, hasUnsupportedDegree } from './guidance-degree';
export * from './guidance-degree';

export function needsDegreeReselection(plan: Pick<GuidanceViewModel, 'caseData' | 'chargeClassifications' | 'degreeReselectionRequired'>) {
  if (plan.degreeReselectionRequired) return true;
  // Only an exact, coherent catalog identity can supply a missing jurisdiction.
  // An arbitrary prefix or a degree in free text cannot supply it.
  const ids = [...plan.chargeClassifications.map(c => c.id),
    ...(plan.caseData.charges ?? '').split(',').map(value => value.trim())]
    .filter((id): id is string => !!id);
  if (!plan.caseData.jurisdiction?.trim() && ids.length) {
    const records = ids.map(id => getChargeById(id));
    const state = records[0]?.jurisdiction;
    if (state && records.every((r,i) => r && r.id === ids[i] && r.jurisdiction === state && canOfferCharge(r)) &&
        plan.chargeClassifications.every(c => !c.name || c.name === getChargeById(c.id ?? '')?.name)) return false;
    const classified = plan.chargeClassifications;
    if (classified.length && classified.every(c => {
      const r = c.id && getChargeById(c.id);
      return r && r.id === c.id && r.jurisdiction === state && canOfferCharge(r) && r.name === c.name;
    }) && plan.caseData.charges === classified.map(c => c.name).join(', ')) return false;
  }
  const held = (value: unknown) => typeof value === 'string' && hasUnsupportedDegree(plan.caseData.jurisdiction, value);
  return held(plan.caseData.charges) || plan.chargeClassifications.some(c => held(c.id ?? '') || held(c.name));
}

export function degreeNotice(language: string) {
  if (language.startsWith('es')) return 'No se pudo confirmar el grado del cargo en este plan. Puede volver a elegir el cargo según sus documentos o indicar que aún no lo conoce.';
  if (language.startsWith('zh')) return '无法确认此指南中的指控等级。您可以根据法院文件重新选择罪名，或选择尚不清楚。';
  return 'The degree of the charge in this plan could not be confirmed. You can match a new selection to your papers or indicate that the charge is still unknown.';
}
