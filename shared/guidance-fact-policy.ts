import type { CriminalCharge } from './criminal-charges';
import type { GuidanceViewModel } from './guidance-view-model';
import { normalizeJurisdictionCode } from './guidance-jurisdiction';

// These jurisdictions already require a current identity match at the API.
// This gate does NOT attest to a penalty, deadline or the facts of a filing.
export const authorityJurisdictions = new Set(['CA', 'NY', 'TX', 'FL', 'PA', 'SC', 'IL', 'OH', 'GA', 'NC']);

const degree = /\b(?:first|second|third|fourth|fifth|sixth|seventh|[1-9](?:st|nd|rd|th))[\s-]+degree\b|(?:primer|segundo|tercer|cuarto|quinto) grado|[一二三四五]级(?:袭击|攻击|伤害|盗窃|谋杀)/i;

// Independently checked titles, not blanket approval of a state's degrees.
// https://app.leg.wa.gov/RCW/default.aspx?cite=9A.36.011
// https://mgaleg.maryland.gov/mgawebsite/Laws/StatuteText?article=gcr&section=3-202
const firstDegreeAssault = /\bassault in the first degree\b|\bfirst[ -]degree assault\b/gi;

export function hasUnsupportedDegree(jurisdiction: string, label: string): boolean {
  const state = normalizeJurisdictionCode(jurisdiction).toUpperCase();
  if (authorityJurisdictions.has(state)) return false;
  const text = label.replace(/-/g, ' ');
  return degree.test(state === 'WA' || state === 'MD' ? text.replace(firstDegreeAssault, '') : text);
}

// Suppress the whole selection instead of silently changing the degree or
// mapping an old ID to a different allegation. Keep raw rows for research.
export function canOfferCharge(charge: Pick<CriminalCharge, 'jurisdiction' | 'name' | 'id'>) {
  return !hasUnsupportedDegree(charge.jurisdiction, charge.name + ' ' + charge.id);
}

export function needsDegreeReselection(plan: Pick<GuidanceViewModel, 'caseData' | 'chargeClassifications' | 'degreeReselectionRequired'>) {
  if (plan.degreeReselectionRequired) return true;
  const held = (value: unknown) => typeof value === 'string' && hasUnsupportedDegree(plan.caseData.jurisdiction, value);
  return held(plan.caseData.charges) || plan.chargeClassifications.some(c => held(c.id ?? '') || held(c.name));
}

export function degreeNotice(language: string) {
  if (language.startsWith('es')) return 'No se pudo confirmar el grado del cargo en este plan. Puede volver a elegir el cargo según sus documentos o indicar que aún no lo conoce.';
  if (language.startsWith('zh')) return '无法确认此指南中的指控等级。您可以根据法院文件重新选择罪名，或选择尚不清楚。';
  return 'The degree of the charge in this plan could not be confirmed. You can match a new selection to your papers or indicate that the charge is still unknown.';
}
