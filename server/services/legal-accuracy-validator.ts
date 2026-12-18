import { JURISDICTION_DEADLINE_RULES } from '@shared/jurisdiction-procedure-rules';
/**
 * Legal Accuracy Validation Service
 *
 * Multi-Tier Validation: Cross-references AI-generated legal guidance against
 * authoritative data sources to ensure accuracy.
 *
 * Tier 1 - Statute Validation (Primary):
 * 1. Citation Validation - Verifies statute citations exist in our database;
 *    unverified citations fall through to Tier 3 before being flagged.
 * 2. Penalty Accuracy - Confirms penalty statements match official records
 * 3. Jurisdiction Match - Ensures guidance is appropriate for the specified state
 * 4. Timeline Verification - Validates deadlines are realistic for jurisdiction
 *
 * Tier 2 - Case Law Validation (Secondary):
 * 1. Precedent Search - Finds similar cases via CourtListener semantic search
 * 2. Relevance Scoring - Weights cases by jurisdiction, charge category, court level
 * 3. Corroboration Check - Reported separately from local checks
 *
 * Tier 3 - Live Statute Lookup (Citation Fallback, requires OPENLAWS_API_KEY):
 * When a citation is not found in the local statute database, OpenLaws API is
 * queried as an authoritative live fallback covering all 50 states + federal.
 * Fails silently if the API key is not configured.
 */

import { arizonaCustody } from './arizona-guidance';
import { storage } from '../storage';
import { classifyChargesForGuidance, getChargeById } from '@shared/criminal-charges';
import { normalizeJurisdictionCode } from '@shared/guidance-jurisdiction';
import { hasProceduralClock, hasSentencingClaim, hasUnsupportedGrade, soleGuidanceGrade } from '@shared/guidance-claims';
import { openLawsClient } from './openlaws-client';
import { caseLawValidator, type PrecedentCase, type CaseLawValidationResult } from './case-law-validator';
import { devLog, opsLog } from '../utils/dev-logger';
import { referenceMatch, withoutHousingProgram } from '@shared/guidance-references';
import { recordProviderMetric } from './operations-metrics';

const LIVE_SOURCE_TIMEOUT_MS = 12_000;

export interface ValidationIssue {
  type: 'grade_mismatch' | 'citation_not_found' | 'penalty_mismatch' | 'jurisdiction_mismatch' | 'timeline_issue' | 'charge_not_found' | 'no_precedents' | 'weak_precedents' | 'contrary_precedent';
  severity: 'error' | 'warning' | 'info';
  field: string;
  message: string;
  aiValue?: string;
  expectedValue?: string;
  suggestion?: string;
}

export interface TierValidation {
  name: string;
  score: number;
  checksPerformed: number;
  checksPassed: number;
  issues: ValidationIssue[];
}

export interface ValidationResult {
  isValid: boolean;
  confidenceScore: number;
  validationTimestamp: Date;
  checksPerformed: number;
  checksPassed: number;
  issues: ValidationIssue[];
  validatedData: {
    citationsVerified: number;
    citationsTotal: number;
    penaltiesVerified: number;
    penaltiesTotal: number;
    jurisdictionMatch: boolean;
    chargesVerified: number;
    chargesTotal: number;
  };
  summary: string;
  tiers?: {
    tier1: TierValidation;
    tier2?: TierValidation;
  };
  precedents?: PrecedentCase[];
  caseLaw?: CaseLawValidationResult;
  sourceEnrichment?: {
    status: 'pending' | 'complete' | 'unavailable';
    providers: string[];
    providerStatuses: Record<string, 'available' | 'unavailable' | 'not_run'>;
    message: string;
  };
}

export interface LegalValidationOptions {
  // Set only by server call sites. A missing option checks the input as
  // untrusted prose. null means assembled rules or already screened output.
  providerNarrative?: GuidanceToValidate | null;
  /** Skip network providers during the fast, user-facing validation phase. */
  includeExternalSources?: boolean;
}

interface GuidanceToValidate {
  overview?: string;
  criticalAlerts?: string[];
  immediateActions?: Array<{ action: string; urgency: string }>;
  nextSteps?: string[];
  deadlines?: Array<{ event: string; timeframe: string; description: string; priority: string; daysFromNow?: number }>;
  rights?: string[];
  warnings?: string[];
  chargeClassifications?: Array<{ id?: string; name?: string; code?: string; verifiedCitation?: string | null; title: string; classification: string; categories?: string[]; maxPenalty: string }>;
  timeline?: Array<{ stage: string; description: string; timeframe: string; completed: boolean }>;
}

export interface CaseContext {
  jurisdiction: string;
  charges: string | string[];
  caseStage?: string;
  custodyStatus?: string;
}

// Prefer one qualified citation to overlapping fragments (e.g. USC and §).
const legalReference = /(?:\b\d+\s+U\.?S\.?C\.?\s*§?|\b(?:(?:Cal(?:ifornia)?|New York|N\.?Y|Tex(?:as)?|Fla|Florida)\.?\s*)?(?:(?:Penal|Pen\.?)\s*(?:Code|Law)|Stat\.?|Statutes?)\s*§?|§+|\bsection\b)\s*\d[\w-]*(?:\.[\w-]+)*(?:\(\w+\))*/gi;
function extractCitations(text: string): string[] {
  return [...new Set(withoutHousingProgram(text).match(legalReference) ?? [])];
}

function sameCitation(reference: string, stored: string, allowShort: boolean) {
  return [stored, ...extractCitations(stored)].some(full => {
    const match = referenceMatch(reference, full, allowShort);
    return match === 'exact' || match === 'parent';
  });
}

async function validateCitations(
  guidance: GuidanceToValidate,
  jurisdiction: string,
  includeLiveStatuteLookup: boolean
): Promise<{
  verified: number;
  total: number;
  issues: ValidationIssue[];
  openLawsStatus: 'available' | 'unavailable' | 'not_run';
}> {
  const issues: ValidationIssue[] = [];
  let verified = 0;
  let total = 0;
  
  const allText = [
    guidance.overview || '',
    ...(guidance.criticalAlerts || []),
    ...(guidance.immediateActions?.map(a => a.action) || []),
    ...(guidance.nextSteps || []),
    ...(guidance.deadlines?.map(d => `${d.event} ${d.description}`) || []),
    ...(guidance.rights || []),
    ...(guidance.warnings || []),
  ].join(' ');
  
  const citations = extractCitations(allText);
  total = citations.length;
  
  if (total === 0) {
    return { verified: 0, total: 0, issues: [], openLawsStatus: 'not_run' };
  }
  
  const state = normalizeJurisdictionCode(jurisdiction);
  const normalizedJurisdiction = state === 'federal' ? state : state.toUpperCase();
  const statutes = await storage.getStatutes(normalizedJurisdiction);
  const federalStatutes = normalizedJurisdiction !== 'federal' 
    ? await storage.getStatutes('federal') 
    : [];
  

  let openLawsStatus: 'available' | 'unavailable' | 'not_run' = includeLiveStatuteLookup ? 'unavailable' : 'not_run';
  let lookupFailed = false;
  const sourceController = includeLiveStatuteLookup ? new AbortController() : undefined;
  const sourceTimer = sourceController
    ? setTimeout(() => sourceController.abort(), LIVE_SOURCE_TIMEOUT_MS)
    : undefined;
  
  try {
    for (const citation of citations) {
      const found = statutes.some(statute => sameCitation(citation, statute.citation, normalizedJurisdiction !== 'federal')) ||
        federalStatutes.some(statute => sameCitation(citation, statute.citation, false));

      // Finding a parent section establishes a navigation target only.
      // Do not award subsection credit or penalize a user for an incomplete index.
      const parentOnly = !found && [...statutes,...federalStatutes].some(row =>
        referenceMatch(citation,row.citation,normalizedJurisdiction !== 'federal') === 'child');
      if (parentOnly) {
        total--;
        issues.push({type:'citation_not_found',field:'citations',severity:'info',
          message:'The section is available. The exact subdivision has not been confirmed.'});
      } else if (found) {
        verified++;
      } else {
        // Tier 3: OpenLaws live lookup as authoritative fallback before flagging.
        let confirmedByOpenLaws = false;
        if (includeLiveStatuteLookup && !sourceController?.signal.aborted) {
          try {
            const liveResult = await openLawsClient.searchByCitation(citation, {
              signal: sourceController?.signal,
            });
            // A resolved lookup (including a provider 404) reached the provider.
            // Keep a prior failure visible and avoid shared singleton status.
            if (!lookupFailed) openLawsStatus = 'available';
            if (liveResult) {
              verified++;
              confirmedByOpenLaws = true;
              devLog('validator', 'Tier 3 OpenLaws confirmed a citation');
            }
          } catch {
            // OpenLaws unavailable or not configured; proceed to flag
            lookupFailed = true;
            openLawsStatus = 'unavailable';
          }
        }

        if (!confirmedByOpenLaws) {
          issues.push({
            type: 'citation_not_found',
            severity: 'warning',
            field: 'citations',
            message: `Citation "${citation}" could not be verified in our database or via live statute lookup`,
            aiValue: citation,
            suggestion: 'This citation could not be confirmed. Have your attorney verify it before relying on it.',
          });
        }
      }
    }
  } finally {
    if (sourceTimer) clearTimeout(sourceTimer);
  }
  
  return { verified, total, issues, openLawsStatus };
}

function checkCatalog(guidance: GuidanceToValidate, context: CaseContext) {
  const issues: ValidationIssue[] = [];
  const jurisdiction = normalizeJurisdictionCode(context.jurisdiction).toUpperCase();
  const ids = [...new Set((Array.isArray(context.charges) ? context.charges : [context.charges]).filter(Boolean))];
  const selected = new Map(classifyChargesForGuidance(ids).map(row => [row.id, row]));
  const expected = new Map(selected);
  for (const id of selected.keys()) {
    if (getChargeById(id)?.jurisdiction.toUpperCase() === jurisdiction) continue;
    expected.delete(id);
    issues.push({ type: 'jurisdiction_mismatch', severity: 'error', field: 'charges',
      message: 'A charge does not match the selected jurisdiction.' });
  }
  if (selected.size !== ids.length) issues.push({ type: 'charge_not_found', severity: 'warning',
    field: 'charges', message: 'A selected charge could not be matched exactly.' });

  const seen = new Set<string>();
  let verified = 0;
  const classifications = guidance.chargeClassifications ?? [];
  for (const actual of classifications) {
    const row = actual.id && expected.get(actual.id);
    if (!row || seen.has(row.id) || actual.title !== row.title || actual.name !== row.name ||
        actual.classification !== row.classification || (actual.code ?? '') !== (row.code ?? '') ||
        JSON.stringify(actual.categories) !== JSON.stringify(row.categories) ||
        actual.verifiedCitation !== row.verifiedCitation || actual.maxPenalty !== row.maxPenalty) {
      issues.push({ type: 'penalty_mismatch', severity: 'error', field: 'chargeClassifications',
        message: 'A charge or penalty does not match its selected source record.' });
      continue;
    }
    seen.add(row.id);
    if (row.maxPenalty && row.verifiedCitation) verified++;
  }
  // Count an omitted or withheld penalty as unverified, never as a pass.
  return { issues, charges: { total: ids.length, verified: expected.size },
    grade: soleGuidanceGrade(Array.from(expected.values(), row => ({ category: row.classification, categories: row.categories }))),
    penalties: { total: Math.max(ids.length, classifications.length), verified } };
}

export function wrongArizonaTrigger(text: string) {
  const trigger = text.toLowerCase().replace(/\b(?:not|never)\s+(?:(?:measured|counted)\s+)?(?:from|after|of)\s+(?:(?:the|your|you were|being)\s+)?(?:arrest(?:ed)?|booking)\b|no (?:desde|después de|del) (?:el )?arresto|(?:并非|不是)(?:从)?(?:逮捕|被捕)后?/gu, '');
  if (/\b(?:from|after|of|following|upon|since)\s+(?:(?:the|your|you were|being)\s+)?(?:arrest(?:ed)?|booking)\b|\b(?:arrest(?:ed)?|booking)\s+(?:starts|triggers)|(?:desde|después de|del) (?:el )?arresto|(?:逮捕|被捕)后|从逮捕/u.test(trigger)) return true;
  return false;
}

export function arizonaTriggerWarning(): ValidationIssue {
  return {type:'timeline_issue', severity:'warning', field:'deadlines',
    message:'The Arizona arraignment period generally runs from filing, not arrest or booking. The court notice and Rule 14.2 may identify an exception.'};
}

// Rule 14.2(a): the filing starts the clock. A correct statement may show
// both alternatives. Check each explicitly labelled interval against its
// own condition, and an unqualified interval against the supplied answer.
export function invalidArizonaArraignment(text: string, status: string | undefined, held: number, out: number) {
  if (wrongArizonaTrigger(text)) return true;
  const custody = arizonaCustody(status);
  // Only separate comma-delimited phrases that each have an interval.
  // A prefix such as "if held," belongs with the duration that follows.
  const clauses = text.toLowerCase().split(/\b(?:or|and|o|y)\b|[;；或]/u).flatMap(part => {
    // Keep a prefix with its duration. Split after the duration only when
    // another labelled or unlabelled duration follows it.
    const clauses:string[] = [];
    let pending='';
    for (const piece of part.split(/[,，]/)) {
      if (/\d/.test(pending) && (/\d/.test(piece) || /^\s*(?:if |si |如)/u.test(piece))) {
        clauses.push(pending);
        pending='';
      }
      pending+=' '+piece;
    }
    return [...clauses,pending];
  });
  for (const clause of clauses) {
    const released = /\b(?:released|out of custody|not in custody|not held|not detained|no está bajo custodia|no se encuentra bajo custodia|on bail|en libertad)\b|获释|未被羁押/u.test(clause);
    const detained = !released && /\b(?:detained|held|in custody|bajo custodia)\b|被羁押/u.test(clause);
    const expected = released ? out : detained ? held :
      custody === 'released' || custody === 'not in custody' ? out : custody === 'detained' ? held : undefined;
    for (const [, amount, unit] of clause.matchAll(/(\d+)\s*(days?|días?|天|hours?|horas?|小时)/gu)) {
      const hours = Number(amount) * (/^(?:day|día|天)/u.test(unit) ? 24 : 1);
      if (expected === undefined ? hours !== held && hours !== out : hours !== expected) return true;
    }
  }
  return false;
}

function checkNarrative(guidance: GuidanceToValidate, grade?: string): ValidationIssue[] {
  const issues: ValidationIssue[] = [];

  function visit(value: unknown, field: string) {
    if (typeof value === 'string') {
      if (hasUnsupportedGrade(value, grade) && !issues.some(i => i.type === 'grade_mismatch')) {
        issues.push({ type: 'grade_mismatch', severity: 'error', field,
          message: 'A narrative grade is not established by the selected charge.' });
      }
      if (hasProceduralClock(value, field === 'timeframe') && !issues.some(i => i.type === 'timeline_issue')) {
        issues.push({ type: 'timeline_issue', severity: 'warning', field,
          message: 'The timing depends on the triggering event and applicable court rules.' });
      }
      if (hasSentencingClaim(value) && !issues.some(i => i.type === 'penalty_mismatch')) {
        issues.push({ type: 'penalty_mismatch', severity: 'error', field,
          message: 'A narrative penalty could not be verified against a selected record.' });
      }
    } else if (value && typeof value === 'object') {
      for (const [key, item] of Object.entries(value)) {
        visit(item, key === 'timeframe' ? key : field);
      }
    }
  }
  for (const [key, value] of Object.entries(guidance)) {
    if (!['chargeClassifications', 'validation', 'caseData', 'usageMetrics'].includes(key)) visit(value, key);
  }
  return issues;
}

function generateSummary(result: Omit<ValidationResult, 'summary'>): string {
  const { validatedData, issues } = result;
  const errorCount = issues.filter(i => i.severity === 'error').length;
  const warningCount = issues.filter(i => i.severity === 'warning').length;
  let summary = 'Automated source checks do not establish legal accuracy. ';

  if (validatedData.citationsTotal > 0) {
    summary += `Verified ${validatedData.citationsVerified}/${validatedData.citationsTotal} citations. `;
  }
  
  if (validatedData.chargesTotal > 0) {
    summary += `Matched ${validatedData.chargesVerified}/${validatedData.chargesTotal} charges. `;
  }
  
  if (errorCount > 0) {
    summary += `${errorCount} error(s) found. `;
  }
  if (warningCount > 0) {
    summary += `${warningCount} warning(s) noted. `;
  }
  
  return summary.trim();
}

export async function validateLegalGuidance(
  guidance: GuidanceToValidate,
  context: CaseContext,
  options: LegalValidationOptions = {}
): Promise<ValidationResult> {
  const includeExternalSources = options.includeExternalSources ?? true;
  const enrichmentStart = Date.now();

  try {
    const result = await validateLegalGuidanceInternal(guidance, context, options);
    if (includeExternalSources) {
      void recordProviderMetric({
        provider: 'GuidanceEnrichment',
        operation: 'source_enrichment',
        outcome: result.sourceEnrichment?.status === 'complete' ? 'success' : 'failure',
        durationMs: Date.now() - enrichmentStart,
      });
    }
    return result;
  } catch (error) {
    if (includeExternalSources) {
      void recordProviderMetric({
        provider: 'GuidanceEnrichment',
        operation: 'source_enrichment',
        outcome: 'failure',
        durationMs: Date.now() - enrichmentStart,
      });
    }
    throw error;
  }
}

async function validateLegalGuidanceInternal(
  guidance: GuidanceToValidate,
  context: CaseContext,
  options: LegalValidationOptions = {}
): Promise<ValidationResult> {
  const includeExternalSources = options.includeExternalSources ?? true;
  opsLog('validator', 'Starting legal accuracy validation...');
  const startTime = Date.now();
  
  const tier1Issues: ValidationIssue[] = [];
  let tier1ChecksPerformed = 0;
  let tier1ChecksPassed = 0;
  
  const provider = options.providerNarrative === undefined ? guidance : options.providerNarrative;
  const citationResult = await validateCitations(provider ?? {}, context.jurisdiction, includeExternalSources);
  tier1Issues.push(...citationResult.issues);
  if (citationResult.total > 0) {
    tier1ChecksPerformed += citationResult.total;
    tier1ChecksPassed += citationResult.verified;
  }

  const { issues, grade, charges: chargeResult, penalties: penaltyResult } = checkCatalog(guidance, context);
  const prose = provider;
  if (prose && normalizeJurisdictionCode(context.jurisdiction)==='az') {
    const rules=JURISDICTION_DEADLINE_RULES.AZ;
    for(const d of prose.deadlines ?? []) {
      if (!/arraignment|lectura de cargos|提审/i.test(d.event) || typeof d.timeframe!=='string') continue;
      if (wrongArizonaTrigger(d.timeframe)) tier1Issues.push(arizonaTriggerWarning());
      else if (rules.releasedArraignmentHours && invalidArizonaArraignment(d.timeframe,context.custodyStatus,rules.arraignmentHours,rules.releasedArraignmentHours))
        devLog('validator','Arizona arraignment timing needs context');
    }
  }
  // Text patterns are diagnostic only. Record fixed categories without copying
  // narrative, answers or field values into logs. Keep structured checks strict.
  if (prose) for (const hint of checkNarrative(prose, grade)) {
    devLog('validator', 'Provider text check: ' + hint.type);
  }
  tier1Issues.push(...issues);
  tier1ChecksPerformed += chargeResult.total + penaltyResult.total;
  tier1ChecksPassed += chargeResult.verified + penaltyResult.verified;
  const jurisdictionMatch = !issues.some(i => i.type === 'jurisdiction_mismatch');
  const tier1Score = tier1ChecksPerformed ? tier1ChecksPassed / tier1ChecksPerformed : 0;

  // Tier 2: Case Law Validation (run in parallel with result processing)
  let caseLawResult: CaseLawValidationResult | undefined;
  let tier2Issues: ValidationIssue[] = [];
  let tier2ChecksPerformed = 0;
  let tier2ChecksPassed = 0;
  
  if (includeExternalSources) {
   try {
    devLog('validator', 'Starting Tier 2 case law validation...');
    caseLawResult = await caseLawValidator.validateWithCaseLaw(guidance, context);
    
    if (caseLawResult.isAvailable) {
      tier2ChecksPerformed = 1;
      if (caseLawResult.corroboratingCases >= 2) {
        tier2ChecksPassed = 1;
      } else if (caseLawResult.corroboratingCases === 1) {
        tier2ChecksPassed = 0.5;
      }
      
      // Convert case law issues to validation issues
      tier2Issues = caseLawResult.issues.map(issue => ({
        type: issue.type as ValidationIssue['type'],
        severity: issue.severity,
        field: 'precedents',
        message: issue.message,
      }));
    }
   } catch (error) {
    opsLog('validator', 'Tier 2 case law validation failed');
    tier2Issues.push({
      type: 'no_precedents',
      severity: 'info',
      field: 'precedents',
      message: 'Case law validation temporarily unavailable.',
    });
   }
  }
  
  // Combine all issues
  const allIssues = [...tier1Issues, ...tier2Issues];
  const totalChecksPerformed = tier1ChecksPerformed + tier2ChecksPerformed;
  const totalChecksPassed = tier1ChecksPassed + tier2ChecksPassed;
  
  const partialResult = {
    isValid: tier1Issues.filter(i => i.severity === 'error').length === 0,
    validationTimestamp: new Date(),
    checksPerformed: totalChecksPerformed,
    checksPassed: Math.round(totalChecksPassed),
    issues: allIssues,
    validatedData: {
      citationsVerified: citationResult.verified,
      citationsTotal: citationResult.total,
      penaltiesVerified: penaltyResult.verified,
      penaltiesTotal: penaltyResult.total,
      jurisdictionMatch,
      chargesVerified: chargeResult.verified,
      chargesTotal: chargeResult.total,
    },
  };
  
  // Compatibility field measures local check coverage only. Related case law
  // cannot verify a sentence, compensate for a mismatch or fill a missing field.
  const confidenceScore = partialResult.isValid ? tier1Score : 0;
  const tier2Score = caseLawResult?.tier2Score ?? 0;

  const summary = generateSummary({ ...partialResult, confidenceScore });
  
  const result: ValidationResult = {
    ...partialResult,
    confidenceScore,
    summary,
    tiers: {
      tier1: {
        name: 'Statute Validation',
        score: tier1Score,
        checksPerformed: tier1ChecksPerformed,
        checksPassed: tier1ChecksPassed,
        issues: tier1Issues,
      },
      tier2: caseLawResult?.isAvailable ? {
        name: 'Case Law Validation',
        score: tier2Score,
        checksPerformed: tier2ChecksPerformed,
        checksPassed: Math.round(tier2ChecksPassed),
        issues: tier2Issues,
      } : undefined,
    },
    precedents: caseLawResult?.precedents,
    caseLaw: caseLawResult,
    sourceEnrichment: (() => {
      const providerStatuses = {
        CourtListener: includeExternalSources
          ? caseLawResult?.providerStatus ?? 'unavailable'
          : 'not_run' as const,
        OpenLaws: citationResult.openLawsStatus,
      };
      const hasAvailableProvider = Object.values(providerStatuses).includes('available');
      return {
        status: !includeExternalSources
          ? 'pending' as const
          : hasAvailableProvider
            ? 'complete' as const
            : 'unavailable' as const,
        providers: ['CourtListener', 'OpenLaws'],
        providerStatuses,
        message: !includeExternalSources
          ? 'Core guidance is ready. Optional source enrichment is still being checked.'
          : hasAvailableProvider
            ? 'Core guidance is ready. Optional source enrichment is included where available.'
            : 'Core guidance is ready. Optional source enrichment was unavailable.',
      };
    })(),
  };
  
  const duration = Date.now() - startTime;
  opsLog('validator', `Validation completed in ${duration}ms - Local check coverage: ${(confidenceScore * 100).toFixed(1)}%`);
  if (caseLawResult?.isAvailable) {
    opsLog('validator', `Tier 2: ${caseLawResult.precedentsFound} precedents, ${caseLawResult.corroboratingCases} corroborating`);
  }
  
  return result;
}

export function isGuidanceReliable(result: ValidationResult, threshold: number = 0.6): boolean {
  return result.confidenceScore >= threshold && result.isValid;
}
