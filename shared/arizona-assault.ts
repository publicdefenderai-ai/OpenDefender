import { normalizeJurisdictionCode } from './guidance-jurisdiction';
import type { GuidanceViewModel } from './guidance-view-model';

// Old search aliases described degrees Arizona does not use. A selection under
// the old labels cannot tell us which statute actually appears on the papers.
export const retiredArizonaAssault = new Set(['first','second','third'].map(d => `az-assault-in-the-${d}-degree`));

export function needsArizonaReselection(plan: Pick<GuidanceViewModel, 'caseData' | 'chargeClassifications' | 'arizonaReselectionRequired'>) {
  if (plan.arizonaReselectionRequired) return true;
  const az = normalizeJurisdictionCode(plan.caseData.jurisdiction) === 'az';
  const stale = (value: string) => typeof value === 'string' && (retiredArizonaAssault.has(value.trim().toLowerCase()) ||
    (az && /^(?:assault in the (?:first|second|third) degree|(?:first|second|third)[ -]degree assault)$/i.test(value.trim())));
  return plan.caseData.charges.split(',').some(stale) ||
    plan.chargeClassifications.some(c => stale(c.id ?? '') || stale(c.name));
}

export class ArizonaChargeConfirmationError extends Error {
  constructor(language: string) {
    super(arizonaReselectionNotice(language));
    this.name = 'ArizonaChargeConfirmationError';
  }
}

export function arizonaReselectionNotice(language: string) {
  if (language.startsWith('es')) return 'Este plan usaba un grado de agresión que Arizona no utiliza. Para obtener un nuevo plan, compare el cargo con sus documentos o indique que aún no lo sabe.';
  if (language.startsWith('zh')) return '旧版指南中的袭击罪分级不适用于亚利桑那州。请根据起诉文件重新选择罪名，或选择尚不清楚，以生成新指南。';
  return 'This plan used an assault degree that Arizona does not use. For a new plan, match the charge to your papers or indicate that the charge is still unknown.';
}

// https://www.azleg.gov/ars/13/01203.htm and https://www.azleg.gov/ars/13/01204.htm
// Sentencing also depends on facts outside the questionnaire (§§ 13-702, 13-704).
export const arizonaAssault = {
  'az-aggravated-assault': {
    en: 'Aggravated assault requires an assault and an additional circumstance specified by law. Examples include serious physical injury or use of a dangerous instrument. The charging papers identify which circumstance is alleged.',
    es: 'La agresión agravada requiere una agresión y una circunstancia adicional prevista por la ley, como una lesión física grave o el uso de un instrumento peligroso. El documento de cargos indica qué circunstancia se alega.',
    zh: '加重袭击罪要求存在袭击行为及法律规定的其他情节，例如造成严重身体伤害或使用危险器具。起诉文件会列出具体指控的情节。',
  },
  'az-assault-misdemeanor': {
    en: 'Assault can involve causing physical injury, intentionally causing reasonable fear of imminent physical injury, or knowingly touching someone with intent to injure, insult or provoke. The required mental state depends on the allegation.',
    es: 'La agresión puede consistir en causar lesiones físicas, provocar intencionalmente un temor razonable de sufrir lesiones físicas inminentes o tocar a alguien a sabiendas con intención de lesionar, insultar o provocar. El estado mental exigido depende de la acusación.',
    zh: '袭击可能涉及造成身体伤害、故意使人有理由担心即将受到身体伤害，或出于伤害、侮辱或挑衅的目的明知而触碰他人。所需的主观要件取决于具体指控。',
  },
};
export const arizonaAssaultPenalty = {
  en: 'The subsection and facts determine the class. The charge name alone does not establish a sentencing range.',
  es: 'El apartado y los hechos determinan la clasificación. El nombre del cargo por sí solo no determina el rango de penas.',
  zh: '具体条款和事实决定罪行等级。仅凭罪名无法确定量刑范围。',
};
