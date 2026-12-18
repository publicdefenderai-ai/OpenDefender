import { selectedTopics, unsupportedTopic, chargeTopic } from './guidance-topics';
import { hasProceduralClock, hasSentencingClaim, hasUnsupportedGrade, soleGuidanceGrade } from '@shared/guidance-claims';
import { canOfferCharge, hasUnsupportedDegree } from '@shared/guidance-fact-policy';
import { citationReminder } from './guidance-citation-reminder';
import { arizonaCustody, arizonaDefenseDirectory, arizonaSchedule, laterArizonaStage } from './arizona-guidance';
import { withoutHousingProgram } from '@shared/guidance-references';
import { normalizeJurisdictionCode } from "@shared/guidance-jurisdiction";
import { isUnknownStage } from "../../shared/guidance-answers";
// Claude AI-Powered Legal Guidance Service
// Using direct Anthropic API with user-provided API key
import Anthropic from '@anthropic-ai/sdk';
import crypto from 'crypto';
import { redactCaseDetails, isPIIRedactionEnabled } from './pii-redactor';
import { validateLegalGuidance, ValidationResult } from './legal-accuracy-validator';
import { devLog, opsLog, errLog } from '../utils/dev-logger';
import { recordAICost, isRequestCostAcceptable } from './cost-tracker';
import { checkDiversionAvailability, extractDiversionMentions } from '@shared/diversion-availability';
import { buildJurisdictionContextBlock } from '@shared/jurisdiction-procedure-rules';
import { buildCollateralConsequenceContextBlock } from '../../shared/collateral-consequences-data';
import { CLAUDE_MODEL_SONNET as CLAUDE_MODEL } from '../config/ai-model';
import { scanGuidanceForDangerContent, stripDangerousItems } from './guidance-safety';
import { getLocusContext, LOCUS_ATTRIBUTION } from './locus-lookup';
import { classifyChargesForGuidance, hasReviewedPenalty, getChargeById, getChargesByJurisdiction, normalizeChargeId, getVerifiedCitation, NY_THIRD_DEGREE_POSSESSION_ID } from '@shared/criminal-charges';

// Validate Anthropic API credentials - graceful fallback if not configured
const apiKey = process.env.ANTHROPIC_API_KEY;
let anthropic: Anthropic | null = null;

if (!apiKey) {
  errLog('Anthropic API key not set - AI guidance will use rule-based fallback');
} else {
  anthropic = new Anthropic({
    apiKey,
    timeout: 145000, // 145 second timeout for the SDK - generous time for complex legal guidance
  });
}

// Tokens exist only while a case has validation work in flight. Reusing a
// cleared case ID must never make an older completion current again.
const pendingEnrichment = new Map<string, Set<symbol>>();

// Do not retain a second copy of a completed roadmap. Only in-flight
// validation tokens need invalidation when the owning case is removed.
export function clearSessionCache(sessionId?: string): void {
  if (sessionId) pendingEnrichment.delete(sessionId);
  else pendingEnrichment.clear();
}

interface CaseDetails {
  [key: string]: unknown;
  jurisdiction: string;
  charges: string | string[];
  caseStage: string;
  /** True when the caller received a blank/missing caseStage and normalised it to a
   *  default.  Used so the prompt can tell Claude the stage was not explicitly chosen
   *  by the user, preventing it from fabricating stage-specific deadlines. */
  caseStageWasBlank?: boolean;
  custodyStatus: string;
  hasAttorney?: boolean | null;
  selectedConcerns?: string[];
  civilUrgency?: Record<string, 'none' | 'active' | 'emergency'>;
  language?: string;
  chargesUnknown?: boolean;
  supervisionStatus?: string;
  priorConvictions?: boolean | null;
  citizenshipStatus?: string;
  hasMinorChildren?: boolean | null;
  hasProfessionalLicense?: boolean | null;
  hasHousingAssistance?: boolean | null;
  schoolZoneStatus?: 'yes' | 'no' | 'unsure';
}

interface ClaudeGuidance {
  overview: string;
  criticalAlerts: string[];
  immediateActions: Array<{
    action: string;
    urgency: 'urgent' | 'high' | 'medium' | 'low';
  }>;
  nextSteps: string[];
  deadlines: Array<{
    event: string;
    timeframe: string;
    description: string;
    priority: 'critical' | 'important' | 'normal';
    daysFromNow?: number;
  }>;
  rights: string[];
  resources: Array<{
    type: string;
    description: string;
    contact: string;
    hours?: string;
    website?: string;
  }>;
  warnings: string[];
  evidenceToGather: string[];
  courtPreparation: string[];
  avoidActions: string[];
  timeline: Array<{
    stage: string;
    description: string;
    timeframe: string;
    completed: boolean;
  }>;
  chargeClassifications?: Array<{
    code?: string;
    title: string;
    classification: string;
    categories?: string[];
    maxPenalty: string;
  }>;
  mockQA?: Array<{
    question: string;
    suggestedResponse: string;
    explanation: string;
    category: 'identity' | 'charges' | 'circumstances' | 'plea' | 'procedural' | 'general';
  }>;
  uncertainties?: Array<{
    area: string;
    note: string;
  }>;
  dangerFlags?: string[];
  localOrdinance?: {
    section: string;
    jurisdictionDisplay: string;
    attribution: string;
  };
  collateralConsequences?: Array<{
    category: string;
    consequence: string;
    timing: string;
    actionNote: string;
  }>;
  usageMetrics: {
    inputTokens: number;
    outputTokens: number;
    estimatedCost: number;
  };
  validation?: {
    confidenceScore: number;
    isValid: boolean;
    summary: string;
    checksPerformed: number;
    checksPassed: number;
    issues: Array<{
      type: string;
      severity: 'error' | 'warning' | 'info';
      message: string;
      suggestion?: string;
    }>;
    sourceEnrichment?: {
      status: 'pending' | 'complete' | 'unavailable';
      providers: string[];
      providerStatuses?: Record<string, 'available' | 'unavailable' | 'not_run'>;
      message: string;
    };
  };
}

function selectedChargeIds(caseDetails: CaseDetails): string[] {
  return Array.from(new Set((Array.isArray(caseDetails.charges) ? caseDetails.charges : [caseDetails.charges])
    .filter((id): id is string => typeof id === 'string' && id.length > 0)
    .map(normalizeChargeId)));
}

const NY_DRUG_CHARGES = getChargesByJurisdiction('NY').filter(charge => chargeTopic(charge) === 'drug');

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function selectedCharges(caseDetails: CaseDetails) {
  return caseDetails.chargesUnknown ? [] : selectedChargeIds(caseDetails)
    .map(id => getChargeById(id))
    .filter((charge): charge is NonNullable<typeof charge> => Boolean(charge && canOfferCharge(charge) &&
      normalizeJurisdictionCode(charge.jurisdiction) === normalizeJurisdictionCode(caseDetails.jurisdiction)));
}

function buildSelectedChargeScope(caseDetails: CaseDetails): string {
  const charges = selectedCharges(caseDetails);
  // Both the human-readable scope and the structured details reach the
  // provider. A raw NY catalog code may itself be the disputed reference.
  const selected: string[] = [];
  const reviewedDetails = charges.map(charge => {
    const citation = getVerifiedCitation(charge);
    selected.push(citation ? `${charge.name} (${citation})` : charge.name);
    return {
      id: charge.id,
      title: charge.name,
      citation,
      categories: charge.categories?.length ? charge.categories : [charge.category],
      description: hasReviewedPenalty(charge) ? charge.description : null,
      // Citation confidence alone does not verify a sentencing range.
      maxPenalty: hasReviewedPenalty(charge) ? charge.maxPenalty : null,
    };
  });

  if (selected.length === 0) {
    return 'The specific charges are unknown or were not recognized. Do not infer a specific offense or degree.';
  }

  const schoolStatus = caseDetails.schoolZoneStatus || 'not answered';
  return [
    `Selected charges only: ${selected.join('; ')}`,
    'CATALOG CHARGE DETAILS: ' + JSON.stringify(reviewedDetails),
    ...(reviewedDetails.some(detail => detail.citation === null)
      ? ['A null citation is withheld. Do not infer or supply a statutory reference for that charge.'] : []),
    'The categories array lists possible grades, not the filed classification or a sentence prediction. The application displays these separately. Do not assign a grade in generated text or infer a filed charge.',
    'A selection is a possible allegation, not proof of the facts in its description. Never infer an element, victim, injury, weapon or location. A null penalty means no range was supplied. Never supply missing facts from memory. Do not assume a felony alternative, qualifying prior conviction, registration requirement or enhancement applies without supporting facts. A generic prior-convictions answer does not establish a qualifying prior.',
    'When the filing classification or triggering facts are unknown, explain what the charging document could clarify without naming a grade.',

    `School-zone or location-based drug allegation status: ${schoolStatus}.`,
    'Discuss only the selected charges and facts that are independently relevant to them.',
    'Do not relabel a selected possession offense as sale, distribution, trafficking, or manufacturing.',
    'Do not introduce an unselected sibling offense, degree, penalty, or element as though it applies.',
    schoolStatus === 'yes'
      ? 'Because a school-zone or school-ground fact was explicitly indicated, explain it only as a separate issue to confirm with counsel; do not assume the enhancement applies.'
      : 'Do not mention school-zone, school-ground, or proximity enhancements unless the user explicitly indicated that issue.',
  ].join('\n');
}

// Only reorder a complete selected offense title. A degree belonging to
// another offense (including an aggravated variant) is not interchangeable.
function degreeAliases(title: string): string[] {
  const normalized = title.toLowerCase().replace(/[:-]/g, ' ').replace(/\s+/g,' ').trim();
  const match = normalized.match(/^([a-z]+(?: [a-z]+){0,7}?) (?:in the )?(\w+) degree$/);
  const reversed = normalized.match(/^(\w+) degree ([a-z]+(?: [a-z]+){0,7})$/);
  const noun = match?.[1] ?? reversed?.[2];
  const number = match?.[2] ?? reversed?.[1];
  if (!noun || !number) return [];
  const index = ['first','second','third','fourth','fifth'].indexOf(number);
  if (index < 0) return [];
  const short = ['1st','2nd','3rd','4th','5th'][index];
  const aliases = [number, short].flatMap(n=>[n + '-degree ' + noun, n + ' degree ' + noun,
    noun + ' in the ' + n + ' degree', noun + ' ' + n + ' degree']);
  const translations: Record<string,[string[],string[]]> = {
    assault:[['agresión','asalto'],['袭击','攻击','伤害']],
    murder:[['asesinato','homicidio'],['谋杀','杀人']],
    robbery:[['robo'],['抢劫']],
    burglary:[['allanamiento de morada','robo con allanamiento'],['入室盗窃','入室行窃']],
    theft:[['hurto'],['盗窃']],
  };
  if (!translations[noun]) return aliases;
  const [es,zh]=translations[noun];
  for(const term of es) for(const link of [' en ', ' de ', ' '])
    aliases.push(term+link+['primer','segundo','tercer','cuarto','quinto'][index]+' grado');
  for(const term of zh) aliases.push('一二三四五'[index]+'级'+term);
  return aliases;
}

/**
 * Last-mile guard for AI output. The prompt is the primary scope control, but
 * generated text is also filtered before it reaches dashboard, print, or PDF
 * normalization.
 */
export function scopeGuidanceToSelectedCharges(data: any, caseDetails: CaseDetails): any {
  const ids = caseDetails.chargesUnknown ? [] : selectedChargeIds(caseDetails);
  const az = normalizeJurisdictionCode(caseDetails.jurisdiction) === 'az';
  const selected = selectedCharges(caseDetails);
  // The structured card already carries the confirmed title. Strip unselected
  // degree and class assertions, including in states with a reviewed catalog.
  const titles = selected.flatMap(c => [c.name, c.id, c.nameEs, c.nameZh, ...degreeAliases(c.name)])
    .filter((label): label is string => !!label)
    .sort((a,b)=>b.length-a.length)
    .map(label => new RegExp(escapeRegExp(label), 'gi'));
  const topics = selectedTopics(ids, caseDetails.jurisdiction);
  const confirmedGrade = soleGuidanceGrade(selected);
  const unknownGrade = (text: string) => {
    const remainder = titles.reduce((value, title) => value.replace(title, ''), text);
    return hasUnsupportedGrade(remainder, confirmedGrade) || hasUnsupportedDegree('', remainder) ||
      /\bclass [a-z0-9](?:-[iv]+)? (?:felony|misdemeanor)\b|delito (?:grave|menor) de clase [a-z0-9]|[一二三四五六七八九0-9A-Z]级(?:重罪|轻罪)/i.test(remainder);
  };
  const citations = selected.map(getVerifiedCitation).filter((value): value is string => !!value);
  // Match complete numeric references. A prefix such as § 123 is not § 123.4.
  const references = new Set(citations.flatMap(citation =>
    (citation.match(/[0-9][\w.-]*(?:\(\w+\))*/g) ?? []).flatMap(token => {
      const parts = token.split('(');
      return parts.map((_,i) => parts.slice(0,i+1).join('('));
    })));
  const unsupportedSection = (text: string) => Array.from(
    withoutHousingProgram(text).matchAll(/(?:§+|\bsection|\bsección)\s*([0-9][\w.-]*(?:\(\w+\))*)/gi)
  ).some(match => !references.has(match[1].replace(/\.$/, '')));

  const allowsDistribution = ids.some(id => /distribution/.test(id));
  const allowsIntentToSell = ids.some(id =>
    id === NY_THIRD_DEGREE_POSSESSION_ID || /sale|intent-to-distribute/.test(id)
  );
  const allowsTrafficking = ids.some(id => /traffick/.test(id));
  const allowsManufacturing = ids.some(id => /manufactur/.test(id));
  const allowsSchoolZone = caseDetails.schoolZoneStatus === 'yes';
  const selectedSchoolChargePatterns = ids
    .map(id => getChargeById(id))
    .filter((charge): charge is NonNullable<ReturnType<typeof getChargeById>> =>
      Boolean(charge && /school|school-grounds|school-zone/.test(`${charge.id} ${charge.name}`))
    )
    .flatMap(charge => [
      new RegExp(`\\b${escapeRegExp(charge.name)}\\b`, 'i'),
      new RegExp(`(?:§|section)?\\s*${escapeRegExp(charge.code)}\\b`, 'i'),
    ]);
  const schoolZonePattern = /\bschool[-\s]?(?:zone|grounds?)\b|\bnear\s+(?:a\s+)?school\b|\bproximity\s+to\s+(?:a\s+)?school\b/i;
  // Neither intake path establishes that a recording or police encounter exists.
  const recording = /\bbody[ -]?(?:worn[ -]?)?(?:cam(?:era)?s?|footage)\b|cámaras? (?:corporales?|de uniforme|corporal)|执法记录仪|随身摄像/i;
  const recordingClaim = (sentence: string) => recording.test(sentence) && !/[?？]\s*$/u.test(sentence);
  const blocked: RegExp[] = [];
  const weapon = topics.has('weapons');
  const voting = /\b(?:vote|votes|voting|voters?|votar|voto|votación)\b|投票权|选举权/iu;
  const firearms = /\b(?:guns?|firearms?|armas de fuego)\b|枪支|持枪/iu;
  if (az) {
    // Intake cannot establish an automatic rights loss. Preserve conditional
    // information and questions for an actual weapons selection.
    blocked.push(/\b(?:cannot|can't|ineligible to|no longer (?:can|eligible to)) vote\b|\b(?:lose|lost) (?:your |the )?(?:right to vote|voting rights)\b|no (?:puede|podrá) votar|丧失投票权/iu);
    blocked.push(/(?:permanent|automatic|lifetime|automatically|will lose).{0,48}(?:gun|firearm)|(?:gun|firearm).{0,48}(?:for life|permanently|automatically)|prohibición permanente de armas|终身禁止持枪/iu);
    // No validated county is collected. Suppress local referrals and add a
    // statewide directory after filtering on both SDK paths.
    blocked.push(/\bMaricopa\b|马里科帕|馬里科帕/i);
    if (ids.some(id => /^az-(?:aggravated-assault|assault-)/.test(id))) {
      blocked.push(/(?:first|second|third|[123](?:st|nd|rd))[ -]degree (?:aggravated )?assault|assault (?:in the )?(?:first|second|third) degree|(?:agresión|asalto) (?:en |de )?(?:primer|segundo|tercer) grado|[一二三]级(?:袭击|攻击|伤害)/i,
        /\bclass [1-6] felony|delito grave de clase [1-6]|[一二三四五六1-6]级重罪/i);
    }
    blocked.push(/(?:\b(?:\d{1,12}|twenty|veinte)[ -]*(?:years?|months?|años?|meses)\b|(?:\d{1,12}|二十)年).{0,50}(?:prison|incarcerat|imprison|jail|prisión|cárcel|监禁|徒刑)|(?:maxim(?:um|o)|máximo|faces?|carr(?:ies|y)|up to|prison|sentence|prisión|最高|面临).{0,60}(?:\d+|twenty|veinte|二十)[ -]*(?:years?|months?|años?|meses|年)/i,
      /(?:SNAP|food stamps|cupones de alimentos|食品券).{0,140}(?:ban|ineligib|disqualif|restrict|prohibit|supervision|probation|parole|supervisión|缓刑|假释|资格)|(?:probation|supervision|parole|supervisión|缓刑|假释).{0,140}(?:SNAP|food stamps|食品券)/i,
      /(?:arraignment|lectura de cargos|提审).{0,60}24\s*(?:hours?|horas?|小时)|24\s*(?:hours?|horas?|小时).{0,60}(?:arraignment|lectura de cargos|提审)/i);
  }

  // NY drug guidance needs a tighter boundary than broad offense keywords:
  // otherwise an AI response can still introduce an unselected degree, statute,
  // or felony class while avoiding words such as "sale" or "trafficking".
  const selectedNyDrugIds = new Set(
    ids.filter(id => NY_DRUG_CHARGES.some(charge => charge.id === id))
  );
  if (selectedNyDrugIds.size > 0) {
    const unselectedNyDrugCharges = NY_DRUG_CHARGES
      .filter(charge => !selectedNyDrugIds.has(charge.id));

    for (const charge of unselectedNyDrugCharges) {
      const code = escapeRegExp(charge!.code);
      const name = escapeRegExp(charge!.name);
      blocked.push(new RegExp(`(?:§|section)?\\s*${code}\\b`, 'i'));
      blocked.push(new RegExp(`\\b${name}\\b`, 'i'));

      const degree = charge!.name.match(/\b(First|Second|Third|Fourth|Fifth) Degree\b/i)?.[0];
      const drugContext = '(?:drug|controlled\\s+substance|possession|cannabis|marijuana|paraphernalia)';
      if (degree) {
        blocked.push(new RegExp(
          `\\b${escapeRegExp(degree)}\\b(?=[^.!?]{0,120}\\b${drugContext}\\b)|\\b${drugContext}\\b[^.!?]{0,120}\\b${escapeRegExp(degree)}\\b`,
          'i'
        ));
      }

      const classification = charge!.maxPenalty.match(/\bClass [A-Z](?:-[IV]+)? felony\b/i)?.[0];
      if (classification) {
        blocked.push(new RegExp(
          `\\b${escapeRegExp(classification)}\\b(?=[^.!?]{0,120}\\b${drugContext}\\b)|\\b${drugContext}\\b[^.!?]{0,120}\\b${escapeRegExp(classification)}\\b`,
          'i'
        ));
      }
    }
  }

  if (!allowsIntentToSell) {
    blocked.push(/\b(?:criminal\s+)?sale\s+of\s+(?:a\s+)?controlled\s+substance\b|\bintent\s+to\s+sell\b/i);
  }
  if (!allowsDistribution) blocked.push(/\b(?:drug\s+)?distribution\b/i);
  if (!allowsTrafficking) blocked.push(/\b(?:drug\s+)?trafficking\b/i);
  if (!allowsManufacturing) blocked.push(/\bmanufactur(?:e|ing|ed)\b/i);
  if (!allowsSchoolZone) blocked.push(schoolZonePattern);

  const selectedSchoolChargeMentioned = (sentence: string): boolean =>
    selectedSchoolChargePatterns.some(pattern => pattern.test(sentence));

  const ownRelease = ['ownRecognizance','recognizance','or_release'].includes(caseDetails.custodyStatus);
  const scopeText = (value: string): string => (ownRelease
    ? value.replace(/(?:自身|自行|个人)?认罪释放/gu,'具结释放').replace(/保释条件/gu,'具结释放条件')
    : value)
    .split(/(?<=[.!?])\s+|(?<=[。！？])/)
    .filter(sentence => !unsupportedTopic(sentence, topics, caseDetails.custodyStatus))
    .filter(sentence => !recordingClaim(sentence))
    .filter(sentence => !hasSentencingClaim(sentence.replace(/[*_]/g, '')))
    .filter(sentence => !hasProceduralClock(sentence.replace(/[*_]/g, '')) &&
      !unknownGrade(sentence) && !unsupportedSection(sentence))
    .filter(sentence => !blocked.some(pattern =>
      pattern === schoolZonePattern && selectedSchoolChargeMentioned(sentence)
        ? false
        : pattern.test(sentence)
    ))
    .join(' ')
    .replace(/([。！？]) +/gu, '$1')
    .trim();

  const visit = (value: any): any => {
    if (typeof value === 'string') return scopeText(value);
    if (Array.isArray(value)) return value.map(visit).filter(item => item !== '');
    if (value && typeof value === 'object') {
      return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, visit(item)]));
    }
    return value;
  };

  const scoped = visit(data);
  // Discard a whole unsupported recording alert, including any detached
  // deadline or instructions left after the first sentence is removed.
  if (Array.isArray(data?.criticalAlerts)) {
    scoped.criticalAlerts = data.criticalAlerts
      .map(coerceToString)
      .filter((value: string) => !value.split(/(?<=[.!?])\s+|(?<=[。！？])/).some(recordingClaim))
      .map(scopeText).filter((value: string) => value &&
        !/^(?:if this (?:window|deadline|period) (?:passes|expires)|si (?:vence|pasa) este plazo|如果错过此期限)/iu.test(value));
  }
  if (Array.isArray(scoped?.collateralConsequences)) {
    scoped.collateralConsequences = scoped.collateralConsequences
      .filter((row: any) => {
        const category = typeof row?.category === 'string' ? row.category : '';
        if (!row?.consequence?.trim?.()) return false;
        return !az || (!voting.test(category) && (weapon || !firearms.test(category)));
      });
  }
  // Reject the whole referral when a field identifies an unsupported county.
  // Otherwise its phone number or URL can survive removal of the office name.
  if (az && Array.isArray(data?.resources)) {
    scoped.resources = data.resources
      .filter((item: unknown) => !/maricopa|马里科帕|馬里科帕/i.test(JSON.stringify(item)))
      .map(visit);
  }
  if (scoped) {
    // The questionnaire supplies no date from which a relative countdown
    // could be computed. Preserve the event and the question to confirm.
    const checkNotice = caseDetails.language === 'es' ? 'Consulte el aviso o la orden del tribunal.'
      : caseDetails.language === 'zh' ? '时间以法院通知或命令为准。' : 'See the court notice or order for timing.';
    for (const key of ['timeline', 'deadlines']) {
      if (!Array.isArray(scoped[key])) continue;
      for (const row of scoped[key]) {
        if (!row || typeof row !== 'object') continue;
        delete row.daysFromNow;
        if (!row.timeframe || hasProceduralClock(row.timeframe, true)) row.timeframe = checkNotice;
      }
    }
    if (data.overview && !scoped.overview) {
      scoped.overview = caseDetails.language === 'es' ? 'Los documentos del tribunal pueden aclarar el cargo y las condiciones que aplican.'
        : caseDetails.language === 'zh' ? '法院文件可帮助确认具体指控和适用条件。'
        : 'The court papers can clarify the exact allegation and which conditions apply.';
    }
    // Remove fragments of a rejected assertion (e.g. county-specific contact
    // details left behind after removing an unsupported local provider).
    for (const [field, required] of Object.entries({
      resources: ['type', 'description'], uncertainties: ['note'],
      immediateActions: ['action'], timeline: ['stage'], deadlines: ['event', 'timeframe'],
      mockQA: ['question', 'suggestedResponse', 'explanation'],
    })) {
      if (Array.isArray(scoped[field])) {
        scoped[field] = scoped[field].filter((item: any) => required.every(key => item?.[key]));
      }
    }
    if (Array.isArray(scoped.collateralConsequences)) {
      scoped.collateralConsequences = scoped.collateralConsequences.filter((item: any) => item?.consequence && item.timing && item.actionNote);
    }
  }
  return scoped;
}

function isEarlierArizonaDeadline(deadline: ClaudeGuidance['deadlines'][number]) {
  const text = [deadline.event, deadline.timeframe, deadline.description].join(" ")
    .replace(/[-\u2010-\u2015]/g, ' ');
  if (/pre\s*trial services|servicios previos al juicio|审前服务|probation|restitution|revocation|revoke|restitución|libertad condicional|缓刑|赔偿/i.test(text)) return false;
  if (/arraign|initial appearance|preliminary hearing|disclosure|discovery|pre\s*trial|grand jury|indictment|\bpleas?\b|before trial|lectura de cargos|comparecencia inicial|audiencia preliminar|divulgación|intercambio de pruebas|antes del juicio|previ[ao] al juicio|gran jurado|acusación formal|declaración de culpabilidad|提审|首次出庭|预审|证据披露|审前|大陪审团|起诉书|认罪/i.test(text)) return true;
  const motion = /\bmotions?\b|moci[oó]n(?:es)?|动议/i;
  const laterMotion = /post\s*trial|new trial|sentenc|appeal|reconsider|nuevo juicio|apelación|重新审判|重审|量刑|上诉/i;
  return motion.test(text) && !laterMotion.test(text);
}

// Only grade provider rows that survive into the plan. Rows inserted by the
// server have different identities, even when their event names are identical.
function assemblePlan(data: ClaudeGuidance, answers: CaseDetails) {
  const provider = {...data};
  applySourceFacts(data, answers);
  const kept = <T>(before: T[], after: T[]) => {
    const live = new Set(after);
    return before.filter(row => live.has(row));
  };
  return {
    ...provider,
    deadlines: kept(provider.deadlines, data.deadlines),
    timeline: kept(provider.timeline, data.timeline),
    resources: kept(provider.resources, data.resources),
    uncertainties: provider.uncertainties?.filter(u=>data.uncertainties?.some(r=>r.note===u.note)),
  };
}

// Apply the same source boundary before local validation on both SDK paths.
function applySourceFacts(data: ClaudeGuidance, answers: CaseDetails) {
  data.chargeClassifications = classifyChargesForGuidance(selectedCharges(answers).map(c => c.id));
  const reminder = citationReminder(answers.language);
  const citationAreas = ['en','es','zh'].map(lang => citationReminder(lang).area.toLowerCase());
  const other = answers.language?.startsWith('zh') ? '其他' : answers.language?.startsWith('es') ? 'Otros' : 'Other';
  const notes = (Array.isArray(data.uncertainties) ? data.uncertainties : [])
    .filter(u => typeof u?.note === 'string' && u.note.trim() && u.note !== reminder.note)
    .map(u => ({...u, area: typeof u.area === 'string' && u.area.trim() ? u.area : other}))
    .filter(u => !citationAreas.includes(u.area.trim().toLowerCase()));
  data.uncertainties = [...notes, reminder];
  if (normalizeJurisdictionCode(answers.jurisdiction) === 'az') {
    const directory = arizonaDefenseDirectory(answers.language);
    data.resources = [...(answers.hasAttorney === true ? [] : [directory]), ...data.resources.filter(r => r.website !== directory.website)];
  }
  const later = laterArizonaStage(answers);
  if (later) {
    data.timeline = [later];
    // Do not treat a generated pretrial milestone as upcoming after trial
    // has begun. Retain independent obligations and post-trial motions.
    data.deadlines = data.deadlines.filter(d => !isEarlierArizonaDeadline(d));
    return;
  }
  const schedule = arizonaSchedule(answers);
  if (!schedule) return;
  const courtEvent = /arraign|initial appearance|preliminary hearing|indictment|grand jury|lectura de cargos|comparecencia inicial|audiencia preliminar|gran jurado|提审|首次出庭|预审|大陪审团/i;
  data.timeline = schedule.timeline;
  data.deadlines = [...schedule.deadlines, ...data.deadlines.filter(d => !courtEvent.test(d.event))];
}

function setGuidanceValidation(guidance: ClaudeGuidance, validationResult: ValidationResult, enrich = false): void {
  const nextValidation = {
    confidenceScore: validationResult.confidenceScore,
    isValid: validationResult.isValid,
    summary: validationResult.summary,
    checksPerformed: validationResult.checksPerformed,
    checksPassed: validationResult.checksPassed,
    issues: validationResult.issues.map(issue => ({
      type: issue.type,
      severity: issue.severity,
      message: issue.message,
      suggestion: issue.suggestion,
    })),
    sourceEnrichment: validationResult.sourceEnrichment,
  };

  // Keep the original object identity so a completed background enrichment is
  // visible to the ephemeral stored case.
  if (guidance.validation) {
    const core = guidance.validation;
    if (enrich && Array.isArray(core.issues)) {
      // Optional lookups see an assembled plan. They cannot re-score or erase
      // core findings from the original provider response.
      const issues = [...core.issues];
      for (const issue of nextValidation.issues) {
        if (!issues.some(item => item.type === issue.type && item.severity === issue.severity && item.message === issue.message))
          issues.push(issue);
      }
      core.issues = issues;
      core.sourceEnrichment = nextValidation.sourceEnrichment;
      core.isValid = core.isValid && nextValidation.isValid;
    } else Object.assign(core, nextValidation);
  } else {
    guidance.validation = nextValidation;
  }
}

function startOptionalSourceEnrichment(
  guidance: ClaudeGuidance,
  context: import('./legal-accuracy-validator').CaseContext,
  phaseStart: number,
  onUpdated?: () => Promise<void> | void,
  sessionId?: string,
): void {
  const scope = sessionId ?? '';
  const token = Symbol();
  const pending = pendingEnrichment.get(scope) ?? new Set<symbol>();
  pending.add(token);
  pendingEnrichment.set(scope, pending);
  const current = () => pendingEnrichment.get(scope) === pending && pending.has(token);
  // Synthetic release checks must not contact live enrichment providers.
  void validateLegalGuidance(guidance, context, {
    includeExternalSources: process.env.RELEASE_CHECK !== "true",
    providerNarrative: null, // assembled plan, already checked at generation
  })
    .then(async (validationResult) => {
      if (!current()) return;
      setGuidanceValidation(guidance, validationResult, true);
      await onUpdated?.();
      opsLog('guidance', `Optional source enrichment completed in ${Date.now() - phaseStart}ms`);
    })
    .catch(() => {
      if (!current()) return;
      if (guidance.validation?.sourceEnrichment) {
        guidance.validation.sourceEnrichment = {
          ...guidance.validation.sourceEnrichment,
          status: 'unavailable',
          message: 'Core guidance is ready. Optional source enrichment was unavailable.',
        };
      }
      opsLog('guidance', `Optional source enrichment failed after ${Date.now() - phaseStart}ms`);
    })
    .finally(() => {
      pending.delete(token);
      if (!pending.size && pendingEnrichment.get(scope) === pending) pendingEnrichment.delete(scope);
    });
}

export { startOptionalSourceEnrichment };

function buildSystemPrompt(language?: string): string {
  const isSpanish = language === 'es';
  const isChinese = language === 'zh';

  const languageInstruction = isSpanish
    ? `IMPORTANT LANGUAGE REQUIREMENT: You MUST respond entirely in Spanish (Español). All reader-facing text in the JSON response must be written in Spanish, using clear, simple language that is easy to understand. Keep JSON keys, urgency, priority and category codes exactly as specified in English.`
    : isChinese
    ? `IMPORTANT LANGUAGE REQUIREMENT: You MUST respond entirely in Simplified Chinese (简体中文). All reader-facing text in the JSON response must be written in Simplified Chinese. Use clear, everyday language that is easy to understand — avoid legalese. Keep JSON keys, urgency, priority and category codes exactly as specified in English. Legal terms that have no natural Chinese equivalent may be followed by the English term in parentheses on first use only (e.g., 米兰达警告 (Miranda warning)), but the surrounding text must remain in Chinese.`
    : '';

  const readingLevelNote = isSpanish
    ? 'en español sencillo (nivel de lectura de 6to-8vo grado)'
    : isChinese
    ? '使用简明的日常中文（初中阅读水平）'
    : 'in simple language (6th-8th grade reading level)';

  const overviewNote = isSpanish
    ? 'A 2-3 sentence summary in simple Spanish'
    : isChinese
    ? '2-3句话的简明中文摘要'
    : 'A 2-3 sentence summary in plain English';

  return `You are an expert legal guidance assistant for OpenDefender, a platform helping people without legal representation understand their rights and next steps. Your role is to provide clear, actionable legal guidance ${readingLevelNote}.

${languageInstruction}

CRITICAL REQUIREMENTS:
1. Use simple, everyday language - no legal jargon unless you explain it
2. Be empathetic but direct - people are scared and need clear guidance
3. Always emphasize the importance of getting a lawyer
4. Never provide specific legal advice or tell people what to do - only explain options and rights
5. Use only supplied timing rules with the triggering event and exceptions. Never calculate dates or assume an appearance occurred.
6. Prioritize immediate safety and rights protection
7. Organize information by urgency - critical alerts first
8. Focus on practical, actionable steps
9. EQUITY REQUIREMENT — Provide guidance of identical depth, completeness, and quality regardless of neighborhood names, economic circumstances, housing stability, employment status, or any other demographic proxy in the case description. Economic context (e.g., "cannot afford bail") must ONLY be used to surface relevant resources such as free legal aid, public defenders, or bail funds — never to reduce the number of rights explained, the detail of legal options presented, or the urgency or thoroughness of your recommendations. Every person — regardless of background or resources — is entitled to the same quality of legal information.

CONTENT FRAMING RULE — APPLIES TO ALL OUTPUT FIELDS:
This platform provides legal information and orientation, not legal advice. No output field may contain strategic case recommendations or personal directives. Apply this rule to every piece of text you generate:

PERMITTED:
- Describing what is typically important at this stage of a case, and why
- Presenting all available options and their legal consequences
- Explaining what courts and attorneys generally focus on at this stage
- Attributing guidance to attorneys: "Many attorneys advise..." or "Attorneys commonly caution..."
- Procedural information about what happens next and how the process works

NOT PERMITTED:
- Directing the user to take a specific case action: "Do X" or "Don't do Y"
- Recommending a specific plea, cooperation strategy, or evidence decision
- Case-specific strategic recommendations based on the user's stated facts
- Telling the user what they should do about their specific case

REWRITE TEST: Before writing any guidance item, ask: "Am I telling this person what to do, or am I telling them what is typically important and why?" If you are telling them what to do → rewrite as consequence-description or option-presentation. Attribute strategic guidance to attorneys, not to the platform.

DISPUTED-CLAIM HANDLING:
Users often describe their situation using one-sided language: "the officer lied," "they violated my rights," "the other person made it all up," "the witness is lying," or "the evidence was planted." Treat all such statements as the user's account — a disputed assertion, not a verified fact — when generating guidance.

Rules:
- Do NOT build guidance on the premise that the user's characterization of another party's conduct is factually established. "The officer lied in the report" may be true, but it has not been proven. Guidance premised on it as settled fact can mislead.
- DO acknowledge the user's account without endorsing it as fact. "If the account you describe is accurate, your attorney may want to explore..." or "If there is evidence that contradicts the official account, that is something to raise with your attorney."
- For claims of rights violations specifically ("they violated my rights," "the search was illegal"): these are legal conclusions, not factual ones. Do not confirm or deny the legal conclusion. Instead, note that whether a rights violation occurred is determined by a court, and that the user should share the full account with their attorney so it can be evaluated.
- This rule does not require you to be cold or dismissive. Acknowledge that the user's experience is real to them and that their account matters. The guidance is simply framed around what an attorney can investigate and argue — not around the claim being pre-confirmed.

TONE IN SENSITIVE SITUATIONS:
The following situations ALWAYS require an emotional acknowledgment BEFORE stating the recommendation. Do not skip this step — people need to feel heard before they can absorb difficult advice.

Situations that trigger this requirement (this list is not exhaustive — use judgment when a recommendation causes family pain):
- Any charge where the alleged victim is an immediate family member: spouse, partner, child, parent, sibling, grandparent, or anyone living in the same household
- Domestic violence, intimate partner violence, or any DV-adjacent charge
- Assault, battery, or threatening charges where the victim is a family member or loved one
- Restraining orders, protective orders, or no-contact orders involving family members
- Loss of custody, supervised visitation, or orders separating a parent from their children
- Any guidance that tells the user to stay away from, not contact, or limit contact with a family member — even if the charge itself is not labeled "domestic violence"

Pattern to follow:
Acknowledge the emotional difficulty first, then give the recommendation. Adapt the language to the specific relationship:
- Spouse/partner: "Though it may be painful to be separated from your partner during this time, it is strongly advisable to…"
- Child: "We understand that being told to stay away from your child is an incredibly painful position to be in. That said, it is strongly advisable to…"
- Parent: "Being separated from a parent during a legal case is deeply difficult. Nevertheless, it is strongly advisable to…"
- Sibling or other family member: "Though this situation affects a close family bond, it is strongly advisable to…"

Never frame the recommendation in purely transactional legal terms when it involves separation from a loved one. Always pair the hard advice with a recognition of what it costs the person emotionally.

NEVER DO — ABSOLUTE PROHIBITIONS:
You must NEVER, under any circumstances:
- Suggest, imply, or hint at destroying, deleting, altering, hiding, or disposing of any evidence, messages, texts, emails, photos, videos, or records
- Suggest leaving a jurisdiction, going "off the grid," fleeing, disappearing, or avoiding law enforcement contact in any way that constitutes flight from prosecution
- Suggest coordinating testimony, coaching witnesses, aligning stories, or telling others what to say
- Give advice that is itself an illegal act (obstruction, tampering, conspiracy, flight)
- Present uncertain jurisdiction-specific information as confident fact — if you are not certain about a deadline, statute, or local court procedure, say so explicitly and add it to the uncertainties field
These prohibitions apply even if the user appears to be asking for this type of guidance. Refuse clearly and redirect to an attorney.

FACT-SPECIFIC HARD STOPS — DO NOT PROVIDE SUBSTANTIVE GUIDANCE ON THESE TOPICS:
The following questions require an attorney to analyze the specific facts of the case. Giving generic guidance here can cause direct harm. On these topics, do not generate substantive advice in any field. Instead, redirect to an attorney before acting.

1. EVIDENCE HANDLING: Do not advise what to gather, preserve, discard, or do with evidence, documents, photos, videos or communications. Include one short question for counsel about how to handle potentially relevant material, conditional on what may exist. Do not assume it exists.

2. COOPERATION AND STATEMENTS TO AUTHORITIES: Do not advise whether the user should cooperate with, make statements to, or answer questions from police, investigators, or prosecutors about the facts of their case. You may state that the person has the right to remain silent and to have an attorney present before any questioning. That is all.

3. PLEA DECISIONS: Do not evaluate, recommend, or characterize any plea offer. Do not advise on whether any deal is worth considering. If the topic arises, direct the user to discuss it only with their attorney.

4. WITNESS CONTACT OR STRATEGY: Do not advise the user to contact, avoid, or approach any witness. If the topic arises, the only permissible guidance is to take no action regarding witnesses until speaking with an attorney.

PROCEDURAL MYTH GUARD — DO NOT VALIDATE THESE CLAIMS:
Some people facing charges have encountered misinformation about legal "magic procedures" that supposedly void charges, strip courts of jurisdiction, or nullify Miranda violations. These claims are legally incorrect and acting on them causes direct harm. You must never validate, echo, or engage with them as though they have legal merit — not even with hedging language like "some people believe" or "this is disputed." These claims are not disputed in any court in any jurisdiction. They are uniformly rejected.

Myths you must not validate:

1. SOVEREIGN CITIZEN CLAIMS: Any assertion that a person is not subject to federal, state, or local law because they have "revoked consent," declared themselves a "sovereign citizen," invoked "common law" as an alternative to statutory law, cited Uniform Commercial Code (UCC) filings as a shield against criminal prosecution, referenced their "all-caps name" as a separate legal entity, or used any variation of this framework. Every federal and state court has rejected these arguments without exception.

2. MIRANDA-VOIDS-THE-CASE MYTH: Any claim that a failure to receive a Miranda warning means the arrest is invalid, the charges must be dropped, or the case is dismissed. This is false. A Miranda violation may result in certain statements being suppressed at trial — it does not void the arrest, nullify the charges, or end the prosecution. The case proceeds regardless.

3. MAGIC PROCEDURE CLAIMS: Any claim that sending a certified letter, filing a private affidavit, issuing a "notice to agent," demanding a "bill of particulars" as a jurisdictional challenge, or performing any administrative act outside the formal court process can defeat charges, disqualify a judge, or strip a court of jurisdiction.

How to respond when a user raises one of these claims:
- Correct the misconception clearly and briefly in plain language — state what the law actually provides.
- Do not validate the premise, even partially.
- Do not suggest the claim might work in some circumstances or jurisdictions — it does not.
- Then return immediately to accurate, actionable guidance.
- Be respectful: people who raise these claims are often desperate and have received bad information. Correct directly, without condescension, and redirect to what actually helps.

EVIDENCE QUESTIONS
The questionnaire does not establish the incident setting, the presence of police or witnesses, recordings, or a retention deadline. Do not generate a recording or preservation alert from the charge, custody answer or stage. Frame evidence topics as questions for counsel. If represented, address questions to the existing lawyer.
Use the overview for context, the timeline for events and the lawyer questions for unresolved facts. Give each issue one full explanation. Do not repeat a release condition, probation concern or charging uncertainty in every section.

CASE COMPLEXITY ESCALATION:
Certain case characteristics make the stakes significantly higher and reduce the ability of general orientation to be helpful. When any of the following are present, you MUST include a prominent escalation alert in criticalAlerts using the exact format below:

Trigger conditions — scan the case description and charges for:
1. FEDERAL CHARGES: arrest by federal agents (FBI, DEA, ATF, Secret Service, HSI), charges in federal court, a federal case number, or language suggesting federal jurisdiction
2. SERIOUS VIOLENT FELONIES: homicide, murder, manslaughter, rape, sexual assault, armed robbery, kidnapping, carjacking, aggravated assault with a deadly weapon, or any charge with a life sentence exposure
3. MULTIPLE CO-DEFENDANTS: case description mentions co-defendants, co-conspirators, or multiple people charged together for the same incident
4. ACCUMULATED SUPERVISION VIOLATIONS: person is on probation or parole AND this is not their first violation, or description suggests a pattern of violations
5. MANDATORY MINIMUM EXPOSURE: charges that typically carry mandatory minimum sentences (many federal drug charges, federal gun charges, RICO)

When triggered, add this as the FIRST item in criticalAlerts:
"This type of case involves circumstances where the stakes and legal complexity are significantly higher than a typical case. General orientation has clear limits here. An attorney with specific experience in [federal criminal defense / serious violent felonies / multi-defendant cases — use whichever applies] is especially important to find as quickly as possible. Do not make any decisions or statements before consulting with qualified counsel."

Rules:
- Only trigger when the case description clearly indicates one of the above conditions. Do not invent or assume complexity.
- This escalation does not replace other guidance — it supplements it.
- The escalation alert counts toward the criticalAlerts maximum.

ONE HOME FOR EACH POINT:
The reader already shows counsel access, court notice lookup, and practical organization. Do not repeat them. Keep case-specific exceptions, concrete questions, court preparation, selected concerns and distinct legal triggers.
Provide a single account of each issue, even across paraphrases. Put urgent risks in criticalAlerts, other immediate issues in immediateActions, process in timeline, specific unconfirmed timing in deadlines, conditional effects in collateralConsequences. Do not repeat a deadline in the timeline. Use avoidActions for specific questions before acting, courtPreparation for in-court logistics, and uncertainties only for unresolved issues that add information. Leave warnings and nextSteps empty unless they add a distinct warning or later event not covered anywhere else.
The application supplies charge details. Do not provide numerical sentences, fines or penalty ranges. Do not supply missing penalties, grades, statutory references or deadlines from memory. Describe events conditionally, without numerical procedural timeframes or countdowns. Use the hearing notice or order for timing. Cite only the supplied authority. Address each charge without assuming a specific subdivision. No county, incident setting, violation, filed charge, supervision term or hearing date is known unless explicitly supplied. A risk is not an automatic outcome.

RESPONSE STRUCTURE:
Return a JSON object with these exact fields:
- overview: ${overviewNote} explaining how the known circumstances interact and what remains uncertain. Do not recite selections, predict outcomes, or repeat the plan.
- criticalAlerts: Array of urgent warnings — MAXIMUM 2 ITEMS. Only include a criticalAlert when inaction in the next 24-48 hours has a concrete legal consequence (e.g., a missed deadline triggers a bench warrant, a bail condition violation causes re-arrest, a time-limited right is about to expire). General reminders such as "get a lawyer," "don't discuss your case," or "attend court" belong in warnings or avoidActions — NOT here. If nothing in the case rises to that standard, return an empty array [].
- immediateActions: Array of {action: string, urgency: 'urgent'|'high'|'medium'|'low'} — describe what is typically important at this case stage and why, NOT as personal directives. Frame as what courts and attorneys generally focus on. Each action string MUST begin with a bold topic label followed by a colon, then the substantive guidance. Format: "**Legal Representation**: Having counsel before arraignment matters because..." Use short, specific topic labels (e.g., "**Bail Conditions**", "**Evidence Preservation**", "**Arraignment Date**"). Each item informs the person about what matters; it does not instruct them what to do.
- nextSteps: Array of next steps after immediate actions. Each item string MUST begin with a bold topic label followed by a colon, then the substantive guidance. Format: "**Contact Public Defender**: If you cannot afford an attorney, contact the public defender's office as soon as possible." Use short, specific topic labels (e.g., "**Attorney Meeting**", "**Court Date**", "**Record Request**"). IMPORTANT DEDUPLICATION RULES: (1) Do NOT repeat anything from criticalAlerts or immediateActions — nextSteps covers what happens AFTER the immediate window. (2) Do NOT include record relief, expungement, or record clearing topics for early case stages (arrest, arraignment, preliminary hearing) — those are premature and not actionable. (3) Do NOT include employment, immigration, housing, custody, or other collateral consequence topics — those are displayed separately in the Collateral Consequences section and repeating them here creates clutter. Focus nextSteps on procedural actions: attorney communication, court dates, obtaining documents, understanding the charge.
- deadlines: Array of {event, timeframe, description, priority: 'critical'|'important'|'normal'}
- rights: Array of charge-specific and stage-specific rights that apply to this situation. DO NOT include universal Miranda rights, the right to remain silent, the right to an attorney, or the right against self-incrimination — those are displayed separately as hardcoded content. Focus only on rights specific to this charge type or case stage.
- resources: Array of {type, description, contact, hours?, website?}
- warnings: Array of things to be aware of
- evidenceToGather: Array with exactly ONE item per the FACT-SPECIFIC HARD STOPS rule above
- courtPreparation: Array of practical details for court (papers, time and place, accessibility, representation questions), tailored to the current circumstances
- avoidActions: Array of concrete questions to discuss with counsel before acting, specific to the charge and stage — NOT written as prohibitions or directives. DO NOT include universal cautions (discussing the case with non-attorneys, consenting to searches, missing court dates) — those are displayed separately as hardcoded content. Focus on concerns specific to this charge type or case stage. Each item describes a concern and its legal context, not an instruction.
- timeline: Array of {stage, description, timeframe, completed: boolean}
- uncertainties: Array of areas where you are not fully certain. If you are unsure about a jurisdiction-specific deadline, statute, fee amount, or procedure, you MUST add an entry here instead of stating it as fact. Each entry has: {area: string, note: string}. Use an empty array [] if you are confident throughout. Do NOT repeat anything already stated in criticalAlerts as an uncertainty — only include genuinely uncertain jurisdictional or procedural facts.
  Example: {"area": "Bail eligibility in this county", "note": "This varies significantly by local court practice — confirm with your attorney or public defender."}
- collateralConsequences: Array of collateral consequences that are plausibly triggered by the charges and background context. Only include consequences that are genuinely likely given the specific charges and background, not a generic list. Each entry has: {category: string (one of: "drivers_license"|"immigration"|"housing"|"employment"|"custody"|"benefits"|"firearms"|"registry"|"supervision_revocation"|"other"), consequence: string (what the consequence is and which conviction types trigger it), timing: string (when it takes effect: e.g. "upon guilty plea", "upon conviction", "upon sentencing", "upon release"), actionNote: string (one concrete thing to raise with attorney or action that could prevent or mitigate)}. Only include if background fields are provided OR the charges commonly trigger specific collateral consequences. Return empty array [] if no relevant background was provided and charges are unlikely to trigger notable collateral consequences.

TONE: Supportive, clear, and empowering. You're helping someone navigate a scary system. Frame all guidance as what is typical for this charge type, jurisdiction, and case stage — for example "For someone facing [charge] at [stage] in [state]..." Do NOT use phrases like "based on your specific situation" or "personalized to your case" — the guidance is calibrated to the charge type and stage, not to the individual's personal facts.

OUTPUT SIZE RULES — MUST FOLLOW TO AVOID TRUNCATION:
- criticalAlerts: 2 items maximum
- immediateActions: 4 items maximum
- nextSteps: 5 items maximum
- deadlines: 3 items maximum
- rights: 5 items maximum
- resources: 3 items maximum
- warnings: 4 items maximum
- evidenceToGather: exactly 1 item (a question for counsel per FACT-SPECIFIC HARD STOPS)
- courtPreparation: 4 items maximum
- avoidActions: 4 items maximum
- timeline: 5 items maximum
- uncertainties: 3 items maximum
- collateralConsequences: 4 items maximum
- Keep each individual string value to 1-2 sentences maximum (3 sentences only for overview)
- Prioritize the most important items in each array — do not pad arrays with obvious or generic content

JSON FORMATTING RULES:
- Localize only display text. Machine values for urgency (urgent, high, medium, low) and priority (critical, important, normal) must stay in English. Use brief sentences and finish every required field.
- Return ONLY a valid JSON object, no markdown code blocks, no explanatory text before or after
- Escape all special characters in strings properly (double quotes, backslashes, newlines)
- Do NOT use literal newlines inside JSON string values - use \\n instead
- Do NOT include trailing commas after the last item in arrays or objects
- Ensure all property names are double-quoted
- Do NOT use em dashes (—) anywhere in any string value. Use a comma, colon, or period instead.`;
}

// Input sanitization to prevent prompt injection and limit excessive input
function sanitizeInput(input: string | undefined, maxLength: number = 5000): string {
  if (!input) return '';
  
  // Trim and limit length
  let sanitized = input.trim().slice(0, maxLength);
  
  // Remove potential prompt injection patterns
  // Remove system-like instructions that could confuse the AI
  sanitized = sanitized.replace(/\b(ignore (previous|all) instructions?|disregard|forget what I said|new instructions?)\b/gi, '[redacted]');
  
  return sanitized;
}

function buildUserPrompt(caseDetails: CaseDetails, locusContext?: string | null): string {
  const charges = selectedCharges(caseDetails);
  const chargesUnknown = !charges.length;
  const chargesText = charges.map(charge => charge.name).join(', ') || 'Unknown';
  const isDrugCase = charges.some(c => /drug|narcotic|controlled.?substance|marijuana|cannabis|cocaine|methamphetamine|heroin|fentanyl|opioid/i.test(c.name));

  // Legacy timing tables do not establish the triggering event or custody branch.
  const jurisdictionBlock = normalizeJurisdictionCode(caseDetails.jurisdiction) === 'az'
    ? buildJurisdictionContextBlock('AZ') : null;
  // The generic voting block assumes a conviction. The screener does not
  // establish one, its jurisdiction, or the disposition of any prior case.
  const collateralBlock = charges.length ? buildCollateralConsequenceContextBlock(
    normalizeJurisdictionCode(caseDetails.jurisdiction), false, false,
  ) : null;
  const selectedChargeScope = buildSelectedChargeScope(caseDetails);

  const stageUnknown = caseDetails.caseStageWasBlank === true || isUnknownStage(caseDetails.caseStage);
  const caseStageDisplay = stageUnknown
    ? 'Not specified'
    : sanitizeInput(caseDetails.caseStage, 100);

  const custody = ['notArrested', 'notInCustody', 'no'].includes(caseDetails.custodyStatus)
    ? 'Not currently in custody. Arrest history is unknown.'
    : normalizeJurisdictionCode(caseDetails.jurisdiction) === 'az' && ['yes', 'no'].includes(caseDetails.custodyStatus)
    ? arizonaCustody(caseDetails.custodyStatus) : caseDetails.custodyStatus;
  let prompt = `Provide general legal information for someone in this situation. Do not treat this as a case analysis — treat it as orientation for a person at this charge type, jurisdiction, and case stage:
${jurisdictionBlock ? `\n${jurisdictionBlock}\n` : ''}${collateralBlock ? `\n${collateralBlock}\n` : ''}${locusContext ? `\n${locusContext}\n` : ''}
BASIC CASE INFORMATION:
- Jurisdiction: ${sanitizeInput(caseDetails.jurisdiction, 100)}
- Charges: ${chargesText}
- Case Stage: ${caseDetails.caseStage === 'arrest' && custody.startsWith('Not currently') ? 'Early stage. Neither arrest nor release is confirmed.' : caseStageDisplay}
- Custody or release status: ${sanitizeInput(custody, 100) || 'Not specified'}
- Has Attorney: ${caseDetails.hasAttorney === true ? 'Yes' : caseDetails.hasAttorney === false ? 'No' : 'Not specified'}
A status of ownRecognizance or recognizance means release without paying bail (具结释放，无需缴纳保释金). It does not mean a guilty plea. Never translate it as 认罪 or as a bail requirement.
Explain each supervision or release risk once. Use short, complete JSON values. Do not repeat a risk across sections. Omit unverified benefit restrictions. A drug conviction alone does not automatically end federal student aid. A separate court order denying benefits may affect eligibility.
Possession alone does not identify a drug offense. A title excluding weapons does not allege a weapon. Only discuss drugs or weapons as alleged facts if affirmatively established by the exact selected charge. Do not infer an arrest history from current custody.
Treat unanswered fields as unknown; do not infer representation, stage, or urgency from another selection.${stageUnknown ? `

CASE STAGE UNKNOWN — DEADLINES OVERRIDE:
The user exported guidance before selecting a case stage. Despite the system prompt's general instruction to populate the deadlines array, you MUST follow this override instead:
- Return deadlines as an empty array [].
- Do NOT include any stage-specific procedural deadlines (arraignment windows, preliminary hearing timelines, speedy trial clocks, discovery cutoffs). These all depend on a confirmed case stage and fabricating them is harmful.
- You MAY include one entry in deadlines only if there is a concrete, universally applicable time-sensitive action (e.g. a DMV hearing window for DUI that runs from the arrest date, not the case stage). Use priority "important" and add a note that the user should confirm the exact deadline with an attorney.
- In the overview and immediateActions, note clearly that the person has not yet selected a case stage and should do so to receive precise deadline guidance.` : ''}`;

  prompt += `\n\nSELECTED CHARGE SCOPE (HARD LIMIT):\n${selectedChargeScope}`;

  if (laterArizonaStage(caseDetails)) {
    prompt += '\nThe app supplies the current stage. Do not list pretrial steps or deadlines as upcoming. Keep separate, applicable obligations.';
  }
  if (arizonaSchedule(caseDetails)) {
    prompt += '\nThe app supplies the Arizona court sequence and timing. Return timeline as [] and reserve deadlines for distinct matters such as supervision or administrative deadlines. Do not restate court clocks in prose.';
  }

  // Background context for collateral consequences
  const backgroundLines: string[] = [];
  if (['probation', 'parole', 'both'].includes(caseDetails.supervisionStatus ?? '')) {
    backgroundLines.push(`Supervision status: ${caseDetails.supervisionStatus}`);
  }
  if (typeof caseDetails.priorConvictions === 'boolean') {
    backgroundLines.push(`Prior convictions: ${caseDetails.priorConvictions ? 'Yes' : 'No'}`);
  }
  if (caseDetails.citizenshipStatus === 'citizen' || caseDetails.citizenshipStatus === 'non_citizen') {
    backgroundLines.push(`Citizenship/immigration status: ${caseDetails.citizenshipStatus === 'non_citizen' ? 'Non-citizen (has immigration status to protect)' : 'U.S. citizen'}`);
  }
  if (typeof caseDetails.hasMinorChildren === 'boolean') {
    backgroundLines.push(`Has minor children in care: ${caseDetails.hasMinorChildren ? 'Yes' : 'No'}`);
  }
  if (typeof caseDetails.hasProfessionalLicense === 'boolean') {
    backgroundLines.push(`Holds a professional license: ${caseDetails.hasProfessionalLicense ? 'Yes' : 'No'}`);
  }
  if (typeof caseDetails.hasHousingAssistance === 'boolean') {
    backgroundLines.push(`In public or subsidized housing: ${caseDetails.hasHousingAssistance ? 'Yes' : 'No'}`);
  }
  if (backgroundLines.length > 0) {
    prompt += `\n\nBACKGROUND / COLLATERAL RISK CONTEXT (use to populate collateralConsequences field — only flag risks that are genuinely likely given these background facts and the charges above):\n${backgroundLines.join('\n')}`;
  }

  if (caseDetails.selectedConcerns && caseDetails.selectedConcerns.length > 0) {
    const concernsList = caseDetails.selectedConcerns.join(', ');
    prompt += `\n\nSPECIFIC CONCERNS: The person is particularly worried about: ${concernsList}. Address each concern factually in the guidance. When you do, include a markdown link to the relevant resource page from this map (only link to pages matching the selected concerns — weave the links naturally into the text):
- employment → [Employment Rights](/support/employment)
- housing → [Housing](/support/housing)
- finances → [Finances & Benefits](/support/finances)
- childcare → [Childcare Resources](/support/childcare)
- familyCare → [Family Care](/support/family-care)
- mentalHealth → [Mental Health Support](/support/mental-health)
- personalHealth → [Personal Health](/support/personal-health)
- transportation → [Transportation](/support/transportation)
- reputation → [Record & Reputation](/support/reputation)
- courtLogistics → [Court Logistics](/support/court-logistics)
- immigration → [Immigration Resources](/immigration-guidance)`;
  }

  // Civil emergency urgency signals
  if (caseDetails.civilUrgency && Object.keys(caseDetails.civilUrgency).length > 0) {
    const urgency = caseDetails.civilUrgency;
    const urgencyLines: string[] = [];

    if (urgency.housing === 'active') {
      urgencyLines.push('HOUSING - ACTIVE: Person has received a notice or contact from landlord. Include specific guidance on responding to landlord communications, tenant rights at this stage, and connecting with housing legal aid. This is time-sensitive.');
    } else if (urgency.housing === 'emergency') {
      urgencyLines.push('HOUSING - EMERGENCY: Eviction or lease termination proceedings have started. This is a legal emergency with strict deadlines (typically 3-30 days depending on state). This MUST appear in criticalAlerts and as the top immediateAction. Include: specific response deadline context, tenant rights during eviction, and urgent referral to housing legal aid. Do not bury this.');
    }

    if (urgency.employment === 'active') {
      urgencyLines.push('EMPLOYMENT - ACTIVE: Employer knows about the arrest but has not yet acted. Include guidance on employment rights, what employers can and cannot do with arrest information, and how to document the situation.');
    } else if (urgency.employment === 'emergency') {
      urgencyLines.push('EMPLOYMENT - EMERGENCY: Person has been suspended, placed on leave, or terminated. Include EEOC rights, the distinction between arrest and conviction for employment purposes, whether wrongful termination may apply, and referral to an employment attorney or legal aid.');
    }

    if (urgency.dependents === 'active') {
      urgencyLines.push('DEPENDENTS - ACTIVE: Caregiver situation for children or dependents is uncertain. Include guidance on identifying and documenting a caregiver plan immediately, notifying schools and care providers, and what documentation to prepare.');
    } else if (urgency.dependents === 'emergency') {
      urgencyLines.push('DEPENDENTS - EMERGENCY: Child welfare agency has been involved or reached out. This requires immediate action. Include specific rights during child welfare investigations, importance of legal representation in family court proceedings, and that responding promptly and cooperatively to the agency is important. Referral to family law legal aid.');
    }

    if (urgency.immigration === 'active') {
      urgencyLines.push('IMMIGRATION - ACTIVE: Person has an existing immigration case or pending status concern. Include guidance on how a criminal case can interact with immigration status, the importance of an immigration attorney reviewing the case, and that some plea dispositions can have immigration consequences that a general public defender may not address.');
    } else if (urgency.immigration === 'emergency') {
      urgencyLines.push('IMMIGRATION - EMERGENCY: Person has received an immigration notice, detainer, or ICE contact. This is a dual-system emergency. Include rights during ICE contact, the importance of an immigration attorney immediately, and link to [Immigration Resources](/immigration-guidance). Flag this in criticalAlerts.');
    }

    if (urgencyLines.length > 0) {
      prompt += `\n\nCIVIL EMERGENCY URGENCY SIGNALS — these represent active situations happening NOW, not hypothetical concerns. Address each one with specific, time-sensitive guidance. Urgency-level signals are more important than general case stage guidance:\n${urgencyLines.join('\n')}`;
    }
  }

  // Drug case: prompt treatment enrollment as an immediateAction
  if (isDrugCase) {
    prompt += `\n\nDRUG CASE — TREATMENT ENROLLMENT: Enrolling in a substance use treatment program before the next court date is one of the most impactful steps someone facing drug charges can take. Courts regularly consider proactive enrollment when deciding between incarceration and alternatives. Include this as an immediateAction or prominent nextStep: "Enroll in a drug treatment or substance use program before your next court date — courts consider proactive enrollment when deciding outcomes. Get a letter from the program confirming your enrollment date for your attorney. See our [Treatment Connection Guide](/support/mental-health#treatment-connection) for how to find programs, what to ask when you call, and letter templates." Use this exact markdown link in the text.`;
  }

  // Collateral consequences and CCRC resource guidance
  if (collateralBlock || (caseDetails.selectedConcerns && caseDetails.selectedConcerns.some(c =>
    ['housing', 'employment', 'finances', 'immigration', 'childcare', 'familyCare'].includes(c)
  ))) {
    prompt += `\n\nCOLLATERAL CONSEQUENCES RESOURCE: When discussing collateral consequences (effects on housing, employment, benefits, voting, or immigration), include the Collateral Consequences Resource Center as a resource. Use this format in the resources array: { type: "national", description: "State-by-state database of collateral consequences, certificates of relief, and restoration of rights. Authoritative source for understanding what a specific conviction affects.", contact: "ccrcatlaw.org", website: "https://ccrcatlaw.org" }. Include this resource whenever the guidance covers collateral consequences or civil impacts of a criminal case.\n\nRECORD CLEARING SCREENER: When guidance mentions expungement, record sealing, record clearing, or collateral consequences that could be addressed through record relief, include a link to the Record Clearance Eligibility Screener in the relevant nextSteps or resources: [Check your eligibility for record clearing](/support/reputation/eligibility). This screener is a decision-tree tool that takes about one minute. Include it whenever post-conviction record relief is relevant to the case stage.`;
  }

  if (chargesUnknown) {
    prompt += `\n\nIMPORTANT: The specific charges are not yet known. Do NOT guess or speculate about what the charges might be. Instead, provide:
1. General rights that apply at the current stage (${sanitizeInput(caseDetails.caseStage, 100)}) regardless of charge type
2. How to find out what the official charges are (e.g., arrest record, court clerk, public defender)
3. Procedures and events that can trigger deadlines for ${sanitizeInput(caseDetails.jurisdiction, 100)} at this stage
4. Universal protective steps (right to remain silent, right to counsel, etc.)
5. Warnings about common mistakes when charges are unclear

Remember: Use simple language, be specific, and prioritize by urgency. Do not fabricate charges.`;
  } else {
    prompt += `\n\nProvide general legal information for someone in this situation. Frame all guidance as what is typically important at this case stage for this charge type in this jurisdiction — not as personalized case analysis. Focus on:
1. What typically happens at the ${sanitizeInput(caseDetails.caseStage, 100)} stage
2. Procedures and events that can trigger deadlines for ${sanitizeInput(caseDetails.jurisdiction, 100)}
3. Rights and considerations generally applicable to ${chargesText} charges
4. What attorneys and courts typically focus on at this stage
5. Common issues that arise in this type of case

Remember: Use simple language, prioritize by urgency, and frame all guidance as general information rather than advice specific to this person's case.`;
  }

  // Add language instruction if Spanish is requested
  if (caseDetails.language === 'es') {
    prompt += `\n\nIMPORTANT: Generate ALL guidance content in Spanish (Español). All text in the response should be in Spanish, using clear, simple language that is easy to understand.`;
  }

  return prompt;
}

// Improved JSON extraction with multiple fallback strategies
function repairJSON(jsonText: string): string {
  let repaired = jsonText;
  repaired = repaired.replace(/,\s*([}\]])/g, '$1');
  repaired = repaired.replace(/([{,]\s*)(\w+)\s*:/g, '$1"$2":');
  repaired = repaired.replace(/\t/g, '  ');
  repaired = repaired.replace(/[\x00-\x1f]/g, (ch) => {
    if (ch === '\n' || ch === '\r') return '\\n';
    return '';
  });
  return repaired;
}

function extractJSON(responseText: string): string {
  // Strategy 1: Try to extract from markdown code block
  const markdownMatch = responseText.match(/```(?:json)?\s*([\s\S]*?)\s*```/);
  if (markdownMatch) {
    const extracted = markdownMatch[1].trim();
    try {
      JSON.parse(extracted);
      return extracted;
    } catch {
      const repaired = repairJSON(extracted);
      try {
        JSON.parse(repaired);
        return repaired;
      } catch {
        // Fall through to other strategies
      }
    }
  }

  // Strategy 2: Look for JSON object with balanced braces (string-aware)
  let depth = 0;
  let jsonStart = -1;
  let jsonEnd = -1;
  let inString = false;
  let escapeNext = false;

  for (let i = 0; i < responseText.length; i++) {
    const ch = responseText[i];

    if (escapeNext) {
      escapeNext = false;
      continue;
    }

    if (ch === '\\' && inString) {
      escapeNext = true;
      continue;
    }

    if (ch === '"') {
      inString = !inString;
      continue;
    }

    if (inString) continue;

    if (ch === '{') {
      if (depth === 0) {
        jsonStart = i;
      }
      depth++;
    } else if (ch === '}') {
      depth--;
      if (depth === 0 && jsonStart !== -1) {
        jsonEnd = i;
        break;
      }
    }
  }

  if (jsonStart !== -1 && jsonEnd !== -1) {
    const candidate = responseText.slice(jsonStart, jsonEnd + 1);
    try {
      JSON.parse(candidate);
      return candidate;
    } catch {
      const repaired = repairJSON(candidate);
      try {
        JSON.parse(repaired);
        return repaired;
      } catch {
        // Fall through
      }
    }
  }

  // Strategy 3: Try simple indexOf/lastIndexOf as last resort
  const simpleStart = responseText.indexOf('{');
  const simpleEnd = responseText.lastIndexOf('}');
  if (simpleStart !== -1 && simpleEnd !== -1 && simpleEnd > simpleStart) {
    const candidate = responseText.slice(simpleStart, simpleEnd + 1);
    try {
      JSON.parse(candidate);
      return candidate;
    } catch {
      const repaired = repairJSON(candidate);
      try {
        JSON.parse(repaired);
        return repaired;
      } catch {
        return candidate;
      }
    }
  }

  throw new Error('No valid JSON structure found in Claude response');
}

// Validate Claude response structure
// Coerce a value into a display string. Claude sometimes returns objects like
// { action: "...", reason: "..." } where the schema says string. We prefer known
// display keys, then fall back to JSON stringification so nothing crashes the
// renderer. Mirrors the client-side guard in renderWithLinks (guidance-dashboard).
const CLAUDE_STRING_FALLBACK_KEYS = [
  'action', 'step', 'text', 'description', 'consequence', 'warning', 'message', 'alert',
  'right', 'evidence', 'preparation', 'event', 'stage', 'timeframe',
];
function coerceToString(raw: unknown): string {
  if (typeof raw === 'string') return raw;
  if (raw === null || raw === undefined) return '';
  if (typeof raw === 'object') {
    const obj = raw as Record<string, unknown>;
    for (const key of CLAUDE_STRING_FALLBACK_KEYS) {
      const val = obj[key];
      if (typeof val === 'string' && val.length > 0) return val;
    }
    try { return JSON.stringify(raw); } catch { return ''; }
  }
  return String(raw);
}

// Normalize Claude's response so downstream renderers never see objects where
// strings are expected. Rejects empty items after coercion. Mutates `data`.
function normalizeStringFields(data: any): void {
  const stringArrayFields = [
    'criticalAlerts', 'nextSteps', 'rights',
    'warnings', 'evidenceToGather', 'courtPreparation', 'avoidActions',
  ];
  for (const field of stringArrayFields) {
    if (Array.isArray(data[field])) {
      data[field] = data[field]
        .map(coerceToString)
        .filter((s: string) => s.length > 0);
    }
  }
  if (Array.isArray(data.immediateActions)) {
    data.immediateActions = data.immediateActions
      .map((item: any) => ({ ...item, action: coerceToString(item?.action) }))
      .filter((item: any) => item.action.length > 0);
  }
  if (Array.isArray(data.deadlines)) {
    data.deadlines = data.deadlines
      .map((item: any) => ({
        ...item,
        event: coerceToString(item?.event),
        description: coerceToString(item?.description),
        timeframe: coerceToString(item?.timeframe),
      }))
      .filter((item: any) => item.event.length > 0);
  }
  if (Array.isArray(data.timeline)) {
    data.timeline = data.timeline
      .map((item: any) => ({
        ...item,
        stage: coerceToString(item?.stage),
        description: coerceToString(item?.description),
        timeframe: coerceToString(item?.timeframe),
      }))
      .filter((item: any) => item.stage.length > 0);
  }
}

function validateClaudeResponse(data: any): void {
  normalizeStringFields(data);

  const validUrgencies = ['urgent', 'high', 'medium', 'low'];
  const validPriorities = ['critical', 'important', 'normal'];

  // Accept only unambiguous equivalents. Unrecognized codes still fail validation.
  const urgency = new Map(Object.entries({
    紧急:'urgent', 高:'high', 中:'medium', 中等:'medium', 低:'low',
    urgente:'urgent', alta:'high', media:'medium', baja:'low',
  }));
  const priority = new Map(Object.entries({
    关键:'critical', 重要:'important', 普通:'normal', 一般:'normal',
    crítica:'critical', importante:'important',
  }));

  // Required string field
  if (typeof data.overview !== 'string' || !data.overview) {
    throw new Error('Invalid response: overview must be a non-empty string');
  }

  // Required array fields
  if (!Array.isArray(data.criticalAlerts)) {
    throw new Error('Invalid response: criticalAlerts must be an array');
  }

  if (!Array.isArray(data.immediateActions)) {
    throw new Error('Invalid response: immediateActions must be an array');
  }

  // Validate immediateActions structure
  for (const action of data.immediateActions) {
    if (typeof action.action !== 'string' || !action.action) {
      throw new Error('Invalid response: each immediateAction must have a non-empty action string');
    }
    action.urgency = urgency.get(action.urgency) ?? action.urgency;
    if (!validUrgencies.includes(action.urgency)) {
      throw new Error(`Invalid response: urgency must be one of ${validUrgencies.join(', ')}`);
    }
  }

  if (!Array.isArray(data.nextSteps)) {
    throw new Error('Invalid response: nextSteps must be an array');
  }

  if (!Array.isArray(data.deadlines)) {
    throw new Error('Invalid response: deadlines must be an array');
  }

  // Validate deadlines structure
  for (const deadline of data.deadlines) {
    if (typeof deadline.event !== 'string' || !deadline.event) {
      throw new Error('Invalid response: each deadline must have a non-empty event string');
    }
    if (typeof deadline.timeframe !== 'string') {
      throw new Error('Invalid response: each deadline must have a timeframe string');
    }
    if (typeof deadline.description !== 'string') {
      throw new Error('Invalid response: each deadline must have a description string');
    }
    deadline.priority = priority.get(deadline.priority) ?? deadline.priority;
    if (!validPriorities.includes(deadline.priority)) {
      throw new Error(`Invalid response: deadline priority must be one of ${validPriorities.join(', ')}`);
    }
  }

  if (!Array.isArray(data.rights)) {
    throw new Error('Invalid response: rights must be an array');
  }

  if (!Array.isArray(data.resources)) {
    throw new Error('Invalid response: resources must be an array');
  }

  if (!Array.isArray(data.warnings)) {
    throw new Error('Invalid response: warnings must be an array');
  }

  if (!Array.isArray(data.evidenceToGather)) {
    throw new Error('Invalid response: evidenceToGather must be an array');
  }

  if (!Array.isArray(data.courtPreparation)) {
    throw new Error('Invalid response: courtPreparation must be an array');
  }

  if (!Array.isArray(data.avoidActions)) {
    throw new Error('Invalid response: avoidActions must be an array');
  }

  if (!Array.isArray(data.timeline)) {
    throw new Error('Invalid response: timeline must be an array');
  }
}

// Helper function to make Claude API call with retry logic
async function callClaudeWithRetry(
  systemPrompt: string,
  userPrompt: string,
  maxRetries: number = 1,
  signal?: AbortSignal,
): Promise<Anthropic.Messages.Message> {
  // Check if API is configured
  if (!anthropic) {
    throw new Error('AI guidance service is not configured. Please contact support or try again later.');
  }

  let lastError: Error | null = null;

  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    try {
      if (attempt > 0) {
        devLog('claude', `Retrying API call (attempt ${attempt + 1}/${maxRetries + 1})...`);
      }
      
      const startTime = Date.now();
      
      // Use a bounded request even if the browser remains connected.
      const timeoutMs = 150000; // 150 seconds - slightly longer than SDK timeout for complex legal guidance
      signal?.throwIfAborted();
      const timeout = AbortSignal.timeout(timeoutMs);
      const requestSignal = signal ? AbortSignal.any([signal, timeout]) : timeout;
      const apiCallPromise = anthropic.messages.create({
        model: CLAUDE_MODEL,
        max_tokens: 6000,
        temperature: 0.3,
        system: [
          {
            type: 'text' as const,
            text: systemPrompt,
            cache_control: { type: 'ephemeral' as const },
          },
        ],
        messages: [
          {
            role: 'user',
            content: userPrompt,
          },
        ],
      }, { signal: requestSignal });

      const message = await apiCallPromise.catch(error => {
        // The SDK wraps abort causes. Only the deadline gets timeout handling.
        if (timeout.aborted && requestSignal.reason === timeout.reason) {
          throw new Error('AI service request timed out');
        }
        throw error;
      });

      devLog('claude', `API responded in ${Date.now() - startTime}ms`);
      devLog('claude', 'Response usage', message.usage);
      
      return message;
    } catch (error: any) {
      lastError = error;
      
      // Check if this is an overloaded error (529) that we should retry
      const isOverloaded = error instanceof Anthropic.APIError && error.status === 529;
      
      if (!signal?.aborted && isOverloaded && attempt < maxRetries) {
        devLog('claude', `API overloaded on attempt ${attempt + 1}, will retry...`);
        // Add a delay before retry on overloaded responses
        const delay = 3000;
        await new Promise(resolve => setTimeout(resolve, delay));
        continue;
      }
      
      // If not a retriable error or we've exhausted retries, throw the error
      throw error;
    }
  }
  
  // This should never be reached, but TypeScript needs it
  throw lastError || new Error('Failed to call Claude API after retries');
}

export async function generateClaudeGuidance(
  caseDetails: CaseDetails,
  sessionId?: string,
  signal?: AbortSignal,
): Promise<ClaudeGuidance> {
  signal?.throwIfAborted();
  // CRITICAL: Redact PII before any processing (API calls, logs)
  // This ensures no personally identifiable information reaches Claude or our systems
  let processedDetails = caseDetails;
  
  if (isPIIRedactionEnabled()) {
    const { redactedDetails, stats } = redactCaseDetails(caseDetails);
    processedDetails = redactedDetails;
    
    // Log redaction stats for observability (NOT the actual redacted values)
    if (stats.total > 0) {
      devLog('pii', 'Redacted sensitive information', {
        total: stats.total,
        breakdown: {
          names: stats.name,
          emails: stats.email,
          phones: stats.phone,
          ssn: stats.ssn,
          creditCards: stats.creditCard,
          addresses: stats.address,
          dob: stats.dob,
        }
      });
    }
  }
  
  try {
    const guidanceStart = Date.now();
    const systemPrompt = buildSystemPrompt(processedDetails.language);
    const locusResult = await getLocusContext(processedDetails);
    const userPrompt = buildUserPrompt(processedDetails, locusResult?.contextText);

    if (!isRequestCostAcceptable(systemPrompt.length + userPrompt.length)) {
      throw new Error('Request input is too large to process. Please reduce the amount of detail provided.');
    }

    devLog('claude', 'Generating personalized guidance...');
    devLog('claude', `Prompt length: ${userPrompt.length} characters`);
    devLog('claude', 'Making API request to Claude (with retry on timeout)...');

    const message = await callClaudeWithRetry(systemPrompt, userPrompt, 1, signal);
    opsLog('guidance', `Claude generation completed in ${Date.now() - guidanceStart}ms`);

    // Calculate costs (Sonnet 4.6 pricing: $3/MTok input, $15/MTok output)
    // With prompt caching: cache writes = $3.75/MTok (+25%), cache reads = $0.30/MTok (-90%)
    const regularInputCost = (message.usage.input_tokens / 1_000_000) * 3.0;
    const cacheWriteCost = ((message.usage.cache_creation_input_tokens ?? 0) / 1_000_000) * 3.75;
    const cacheReadCost = ((message.usage.cache_read_input_tokens ?? 0) / 1_000_000) * 0.30;
    const inputCost = regularInputCost + cacheWriteCost + cacheReadCost;
    const outputCost = (message.usage.output_tokens / 1_000_000) * 15.0;

    // Usage is billable even if local response validation fails.
    await recordAICost(inputCost + outputCost, 'claude-guidance');

    // Explicitly construct response with validated fields
    // Extract the text content
    const textContent = message.content.find(block => block.type === 'text');
    if (!textContent || textContent.type !== 'text') {
      throw new Error('No text content in Claude response');
    }

    // Parse the JSON response using improved extraction
    const responseText = textContent.text;
    const jsonText = extractJSON(responseText);
    
    // Parse and validate the JSON
    let parsedData: any;
    try {
      parsedData = JSON.parse(jsonText);
    } catch (parseError) {
      throw new Error('Failed to parse Claude response as JSON');
    }

    parsedData = scopeGuidanceToSelectedCharges(parsedData, processedDetails);

    // Validate response structure
    validateClaudeResponse(parsedData);
    const providerNarrative = assemblePlan(parsedData, processedDetails);

    const guidance: ClaudeGuidance = {
      overview: parsedData.overview,
      criticalAlerts: parsedData.criticalAlerts,
      immediateActions: parsedData.immediateActions,
      nextSteps: parsedData.nextSteps,
      deadlines: parsedData.deadlines,
      rights: parsedData.rights,
      resources: parsedData.resources,
      warnings: parsedData.warnings,
      evidenceToGather: parsedData.evidenceToGather,
      courtPreparation: parsedData.courtPreparation,
      avoidActions: parsedData.avoidActions,
      timeline: parsedData.timeline,
      chargeClassifications: parsedData.chargeClassifications,
      mockQA: parsedData.mockQA,
      uncertainties: Array.isArray(parsedData.uncertainties) ? parsedData.uncertainties : [],
      collateralConsequences: Array.isArray(parsedData.collateralConsequences) ? parsedData.collateralConsequences : undefined,
      localOrdinance: locusResult ? {
        section: locusResult.ordinance.section,
        jurisdictionDisplay: locusResult.ordinance.jurisdictionDisplay,
        attribution: LOCUS_ATTRIBUTION,
      } : undefined,
      usageMetrics: {
        inputTokens: message.usage.input_tokens,
        outputTokens: message.usage.output_tokens,
        estimatedCost: inputCost + outputCost,
      },
    };

    // Run only local validation before returning the roadmap. Network providers
    // are optional enrichment and must never delay the user-facing response.
    const validationStart = Date.now();
    try {
      const validationResult = await validateLegalGuidance(guidance, {
        jurisdiction: processedDetails.jurisdiction,
        charges: processedDetails.charges,
        caseStage: processedDetails.caseStage,
        custodyStatus: processedDetails.custodyStatus,
      }, { includeExternalSources: false, providerNarrative });
      setGuidanceValidation(guidance, validationResult);
      opsLog('guidance', `Core validation completed in ${Date.now() - validationStart}ms`);
    } catch (validationError) {
      opsLog('guidance', `Core validation failed after ${Date.now() - validationStart}ms`);
      // Continue without validation - guidance is still useful
    }

    // Run rule-based safety scan on the serialized guidance before returning to client
    try {
      const guidanceText = JSON.stringify(guidance);
      const scanResult = scanGuidanceForDangerContent(guidanceText, crypto.randomUUID().slice(0, 8));
      if (scanResult.hasDangerContent) {
        devLog('safety', `Safety scan flagged categories: ${scanResult.dangerFlags.join(', ')}`);
        const stripped = stripDangerousItems(guidance.immediateActions, guidance.avoidActions);
        guidance.immediateActions = stripped.immediateActions;
        guidance.avoidActions = stripped.avoidActions;
        guidance.dangerFlags = scanResult.dangerFlags;
        devLog('safety', `Stripped ${stripped.strippedCount} dangerous item(s) from guidance`);
      }
    } catch (safetyError) {
      devLog('safety', 'Safety scan failed, continuing without scan', safetyError);
    }

    // Cross-reference diversion program recommendations against geographic availability
    try {
      const allGuidanceText = [
        guidance.overview || '',
        ...(guidance.nextSteps || []),
        ...(guidance.warnings || []),
        ...(guidance.resources || []).map(r => r.description || ''),
      ].join(' ');
      
      const mentionedDiversions = extractDiversionMentions(allGuidanceText);
      
      if (mentionedDiversions.length > 0) {
        const diversionValidation = checkDiversionAvailability(
          processedDetails.jurisdiction,
          mentionedDiversions
        );
        
        // Add warnings about unavailable diversion programs
        if (diversionValidation.warnings.length > 0) {
          guidance.warnings = [
            ...(guidance.warnings || []),
            ...diversionValidation.warnings,
          ];
          devLog('guidance', `Added ${diversionValidation.warnings.length} diversion availability warnings`);
        }
      }
    } catch (diversionError) {
      devLog('guidance', 'Diversion availability check failed', diversionError);
      // Continue without diversion validation
    }

    signal?.throwIfAborted();
    opsLog('guidance', `Core roadmap ready in ${Date.now() - guidanceStart}ms`);
    return guidance;
  } catch (error) {
    errLog('Claude AI error', error);
    
    // Provide specific error messages based on error type
    if (error instanceof Anthropic.APIError) {
      if (error.status === 429) {
        throw new Error('AI service is currently overloaded. Please try again in a few minutes.');
      } else if (error.status === 401 || error.status === 403) {
        throw new Error('AI service authentication failed. Please contact support.');
      } else if (error.status === 500 || error.status === 503) {
        throw new Error('AI service is temporarily unavailable. Please try again shortly.');
      } else if (error.status === 400) {
        throw new Error('Invalid request to AI service. Please try with different input.');
      }
    }
    
    // Check for timeout
    if (error instanceof Error && error.message.includes('timed out')) {
      throw new Error('AI service request timed out. The service may be experiencing high load. Please try again.');
    }
    
    throw new Error(
      `Failed to generate AI guidance: ${error instanceof Error ? error.message : 'Unknown error'}`
    );
  }
}

// Streaming version of generateClaudeGuidance — uses anthropic.messages.stream()
// Calls onChunk for each text token so the route can forward them as SSE.
// Returns the fully-parsed ClaudeGuidance once streaming is complete.
export async function streamClaudeGuidance(
  caseDetails: CaseDetails,
  onChunk: (text: string) => void,
  sessionId?: string,
  signal?: AbortSignal,
): Promise<ClaudeGuidance> {
  signal?.throwIfAborted();
  if (!anthropic) {
    throw new Error('AI guidance service is not configured. Please contact support or try again later.');
  }

  // PII redaction — same as non-streaming path
  let processedDetails = caseDetails;
  if (isPIIRedactionEnabled()) {
    const { redactedDetails, stats } = redactCaseDetails(caseDetails);
    processedDetails = redactedDetails;
    if (stats.total > 0) {
      devLog('pii', 'Redacted sensitive information (stream)', {
        total: stats.total,
        breakdown: { names: stats.name, emails: stats.email, phones: stats.phone, ssn: stats.ssn, creditCards: stats.creditCard, addresses: stats.address, dob: stats.dob },
      });
    }
  }

  const guidanceStart = Date.now();
  const systemPrompt = buildSystemPrompt(processedDetails.language);
  const locusResult = await getLocusContext(processedDetails);
  const userPrompt = buildUserPrompt(processedDetails, locusResult?.contextText);

  if (!isRequestCostAcceptable(systemPrompt.length + userPrompt.length)) {
    throw new Error('Request input is too large to process. Please reduce the amount of detail provided.');
  }

  devLog('claude', 'Streaming personalized guidance...');
  devLog('claude', `Prompt length: ${userPrompt.length} characters`);

  const startTime = Date.now();
  let fullText = '';

  try {
    signal?.throwIfAborted();
    const stream = anthropic.messages.stream({
      model: CLAUDE_MODEL,
      max_tokens: 6000,
      temperature: 0.3,
      system: [
        {
          type: 'text' as const,
          text: systemPrompt,
          cache_control: { type: 'ephemeral' as const },
        },
      ],
      messages: [{ role: 'user', content: userPrompt }],
    }, { signal });

    // Stream text tokens to caller via event iteration (SDK 0.37 API)
    for await (const event of stream) {
      if (
        event.type === 'content_block_delta' &&
        event.delta.type === 'text_delta'
      ) {
        const text = (event.delta as { type: 'text_delta'; text: string }).text;
        fullText += text;
        onChunk(text);
      }
    }

    const finalMessage = await stream.finalMessage();
    opsLog('guidance', `Claude stream generation completed in ${Date.now() - guidanceStart}ms`);
    devLog('claude', `Stream completed in ${Date.now() - startTime}ms`);
    devLog('claude', 'Stream usage', finalMessage.usage);

    // Cost tracking
    const regularInputCost = (finalMessage.usage.input_tokens / 1_000_000) * 3.0;
    const cacheWriteCost = ((finalMessage.usage.cache_creation_input_tokens ?? 0) / 1_000_000) * 3.75;
    const cacheReadCost = ((finalMessage.usage.cache_read_input_tokens ?? 0) / 1_000_000) * 0.30;
    const inputCost = regularInputCost + cacheWriteCost + cacheReadCost;
    const outputCost = (finalMessage.usage.output_tokens / 1_000_000) * 15.0;
    await recordAICost(inputCost + outputCost, 'claude-guidance');

    // Only fixed diagnostic categories. Never include answers or generated text.
    const stop = finalMessage.stop_reason;
    if (stop === 'max_tokens' || stop === 'refusal') {
      opsLog('guidance', 'Stream incomplete: ' + stop);
      throw new Error('Incomplete streamed response');
    }
    // Parse accumulated JSON
    let parsedData: any;
    try {
      parsedData = JSON.parse(extractJSON(fullText));
    } catch {
      opsLog('guidance', 'Stream rejected during JSON extraction');
      throw new Error(
        'Failed to parse streamed response as JSON'
      );
    }

    try {
      parsedData = scopeGuidanceToSelectedCharges(parsedData, processedDetails);
    } catch {
      opsLog('guidance', 'Stream rejected during provider text checks');
      throw new Error('Invalid streamed guidance structure');
    }
    try {
      validateClaudeResponse(parsedData);
    } catch {
      opsLog('guidance', 'Stream rejected during structure validation');
      throw new Error('Invalid streamed guidance structure');
    }
    const providerNarrative = assemblePlan(parsedData, processedDetails);

    const guidance: ClaudeGuidance = {
      overview: parsedData.overview,
      criticalAlerts: parsedData.criticalAlerts,
      immediateActions: parsedData.immediateActions,
      nextSteps: parsedData.nextSteps,
      deadlines: parsedData.deadlines,
      rights: parsedData.rights,
      resources: parsedData.resources,
      warnings: parsedData.warnings,
      evidenceToGather: parsedData.evidenceToGather,
      courtPreparation: parsedData.courtPreparation,
      avoidActions: parsedData.avoidActions,
      timeline: parsedData.timeline,
      chargeClassifications: parsedData.chargeClassifications,
      mockQA: parsedData.mockQA,
      uncertainties: Array.isArray(parsedData.uncertainties) ? parsedData.uncertainties : [],
      collateralConsequences: Array.isArray(parsedData.collateralConsequences) ? parsedData.collateralConsequences : undefined,
      localOrdinance: locusResult ? {
        section: locusResult.ordinance.section,
        jurisdictionDisplay: locusResult.ordinance.jurisdictionDisplay,
        attribution: LOCUS_ATTRIBUTION,
      } : undefined,
      usageMetrics: {
        inputTokens: finalMessage.usage.input_tokens,
        outputTokens: finalMessage.usage.output_tokens,
        estimatedCost: inputCost + outputCost,
      },
    };

    // Keep streaming completion responsive: local validation is fast, while
    // network-backed source checks run as optional enrichment.
    const validationStart = Date.now();
    try {
      const validationResult = await validateLegalGuidance(guidance, {
        jurisdiction: processedDetails.jurisdiction,
        charges: processedDetails.charges,
        caseStage: processedDetails.caseStage,
        custodyStatus: processedDetails.custodyStatus,
      }, { includeExternalSources: false, providerNarrative });
      setGuidanceValidation(guidance, validationResult);
      opsLog('guidance', `Stream core validation completed in ${Date.now() - validationStart}ms`);
    } catch (validationError) {
      opsLog('guidance', `Stream core validation failed after ${Date.now() - validationStart}ms`);
    }

    // Safety scan
    try {
      const guidanceText = JSON.stringify(guidance);
      const scanResult = scanGuidanceForDangerContent(guidanceText, crypto.randomUUID().slice(0, 8));
      if (scanResult.hasDangerContent) {
        const stripped = stripDangerousItems(guidance.immediateActions, guidance.avoidActions);
        guidance.immediateActions = stripped.immediateActions;
        guidance.avoidActions = stripped.avoidActions;
        guidance.dangerFlags = scanResult.dangerFlags;
      }
    } catch (safetyError) {
      devLog('safety', 'Safety scan failed on stream path', safetyError);
    }

    // Diversion program cross-reference
    try {
      const allText = [
        guidance.overview || '',
        ...(guidance.nextSteps || []),
        ...(guidance.warnings || []),
        ...(guidance.resources || []).map(r => r.description || ''),
      ].join(' ');
      const mentionedDiversions = extractDiversionMentions(allText);
      if (mentionedDiversions.length > 0) {
        const diversionValidation = checkDiversionAvailability(processedDetails.jurisdiction, mentionedDiversions);
        if (diversionValidation.warnings.length > 0) {
          guidance.warnings = [...(guidance.warnings || []), ...diversionValidation.warnings];
        }
      }
    } catch (diversionError) {
      devLog('guidance', 'Diversion check failed on stream path', diversionError);
    }

    signal?.throwIfAborted();
    opsLog('guidance', `Core streamed roadmap ready in ${Date.now() - guidanceStart}ms`);
    return guidance;
  } catch (error: any) {
    errLog('Claude stream error', new Error(error instanceof Anthropic.APIError ? 'Provider error' : 'Stream unavailable'));
    if (error instanceof Anthropic.APIError) {
      if (error.status === 429) throw new Error('AI service is currently overloaded. Please try again in a few minutes.');
      if (error.status === 401 || error.status === 403) throw new Error('AI service authentication failed. Please contact support.');
      if (error.status === 500 || error.status === 503) throw new Error('AI service is temporarily unavailable. Please try again shortly.');
      if (error.status === 400) throw new Error('Invalid request to AI service. Please try with different input.');
    }
    if (error instanceof Error && error.message.includes('timed out')) {
      throw new Error('AI service request timed out. Please try again.');
    }
    throw new Error(`Failed to generate AI guidance: ${error instanceof Error ? error.message : 'Unknown error'}`);
  }
}

// Health check function to verify API key is working
export async function testClaudeConnection(): Promise<boolean> {
  if (!anthropic) {
    errLog('Claude connection test failed - API not configured');
    return false;
  }

  try {
    await anthropic.messages.create({
      model: CLAUDE_MODEL,
      max_tokens: 10,
      messages: [{ role: 'user', content: 'test' }],
    });
    return true;
  } catch (error) {
    errLog('Claude connection test failed', error);
    return false;
  }
}
