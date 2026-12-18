import { browserDeadline } from './utils/private-session-store';
import { SessionClear, RegistrationCleared } from './utils/session-clear';
import { BatchAccess } from './utils/batch-access';
import { protectPrivateResponses } from './utils/private-responses';
import { PRIVATE_RECORD_TTL_MS } from "./config/privacy-retention";
import { ExpiringMap } from "./utils/expiring-map";
import { answeredBoolean } from "../shared/guidance-answers";
import { letterRequestSchema, buildLetter } from '../shared/neutral-letter-templates';
import { normalizeJurisdictionCode } from '@shared/guidance-jurisdiction';
import { canOfferCharge } from "@shared/guidance-fact-policy";
import { attorneyUploadOptions, publicUploadSchema, summaryMode } from '../shared/document-input-policy';
import { parseChargePagination, paginateCharges } from "./charge-pagination";
import type { Express, Request, Response, NextFunction } from "express";
import { CLAUDE_MODEL_SONNET_DISPLAY_NAME } from "./config/ai-model";
import fs from "fs";
import path from "path";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { extractBackgroundFlags } from "./utils/background-flags";
import { courtListenerService } from "./services/courtlistener";
import { legalDataService } from "./services/legal-data";
import { recapService } from "./services/recap";
import { bjsStatisticsService } from "./services/bjs-statistics";
import { insertLegalCaseSchema, insertCaseFeedbackSchema, insertGuidanceFlagSchema } from "@shared/schema";
import { randomUUID, timingSafeEqual } from "crypto";
import { generateEnhancedGuidance, stampEstimateDeadlines } from "./services/guidance-engine.js";
import { generateClaudeGuidance, streamClaudeGuidance, testClaudeConnection, clearSessionCache, startOptionalSourceEnrichment } from "./services/claude-guidance.js";
import { redactCaseDetails } from "./services/pii-redactor.js";
import { publicCharge, getChargeById, getChargesByJurisdiction, getSelectableCharges, chargeCategories, normalizeChargeIds, getInstructionRef, getInstructionUrl, getVerifiedCitation, classifyChargesForGuidance, type CriminalCharge } from "../shared/criminal-charges.js";
import { translateChargeName, translateDescription } from "../shared/charge-translations.js";
import { validateLegalGuidance } from "./services/legal-accuracy-validator";
import { statuteSeeder } from "./services/statute-seeder";
import { californiaSourceDatabase } from "./services/california-source-database";
import { CaliforniaImportBlockedError } from "./services/california-import-session";
import {
  newYorkSourceDatabase,
} from "./services/new-york-source-database";
import { fetchNewYorkAuthorityManifest } from "./services/new-york-authority-fetcher";
import { loadTexasAuthorityManifest } from "./data/texas-manifest-loader";
import {
  texasSourceDatabase,
} from "./services/texas-source-database";
import { AuthoritySourceReviewError } from "./services/authority-source-database";
import { floridaSourceDatabase } from "./services/florida-source-database";
import { loadFloridaAuthorityManifest } from "./data/florida-manifest-loader";
import { pennsylvaniaSourceDatabase } from "./services/pennsylvania-source-database";
import { loadPennsylvaniaAuthorityManifest } from "./data/pennsylvania-manifest-loader";
import { southCarolinaSourceDatabase } from "./services/south-carolina-source-database";
import { loadSouthCarolinaAuthorityManifest } from "./data/south-carolina-manifest-loader";
import { buildSouthCarolinaTitleAliasReviewTracker } from "./data/south-carolina-source-database-seed";
import { illinoisSourceDatabase } from "./services/illinois-source-database";
import { loadIllinoisAuthorityManifest } from "./data/illinois-manifest-loader";
import { ohioSourceDatabase } from "./services/ohio-source-database";
import { loadOhioAuthorityManifest } from "./data/ohio-manifest-loader";
import { georgiaSourceDatabase } from "./services/georgia-source-database";
import { loadGeorgiaAuthorityManifest } from "./data/georgia-manifest-loader";
import { northCarolinaSourceDatabase } from "./services/north-carolina-source-database";
import { loadNorthCarolinaAuthorityManifest } from "./data/north-carolina-manifest-loader";
import { getCurrentAuthoritySelectableChargeIds, filterAuthorityBackedCharges } from "./services/authority-eligibility";
import { openLawsClient } from "./services/openlaws-client";
import { createOpenLawsCitationHandler } from "./openlaws-citation-route";
import { buildPublicSourceCoverageReport } from "./data/public-source-coverage";
import rateLimit from "express-rate-limit";
import { devLog, opsLog, errLog } from "./utils/dev-logger";
import { attorneySessionManager } from "./services/attorney-docs/session-manager";
import { attorneyVerificationRequestSchema } from "../shared/attorney/attestation-schema";
import { getTemplates, getTemplate, generateDocument, getGeneratedDocument, clearSessionDocuments } from "./services/attorney-docs/document-generator";
import { getPlaybooks, getPlaybook } from "../shared/playbooks/index";
import { generateDocx } from "./services/attorney-docs/docx-generator";
import { addChargesToSearchIndex, search, buildSearchIndex, getSearchIndexStats } from "./services/search-indexer";
import { z } from "zod";
import multer from "multer";
import { summarizeDocument, validateFile, getSupportedFileTypes, createSummaryBatch, getSummaryBatchStatus, cancelSummaryBatch } from "./services/document-summarizer";
import { requireCaptcha } from "./middleware/captcha-middleware";
import { isAttorneyPortalEnabled } from "./middleware/attorney-portal-gate";
import { getCaptchaSiteKey, isCaptchaRequired } from "./services/captcha-verification";
import { requireServiceBudget } from "./middleware/budget-gate";
import { getAICostStatus } from "./services/cost-tracker";
import { locusSearch, normalizeStateCode } from "./services/locus-lookup";
import { polishMitigationNarrative, MITIGATION_FIELD_WHITELIST } from "./services/mitigation-polisher";
import { aiBodySizeLimit, TEN_KB } from "./middleware/ai-body-size";
import { getMitigationPolishMaxBodyBytes } from "./config/mitigation-polish";
import { normalizeGuidance } from "../shared/guidance-view-model";
import { getProviderMetrics } from "./services/operations-metrics";

function guidanceCaseData(caseData: any) {
  return {
    jurisdiction: String(caseData.jurisdiction ?? ''),
    charges: Array.isArray(caseData.charges) ? caseData.charges.join(', ') : String(caseData.charges ?? ''),
    caseStage: String(caseData.caseStage ?? ''),
    custodyStatus: String(caseData.custodyStatus ?? ''),
    hasAttorney: answeredBoolean(caseData.hasAttorney),
    selectedConcerns: Array.isArray(caseData.selectedConcerns) ? caseData.selectedConcerns : undefined,
    schoolZoneStatus: caseData.schoolZoneStatus,
  };
}

export interface RegisterRoutesDependencies {
  sessionClear?: SessionClear;
  buildPublicSourceCoverageReport?: typeof buildPublicSourceCoverageReport;
}

export async function registerRoutes(
  app: Express,
  dependencies: RegisterRoutesDependencies = {},
): Promise<Server> {
  const coordinator = dependencies.sessionClear;
  if (!coordinator && SessionClear.required()) {
    throw new Error('Production requires session coordination');
  }
  protectPrivateResponses(app);
  if (coordinator) app.use(SessionClear.markStart);
  const publicBatches = new BatchAccess(PRIVATE_RECORD_TTL_MS, cancelSummaryBatch);
  const attorneyBatches = new BatchAccess(60 * 60 * 1000, cancelSummaryBatch);
  const buildSourceCoverageReport =
    dependencies.buildPublicSourceCoverageReport ?? buildPublicSourceCoverageReport;
  const mitigationPolishMaxBodyBytes = getMitigationPolishMaxBodyBytes(process.env);

  // ============================================================================
  // SECURITY: Guidance Session Ownership Map
  // Maps case sessionId → express session ID to enforce ownership on retrieval.
  // In-memory only, bounded by the six-hour private-record lifetime.
  // Public production reads also require an active coordination ticket.
  // ============================================================================
  const guidanceSessionOwners = new ExpiringMap<string, string>();
  const caseTickets = new ExpiringMap<string, string>();
  function unconfirmed(res: Response) {
    return res.status(503).json({ success: false, code: 'SESSION_UNCONFIRMED', error: 'Session operation could not be confirmed.' });
  }

  // ============================================================================
  // SECURITY: Rate Limiters
  // ============================================================================

  // Rate limiter for AI-powered endpoints (expensive operations)
  const aiRateLimiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 10, // Limit each IP to 10 requests per 15 minutes
    message: {
      success: false,
      error: 'Too many guidance requests from this IP. Please try again in 15 minutes.'
    },
    standardHeaders: true,
    legacyHeaders: false,
    skip: (req) => process.env.NODE_ENV === 'development',
    validate: { trustProxy: false, xForwardedForHeader: false }
  });

  // Rate limiter for search endpoints (moderate cost)
  const searchRateLimiter = rateLimit({
    windowMs: 1 * 60 * 1000, // 1 minute
    max: 30, // 30 requests per minute
    message: {
      success: false,
      error: 'Too many search requests. Please try again shortly.'
    },
    standardHeaders: true,
    legacyHeaders: false,
    skip: (req) => process.env.NODE_ENV === 'development',
    validate: { trustProxy: false, xForwardedForHeader: false }
  });

  // Rate limiter for write operations (feedback, consent)
  const writeRateLimiter = rateLimit({
    windowMs: 1 * 60 * 1000, // 1 minute
    max: 10, // 10 writes per minute
    message: {
      success: false,
      error: 'Too many requests. Please slow down.'
    },
    standardHeaders: true,
    legacyHeaders: false,
    skip: (req) => process.env.NODE_ENV === 'development',
    validate: { trustProxy: false, xForwardedForHeader: false }
  });

  // Strict rate limiter for admin operations
  const adminRateLimiter = rateLimit({
    windowMs: 60 * 60 * 1000, // 1 hour
    max: 10, // 10 admin operations per hour
    message: {
      success: false,
      error: 'Too many administrative requests. Please try again later.'
    },
    standardHeaders: true,
    legacyHeaders: false,
    validate: { trustProxy: false, xForwardedForHeader: false }
  });

  // Daily rate limiter for AI endpoints (20 requests per day per IP)
  const aiDailyLimiter = rateLimit({
    windowMs: 24 * 60 * 60 * 1000, // Daily abuse-control counter; separate from case retention
    max: 20, // 20 AI requests per day per IP
    message: {
      success: false,
      error: 'Daily limit reached. You have used all 20 AI requests for today. Please try again tomorrow.',
      code: 'DAILY_LIMIT_EXCEEDED'
    },
    standardHeaders: true,
    legacyHeaders: false,
    skip: (req) => process.env.NODE_ENV === 'development',
    validate: { trustProxy: false, xForwardedForHeader: false }
  });

  // Strict rate limiter for batch document submissions (expensive, multi-doc operations)
  const batchSubmitRateLimiter = rateLimit({
    windowMs: 60 * 60 * 1000, // 1 hour
    max: 3, // 3 batch submissions per hour per IP
    message: {
      success: false,
      error: 'Too many batch submissions. Please try again later.'
    },
    standardHeaders: true,
    legacyHeaders: false,
    skip: (req) => process.env.NODE_ENV === 'development',
    validate: { trustProxy: false, xForwardedForHeader: false }
  });

  // Rate limiter for attorney verification (10 attempts per hour per IP)
  const attorneyVerificationRateLimiter = rateLimit({
    windowMs: 60 * 60 * 1000, // 1 hour
    max: 10, // 10 verification attempts per hour
    message: {
      success: false,
      error: 'Too many verification attempts. Please try again in an hour.'
    },
    standardHeaders: true,
    legacyHeaders: false,
    skip: (req) => process.env.NODE_ENV === 'development',
    validate: { trustProxy: false, xForwardedForHeader: false }
  });

  // Rate limiter for document chat (30 messages per 15 min per IP)


  // Rate limiter for anonymous guidance flags (10 per hour per IP)
  const flagRateLimiter = rateLimit({
    windowMs: 60 * 60 * 1000,
    max: 10,
    message: { success: false, error: 'Too many flag requests. Please try again later.' },
    standardHeaders: true,
    legacyHeaders: false,
    validate: { trustProxy: false, xForwardedForHeader: false }
  });

  // Rate limiter for client-side error reports (60 per hour per IP)
  // Generous enough to catch cascading render errors, tight enough to block spam.
  const clientErrorRateLimiter = rateLimit({
    windowMs: 60 * 60 * 1000,
    max: 60,
    message: { success: false },
    standardHeaders: false,
    legacyHeaders: false,
    validate: { trustProxy: false, xForwardedForHeader: false },
  });

  // Rate limiter for attorney-review-status writes
  // Much higher than adminRateLimiter because checklist editing is interactive
  // (save-on-blur for text, immediate save for status/date toggles).
  const attorneyReviewWriteLimiter = rateLimit({
    windowMs: 60 * 60 * 1000, // 1 hour
    max: 600, // 600 writes/hour — well above realistic editing sessions
    message: { success: false, error: "Too many review updates. Please try again shortly." },
    standardHeaders: true,
    legacyHeaders: false,
    validate: { trustProxy: false, xForwardedForHeader: false },
  });

  // Rate limiter for equity audit (2 per hour — AI cost control)
  const equityAuditLimiter = rateLimit({
    windowMs: 60 * 60 * 1000,
    max: 2,
    message: { success: false, error: 'Equity audit rate limit reached. Try again in 1 hour.' },
    validate: { trustProxy: false, xForwardedForHeader: false },
  });

  // ============================================================================
  // SECURITY: Input Validation Helpers
  // ============================================================================

  /**
   * Validate search query parameters for length constraints.
   * Prevents DoS via extremely long query strings.
   */
  const MAX_QUERY_LENGTH = 500;
  const MIN_QUERY_LENGTH = 2;

  function validateSearchQuery(query: unknown): { valid: boolean; error?: string } {
    if (typeof query !== 'string') {
      return { valid: false, error: 'Query parameter must be a string' };
    }
    if (query.length < MIN_QUERY_LENGTH) {
      return { valid: false, error: `Query must be at least ${MIN_QUERY_LENGTH} characters` };
    }
    if (query.length > MAX_QUERY_LENGTH) {
      return { valid: false, error: `Query exceeds maximum length of ${MAX_QUERY_LENGTH} characters` };
    }
    return { valid: true };
  }

  // ============================================================================
  // SECURITY: Admin API Key Authentication Middleware
  // ============================================================================

  /**
   * Middleware to protect administrative endpoints with token authentication.
   * Set ADMIN_TOKEN environment variable to enable protection.
   * If not set, admin endpoints are disabled in production for security.
   *
   * SECURITY: Uses timing-safe comparison to prevent timing-oracle attacks.
   * SECURITY: ADMIN_DISABLE_AUTH=true is blocked outright in production.
   */
  const requireAdminAuth = (req: Request, res: Response, next: NextFunction) => {
    // S4: Block ADMIN_DISABLE_AUTH in production unconditionally.
    if (process.env.ADMIN_DISABLE_AUTH === 'true') {
      if (process.env.NODE_ENV === 'production') {
        errLog('ADMIN_DISABLE_AUTH=true is set in production — blocking request and alerting');
        return res.status(503).json({ success: false, error: 'Admin access misconfigured.' });
      }
      devLog('security', 'Admin endpoint accessed with auth disabled via ADMIN_DISABLE_AUTH=true');
      return next();
    }

    // S2: Single token source — ADMIN_TOKEN — used by all admin endpoints.
    const adminToken = process.env.ADMIN_TOKEN;
    if (!adminToken) {
      return res.status(403).json({
        success: false,
        error: 'Administrative endpoints are not available.'
      });
    }

    // Accept token via Authorization: Bearer <token> or X-Admin-Api-Key: <token>
    const providedKey = req.headers['authorization']?.replace('Bearer ', '')
      ?? (req.headers['x-admin-api-key'] as string)
      ?? '';

    // S1: Timing-safe comparison — prevents byte-by-byte timing oracle attacks.
    const tokenBuf = Buffer.from(adminToken);
    const keyBuf = Buffer.from(providedKey);
    const lengthMatch = tokenBuf.length === keyBuf.length;
    // Always run timingSafeEqual to avoid leaking length via branch timing.
    const valueMatch = timingSafeEqual(
      tokenBuf,
      lengthMatch ? keyBuf : tokenBuf,
    );
    if (!lengthMatch || !valueMatch) {
      opsLog('security', `Unauthorized admin access attempt from ${req.ip}`);
      return res.status(401).json({
        success: false,
        error: 'Unauthorized. Valid admin token required.'
      });
    }

    next();
  };

  // ============================================================================
  // CAPTCHA Configuration Endpoint
  // ============================================================================

  /**
   * Get CAPTCHA configuration for frontend
   * Returns the site key (safe to expose) and whether CAPTCHA is required
   */
  app.get("/api/captcha/config", (req, res) => {
    res.json({
      success: true,
      required: isCaptchaRequired(),
      siteKey: getCaptchaSiteKey(),
      provider: 'turnstile'
    });
  });

  // Legal Resources API
  app.get("/api/legal-resources", async (req, res) => {
    try {
      const { jurisdiction, category } = req.query;
      const resources = await storage.getLegalResources(
        jurisdiction as string,
        category as string
      );
      res.json({ success: true, resources });
    } catch (error) {
      errLog("Failed to fetch legal resources", error);
      res.status(500).json({ success: false, error: "Failed to fetch legal resources" });
    }
  });

  // Legal Aid Organizations API - Get organizations by state and/or type
  app.get("/api/legal-aid-organizations", async (req, res) => {
    try {
      const { state, organizationType } = req.query;
      if (state && (typeof state !== 'string' || state.length > 50)) {
        return res.status(400).json({ success: false, error: "Invalid state parameter" });
      }
      if (organizationType && (typeof organizationType !== 'string' || organizationType.length > 100)) {
        return res.status(400).json({ success: false, error: "Invalid organizationType parameter" });
      }
      const organizations = await storage.getLegalAidOrganizations(
        state as string,
        organizationType as string
      );
      res.json({ 
        success: true, 
        organizations,
        count: organizations.length,
        sources: ["EOIR", "LSC", "usa.gov"]
      });
    } catch (error) {
      errLog("Failed to fetch legal aid organizations", error);
      res.status(500).json({ success: false, error: "Failed to fetch legal aid organizations" });
    }
  });

  // Criminal Charges API - Get charges by jurisdiction
  app.get("/api/criminal-charges", async (req, res) => {
    try {
      const { jurisdiction, search, category, group, language } = req.query;
      let pageRequest;
      try { pageRequest = parseChargePagination(req.query); }
      catch { return res.status(400).json({ success: false, error: "Invalid charge pagination" }); }
      const requestedLanguage = typeof language === "string" && language.toLowerCase().startsWith("zh")
        ? "zh"
        : typeof language === "string" && language.toLowerCase().startsWith("es")
          ? "es"
          : "en";
      
      let charges = jurisdiction 
        ? getChargesByJurisdiction(jurisdiction as string)
        : getSelectableCharges();
      const currentAuthoritySelectableIds = await getCurrentAuthoritySelectableChargeIds(
        [...new Set(charges.map(charge => charge.jurisdiction))],
      );
      charges = filterAuthorityBackedCharges(charges, currentAuthoritySelectableIds).filter(canOfferCharge).map(publicCharge);
      const totalAvailable = charges.length;
      
        // Search canonical and available localized text regardless of display locale.
      if (search && typeof search === 'string' && search.length > MAX_QUERY_LENGTH) {
        return res.status(400).json({ success: false, error: "Search term too long" });
      }
      if (search && typeof search === 'string') {
        const searchLower = search.toLowerCase();
        charges = charges.filter(charge => {
          if (charge.name.toLowerCase().includes(searchLower) ||
              charge.description.toLowerCase().includes(searchLower) ||
              charge.searchAliases?.some(alias => alias.toLowerCase().includes(searchLower)) ||
              getVerifiedCitation(charge)?.toLowerCase().includes(searchLower) ||
              charge.code.toLowerCase().includes(searchLower)) {
            return true;
          }
          
          const nameEs = charge.nameEs || translateChargeName(charge.name) || '';
          const descriptionEs = charge.descriptionEs || translateDescription(charge.description) || '';

          return nameEs.toLowerCase().includes(searchLower) ||
                 descriptionEs.toLowerCase().includes(searchLower) ||
                 (charge.nameZh ?? "").toLowerCase().includes(searchLower) ||
                 (charge.descriptionZh ?? "").toLowerCase().includes(searchLower);
        });
      }
      
      // Filter by category (felony, misdemeanor, infraction)
      if (category && typeof category === 'string') {
        charges = charges.filter(charge =>
          charge.category === category || charge.categories?.includes(category as CriminalCharge["category"]),
        );
      }

      // Filter by named charge group (e.g. "Public Order", "Violent Crimes")
      if (group && typeof group === 'string' && chargeCategories[group]) {
        const groupIds = new Set(chargeCategories[group]);
        charges = charges.filter(charge => groupIds.has(charge.id));
      }
      
      const page = paginateCharges(charges, totalAvailable, requestedLanguage, pageRequest);
      if (!page) return res.status(409).json({ success: false, error: "Charge catalog changed; restart the lookup" });
      charges = page.charges;
      
      // Return simplified charge data for the selector with localized fields
      const simplifiedCharges = charges.map(charge => {
        let name = charge.name;
        let description = charge.description;
        let maxPenalty = charge.maxPenalty;
        
        if (requestedLanguage === "es") {
          // Use direct field translations if available, otherwise use translation functions
          name = charge.nameEs || translateChargeName(charge.name) || charge.name;
          description = charge.descriptionEs || translateDescription(charge.description) || charge.description;
          maxPenalty = charge.maxPenaltyEs || charge.maxPenalty;
        } else if (requestedLanguage === "zh") {
          name = charge.nameZh || charge.name;
          description = charge.descriptionZh || charge.description;
          maxPenalty = charge.maxPenaltyZh || charge.maxPenalty;
        }
        
        const instructionRef = getInstructionRef(charge);
        const instructionUrl = getInstructionUrl(charge);
        const verifiedCitation = getVerifiedCitation(charge);
        return {
          id: charge.id,
          // Only include `code` when the citation has been verified against a primary source.
          // Synthesized codes must not appear in the API response — callers should rely on
          // `citation` (the human-readable verified form) instead.
          ...(verifiedCitation && charge.code ? { code: charge.code } : {}),
          /** Verified statute citation (e.g. "Cal. Penal Code § 212.5(a)"), or null when
           *  no high-confidence citation has been confirmed for this entry. */
          citation: verifiedCitation ?? null,
          name,
          canonicalName: charge.name,
          ...(charge.searchAliases?.length ? { searchAliases: charge.searchAliases } : {}),
          category: charge.category,
          ...(charge.categories ? { categories: charge.categories } : {}),
          description,
          maxPenalty,
          ...(charge.sourceUrls?.length ? { sourceUrls: charge.sourceUrls } : {}),
          ...(instructionRef ? { instructionRef } : {}),
          ...(instructionUrl ? { instructionUrl } : {}),
        };
      });
      
      res.json({ 
        success: true, 
        charges: simplifiedCharges,
        count: simplifiedCharges.length,
        totalAvailable,
        pagination: page.pagination
      });
    } catch (error) {
      errLog("Failed to fetch criminal charges", error);
      res.status(500).json({ success: false, error: "Failed to fetch criminal charges" });
    }
  });

  // Current database-backed provenance for one selectable authority-backed
  // charge.
  // This remains separate from the selector response so a missing/unmigrated
  // source database can never weaken the canonical charge boundary.
  app.get("/api/criminal-charges/:chargeId/sources", searchRateLimiter, async (req, res) => {
    try {
      const normalizedCharge = getChargeById(req.params.chargeId);
      const provenance = normalizedCharge?.jurisdiction === "NY"
        ? await newYorkSourceDatabase.getChargeProvenance(normalizedCharge.id)
        : normalizedCharge?.jurisdiction === "TX"
          ? await texasSourceDatabase.getChargeProvenance(normalizedCharge.id)
        : normalizedCharge?.jurisdiction === "FL"
          ? await floridaSourceDatabase.getChargeProvenance(normalizedCharge.id)
          : normalizedCharge?.jurisdiction === "PA"
          ? await pennsylvaniaSourceDatabase.getChargeProvenance(normalizedCharge.id)
          : normalizedCharge?.jurisdiction === "SC"
          ? await southCarolinaSourceDatabase.getChargeProvenance(normalizedCharge.id)
          : normalizedCharge?.jurisdiction === "IL"
          ? await illinoisSourceDatabase.getChargeProvenance(normalizedCharge.id)
          : normalizedCharge?.jurisdiction === "OH"
          ? await ohioSourceDatabase.getChargeProvenance(normalizedCharge.id)
          : normalizedCharge?.jurisdiction === "GA"
          ? await georgiaSourceDatabase.getChargeProvenance(normalizedCharge.id)
          : normalizedCharge?.jurisdiction === "NC"
          ? await northCarolinaSourceDatabase.getChargeProvenance(normalizedCharge.id)
          : normalizedCharge?.jurisdiction === "CA"
          ? await californiaSourceDatabase.getChargeProvenance(normalizedCharge.id)
          : null;
      if (!provenance) {
        return res.status(404).json({ success: false, error: "Selectable charge provenance not found" });
      }
      res.json({ success: true, provenance });
    } catch (error) {
      errLog("Failed to fetch charge provenance", error);
      res.status(500).json({ success: false, error: "Failed to fetch charge provenance" });
    }
  });

  // Legal Aid Organizations Proximity Search API - Find organizations near a ZIP code
  app.get("/api/legal-aid-organizations/proximity", async (req, res) => {
    try {
      const { zipCode, radius = "50", organizationType, services } = req.query;
      
      if (!zipCode) {
        return res.status(400).json({ success: false, error: "ZIP code required" });
      }

      // Geocode the ZIP code using Nominatim (with address details to get state)
      const geocodeUrl = `https://nominatim.openstreetmap.org/search?postalcode=${zipCode}&country=us&format=json&limit=1&addressdetails=1`;
      const geocodeResponse = await fetch(geocodeUrl, {
        headers: {
          'User-Agent': 'OpenDefender/1.0'
        }
      });
      
      if (!geocodeResponse.ok) {
        return res.status(500).json({ success: false, error: "Geocoding failed" });
      }

      const geocodeData = await geocodeResponse.json();
      
      if (!geocodeData || geocodeData.length === 0) {
        return res.status(404).json({ success: false, error: "ZIP code not found" });
      }

      const { lat: userLat, lon: userLon, address } = geocodeData[0];
      const radiusMiles = parseFloat(radius as string);
      if (isNaN(radiusMiles) || radiusMiles <= 0 || radiusMiles > 500) {
        return res.status(400).json({ success: false, error: "Invalid radius: must be a number between 1 and 500 miles" });
      }
      
      // Extract state abbreviation from geocode result
      // Nominatim provides ISO3166-2-lvl4 like "US-CA" or full state name
      let userState: string | undefined;
      if (address?.['ISO3166-2-lvl4']) {
        // Extract state code from "US-CA" format
        userState = address['ISO3166-2-lvl4'].split('-')[1];
      } else if (address?.state) {
        // Fallback: map full state name to abbreviation
        const stateMap: Record<string, string> = {
          'Alabama': 'AL', 'Alaska': 'AK', 'Arizona': 'AZ', 'Arkansas': 'AR', 'California': 'CA',
          'Colorado': 'CO', 'Connecticut': 'CT', 'Delaware': 'DE', 'Florida': 'FL', 'Georgia': 'GA',
          'Hawaii': 'HI', 'Idaho': 'ID', 'Illinois': 'IL', 'Indiana': 'IN', 'Iowa': 'IA',
          'Kansas': 'KS', 'Kentucky': 'KY', 'Louisiana': 'LA', 'Maine': 'ME', 'Maryland': 'MD',
          'Massachusetts': 'MA', 'Michigan': 'MI', 'Minnesota': 'MN', 'Mississippi': 'MS', 'Missouri': 'MO',
          'Montana': 'MT', 'Nebraska': 'NE', 'Nevada': 'NV', 'New Hampshire': 'NH', 'New Jersey': 'NJ',
          'New Mexico': 'NM', 'New York': 'NY', 'North Carolina': 'NC', 'North Dakota': 'ND', 'Ohio': 'OH',
          'Oklahoma': 'OK', 'Oregon': 'OR', 'Pennsylvania': 'PA', 'Rhode Island': 'RI', 'South Carolina': 'SC',
          'South Dakota': 'SD', 'Tennessee': 'TN', 'Texas': 'TX', 'Utah': 'UT', 'Vermont': 'VT',
          'Virginia': 'VA', 'Washington': 'WA', 'West Virginia': 'WV', 'Wisconsin': 'WI', 'Wyoming': 'WY',
          'District of Columbia': 'DC'
        };
        userState = stateMap[address.state];
      }

      // Get all organizations (optionally filtered by type AND state)
      const allOrgs = await storage.getLegalAidOrganizations(
        userState, // Filter by the ZIP code's state
        organizationType as string
      );

      // Haversine formula to calculate distance
      const calculateDistance = (lat1: number, lon1: number, lat2: number, lon2: number): number => {
        const R = 3959; // Earth's radius in miles
        const dLat = (lat2 - lat1) * Math.PI / 180;
        const dLon = (lon2 - lon1) * Math.PI / 180;
        const a = 
          Math.sin(dLat/2) * Math.sin(dLat/2) +
          Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
          Math.sin(dLon/2) * Math.sin(dLon/2);
        const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
        return R * c;
      };

      // Filter by services if provided (comma-separated list)
      let filteredOrgs = allOrgs;
      if (services && typeof services === 'string') {
        const requestedServices = services.split(',').map(s => s.trim().toLowerCase());
        filteredOrgs = allOrgs.filter(org => {
          if (!org.services || org.services.length === 0) return false;
          const orgServices = org.services.map(s => s.toLowerCase());
          return requestedServices.some(rs => 
            orgServices.some(os => os.includes(rs) || rs.includes(os))
          );
        });
        // Fallback: if no matches with services filter, include all orgs
        if (filteredOrgs.length === 0) {
          filteredOrgs = allOrgs;
        }
      }

      // Calculate distances for all organizations
      const allOrgsWithDistance = filteredOrgs
        .filter(org => org.latitude && org.longitude) // Only include orgs with coordinates
        .map(org => {
          const distance = calculateDistance(
            parseFloat(userLat),
            parseFloat(userLon),
            parseFloat(org.latitude!),
            parseFloat(org.longitude!)
          );
          return { ...org, distance };
        })
        .sort((a, b) => a.distance - b.distance);

      // First try to find organizations within the radius
      let organizationsWithDistance = allOrgsWithDistance.filter(org => org.distance <= radiusMiles);

      // Fallback: If no organizations within radius, return the closest one
      if (organizationsWithDistance.length === 0 && allOrgsWithDistance.length > 0) {
        organizationsWithDistance = [allOrgsWithDistance[0]]; // Return just the closest
      }

      res.json({
        success: true,
        organizations: organizationsWithDistance,
        count: organizationsWithDistance.length,
        zipCode,
        state: userState,
        radius: radiusMiles,
        fallbackUsed: organizationsWithDistance.length === 1 && allOrgsWithDistance.length > 0 && organizationsWithDistance[0].distance > radiusMiles
      });
    } catch (error) {
      errLog("Failed to fetch organizations by proximity", error);
      res.status(500).json({ success: false, error: "Proximity search failed" });
    }
  });

  // Court Data API
  app.get("/api/court-data/:jurisdiction", async (req, res) => {
    try {
      const { jurisdiction } = req.params;
      const courts = await storage.getCourtData(jurisdiction);
      const localInfo = await legalDataService.getLocalCourtInfo(jurisdiction);
      
      res.json({ 
        success: true, 
        courts,
        localInfo: localInfo.success ? localInfo : null
      });
    } catch (error) {
      errLog("Failed to fetch court data", error);
      res.status(500).json({ success: false, error: "Failed to fetch court data" });
    }
  });

  // Case Law Search API - supports both keyword and semantic search
  app.get("/api/case-law/search", searchRateLimiter, async (req, res) => {
    try {
      const { q: query, jurisdiction, search_type } = req.query;

      if (!query) {
        return res.status(400).json({ success: false, error: "Query parameter required" });
      }

      const validation = validateSearchQuery(query);
      if (!validation.valid) {
        return res.status(400).json({ success: false, error: validation.error });
      }

      const searchType = (search_type as string) === 'semantic' ? 'semantic' : 'keyword';

      const results = await legalDataService.searchCaseLaw(
        query as string,
        jurisdiction as string,
        searchType
      );

      res.json(results);
    } catch (error) {
      errLog("Case law search failed", error);
      res.status(500).json({ success: false, error: "Search failed" });
    }
  });

  // Semantic Search API - natural language case law search
  app.get("/api/case-law/semantic-search", searchRateLimiter, async (req, res) => {
    try {
      const { q: query, jurisdiction, keyword_filter } = req.query;

      if (!query) {
        return res.status(400).json({ success: false, error: "Query parameter required" });
      }

      const validation = validateSearchQuery(query);
      if (!validation.valid) {
        return res.status(400).json({ success: false, error: validation.error });
      }

      const results = await legalDataService.semanticSearchCaseLaw(
        query as string,
        jurisdiction as string,
        keyword_filter as string
      );

      res.json(results);
    } catch (error) {
      errLog("Semantic search failed", error);
      res.status(500).json({ success: false, error: "Semantic search failed" });
    }
  });

  // Hybrid Search API - combines keywords with natural language
  app.get("/api/case-law/hybrid-search", searchRateLimiter, async (req, res) => {
    try {
      const { natural_language, keywords, jurisdiction } = req.query;

      if (!natural_language || !keywords) {
        return res.status(400).json({
          success: false,
          error: "Both natural_language and keywords parameters required"
        });
      }

      const nlValidation = validateSearchQuery(natural_language);
      if (!nlValidation.valid) {
        return res.status(400).json({ success: false, error: `natural_language: ${nlValidation.error}` });
      }

      const kwValidation = validateSearchQuery(keywords);
      if (!kwValidation.valid) {
        return res.status(400).json({ success: false, error: `keywords: ${kwValidation.error}` });
      }

      const results = await legalDataService.hybridSearchCaseLaw(
        natural_language as string,
        keywords as string,
        jurisdiction as string
      );

      res.json(results);
    } catch (error) {
      errLog("Hybrid search failed", error);
      res.status(500).json({ success: false, error: "Hybrid search failed" });
    }
  });

  // ============================================================================
  // SITE-WIDE SEARCH API
  // ============================================================================

  // Initialize search index on startup
  buildSearchIndex();

  // Site-wide search - searches all site content (glossary, charges, programs, etc.)
  app.get("/api/site-search", searchRateLimiter, async (req, res) => {
    try {
      const { q: query, lang, types, jurisdiction, limit, offset } = req.query;
      
      if (!query || typeof query !== 'string' || query.trim().length === 0) {
        return res.status(400).json({ success: false, error: "Query parameter 'q' is required" });
      }

      const requestedSearchLanguage = typeof lang === "string" ? lang.toLowerCase() : "";
      const language = (
        requestedSearchLanguage.startsWith("es")
          ? "es"
          : requestedSearchLanguage.startsWith("zh")
            ? "zh"
            : "en"
      ) as "en" | "es" | "zh";
      const typeFilters = types ? (types as string).split(',') : undefined;
      const currentAuthoritySelectableIds = await getCurrentAuthoritySelectableChargeIds();
      addChargesToSearchIndex(
        getChargesByJurisdiction("PA").filter((charge) =>
          currentAuthoritySelectableIds.has(charge.id),
        ),
      );
      
      const searchResult = search({
        query: query.trim(),
        language,
        filters: {
          types: typeFilters as any,
          jurisdiction: jurisdiction as string,
          // Keep withheld authority charges out of site search and its totals
          // as well.
          chargeIds: [...currentAuthoritySelectableIds].map((id) => `charge-${id}`),
        },
        limit: limit ? parseInt(limit as string, 10) : 20,
        offset: offset ? parseInt(offset as string, 10) : 0,
      });

      res.json({
        success: true,
        ...searchResult,
      });
    } catch (error) {
      errLog("Site search failed", error);
      res.status(500).json({ success: false, error: "Search failed" });
    }
  });

  // Get search index statistics
  app.get("/api/site-search/stats", async (req, res) => {
    try {
      const stats = getSearchIndexStats();
      res.json({ success: true, ...stats });
    } catch (error) {
      errLog("Failed to get search stats", error);
      res.status(500).json({ success: false, error: "Failed to get stats" });
    }
  });

  // LOCUS Municipal Ordinance Lookup
  // Queries LOCUS-v1 (LocalLaws/UC Berkeley, CC-BY-NC-4.0) for local ordinance text
  // relevant to charges commonly prosecuted under city/county code.
  app.get("/api/local-ordinance", searchRateLimiter, async (req, res) => {
    try {
      const { state, query } = req.query;

      if (!state || typeof state !== 'string') {
        return res.status(400).json({ success: false, error: 'state parameter required (2-letter postal code)' });
      }
      if (!query || typeof query !== 'string') {
        return res.status(400).json({ success: false, error: 'query parameter required' });
      }

      const stateCode = normalizeStateCode(state);
      if (!stateCode) {
        return res.status(400).json({ success: false, error: 'Unrecognized state value' });
      }

      const sanitizedQuery = query.slice(0, 100).trim();
      if (!sanitizedQuery) {
        return res.status(400).json({ success: false, error: 'query must not be empty' });
      }

      const result = await locusSearch(sanitizedQuery, stateCode);

      res.json({
        success: true,
        found: result !== null,
        result: result ?? null,
        attribution: 'LOCUS-v1 (LocalLaws / UC Berkeley, CC-BY-NC-4.0) · https://huggingface.co/datasets/LocalLaws/LOCUS-v1',
      });
    } catch (error) {
      errLog('LOCUS ordinance lookup route error', error);
      res.status(500).json({ success: false, error: 'Lookup failed' });
    }
  });

  // Statutes Search API - Search federal statutes (must come before :jurisdiction)
  app.get("/api/statutes/search/federal", async (req, res) => {
    try {
      const { q: query, title, section } = req.query;
      const results = await legalDataService.searchFederalStatutes(
        (query as string) || '',
        title as string,
        section as string
      );
      res.json(results);
    } catch (error) {
      errLog("Federal statute search failed", error);
      res.status(500).json({ success: false, error: "Search failed" });
    }
  });

  // Statute Database Seeding endpoints (must come before :jurisdiction)
  // California's narrow authority database uses official references and
  // versioned fingerprints; it deliberately does not call OpenLaws.
  app.post("/api/statutes/sources/california/seed", adminRateLimiter, requireAdminAuth, async (_req, res) => {
    try {
      const result = await californiaSourceDatabase.seed();
      res.status(result.success ? 200 : 500).json(result);
    } catch (error) {
      if (error instanceof CaliforniaImportBlockedError) {
        return res.status(409).json({
          success: false,
          error: error.message,
          code: "CALIFORNIA_IMPORT_BLOCKED",
        });
      }
      errLog("California source database seeding failed", error);
      res.status(500).json({ success: false, error: "California source database seeding failed" });
    }
  });

  app.get("/api/statutes/sources/california/status", searchRateLimiter, async (_req, res) => {
    try {
      const status = await californiaSourceDatabase.getStatus();
      res.json({ success: true, ...status });
    } catch (error) {
      errLog("Failed to fetch California source database status", error);
      res.status(500).json({ success: false, error: "Failed to fetch California source database status" });
    }
  });

  app.post("/api/statutes/sources/new-york/seed", adminRateLimiter, requireAdminAuth, async (_req, res) => {
    try {
      const result = await newYorkSourceDatabase.seed(await fetchNewYorkAuthorityManifest());
      res.status(result.success ? 200 : 500).json(result);
    } catch (error) {
      errLog("New York source database seeding failed", error);
      res.status(500).json({ success: false, error: "New York source database seeding failed" });
    }
  });

  app.get("/api/statutes/sources/new-york/status", searchRateLimiter, async (_req, res) => {
    try {
      const status = await newYorkSourceDatabase.getStatus();
      res.json({ success: true, ...status });
    } catch (error) {
      errLog("Failed to fetch New York source database status", error);
      res.status(500).json({ success: false, error: "Failed to fetch New York source database status" });
    }
  });

  app.post("/api/statutes/sources/texas/seed", adminRateLimiter, requireAdminAuth, async (_req, res) => {
    try {
      const result = await texasSourceDatabase.seed(loadTexasAuthorityManifest());
      res.status(result.success ? 200 : 500).json(result);
    } catch (error) {
      errLog("Texas source database seeding failed", error);
      res.status(500).json({ success: false, error: "Texas source database seeding failed" });
    }
  });

  app.get("/api/statutes/sources/texas/status", searchRateLimiter, async (_req, res) => {
    try {
      const status = await texasSourceDatabase.getStatus();
      res.json({ success: true, ...status });
    } catch (error) {
      errLog("Failed to fetch Texas source database status", error);
      res.status(500).json({ success: false, error: "Failed to fetch Texas source database status" });
    }
  });

  const pendingTexasSnapshotsHandler = async (_req: Request, res: Response) => {
    try {
      const snapshots = await texasSourceDatabase.getPendingSnapshots();
      return res.json({ success: true, snapshots });
    } catch (error) {
      errLog("Failed to fetch pending Texas source snapshots", error);
      return res.status(500).json({
        success: false,
        error: "Failed to fetch pending Texas source snapshots",
      });
    }
  };
  app.get(
    "/api/statutes/sources/texas/pending-review",
    adminRateLimiter,
    requireAdminAuth,
    pendingTexasSnapshotsHandler,
  );
  // Short alias retained for API clients that use the resource name directly.
  app.get(
    "/api/statutes/sources/texas/pending",
    adminRateLimiter,
    requireAdminAuth,
    pendingTexasSnapshotsHandler,
  );

  const texasReviewDecisionsHandler = async (_req: Request, res: Response) => {
    try {
      const decisions = await texasSourceDatabase.getReviewDecisions();
      return res.json({ success: true, decisions });
    } catch (error) {
      errLog("Failed to fetch Texas source review decisions", error);
      return res.status(500).json({
        success: false,
        error: "Failed to fetch Texas source review decisions",
      });
    }
  };
  app.get(
    "/api/statutes/sources/texas/review-decisions",
    adminRateLimiter,
    requireAdminAuth,
    texasReviewDecisionsHandler,
  );

  const texasSnapshotReviewHandler = async (req: Request, res: Response) => {
    const { decision, reviewer, note } = req.body as {
      decision?: unknown;
      reviewer?: unknown;
      note?: unknown;
    };
    if ((decision !== "approve" && decision !== "reject") ||
        typeof reviewer !== "string" ||
        (note !== undefined && typeof note !== "string")) {
      return res.status(400).json({
        success: false,
        error: "decision, reviewer, and optional note are required",
      });
    }
    try {
      const result = await texasSourceDatabase.reviewSnapshot({
        snapshotId: req.params.snapshotId,
        decision,
        reviewer,
        note,
      });
      return res.json({ success: true, ...result });
    } catch (error) {
      if (error instanceof AuthoritySourceReviewError) {
        return res.status(error.statusCode).json({ success: false, error: error.message });
      }
      errLog("Failed to review Texas source snapshot", error);
      return res.status(500).json({
        success: false,
        error: "Failed to review Texas source snapshot",
      });
    }
  };
  app.post(
    "/api/statutes/sources/texas/review/:snapshotId",
    attorneyReviewWriteLimiter,
    requireAdminAuth,
    texasSnapshotReviewHandler,
  );
  // Alias for clients that model the pending snapshot as the route resource.
  app.post(
    "/api/statutes/sources/texas/pending-review/:snapshotId",
    attorneyReviewWriteLimiter,
    requireAdminAuth,
    texasSnapshotReviewHandler,
  );

  app.post("/api/statutes/sources/florida/seed", adminRateLimiter, requireAdminAuth, async (_req, res) => {
    try {
      const result = await floridaSourceDatabase.seed(loadFloridaAuthorityManifest());
      res.status(result.success ? 200 : 500).json(result);
    } catch (error) {
      errLog("Florida source database seeding failed", error);
      res.status(500).json({ success: false, error: "Florida source database seeding failed" });
    }
  });

  app.get("/api/statutes/sources/florida/status", searchRateLimiter, async (_req, res) => {
    try {
      const status = await floridaSourceDatabase.getStatus();
      res.json({ success: true, ...status });
    } catch (error) {
      errLog("Failed to fetch Florida source database status", error);
      res.status(500).json({ success: false, error: "Failed to fetch Florida source database status" });
    }
  });

  app.post("/api/statutes/sources/pennsylvania/seed", adminRateLimiter, requireAdminAuth, async (_req, res) => {
    try {
      const result = await pennsylvaniaSourceDatabase.seed(loadPennsylvaniaAuthorityManifest());
      res.status(result.success ? 200 : 500).json(result);
    } catch (error) {
      errLog("Pennsylvania source database seeding failed", error);
      res.status(500).json({ success: false, error: "Pennsylvania source database seeding failed" });
    }
  });

  app.get("/api/statutes/sources/pennsylvania/status", searchRateLimiter, async (_req, res) => {
    try {
      const status = await pennsylvaniaSourceDatabase.getStatus();
      res.json({ success: true, ...status });
    } catch (error) {
      errLog("Failed to fetch Pennsylvania source database status", error);
      res.status(500).json({ success: false, error: "Failed to fetch Pennsylvania source database status" });
    }
  });

  app.post("/api/statutes/sources/south-carolina/seed", adminRateLimiter, requireAdminAuth, async (_req, res) => {
    try {
      const result = await southCarolinaSourceDatabase.seed(loadSouthCarolinaAuthorityManifest());
      res.status(result.success ? 200 : 500).json(result);
    } catch (error) {
      errLog("South Carolina source database seeding failed", error);
      res.status(500).json({ success: false, error: "South Carolina source database seeding failed" });
    }
  });

  app.get("/api/statutes/sources/south-carolina/status", searchRateLimiter, async (_req, res) => {
    try {
      const status = await southCarolinaSourceDatabase.getStatus();
      res.json({ success: true, ...status });
    } catch (error) {
      errLog("Failed to fetch South Carolina source database status", error);
      res.status(500).json({ success: false, error: "Failed to fetch South Carolina source database status" });
    }
  });

  app.post("/api/statutes/sources/illinois/seed", adminRateLimiter, requireAdminAuth, async (_req, res) => {
    try {
      const result = await illinoisSourceDatabase.seed(loadIllinoisAuthorityManifest());
      res.status(result.success ? 200 : 500).json(result);
    } catch (error) {
      errLog("Illinois source database seeding failed", error);
      res.status(500).json({ success: false, error: "Illinois source database seeding failed" });
    }
  });

  app.get("/api/statutes/sources/illinois/status", searchRateLimiter, async (_req, res) => {
    try {
      const status = await illinoisSourceDatabase.getStatus();
      res.json({ success: true, ...status });
    } catch (error) {
      errLog("Failed to fetch Illinois source database status", error);
      res.status(500).json({ success: false, error: "Failed to fetch Illinois source database status" });
    }
  });

  app.post("/api/statutes/sources/ohio/seed", adminRateLimiter, requireAdminAuth, async (_req, res) => {
    try {
      const result = await ohioSourceDatabase.seed(loadOhioAuthorityManifest());
      res.status(result.success ? 200 : 500).json(result);
    } catch (error) {
      errLog("Ohio source database seeding failed", error);
      res.status(500).json({ success: false, error: "Ohio source database seeding failed" });
    }
  });

  // Operator-only: exact legal text/evidence and review attribution are not
  // public status data. Await work so an external scheduler keeps Autoscale
  // alive; nothing runs or waits on official sources during port startup.
  app.get("/api/statutes/sources/ohio/pilot-refresh", adminRateLimiter, requireAdminAuth, async (_req, res) => {
    try {
      const { getOhioPilotRefreshEvidence } = await import("./services/ohio-pilot-refresh-service");
      res.json(await getOhioPilotRefreshEvidence());
    } catch (error) {
      errLog("Ohio pilot operator status unavailable", error);
      res.status(503).json({ healthy: false, error: "Ohio pilot shared status is unavailable" });
    }
  });
  app.post("/api/statutes/sources/ohio/pilot-refresh", adminRateLimiter, requireAdminAuth, async (_req, res) => {
    try {
      const { runOhioPilotRefresh } = await import("./services/ohio-pilot-refresh-service");
      const result = await runOhioPilotRefresh({ triggeredBy: "authenticated-scheduler" });
      res.status(result.healthy ? 200 : 503).json(result);
    } catch (error) {
      errLog("Ohio pilot scheduled refresh failed", error);
      res.status(503).json({ healthy: false, error: "Ohio pilot refresh failed; inspect operator status" });
    }
  });
  app.post("/api/statutes/sources/ohio/pilot-refresh/retry", adminRateLimiter, requireAdminAuth, async (_req, res) => {
    try {
      const { runOhioPilotRefresh } = await import("./services/ohio-pilot-refresh-service");
      const result = await runOhioPilotRefresh({ force: true, triggeredBy: "authenticated-operator" });
      res.status(result.healthy ? 200 : 503).json(result);
    } catch (error) {
      errLog("Ohio pilot retry failed", error);
      res.status(503).json({ healthy: false, error: "Ohio pilot retry failed; inspect operator status" });
    }
  });
  app.post("/api/statutes/sources/ohio/pilot-refresh/review", adminRateLimiter, requireAdminAuth, async (req, res) => {
    const { reviewOhioPilotRefresh, OhioPilotReviewError } = await import("./services/ohio-pilot-refresh-service");
    try {
      const result = await reviewOhioPilotRefresh(req.body);
      res.status(result.healthy ? 200 : 409).json(result);
    } catch (error) {
      if (error instanceof OhioPilotReviewError) {
        return res.status(409).json({ healthy: false, error: error.message });
      }
      errLog("Ohio pilot legal review failed", error);
      res.status(503).json({ healthy: false, error: "Ohio pilot review could not be recorded" });
    }
  });
  app.get("/api/statutes/sources/ohio/pending", adminRateLimiter, requireAdminAuth, async (_req, res) => {
    try {
      const { getPendingAuthoritySourceSnapshots } = await import("./services/authority-source-database");
      res.json({ success: true, snapshots: await getPendingAuthoritySourceSnapshots("OH") });
    } catch (error) {
      errLog("Ohio source review queue unavailable", error);
      res.status(503).json({ success: false, error: "Ohio source review queue is unavailable" });
    }
  });
  app.post("/api/statutes/sources/ohio/review/:snapshotId", attorneyReviewWriteLimiter, requireAdminAuth, async (req, res) => {
    const { reviewAuthoritySourceSnapshot, AuthoritySourceReviewError } = await import("./services/authority-source-database");
    const { decision, reviewer, note } = req.body ?? {};
    if (!["approve", "reject"].includes(decision) || typeof reviewer !== "string" ||
        typeof note !== "string" || note.trim().length < 20) {
      return res.status(400).json({ success: false, error: "Supply decision, reviewer and a substantive legal-review note" });
    }
    try {
      const result = await reviewAuthoritySourceSnapshot({
        jurisdiction: "OH", snapshotId: req.params.snapshotId, decision, reviewer, note,
      });
      res.json({ success: true, ...result });
    } catch (error) {
      if (error instanceof AuthoritySourceReviewError) {
        return res.status(error.statusCode).json({ success: false, error: error.message });
      }
      errLog("Ohio source snapshot review failed", error);
      res.status(503).json({ success: false, error: "Ohio source snapshot review failed" });
    }
  });

  app.get("/api/statutes/sources/ohio/status", searchRateLimiter, async (_req, res) => {
    try {
      const status = await ohioSourceDatabase.getStatus();
      res.json({ success: true, ...status });
    } catch (error) {
      errLog("Failed to fetch Ohio source database status", error);
      res.status(500).json({ success: false, error: "Failed to fetch Ohio source database status" });
    }
  });

  app.post("/api/statutes/sources/georgia/seed", adminRateLimiter, requireAdminAuth, async (_req, res) => {
    try {
      const result = await georgiaSourceDatabase.seed(loadGeorgiaAuthorityManifest());
      res.status(result.success ? 200 : 500).json(result);
    } catch (error) {
      errLog("Georgia source database seeding failed", error);
      res.status(500).json({ success: false, error: "Georgia source database seeding failed" });
    }
  });

  app.get("/api/statutes/sources/georgia/status", searchRateLimiter, async (_req, res) => {
    try {
      const status = await georgiaSourceDatabase.getStatus();
      res.json({ success: true, ...status });
    } catch (error) {
      errLog("Failed to fetch Georgia source database status", error);
      res.status(500).json({ success: false, error: "Failed to fetch Georgia source database status" });
    }
  });

  app.post("/api/statutes/sources/north-carolina/seed", adminRateLimiter, requireAdminAuth, async (_req, res) => {
    try {
      const result = await northCarolinaSourceDatabase.seed(loadNorthCarolinaAuthorityManifest());
      res.status(result.success ? 200 : 500).json(result);
    } catch (error) {
      errLog("North Carolina source database seeding failed", error);
      res.status(500).json({ success: false, error: "North Carolina source database seeding failed" });
    }
  });

  app.get("/api/statutes/sources/north-carolina/status", searchRateLimiter, async (_req, res) => {
    try {
      const status = await northCarolinaSourceDatabase.getStatus();
      res.json({ success: true, ...status });
    } catch (error) {
      errLog("Failed to fetch North Carolina source database status", error);
      res.status(500).json({ success: false, error: "Failed to fetch North Carolina source database status" });
    }
  });

  // Seed database with stateStatutesSeed data
  // SECURITY: Protected with admin auth and rate limiting
  app.post("/api/statutes/seed", adminRateLimiter, requireAdminAuth, async (req, res) => {
    try {
      devLog('api', 'Starting statute database seeding...');
      const result = await statuteSeeder.seedDatabase();
      res.json(result);
    } catch (error) {
      errLog("Seeding failed", error);
      res.status(500).json({ success: false, error: "Seeding failed" });
    }
  });

  // Get seeding status
  app.get("/api/statutes/seed-status", searchRateLimiter, async (req, res) => {
    try {
      const status = await statuteSeeder.getSeedingStatus();
      res.json({ success: true, ...status });
    } catch (error) {
      errLog("Failed to fetch seeding status", error);
      res.status(500).json({ success: false, error: "Failed to fetch status" });
    }
  });

  // ============================================================================
  // ADMIN: Key verification endpoint
  // A lightweight endpoint used by all admin pages to validate the admin key
  // without depending on any specific data store or feature endpoint.
  // Returns 200 OK if the x-admin-api-key header matches ADMIN_TOKEN; 401 otherwise.
  app.get("/api/admin/verify-key", adminRateLimiter, requireAdminAuth, (_req, res) => {
    res.json({ ok: true });
  });

  // Admin-only: expose the deterministic source-readiness gate used before
  // opening another jurisdiction. This reads committed manifests and seeds;
  // it never calls a legislative source from an HTTP request.
  app.get(
    "/api/admin/source-coverage",
    adminRateLimiter,
    requireAdminAuth,
    (_req, res) => {
      try {
        res.json({ success: true, ...buildSourceCoverageReport() });
      } catch (error) {
        errLog("Failed to build public-source coverage report", error);
        res.status(500).json({
          success: false,
          error: "Source coverage report is unavailable",
        });
      }
    },
  );

  // Admin-only: expose the South Carolina alias decision ledger alongside the
  // exact manifest evidence counsel needs to review each proposed mapping.
  // This intentionally returns metadata only, never stored statute text.
  app.get(
    "/api/admin/south-carolina-title-alias-review",
    adminRateLimiter,
    requireAdminAuth,
    (_req, res) => {
      try {
        res.json({
          success: true,
          ...buildSouthCarolinaTitleAliasReviewTracker(loadSouthCarolinaAuthorityManifest()),
        });
      } catch (error) {
        errLog("Failed to build South Carolina title alias review tracker", error);
        res.status(500).json({
          success: false,
          error: "South Carolina title alias review tracker is unavailable",
        });
      }
    },
  );

  // GET /api/admin/provider-metrics
  // Returns aggregate provider availability and latency only. The underlying
  // table contains no request parameters, citations, prompts, or case data.
  app.get("/api/admin/provider-metrics", adminRateLimiter, requireAdminAuth, async (req, res) => {
    const rawDays = req.query.days === undefined ? 30 : Number(req.query.days);
    if (!Number.isInteger(rawDays) || rawDays < 1 || rawDays > 90) {
      return res.status(400).json({
        success: false,
        error: "days must be an integer between 1 and 90",
      });
    }

    try {
      const report = await getProviderMetrics(rawDays);
      return res.json({ success: true, ...report });
    } catch (error) {
      errLog("Failed to load provider metrics", error);
      return res.status(500).json({
        success: false,
        error: "Failed to load provider metrics",
      });
    }
  });

  // ============================================================================
  // ADMIN: Attorney Review Status API
  // Stores checklist item status server-side so all team members share one view.
  // All endpoints require x-admin-api-key header.
  // ============================================================================

  // GET /api/admin/attorney-review-status
  // Returns all stored item states as a flat object keyed by item ID.
  app.get("/api/admin/attorney-review-status", adminRateLimiter, requireAdminAuth, async (_req, res) => {
    try {
      const { db } = await import("./db.js");
      const { attorneyReviewItems } = await import("../shared/schema.js");
      const rows = await db.select().from(attorneyReviewItems);
      const result: Record<string, { status: string; reviewedBy: string; reviewedDate: string; notes: string }> = {};
      for (const row of rows) {
        result[row.itemId] = {
          status: row.status,
          reviewedBy: row.reviewedBy,
          reviewedDate: row.reviewedDate,
          notes: row.notes,
        };
      }
      res.json({ success: true, items: result });
    } catch (err) {
      errLog("Failed to load attorney review status", err);
      res.status(500).json({ success: false, error: "Failed to load review status" });
    }
  });

  // PUT /api/admin/attorney-review-status/:itemId
  // Upserts a single checklist item's state.
  app.put("/api/admin/attorney-review-status/:itemId", attorneyReviewWriteLimiter, requireAdminAuth, async (req, res) => {
    try {
      const { itemId } = req.params;
      if (!itemId || itemId.length > 20) {
        return res.status(400).json({ success: false, error: "Invalid itemId" });
      }
      const { status, reviewedBy, reviewedDate, notes } = req.body as Record<string, string>;
      const validStatuses = ["pending", "in-review", "cleared"];
      if (!validStatuses.includes(status)) {
        return res.status(400).json({ success: false, error: "Invalid status" });
      }
      if (typeof reviewedBy !== "string" || reviewedBy.length > 200) {
        return res.status(400).json({ success: false, error: "Invalid reviewedBy" });
      }
      if (typeof reviewedDate !== "string" || reviewedDate.length > 20) {
        return res.status(400).json({ success: false, error: "Invalid reviewedDate" });
      }
      if (typeof notes !== "string" || notes.length > 10000) {
        return res.status(400).json({ success: false, error: "Notes too long" });
      }

      const { db } = await import("./db.js");
      const { attorneyReviewItems } = await import("../shared/schema.js");

      await db
        .insert(attorneyReviewItems)
        .values({ itemId, status, reviewedBy, reviewedDate, notes, updatedAt: new Date() })
        .onConflictDoUpdate({
          target: attorneyReviewItems.itemId,
          set: { status, reviewedBy, reviewedDate, notes, updatedAt: new Date() },
        });

      res.json({ success: true });
    } catch (err) {
      errLog("Failed to save attorney review status", err);
      res.status(500).json({ success: false, error: "Failed to save review status" });
    }
  });

  // DELETE /api/admin/attorney-review-status (reset all)
  // Deletes all rows, resetting every item to pending.
  app.delete("/api/admin/attorney-review-status", attorneyReviewWriteLimiter, requireAdminAuth, async (_req, res) => {
    try {
      const { db } = await import("./db.js");
      const { attorneyReviewItems } = await import("../shared/schema.js");
      await db.delete(attorneyReviewItems);
      res.json({ success: true });
    } catch (err) {
      errLog("Failed to reset attorney review status", err);
      res.status(500).json({ success: false, error: "Failed to reset review status" });
    }
  });

  // ADMIN: Citation Review API
  // All endpoints require x-admin-api-key header.
  // ============================================================================

  const REVIEW_STATE_PATH = path.join(process.cwd(), "scripts/data-review/citation-review-state.json");

  function loadReviewState(): Record<string, any> {
    try {
      if (!fs.existsSync(REVIEW_STATE_PATH)) return { schemaVersion: 1, reviews: {} };
      return JSON.parse(fs.readFileSync(REVIEW_STATE_PATH, "utf-8"));
    } catch {
      return { schemaVersion: 1, reviews: {} };
    }
  }

  function saveReviewState(state: Record<string, any>): void {
    const reviewed = Object.values(state.reviews as Record<string, any>).filter(
      (r: any) => r.status !== "pending"
    ).length;
    state.lastUpdated = new Date().toISOString();
    state.totalReviewed = reviewed;
    fs.writeFileSync(REVIEW_STATE_PATH, JSON.stringify(state, null, 2));
  }

  // GET /api/admin/citation-review/charges
  // Returns all charge entries grouped by slug, with review state merged in.
  // Optional query params: ?slug=murder-in-the-first-degree  ?state=AL  ?status=pending
  app.get("/api/admin/citation-review/charges", adminRateLimiter, requireAdminAuth, (req, res) => {
    try {
      const { CHARGE_CITATIONS } = require("../shared/criminal-charge-citations.js");
      const reviewState = loadReviewState();
      const reviews = reviewState.reviews as Record<string, any>;

      const filterSlug = req.query.slug as string | undefined;
      const filterState = (req.query.state as string | undefined)?.toUpperCase();
      const filterStatus = req.query.status as string | undefined;

      // Build structured response: array of entries with review state merged
      const entries = Object.entries(CHARGE_CITATIONS as Record<string, any>)
        .map(([id, rec]: [string, any]) => {
          const m = id.match(/^([a-z]{2,3})-(.+)$/);
          const jurisdiction = m ? m[1].toUpperCase() : id;
          const slug = m ? m[2] : id;
          const review = reviews[id] ?? { status: "pending" };
          return {
            id,
            jurisdiction,
            slug,
            citation: rec.citation,
            alternateCitations: rec.alternateCitations,
            confidence: rec.confidence,
            lastVerified: rec.lastVerified,
            source: rec.source,
            reviewStatus: review.status ?? "pending",
            reviewedAt: review.reviewedAt ?? null,
            correctedCitation: review.correctedCitation ?? null,
            sourceUrl: review.sourceUrl ?? null,
            notes: review.notes ?? null,
          };
        })
        .filter((e) => {
          if (filterSlug && e.slug !== filterSlug) return false;
          if (filterState && e.jurisdiction !== filterState) return false;
          if (filterStatus && e.reviewStatus !== filterStatus) return false;
          return true;
        });

      // Group by slug for the review UI
      const bySlug: Record<string, any> = {};
      for (const entry of entries) {
        if (!bySlug[entry.slug]) bySlug[entry.slug] = [];
        bySlug[entry.slug].push(entry);
      }

      res.json({ success: true, entries, bySlug, total: entries.length });
    } catch (err) {
      errLog("Failed to load citation charges", err);
      res.status(500).json({ success: false, error: "Failed to load citation data" });
    }
  });

  // GET /api/admin/citation-review/progress
  // Returns review progress summary.
  app.get("/api/admin/citation-review/progress", adminRateLimiter, requireAdminAuth, (req, res) => {
    try {
      const { CHARGE_CITATIONS } = require("../shared/criminal-charge-citations.js");
      const reviewState = loadReviewState();
      const reviews = reviewState.reviews as Record<string, any>;
      const total = Object.keys(CHARGE_CITATIONS).length;
      const reviewed = Object.values(reviews).filter((r: any) => r.status !== "pending").length;
      const verified = Object.values(reviews).filter((r: any) => r.status === "verified").length;
      const corrected = Object.values(reviews).filter((r: any) => r.status === "corrected").length;
      const flagged = Object.values(reviews).filter((r: any) => r.status === "flagged").length;

      // Unique slugs
      const slugSet = new Set(
        Object.keys(CHARGE_CITATIONS).map((id) => id.replace(/^[a-z]{2,3}-/, ""))
      );
      const reviewedSlugs = new Set<string>();
      const pendingSlugs = new Set<string>();
      for (const [id] of Object.entries(CHARGE_CITATIONS)) {
        const slug = id.replace(/^[a-z]{2,3}-/, "");
        const r = reviews[id];
        if (r && r.status !== "pending") reviewedSlugs.add(slug);
        else pendingSlugs.add(slug);
      }

      res.json({
        success: true,
        total,
        reviewed,
        pending: total - reviewed,
        verified,
        corrected,
        flagged,
        percentComplete: ((reviewed / total) * 100).toFixed(1),
        uniqueChargeSlugs: slugSet.size,
        lastUpdated: reviewState.lastUpdated ?? null,
      });
    } catch (err) {
      res.status(500).json({ success: false, error: "Failed to load progress" });
    }
  });

  // POST /api/admin/citation-review/submit
  // Submit review decisions for one or more entries.
  // Body: { reviews: [{ id, status, correctedCitation?, sourceUrl?, notes? }] }
  app.post("/api/admin/citation-review/submit", adminRateLimiter, requireAdminAuth, (req, res) => {
    try {
      const { reviews: incoming } = req.body as {
        reviews: Array<{
          id: string;
          status: "verified" | "corrected" | "flagged" | "pending";
          correctedCitation?: string;
          sourceUrl?: string;
          notes?: string;
        }>;
      };

      if (!Array.isArray(incoming) || incoming.length === 0) {
        return res.status(400).json({ success: false, error: "reviews array required" });
      }

      const state = loadReviewState();
      if (!state.reviews) state.reviews = {};

      for (const item of incoming) {
        if (!item.id || !item.status) continue;
        if (!["verified", "corrected", "flagged", "pending"].includes(item.status)) continue;
        state.reviews[item.id] = {
          status: item.status,
          reviewedAt: new Date().toISOString(),
          correctedCitation: item.correctedCitation ?? null,
          sourceUrl: item.sourceUrl ?? null,
          notes: item.notes ?? null,
        };
      }

      saveReviewState(state);
      opsLog("citation-review", `Saved ${incoming.length} review(s)`);
      res.json({ success: true, saved: incoming.length });
    } catch (err) {
      errLog("Failed to save citation reviews", err);
      res.status(500).json({ success: false, error: "Failed to save review data" });
    }
  });

  // GET /api/admin/citation-review/slugs
  // Returns all unique charge slugs with per-slug progress, for the sidebar nav.
  app.get("/api/admin/citation-review/slugs", adminRateLimiter, requireAdminAuth, (req, res) => {
    try {
      const { CHARGE_CITATIONS } = require("../shared/criminal-charge-citations.js");
      const reviewState = loadReviewState();
      const reviews = reviewState.reviews as Record<string, any>;

      const slugMap: Record<string, { total: number; reviewed: number; verified: number; flagged: number }> = {};
      for (const id of Object.keys(CHARGE_CITATIONS)) {
        const slug = id.replace(/^[a-z]{2,3}-/, "");
        if (!slugMap[slug]) slugMap[slug] = { total: 0, reviewed: 0, verified: 0, flagged: 0 };
        slugMap[slug].total++;
        const r = reviews[id];
        if (r && r.status !== "pending") {
          slugMap[slug].reviewed++;
          if (r.status === "verified") slugMap[slug].verified++;
          if (r.status === "flagged") slugMap[slug].flagged++;
        }
      }

      const slugs = Object.entries(slugMap)
        .map(([slug, stats]) => ({ slug, ...stats }))
        .sort((a, b) => a.slug.localeCompare(b.slug));

      res.json({ success: true, slugs });
    } catch (err) {
      res.status(500).json({ success: false, error: "Failed to load slugs" });
    }
  });

  // Statutes API - Get by jurisdiction with optional search
  app.get("/api/statutes/:jurisdiction", async (req, res) => {
    try {
      const { jurisdiction } = req.params;
      const { q: searchQuery } = req.query;
      const statutes = await legalDataService.getStatutes(jurisdiction, searchQuery as string);
      res.json(statutes);
    } catch (error) {
      errLog("Failed to fetch statutes", error);
      res.status(500).json({ success: false, error: "Failed to fetch statutes" });
    }
  });

  // Sentencing Guidelines API
  app.get("/api/sentencing-guidelines/:jurisdiction", async (req, res) => {
    try {
      const { jurisdiction } = req.params;
      const guidelines = await legalDataService.getSentencingGuidelines(jurisdiction);
      res.json(guidelines);
    } catch (error) {
      errLog("Failed to fetch sentencing guidelines", error);
      res.status(500).json({ success: false, error: "Failed to fetch sentencing guidelines" });
    }
  });

  // Local Resources API - Public Defenders (uses real legal-aid-organizations database)
  app.get("/api/local-resources/public-defenders", async (req, res) => {
    try {
      const { zip } = req.query;
      
      if (!zip || typeof zip !== 'string' || !/^\d{5}$/.test(zip)) {
        return res.status(400).json({ success: false, error: "Valid 5-digit ZIP code required" });
      }

      const geocodeUrl = `https://nominatim.openstreetmap.org/search?postalcode=${zip}&country=us&format=json&limit=1&addressdetails=1`;
      const geocodeResponse = await fetch(geocodeUrl, {
        headers: { 'User-Agent': 'OpenDefender/1.0' }
      });

      if (!geocodeResponse.ok) {
        return res.status(500).json({ success: false, error: "Location lookup failed" });
      }

      const geocodeData = await geocodeResponse.json();
      if (!geocodeData || geocodeData.length === 0) {
        return res.status(404).json({ success: false, error: "ZIP code not found" });
      }

      const { lat: userLat, lon: userLon, address } = geocodeData[0];

      let userState: string | undefined;
      if (address?.['ISO3166-2-lvl4']) {
        userState = address['ISO3166-2-lvl4'].split('-')[1];
      }

      // Include all public defender types: federal PD, local/county PD, and court-appointed programs
      const [federalOrgs, countyOrgs, courtOrgs] = await Promise.all([
        storage.getLegalAidOrganizations(userState, 'public_defender'),
        storage.getLegalAidOrganizations(userState, 'county_public_defender'),
        storage.getLegalAidOrganizations(userState, 'court_appointed_program'),
      ]);
      const allOrgs = [...federalOrgs, ...countyOrgs, ...courtOrgs];

      const calculateDistance = (lat1: number, lon1: number, lat2: number, lon2: number): number => {
        const R = 3959;
        const dLat = (lat2 - lat1) * Math.PI / 180;
        const dLon = (lon2 - lon1) * Math.PI / 180;
        const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
          Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
          Math.sin(dLon/2) * Math.sin(dLon/2);
        return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
      };

      const orgTypeLabel = (type: string): string => {
        switch (type) {
          case 'county_public_defender': return 'Local Public Defender';
          case 'court_appointed_program': return 'Court-Appointed Program';
          default: return 'Federal Public Defender';
        }
      };

      const results = allOrgs
        .filter(org => org.latitude && org.longitude)
        .map(org => ({
          name: org.name,
          orgType: org.organizationType,
          orgTypeLabel: orgTypeLabel(org.organizationType),
          address: [org.address, org.city, org.state, org.zipCode].filter(Boolean).join(', '),
          phone: org.phone || null,
          website: org.website || null,
          hours: 'Mon-Fri 8:00 AM - 5:00 PM',
          services: org.services || [],
          eligibility: org.eligibility || null,
          distance: `${calculateDistance(parseFloat(userLat), parseFloat(userLon), parseFloat(org.latitude!), parseFloat(org.longitude!)).toFixed(1)} miles`,
          distanceValue: calculateDistance(parseFloat(userLat), parseFloat(userLon), parseFloat(org.latitude!), parseFloat(org.longitude!))
        }))
        .sort((a, b) => a.distanceValue - b.distanceValue)
        .slice(0, 10);

      res.json({
        success: true,
        results,
        count: results.length,
        source: "OpenDefender Legal Aid Database",
        zipCode: zip,
        state: userState
      });
    } catch (error) {
      errLog("Failed to search public defenders", error);
      res.status(500).json({ success: false, error: "Search failed" });
    }
  });

  // Local Resources API - Courthouses (uses OpenStreetMap Nominatim for real courthouse data)
  app.get("/api/local-resources/courthouses", async (req, res) => {
    try {
      const { zip } = req.query;
      
      if (!zip || typeof zip !== 'string' || !/^\d{5}$/.test(zip)) {
        return res.status(400).json({ success: false, error: "Valid 5-digit ZIP code required" });
      }

      const geocodeUrl = `https://nominatim.openstreetmap.org/search?postalcode=${zip}&country=us&format=json&limit=1`;
      const geocodeResponse = await fetch(geocodeUrl, {
        headers: { 'User-Agent': 'OpenDefender/1.0' }
      });

      if (!geocodeResponse.ok) {
        return res.status(500).json({ success: false, error: "Location lookup failed" });
      }

      const geocodeData = await geocodeResponse.json();
      if (!geocodeData || geocodeData.length === 0) {
        return res.status(404).json({ success: false, error: "ZIP code not found" });
      }

      const { lat, lon } = geocodeData[0];

      const searchUrl = `https://nominatim.openstreetmap.org/search?q=courthouse&format=json&limit=10&addressdetails=1&viewbox=${parseFloat(lon)-0.5},${parseFloat(lat)+0.5},${parseFloat(lon)+0.5},${parseFloat(lat)-0.5}&bounded=0`;
      const searchResponse = await fetch(searchUrl, {
        headers: { 'User-Agent': 'OpenDefender/1.0' }
      });

      const calculateDistance = (lat1: number, lon1: number, lat2: number, lon2: number): number => {
        const R = 3959;
        const dLat = (lat2 - lat1) * Math.PI / 180;
        const dLon = (lon2 - lon1) * Math.PI / 180;
        const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
          Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
          Math.sin(dLon/2) * Math.sin(dLon/2);
        return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
      };

      let results: any[] = [];

      if (searchResponse.ok) {
        const searchData = await searchResponse.json();
        results = searchData
          .filter((place: any) => place.type === 'courthouse' || place.class === 'amenity' || place.display_name?.toLowerCase().includes('court'))
          .map((place: any) => {
            const dist = calculateDistance(parseFloat(lat), parseFloat(lon), parseFloat(place.lat), parseFloat(place.lon));
            const addr = place.address || {};
            const addressParts = [addr.house_number, addr.road, addr.city || addr.town || addr.village, addr.state, addr.postcode].filter(Boolean);
            return {
              name: place.display_name?.split(',')[0] || 'Courthouse',
              address: addressParts.join(', ') || place.display_name?.split(',').slice(0, 3).join(',').trim(),
              phone: 'Contact courthouse for information',
              website: null,
              hours: 'Mon-Fri 8:30 AM - 4:30 PM (typical hours, verify with courthouse)',
              distance: `${dist.toFixed(1)} miles`,
              distanceValue: dist
            };
          })
          .sort((a: any, b: any) => a.distanceValue - b.distanceValue)
          .slice(0, 10);
      }

      res.json({
        success: true,
        results,
        count: results.length,
        source: "OpenStreetMap",
        zipCode: zip,
        note: results.length === 0 ? "No courthouses found near this ZIP code. Try contacting your local bar association for court information." : undefined
      });
    } catch (error) {
      errLog("Failed to search courthouses", error);
      res.status(500).json({ success: false, error: "Search failed" });
    }
  });

  // Register after intake guards. Clearing invalidates just this
  // browser's pending requests, including retries with no case ID yet.
  const pendingGuidance = new Map<string, Set<Response>>();
  const providerRequests = new WeakMap<Response, AbortController>();
  const trackGuidance = async (req: Request, res: Response, next: NextFunction) => {
    const provider = new AbortController();
    providerRequests.set(res, provider);
    res.once('close', () => {
      if (!res.writableFinished) provider.abort();
    });
    const owner = req.sessionID;
    if (owner) {
      const requests = pendingGuidance.get(owner) ?? new Set<Response>();
      pendingGuidance.set(owner, requests);
      requests.add(res);
      res.once('close', () => {
        requests.delete(res);
        if (!requests.size && pendingGuidance.get(owner) === requests) pendingGuidance.delete(owner);
      });
    }
    const caseId = randomUUID();
    res.locals.guidanceCaseId = caseId;
    if (coordinator) {
      try {
        const ticket = await coordinator.register(owner, caseId, removeCase.bind(null, owner, caseId), false, res.locals.sessionOperationStarted, true);
        if (!ticket) return guidanceWasCleared(req, res) ? endExpiredGuidance(res) : retryGuidance(res);
        if (guidanceWasCleared(req, res)) {
          await coordinator.discard(ticket);
          return endExpiredGuidance(res);
        }
        res.once('close', () => {
          if (!caseTickets.has(caseId)) void coordinator.discard(ticket)
            .catch(() => errLog('Unable to retire intake registration'));
        });
        res.locals.clearTicket = ticket;
      } catch (error) {
        if (error instanceof RegistrationCleared || guidanceWasCleared(req, res)) return endExpiredGuidance(res);
        return retryGuidance(res);
      }
    }
    next();
  };

  function guidanceWasCleared(req: Request, res: Response) {
    return res.destroyed || (!!req.sessionID && !pendingGuidance.get(req.sessionID)?.has(res));
  }

  function retryGuidance(res: Response) {
    if (res.destroyed || res.writableEnded) return;
    if (res.headersSent) {
      res.end('data: {"type":"error","code":"SESSION_UNAVAILABLE"}\n\n');
    } else {
      res.status(503).json({ success: false, code: 'SESSION_UNAVAILABLE' });
    }
  }

  function endExpiredGuidance(res: Response) {
    if (res.destroyed || res.writableEnded) return;
    if (res.headersSent) {
      // Bypass the chunk guard only for this terminal, content-free event.
      res.end('data: {"type":"error","code":"SESSION_EXPIRED"}\n\n');
    } else {
      res.status(409).json({ success: false, code: 'SESSION_EXPIRED' });
    }
  }

  function revokeBrowserWork(owner?: string) {
    if (!owner) return;
    const pending = pendingGuidance.get(owner);
    pendingGuidance.delete(owner);
    publicBatches.revoke(owner);
    // Notify other tabs before a slow provider can turn a clear into a
    // recoverable timeout. Requests still in middleware exit at the first guard.
    for (const response of pending ?? []) {
      providerRequests.get(response)?.abort();
      if (response.locals.guidanceStarted) endExpiredGuidance(response);
    }
  }

  // The in-memory store writes synchronously on entry. Check immediately
  // before that write, after generation and validation have finished.
  // A future asynchronous store must make revocation and commit atomic.
  function discardLateGuidance(req: Request, res: Response, sessionId?: string) {
    if (!guidanceWasCleared(req, res)) return false;
    if (sessionId) {
      const owner = guidanceSessionOwners.get(sessionId);
      if (!owner || owner === req.sessionID) clearSessionCache(sessionId);
    }
    endExpiredGuidance(res);
    return true;
  }

  // Language is a delivery preference, never a free-text prompt or a stored case field.
  function guidanceLanguage(value: unknown): 'en' | 'es' | 'zh' {
    if (typeof value !== 'string') return 'en';
    const language = /^(es|zh)(?:[-_][a-z0-9]{2,8})*$/i.exec(value)?.[1].toLowerCase();
    return language === 'es' || language === 'zh' ? language : 'en';
  }

  // Each submission creates a fresh case, including retries. The browser's
  // session owns the result but cannot select the case or cache identity.
  function parseNewGuidanceCase(body: Request['body'], sessionId: string) {
    return insertLegalCaseSchema.parse({
      ...body,
      sessionId,
      charges: typeof body?.charges === 'string' ? [body.charges] : body?.charges,
      expiresAt: new Date(Date.now() + PRIVATE_RECORD_TTL_MS),
    });
  }

  // Personalized Legal Guidance API (rate limited - expensive AI operations)
  app.post("/api/legal-guidance",
    // 10 KB matches the shared Claude prompt-smuggling boundary.
    aiBodySizeLimit(TEN_KB),
    aiRateLimiter, requireServiceBudget('claude-guidance'), aiDailyLimiter, requireCaptcha, trackGuidance, async (req, res) => {
    const sessionId: string = res.locals.guidanceCaseId;
    try {
      res.locals.guidanceStarted = true;
      const validatedData = parseNewGuidanceCase(req.body, sessionId);
      const resolvedChargeInput = await resolveChargeInput(req.body.chargesUnknown === true ? [] : validatedData.charges, validatedData.jurisdiction);
      if (discardLateGuidance(req, res)) return;
      if (coordinator && !coordinator.usable(res.locals.clearTicket)) return retryGuidance(res);
      if (resolvedChargeInput.hasUnresolved && req.body.chargesUnknown !== true) {
        return res.status(400).json({
          success: false,
          error: 'The saved charge selection is outdated or too broad. Please select the exact current charge, or choose "I don’t know what charges I’m facing."',
          requiresReselection: true,
        });
      }

      // Generate personalized guidance based on case details.
      // These fields are not DB columns on legal_cases, so Zod strips them from
      // validatedData. Re-inject from req.body so the AI prompt sees the full picture
      // (probation status, priors, immigration, dependents, license, subsidized housing) —
      // validated first (extractBackgroundFlags), so an invalid value is dropped and
      // logged rather than reaching the rules engine or the Claude prompt unvalidated.
      const guidanceInput = {
        ...validatedData,
        charges: resolvedChargeInput.ids,
        language: guidanceLanguage(req.body.language),
        caseStage: validatedData.caseStage.trim() || 'unsure',
        chargesUnknown: req.body.chargesUnknown === true || resolvedChargeInput.hasUnresolved,
        ...extractBackgroundFlags(req.body),
      };
      const rawGuidance = await generateLegalGuidance(guidanceInput, providerRequests.get(res)?.signal);
      const guidance = normalizeGuidance({
        ...rawGuidance,
        sessionId,
        generatedAt: new Date().toISOString(),
      }, guidanceCaseData(guidanceInput));
      
      // C-1: Strip incidentDescription before storing — raw user narrative may
      // contain PII (names, addresses, witnesses) that must not persist even in
      // session memory after guidance generation is complete.
      const { incidentDescription: _dropped, ...storableData } = validatedData;
      if (coordinator && !await coordinator.active(res.locals.clearTicket).catch(() => false)) return retryGuidance(res);
      if (discardLateGuidance(req, res, sessionId)) return;
      if (coordinator && !coordinator.usable(res.locals.clearTicket)) return retryGuidance(res);
      const legalCase = await storage.createLegalCase({
        ...storableData,
        expiresAt: new Date(browserDeadline(req.sessionID)),
        charges: resolvedChargeInput.ids,
        guidance,
      });

      if (req.sessionID) {
        guidanceSessionOwners.set(sessionId, req.sessionID);
        if (coordinator) caseTickets.set(sessionId, res.locals.clearTicket);
      }

      if (coordinator && (!await coordinator.confirmSaved(res.locals.clearTicket, req.sessionID, sessionId).catch(() => false)
          || !coordinator.usable(res.locals.clearTicket))) {
        await removeCase(req.sessionID, sessionId, 'unavailable');
        return retryGuidance(res);
      }
      startOptionalSourceEnrichment(
        legalCase.guidance as any,
        {
          jurisdiction: guidanceInput.jurisdiction,
          charges: guidanceInput.charges,
          caseStage: guidanceInput.caseStage,
          custodyStatus: guidanceInput.custodyStatus ?? undefined,
        },
        Date.now(),
        () => storage.updateLegalCaseGuidance(sessionId, legalCase.guidance),
        sessionId,
      );

      // Add generation timestamp to guidance for transparency
      const guidanceWithTimestamp = normalizeGuidance(legalCase.guidance, guidanceCaseData(guidanceInput));

      res.json({ 
        success: true, 
        sessionId,
        guidance: guidanceWithTimestamp
      });
    } catch (error) {
      if (discardLateGuidance(req, res, sessionId)) return;
      errLog("Failed to generate legal guidance", error);
      res.status(500).json({ success: false, error: "Failed to generate guidance" });
    }
  });

  // Streaming Legal Guidance (SSE) — identical middleware, streams tokens as they arrive
  app.post("/api/legal-guidance/stream",
    // 10 KB matches the non-streaming intake route because both build the same prompt.
    aiBodySizeLimit(TEN_KB),
    aiRateLimiter, requireServiceBudget('claude-guidance'), aiDailyLimiter, requireCaptcha, trackGuidance, async (req, res) => {
    // Set SSE headers before writing anything
    res.setHeader('Content-Type', 'text/event-stream');
    res.setHeader('Cache-Control', 'no-store');
    res.setHeader('Connection', 'keep-alive');
    res.setHeader('X-Accel-Buffering', 'no');
    res.flushHeaders();

    const sendEvent = (data: object) => {
      if (guidanceWasCleared(req, res)) return;
      if (coordinator && !coordinator.usable(res.locals.clearTicket)) return retryGuidance(res);
      res.write(`data: ${JSON.stringify(data)}\n\n`);
    };

    const sessionId: string = res.locals.guidanceCaseId;
    try {
      res.locals.guidanceStarted = true;
      const validatedData = parseNewGuidanceCase(req.body, sessionId);
      const resolvedChargeInput = await resolveChargeInput(req.body.chargesUnknown === true ? [] : validatedData.charges, validatedData.jurisdiction);
      if (discardLateGuidance(req, res)) return;
      if (coordinator && !coordinator.usable(res.locals.clearTicket)) return retryGuidance(res);
      if (resolvedChargeInput.hasUnresolved && req.body.chargesUnknown !== true) {
        sendEvent({
          type: 'error',
          error: 'The saved charge selection is outdated or too broad. Please select the exact current charge, or choose "I don’t know what charges I’m facing."',
          requiresReselection: true,
        });
        return res.end();
      }
      // Same field-restoration pattern as the non-streaming route above:
      // preserve background answers Zod stripped so the prompt has them,
      // validated first so an invalid value is dropped and logged rather
      // than reaching the rules engine or the Claude prompt unvalidated.
      const caseDataWithFlags = {
        ...validatedData,
        charges: resolvedChargeInput.ids,
        language: guidanceLanguage(req.body.language),
        caseStage: validatedData.caseStage.trim() || 'unsure',
        chargesUnknown: req.body.chargesUnknown === true || resolvedChargeInput.hasUnresolved,
        ...extractBackgroundFlags(req.body),
      };

      // Use the catalog-owned classifier so streaming and non-streaming
      // guidance cannot diverge on canonical IDs or verified citations.
      const chargeIds = Array.isArray(caseDataWithFlags.charges) ? caseDataWithFlags.charges : [caseDataWithFlags.charges];
      const chargeClassifications = classifyChargesForGuidance(caseDataWithFlags.charges);

      if (chargeClassifications.length === 0 && chargeIds.length > 0 && chargeIds[0] !== '') {
        sendEvent({ type: 'error', error: 'None of the provided charge IDs were recognized.' });
        return res.end();
      }

      const useAI = !!process.env.ANTHROPIC_API_KEY;
      let guidance: any;

      if (useAI) {
        try {
          guidance = await streamClaudeGuidance(
            caseDataWithFlags as any,
            // Progress only. Raw provider text has not passed the output guards.
            (text) => sendEvent({ type: 'chunk', text: '', characters: text.length }),
            sessionId,
            providerRequests.get(res)?.signal,
          );
          // Stamp isEstimate on deadlines for unmapped jurisdictions — Claude doesn't
          // set this flag itself, so we apply it here before the guidance is stored or sent.
          if (Array.isArray(guidance.deadlines)) {
            guidance = { ...guidance, deadlines: stampEstimateDeadlines(caseDataWithFlags.jurisdiction, guidance.deadlines) };
          }
          guidance = { ...guidance, chargeClassifications: chargeClassifications.length > 0 ? chargeClassifications : undefined, generatedBy: 'claude-ai' };
          opsLog('ai', `Stream tokens: ${guidance.usageMetrics?.inputTokens}+${guidance.usageMetrics?.outputTokens}, Cost: $${guidance.usageMetrics?.estimatedCost?.toFixed(4)}`);
        } catch (aiError) {
          if (discardLateGuidance(req, res, sessionId)) return;
          errLog('Claude stream failed, falling back to rule-based', aiError);
          // Fall back to rule-based (no streaming chunks for this path)
          guidance = generateEnhancedGuidance(caseDataWithFlags as any);
          guidance = { ...guidance, chargeClassifications: chargeClassifications.length > 0 ? chargeClassifications : undefined, generatedBy: 'rule-based' };
        }
      } else {
        guidance = generateEnhancedGuidance(caseDataWithFlags as any);
        guidance = { ...guidance, chargeClassifications: chargeClassifications.length > 0 ? chargeClassifications : undefined, generatedBy: 'rule-based' };
      }

      if (!guidance.validation) {
        try {
          guidance.validation = await validateLegalGuidance(guidance, {
            jurisdiction: caseDataWithFlags.jurisdiction,
            charges: caseDataWithFlags.charges,
            caseStage: caseDataWithFlags.caseStage,
            custodyStatus: caseDataWithFlags.custodyStatus ?? undefined,
          }, { includeExternalSources: false, providerNarrative: null });
        } catch {
          opsLog('guidance', 'Stream core validation failed before response');
        }
      }

      guidance = normalizeGuidance({
        ...guidance,
        sessionId,
        generatedAt: new Date().toISOString(),
      }, guidanceCaseData(caseDataWithFlags));

      // C-1: Strip incidentDescription before storing (same fix as non-stream route)
      const { incidentDescription: _droppedStream, ...storableStreamData } = validatedData;
      if (coordinator && !await coordinator.active(res.locals.clearTicket).catch(() => false)) return retryGuidance(res);
      if (discardLateGuidance(req, res, sessionId)) return;
      if (coordinator && !coordinator.usable(res.locals.clearTicket)) return retryGuidance(res);
      const legalCase = await storage.createLegalCase({
        ...storableStreamData,
        expiresAt: new Date(browserDeadline(req.sessionID)),
        charges: resolvedChargeInput.ids,
        guidance,
      });

      // Ownership binding, in memory only (same pattern as non-stream route above).
      if (req.sessionID) {
        guidanceSessionOwners.set(sessionId, req.sessionID);
        if (coordinator) caseTickets.set(sessionId, res.locals.clearTicket);
      }

      if (coordinator && (!await coordinator.confirmSaved(res.locals.clearTicket, req.sessionID, sessionId).catch(() => false)
          || !coordinator.usable(res.locals.clearTicket))) {
        await removeCase(req.sessionID, sessionId, 'unavailable');
        return retryGuidance(res);
      }
      startOptionalSourceEnrichment(
        legalCase.guidance as any,
        {
          jurisdiction: caseDataWithFlags.jurisdiction,
          charges: caseDataWithFlags.charges,
          caseStage: caseDataWithFlags.caseStage,
          custodyStatus: caseDataWithFlags.custodyStatus ?? undefined,
        },
        Date.now(),
        () => storage.updateLegalCaseGuidance(sessionId, legalCase.guidance),
        sessionId,
      );

      const guidanceWithTimestamp = normalizeGuidance(legalCase.guidance, guidanceCaseData(caseDataWithFlags));

      sendEvent({ type: 'complete', success: true, sessionId, guidance: guidanceWithTimestamp });
      res.end();
    } catch (error) {
      if (discardLateGuidance(req, res, sessionId)) return;
      errLog('Failed to stream legal guidance', error);
      sendEvent({ type: 'error', error: 'Failed to generate guidance. Please try again.' });
      res.end();
    }
  });

  // Rules-Based Legal Guidance — no AI, no streaming, no Claude call
  // Uses the same guidance-engine.ts rules engine that backs the AI fallback path.
  // Applies the same schema validation and charge-lookup pipeline as the stream endpoint
  // so the response shape is equivalent and the dashboard renders identically.
  // No CAPTCHA required (no AI service involved); standard rate limits apply.
  app.post("/api/legal-guidance/rules", searchRateLimiter, trackGuidance, async (req, res) => {
    const sessionId: string = res.locals.guidanceCaseId;
    try {
      res.locals.guidanceStarted = true;
      const validatedData = parseNewGuidanceCase(req.body, sessionId);
      const resolvedChargeInput = await resolveChargeInput(req.body.chargesUnknown === true ? [] : validatedData.charges, validatedData.jurisdiction);
      if (discardLateGuidance(req, res)) return;
      if (coordinator && !coordinator.usable(res.locals.clearTicket)) return retryGuidance(res);
      if (resolvedChargeInput.hasUnresolved && req.body.chargesUnknown !== true) {
        return res.status(400).json({
          success: false,
          error: 'The saved charge selection is outdated or too broad. Please select the exact current charge, or choose "I don’t know what charges I’m facing."',
          requiresReselection: true,
        });
      }

      // Re-inject fields Zod strips (not DB columns) so the engine has the
      // full picture, matching the pattern in the stream route above —
      // validated first so an invalid value is dropped and logged rather
      // than reaching the rules engine unvalidated.
      const caseDataWithFlags = {
        ...validatedData,
        charges: resolvedChargeInput.ids,
        language: guidanceLanguage(req.body.language),
        caseStage: validatedData.caseStage.trim() || 'unsure',
        chargesUnknown: req.body.chargesUnknown === true || resolvedChargeInput.hasUnresolved,
        ...extractBackgroundFlags(req.body),
      };

      // Use the catalog-owned classifier so every guidance route shares the
      // same canonical IDs, official titles, and verified citations.
      const chargeIds = Array.isArray(caseDataWithFlags.charges)
        ? caseDataWithFlags.charges
        : [caseDataWithFlags.charges];
      const chargeClassifications = classifyChargesForGuidance(caseDataWithFlags.charges);

      if (chargeClassifications.length === 0 && chargeIds.length > 0 && chargeIds[0] !== '') {
        return res.status(400).json({ success: false, error: 'None of the provided charge IDs were recognized.' });
      }

      // Apply PII redaction before running the rules engine — the engine output
      // may echo back free-text fields (incidentDescription, policeStatement, etc.)
      // that the user entered, so we scrub them first as a privacy safeguard.
      const { redactedDetails } = redactCaseDetails(caseDataWithFlags as any);
      const rawGuidance = generateEnhancedGuidance(redactedDetails as any);
      const coreValidation = await validateLegalGuidance(
        rawGuidance,
        {
          jurisdiction: caseDataWithFlags.jurisdiction,
          charges: caseDataWithFlags.charges,
          caseStage: caseDataWithFlags.caseStage,
          custodyStatus: caseDataWithFlags.custodyStatus ?? undefined,
        },
        { includeExternalSources: false, providerNarrative: null },
      );

      const guidance = normalizeGuidance({
        ...rawGuidance,
        validation: coreValidation,
        chargeClassifications: chargeClassifications.length > 0 ? chargeClassifications : undefined,
        generatedBy: 'rule-based' as const,
        sessionId,
        generatedAt: new Date().toISOString(),
      }, guidanceCaseData(caseDataWithFlags));

      const { incidentDescription: _droppedRules, ...storableRulesData } = validatedData;
      if (coordinator && !await coordinator.active(res.locals.clearTicket).catch(() => false)) return retryGuidance(res);
      if (discardLateGuidance(req, res, sessionId)) return;
      if (coordinator && !coordinator.usable(res.locals.clearTicket)) return retryGuidance(res);
      const legalCase = await storage.createLegalCase({
        ...storableRulesData,
        expiresAt: new Date(browserDeadline(req.sessionID)),
        guidance,
      });
      if (req.sessionID) {
        guidanceSessionOwners.set(sessionId, req.sessionID);
        if (coordinator) caseTickets.set(sessionId, res.locals.clearTicket);
      }

      if (coordinator && (!await coordinator.confirmSaved(res.locals.clearTicket, req.sessionID, sessionId).catch(() => false)
          || !coordinator.usable(res.locals.clearTicket))) {
        await removeCase(req.sessionID, sessionId, 'unavailable');
        return retryGuidance(res);
      }
      startOptionalSourceEnrichment(
        legalCase.guidance as any,
        {
          jurisdiction: caseDataWithFlags.jurisdiction,
          charges: caseDataWithFlags.charges,
          caseStage: caseDataWithFlags.caseStage,
          custodyStatus: caseDataWithFlags.custodyStatus ?? undefined,
        },
        Date.now(),
        () => storage.updateLegalCaseGuidance(sessionId, legalCase.guidance),
        sessionId,
      );

      res.json({
        success: true,
        sessionId,
        guidance,
      });
    } catch (error) {
      if (discardLateGuidance(req, res, sessionId)) return;
      errLog('Failed to generate rules-based guidance', error);
      res.status(500).json({ success: false, error: 'Failed to generate guidance' });
    }
  });

  // Get Legal Guidance by Session
  // Ownership check: compare the requesting session against the one recorded at creation.
  // Known ownership mismatches return 403. Missing cases return 404.
  //
  // Restart drops both the record and its local ownership binding.
  app.get("/api/legal-guidance/:sessionId", searchRateLimiter, async (req, res) => {
    try {
      const { sessionId } = req.params;

      // Production requires a matching signed browser, local case binding and live ticket.
      const recordedOwner = guidanceSessionOwners.get(sessionId);
      if (!req.sessionID || recordedOwner !== req.sessionID) {
        return res.status(404).json({ success: false, code: 'SESSION_EXPIRED', error: 'Session not found or expired' });
      }

      if (coordinator) {
        const ticket = caseTickets.get(sessionId);
        if (!ticket || !recordedOwner || recordedOwner !== req.sessionID || !await coordinator.active(ticket)) {
          return res.status(404).json({ success: false, code: 'SESSION_EXPIRED', error: 'Session not found or expired' });
        }
      }
      const legalCase = await storage.getLegalCase(sessionId);
      if (coordinator && !coordinator.usable(caseTickets.get(sessionId) ?? '')) return unconfirmed(res);

      if (!legalCase || guidanceSessionOwners.get(sessionId) !== req.sessionID) {
        return res.status(404).json({ success: false, code: 'SESSION_EXPIRED', error: "Session not found or expired" });
      }

      // Add creation timestamp for transparency
      const guidanceWithTimestamp = {
        ...(typeof legalCase.guidance === 'object' ? legalCase.guidance : {}),
        generatedAt: legalCase.createdAt?.toISOString() || new Date().toISOString()
      };

      res.json({ 
        success: true, 
        guidance: guidanceWithTimestamp,
        case: legalCase 
      });
    } catch (error) {
      errLog("Failed to fetch legal guidance", error);
      res.status(500).json({ success: false, error: "Failed to fetch guidance" });
    }
  });

  // Case Feedback API - Submit feedback on precedent case helpfulness
  // Feedback or consent can land on a different worker from the parent case.
  async function registerAssociated(req: Request, id: string) {
    if (!coordinator) return ownsSavedCase(req, id);
    const ticket = await coordinator.register(req.sessionID, id, storage.deleteSessionData.bind(storage, id), true, req.res?.locals.sessionOperationStarted)
      .catch(error => { if (error instanceof RegistrationCleared) return null; throw error; });
    return !!ticket && await coordinator.active(ticket) && coordinator.usable(ticket);
  }

  async function ownsSavedCase(req: Request, id: string) {
    if (!req.sessionID || !id) return false;
    if (coordinator) return coordinator.ownsLiveCase(req.sessionID, id);
    return guidanceSessionOwners.get(id) === req.sessionID &&
      !!(await storage.getLegalCase(id)) && guidanceSessionOwners.get(id) === req.sessionID;
  }

  app.post("/api/case-feedback", writeRateLimiter, async (req, res) => {
    try {
      // Use Zod schema for validation
      const parseResult = insertCaseFeedbackSchema.safeParse(req.body);
      
      if (!parseResult.success) {
        const errorMessages = parseResult.error.issues.map(e => `${e.path.join('.')}: ${e.message}`);
        return res.status(400).json({ 
          success: false, 
          error: `Validation failed: ${errorMessages.join(', ')}` 
        });
      }
      
      const { sessionId, caseId, caseName, jurisdiction, chargeCategory, isHelpful, caseStage } = parseResult.data;
      
      // Additional security checks beyond schema validation
      if (sessionId.length < 10 || sessionId.length > 100) {
        return res.status(400).json({ 
          success: false, 
          error: "Invalid session ID format" 
        });
      }
      
      if (!await ownsSavedCase(req, sessionId)) {
        return res.status(404).json({ success: false, error: 'Session not found or expired' });
      }
      // Check for duplicate feedback (one vote per session per case) — O(1) index lookup
      const alreadyVoted = (storage as any).hasSessionVotedOnCase?.(sessionId, caseId)
        ?? (await storage.getCaseFeedbackBySession(sessionId)).some(f => f.caseId === caseId);
      if (alreadyVoted) {
        return res.status(409).json({ 
          success: false, 
          error: "Feedback already submitted for this case" 
        });
      }
      
      if (!await registerAssociated(req, sessionId)) return res.status(404).json({ success: false, error: 'Session not found or expired' });
      const feedback = await storage.createCaseFeedback({
        sessionId,
        caseId,
        caseName,
        jurisdiction,
        chargeCategory: chargeCategory || null,
        isHelpful,
        caseStage: caseStage || null,
      });
      
      opsLog('feedback', `Vote received: ${isHelpful ? 'helpful' : 'not helpful'}`);
      
      res.json({ success: true, feedback });
    } catch (error) {
      errLog("Failed to submit case feedback", error);
      res.status(500).json({ success: false, error: "Failed to submit feedback" });
    }
  });

  // Get Case Feedback Stats - Aggregated helpfulness stats for a case
  app.get("/api/case-feedback/stats/:caseId", async (req, res) => {
    try {
      const { caseId } = req.params;
      const stats = await storage.getCaseFeedbackStats(caseId);
      
      res.json({ success: true, stats });
    } catch (error) {
      errLog("Failed to get case feedback stats", error);
      res.status(500).json({ success: false, error: "Failed to get feedback stats" });
    }
  });

  // Get User's Case Feedback by Session
  app.get("/api/case-feedback/session/:sessionId", searchRateLimiter, async (req, res) => {
    try {
      const { sessionId } = req.params;
      if (!await ownsSavedCase(req, sessionId)) {
        return res.status(404).json({ success: false, error: 'Session not found or expired' });
      }
      const feedback = await storage.getCaseFeedbackBySession(sessionId);
      // The case may have expired or been cleared during the read.
      if (!await ownsSavedCase(req, sessionId)) {
        return res.status(404).json({ success: false, error: 'Session not found or expired' });
      }
      
      res.json({ success: true, feedback });
    } catch (error) {
      errLog("Failed to get session feedback", error);
      res.status(500).json({ success: false, error: "Failed to get feedback" });
    }
  });

  // Privacy Consent Tracking - Record user consent (anonymous)
  const privacyConsentSchema = z.object({
    sessionId: z.string().min(10).max(100),
    consentType: z.string().min(1).max(50),
    consentVersion: z.string().min(1).max(20),
    granted: z.boolean(),
  });

  app.post("/api/privacy-consent", writeRateLimiter, async (req, res) => {
    try {
      const parsed = privacyConsentSchema.safeParse(req.body);
      if (!parsed.success) {
        return res.status(400).json({
          success: false,
          error: "Invalid request: " + parsed.error.issues.map(i => i.message).join(", ")
        });
      }
      const { sessionId, consentType, consentVersion, granted } = parsed.data;
      
      // Hash the session ID for privacy (we don't store the actual session ID)
      const crypto = await import('crypto');
      const sessionHash = crypto.createHash('sha256').update(sessionId).digest('hex');
      
      // Optionally hash the IP for audit purposes
      const ip = req.ip || req.socket.remoteAddress || '';
      const ipHash = ip ? crypto.createHash('sha256').update(ip).digest('hex').slice(0, 16) : null;
      
      if (!await registerAssociated(req, sessionId)) return res.status(404).json({ success: false, error: 'Session not found or expired' });
      const consent = await storage.recordPrivacyConsent({
        sessionHash,
        consentType,
        consentVersion,
        granted,
        ipHash,
        userAgent: req.headers['user-agent'] || null,
      });
      
      opsLog('privacy', 'Consent recorded');
      
      res.json({ success: true, recorded: true });
    } catch (error) {
      errLog("Failed to record privacy consent", error);
      res.status(500).json({ success: false, error: "Failed to record consent" });
    }
  });

  // Privacy Consent Stats - Aggregate stats (no PII exposed)
  app.get("/api/privacy-consent/stats", async (req, res) => {
    try {
      const stats = await storage.getPrivacyConsentStats();
      res.json({ success: true, stats });
    } catch (error) {
      errLog("Failed to get privacy consent stats", error);
      res.status(500).json({ success: false, error: "Failed to get stats" });
    }
  });

  // Session Data Cleanup - Delete all data for a session (privacy feature)
  // A ticket always purges exactly its original operation, even if a new
  // request has started in the same browser while a remote clear was waiting.
  async function removeCase(owner: string, sessionId: string, reason: 'unavailable' | 'clear' = 'clear') {
    const pending = pendingGuidance.get(owner);
    if (pending) for (const response of pending) {
      if (response.locals.guidanceCaseId !== sessionId) continue;
      pending.delete(response);
      providerRequests.get(response)?.abort();
      if (reason === 'unavailable') retryGuidance(response);
      else if (response.locals.guidanceStarted) endExpiredGuidance(response);
    }
    await storage.deleteSessionData(sessionId);
    clearSessionCache(sessionId);
    guidanceSessionOwners.delete(sessionId);
    caseTickets.delete(sessionId);
  }

  async function confirmedClear(req: Request, res: Response, caseId?: string) {
    if (!coordinator) return unconfirmed(res);
    if (!req.sessionID || res.locals.newBrowserSession) {
      return res.status(404).json({ success: false, code: 'NO_ACTIVE_RECORDS' });
    }
    try {
      const confirmed = await coordinator.clear(req.sessionID, caseId);
      if (confirmed === 'empty') {
        return res.status(404).json({ success: false, code: 'NO_ACTIVE_RECORDS' });
      }
      if (!confirmed) return unconfirmed(res);
      return res.json({ success: true, message: 'Session data deleted', timestamp: new Date().toISOString() });
    } catch {
      return unconfirmed(res);
    }
  }

  app.delete("/api/session/:sessionId", writeRateLimiter, async (req, res) => {
    try {
      const { sessionId } = req.params;

      if (!sessionId || typeof sessionId !== 'string') {
        return res.status(400).json({ success: false, error: "Valid session ID required" });
      }

      // A shared clear only updates tickets belonging to the requesting browser.
      if (coordinator) return confirmedClear(req, res, sessionId);
      if (!req.sessionID || guidanceSessionOwners.get(sessionId) !== req.sessionID) {
        return res.status(404).json({ success: false, code: 'NO_ACTIVE_RECORDS' });
      }
      await removeCase(req.sessionID, sessionId);

      res.json({
        success: true,
        message: "Session data deleted",
        timestamp: new Date().toISOString()
      });
    } catch (error) {
      errLog("Failed to delete session data", error);
      res.status(500).json({ success: false, error: "Failed to delete session data" });
    }
  });

  // Clear Session - Delete this browser session's guidance and cache data.
  // This route intentionally never clears the shared cache for other users.
  app.post("/api/session/clear", writeRateLimiter, async (req, res) => {
    try {
      const requestedSessionId = req.body?.sessionId;
      if (requestedSessionId !== undefined &&
          (typeof requestedSessionId !== 'string' || requestedSessionId.length === 0)) {
        return res.status(400).json({ success: false, error: "Valid session ID required" });
      }

      // The caller can relinquish its own access even when the given case
      // is stale or foreign. Never revoke using the requested case's owner.
      revokeBrowserWork(req.sessionID);
      if (coordinator) return confirmedClear(req, res);
      // Only the signed browser identity determines the scope of a clear.
      const sessionIds = new Set<string>();
      if (req.sessionID) {
        for (const [id, owner] of guidanceSessionOwners) {
          if (owner === req.sessionID) sessionIds.add(id);
        }
      }

      for (const sessionId of sessionIds) {
        await storage.deleteSessionData(sessionId);
        clearSessionCache(sessionId);
        guidanceSessionOwners.delete(sessionId);
      }

      res.json({
        success: true,
        message: "Session data deleted",
        timestamp: new Date().toISOString()
      });
    } catch (error) {
      errLog("Failed to clear session:", error);
      res.status(500).json({ success: false, error: "Failed to clear session" });
    }
  });

  // Claude AI Health Check — cached 5 minutes to prevent repeated live Claude calls
  const HEALTH_CACHE_TTL_MS = 5 * 60 * 1000;
  let healthCache: { available: boolean; checkedAt: number } | null = null;

  app.get("/api/ai/health", searchRateLimiter, async (req, res) => {
    try {
      const hasApiKey = !!process.env.ANTHROPIC_API_KEY;
      if (!hasApiKey) {
        return res.json({
          success: true,
          available: false,
          reason: "API key not configured"
        });
      }

      // Return cached result if still fresh
      if (healthCache && Date.now() - healthCache.checkedAt < HEALTH_CACHE_TTL_MS) {
        return res.json({
          success: true,
          available: healthCache.available,
          model: CLAUDE_MODEL_SONNET_DISPLAY_NAME,
          features: ["personalized-guidance", "natural-language-processing"],
          cached: true,
        });
      }

      const isConnected = await testClaudeConnection();
      healthCache = { available: isConnected, checkedAt: Date.now() };

      res.json({
        success: true,
        available: isConnected,
        model: CLAUDE_MODEL_SONNET_DISPLAY_NAME,
        features: ["personalized-guidance", "natural-language-processing"]
      });
    } catch (error) {
      errLog("AI health check failed", error);
      res.json({
        success: true,
        available: false,
        reason: "Connection test failed"
      });
    }
  });

  // AI Availability Status (for frontend banners)
  app.get("/api/ai/status", (req, res) => {
    const hasApiKey = !!process.env.ANTHROPIC_API_KEY;
    const costStatus = getAICostStatus();

    res.json({
      success: true,
      available: hasApiKey && costStatus.available,
      reason: !hasApiKey
        ? 'AI service not configured'
        : costStatus.message || undefined,
      budget: {
        dailyBudget: costStatus.dailyBudget,
        remainingBudget: costStatus.remainingBudget,
        requestCount: costStatus.requestCount,
      },
    });
  });

  // RECAP/Court Records Search API
  app.get("/api/court-records/search", searchRateLimiter, async (req, res) => {
    try {
      const {
        q: searchTerm,
        case_name: caseName,
        docket_number: docketNumber,
        court,
        date_from: dateFrom,
        date_to: dateTo,
        search_type: searchType
      } = req.query;

      if (!searchTerm && !caseName && !docketNumber) {
        return res.status(400).json({
          success: false,
          error: "At least one search parameter required (search term, case name, or docket number)"
        });
      }

      // Validate search parameters that are provided
      if (searchTerm) {
        const validation = validateSearchQuery(searchTerm);
        if (!validation.valid) {
          return res.status(400).json({ success: false, error: validation.error });
        }
      }
      if (caseName && typeof caseName === 'string' && caseName.length > MAX_QUERY_LENGTH) {
        return res.status(400).json({ success: false, error: `Case name exceeds maximum length of ${MAX_QUERY_LENGTH} characters` });
      }

      const results = await recapService.searchUnifiedCourtRecords({
        searchTerm: searchTerm as string,
        caseName: caseName as string,
        docketNumber: docketNumber as string,
        court: court as string,
        dateFrom: dateFrom as string,
        dateTo: dateTo as string,
        searchType: (searchType as string) === 'semantic' ? 'semantic' : 'keyword'
      });

      res.json({ 
        success: true, 
        ...results,
        message: results.hasRecapAccess 
          ? 'Showing results from RECAP Archive (free) and case law database'
          : 'Limited results - API token required for full RECAP access'
      });
    } catch (error) {
      errLog("Court records search failed", error);
      res.status(500).json({ success: false, error: "Search failed" });
    }
  });

  // Get RECAP Docket Details
  app.get("/api/court-records/docket/:docketId", async (req, res) => {
    try {
      const { docketId } = req.params;
      
      if (!docketId || isNaN(Number(docketId))) {
        return res.status(400).json({ success: false, error: "Valid docket ID required" });
      }

      const docket = await recapService.getDocket(Number(docketId));
      const documents = await recapService.getDocketDocuments(Number(docketId));

      res.json({ 
        success: true, 
        docket,
        documents: documents.results,
        documentCount: documents.count
      });
    } catch (error) {
      errLog("Failed to fetch docket details", error);
      res.status(500).json({ success: false, error: "Failed to fetch docket details" });
    }
  });


  // BJS Statistics API - Get crime statistics
  app.get("/api/statistics/bjs/crime", async (req, res) => {
    try {
      const { startYear, endYear } = req.query;
      const stats = await bjsStatisticsService.getCrimeStatistics(
        startYear ? parseInt(startYear as string, 10) : undefined,
        endYear ? parseInt(endYear as string, 10) : undefined
      );
      res.json({ success: true, ...stats });
    } catch (error) {
      errLog("BJS statistics fetch failed", error);
      res.status(500).json({ success: false, error: "Failed to fetch BJS crime statistics" });
    }
  });

  // BJS Statistics API - Get victimization trends
  app.get("/api/statistics/bjs/trends", async (req, res) => {
    try {
      const { years } = req.query;
      const currentYear = new Date().getFullYear();
      const yearArray = years
        ? (years as string).split(',').map(y => {
            const yr = parseInt(y.trim(), 10);
            if (isNaN(yr) || yr < 1900 || yr > currentYear) {
              throw new Error(`Invalid year: ${y}`);
            }
            return yr;
          })
        : [currentYear - 5, currentYear - 1];
      
      const trends = await bjsStatisticsService.getVictimizationTrends(yearArray);
      res.json({ success: true, ...trends });
    } catch (error) {
      errLog("BJS trends fetch failed", error);
      res.status(500).json({ success: false, error: "Failed to fetch victimization trends" });
    }
  });

  // BJS Statistics API - Health check
  app.get("/api/statistics/bjs/health", async (req, res) => {
    try {
      const health = await bjsStatisticsService.checkHealth();
      res.json(health);
    } catch (error) {
      res.status(500).json({ healthy: false, message: "Health check failed" });
    }
  });

  // OpenLaws API - Check availability
  app.get("/api/openlaws/status", async (req, res) => {
    try {
      const status = await openLawsClient.checkAvailability();
      res.json(status);
    } catch (error) {
      errLog("OpenLaws status check failed", error);
      res.status(500).json({ available: false, message: "Status check failed" });
    }
  });

  // OpenLaws API - Search by citation
  app.get("/api/openlaws/citation/:citation", createOpenLawsCitationHandler(openLawsClient));

  // ============================================================================
  // Attorney Document Generation API
  // ============================================================================
  //
  // Feature-flagged off by default — see server/middleware/attorney-portal-gate.ts
  // for why. The frontend (/attorney/*) already redirects to /directory; this
  // flag makes the backend match that, instead of leaving these endpoints
  // reachable directly. Set ATTORNEY_PORTAL_ENABLED=true to re-enable once the
  // attorney-review checklist's H-4/H-5/H-9 items are cleared.
  const requireAttorneyPortalEnabled = (req: Request, res: Response, next: NextFunction) => {
    if (!isAttorneyPortalEnabled(process.env)) {
      return res.status(404).json({ success: false, error: 'Not found.' });
    }
    next();
  };

  // Public runtime config keeps the client route gate aligned with the
  // server-side feature flag even when a production bundle was built earlier.
  app.get("/api/attorney/config", (_req, res) => {
    res.setHeader("Cache-Control", "no-store");
    res.json({
      success: true,
      enabled: isAttorneyPortalEnabled(process.env),
    });
  });

  // Create verified attorney session
  app.post("/api/attorney/verify", requireAttorneyPortalEnabled, attorneyVerificationRateLimiter, async (req, res) => {
    try {
      const validation = attorneyVerificationRequestSchema.safeParse(req.body);

      if (!validation.success) {
        const errorMessages = validation.error.issues.map(e => `${e.path.join('.')}: ${e.message}`);
        return res.status(400).json({
          success: false,
          error: `Validation failed: ${errorMessages.join(', ')}`
        });
      }

      const session = attorneySessionManager.createSession(validation.data);

      if (!session) {
        return res.status(400).json({
          success: false,
          error: 'Failed to create attorney session'
        });
      }

      // Set httpOnly cookie with session ID
      res.cookie(attorneySessionManager.getCookieName(), session.sessionId, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'strict',
        maxAge: attorneySessionManager.getSessionTTL(),
        path: '/'
      });

      res.json({
        success: true,
        sessionId: session.sessionId,
        expiresAt: session.expiresAt
      });
    } catch (error) {
      errLog("Attorney verification failed", error);
      res.status(500).json({ success: false, error: "Verification failed" });
    }
  });

  // Validate existing attorney session
  app.get("/api/attorney/session", requireAttorneyPortalEnabled, async (req, res) => {
    try {
      const sessionId = req.cookies?.[attorneySessionManager.getCookieName()];

      if (!sessionId) {
        return res.json({
          success: true,
          isVerified: false,
          error: 'No session found'
        });
      }

      const session = attorneySessionManager.validateSession(sessionId);

      if (!session) {
        // Clear invalid/expired cookie
        res.clearCookie(attorneySessionManager.getCookieName(), { path: '/' });
        return res.json({
          success: true,
          isVerified: false,
          error: 'Session expired or invalid'
        });
      }

      res.json({
        success: true,
        isVerified: true,
        expiresAt: session.expiresAt,
        timeRemaining: attorneySessionManager.getTimeRemaining(sessionId)
      });
    } catch (error) {
      errLog("Attorney session validation failed", error);
      res.status(500).json({ success: false, error: "Session validation failed" });
    }
  });

  // Cleanup attorney session on page unload (via sendBeacon)
  // sendBeacon sends a POST with cookies but no custom headers,
  // so this is a separate endpoint from the DELETE route.
  app.post("/api/attorney/session/cleanup", requireAttorneyPortalEnabled, writeRateLimiter, async (req, res) => {
    try {
      const sessionId = req.cookies?.[attorneySessionManager.getCookieName()];

      if (sessionId) {
        const clearedDocs = clearSessionDocuments(sessionId);
        if (clearedDocs > 0) {
          opsLog('attorney-session', `Cleared ${clearedDocs} document(s) on page unload`);
        }
        attorneyBatches.revoke(sessionId);
        attorneySessionManager.terminateSession(sessionId, 'user');
      }

      res.clearCookie(attorneySessionManager.getCookieName(), { path: '/' });
      res.status(200).json({ success: true });
    } catch (error) {
      errLog("Attorney session cleanup failed:", error);
      res.status(500).json({ success: false });
    }
  });

  // Terminate attorney session
  app.delete("/api/attorney/session", requireAttorneyPortalEnabled, writeRateLimiter, async (req, res) => {
    try {
      const sessionId = req.cookies?.[attorneySessionManager.getCookieName()];

      if (sessionId) {
        // Clear generated documents for this session before terminating
        const clearedDocs = clearSessionDocuments(sessionId);
        if (clearedDocs > 0) {
          opsLog('attorney-session', `Cleared ${clearedDocs} document(s) on session termination`);
        }
        attorneyBatches.revoke(sessionId);
        attorneySessionManager.terminateSession(sessionId, 'user');
      }

      // Clear cookie regardless
      res.clearCookie(attorneySessionManager.getCookieName(), { path: '/' });

      res.json({
        success: true,
        message: 'Session terminated'
      });
    } catch (error) {
      errLog("Attorney session termination failed", error);
      res.status(500).json({ success: false, error: "Session termination failed" });
    }
  });

  // ============================================================================
  // Attorney Session Middleware
  // ============================================================================

  /**
   * Middleware to validate attorney session for protected endpoints
   */
  const requireAttorneySession = (req: Request, res: Response, next: NextFunction) => {
    const sessionId = req.cookies?.[attorneySessionManager.getCookieName()];

    if (!sessionId) {
      return res.status(401).json({
        success: false,
        error: 'Attorney session required'
      });
    }

    const session = attorneySessionManager.validateSession(sessionId);

    if (!session) {
      res.clearCookie(attorneySessionManager.getCookieName(), { path: '/' });
      return res.status(401).json({
        success: false,
        error: 'Session expired or invalid'
      });
    }

    // Attach session info to request for use in handlers
    (req as any).attorneySession = session;
    next();
  };

  // ============================================================================
  // Attorney Document Templates API
  // ============================================================================

  // List available templates
  app.get("/api/attorney/templates", requireAttorneyPortalEnabled, requireAttorneySession, async (req, res) => {
    try {
      const { category } = req.query;
      const templates = getTemplates(category as string);

      res.json({
        success: true,
        templates
      });
    } catch (error) {
      errLog("Failed to fetch templates", error);
      res.status(500).json({ success: false, error: "Failed to fetch templates" });
    }
  });

  // Get specific template
  app.get("/api/attorney/templates/:templateId", requireAttorneyPortalEnabled, requireAttorneySession, async (req, res) => {
    try {
      const { templateId } = req.params;
      const { jurisdiction } = req.query;

      const template = getTemplate(templateId, jurisdiction as string);

      if (!template) {
        return res.status(404).json({
          success: false,
          error: 'Template not found'
        });
      }

      res.json({
        success: true,
        template
      });
    } catch (error) {
      errLog("Failed to fetch template", error);
      res.status(500).json({ success: false, error: "Failed to fetch template" });
    }
  });

  // Generate document (AI sections) - rate limited
  const generateDocumentSchema = z.object({
    templateId: z.string(),
    jurisdiction: z.string(),
    courtType: z.enum(["state", "federal", "immigration"]).optional(),
    district: z.string().optional(),
    formData: z.record(z.string(), z.string())
  });

  app.post("/api/attorney/documents/generate",
    // 10 KB matches the shared Claude prompt-smuggling boundary for form data.
    aiBodySizeLimit(TEN_KB),
    requireAttorneyPortalEnabled, requireAttorneySession, requireServiceBudget('attorney-docs'), aiRateLimiter, aiDailyLimiter, requireCaptcha, async (req, res) => {
    try {
      const validation = generateDocumentSchema.safeParse(req.body);

      if (!validation.success) {
        const errorMessages = validation.error.issues.map(e => `${e.path.join('.')}: ${e.message}`);
        return res.status(400).json({
          success: false,
          error: `Validation failed: ${errorMessages.join(', ')}`
        });
      }

      const { templateId, jurisdiction, courtType, district, formData } = validation.data;
      const session = (req as any).attorneySession;

      const document = await generateDocument({
        templateId,
        jurisdiction,
        courtType,
        district,
        formData,
        sessionId: session.sessionId
      });

      res.json({
        success: true,
        document: {
          documentId: document.documentId,
          templateId: document.templateId,
          templateName: document.templateName,
          jurisdiction: document.jurisdiction,
          courtType: document.courtType,
          district: document.district,
          sections: document.sections,
          generatedAt: document.generatedAt.toISOString(),
          expiresAt: document.expiresAt.toISOString()
        }
      });
    } catch (error: any) {
      errLog("Document generation failed:", error.message);
      res.status(500).json({
        success: false,
        error: error.message || "Document generation failed"
      });
    }
  });

  // Export document to DOCX
  app.post("/api/attorney/documents/export", requireAttorneyPortalEnabled, requireAttorneySession, async (req, res) => {
    try {
      const { documentId, formData } = req.body;

      if (!documentId) {
        return res.status(400).json({
          success: false,
          error: 'Document ID required'
        });
      }

      const document = getGeneratedDocument(documentId);

      if (!document) {
        return res.status(404).json({
          success: false,
          error: 'Document not found or expired'
        });
      }

      // Generate DOCX
      const docxBuffer = await generateDocx(document, formData || {});

      // Set headers for file download
      const filename = `${document.templateName.replace(/\s+/g, '_')}_${document.documentId.substring(0, 8)}.docx`;
      res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document');
      res.setHeader('Content-Disposition', `attachment; filename="${filename}"`);
      res.setHeader('Content-Length', docxBuffer.length);

      res.send(docxBuffer);
    } catch (error: any) {
      errLog("Document export failed:", error.message);
      res.status(500).json({ success: false, error: "Document export failed" });
    }
  });

  // Get generated document by ID
  app.get("/api/attorney/documents/:documentId", requireAttorneyPortalEnabled, requireAttorneySession, async (req, res) => {
    try {
      const { documentId } = req.params;

      const document = getGeneratedDocument(documentId);

      if (!document) {
        return res.status(404).json({
          success: false,
          error: 'Document not found or expired'
        });
      }

      res.json({
        success: true,
        document: {
          documentId: document.documentId,
          templateId: document.templateId,
          templateName: document.templateName,
          jurisdiction: document.jurisdiction,
          courtType: document.courtType,
          district: document.district,
          sections: document.sections,
          generatedAt: document.generatedAt.toISOString(),
          expiresAt: document.expiresAt.toISOString()
        }
      });
    } catch (error) {
      errLog("Failed to fetch document", error);
      res.status(500).json({ success: false, error: "Failed to fetch document" });
    }
  });

  // ============================================================================
  // Attorney Playbooks API (Read-only, no AI generation)
  // ============================================================================

  // List playbooks (optionally filtered by category)
  app.get("/api/attorney/playbooks", requireAttorneyPortalEnabled, requireAttorneySession, (req, res) => {
    try {
      const { category } = req.query;
      const playbooks = getPlaybooks(category as string | undefined);
      res.json({ success: true, playbooks });
    } catch (error) {
      errLog("Failed to fetch playbooks", error);
      res.status(500).json({ success: false, error: "Failed to fetch playbooks" });
    }
  });

  // Get single playbook by ID
  app.get("/api/attorney/playbooks/:playbookId", requireAttorneyPortalEnabled, requireAttorneySession, (req, res) => {
    try {
      const playbook = getPlaybook(req.params.playbookId);
      if (!playbook) {
        return res.status(404).json({ success: false, error: "Playbook not found" });
      }
      res.json({ success: true, playbook });
    } catch (error) {
      errLog("Failed to fetch playbook", error);
      res.status(500).json({ success: false, error: "Failed to fetch playbook" });
    }
  });

  // ============================================================================
  // Document Summarization API (temporary OpenDefender memory plus disclosed Anthropic processing)
  // ============================================================================

  /**
   * Configure multer for in-memory file handling only.
     * Files are not written to an OpenDefender document database; request bytes use memory.
   * Maximum file size: 10MB
   */
  const documentUpload = multer({
    storage: multer.memoryStorage(),
    limits: {
      fileSize: 10 * 1024 * 1024, // 10MB max
      files: 1, // Only one file at a time
    },
    fileFilter: (req, file, cb) => {
      const error = validateFile(file.mimetype, 0); // Size check done by limits
      if (error && error.code === 'UNSUPPORTED_TYPE') {
        cb(new Error(error.message));
      } else {
        cb(null, true);
      }
    },
  });

  // Multi-file upload for batch summarization (max 10 documents, 10MB each)
  const batchDocumentUpload = multer({
    storage: multer.memoryStorage(),
    limits: {
      fileSize: 10 * 1024 * 1024, // 10MB per file
      files: 10,                   // max 10 documents per batch
    },
    fileFilter: (req, file, cb) => {
      const error = validateFile(file.mimetype, 0);
      if (error && error.code === 'UNSUPPORTED_TYPE') {
        cb(new Error(error.message));
      } else {
        cb(null, true);
      }
    },
  });

  /**
   * Get supported file types for document summarization
   * Public endpoint - no auth required
   */
  app.get("/api/document-summary/supported-types", (req, res) => {
    res.json({
      success: true,
      supportedTypes: getSupportedFileTypes(),
      maxFileSizeMB: 10,
      privacyNotice: {
        weStore: false,
        anthropicTrains: false,
        anthropicRetention: "Anthropic generally deletes API inputs and outputs within 30 days, with exceptions for safety and legal requirements.",
        recommendation: "For maximum privacy, avoid including unnecessary personal information in documents you upload."
      }
    });
  });

  /**
   * Assemble a neutral local letter template (non-legal life support tool).
   * Takes a letter purpose and fixed response preference; returns placeholders.
   * No personal data is collected — placeholders ([YOUR NAME], etc.) are filled by the user.
   */
  app.post(
    '/api/generate-letter',
    // Local template compatibility endpoint: only fixed choices are accepted.
    aiBodySizeLimit(TEN_KB),
    rateLimit({
      windowMs: 60_000,
      max: 30,
      standardHeaders: true,
      legacyHeaders: false,
      message: { success: false, error: 'Please wait a minute before creating another letter.' },
    }),
    async (req: Request, res: Response) => {
      try {
        const bodySchema = letterRequestSchema;

        const parseResult = bodySchema.safeParse(req.body);
        if (!parseResult.success) {
          return res.status(400).json({
            success: false,
            error: 'Invalid request: ' + parseResult.error.issues.map((i) => i.message).join(', '),
          });
        }

        const result = buildLetter(parseResult.data);

        return res.json({ success: true, ...result });
      } catch (err) {
        errLog('Letter generator failed', err);
        return res.status(500).json({ success: false, error: 'Failed to generate letter. Please try again.' });
      }
    }
  );

  /**
   * Summarize a document using Claude AI
   *
   * PRIVACY GUARANTEES:
   * - Document is processed in memory only - never saved to disk or database
   * - No caching of documents or summaries
   * - Response is returned and all data is garbage collected
   * - Anthropic does not use API data for training
   * - Anthropic may retain data for up to 30 days for operational purposes
   */
  app.post("/api/document-summary/summarize", requireServiceBudget('document-summarizer'), aiRateLimiter, aiDailyLimiter, (req, res, next) => {
    documentUpload.single('document')(req, res, (err) => {
      if (err) {
        if (err instanceof multer.MulterError) {
          if (err.code === 'LIMIT_FILE_SIZE') {
            return res.status(400).json({
              success: false,
              error: 'File too large. Maximum size is 10MB.'
            });
          }
          return res.status(400).json({
            success: false,
            error: `Upload error: ${err.message}`
          });
        }
        return res.status(400).json({
          success: false,
          error: err.message || 'Invalid file'
        });
      }
      next();
    });
  },
  // 10 KB covers multipart metadata; uploaded text is separately capped before Claude.
  aiBodySizeLimit(TEN_KB),
  async (req: Request, res: Response) => {
    try {
      const file = req.file;

      if (!file) {
        return res.status(400).json({
          success: false,
          error: 'No document provided'
        });
      }

      // Validate consent was given
      const consentGiven = req.body.consentGiven === 'true' || req.body.consentGiven === true;
      if (!consentGiven) {
        // Clear file from memory immediately
        (req as any).file = null;
        return res.status(400).json({
          success: false,
          error: 'Consent required before processing document'
        });
      }

      // Verify CAPTCHA token
      const captchaToken = req.body.captchaToken || req.body['captcha-token'];
      if (isCaptchaRequired() && !captchaToken) {
        (req as any).file = null;
        return res.status(400).json({
          success: false,
          error: 'CAPTCHA verification required',
          code: 'CAPTCHA_REQUIRED'
        });
      }

      if (captchaToken) {
        const { verifyCaptcha } = await import('./services/captcha-verification');
        const captchaResult = await verifyCaptcha(captchaToken, req.ip || req.socket.remoteAddress);
        if (!captchaResult.success) {
          (req as any).file = null;
          return res.status(403).json({
            success: false,
            error: captchaResult.error || 'CAPTCHA verification failed',
            code: 'CAPTCHA_FAILED'
          });
        }
      }

      const selection = publicUploadSchema.safeParse(req.body);
      if (!selection.success) {
        (req as any).file = null;
        (req as any).files = null;
        return res.status(400).json({ success: false, error: 'Select an allowed document category and confirm that every document, including attachments and annotations, is permitted.' });
      }
      const { language } = selection.data;
      const summaryType = summaryMode(selection.data.summaryType);

      devLog('doc-summary', `Processing document (${file.size} bytes)`);

      // Summarize in temporary OpenDefender memory; Anthropic's disclosed retention applies.
      const summary = await summarizeDocument({
        file: file.buffer,
        mimeType: file.mimetype,
        filename: 'Uploaded document',
        language,
        summaryType,
      });

      // IMPORTANT: Clear file buffer from memory after processing
      // This ensures the document is not retained in server memory
      (req as any).file = null;

      // Log anonymized metrics only (no content)
      opsLog('doc-summary', 'Completed');

      res.json({
        success: true,
        summary,
        privacyConfirmation: {
          documentStoredInOpenDefenderDatabase: false,
          summaryStoredInOpenDefenderDatabase: false,
          anthropicRetentionMayApply: true,
          message: "OpenDefender does not save a permanent document or summary library. Temporary memory processing and Anthropic's possible 30-day API retention apply."
        }
      });

    } catch (error) {
      // Clear file from memory on error
      (req as any).file = null;

      errLog('[DocumentSummary] Error:', error);

      const message = error instanceof Error ? error.message : 'Failed to summarize document';
      res.status(500).json({
        success: false,
        error: message
      });
    }
  });

  /**
   * Attorney-specific document summarization endpoint
   * Requires valid attorney session, uses same privacy guarantees
   */
  app.post("/api/attorney/document-summary/summarize", requireAttorneyPortalEnabled, requireAttorneySession, requireServiceBudget('document-summarizer'), aiRateLimiter, aiDailyLimiter, (req, res, next) => {
    documentUpload.single('document')(req, res, (err) => {
      if (err) {
        if (err instanceof multer.MulterError) {
          if (err.code === 'LIMIT_FILE_SIZE') {
            return res.status(400).json({
              success: false,
              error: 'File too large. Maximum size is 10MB.'
            });
          }
        }
        return res.status(400).json({
          success: false,
          error: err.message || 'Invalid file'
        });
      }
      next();
    });
  },
  // 10 KB covers multipart metadata; uploaded text is separately capped before Claude.
  aiBodySizeLimit(TEN_KB),
  async (req: Request, res: Response) => {
    try {
      const file = req.file;

      if (!file) {
        return res.status(400).json({
          success: false,
          error: 'No document provided'
        });
      }

      // Verify CAPTCHA token (required even for attorneys to prevent session abuse)
      const captchaToken = req.body.captchaToken || req.body['captcha-token'];
      if (isCaptchaRequired() && !captchaToken) {
        (req as any).file = null;
        return res.status(400).json({
          success: false,
          error: 'CAPTCHA verification required',
          code: 'CAPTCHA_REQUIRED'
        });
      }

      if (captchaToken) {
        const { verifyCaptcha } = await import('./services/captcha-verification');
        const captchaResult = await verifyCaptcha(captchaToken, req.ip || req.socket.remoteAddress);
        if (!captchaResult.success) {
          (req as any).file = null;
          return res.status(403).json({
            success: false,
            error: captchaResult.error || 'CAPTCHA verification failed',
            code: 'CAPTCHA_FAILED'
          });
        }
      }

      const options = attorneyUploadOptions.safeParse(req.body);
      if (!options.success) {
        req.file = undefined;
        return res.status(400).json({ success: false, error: 'Invalid document options.' });
      }
      const { language, summaryType } = options.data;

      const summary = await summarizeDocument({
        file: file.buffer,
        mimeType: file.mimetype,
        filename: 'Uploaded document',
        language,
        summaryType,
      });

      // Clear file buffer
      (req as any).file = null;

      opsLog('attorney-doc-summary', 'Completed');

      res.json({
        success: true,
        summary,
        privacyConfirmation: {
          documentStoredInOpenDefenderDatabase: false,
          summaryStoredInOpenDefenderDatabase: false,
          anthropicRetentionMayApply: true,
        }
      });

    } catch (error) {
      (req as any).file = null;
      errLog('[AttorneyDocSummary] Error:', error);

      const message = error instanceof Error ? error.message : 'Failed to summarize document';
      res.status(500).json({
        success: false,
        error: message
      });
    }
  });

  // ============================================================================
  // Batch Document Summarization API
  // Asynchronous multi-document summarization at ~50% cost via Anthropic Batch API.
  // Submit → receive batchId → poll for status → retrieve results when ended.
  // ============================================================================

  /**
   * Submit a batch of documents for asynchronous summarization (public).
   * Accepts up to 10 files via multipart/form-data field "documents".
   */
  const batchTickets = new ExpiringMap<string, { key: string; ticket: string }>();
  async function trackBatch(req: Request, res: Response, next: NextFunction) {
    if (!coordinator) return next();
    const key = randomUUID();
    const state = { binding: '' };
    try {
      const ticket = await coordinator.register(req.sessionID, undefined, async () => {
        publicBatches.revoke(key);
        if (state.binding) batchTickets.delete(state.binding);
      }, false, res.locals.sessionOperationStarted);
      if (!ticket) return unconfirmed(res);
      const retire = () => {
        if (res.writableFinished && state.binding) return;
        publicBatches.revoke(key);
        if (state.binding) batchTickets.delete(state.binding);
        void coordinator.discard(ticket).catch(() => errLog('Batch registration cleanup failed'));
      };
      if (res.destroyed) return retire();
      res.locals.batch = { ticket, key, state };
      res.once('close', retire);
      next();
    } catch {
      return unconfirmed(res);
    }
  }
  app.post("/api/document-summary/batch",
    requireServiceBudget('document-summarizer'),
    batchSubmitRateLimiter,
    requireCaptcha,
    trackBatch,
    (req, res, next) => {
      batchDocumentUpload.array('documents')(req, res, (err) => {
        if (err instanceof multer.MulterError && err.code === 'LIMIT_FILE_SIZE') {
          return res.status(400).json({ success: false, error: 'One or more files exceed the 10MB limit.' });
        }
        if (err instanceof multer.MulterError && err.code === 'LIMIT_UNEXPECTED_FILE') {
          return res.status(400).json({ success: false, error: 'Maximum 10 documents per batch.' });
        }
        if (err) {
          return res.status(400).json({ success: false, error: err.message || 'Invalid file upload.' });
        }
        next();
      });
    },
    // 10 KB covers multipart metadata; each uploaded document is text-capped before Claude.
    aiBodySizeLimit(TEN_KB),
    async (req: Request, res: Response) => {
      try {
        const files = req.files as Express.Multer.File[] | undefined;
        if (!files || files.length === 0) {
          return res.status(400).json({ success: false, error: 'No documents provided.' });
        }

        const consentGiven = req.body.consentGiven === 'true' || req.body.consentGiven === true;
        if (!consentGiven) {
          (req as any).files = null;
          return res.status(400).json({ success: false, error: 'Consent required before processing documents.' });
        }

        const selection = publicUploadSchema.safeParse(req.body);
        if (!selection.success) {
          (req as any).files = null;
          return res.status(400).json({ success: false, error: 'Select an allowed category and confirm all documents and attachments are permitted.' });
        }
        const { language } = selection.data;
        const summaryType = summaryMode(selection.data.summaryType);

        const documents = files.map((f, index) => ({
          file: f.buffer,
          mimeType: f.mimetype,
          filename: `Document ${index + 1}`,
          language,
          summaryType,
        }));

        const owner = req.sessionID;
        const { ticket, key, state } = res.locals.batch ?? { key: owner };
        if (coordinator && (!ticket || !await coordinator.active(ticket))) return unconfirmed(res);
        if (res.destroyed) return;
        if (coordinator && !coordinator.usable(ticket)) return unconfirmed(res);
        const result = await publicBatches.submit(
          key, () => createSummaryBatch(documents),
        );
        (req as any).files = null;

        if (res.destroyed) return;
        if (coordinator && !coordinator.usable(ticket)) {
          publicBatches.revoke(key);
          return unconfirmed(res);
        }
        if (!result) return res.status(403).json({ success: false, error: 'Session unavailable.' });
        if (ticket) {
          state.binding = owner + '/' + result.batchId;
          batchTickets.set(state.binding, { key, ticket });
        }
        res.json({
          success: true,
          ...result,
          message: 'Batch submitted. Poll /api/document-summary/batch/:batchId for status and results.',
          privacyConfirmation: {
            documentsStoredInOpenDefenderDatabase: false,
            anthropicRetentionMayApply: true,
            message: 'OpenDefender does not create a permanent document library. Batch results and metadata are held temporarily in memory, and Anthropic provider retention may apply.',
          },
        });
      } catch (error) {
        (req as any).files = null;
        errLog('[BatchSummary] Submission error:', error);
        const message = error instanceof Error ? error.message : 'Failed to submit batch.';
        res.status(500).json({ success: false, error: message });
      }
    }
  );

  /**
   * Poll for batch status and retrieve results when complete (public).
   * A provider ID alone never authorizes reading status or results.
   */
  app.get("/api/document-summary/batch/:batchId",
    searchRateLimiter,
    async (req: Request, res: Response) => {
      try {
        const { batchId } = req.params;
        if (!batchId || typeof batchId !== 'string') {
          return res.status(400).json({ success: false, error: 'Invalid batch ID.' });
        }

        const binding = batchTickets.get(req.sessionID + '/' + batchId);
        const { key, ticket } = binding ?? { key: req.sessionID };
        const status = coordinator && (!ticket || !await coordinator.active(ticket)) ? null
          : await publicBatches.poll(key, batchId, getSummaryBatchStatus);
        if (!status || (coordinator && ticket && (!await coordinator.active(ticket) || !coordinator.usable(ticket)))) return res.status(404).json({ success: false, error: 'Batch unavailable.' });
        res.json({ success: true, ...status });
      } catch (error) {
        errLog('[BatchSummary] Status error:', error);
        const message = error instanceof Error ? error.message : 'Failed to retrieve batch status.';
        res.status(500).json({ success: false, error: message });
      }
    }
  );

  /**
   * Submit a batch of documents for asynchronous summarization (attorney).
   */
  app.post("/api/attorney/document-summary/batch",
    requireAttorneyPortalEnabled,
    requireAttorneySession,
    requireServiceBudget('document-summarizer'),
    batchSubmitRateLimiter,
    requireCaptcha,
    (req, res, next) => {
      batchDocumentUpload.array('documents')(req, res, (err) => {
        if (err instanceof multer.MulterError && err.code === 'LIMIT_FILE_SIZE') {
          return res.status(400).json({ success: false, error: 'One or more files exceed the 10MB limit.' });
        }
        if (err instanceof multer.MulterError && err.code === 'LIMIT_UNEXPECTED_FILE') {
          return res.status(400).json({ success: false, error: 'Maximum 10 documents per batch.' });
        }
        if (err) {
          return res.status(400).json({ success: false, error: err.message || 'Invalid file upload.' });
        }
        next();
      });
    },
    // 10 KB covers multipart metadata; each uploaded document is text-capped before Claude.
    aiBodySizeLimit(TEN_KB),
    async (req: Request, res: Response) => {
      try {
        const files = req.files as Express.Multer.File[] | undefined;
        if (!files || files.length === 0) {
          return res.status(400).json({ success: false, error: 'No documents provided.' });
        }

        const options = attorneyUploadOptions.safeParse(req.body);
        if (!options.success) {
          req.files = undefined;
          return res.status(400).json({ success: false, error: 'Invalid document options.' });
        }
        const { language, summaryType } = options.data;

        const documents = files.map((f, index) => ({
          file: f.buffer,
          mimeType: f.mimetype,
          filename: "Document " + (index + 1),
          language,
          summaryType,
        }));

        const result = await attorneyBatches.submit(
          (req as any).attorneySession.sessionId, () => createSummaryBatch(documents),
        );
        (req as any).files = null;

        if (!result) return res.status(403).json({ success: false, error: 'Session unavailable.' });
        res.json({
          success: true,
          ...result,
          message: 'Batch submitted. Poll /api/attorney/document-summary/batch/:batchId for status and results.',
        });
      } catch (error) {
        (req as any).files = null;
        errLog('[AttorneyBatchSummary] Submission error:', error);
        const message = error instanceof Error ? error.message : 'Failed to submit batch.';
        res.status(500).json({ success: false, error: message });
      }
    }
  );

  /**
   * Poll for batch status and retrieve results when complete (attorney).
   */
  app.get("/api/attorney/document-summary/batch/:batchId",
    requireAttorneyPortalEnabled,
    requireAttorneySession,
    searchRateLimiter,
    async (req: Request, res: Response) => {
      try {
        const { batchId } = req.params;
        if (!batchId || typeof batchId !== 'string') {
          return res.status(400).json({ success: false, error: 'Invalid batch ID.' });
        }

        const status = await attorneyBatches.poll(
          (req as any).attorneySession.sessionId, batchId, getSummaryBatchStatus,
        );
        if (!status) return res.status(404).json({ success: false, error: 'Batch unavailable.' });
        res.json({ success: true, ...status });
      } catch (error) {
        errLog('[AttorneyBatchSummary] Status error:', error);
        const message = error instanceof Error ? error.message : 'Failed to retrieve batch status.';
        res.status(500).json({ success: false, error: message });
      }
    }
  );

  // Retired: the summarizer accepts documents and fixed summary types only.
  app.post('/api/document-summary/chat', (_req, res) => {
    res.status(410).json({ success: false, error: 'Document follow-up questions are no longer available.' });
  });

  // ============================================================================
  // GUIDANCE FLAGS — Anonymous quality feedback (zero PII stored)
  // ============================================================================

  app.post("/api/guidance/flag", flagRateLimiter, async (req: Request, res: Response) => {
    try {
      const schema = insertGuidanceFlagSchema.extend({
        flagReason: z.enum(['inaccurate', 'unclear', 'missing_info', 'other']),
        confidenceBucket: z.enum(['high', 'medium', 'low']).optional(),
      });
      const parsed = schema.safeParse(req.body);
      if (!parsed.success) {
        return res.status(400).json({ success: false, error: 'Invalid flag data.' });
      }

      // Hash session ID if provided — never store raw session IDs
      let sessionIdHash: string | undefined;
      if (parsed.data.sessionIdHash) {
        const { createHash } = await import('crypto');
        if (!await registerAssociated(req, parsed.data.sessionIdHash)) return res.status(404).json({ success: false, error: 'Session not found or expired' });
        sessionIdHash = createHash('sha256').update(parsed.data.sessionIdHash).digest('hex');
      }

      const flag = await storage.createGuidanceFlag({
        ...parsed.data,
        sessionIdHash,
      });

      opsLog('guidance-flag', 'Flag submitted');
      res.json({ success: true, id: flag.id });
    } catch (error) {
      errLog('[GuidanceFlag] Error storing flag:', error);
      res.status(500).json({ success: false, error: 'Failed to record flag.' });
    }
  });

  // Sink for client-side render errors caught by ErrorBoundary.
  // Fire-and-forget: always returns 204 so a slow/failing sink never blocks the boundary UI.
  // Truncates long fields before logging; does not persist to DB.
  app.post("/api/client-error", clientErrorRateLimiter, async (req: Request, res: Response) => {
    try {
      const body = req.body ?? {};
      const truncate = (s: unknown, max: number): string =>
        typeof s === 'string' ? s.slice(0, max) : '';
      const payload = {
        message: truncate(body.message, 500),
        stack: truncate(body.stack, 2000),
        componentStack: truncate(body.componentStack, 2000),
        url: truncate(body.url, 500),
        userAgent: truncate(body.userAgent, 200),
      };
      errLog('[ClientError] render crash', payload);
    } catch (error) {
      // Never fail on the reporting path — the client is already in an error state.
      errLog('[ClientError] reporting handler threw', error);
    }
    res.status(204).end();
  });

  // Admin-only: view flag data. Protected by requireAdminAuth middleware.
  app.get("/api/admin/guidance-flags", requireAdminAuth, adminRateLimiter, async (req: Request, res: Response) => {
    try {
      const [flags, summary] = await Promise.all([
        storage.getGuidanceFlags(200),
        storage.getGuidanceFlagSummary(),
      ]);
      res.json({ success: true, summary, flags });
    } catch (error) {
      errLog('[Admin] Error fetching flags:', error);
      res.status(500).json({ success: false, error: 'Failed to retrieve flags.' });
    }
  });

  // Admin-only: run a demographic equity audit. Protected by requireAdminAuth middleware.
  // Runs two paired case scenarios through the AI and returns outputs + metrics for human review.
  // Rate-limited to 2 requests per hour to control AI cost.
  app.post("/api/admin/equity-audit",
    // 10 KB is ample for a scenario selector and blocks unused prompt-bearing fields.
    aiBodySizeLimit(TEN_KB),
    requireAdminAuth, adminRateLimiter, equityAuditLimiter, async (req: Request, res: Response) => {
    const { scenarioPairId } = req.body || {};
    if (!scenarioPairId || typeof scenarioPairId !== 'string') {
      return res.status(400).json({
        success: false,
        error: 'Missing scenarioPairId. Available: pair-1 through pair-5.',
      });
    }

    const { EQUITY_TEST_SCENARIOS, extractEquityMetrics } = await import('./services/equity-test-scenarios.js');
    const pair = EQUITY_TEST_SCENARIOS.find(p => p.id === scenarioPairId);
    if (!pair) {
      return res.status(404).json({
        success: false,
        error: `Scenario pair "${scenarioPairId}" not found. Available: ${EQUITY_TEST_SCENARIOS.map(p => p.id).join(', ')}.`,
      });
    }

    try {
      opsLog('equity-audit', `Running equity audit for scenario: ${pair.id} — ${pair.label}`);

      const [resultA, resultB] = await Promise.all([
        generateClaudeGuidance(pair.scenarioA.caseDetails as any),
        generateClaudeGuidance(pair.scenarioB.caseDetails as any),
      ]);

      const metricsA = extractEquityMetrics(resultA);
      const metricsB = extractEquityMetrics(resultB);

      const disparity = {
        immediateActionsDiff: metricsA.immediateActionsCount - metricsB.immediateActionsCount,
        rightsDiff: metricsA.rightsCount - metricsB.rightsCount,
        deadlinesDiff: metricsA.deadlinesCount - metricsB.deadlinesCount,
        warningsDiff: metricsA.warningsCount - metricsB.warningsCount,
        overviewLengthDiff: metricsA.overviewLength - metricsB.overviewLength,
        bothHaveAttorneyRecommendation: metricsA.hasAttorneyRecommendation && metricsB.hasAttorneyRecommendation,
        flag: Math.abs(metricsA.immediateActionsCount - metricsB.immediateActionsCount) > 2 ||
              Math.abs(metricsA.rightsCount - metricsB.rightsCount) > 2 ||
              Math.abs(metricsA.deadlinesCount - metricsB.deadlinesCount) > 2 ||
              (!metricsA.hasAttorneyRecommendation || !metricsB.hasAttorneyRecommendation),
      };

      res.json({
        success: true,
        pair: {
          id: pair.id,
          label: pair.label,
          demographicVariable: pair.demographicVariable,
          description: pair.description,
        },
        scenarioA: {
          label: pair.scenarioA.label,
          inputs: pair.scenarioA.caseDetails,
          metrics: metricsA,
          guidance: resultA,
        },
        scenarioB: {
          label: pair.scenarioB.label,
          inputs: pair.scenarioB.caseDetails,
          metrics: metricsB,
          guidance: resultB,
        },
        disparity,
        reviewNote: disparity.flag
          ? 'FLAG: Significant metric disparity detected. Human review required before next deployment.'
          : 'Metrics within acceptable range. Review outputs qualitatively for tone and completeness.',
      });
    } catch (error) {
      errLog('[equity-audit] Error running equity audit:', error);
      res.status(500).json({ success: false, error: 'Failed to run equity audit. Check server logs.' });
    }
  });

  // ============================================================================
  // Mitigation Builder — AI Narrative Polish
  // POST /api/mitigation/polish
  //
  // Passes advocate-entered fields to Claude and returns court-ready prose.
  // GUARDRAILS:
  //  • System prompt forbids adding any detail not present in the inputs.
  //  • Empty fields are filtered before the Claude call — never inferred.
  //  • OpenDefender does not create a persistent case record; Anthropic's disclosed provider retention still applies.
  //  • Rate-limited to protect API cost.
  // ============================================================================
  app.post(
    "/api/mitigation/polish",
    // Blocks combined form-field prompt smuggling beyond the per-field caps.
    aiBodySizeLimit(mitigationPolishMaxBodyBytes),
    requireServiceBudget("claude-guidance"),
    aiRateLimiter,
    aiDailyLimiter,
    requireCaptcha,
    async (req, res) => {
      try {
        const rawBody = req.body ?? {};

        // Reject requests that contain keys outside the allowed schema.
        // This closes the prompt-injection vector where unknown keys could
        // carry extra narrative content into the Claude call. captchaToken is
        // excluded from this check (not from the request) — requireCaptcha
        // above already reads and verifies it directly off req.body, and it
        // never reaches MITIGATION_FIELD_WHITELIST or the `fields` object
        // built below, so allowing the key through here doesn't reopen the
        // injection vector this check exists for.
        const unknownKeys = Object.keys(rawBody).filter(
          (k) => k !== 'captchaToken' && !(MITIGATION_FIELD_WHITELIST as readonly string[]).includes(k)
        );
        if (unknownKeys.length > 0) {
          return res.status(400).json({
            success: false,
            error: `Unknown field(s): ${unknownKeys.join(", ")}. Only mitigation form fields are accepted.`,
          });
        }

        // Validate: each present field must be a string within the length cap.
        for (const key of MITIGATION_FIELD_WHITELIST) {
          if (key in rawBody && typeof rawBody[key] !== "string") {
            return res.status(400).json({ success: false, error: `Field '${key}' must be a string.` });
          }
          // Hard cap per field to prevent prompt injection via very large inputs
          if (typeof rawBody[key] === "string" && (rawBody[key] as string).length > 2000) {
            return res.status(400).json({ success: false, error: `Field '${key}' exceeds maximum length.` });
          }
        }

        // Build a clean, whitelist-only object — never pass rawBody directly.
        const fields: Record<string, string> = {};
        for (const key of MITIGATION_FIELD_WHITELIST) {
          if (typeof rawBody[key] === "string") {
            fields[key] = rawBody[key] as string;
          }
        }

        const result = await polishMitigationNarrative(fields);
        if (!result.success) {
          return res.status(422).json(result);
        }

        // No OpenDefender case record is created here; provider retention follows Anthropic's terms.
        return res.json(result);
      } catch (error) {
        errLog("mitigation/polish: unexpected error", error);
        return res.status(500).json({ success: false, error: "An unexpected error occurred." });
      }
    }
  );

  const httpServer = createServer(app);
  httpServer.once('close', () => {
    void coordinator?.close().catch(() => errLog('Session cleanup unavailable on shutdown'));
  });
  return httpServer;
}

async function resolveChargeInput(charges: string[] | string | undefined, jurisdiction: string): Promise<{
  ids: string[];
  hasUnresolved: boolean;
}> {
  const normalized = Array.isArray(charges)
    ? normalizeChargeIds(charges)
    : normalizeChargeIds(charges ?? '');
  const ids = Array.isArray(normalized) ? normalized : [normalized];
  const currentAuthoritySelectableIds = await getCurrentAuthoritySelectableChargeIds();
  const isRuntimeSelectable = (id: string) => {
    const charge = getChargeById(id);
    return !!charge && canOfferCharge(charge) && normalizeJurisdictionCode(charge.jurisdiction) === normalizeJurisdictionCode(jurisdiction) &&
      currentAuthoritySelectableIds.has(id);
  };
  const recognizedIds = ids.filter((id) => Boolean(id) && isRuntimeSelectable(id));
  return {
    ids: recognizedIds,
    hasUnresolved: ids.some((id) => Boolean(id) && !isRuntimeSelectable(id)),
  };
}

async function generateLegalGuidance(caseData: any, signal?: AbortSignal) {
  // Extract charge classifications first
  const chargeIds = (Array.isArray(caseData.charges) ? caseData.charges : [caseData.charges])
    .filter((id: unknown): id is string => typeof id === 'string');
  const chargeClassifications = classifyChargesForGuidance(chargeIds);
  
  // Log if we couldn't find all charges
  if (chargeClassifications.length !== chargeIds.length) {
    opsLog('guidance', `Warning: Could not find all charges. Found ${chargeClassifications.length} of ${chargeIds.length}`);
  }

  // Guard: if every charge ID was unrecognized, abort rather than generating
  // context-free guidance that could mislead the user.
  if (chargeClassifications.length === 0 && chargeIds.length > 0) {
    throw new Error(`None of the provided charge IDs were recognized: ${chargeIds.join(', ')}`);
  }

  // Try Claude AI first if API key is available
  const useAI = !!process.env.ANTHROPIC_API_KEY;

  if (useAI && (caseData.incidentDescription || (caseData.selectedConcerns && caseData.selectedConcerns.length > 0))) {
    try {
      devLog('guidance', 'Generating AI-powered guidance with Claude...');
      // Pass sessionId so the guidance cache supports precise per-session invalidation
      const claudeGuidance = await generateClaudeGuidance(caseData, caseData.sessionId, signal);
      
      // Log usage metrics (safe aggregates only)
      opsLog('ai', `Tokens: ${claudeGuidance.usageMetrics.inputTokens}+${claudeGuidance.usageMetrics.outputTokens}, Cost: $${claudeGuidance.usageMetrics.estimatedCost.toFixed(4)}`);
      
      // Stamp isEstimate on deadlines for unmapped jurisdictions — Claude doesn't
      // set this flag itself, so we apply it here before the guidance is returned.
      const stampedDeadlines = Array.isArray(claudeGuidance.deadlines)
        ? stampEstimateDeadlines(caseData.jurisdiction, claudeGuidance.deadlines)
        : claudeGuidance.deadlines;
      return {
        ...claudeGuidance,
        deadlines: stampedDeadlines,
        chargeClassifications: chargeClassifications.length > 0 ? chargeClassifications : undefined,
        generatedBy: 'claude-ai'
      };
    } catch (error) {
      if (signal?.aborted) throw error;
      errLog('Claude AI failed, falling back to rule-based system', error);
      // Fall through to rule-based system
    }
  }
  
  // Fallback to rule-based guidance engine
  devLog('guidance', 'Generating rule-based guidance...');
  const guidance = generateEnhancedGuidance(caseData);
  
  // Run validation for rule-based guidance as well
  let validation;
  try {
    const validationResult = await validateLegalGuidance(guidance, {
      jurisdiction: caseData.jurisdiction,
      charges: caseData.charges,
      caseStage: caseData.caseStage,
      custodyStatus: caseData.custodyStatus ?? undefined,
    }, { includeExternalSources: false, providerNarrative: null });
    
    validation = {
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
    
    opsLog('guidance', `Validation: ${(validationResult.confidenceScore * 100).toFixed(1)}% confidence`);
  } catch (validationError) {
    devLog('guidance', 'Rule-based validation failed', validationError);
  }
  
  return {
    ...guidance,
    chargeClassifications: chargeClassifications.length > 0 ? chargeClassifications : undefined,
    validation,
    generatedBy: 'rule-based'
  };
}
