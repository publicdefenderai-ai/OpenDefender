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
 * 3. Corroboration Check - Requires multiple precedents to boost confidence
 *
 * Tier 3 - Live Statute Lookup (Citation Fallback, requires OPENLAWS_API_KEY):
 * When a citation is not found in the local statute database, OpenLaws API is
 * queried as an authoritative live fallback covering all 50 states + federal.
 * Fails silently if the API key is not configured.
 */

import { arizonaCustody } from './arizona-guidance';
import { storage } from '../storage';
import { criminalCharges, getChargeById, getChargesByJurisdiction } from '@shared/criminal-charges';
import { JURISDICTION_DEADLINE_RULES } from '@shared/jurisdiction-procedure-rules';
import { openLawsClient } from './openlaws-client';
import { caseLawValidator, type PrecedentCase, type CaseLawValidationResult } from './case-law-validator';
import { devLog, opsLog } from '../utils/dev-logger';
import { recordProviderMetric } from './operations-metrics';

const LIVE_SOURCE_TIMEOUT_MS = 12_000;

export interface ValidationIssue {
  type: 'citation_not_found' | 'penalty_mismatch' | 'jurisdiction_mismatch' | 'timeline_issue' | 'charge_not_found' | 'no_precedents' | 'weak_precedents' | 'contrary_precedent';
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
  chargeClassifications?: Array<{ code?: string; title: string; classification: string; maxPenalty: string }>;
  timeline?: Array<{ stage: string; description: string; timeframe: string; completed: boolean }>;
}

export interface CaseContext {
  jurisdiction: string;
  charges: string | string[];
  caseStage?: string;
  custodyStatus?: string;
}

const CITATION_PATTERNS = [
  /(?:§|section)\s*(\d+[\w.-]*)/gi,
  /(\d+)\s+(?:U\.?S\.?C\.?|USC)\s*§?\s*(\d+)/gi,
  /(?:Cal\.?\s*)?(?:Penal|Pen\.?)\s*(?:Code)?\s*§?\s*(\d+[\w.-]*)/gi,
  /(?:N\.?Y\.?\s*)?(?:Penal|Pen\.?)\s*(?:Law)?\s*§?\s*(\d+[\w.-]*)/gi,
  /(?:Tex\.?\s*)?(?:Penal|Pen\.?)\s*(?:Code)?\s*§?\s*(\d+[\w.-]*)/gi,
  /(?:Fla\.?\s*)?(?:Stat\.?|Statutes?)\s*§?\s*(\d+[\w.-]*)/gi,
];

const PENALTY_PATTERNS = [
  /(\d+)\s*(?:to\s*)?(\d+)?\s*years?(?:\s+(?:in\s+)?(?:prison|jail|incarceration))?/gi,
  /(?:up\s+to\s+)?(\d+)\s*years?\s*(?:imprisonment|prison|jail)/gi,
  /\$\s*([\d,]+)(?:\s*(?:to|-)?\s*\$?\s*([\d,]+))?\s*(?:fine)?/gi,
  /(?:life|death)\s*(?:imprisonment|sentence|penalty)/gi,
  /(\d+)\s*(?:months?|days?)\s*(?:in\s+)?(?:prison|jail)?/gi,
  /(misdemeanor|felony|infraction)/gi,
];

// JURISDICTION_DEADLINE_RULES is imported from @shared/jurisdiction-procedure-rules
// That file covers all 50 states + DC + federal. Do not add rules inline here.

function extractCitations(text: string): string[] {
  const citations: string[] = [];
  
  for (const pattern of CITATION_PATTERNS) {
    const matches = Array.from(text.matchAll(new RegExp(pattern.source, pattern.flags)));
    for (const match of matches) {
      citations.push(match[0].trim());
    }
  }
  
  return Array.from(new Set(citations));
}

function extractPenalties(text: string): Array<{ raw: string; years?: number; fine?: number; type?: string }> {
  const penalties: Array<{ raw: string; years?: number; fine?: number; type?: string }> = [];
  
  for (const pattern of PENALTY_PATTERNS) {
    const matches = Array.from(text.matchAll(new RegExp(pattern.source, pattern.flags)));
    for (const match of matches) {
      const penalty: { raw: string; years?: number; fine?: number; type?: string } = { raw: match[0] };
      
      if (match[0].toLowerCase().includes('year')) {
        penalty.years = parseInt(match[1]) || undefined;
      }
      if (match[0].includes('$')) {
        penalty.fine = parseInt(match[1]?.replace(/,/g, '')) || undefined;
      }
      if (/felony|misdemeanor|infraction/i.test(match[0])) {
        penalty.type = match[0].toLowerCase();
      }
      
      penalties.push(penalty);
    }
  }
  
  return penalties;
}

function normalizeJurisdiction(jurisdiction: string): string {
  const normalized = jurisdiction.toUpperCase().trim();
  
  const stateMap: Record<string, string> = {
    'CALIFORNIA': 'CA', 'TEXAS': 'TX', 'FLORIDA': 'FL', 'NEW YORK': 'NY',
    'PENNSYLVANIA': 'PA', 'ILLINOIS': 'IL', 'OHIO': 'OH', 'GEORGIA': 'GA',
    'NORTH CAROLINA': 'NC', 'MICHIGAN': 'MI', 'NEW JERSEY': 'NJ',
    'VIRGINIA': 'VA', 'WASHINGTON': 'WA', 'ARIZONA': 'AZ', 'MASSACHUSETTS': 'MA',
    'TENNESSEE': 'TN', 'INDIANA': 'IN', 'MISSOURI': 'MO', 'MARYLAND': 'MD',
    'WISCONSIN': 'WI', 'COLORADO': 'CO', 'MINNESOTA': 'MN', 'SOUTH CAROLINA': 'SC',
    'ALABAMA': 'AL', 'LOUISIANA': 'LA', 'KENTUCKY': 'KY', 'OREGON': 'OR',
    'OKLAHOMA': 'OK', 'CONNECTICUT': 'CT', 'UTAH': 'UT', 'IOWA': 'IA',
    'NEVADA': 'NV', 'ARKANSAS': 'AR', 'MISSISSIPPI': 'MS', 'KANSAS': 'KS',
    'NEW MEXICO': 'NM', 'NEBRASKA': 'NE', 'WEST VIRGINIA': 'WV', 'IDAHO': 'ID',
    'HAWAII': 'HI', 'NEW HAMPSHIRE': 'NH', 'MAINE': 'ME', 'MONTANA': 'MT',
    'RHODE ISLAND': 'RI', 'DELAWARE': 'DE', 'SOUTH DAKOTA': 'SD', 'NORTH DAKOTA': 'ND',
    'ALASKA': 'AK', 'VERMONT': 'VT', 'WYOMING': 'WY', 'DISTRICT OF COLUMBIA': 'DC',
    'FEDERAL': 'federal',
  };
  
  return stateMap[normalized] || normalized;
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
  
  const normalizedJurisdiction = normalizeJurisdiction(jurisdiction);
  const statutes = await storage.getStatutes(normalizedJurisdiction);
  const federalStatutes = normalizedJurisdiction !== 'federal' 
    ? await storage.getStatutes('federal') 
    : [];
  
  const allStatutes = [...statutes, ...federalStatutes];
  let openLawsStatus: 'available' | 'unavailable' | 'not_run' = includeLiveStatuteLookup ? 'unavailable' : 'not_run';
  let lookupFailed = false;
  const sourceController = includeLiveStatuteLookup ? new AbortController() : undefined;
  const sourceTimer = sourceController
    ? setTimeout(() => sourceController.abort(), LIVE_SOURCE_TIMEOUT_MS)
    : undefined;
  
  try {
    for (const citation of citations) {
      const found = allStatutes.some(statute =>
        statute.citation.toLowerCase().includes(citation.toLowerCase()) ||
        citation.toLowerCase().includes(statute.section?.toLowerCase() || '')
      );
    
      if (found) {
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

async function validatePenalties(
  guidance: GuidanceToValidate,
  context: CaseContext
): Promise<{ verified: number; total: number; issues: ValidationIssue[] }> {
  const issues: ValidationIssue[] = [];
  let verified = 0;
  let total = 0;
  
  const chargeClassifications = guidance.chargeClassifications || [];
  total = chargeClassifications.length;
  
  if (total === 0) {
    return { verified: 0, total: 0, issues: [] };
  }
  
  const normalizedJurisdiction = normalizeJurisdiction(context.jurisdiction);
  const chargeIds = Array.isArray(context.charges) ? context.charges : [context.charges];
  
  for (const classification of chargeClassifications) {
    let matchFound = false;
    
    for (const chargeId of chargeIds) {
      const charge = getChargeById(chargeId);
      
      if (charge) {
        if (charge.category.toLowerCase() === classification.classification.toLowerCase()) {
          matchFound = true;
        } else if (
          charge.maxPenalty.toLowerCase().includes(classification.maxPenalty.toLowerCase()) ||
          classification.maxPenalty.toLowerCase().includes(charge.maxPenalty.toLowerCase())
        ) {
          matchFound = true;
        }
      }
    }
    
    const jurisdictionCharges = getChargesByJurisdiction(normalizedJurisdiction);
    if (!matchFound && jurisdictionCharges.length > 0) {
      const similarCharge = jurisdictionCharges.find(c => 
        c.name.toLowerCase().includes(classification.title.toLowerCase()) ||
        classification.title.toLowerCase().includes(c.name.toLowerCase())
      );
      
      if (similarCharge) {
        if (similarCharge.category.toLowerCase() !== classification.classification.toLowerCase()) {
          issues.push({
            type: 'penalty_mismatch',
            severity: 'warning',
            field: 'chargeClassifications',
            message: `Classification mismatch for "${classification.title}"`,
            aiValue: classification.classification,
            expectedValue: similarCharge.category,
            suggestion: `Our records show this is typically a ${similarCharge.category}, not ${classification.classification}`,
          });
        } else {
          matchFound = true;
        }
      }
    }
    
    if (matchFound) {
      verified++;
    }
  }
  
  return { verified, total, issues };
}

async function validateCharges(
  context: CaseContext
): Promise<{ verified: number; total: number; issues: ValidationIssue[] }> {
  const issues: ValidationIssue[] = [];
  const chargeIds = Array.isArray(context.charges) ? context.charges : [context.charges];
  let verified = 0;
  const total = chargeIds.length;
  
  const normalizedJurisdiction = normalizeJurisdiction(context.jurisdiction);
  
  for (const chargeId of chargeIds) {
    const charge = getChargeById(chargeId);
    
    if (charge) {
      if (charge.jurisdiction.toUpperCase() === normalizedJurisdiction.toUpperCase() ||
          charge.jurisdiction.toLowerCase() === 'federal') {
        verified++;
      } else {
        issues.push({
          type: 'jurisdiction_mismatch',
          severity: 'warning',
          field: 'charges',
          message: `Charge "${charge.name}" is from ${charge.jurisdiction}, but case jurisdiction is ${normalizedJurisdiction}`,
          aiValue: charge.jurisdiction,
          expectedValue: normalizedJurisdiction,
          suggestion: 'Verify that the correct jurisdiction-specific charge was selected',
        });
        verified++;
      }
    } else {
      const possibleMatch = criminalCharges.find(c => 
        c.id.toLowerCase().includes(chargeId.toLowerCase()) ||
        c.name.toLowerCase().includes(chargeId.toLowerCase())
      );
      
      if (possibleMatch) {
        verified++;
        issues.push({
          type: 'charge_not_found',
          severity: 'info',
          field: 'charges',
          message: `Charge ID "${chargeId}" matched to "${possibleMatch.name}" by partial match`,
          suggestion: 'Consider using the exact charge ID for better accuracy',
        });
      } else {
        issues.push({
          type: 'charge_not_found',
          severity: 'warning',
          field: 'charges',
          message: `Charge "${chargeId}" not found in our database`,
          suggestion: 'This may be a valid charge not yet in our database, or a typo',
        });
      }
    }
  }
  
  return { verified, total, issues };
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

function validateTimelines(
  guidance: GuidanceToValidate,
  jurisdiction: string,
  custodyStatus?: string
): { issues: ValidationIssue[] } {
  const issues: ValidationIssue[] = [];
  const normalizedJurisdiction = normalizeJurisdiction(jurisdiction);
  const rules = JURISDICTION_DEADLINE_RULES[normalizedJurisdiction] || JURISDICTION_DEADLINE_RULES['federal'];
  
  const deadlines = guidance.deadlines || [];
  
  for (const deadline of deadlines) {
    const eventLower = deadline.event.toLowerCase();
    const timeframeLower = deadline.timeframe.toLowerCase();
    
    const az = normalizedJurisdiction === 'AZ';
    if (eventLower.includes('arraignment') || (az && /lectura de cargos|提审/u.test(eventLower))) {
      const hours = extractHoursFromTimeframe(timeframeLower);
      const mismatch = az && rules.releasedArraignmentHours
        ? invalidArizonaArraignment(timeframeLower, custodyStatus, rules.arraignmentHours, rules.releasedArraignmentHours)
        : hours !== null && Math.abs(hours - rules.arraignmentHours) > 24;
      if (az && wrongArizonaTrigger(timeframeLower)) {
        issues.push(arizonaTriggerWarning());
      } else if (mismatch && az) {
        // A free-text heuristic cannot reliably adjudicate alternative conditions.
        // Never log the user's text or lower their score for this diagnostic.
        devLog('validator', 'Arizona arraignment timing needs context');
      } else if (mismatch) {
        issues.push({
          type: 'timeline_issue',
          severity: 'warning',
          field: 'deadlines',
          message: `Arraignment deadline may not match ${normalizedJurisdiction} rules`,
          aiValue: deadline.timeframe,
          expectedValue: rules.arraignment,
          suggestion: az ? rules.arraignment : `In ${normalizedJurisdiction}, arraignment typically occurs within ${rules.arraignment}`,
        });
      }
    }
    
    if (eventLower.includes('speedy trial') || eventLower.includes('trial deadline')) {
      issues.push({
        type: 'timeline_issue',
        severity: 'info',
        field: 'deadlines',
        message: `Speedy trial reference detected - ${normalizedJurisdiction} rule: ${rules.speedy_trial}`,
        aiValue: deadline.timeframe,
        expectedValue: rules.speedy_trial,
      });
    }
  }
  
  return { issues };
}

function extractHoursFromTimeframe(timeframe: string): number | null {
  const hoursMatch = timeframe.match(/(\d+)\s*hours?/i);
  if (hoursMatch) return parseInt(hoursMatch[1]);
  
  const daysMatch = timeframe.match(/(\d+)\s*days?/i);
  if (daysMatch) return parseInt(daysMatch[1]) * 24;
  
  return null;
}

function calculateConfidenceScore(result: Omit<ValidationResult, 'confidenceScore' | 'summary'>): number {
  const { validatedData, issues, checksPerformed, checksPassed } = result;
  
  if (checksPerformed === 0) return 0.5;
  
  let score = checksPassed / checksPerformed;
  
  const errorCount = issues.filter(i => i.severity === 'error').length;
  const warningCount = issues.filter(i => i.severity === 'warning').length;
  
  score -= errorCount * 0.15;
  score -= warningCount * 0.05;
  
  if (validatedData.citationsTotal > 0) {
    score += (validatedData.citationsVerified / validatedData.citationsTotal) * 0.1;
  }
  
  if (validatedData.jurisdictionMatch) {
    score += 0.1;
  }
  
  return Math.max(0, Math.min(1, score));
}

function generateSummary(result: Omit<ValidationResult, 'summary'>): string {
  const { confidenceScore, validatedData, issues } = result;
  
  const errorCount = issues.filter(i => i.severity === 'error').length;
  const warningCount = issues.filter(i => i.severity === 'warning').length;
  
  let summary = '';
  
  if (confidenceScore >= 0.9) {
    summary = 'High confidence: Guidance aligns well with our legal databases. ';
  } else if (confidenceScore >= 0.7) {
    summary = 'Good confidence: Guidance is mostly accurate with minor notes. ';
  } else if (confidenceScore >= 0.5) {
    summary = 'Moderate confidence: Some information could not be verified. ';
  } else {
    summary = 'Low confidence: Several items require verification. ';
  }
  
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
  
  const citationResult = await validateCitations(guidance, context.jurisdiction, includeExternalSources);
  tier1Issues.push(...citationResult.issues);
  if (citationResult.total > 0) {
    tier1ChecksPerformed++;
    if (citationResult.verified >= citationResult.total * 0.5) tier1ChecksPassed++;
  }
  
  const penaltyResult = await validatePenalties(guidance, context);
  tier1Issues.push(...penaltyResult.issues);
  if (penaltyResult.total > 0) {
    tier1ChecksPerformed++;
    if (penaltyResult.verified >= penaltyResult.total * 0.5) tier1ChecksPassed++;
  }
  
  const chargeResult = await validateCharges(context);
  tier1Issues.push(...chargeResult.issues);
  tier1ChecksPerformed++;
  if (chargeResult.verified >= chargeResult.total * 0.5) tier1ChecksPassed++;
  
  const timelineResult = validateTimelines(guidance, context.jurisdiction, context.custodyStatus);
  tier1Issues.push(...timelineResult.issues);
  
  const jurisdictionMatch = chargeResult.issues.filter(i => i.type === 'jurisdiction_mismatch').length === 0;
  
  // Calculate Tier 1 score
  const tier1Score = tier1ChecksPerformed > 0 ? tier1ChecksPassed / tier1ChecksPerformed : 1;
  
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
  
  // Calculate combined confidence score (Tier 1: 70%, Tier 2: 30%)
  const tier2Score = caseLawResult?.tier2Score || 0;
  const tier2Weight = caseLawResult?.isAvailable ? 0.3 : 0;
  const tier1Weight = 1 - tier2Weight;
  
  let baseConfidenceScore = calculateConfidenceScore(partialResult);
  
  // Apply Tier 2 boost (only if Tier 1 is valid)
  if (caseLawResult?.isAvailable && caseLawResult.confidenceBoost > 0 && partialResult.isValid) {
    baseConfidenceScore = Math.min(1, baseConfidenceScore + caseLawResult.confidenceBoost);
  }
  
  // Calculate weighted combined score
  const confidenceScore = caseLawResult?.isAvailable
    ? (baseConfidenceScore * tier1Weight) + (tier2Score * tier2Weight)
    : baseConfidenceScore;
  
  let summary = generateSummary({ ...partialResult, confidenceScore });
  
  // Append Tier 2 summary if available
  if (caseLawResult?.isAvailable && caseLawResult.precedentsFound > 0) {
    summary += ` ${caseLawResult.summary}`;
  }
  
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
  opsLog('validator', `Validation completed in ${duration}ms - Combined Confidence: ${(confidenceScore * 100).toFixed(1)}%`);
  if (caseLawResult?.isAvailable) {
    opsLog('validator', `Tier 2: ${caseLawResult.precedentsFound} precedents, ${caseLawResult.corroboratingCases} corroborating`);
  }
  
  return result;
}

export function isGuidanceReliable(result: ValidationResult, threshold: number = 0.6): boolean {
  return result.confidenceScore >= threshold && result.isValid;
}
