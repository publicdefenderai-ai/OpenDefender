import { sql } from "drizzle-orm";
import { pgTable, uuid, text, varchar, timestamp, jsonb, boolean, unique, uniqueIndex, real, integer, index, primaryKey, check } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

// Ephemeral deletion coordination only. Never add private payloads or raw identifiers.
export const sessionClearBarriers = pgTable("session_clear_barriers", {
  ownerTag: text("owner_tag").primaryKey(),
  clearedAt: timestamp("cleared_at", { withTimezone: true }).notNull(),
  expiresAt: timestamp("expires_at", { withTimezone: true }).notNull(),
}, table => ({
  expiry: index("session_clear_barrier_expiry").on(table.expiresAt),
}));

export const sessionClearWorkers = pgTable("session_clear_workers", {
  worker: uuid("worker").primaryKey(),
  leaseUntil: timestamp("lease_until", { withTimezone: true }).notNull(),
});

export const sessionClearTickets = pgTable("session_clear_tickets", {
  ticket: uuid("ticket").primaryKey(),
  worker: uuid("worker").notNull(),
  ownerTag: text("owner_tag").notNull(),
  caseTag: text("case_tag"),
  parentCase: boolean("parent_case").notNull(),
  acknowledged: boolean("acknowledged").notNull().default(false),
  revoked: boolean("revoked").notNull().default(false),
  expiresAt: timestamp("expires_at", { withTimezone: true }).notNull(),
}, (table) => ({
  owner: index("session_clear_owner").on(table.ownerTag),
  worker: index("session_clear_worker").on(table.worker).where(sql`revoked AND NOT acknowledged`),
  expiry: index("session_clear_expiry").on(table.expiresAt),
}));

export const legalCases = pgTable("legal_cases", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  sessionId: text("session_id").notNull(),
  jurisdiction: text("jurisdiction").notNull(),
  charges: text("charges").array().notNull(),
  caseStage: text("case_stage").notNull(),
  custodyStatus: text("custody_status"),
  hasAttorney: boolean("has_attorney"),
  consentGiven: boolean("consent_given"),
  incidentDescription: text("incident_description"),
  selectedConcerns: text("selected_concerns").array(),
  guidance: jsonb("guidance"),
  createdAt: timestamp("created_at").defaultNow(),
  expiresAt: timestamp("expires_at").notNull(),
}, (table) => ({
  sessionIdIdx: index("legal_cases_session_id_idx").on(table.sessionId),
  expiresAtIdx: index("legal_cases_expires_at_idx").on(table.expiresAt),
}));

export const legalResources = pgTable("legal_resources", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  title: text("title").notNull(),
  category: text("category").notNull(),
  content: text("content").notNull(),
  jurisdiction: text("jurisdiction"),
  source: text("source").notNull(),
  url: text("url"),
  lastUpdated: timestamp("last_updated").defaultNow(),
  isActive: boolean("is_active").default(true),
}, (table) => ({
  jurisdictionIdx: index("legal_resources_jurisdiction_idx").on(table.jurisdiction),
  categoryIdx: index("legal_resources_category_idx").on(table.category),
}));

export const courtData = pgTable("court_data", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  courtId: text("court_id").notNull(),
  courtName: text("court_name").notNull(),
  jurisdiction: text("jurisdiction").notNull(),
  address: text("address"),
  phone: text("phone"),
  website: text("website"),
  hours: jsonb("hours"),
  services: text("services").array(),
  lastUpdated: timestamp("last_updated").defaultNow(),
}, (table) => ({
  jurisdictionIdx: index("court_data_jurisdiction_idx").on(table.jurisdiction),
}));

/**
 * Privacy-safe daily provider metrics. This table intentionally stores only
 * aggregate counters and bounded timings; it must never contain request
 * parameters, citations, prompts, sessions, or guidance content.
 */
export const providerMetrics = pgTable("provider_metrics", {
  provider: varchar("provider", { length: 32 }).notNull(),
  operation: varchar("operation", { length: 64 }).notNull(),
  bucketStart: timestamp("bucket_start").notNull(),
  requestCount: integer("request_count").notNull().default(0),
  successCount: integer("success_count").notNull().default(0),
  failureCount: integer("failure_count").notNull().default(0),
  timeoutCount: integer("timeout_count").notNull().default(0),
  clientErrorCount: integer("client_error_count").notNull().default(0),
  cancelledCount: integer("cancelled_count").notNull().default(0),
  durationTotalMs: integer("duration_total_ms").notNull().default(0),
  durationMaxMs: integer("duration_max_ms").notNull().default(0),
  lastOutcome: varchar("last_outcome", { length: 24 }).notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
}, (table) => ({
  primaryKey: primaryKey({ columns: [table.provider, table.operation, table.bucketStart] }),
  bucketStartIdx: index("provider_metrics_bucket_start_idx").on(table.bucketStart),
}));

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export const insertLegalCaseSchema = createInsertSchema(legalCases).omit({
  id: true,
  createdAt: true,
});

export const insertLegalResourceSchema = createInsertSchema(legalResources).omit({
  id: true,
  lastUpdated: true,
});

export const insertCourtDataSchema = createInsertSchema(courtData).omit({
  id: true,
  lastUpdated: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
export type InsertLegalCase = z.infer<typeof insertLegalCaseSchema>;
export type LegalCase = typeof legalCases.$inferSelect;
export type InsertLegalResource = z.infer<typeof insertLegalResourceSchema>;
export type LegalResource = typeof legalResources.$inferSelect;
export type InsertCourtData = z.infer<typeof insertCourtDataSchema>;
export type CourtData = typeof courtData.$inferSelect;

// Legal Glossary Schema
export const glossaryTerms = pgTable("glossary_terms", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  term: text("term").notNull(),
  definition: text("definition").notNull(),
  aliases: text("aliases").array(),
  tags: text("tags").array(),
  slug: text("slug").notNull().unique(),
  lastUpdated: timestamp("last_updated").defaultNow(),
});

// Diversion Programs Schema
export const diversionPrograms = pgTable("diversion_programs", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  jurisdictionType: text("jurisdiction_type").notNull(), // 'county', 'city', 'state'
  state: text("state").notNull(),
  county: text("county"),
  cities: text("cities").array(),
  zipCodes: text("zip_codes").array(),
  programTypes: text("program_types").array().notNull(),
  eligibilityNotes: text("eligibility_notes"),
  contact: jsonb("contact"), // { phone?, email?, url? }
  sources: text("sources").array(),
  lastUpdated: timestamp("last_updated").defaultNow(),
  isActive: boolean("is_active").default(true),
});

// Record Expungement Schema
export const expungementRules = pgTable("expungement_rules", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  state: text("state").notNull(),
  overview: text("overview").notNull(),
  waitingPeriods: jsonb("waiting_periods"), // { misdemeanorMonths?, felonyMonths? }
  exclusions: text("exclusions").array(),
  conditions: text("conditions").array(),
  steps: text("steps").array(),
  sources: text("sources").array(),
  lastUpdated: timestamp("last_updated").defaultNow(),
  isActive: boolean("is_active").default(true),
});

// Insert schemas for new tables
export const insertGlossaryTermSchema = createInsertSchema(glossaryTerms).omit({
  id: true,
  lastUpdated: true,
});

export const insertDiversionProgramSchema = createInsertSchema(diversionPrograms).omit({
  id: true,
  lastUpdated: true,
});

export const insertExpungementRuleSchema = createInsertSchema(expungementRules).omit({
  id: true,
  lastUpdated: true,
});

// Types for new schemas
export type InsertGlossaryTerm = z.infer<typeof insertGlossaryTermSchema>;
export type GlossaryTerm = typeof glossaryTerms.$inferSelect;
export type InsertDiversionProgram = z.infer<typeof insertDiversionProgramSchema>;
export type DiversionProgram = typeof diversionPrograms.$inferSelect;
export type InsertExpungementRule = z.infer<typeof insertExpungementRuleSchema>;
export type ExpungementRule = typeof expungementRules.$inferSelect;

// RECAP/Court Records Schema - for caching search results and documents
export const courtRecords = pgTable("court_records", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  recordType: text("record_type").notNull(), // 'opinion', 'docket', 'recap_document'
  courtListenerId: text("courtlistener_id"), // ID from CourtListener/RECAP
  pacerId: text("pacer_id"), // PACER case/document ID if available
  courtId: text("court_id").notNull(),
  courtName: text("court_name"),
  caseName: text("case_name").notNull(),
  caseNumber: text("case_number"),
  docketNumber: text("docket_number"),
  dateFiled: timestamp("date_filed"),
  description: text("description"),
  documentUrl: text("document_url"),
  recapUrl: text("recap_url"), // Free RECAP archive URL if available
  pacerUrl: text("pacer_url"), // PACER URL (costs money)
  isRecapAvailable: boolean("is_recap_available").default(false),
  metadata: jsonb("metadata"), // Additional data from API
  lastChecked: timestamp("last_checked").defaultNow(),
});

export const insertCourtRecordSchema = createInsertSchema(courtRecords).omit({
  id: true,
  lastChecked: true,
});

export type InsertCourtRecord = z.infer<typeof insertCourtRecordSchema>;
export type CourtRecord = typeof courtRecords.$inferSelect;

// Legal Aid Organizations Schema - comprehensive database of legal assistance providers
export const legalAidOrganizations = pgTable("legal_aid_organizations", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  organizationType: text("organization_type").notNull(), // 'immigration', 'criminal_defense', 'civil_legal_aid', 'public_defender', 'county_public_defender', 'court_appointed_program'
  address: text("address"),
  city: text("city").notNull(),
  state: text("state").notNull(), // Two-letter state code
  zipCode: text("zip_code"),
  county: text("county"),
  countyServed: text("county_served").array(), // Counties served by this office (some offices cover multiple counties)
  phone: text("phone"),
  email: text("email"),
  website: text("website"),
  latitude: text("latitude"), // Stored as text for precision
  longitude: text("longitude"), // Stored as text for precision
  services: text("services").array(), // e.g., ['Deportation Defense', 'Asylum Applications', 'Criminal Defense']
  eligibility: text("eligibility"), // Requirements/restrictions
  dataSource: text("data_source").notNull(), // 'EOIR', 'LSC', 'usa.gov', 'manual', 'state_pd_website', 'court_admin_website'
  lastUpdated: timestamp("last_updated").defaultNow(),
  isActive: boolean("is_active").default(true),
}, (table) => ({
  stateIdx: index("legal_aid_state_idx").on(table.state),
  orgTypeIdx: index("legal_aid_org_type_idx").on(table.organizationType),
  stateOrgTypeIdx: index("legal_aid_state_org_type_idx").on(table.state, table.organizationType),
}));

export const insertLegalAidOrganizationSchema = createInsertSchema(legalAidOrganizations).omit({
  id: true,
  lastUpdated: true,
});

export type InsertLegalAidOrganization = z.infer<typeof insertLegalAidOrganizationSchema>;
export type LegalAidOrganization = typeof legalAidOrganizations.$inferSelect;

// Statutes Schema - Federal and State Criminal Laws
export const statutes = pgTable("statutes", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  title: text("title").notNull(),
  citation: text("citation").notNull(), // e.g., "18 USC § 1001", "Cal. Penal Code § 242"
  jurisdiction: text("jurisdiction").notNull(), // 'federal' or two-letter state code
  level: text("level").notNull(), // 'federal', 'state'
  chapter: text("chapter"), // Chapter or division number
  section: text("section").notNull(), // Section number
  content: text("content").notNull(), // Full text of the statute
  summary: text("summary"), // Plain language summary
  category: text("category"), // e.g., 'fraud', 'assault', 'theft', 'drug_offenses'
  relatedCharges: text("related_charges").array(), // Criminal charge names this statute covers
  penalties: text("penalties"), // Description of potential penalties
  url: text("url"), // Link to official source (Cornell LII, GovInfo, state website)
  sourceApi: text("source_api"), // 'govinfo', 'cornell_lii', 'state_website', 'manual'
  lastUpdated: timestamp("last_updated").defaultNow(),
  isActive: boolean("is_active").default(true),
}, (table) => ({
  // Unique constraint: same citation can exist in different jurisdictions
  citationJurisdictionUnique: unique().on(table.citation, table.jurisdiction),
  // Index for filtering by jurisdiction (common query pattern)
  jurisdictionIdx: index("statutes_jurisdiction_idx").on(table.jurisdiction),
  categoryIdx: index("statutes_category_idx").on(table.category),
}));

export const insertStatuteSchema = createInsertSchema(statutes).omit({
  id: true,
  lastUpdated: true,
});

export type InsertStatute = z.infer<typeof insertStatuteSchema>;
export type Statute = typeof statutes.$inferSelect;

/**
 * Provenance-first authority layer for narrow, jurisdiction-specific statute
 * datasets. These tables intentionally remain separate from the legacy
 * `statutes` rows: a source reference or snapshot changing must not overwrite
 * the text currently used by older statute lookup features.
 */
export const statuteSources = pgTable("statute_sources", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  sourceKey: text("source_key").notNull().unique(),
  jurisdiction: text("jurisdiction").notNull(),
  publisher: text("publisher").notNull(),
  sourceType: text("source_type").notNull(), // statute | administrative_rule | jury_instruction | classification
  canonicalUrl: text("canonical_url").notNull(),
  apiIdentifier: text("api_identifier"),
  accessPolicy: text("access_policy").notNull(), // reference_only | store_text
  reuseStatus: text("reuse_status").notNull(), // permitted | restricted | not_cleared
  canStoreContent: boolean("can_store_content").notNull().default(false),
  lastRetrievedAt: timestamp("last_retrieved_at"),
  lastCheckedAt: timestamp("last_checked_at"),
  metadata: jsonb("metadata"),
  isActive: boolean("is_active").notNull().default(true),
}, (table) => ({
  jurisdictionIdx: index("statute_sources_jurisdiction_idx").on(table.jurisdiction),
  sourceTypeIdx: index("statute_sources_source_type_idx").on(table.sourceType),
}));

export const statuteSourceSnapshots = pgTable("statute_source_snapshots", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  sourceId: varchar("source_id").notNull().references(() => statuteSources.id, { onDelete: "cascade" }),
  jurisdiction: text("jurisdiction").notNull(),
  citation: text("citation").notNull(),
  section: text("section").notNull(),
  officialTitle: text("official_title").notNull(),
  sourceUrl: text("source_url").notNull(),
  content: text("content"),
  contentHash: text("content_hash").notNull(),
  hashBasis: text("hash_basis").notNull(), // source_content | reference_metadata
  retrievedAt: timestamp("retrieved_at"),
  manifestImportedAt: timestamp("manifest_imported_at").defaultNow().notNull(),
  effectiveDateStart: text("effective_date_start"),
  effectiveDateEnd: text("effective_date_end"),
  status: text("status").notNull().default("current"), // current | pending_review | superseded
  requiresReview: boolean("requires_review").notNull().default(false),
  supersedesSnapshotId: varchar("supersedes_snapshot_id"),
  metadata: jsonb("metadata"),
}, (table) => ({
  sourceCitationIdx: index("statute_snapshots_source_citation_idx").on(table.sourceId, table.citation),
  jurisdictionStatusIdx: index("statute_snapshots_jurisdiction_status_idx").on(table.jurisdiction, table.status),
  contentHashUnique: unique("statute_snapshots_content_hash_unique").on(
    table.sourceId,
    table.citation,
    table.officialTitle,
    table.contentHash,
  ),
  currentSnapshotUnique: uniqueIndex("statute_snapshots_one_current_per_source_citation")
    .on(table.sourceId, table.citation)
    .where(sql`${table.status} = 'current'`),
}));

/**
 * Immutable audit trail for human decisions about source snapshots. This table
 * intentionally does not cascade from snapshots: a review decision must remain
 * auditable even if test data or a future retention job removes a snapshot.
 */
export const statuteSourceReviewDecisions = pgTable("statute_source_review_decisions", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  snapshotId: varchar("snapshot_id").notNull(),
  jurisdiction: text("jurisdiction").notNull(),
  decision: text("decision").notNull(), // approve | reject
  reviewer: text("reviewer").notNull(),
  note: text("note").notNull().default(""),
  snapshotHash: text("snapshot_hash").notNull(),
  previousSnapshotId: varchar("previous_snapshot_id"),
  decidedAt: timestamp("decided_at").defaultNow().notNull(),
}, (table) => ({
  snapshotIdx: index("statute_source_review_decisions_snapshot_idx").on(table.snapshotId),
  jurisdictionDateIdx: index("statute_source_review_decisions_jurisdiction_date_idx")
    .on(table.jurisdiction, table.decidedAt),
  decisionCheck: check(
    "statute_source_review_decisions_decision_check",
    sql`${table.decision} in ('approve', 'reject')`,
  ),
}));

export const statuteChargeLinks = pgTable("statute_charge_links", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  chargeId: text("charge_id").notNull(),
  snapshotId: varchar("snapshot_id").notNull().references(() => statuteSourceSnapshots.id, { onDelete: "cascade" }),
  supportRole: text("support_role").notNull(), // offense | grading | penalty | currentness | jury_instruction
  citation: text("citation").notNull(),
  subdivision: text("subdivision"),
  isCurrent: boolean("is_current").notNull().default(true),
  createdAt: timestamp("created_at").defaultNow().notNull(),
}, (table) => ({
  chargeIdx: index("statute_charge_links_charge_idx").on(table.chargeId),
  snapshotIdx: index("statute_charge_links_snapshot_idx").on(table.snapshotId),
  chargeSnapshotRoleUnique: unique("statute_charge_links_charge_snapshot_role_unique").on(
    table.chargeId,
    table.snapshotId,
    table.supportRole,
  ),
}));

export const statuteIngestionRuns = pgTable("statute_ingestion_runs", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  jurisdiction: text("jurisdiction").notNull(),
  operation: text("operation").notNull(), // seed | refresh
  status: text("status").notNull(), // in_progress | completed | failed
  sourceCount: integer("source_count").notNull().default(0),
  snapshotCount: integer("snapshot_count").notNull().default(0),
  linkCount: integer("link_count").notNull().default(0),
  changeCount: integer("change_count").notNull().default(0),
  errorCount: integer("error_count").notNull().default(0),
  startedAt: timestamp("started_at").defaultNow().notNull(),
  completedAt: timestamp("completed_at"),
  triggeredBy: text("triggered_by"),
  errorMessage: text("error_message"),
  metadata: jsonb("metadata"),
});

// A fenced singleton job, shared by all instances. Evidence lives in the
// existing ingestion ledger; no deployed instance renews a local JSON file.
export const ohioPilotRefreshState = pgTable("ohio_pilot_refresh_state", {
  id: text("id").primaryKey(),
  receipt: jsonb("receipt"),
  approvedPinset: text("approved_pinset"),
  reviewRequired: boolean("review_required").notNull().default(false),
  reason: text("reason"),
  nextCheckAt: timestamp("next_check_at", { withTimezone: true }).notNull().defaultNow(),
  leaseToken: text("lease_token"),
  leaseUntil: timestamp("lease_until", { withTimezone: true }),
  lastRunId: varchar("last_run_id"),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
});

export const ohioPilotReviewDecisions = pgTable("ohio_pilot_review_decisions", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  runId: varchar("run_id").notNull().references(() => statuteIngestionRuns.id),
  pinset: text("pinset").notNull(),
  reviewer: text("reviewer").notNull(),
  note: text("note").notNull(),
  decision: text("decision").notNull(),
  decidedAt: timestamp("decided_at", { withTimezone: true }).notNull().defaultNow(),
}, table => ({
  decisionCheck: check("ohio_pilot_review_decision_check", sql`${table.decision} in ('approve', 'reject')`),
}));

export const insertStatuteSourceSchema = createInsertSchema(statuteSources).omit({
  id: true,
});

export const insertStatuteSourceSnapshotSchema = createInsertSchema(statuteSourceSnapshots).omit({
  id: true,
});

export const insertStatuteSourceReviewDecisionSchema = createInsertSchema(statuteSourceReviewDecisions).omit({
  id: true,
  decidedAt: true,
});

export const insertStatuteChargeLinkSchema = createInsertSchema(statuteChargeLinks).omit({
  id: true,
  createdAt: true,
});

export const insertStatuteIngestionRunSchema = createInsertSchema(statuteIngestionRuns).omit({
  id: true,
  startedAt: true,
  completedAt: true,
});

export type InsertStatuteSource = z.infer<typeof insertStatuteSourceSchema>;
export type StatuteSource = typeof statuteSources.$inferSelect;
export type InsertStatuteSourceSnapshot = z.infer<typeof insertStatuteSourceSnapshotSchema>;
export type StatuteSourceSnapshot = typeof statuteSourceSnapshots.$inferSelect;
export type InsertStatuteSourceReviewDecision = z.infer<typeof insertStatuteSourceReviewDecisionSchema>;
export type StatuteSourceReviewDecision = typeof statuteSourceReviewDecisions.$inferSelect;
export type InsertStatuteChargeLink = z.infer<typeof insertStatuteChargeLinkSchema>;
export type StatuteChargeLink = typeof statuteChargeLinks.$inferSelect;
export type InsertStatuteIngestionRun = z.infer<typeof insertStatuteIngestionRunSchema>;
export type StatuteIngestionRun = typeof statuteIngestionRuns.$inferSelect;

// Statute Scrape Logs - Track when and how we scraped statute data
export const statuteScrapes = pgTable("statute_scrapes", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  jurisdiction: text("jurisdiction").notNull(), // 'federal' or two-letter state code
  scrapeType: text("scrape_type").notNull(), // 'full_scrape', 'incremental', 'targeted'
  status: text("status").notNull(), // 'in_progress', 'completed', 'failed'
  statutesScraped: text("statutes_scraped").default('0'), // Number of statutes scraped
  errorCount: text("error_count").default('0'), // Number of errors encountered
  errorMessage: text("error_message"), // Error details if failed
  startedAt: timestamp("started_at").notNull().defaultNow(),
  completedAt: timestamp("completed_at"),
  lastUpdatedAt: timestamp("last_updated_at"),
  metadata: jsonb("metadata"), // Additional scrape details (sourceUrl, triggeredBy, etc.)
});

// LegiScan Bill Tracking - Monitor bills that modify criminal statutes
export const legiScanBills = pgTable("legiscan_bills", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  billId: text("bill_id").notNull().unique(), // LegiScan bill_id
  billNumber: text("bill_number").notNull(),
  state: text("state").notNull(), // Two-letter state code
  title: text("title").notNull(),
  description: text("description"),
  status: text("status").notNull(), // 'introduced', 'passed', 'enacted', 'vetoed'
  changeHash: text("change_hash").notNull(), // For detecting updates
  lastAction: text("last_action"),
  lastActionDate: timestamp("last_action_date"),
  url: text("url"), // LegiScan or state legislature URL
  affectsStatutes: text("affects_statutes").array(), // Citation(s) of statutes this bill modifies
  needsReview: boolean("needs_review").default(true), // Whether we need to re-scrape affected statutes
  reviewedAt: timestamp("reviewed_at"),
  firstDetected: timestamp("first_detected").defaultNow(),
  lastChecked: timestamp("last_checked").defaultNow(),
  metadata: jsonb("metadata"), // Additional LegiScan data
});

// Statute Update Queue - Track which statutes need re-scraping
export const statuteUpdateQueue = pgTable("statute_update_queue", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  jurisdiction: text("jurisdiction").notNull(), // State or 'federal'
  citation: text("citation").notNull(), // Statute citation that needs updating
  snapshotId: varchar("snapshot_id"), // Exact source snapshot awaiting review, when source_change
  reason: text("reason").notNull(), // 'legiscan_bill', 'scheduled_refresh', 'manual'
  triggeredBy: text("triggered_by"), // LegiScan bill ID or other trigger
  priority: text("priority").notNull().default('normal'), // 'high', 'normal', 'low'
  status: text("status").notNull().default('pending'), // 'pending', 'in_progress', 'completed', 'failed'
  attempts: text("attempts").default('0'), // Number of scrape attempts
  lastAttempt: timestamp("last_attempt"),
  errorMessage: text("error_message"),
  queuedAt: timestamp("queued_at").defaultNow(),
  completedAt: timestamp("completed_at"),
}, (table) => ({
  snapshotIdx: index("statute_update_queue_snapshot_idx").on(table.snapshotId),
}));

// Insert schemas
export const insertStatuteScrapeSchema = createInsertSchema(statuteScrapes).omit({
  id: true,
  startedAt: true,
  completedAt: true,
  lastUpdatedAt: true,
});

export const insertLegiScanBillSchema = createInsertSchema(legiScanBills).omit({
  id: true,
  firstDetected: true,
  lastChecked: true,
});

export const insertStatuteUpdateQueueSchema = createInsertSchema(statuteUpdateQueue).omit({
  id: true,
  queuedAt: true,
});

// Types
export type InsertStatuteScrape = z.infer<typeof insertStatuteScrapeSchema>;
export type StatuteScrape = typeof statuteScrapes.$inferSelect;
export type InsertLegiScanBill = z.infer<typeof insertLegiScanBillSchema>;
export type LegiScanBill = typeof legiScanBills.$inferSelect;
export type InsertStatuteUpdateQueue = z.infer<typeof insertStatuteUpdateQueueSchema>;
export type StatuteUpdateQueue = typeof statuteUpdateQueue.$inferSelect;

// Case Feedback Schema - User feedback on precedent case relevance
export const caseFeedback = pgTable("case_feedback", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  sessionId: text("session_id").notNull(),
  caseId: text("case_id").notNull(), // CourtListener case ID
  caseName: text("case_name").notNull(),
  jurisdiction: text("jurisdiction").notNull(),
  chargeCategory: text("charge_category"),
  isHelpful: boolean("is_helpful").notNull(),
  caseStage: text("case_stage"),
  createdAt: timestamp("created_at").defaultNow(),
}, (table) => ({
  sessionIdIdx: index("case_feedback_session_id_idx").on(table.sessionId),
  caseIdIdx: index("case_feedback_case_id_idx").on(table.caseId),
  // Composite index for the dedup check (sessionId + caseId together)
  sessionCaseIdx: index("case_feedback_session_case_idx").on(table.sessionId, table.caseId),
}));

export const insertCaseFeedbackSchema = createInsertSchema(caseFeedback).omit({
  id: true,
  createdAt: true,
});

export type InsertCaseFeedback = z.infer<typeof insertCaseFeedbackSchema>;
export type CaseFeedback = typeof caseFeedback.$inferSelect;

// Privacy Consent Tracking - Anonymous consent records (no PII stored)
export const privacyConsents = pgTable("privacy_consents", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  sessionHash: text("session_hash").notNull(), // SHA-256 hash of session ID (not the actual session ID)
  consentType: text("consent_type").notNull(), // 'privacy_policy', 'data_processing', 'ai_guidance'
  consentVersion: text("consent_version").notNull(), // Version of the consent text shown
  granted: boolean("granted").notNull(),
  ipHash: text("ip_hash"), // Optional hashed IP for audit (not the actual IP)
  userAgent: text("user_agent"), // Browser info for audit
  consentedAt: timestamp("consented_at").defaultNow(),
}, (table) => ({
  uniqueSessionConsent: unique().on(table.sessionHash, table.consentType),
}));

export const insertPrivacyConsentSchema = createInsertSchema(privacyConsents).omit({
  id: true,
  consentedAt: true,
});

export type InsertPrivacyConsent = z.infer<typeof insertPrivacyConsentSchema>;
export type PrivacyConsent = typeof privacyConsents.$inferSelect;

// Anonymous AI guidance flags — zero case data stored, admin-only access
export const guidanceFlags = pgTable("guidance_flags", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  flaggedAt: timestamp("flagged_at").defaultNow(),
  jurisdiction: text("jurisdiction"),
  confidenceBucket: text("confidence_bucket"), // 'high' | 'medium' | 'low'
  flagReason: text("flag_reason").notNull(), // 'inaccurate' | 'unclear' | 'missing_info' | 'other'
  sessionIdHash: text("session_id_hash"), // SHA-256 hash of session ID — dedup only, never reversible
}, (table) => ({
  flaggedAtIdx: index("guidance_flags_flagged_at_idx").on(table.flaggedAt),
}));

export const insertGuidanceFlagSchema = createInsertSchema(guidanceFlags).omit({
  id: true,
  flaggedAt: true,
});

export type InsertGuidanceFlag = z.infer<typeof insertGuidanceFlagSchema>;
export type GuidanceFlag = typeof guidanceFlags.$inferSelect;

// Attorney Pre-Launch Review Checklist — server-side shared state
// Keyed by item ID (e.g. "H-1", "M-3"). One row per checklist item.
export const attorneyReviewItems = pgTable("attorney_review_items", {
  itemId: text("item_id").primaryKey(), // e.g. "H-1"
  status: text("status").notNull().default("pending"), // pending | in-review | cleared
  reviewedBy: text("reviewed_by").notNull().default(""),
  reviewedDate: text("reviewed_date").notNull().default(""),
  notes: text("notes").notNull().default(""),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export type AttorneyReviewItem = typeof attorneyReviewItems.$inferSelect;

// AI daily cost tracking — persisted to survive server restarts
export const aiDailyCosts = pgTable("ai_daily_costs", {
  date: text("date").primaryKey(), // YYYY-MM-DD UTC
  totalCost: real("total_cost").notNull().default(0),
  breakdown: jsonb("breakdown").$type<Record<string, number>>().notNull().default({}),
  requestCount: integer("request_count").notNull().default(0),
  updatedAt: timestamp("updated_at").defaultNow(),
});
