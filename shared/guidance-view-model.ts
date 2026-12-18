import { needsDegreeReselection } from './guidance-fact-policy';
import { needsArizonaReselection } from './arizona-assault';
import { requiresNewYorkReselection } from "./new-york-placeholder-hold";
import { answeredBoolean } from "./guidance-answers";
/**
 * The portable case-plan contract.  Every surface that shows a case plan
 * (roadmap, chat, PDF, and browser print) receives this normalized shape.
 * Keep generation-specific prompt details outside this file.
 */
import type { CriminalCharge } from "./criminal-charges";

export type GuidanceSectionId =
  | 'criticalAlerts' | 'overview' | 'charges' | 'immediateActions' | 'timeline'
  | 'deadlines' | 'rights' | 'nextSteps' | 'evidenceToGather' | 'warnings'
  | 'courtPreparation' | 'avoidActions' | 'collateralConsequences'
  | 'mockQA' | 'uncertainties' | 'resources';

export const GUIDANCE_SECTION_ORDER: readonly GuidanceSectionId[] = [
  'overview', 'criticalAlerts', 'immediateActions', 'nextSteps', 'timeline', 'deadlines',
  'avoidActions', 'evidenceToGather', 'warnings', 'courtPreparation', 'charges', 'rights',
  'collateralConsequences', 'mockQA',
  'uncertainties', 'resources',
] as const;

export const GUIDANCE_SURFACE_TREATMENT: Record<GuidanceSectionId, {
  dashboard: 'shown'; chat: 'shown' | 'linked'; pdf: 'shown'; print: 'shown';
}> = Object.fromEntries(GUIDANCE_SECTION_ORDER.map((section) => [section, {
  dashboard: 'shown', chat: 'shown', pdf: 'shown', print: 'shown',
}])) as Record<GuidanceSectionId, { dashboard: 'shown'; chat: 'shown' | 'linked'; pdf: 'shown'; print: 'shown' }>;

/**
 * Presentation is assigned by an action's author or source boundary, never
 * inferred from its prose. Legal-information items stay readable but are not
 * presented as user-specific, completable instructions.
 */
export type ImmediateActionTreatment = 'practical' | 'legal-information';
export interface ImmediateAction {
  action: string;
  urgency: 'urgent' | 'high' | 'medium' | 'low';
  treatment?: ImmediateActionTreatment;
}
export type PracticalStarterStepId = 'organize' | 'calendar' | 'everydaySupport';
export type PracticalSupportLinkKind = 'legalHelp' | 'court' | 'lifeSupport';
export interface PracticalSupportLink {
  kind: PracticalSupportLinkKind;
  href: string;
}

/**
 * These IDs, rather than localized prose, travel with every normalized plan.
 * Each surface renders the same practical actions in the user's language.
 */
export const DEFAULT_PRACTICAL_STARTER_STEPS: readonly PracticalStarterStepId[] = [
  'organize',
  'calendar',
  'everydaySupport',
] as const;
export const DEFAULT_PRACTICAL_SUPPORT_LINKS: readonly PracticalSupportLink[] = [
  { kind: 'legalHelp', href: '/resources' },
  { kind: 'court', href: '/court-locator' },
  { kind: 'lifeSupport', href: '/support' },
] as const;
export interface GuidanceDeadline { event: string; timeframe: string; description: string; priority: 'critical' | 'important' | 'normal'; daysFromNow?: number; isEstimate?: boolean; }
export interface GuidanceTimelineItem { stage: string; description: string; timeframe: string; completed: boolean; isEstimate?: boolean; }
export interface GuidanceResource { type: string; description: string; contact: string; hours?: string; website?: string; }
export interface CollateralConsequence { category: string; consequence: string; timing: string; actionNote: string; }
export interface MockQAItem { question: string; suggestedResponse: string; explanation: string; category?: 'identity' | 'charges' | 'circumstances' | 'plea' | 'procedural' | 'general'; }
export interface GuidanceUncertainty { area: string; note: string; }

export interface GuidanceViewModel {
  arizonaReselectionRequired?: true;
  degreeReselectionRequired?: true;
  newYorkReselectionRequired?: true;
  sessionId: string;
  generatedAt?: string;
  overview: string;
  criticalAlerts: string[];
  immediateActions: ImmediateAction[];
  practicalStarterSteps: PracticalStarterStepId[];
  practicalSupportLinks: PracticalSupportLink[];
  nextSteps: string[];
  deadlines: GuidanceDeadline[];
  rights: string[];
  /** Legacy API alias retained for previously saved sessions. Renderers use rights. */
  rightsReminders: string[];
  resources: GuidanceResource[];
  warnings: string[];
  evidenceToGather: string[];
  courtPreparation: string[];
  avoidActions: string[];
  timeline: GuidanceTimelineItem[];
  chargeClassifications: Array<{
    id?: string;
    name: string;
    classification: string;
    categories?: CriminalCharge["categories"];
    code: string;
    verifiedCitation?: string | null;
  }>;
  mockQA: MockQAItem[];
  collateralConsequences: CollateralConsequence[];
  uncertainties: GuidanceUncertainty[];
  caseData: { jurisdiction: string; charges: string; caseStage: string; custodyStatus: string; hasAttorney: boolean | null; selectedConcerns?: string[] };
  // Retain optional renderer metadata without allowing the core plan to drift.
  validation?: {
    confidenceScore: number;
    isValid: boolean;
    summary: string;
    checksPerformed: number;
    checksPassed: number;
    issues: Array<{ type: string; severity: 'error' | 'warning' | 'info'; message: string; suggestion?: string }>;
    tiers?: Record<string, { name: string; score: number; checksPerformed: number; checksPassed: number; issues: Array<{ type: string; severity: 'error' | 'warning' | 'info'; message: string }> }>;
    precedents?: Array<{ id: string; caseName: string; citation: string; court: string; courtLevel: 'supreme' | 'appellate' | 'trial' | 'unknown'; jurisdiction: string; dateFiled: string; relevanceScore: number; matchedChargeCategories: string[]; excerpt?: string; url?: string; absoluteUrl?: string }>;
    sourceEnrichment?: {
      status: 'pending' | 'complete' | 'unavailable';
      providers: string[];
      providerStatuses?: Record<string, 'available' | 'unavailable' | 'not_run'>;
      message: string;
    };
  };
  dangerFlags?: string[];
  localOrdinance?: any;
  generatedBy?: string;
  usageMetrics?: unknown;
}

const strings = (value: unknown): string[] => Array.isArray(value) ? value.filter((item): item is string => typeof item === 'string') : [];
const items = <T>(value: unknown): T[] => Array.isArray(value) ? value as T[] : [];

function sameText(left: string, right: string): boolean {
  const normalize = (value: string) => value.trim().replace(/\s+/g, ' ');
  return normalize(left) === normalize(right);
}

function uniqueStrings(values: string[]): string[] {
  const result: string[] = [];
  for (const value of values) {
    if (!value.trim()) continue;
    if (!result.some(existing => sameText(existing, value))) {
      result.push(value);
    }
  }
  return result;
}

/**
 * Remove only repeated text. Warnings and uncertainties can share a
 * broad subject while still describing different legal propositions, so both
 * surfaces must remain visible unless the text is materially the same.
 */
function dedupeWarningsAndUncertainties(
  warnings: string[],
  uncertainties: GuidanceUncertainty[],
): { warnings: string[]; uncertainties: GuidanceUncertainty[] } {
  const uniqueWarnings = uniqueStrings(warnings);
  const uniqueUncertainties: GuidanceUncertainty[] = [];

  for (const item of uncertainties) {
    if (!item.area.trim() && !item.note.trim()) continue;
    const duplicate = uniqueUncertainties.some(existing =>
      sameText(`${existing.area}: ${existing.note}`, `${item.area}: ${item.note}`),
    );
    if (!duplicate) uniqueUncertainties.push(item);
  }

  const retainedWarnings = uniqueWarnings.filter(warning => !uniqueUncertainties.some(item => {
    const uncertaintyText = `${item.area}: ${item.note}`;
    return sameText(warning, uncertaintyText);
  }));

  return { warnings: retainedWarnings, uncertainties: uniqueUncertainties };
}

/** Convert API, rules, streaming, or legacy cached data to the one display contract. */
export function normalizeGuidance(raw: unknown, caseDataOverride?: Partial<GuidanceViewModel['caseData']>): GuidanceViewModel {
  const value = (raw && typeof raw === 'object' ? raw : {}) as Record<string, any>;
  const sourceCase = value.caseData && typeof value.caseData === 'object' ? value.caseData : {};
  const rights = strings(value.rights ?? value.rightsReminders);
  const warningContent = dedupeWarningsAndUncertainties(
    strings(value.warnings),
    items<GuidanceUncertainty>(value.uncertainties).filter(item => item && typeof item.area === 'string' && typeof item.note === 'string'),
  );
  // Keep structured dates, practice answers and legal qualifiers intact.
  // Ignore presentation markup, not dates, quantities, conditions or link targets.
  const key = (text: string) => text.replace(/\*\*/g, '').replace(/\s+/g, ' ').trim();
  const seen = new Set<string>();
  function first(text: string) {
    const normalized = key(text);
    if (!normalized || seen.has(normalized)) return false;
    seen.add(normalized);
    return true;
  }
  const criticalAlerts = strings(value.criticalAlerts).filter(first);
  const immediateActions = items<ImmediateAction>(value.immediateActions)
    .filter(item => item && typeof item.action === 'string' && item.action.trim())
    .map(item => ({ ...item, treatment: item.treatment === 'practical' ? 'practical' as const : 'legal-information' as const }));
  // Preserve the original position and strongest urgency of repeated actions.
  const byAction = new Map<string, typeof immediateActions[number]>();
  const priorities = ['low', 'medium', 'high', 'urgent'];
  for (const item of immediateActions) {
    const id = item.treatment + ':' + key(item.action);
    const previous = byAction.get(id);
    if (!previous || priorities.indexOf(item.urgency) > priorities.indexOf(previous.urgency)) byAction.set(id, item);
  }
  const actions = [...byAction.values()].filter(item => item.treatment === 'practical' || first(item.action));
  const uniqueRights = uniqueStrings(rights);
  const avoidActions = strings(value.avoidActions).filter(first);
  const evidenceToGather = strings(value.evidenceToGather).filter(first);
  const courtPreparation = strings(value.courtPreparation).filter(first);
  for (const line of uniqueRights) first(line);
  const warnings = warningContent.warnings.filter(first);
  const nextSteps = strings(value.nextSteps).filter(first);
  const deadlines = items<GuidanceDeadline>(value.deadlines).filter(d => d && typeof d.event === 'string');
  const timeline = items<GuidanceTimelineItem>(value.timeline).filter(t => t && typeof t.stage === 'string')
    .filter(t => t.completed || !deadlines.some(d =>
      sameText(t.stage, d.event) && sameText(t.description ?? '', d.description ?? '') &&
      sameText(t.timeframe ?? '', d.timeframe ?? '') && !!t.isEstimate === !!d.isEstimate));
  const savedSelection = {
    degreeReselectionRequired: value.degreeReselectionRequired,
    arizonaReselectionRequired: value.arizonaReselectionRequired,
    caseData: { ...sourceCase, jurisdiction: String(sourceCase.jurisdiction || caseDataOverride?.jurisdiction || ''), charges: [sourceCase.charges, caseDataOverride?.charges].filter(Boolean).join(', ') },
    chargeClassifications: items<GuidanceViewModel['chargeClassifications'][number]>(value.chargeClassifications).filter(Boolean),
  };
  return {
    ...(needsDegreeReselection(savedSelection) ? { degreeReselectionRequired: true as const } : {}),
    ...(needsArizonaReselection(savedSelection) ? { arizonaReselectionRequired: true as const } : {}),
    ...(requiresNewYorkReselection(value, caseDataOverride) ? { newYorkReselectionRequired: true as const } : {}),
    sessionId: typeof value.sessionId === 'string' ? value.sessionId : '',
    generatedAt: typeof value.generatedAt === 'string' ? value.generatedAt : undefined,
    overview: typeof value.overview === 'string' ? value.overview : '',
    criticalAlerts,
    immediateActions: actions,
    practicalStarterSteps: [...DEFAULT_PRACTICAL_STARTER_STEPS],
    practicalSupportLinks: DEFAULT_PRACTICAL_SUPPORT_LINKS.map(link => ({ ...link })),
    nextSteps,
    deadlines,
    rights: uniqueRights,
    rightsReminders: uniqueRights,
    resources: items<GuidanceResource>(value.resources).filter(item => item && typeof item.type === 'string'),
    warnings,
    evidenceToGather,
    courtPreparation,
    avoidActions,
    timeline,
    chargeClassifications: items<Record<string, any>>(value.chargeClassifications)
      .filter(item => item && (typeof item.name === 'string' || typeof item.title === 'string'))
      .map(item => ({
        ...item,
        name: String(item.name ?? item.title),
        classification: String(item.classification ?? ''),
        code: String(item.code ?? ''),
      })),
    mockQA: items<MockQAItem>(value.mockQA).filter(item => item && typeof item.question === 'string'),
    collateralConsequences: items<CollateralConsequence>(value.collateralConsequences).filter(item => item && typeof item.consequence === 'string'),
    uncertainties: warningContent.uncertainties,
    caseData: {
      jurisdiction: String(caseDataOverride?.jurisdiction ?? sourceCase.jurisdiction ?? ''),
      charges: String(caseDataOverride?.charges ?? sourceCase.charges ?? ''),
      caseStage: String(caseDataOverride?.caseStage ?? sourceCase.caseStage ?? ''),
      custodyStatus: String(caseDataOverride?.custodyStatus ?? sourceCase.custodyStatus ?? ''),
      hasAttorney: answeredBoolean(caseDataOverride && 'hasAttorney' in caseDataOverride ? caseDataOverride.hasAttorney : sourceCase.hasAttorney),
      selectedConcerns: caseDataOverride?.selectedConcerns ?? sourceCase.selectedConcerns,
    },
    validation: value.validation,
    dangerFlags: strings(value.dangerFlags),
    localOrdinance: value.localOrdinance,
    generatedBy: typeof value.generatedBy === 'string' ? value.generatedBy : undefined,
    usageMetrics: value.usageMetrics,
  };
}