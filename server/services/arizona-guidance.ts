import { getChargeById } from '@shared/criminal-charges';
import { normalizeJurisdictionCode } from '@shared/guidance-jurisdiction';
import type { GuidanceDeadline, GuidanceTimelineItem } from '@shared/guidance-view-model';

export function arizonaText(language?: string) {
  return (en: string, es: string, zh: string) =>
    language?.startsWith('es') ? es : language?.startsWith('zh') ? zh : en;
}

// Questionnaire and chat use different answers to the same custody question.
// Missing, unknown and never arrested are not proof of release after arrest.
export function arizonaCustody(value?: string | null) {
  switch (value) {
    case 'detained': case 'yes': return 'detained';
    case 'notArrested': case 'no': case 'notInCustody': return 'not in custody';
    case 'released': case 'ownRecognizance': case 'recognizance':
    case 'bail': case 'out_on_bail': case 'on_bail': case 'released_on_bail': case 'or_release':
      return 'released';
    default: return 'unknown';
  }
}

// The intake has no county field. Provide a directory without inferring a county
// from a person's narrative or presenting a particular office as assigned.
export function arizonaDefenseDirectory(language?: string) {
  const i = language?.startsWith('zh') ? 2 : language?.startsWith('es') ? 1 : 0;
  return {
    type: ['Arizona public defender directory', 'Directorio de defensores públicos de Arizona', '亚利桑那州公设辩护人名录'][i],
    description: [
      '211 Arizona lists public defender offices. The court handling the case can explain eligibility and how to request appointed counsel.',
      '211 Arizona incluye oficinas de defensores públicos. El tribunal que lleva el caso puede explicar los requisitos y cómo solicitar un abogado de oficio.',
      '211 Arizona 列有公设辩护人办公室的联系方式。审理案件的法院可说明申请指定律师的资格和流程。'
    ][i],
    contact: '211 Arizona',
    website: 'https://search.211arizona.org/search?query=FJ-6700.6500&query_label=Public+Defender&query_type=taxonomy',
  };
}

interface Answers {
  jurisdiction: string;
  charges: string | string[];
  caseStage: string;
  caseStageWasBlank?: boolean;
  chargesUnknown?: boolean;
  custodyStatus: string;
  language?: string;
}

// Rule 4.1 and the court's felony process chart:
// https://www.azcourts.gov/Portals/0/27/TimeStandards/Criminal%20Felony_9.4.2025.pdf
// Use the rule itself for the release branch (the chart repeats "in custody").
// https://govt.westlaw.com/azrules/Document/N21B05680C30911ED96AD96B995216319
// Rule 14.2(a)(1)-(2), subject to (b)-(d), formerly Rule 14.1.
// https://govt.westlaw.com/azrules/Document/N5828FB505C0911E5B20B93FD2464DF90
export function arizonaSchedule(answers: Answers) {
  if (normalizeJurisdictionCode(answers.jurisdiction) !== 'az' || answers.caseStageWasBlank ||
      answers.caseStage !== 'arrest') return;
  const { custodyStatus, language } = answers;
  const text = arizonaText(language);
  const timeline: GuidanceTimelineItem[] = [];
  const deadlines: GuidanceDeadline[] = [];
  const custody = arizonaCustody(custodyStatus);
  const detained = custody === 'detained';
  const released = custody === 'released';
  const charges = answers.chargesUnknown ? [] : [answers.charges].flat().map(getChargeById);
  const felony = charges.some(c => c?.jurisdiction === 'AZ' && (c.category === 'felony' || c.categories?.includes('felony')));
  const initial = text('Initial appearance', 'Comparecencia inicial', '首次出庭');
  const outside = released || custody === 'not in custody';
  if (!outside) {
    deadlines.push({
      event: initial, priority: detained ? 'critical' : 'important',
      timeframe: text('If held, within 24 hours of arrest', 'Si sigue bajo custodia, dentro de las 24 horas del arresto', '如仍被羁押，逮捕后24小时内'),
      description: text('The judge addresses rights and release at this hearing (Rule 4.1).',
        'El juez trata los derechos y la libertad en esta audiencia (regla 4.1).', '法官在此次听证中说明权利并处理释放事宜（规则4.1）。'),
    });
  } else if (released) {
    timeline.push({ stage: text('Release', 'Puesta en libertad', '获释'), completed: true,
      timeframe: text('After arrest', 'Después del arresto', '逮捕后'),
      description: text('The release papers may list conditions and the next hearing. Release alone does not establish which hearings have occurred.',
        'Los documentos de libertad pueden indicar condiciones y la próxima audiencia. La libertad por sí sola no confirma qué audiencias se celebraron.',
        '释放文件可能列有释放条件和下次听证日期。仅凭获释无法确定已举行哪些听证。') });
  }
  if (felony) {
    timeline.push({
      stage: text('Preliminary hearing or indictment', 'Audiencia preliminar o acusación del gran jurado', '预审或大陪审团起诉'),
      description: text('If a felony proceeds by complaint, a judge can review probable cause. A grand jury indictment can take a different route without this hearing.',
        'Si el caso de delito grave comienza con una denuncia, un juez puede revisar la causa probable. Una acusación del gran jurado puede seguir otra vía sin esta audiencia.',
        '重罪案件如以控告书启动，法官可审查是否有合理根据。大陪审团起诉可能无需此次听证。'),
      timeframe: text('If applicable', 'Si corresponde', '如适用'), completed: false,
    });
    if (outside || detained) {
      const days = detained ? 10 : 20;
      deadlines.push({
        event: text('Preliminary hearing', 'Audiencia preliminar', '预审'), priority: 'important',
        timeframe: text(`Generally within ${days} days of the initial appearance`, `Por lo general, dentro de los ${days} días de la comparecencia inicial`, `通常在首次出庭后${days}天内`),
        description: text('For a felony complaint only. Waiver, continuance and other exceptions can change this (Rule 5.1).',
          'Solo para una denuncia por delito grave. Hay excepciones, como una renuncia o un aplazamiento (regla 5.1).',
          '仅适用于重罪控告。放弃预审、延期等例外可能改变这一安排（规则5.1）。'),
      });
    }
  }
  const arraignment = text('Arraignment', 'Lectura de cargos', '提审');
  timeline.push({ stage: arraignment, completed: false,
    description: text('The court addresses the charges and the plea. Some courts combine hearings or use a different procedure.',
      'El tribunal trata los cargos y la declaración. Algunos tribunales combinan audiencias o usan otro procedimiento.',
      '法院处理指控和答辩。有些法院会合并听证或采用其他程序。'),
    timeframe: text('See court notice', 'Según el aviso judicial', '以法院通知为准') });
  if (felony && (detained || outside)) {
    const days = detained ? 10 : 30;
    deadlines.push({
      event: arraignment, priority: 'important',
      timeframe: text(`Generally within ${days} days of filing`, `Por lo general, dentro de los ${days} días de la presentación`, `通常在提交起诉文件后${days}天内`),
      description: text('Rule 14.2 generally counts from filing the indictment, information or complaint. Exceptions and local procedures apply. This is not a scheduled date.',
        'La regla 14.2 suele contar desde la presentación de la acusación o denuncia. Hay excepciones y procedimientos locales. No es una fecha programada.',
        '规则14.2通常从提交起诉书或控告书之日算起。可能有例外和当地程序差异。这并非已排定的日期。'),
    });
  }
  timeline.push({ stage: text('Pretrial and possible trial', 'Etapa previa y posible juicio', '审前程序和可能的审判'), completed: false,
    description: text('Evidence exchange and motions may follow. The case may be resolved before trial.',
      'Puede haber intercambio de pruebas y peticiones. El caso puede resolverse antes del juicio.', '之后可能交换证据和提出动议。案件也可能在审判前解决。'),
    timeframe: text('Depends on the court schedule', 'Según el calendario del tribunal', '取决于法院安排') });
  return { timeline, deadlines, released };
}

// The stage is reported by the user. Do not infer a verdict, a future trial or a filing date.
export function laterArizonaStage(answers: Pick<Answers,'jurisdiction'|'caseStage'|'language'>) {
  if (normalizeJurisdictionCode(answers.jurisdiction) !== 'az') return;
  const i = answers.language?.startsWith('zh') ? 2 : answers.language?.startsWith('es') ? 1 : 0;
  const stages: Record<string,string[]> = {
    trial: ['Trial', 'Juicio', '审判'],
    sentencing: ['Sentencing', 'Determinación de la pena', '量刑'],
    appeal: ['Appeal', 'Apelación', '上诉'],
  };
  const stage = Object.hasOwn(stages, answers.caseStage) && stages[answers.caseStage][i];
  if (!stage) return;
  return { stage, completed:false,
    timeframe:['See court notice','Según el aviso judicial','以法院通知为准'][i],
    description:['The latest court order or notice identifies any scheduled proceedings.',
      'La orden o el aviso judicial más reciente indica las actuaciones programadas.',
      '已安排的程序以最新的法院命令或通知为准。'][i] };
}
