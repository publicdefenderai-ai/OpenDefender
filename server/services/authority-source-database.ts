import { TEXAS_BASELINE_HOLD_IDS } from "@shared/texas-baseline-hold";
import { texasEnactmentReader } from "../../shared/texas-enactment-identity";
import { authoritySnapshotScope, authoritySourceScope, isTexasFederalBinding } from "../data/texas-incorporated-scope";
import { texasReviewedSourceKey, texasIncorporatedCitation } from "../../shared/texas-incorporated-sources";
import { texasHeldDeliveryIds, texasHeldCarryId, texasReviewedById, texasReviewedRecords, texasReviewedCitation } from "@shared/texas-reviewed";
import { texasReviewedSnapshotHashes } from "../data/texas-reviewed-hashes";
import { OHIO_ODOMETER_FRAUD_SOURCES, isOhioOdometerFraudSourceFresh } from "../data/ohio-odometer-fraud-source";
import { OHIO_TRANSIT_VENUES_SOURCES, isOhioTransitVenuesSourceFresh } from "../data/ohio-transit-venues-source";
import { OHIO_LIQUOR_ID_SOURCES, isOhioLiquorIdSourceFresh } from "../data/ohio-liquor-id-source";
import { OHIO_CIVIL_RIGHTS_SOURCES, isOhioCivilRightsSourceFresh } from "../data/ohio-civil-rights-source";
import { OHIO_ANIMAL_PROTECTION_SOURCES, isOhioAnimalProtectionSourceFresh } from "../data/ohio-animal-protection-source";
import { OHIO_TOOLS_TRANSACTIONS_SOURCES, isOhioToolsTransactionsSourceFresh } from "../data/ohio-tools-transactions-source";
import { OHIO_DANGEROUS_DRIVING_SOURCES, isOhioDangerousDrivingSourceFresh } from "../data/ohio-dangerous-driving-source";
import { OHIO_CRASH_IDENTITY_SOURCES, isOhioCrashIdentitySourceFresh } from "../data/ohio-crash-identity-source";
import { OHIO_DRIVING_LICENSE_SOURCES, isOhioDrivingLicenseSourceFresh } from "../data/ohio-driving-license-source";
import { OHIO_GAMBLING_SOURCES, isOhioGamblingSourceFresh } from "../data/ohio-gambling-source";
import { OHIO_WEAPONS_LOCATION_SOURCES, isOhioWeaponsLocationSourceFresh } from "../data/ohio-weapons-location-source";
import { OHIO_DRUG_REMAINDER_SOURCES, isOhioDrugRemainderSourceFresh } from "../data/ohio-drug-remainder-source";
import { OHIO_DRUG_CONDUCT_SOURCES, isOhioDrugConductSourceFresh } from "../data/ohio-drug-conduct-source";
import { OHIO_COMMERCIAL_SEX_SOURCES, isOhioCommercialSexSourceFresh } from "../data/ohio-commercial-sex-source";
import { OHIO_PRIORITY_GAPS_SOURCES, isOhioPriorityGapsSourceFresh } from "../data/ohio-priority-gaps-source";
import { OHIO_PRIVACY_SOURCES, isOhioPrivacySourceFresh } from "../data/ohio-privacy-source";
import { isReviewedOhioChargeId } from "@shared/ohio-reviewed-identity";
import { OHIO_PROTECTION_SOURCES, isOhioProtectionSourceFresh } from "../data/ohio-protection-source";
import { OHIO_FAMILY_SOURCES, isOhioFamilySourceFresh } from "../data/ohio-family-source";
import { OHIO_PUBLIC_PEACE_SOURCES, isOhioPublicPeaceSourceFresh } from "../data/ohio-public-peace-source";
import { OHIO_CUSTODY_SOURCES, isOhioCustodySourceFresh } from "../data/ohio-custody-source";
import { OHIO_JUSTICE_SOURCES, isOhioJusticeSourceFresh } from "../data/ohio-justice-source";
import { OHIO_BENEFITS_FRAUD_SOURCES, isOhioBenefitsFraudSourceFresh } from "../data/ohio-benefits-fraud-source";
import { OHIO_THEFT_FRAUD_SOURCES, isOhioTheftFraudSourceFresh } from "../data/ohio-theft-fraud-source";
import { OHIO_RESIDUAL_SOURCES, isOhioResidualSourceFresh } from "../data/ohio-residual-source";
import { FLORIDA_PERSONS_SOURCES, isFloridaPersonsSourceFresh } from "../data/florida-persons-source";
import { FLORIDA_ROBBERY_SOURCES, isFloridaRobberySourceFresh } from "../data/florida-robbery-source";
import { FLORIDA_FALSE_REPORTS_SOURCES, isFloridaFalseReportsSourceFresh } from "../data/florida-false-reports-source";
import { FLORIDA_OBSCENITY_SOURCES, isFloridaObscenitySourceFresh } from "../data/florida-obscenity-source";
import { FLORIDA_COMPUTER_FINANCIAL_SOURCES, isFloridaComputerFinancialSourceFresh } from "../data/florida-computer-financial-source";
import { FLORIDA_FIRE_RIOT_SOURCES, isFloridaFireRiotSourceFresh } from "../data/florida-fire-riot-source";
import { FLORIDA_REGULATORY_SOURCES, isFloridaRegulatorySourceFresh } from "../data/florida-regulatory-source";
import { FLORIDA_CHILD_RESTRAINT_SOURCES, isFloridaChildRestraintSourceFresh } from "../data/florida-child-restraint-source";
import { FLORIDA_CHILD_VICTIMS_SOURCES, isFloridaChildVictimsSourceFresh } from "../data/florida-child-victims-source";
import { FLORIDA_VEHICLE_IDENTIFIERS_SOURCES, isFloridaVehicleIdentifiersSourceFresh } from "../data/florida-vehicle-identifiers-source";
import { FLORIDA_PAYMENT_FRAUD_SOURCES, isFloridaPaymentFraudSourceFresh } from "../data/florida-payment-fraud-source";
import { FLORIDA_PRESCRIPTION_FRAUD_SOURCES, isFloridaPrescriptionFraudSourceFresh } from "../data/florida-prescription-fraud-source";
import { FLORIDA_THEFT_THRESHOLDS_SOURCES, isFloridaTheftThresholdsSourceFresh } from "../data/florida-theft-thresholds-source";
import { FLORIDA_BOATING_SOURCES, isFloridaBoatingSourceFresh } from "../data/florida-boating-source";
import { FLORIDA_PROTECTED_PERSONS_SOURCES, isFloridaProtectedPersonsSourceFresh } from "../data/florida-protected-persons-source";
import { FLORIDA_LICENSE_DOCUMENTS_SOURCES, isFloridaLicenseDocumentsSourceFresh } from "../data/florida-license-documents-source";
import { FLORIDA_PROPERTY_DAMAGE_SOURCES, isFloridaPropertyDamageSourceFresh } from "../data/florida-property-damage-source";
import { FLORIDA_EXPLOITATION_SOURCES, isFloridaExploitationSourceFresh } from "../data/florida-exploitation-source";
import { FLORIDA_FORGED_INSTRUMENTS_SOURCES, isFloridaForgedInstrumentsSourceFresh } from "../data/florida-forged-instruments-source";
import { FLORIDA_CORRUPTION_SOURCES, isFloridaCorruptionSourceFresh } from "../data/florida-corruption-source";
import { FLORIDA_ROAD_RACING_SOURCES, isFloridaRoadRacingSourceFresh } from "../data/florida-road-racing-source";
import { FLORIDA_COURT_OFFICIALS_SOURCES, isFloridaCourtOfficialsSourceFresh } from "../data/florida-court-officials-source";
import { FLORIDA_JUSTICE_SOURCES, isFloridaJusticeSourceFresh } from "../data/florida-justice-source";
import { FLORIDA_CREDIT_CARD_SOURCES, isFloridaCreditCardSourceFresh } from "../data/florida-credit-card-source";
import { FLORIDA_RESTRAINT_SOURCES, isFloridaRestraintSourceFresh } from "../data/florida-restraint-source";
import { FLORIDA_CRASH_FLIGHT_SOURCES, isFloridaCrashFlightSourceFresh } from "../data/florida-crash-flight-source";
import { OHIO_MAJOR_SOURCES, isOhioMajorSourceFresh } from "../data/ohio-major-source";
import { and, desc, eq, inArray, sql } from "drizzle-orm";
import { randomUUID } from "node:crypto";
import {
  statuteChargeLinks,
  statuteIngestionRuns,
  statuteSourceReviewDecisions,
  statuteSourceSnapshots,
  statuteSources,
  statuteUpdateQueue,
} from "@shared/schema";
import { db } from "../db";
import { errLog, opsLog } from "../utils/dev-logger";
import { OHIO_CHAPTER_2903_PILOT_CHARGES } from "@shared/ohio-chapter-2903-catalog";
import { OHIO_CHAPTER_2903_PILOT_SOURCE_RECORDS } from "../data/ohio-chapter-2903-source";
import { isOhioReviewedSourceFresh, OHIO_REVIEWED_SOURCES } from "../data/ohio-reviewed-source";
import { isFloridaReviewedSourceFresh, FLORIDA_REVIEWED_SOURCE_RECORDS } from "../data/florida-reviewed-source-records";
import sourceChangeHolds from "@shared/ohio-source-change-holds.json";
import commonUpdates from "@shared/ohio-common-charge-updates.json";
import type {
  AuthorityEvidenceRecord,
  AuthorityMappingDecision,
} from "./authority-offense-evidence";

export type AuthoritySupportRole =
  | "offense"
  | "grading"
  | "penalty"
  | "currentness"
  | "jury_instruction";

export interface AuthorityProvisionSeed {
  sourceKey: string;
  lawId: string;
  section: string;
  citation: string;
  officialTitle: string;
  sourceUrl: string;
  content: string | null;
  contentHash: string;
  hashBasis: "source_content" | "reference_metadata";
  retrievedAt: Date | null;
  effectiveDateStart: string | null;
  effectiveDateEnd: string | null;
  supportRole: AuthoritySupportRole;
  subdivision: string | null;
  metadata: Record<string, unknown>;
  evidence?: AuthorityEvidenceRecord;
}

export interface AuthorityCatalogRecord {
  chargeId: string;
  catalogLabel: string;
  catalogCode: string;
  catalogCategory: string;
  disposition: "retain" | "exact_alias_rename" | "require_exact_reselection" | "remove";
  dispositionReason: string;
  canonicalTitle: string | null;
  provisions: AuthorityProvisionSeed[];
  apiStatus: "verified" | "api_error" | "placeholder";
  error?: string;
  mapping?: AuthorityMappingDecision;
}

export interface AuthoritySourceSeed {
  sourceKey: string;
  jurisdiction: string;
  publisher: string;
  sourceType: "statute" | "administrative_rule";
  canonicalUrl: string;
  apiIdentifier: string | null;
  accessPolicy: "reference_only" | "store_text";
  reuseStatus: "permitted" | "restricted" | "not_cleared";
  canStoreContent: boolean;
  lastRetrievedAt: Date | null;
  lastCheckedAt: Date | null;
  metadata: Record<string, unknown>;
}

export interface AuthoritySnapshotSeed {
  sourceKey: string;
  jurisdiction: string;
  citation: string;
  section: string;
  officialTitle: string;
  sourceUrl: string;
  content: string | null;
  contentHash: string;
  hashBasis: "source_content" | "reference_metadata";
  retrievedAt: Date | null;
  manifestImportedAt: Date;
  effectiveDateStart: string | null;
  effectiveDateEnd: string | null;
  status: "current";
  requiresReview: false;
  supersedesSnapshotId: null;
  metadata: Record<string, unknown>;
}

export interface AuthorityChargeLinkSeed {
  chargeId: string;
  snapshotKey: string;
  supportRole: AuthoritySupportRole;
  citation: string;
  subdivision: string | null;
}

export interface AuthoritySourceDatabaseSeed {
  jurisdiction: string;
  sourcePolicy: string;
  sources: AuthoritySourceSeed[];
  snapshots: AuthoritySnapshotSeed[];
  links: AuthorityChargeLinkSeed[];
  catalogRecords: AuthorityCatalogRecord[];
  selectableChargeIds: string[];
  generatedAt: Date;
}

export interface AuthoritySourceDatabaseResult {
  success: boolean;
  runId: string;
  sourceCount: number;
  snapshotInserted: number;
  snapshotReused: number;
  changeCount: number;
  linkCount: number;
  errorCount: number;
  selectableChargeCount: number;
  catalogRecordCount: number;
  message: string;
}

export interface PendingAuthoritySourceSnapshot {
  id: string;
  sourceKey: string;
  jurisdiction: string;
  publisher: string;
  citation: string;
  section: string;
  officialTitle: string;
  sourceUrl: string;
  contentHash: string;
  hashBasis: string;
  retrievedAt: Date | null;
  manifestImportedAt: Date;
  effectiveDateStart: string | null;
  effectiveDateEnd: string | null;
  supersedesSnapshotId: string | null;
  metadata: unknown;
  predecessor: {
    id: string;
    contentHash: string;
    hashBasis: string;
    citation: string;
    section: string;
    officialTitle: string;
    sourceUrl: string;
    retrievedAt: Date | null;
    manifestImportedAt: Date;
    effectiveDateStart: string | null;
    effectiveDateEnd: string | null;
    status: "current" | "superseded";
  } | null;
}

export type AuthoritySourceReviewDecision = "approve" | "reject";

export interface AuthoritySourceReviewInput {
  jurisdiction: string;
  snapshotId: string;
  decision: AuthoritySourceReviewDecision;
  reviewer: string;
  note?: string;
}

export interface AuthoritySourceReviewResult {
  decision: AuthoritySourceReviewDecision;
  snapshot: PendingAuthoritySourceSnapshot & {
    status: "current" | "superseded";
    requiresReview: boolean;
  };
  affectedChargeIds: string[];
  restoredLinkCount: number;
  auditId: string;
}

export class AuthoritySourceReviewError extends Error {
  constructor(
    message: string,
    public readonly statusCode: 400 | 404 | 409,
  ) {
    super(message);
    this.name = "AuthoritySourceReviewError";
  }
}

function linkKey(
  chargeId: string,
  sourceKey: string,
  supportRole: string,
  citation: string,
  subdivision: string | null,
): string {
  return [chargeId, sourceKey, supportRole, citation, subdivision ?? ""].join("|");
}

export async function getCurrentAuthoritySelectableChargeIds(
  jurisdiction: string,
): Promise<Set<string>> {
  const [latestRun] = await db
    .select({ metadata: statuteIngestionRuns.metadata })
    .from(statuteIngestionRuns)
    .where(and(
      eq(statuteIngestionRuns.jurisdiction, jurisdiction),
      eq(statuteIngestionRuns.status, "completed"),
      eq(statuteIngestionRuns.operation, "seed"),
    ))
    .orderBy(desc(statuteIngestionRuns.startedAt))
    .limit(1);
  if (!latestRun) return new Set();

  const metadata = latestRun.metadata as {
    selectableChargeIds?: unknown;
    catalogRecords?: unknown;
  } | null;
  const selectable = new Set(
    Array.isArray(metadata?.selectableChargeIds)
      ? metadata.selectableChargeIds.filter((value): value is string => typeof value === "string")
      : [],
  );
  if (jurisdiction === "TX") for (const id of TEXAS_BASELINE_HOLD_IDS) selectable.delete(id);
  if (jurisdiction === "OH") {
    for (const id of selectable) {
      if (!isReviewedOhioChargeId(id)) selectable.delete(id);
    }
    for (const hold of sourceChangeHolds) selectable.delete(hold.id);
    if (!selectable.size) return selectable;
  }
  // This lower-level boundary also protects direct provenance callers. Keep
  // the receipt lookup here (rather than in the selector layer), since this
  // function is also the provenance authorization boundary. The dynamic
  // import avoids a cycle with the pilot refresh service, which seeds this
  // database after a successful review.
  if (jurisdiction === "OH") {
    let pilotFresh = false;
    try {
      const { getOhioPilotRefreshStatus } = await import("./ohio-pilot-refresh-service");
      pilotFresh = (await getOhioPilotRefreshStatus()).fresh;
    } catch {
      // A missing/unavailable durable receipt must fail closed.
    }
    if (!pilotFresh) {
      for (const source of OHIO_CHAPTER_2903_PILOT_SOURCE_RECORDS) {
        selectable.delete(source.chargeId);
      }
    }
  }
  if (jurisdiction === "OH" && !isOhioResidualSourceFresh()) {
    for (const source of OHIO_RESIDUAL_SOURCES) selectable.delete(source.chargeId);
  }
  if (jurisdiction === "OH" && !isOhioOdometerFraudSourceFresh()) {
    for (const source of OHIO_ODOMETER_FRAUD_SOURCES) selectable.delete(source.chargeId);
  }
  if (jurisdiction === "OH" && !isOhioTransitVenuesSourceFresh()) {
    for (const source of OHIO_TRANSIT_VENUES_SOURCES) selectable.delete(source.chargeId);
  }
  if (jurisdiction === "OH" && !isOhioLiquorIdSourceFresh()) {
    for (const source of OHIO_LIQUOR_ID_SOURCES) selectable.delete(source.chargeId);
  }
  if (jurisdiction === "OH" && !isOhioCivilRightsSourceFresh()) {
    for (const source of OHIO_CIVIL_RIGHTS_SOURCES) selectable.delete(source.chargeId);
  }
  if (jurisdiction === "OH" && !isOhioAnimalProtectionSourceFresh()) {
    for (const source of OHIO_ANIMAL_PROTECTION_SOURCES) selectable.delete(source.chargeId);
  }
  if (jurisdiction === "OH" && !isOhioToolsTransactionsSourceFresh()) {
    for (const source of OHIO_TOOLS_TRANSACTIONS_SOURCES) selectable.delete(source.chargeId);
  }
  if (jurisdiction === "OH" && !isOhioDangerousDrivingSourceFresh()) {
    for (const source of OHIO_DANGEROUS_DRIVING_SOURCES) selectable.delete(source.chargeId);
  }
  if (jurisdiction === "OH" && !isOhioCrashIdentitySourceFresh()) {
    for (const source of OHIO_CRASH_IDENTITY_SOURCES) selectable.delete(source.chargeId);
  }
  if (jurisdiction === "OH" && !isOhioDrivingLicenseSourceFresh()) {
    for (const source of OHIO_DRIVING_LICENSE_SOURCES) selectable.delete(source.chargeId);
  }
  if (jurisdiction === "OH" && !isOhioGamblingSourceFresh()) {
    for (const source of OHIO_GAMBLING_SOURCES) selectable.delete(source.chargeId);
  }
  if (jurisdiction === "OH" && !isOhioWeaponsLocationSourceFresh()) {
    for (const source of OHIO_WEAPONS_LOCATION_SOURCES) selectable.delete(source.chargeId);
  }
  if (jurisdiction === "OH" && !isOhioDrugRemainderSourceFresh()) {
    for (const source of OHIO_DRUG_REMAINDER_SOURCES) selectable.delete(source.chargeId);
  }
  if (jurisdiction === "OH" && !isOhioDrugConductSourceFresh()) {
    for (const source of OHIO_DRUG_CONDUCT_SOURCES) selectable.delete(source.chargeId);
  }
  if (jurisdiction === "OH" && !isOhioCommercialSexSourceFresh()) {
    for (const source of OHIO_COMMERCIAL_SEX_SOURCES) selectable.delete(source.chargeId);
  }
  if (jurisdiction === "OH" && !isOhioPriorityGapsSourceFresh()) {
    for (const source of OHIO_PRIORITY_GAPS_SOURCES) selectable.delete(source.chargeId);
  }
  if (jurisdiction === "OH" && !isOhioPrivacySourceFresh()) {
    for (const source of OHIO_PRIVACY_SOURCES) selectable.delete(source.chargeId);
  }
  if (jurisdiction === "OH" && !isOhioProtectionSourceFresh()) {
    for (const source of OHIO_PROTECTION_SOURCES) selectable.delete(source.chargeId);
  }
  if (jurisdiction === "OH" && !isOhioFamilySourceFresh()) {
    for (const source of OHIO_FAMILY_SOURCES) selectable.delete(source.chargeId);
  }
  if (jurisdiction === "OH" && !isOhioPublicPeaceSourceFresh()) {
    for (const source of OHIO_PUBLIC_PEACE_SOURCES) selectable.delete(source.chargeId);
  }
  if (jurisdiction === "OH" && !isOhioCustodySourceFresh()) {
    for (const source of OHIO_CUSTODY_SOURCES) selectable.delete(source.chargeId);
  }
  if (jurisdiction === "OH" && !isOhioJusticeSourceFresh()) {
    for (const source of OHIO_JUSTICE_SOURCES) selectable.delete(source.chargeId);
  }
  if (jurisdiction === "OH" && !isOhioBenefitsFraudSourceFresh()) {
    for (const source of OHIO_BENEFITS_FRAUD_SOURCES) selectable.delete(source.chargeId);
  }
  if (jurisdiction === "OH" && !isOhioTheftFraudSourceFresh()) {
    for (const source of OHIO_THEFT_FRAUD_SOURCES) selectable.delete(source.chargeId);
  }
  if (jurisdiction === "OH" && !isOhioMajorSourceFresh()) {
    for (const source of OHIO_MAJOR_SOURCES) selectable.delete(source.chargeId);
  }
  if (jurisdiction === "OH" && !isOhioReviewedSourceFresh()) {
    for (const source of OHIO_REVIEWED_SOURCES) selectable.delete(source.chargeId);
  }
  if (jurisdiction === "FL" && !isFloridaPersonsSourceFresh()) {
    for (const source of FLORIDA_PERSONS_SOURCES) selectable.delete(source.chargeId);
  }
  if (jurisdiction === "FL" && !isFloridaRobberySourceFresh()) {
    for (const source of FLORIDA_ROBBERY_SOURCES) selectable.delete(source.chargeId);
  }
  if (jurisdiction === "FL" && !isFloridaFalseReportsSourceFresh()) {
    for (const source of FLORIDA_FALSE_REPORTS_SOURCES) selectable.delete(source.chargeId);
  }
  if (jurisdiction === "FL" && !isFloridaObscenitySourceFresh()) {
    for (const source of FLORIDA_OBSCENITY_SOURCES) selectable.delete(source.chargeId);
  }
  if (jurisdiction === "FL" && !isFloridaComputerFinancialSourceFresh()) {
    for (const source of FLORIDA_COMPUTER_FINANCIAL_SOURCES) selectable.delete(source.chargeId);
  }
  if (jurisdiction === "FL" && !isFloridaFireRiotSourceFresh()) {
    for (const source of FLORIDA_FIRE_RIOT_SOURCES) selectable.delete(source.chargeId);
  }
  if (jurisdiction === "FL" && !isFloridaRegulatorySourceFresh()) {
    for (const source of FLORIDA_REGULATORY_SOURCES) selectable.delete(source.chargeId);
  }
  if (jurisdiction === "FL" && !isFloridaChildRestraintSourceFresh()) {
    for (const source of FLORIDA_CHILD_RESTRAINT_SOURCES) selectable.delete(source.chargeId);
  }
  if (jurisdiction === "FL" && !isFloridaChildVictimsSourceFresh()) {
    for (const source of FLORIDA_CHILD_VICTIMS_SOURCES) selectable.delete(source.chargeId);
  }
  if (jurisdiction === "FL" && !isFloridaVehicleIdentifiersSourceFresh()) {
    for (const source of FLORIDA_VEHICLE_IDENTIFIERS_SOURCES) selectable.delete(source.chargeId);
  }
  if (jurisdiction === "FL" && !isFloridaPaymentFraudSourceFresh()) {
    for (const source of FLORIDA_PAYMENT_FRAUD_SOURCES) selectable.delete(source.chargeId);
  }
  if (jurisdiction === "FL" && !isFloridaPrescriptionFraudSourceFresh()) {
    for (const source of FLORIDA_PRESCRIPTION_FRAUD_SOURCES) selectable.delete(source.chargeId);
  }
  if (jurisdiction === "FL" && !isFloridaTheftThresholdsSourceFresh()) {
    for (const source of FLORIDA_THEFT_THRESHOLDS_SOURCES) selectable.delete(source.chargeId);
  }
  if (jurisdiction === "FL" && !isFloridaBoatingSourceFresh()) {
    for (const source of FLORIDA_BOATING_SOURCES) selectable.delete(source.chargeId);
  }
  if (jurisdiction === "FL" && !isFloridaProtectedPersonsSourceFresh()) {
    for (const source of FLORIDA_PROTECTED_PERSONS_SOURCES) selectable.delete(source.chargeId);
  }
  if (jurisdiction === "FL" && !isFloridaLicenseDocumentsSourceFresh()) {
    for (const source of FLORIDA_LICENSE_DOCUMENTS_SOURCES) selectable.delete(source.chargeId);
  }
  if (jurisdiction === "FL" && !isFloridaPropertyDamageSourceFresh()) {
    for (const source of FLORIDA_PROPERTY_DAMAGE_SOURCES) selectable.delete(source.chargeId);
  }
  if (jurisdiction === "FL" && !isFloridaExploitationSourceFresh()) {
    for (const source of FLORIDA_EXPLOITATION_SOURCES) selectable.delete(source.chargeId);
  }
  if (jurisdiction === "FL" && !isFloridaForgedInstrumentsSourceFresh()) {
    for (const source of FLORIDA_FORGED_INSTRUMENTS_SOURCES) selectable.delete(source.chargeId);
  }
  if (jurisdiction === "FL" && !isFloridaCorruptionSourceFresh()) {
    for (const source of FLORIDA_CORRUPTION_SOURCES) selectable.delete(source.chargeId);
  }
  if (jurisdiction === "FL" && !isFloridaRoadRacingSourceFresh()) {
    for (const source of FLORIDA_ROAD_RACING_SOURCES) selectable.delete(source.chargeId);
  }
  if (jurisdiction === "FL" && !isFloridaCourtOfficialsSourceFresh()) {
    for (const source of FLORIDA_COURT_OFFICIALS_SOURCES) selectable.delete(source.chargeId);
  }
  if (jurisdiction === "FL" && !isFloridaJusticeSourceFresh()) {
    for (const source of FLORIDA_JUSTICE_SOURCES) selectable.delete(source.chargeId);
  }
  if (jurisdiction === "FL" && !isFloridaCreditCardSourceFresh()) {
    for (const source of FLORIDA_CREDIT_CARD_SOURCES) selectable.delete(source.chargeId);
  }
  if (jurisdiction === "FL" && !isFloridaRestraintSourceFresh()) {
    for (const source of FLORIDA_RESTRAINT_SOURCES) selectable.delete(source.chargeId);
  }
  if (jurisdiction === "FL" && !isFloridaCrashFlightSourceFresh()) {
    for (const source of FLORIDA_CRASH_FLIGHT_SOURCES) selectable.delete(source.chargeId);
  }
  if (jurisdiction === "FL" && !isFloridaReviewedSourceFresh()) {
    for (const source of FLORIDA_REVIEWED_SOURCE_RECORDS) selectable.delete(source.chargeId);
  }
  if (selectable.size === 0) return selectable;

  const expected = new Map<string, Set<string>>();
  if (Array.isArray(metadata?.catalogRecords)) {
    for (const value of metadata.catalogRecords) {
      const record = value as { chargeId?: unknown; provisions?: unknown };
      if (typeof record.chargeId !== "string" || !selectable.has(record.chargeId) ||
          !Array.isArray(record.provisions)) continue;
      const required = new Set<string>();
      for (const item of record.provisions) {
        const provision = item as {
          sourceKey?: unknown;
          supportRole?: unknown;
          citation?: unknown;
          subdivision?: unknown;
        };
        if (typeof provision.sourceKey === "string" &&
            typeof provision.supportRole === "string" &&
            typeof provision.citation === "string") {
          required.add(linkKey(
            record.chargeId,
            provision.sourceKey,
            provision.supportRole,
            provision.citation,
            typeof provision.subdivision === "string" ? provision.subdivision : null,
          ));
        }
      }
      expected.set(record.chargeId, required);
    }
  }

  if (jurisdiction === "TX") {
    selectable.delete(texasHeldCarryId);
    for (const id of texasHeldDeliveryIds) selectable.delete(id);
    for (const row of texasReviewedRecords) {
      const required = expected.get(row.id);
      if (!required) continue;
      for (const ref of row.references) {
        required.add(linkKey(row.id, texasReviewedSourceKey(ref), ref.supportRole,
          texasIncorporatedCitation(ref) ?? texasEnactmentReader(ref)?.label ?? texasReviewedCitation({ ...ref, subdivision: null }), ref.subdivision));
      }
    }
  }

  // Old completed ingestion runs must not serve corrected summaries until
  // the newly required sentencing/definition evidence has actually been seeded.
  if (jurisdiction === "OH") {
    for (const update of [...commonUpdates, ...[...OHIO_MAJOR_SOURCES, ...OHIO_RESIDUAL_SOURCES, ...OHIO_THEFT_FRAUD_SOURCES, ...OHIO_BENEFITS_FRAUD_SOURCES, ...OHIO_JUSTICE_SOURCES, ...OHIO_CUSTODY_SOURCES, ...OHIO_PUBLIC_PEACE_SOURCES, ...OHIO_FAMILY_SOURCES, ...OHIO_PROTECTION_SOURCES, ...OHIO_PRIVACY_SOURCES, ...OHIO_PRIORITY_GAPS_SOURCES, ...OHIO_COMMERCIAL_SEX_SOURCES, ...OHIO_DRUG_CONDUCT_SOURCES, ...OHIO_DRUG_REMAINDER_SOURCES, ...OHIO_WEAPONS_LOCATION_SOURCES, ...OHIO_GAMBLING_SOURCES, ...OHIO_DRIVING_LICENSE_SOURCES, ...OHIO_CRASH_IDENTITY_SOURCES, ...OHIO_DANGEROUS_DRIVING_SOURCES, ...OHIO_TOOLS_TRANSACTIONS_SOURCES, ...OHIO_ANIMAL_PROTECTION_SOURCES, ...OHIO_CIVIL_RIGHTS_SOURCES, ...OHIO_LIQUOR_ID_SOURCES, ...OHIO_TRANSIT_VENUES_SOURCES, ...OHIO_ODOMETER_FRAUD_SOURCES].map(source => ({id: source.chargeId}))]) {
      const source = [...OHIO_REVIEWED_SOURCES, ...OHIO_MAJOR_SOURCES, ...OHIO_RESIDUAL_SOURCES, ...OHIO_THEFT_FRAUD_SOURCES, ...OHIO_BENEFITS_FRAUD_SOURCES, ...OHIO_JUSTICE_SOURCES, ...OHIO_CUSTODY_SOURCES, ...OHIO_PUBLIC_PEACE_SOURCES, ...OHIO_FAMILY_SOURCES, ...OHIO_PROTECTION_SOURCES, ...OHIO_PRIVACY_SOURCES, ...OHIO_PRIORITY_GAPS_SOURCES, ...OHIO_COMMERCIAL_SEX_SOURCES, ...OHIO_DRUG_CONDUCT_SOURCES, ...OHIO_DRUG_REMAINDER_SOURCES, ...OHIO_WEAPONS_LOCATION_SOURCES, ...OHIO_GAMBLING_SOURCES, ...OHIO_DRIVING_LICENSE_SOURCES, ...OHIO_CRASH_IDENTITY_SOURCES, ...OHIO_DANGEROUS_DRIVING_SOURCES, ...OHIO_TOOLS_TRANSACTIONS_SOURCES, ...OHIO_ANIMAL_PROTECTION_SOURCES, ...OHIO_CIVIL_RIGHTS_SOURCES, ...OHIO_LIQUOR_ID_SOURCES, ...OHIO_TRANSIT_VENUES_SOURCES, ...OHIO_ODOMETER_FRAUD_SOURCES].find(row => row.chargeId === update.id);
      if (!source) {
        selectable.delete(update.id);
        continue;
      }
      const required = expected.get(update.id);
      if (!required) continue;
      for (const document of [source.offense, ...source.dependencies]) {
        // Match reviewedSupportRole in ohio-source-database-seed: the pinned
        // dependencies in chapters 2929 (sentencing), 2941 (specifications),
        // 2971 (sex-offender sentencing), and 2981 (forfeiture) support penalties.
        // Other supporting documents supply definitions or grading conditions.
        const role = document.section === source.section ? "offense"
          : /^(?:2929|2941|2971|2981)\./.test(document.section) ? "penalty" : "grading";
        required.add(linkKey(update.id, `oh:statute:${document.section}`, role,
          `Ohio Rev. Code Ann. § ${document.section}`, null));
      }
    }
  }

  const currentLinks = await db
    .select({
      chargeId: statuteChargeLinks.chargeId,
      contentHash: statuteSourceSnapshots.contentHash,
      sourceKey: statuteSources.sourceKey,
      supportRole: statuteChargeLinks.supportRole,
      citation: statuteChargeLinks.citation,
      subdivision: statuteChargeLinks.subdivision,
    })
    .from(statuteChargeLinks)
    .innerJoin(statuteSourceSnapshots, eq(statuteChargeLinks.snapshotId, statuteSourceSnapshots.id))
    .innerJoin(statuteSources, eq(statuteSourceSnapshots.sourceId, statuteSources.id))
    .where(and(
      eq(statuteChargeLinks.isCurrent, true),
      authoritySnapshotScope(jurisdiction, true),
      eq(statuteSourceSnapshots.status, "current"),
    ));
  const actual = new Map<string, Set<string>>();
  for (const link of currentLinks) {
    if (link.sourceKey.startsWith("tx:incorporated:") && (jurisdiction !== "TX" || !isTexasFederalBinding(link.chargeId,link.sourceKey))) continue;
    if (jurisdiction === "TX" && texasReviewedById.has(link.chargeId)
        && link.contentHash !== texasReviewedSnapshotHashes[link.sourceKey]) continue;
    const values = actual.get(link.chargeId) ?? new Set<string>();
    values.add(linkKey(
      link.chargeId,
      link.sourceKey,
      link.supportRole,
      link.citation,
      link.subdivision,
    ));
    actual.set(link.chargeId, values);
  }

  return new Set([...selectable].filter((chargeId) => {
    const required = expected.get(chargeId);
    const current = actual.get(chargeId);
    return Boolean(required?.size && current &&
      [...required].every((key) => current.has(key)));
  }));
}

export async function seedAuthoritySourceDatabase(
  seed: AuthoritySourceDatabaseSeed,
): Promise<AuthoritySourceDatabaseResult> {
  const runId = randomUUID();
  let snapshotInserted = 0;
  let snapshotReused = 0;
  let changeCount = 0;
  let linkCount = 0;

  await db.insert(statuteIngestionRuns).values({
    id: runId,
    jurisdiction: seed.jurisdiction,
    operation: "seed",
    status: "in_progress",
    sourceCount: seed.sources.length,
    metadata: {
      sourcePolicy: seed.sourcePolicy,
      generatedAt: seed.generatedAt.toISOString(),
      catalogRecordCount: seed.catalogRecords.length,
      selectableChargeCount: seed.selectableChargeIds.length,
      selectableChargeIds: seed.selectableChargeIds,
      catalogRecords: seed.catalogRecords,
    },
  });

  try {
    await db.transaction(async (tx) => {
      const sourceIds = new Map<string, string>();
      for (const source of seed.sources) {
        const [row] = await tx.insert(statuteSources).values({
          sourceKey: source.sourceKey,
          jurisdiction: source.jurisdiction,
          publisher: source.publisher,
          sourceType: source.sourceType,
          canonicalUrl: source.canonicalUrl,
          apiIdentifier: source.apiIdentifier,
          accessPolicy: source.accessPolicy,
          reuseStatus: source.reuseStatus,
          canStoreContent: source.canStoreContent,
          lastRetrievedAt: source.lastRetrievedAt,
          lastCheckedAt: source.lastCheckedAt,
          metadata: source.metadata,
          isActive: true,
        }).onConflictDoUpdate({
          target: statuteSources.sourceKey,
          set: {
            canonicalUrl: source.canonicalUrl,
            apiIdentifier: source.apiIdentifier,
            accessPolicy: source.accessPolicy,
            reuseStatus: source.reuseStatus,
            canStoreContent: source.canStoreContent,
            lastRetrievedAt: source.lastRetrievedAt,
            lastCheckedAt: source.lastCheckedAt,
            metadata: source.metadata,
            isActive: true,
          },
        }).returning({ id: statuteSources.id });
        if (!row) throw new Error(`Unable to upsert ${seed.jurisdiction} source ${source.sourceKey}`);
        sourceIds.set(source.sourceKey, row.id);
      }

      const activeSnapshotIds = new Map<string, string>();
      const pendingSnapshotKeys = new Set<string>();
      for (const snapshot of seed.snapshots) {
        const sourceId = sourceIds.get(snapshot.sourceKey);
        if (!sourceId) throw new Error(`Missing ${seed.jurisdiction} source ${snapshot.sourceKey}`);
        const [duplicate] = await tx.select({
          id: statuteSourceSnapshots.id,
          status: statuteSourceSnapshots.status,
          metadata: statuteSourceSnapshots.metadata,
        }).from(statuteSourceSnapshots).where(and(
          eq(statuteSourceSnapshots.sourceId, sourceId),
          eq(statuteSourceSnapshots.citation, snapshot.citation),
          eq(statuteSourceSnapshots.officialTitle, snapshot.officialTitle),
          eq(statuteSourceSnapshots.contentHash, snapshot.contentHash),
        )).limit(1);
        const [current] = await tx.select({
          id: statuteSourceSnapshots.id,
          metadata: statuteSourceSnapshots.metadata,
        }).from(statuteSourceSnapshots).where(and(
          eq(statuteSourceSnapshots.sourceId, sourceId),
          eq(statuteSourceSnapshots.status, "current"),
        )).limit(1);
        const key = `${snapshot.sourceKey}|${snapshot.citation}|${snapshot.officialTitle}`;
        const fingerprint = snapshot.metadata.fingerprint;
        const duplicateFingerprint = (duplicate?.metadata as { fingerprint?: string } | null)?.fingerprint;
        const currentFingerprint = (current?.metadata as { fingerprint?: string } | null)?.fingerprint;

        // Recover rows that were marked pending by an earlier metadata-only
        // refresh. The verified title and content hash still match, and there
        // is no competing current row, so the corrected evidence is safe to
        // promote without treating it as a statutory text change.
        if (duplicate && !current && duplicate.status !== "current") {
          await tx.update(statuteSourceSnapshots).set({
            sourceUrl: snapshot.sourceUrl,
            retrievedAt: snapshot.retrievedAt,
            manifestImportedAt: snapshot.manifestImportedAt,
            effectiveDateStart: snapshot.effectiveDateStart,
            effectiveDateEnd: snapshot.effectiveDateEnd,
            status: "current",
            requiresReview: false,
            supersedesSnapshotId: null,
            metadata: snapshot.metadata,
          }).where(eq(statuteSourceSnapshots.id, duplicate.id));
          snapshotReused++;
          activeSnapshotIds.set(key, duplicate.id);
          continue;
        }
        if (duplicate && duplicateFingerprint === fingerprint) {
          snapshotReused++;
          activeSnapshotIds.set(key, duplicate.status === "current" ? duplicate.id : current?.id ?? duplicate.id);
          if (duplicate.status !== "current") pendingSnapshotKeys.add(key);
          continue;
        }
        // A parser or metadata correction must not look like a statutory
        // source change when the verified title and content hash are stable.
        // Refresh the current row in place so corrected currentness evidence
        // remains available without bypassing review for actual text changes.
        if (duplicate && (!current || duplicate.status === "current")) {
          await tx.update(statuteSourceSnapshots).set({
            sourceUrl: snapshot.sourceUrl,
            retrievedAt: snapshot.retrievedAt,
            manifestImportedAt: snapshot.manifestImportedAt,
            effectiveDateStart: snapshot.effectiveDateStart,
            effectiveDateEnd: snapshot.effectiveDateEnd,
            status: "current",
            requiresReview: false,
            supersedesSnapshotId: null,
            metadata: snapshot.metadata,
          }).where(eq(statuteSourceSnapshots.id, duplicate.id));
          snapshotReused++;
          activeSnapshotIds.set(key, duplicate.id);
          continue;
        }
        if (duplicate && duplicate.status === "current") {
          await tx.update(statuteSourceSnapshots).set({
            sourceUrl: snapshot.sourceUrl,
            retrievedAt: snapshot.retrievedAt,
            manifestImportedAt: snapshot.manifestImportedAt,
            effectiveDateStart: snapshot.effectiveDateStart,
            effectiveDateEnd: snapshot.effectiveDateEnd,
            status: "pending_review",
            requiresReview: true,
            metadata: snapshot.metadata,
          }).where(eq(statuteSourceSnapshots.id, duplicate.id));
          activeSnapshotIds.set(key, duplicate.id);
          pendingSnapshotKeys.add(key);
          snapshotInserted++;
          changeCount++;
          await queueAuthorityChange(tx, seed.jurisdiction, snapshot.citation, runId, duplicate.id,
            `Official ${seed.jurisdiction} source metadata changed; attorney review is required before promotion.`);
          continue;
        }
        if (duplicate) {
          snapshotReused++;
          activeSnapshotIds.set(key, current?.id ?? duplicate.id);
          if (current) pendingSnapshotKeys.add(key);
          continue;
        }
        if (current && currentFingerprint !== fingerprint) {
          const restorableLinks = await tx.select({
            chargeId: statuteChargeLinks.chargeId,
            supportRole: statuteChargeLinks.supportRole,
            citation: statuteChargeLinks.citation,
            subdivision: statuteChargeLinks.subdivision,
          }).from(statuteChargeLinks).where(and(
            eq(statuteChargeLinks.snapshotId, current.id),
            eq(statuteChargeLinks.isCurrent, true),
          ));
          const [pending] = await tx.insert(statuteSourceSnapshots).values({
            sourceId,
            jurisdiction: snapshot.jurisdiction,
            citation: snapshot.citation,
            section: snapshot.section,
            officialTitle: snapshot.officialTitle,
            sourceUrl: snapshot.sourceUrl,
            content: snapshot.content,
            contentHash: snapshot.contentHash,
            hashBasis: snapshot.hashBasis,
            retrievedAt: snapshot.retrievedAt,
            manifestImportedAt: snapshot.manifestImportedAt,
            effectiveDateStart: snapshot.effectiveDateStart,
            effectiveDateEnd: snapshot.effectiveDateEnd,
            status: "pending_review",
            requiresReview: true,
            supersedesSnapshotId: current.id,
            metadata: {
              ...snapshot.metadata,
              authorityReview: {
                restorableLinks,
              },
            },
          }).returning({ id: statuteSourceSnapshots.id });
          if (!pending) throw new Error(`Unable to record changed ${seed.jurisdiction} snapshot ${snapshot.citation}`);
          activeSnapshotIds.set(key, current.id);
          pendingSnapshotKeys.add(key);
          snapshotInserted++;
          changeCount++;
          await queueAuthorityChange(tx, seed.jurisdiction, snapshot.citation, runId, pending.id,
            `Official ${seed.jurisdiction} source content changed; attorney review is required before promotion.`);
          continue;
        }
        const [inserted] = await tx.insert(statuteSourceSnapshots).values({
          sourceId,
          jurisdiction: snapshot.jurisdiction,
          citation: snapshot.citation,
          section: snapshot.section,
          officialTitle: snapshot.officialTitle,
          sourceUrl: snapshot.sourceUrl,
          content: snapshot.content,
          contentHash: snapshot.contentHash,
          hashBasis: snapshot.hashBasis,
          retrievedAt: snapshot.retrievedAt,
          manifestImportedAt: snapshot.manifestImportedAt,
          effectiveDateStart: snapshot.effectiveDateStart,
          effectiveDateEnd: snapshot.effectiveDateEnd,
          status: "current",
          requiresReview: false,
          supersedesSnapshotId: null,
          metadata: snapshot.metadata,
        }).returning({ id: statuteSourceSnapshots.id });
        if (!inserted) throw new Error(`Unable to insert ${seed.jurisdiction} snapshot ${snapshot.citation}`);
        activeSnapshotIds.set(key, inserted.id);
        snapshotInserted++;
      }

      for (const link of seed.links) {
        const snapshot = seed.snapshots.find((candidate) =>
          candidate.sourceKey === link.snapshotKey &&
          candidate.citation === link.citation,
        );
        if (!snapshot) throw new Error(`Missing ${seed.jurisdiction} snapshot for ${link.chargeId}`);
        const snapshotId = activeSnapshotIds.get(
          `${snapshot.sourceKey}|${snapshot.citation}|${snapshot.officialTitle}`,
        );
        if (!snapshotId) throw new Error(`Missing active ${seed.jurisdiction} snapshot for ${link.chargeId}`);
        if (pendingSnapshotKeys.has(
          `${snapshot.sourceKey}|${snapshot.citation}|${snapshot.officialTitle}`,
        )) continue;
        const inserted = await tx.insert(statuteChargeLinks).values({
          chargeId: link.chargeId,
          snapshotId,
          supportRole: link.supportRole,
          citation: link.citation,
          subdivision: link.subdivision,
          isCurrent: true,
        }).onConflictDoUpdate({
          target: [
            statuteChargeLinks.chargeId,
            statuteChargeLinks.snapshotId,
            statuteChargeLinks.supportRole,
          ],
          set: {
            citation: link.citation,
            subdivision: link.subdivision,
            isCurrent: true,
          },
        });
        if ((inserted.rowCount ?? 0) > 0) linkCount++;
      }

      const desiredLinks = new Set(seed.links.flatMap((link) => {
        const snapshot = seed.snapshots.find((candidate) =>
          candidate.sourceKey === link.snapshotKey && candidate.citation === link.citation);
        if (!snapshot || pendingSnapshotKeys.has(
          `${snapshot.sourceKey}|${snapshot.citation}|${snapshot.officialTitle}`,
        )) return [];
        return [linkKey(link.chargeId, link.snapshotKey, link.supportRole, link.citation, link.subdivision)];
      }));
      const manifestChargeIds = [...new Set(seed.catalogRecords.map((record) => record.chargeId))];
      if (manifestChargeIds.length > 0) {
        const existing = await tx.select({
          id: statuteChargeLinks.id,
          chargeId: statuteChargeLinks.chargeId,
          supportRole: statuteChargeLinks.supportRole,
          sourceKey: statuteSources.sourceKey,
          citation: statuteChargeLinks.citation,
          subdivision: statuteChargeLinks.subdivision,
        }).from(statuteChargeLinks)
          .innerJoin(statuteSourceSnapshots, eq(statuteChargeLinks.snapshotId, statuteSourceSnapshots.id))
          .innerJoin(statuteSources, eq(statuteSourceSnapshots.sourceId, statuteSources.id))
          .where(and(
            eq(statuteChargeLinks.isCurrent, true),
            authoritySnapshotScope(seed.jurisdiction, true),
            inArray(statuteChargeLinks.chargeId, manifestChargeIds),
          ));
        const staleIds = existing.filter((link) => !desiredLinks.has(
          linkKey(link.chargeId, link.sourceKey, link.supportRole, link.citation, link.subdivision),
        )).map((link) => link.id);
        if (staleIds.length > 0) {
          await tx.update(statuteChargeLinks).set({ isCurrent: false })
            .where(inArray(statuteChargeLinks.id, staleIds));
        }
      }
      const withheldIds = seed.catalogRecords
        .filter((record) => record.disposition !== "retain" && record.disposition !== "exact_alias_rename")
        .map((record) => record.chargeId);
      if (withheldIds.length > 0) {
        await tx.update(statuteChargeLinks).set({ isCurrent: false })
          .where(inArray(statuteChargeLinks.chargeId, withheldIds));
      }
      await tx.update(statuteIngestionRuns).set({
        status: "completed",
        snapshotCount: snapshotInserted,
        linkCount,
        changeCount,
        completedAt: new Date(),
      }).where(eq(statuteIngestionRuns.id, runId));
    });
    const message = `${seed.jurisdiction} source database seeded: ${seed.sources.length} sources, ${snapshotInserted} snapshots, ${linkCount} links, ${seed.selectableChargeIds.length} selectable charges, ${changeCount} changes queued for review.`;
    opsLog("authority-source-db", message);
    return {
      success: true, runId, sourceCount: seed.sources.length, snapshotInserted,
      snapshotReused, changeCount, linkCount, errorCount: 0,
      selectableChargeCount: seed.selectableChargeIds.length,
      catalogRecordCount: seed.catalogRecords.length, message,
    };
  } catch (error) {
    const message = error instanceof Error ? error.message : `Unknown ${seed.jurisdiction} source database error`;
    await db.update(statuteIngestionRuns).set({
      status: "failed", errorCount: 1, errorMessage: message, completedAt: new Date(),
    }).where(eq(statuteIngestionRuns.id, runId));
    errLog(`${seed.jurisdiction} source database seed failed`, error);
    return {
      success: false, runId, sourceCount: seed.sources.length, snapshotInserted,
      snapshotReused, changeCount, linkCount, errorCount: 1,
      selectableChargeCount: seed.selectableChargeIds.length,
      catalogRecordCount: seed.catalogRecords.length,
      message: `${seed.jurisdiction} source database seed failed: ${message}`,
    };
  }
}

async function queueAuthorityChange(
  tx: Parameters<Parameters<typeof db.transaction>[0]>[0],
  jurisdiction: string,
  citation: string,
  runId: string,
  snapshotId: string,
  message: string,
): Promise<void> {
  const [existing] = await tx.select({ id: statuteUpdateQueue.id })
    .from(statuteUpdateQueue).where(and(
      eq(statuteUpdateQueue.jurisdiction, jurisdiction),
      eq(statuteUpdateQueue.citation, citation),
      eq(statuteUpdateQueue.status, "pending"),
    )).limit(1);
  if (!existing) {
    await tx.insert(statuteUpdateQueue).values({
      jurisdiction,
      citation,
      snapshotId,
      reason: "source_change",
      triggeredBy: runId,
      priority: "high",
      status: "pending",
      errorMessage: message,
    });
  }
}

export async function getAuthoritySourceDatabaseStatus(jurisdiction: string) {
  const [sourceCount, snapshotCount, currentSnapshotCount, pendingReviewCount, linkedChargeCount, lastRun] =
    await Promise.all([
      db.select({ count: sql<number>`count(*)` }).from(statuteSources)
        .where(authoritySourceScope(jurisdiction)),
      db.select({ count: sql<number>`count(*)` }).from(statuteSourceSnapshots)
        .where(authoritySnapshotScope(jurisdiction)),
      db.select({ count: sql<number>`count(*)` }).from(statuteSourceSnapshots)
        .where(and(authoritySnapshotScope(jurisdiction),
          eq(statuteSourceSnapshots.status, "current"))),
      db.select({ count: sql<number>`count(*)` }).from(statuteSourceSnapshots)
        .where(and(authoritySnapshotScope(jurisdiction),
          eq(statuteSourceSnapshots.requiresReview, true))),
      db.select({ count: sql<number>`count(distinct ${statuteChargeLinks.chargeId})` })
        .from(statuteChargeLinks)
        .innerJoin(statuteSourceSnapshots, eq(statuteChargeLinks.snapshotId, statuteSourceSnapshots.id))
        .where(and(authoritySnapshotScope(jurisdiction, true),
          eq(statuteChargeLinks.isCurrent, true))),
      db.select({
        id: statuteIngestionRuns.id,
        status: statuteIngestionRuns.status,
        startedAt: statuteIngestionRuns.startedAt,
        completedAt: statuteIngestionRuns.completedAt,
        changeCount: statuteIngestionRuns.changeCount,
        errorCount: statuteIngestionRuns.errorCount,
        metadata: statuteIngestionRuns.metadata,
      }).from(statuteIngestionRuns).where(and(
        eq(statuteIngestionRuns.jurisdiction, jurisdiction),
        eq(statuteIngestionRuns.operation, "seed"),
      ))
        .orderBy(desc(statuteIngestionRuns.startedAt)).limit(1),
    ]);
  const metadata = lastRun[0]?.metadata as {
    selectableChargeCount?: number;
    catalogRecordCount?: number;
  } | null;
  return {
    sourceCount: Number(sourceCount[0]?.count ?? 0),
    snapshotCount: Number(snapshotCount[0]?.count ?? 0),
    currentSnapshotCount: Number(currentSnapshotCount[0]?.count ?? 0),
    pendingReviewCount: Number(pendingReviewCount[0]?.count ?? 0),
    linkedChargeCount: Number(linkedChargeCount[0]?.count ?? 0),
    selectableChargeCount: Number(metadata?.selectableChargeCount ?? 0),
    catalogRecordCount: Number(metadata?.catalogRecordCount ?? 0),
    lastRun: lastRun[0] ? {
      id: lastRun[0].id,
      status: lastRun[0].status,
      startedAt: lastRun[0].startedAt,
      completedAt: lastRun[0].completedAt,
      changeCount: lastRun[0].changeCount,
      errorCount: lastRun[0].errorCount,
    } : null,
  };
}

/**
 * Return review-safe metadata for pending snapshots. Source text is excluded
 * deliberately: reviewers need the exact hash, title, and official link before
 * deciding, while the authority content remains server-side.
 */
export async function getPendingAuthoritySourceSnapshots(
  jurisdiction: string,
): Promise<PendingAuthoritySourceSnapshot[]> {
  const rows = await db.select({
    id: statuteSourceSnapshots.id,
    sourceKey: statuteSources.sourceKey,
    jurisdiction: statuteSourceSnapshots.jurisdiction,
    publisher: statuteSources.publisher,
    citation: statuteSourceSnapshots.citation,
    section: statuteSourceSnapshots.section,
    officialTitle: statuteSourceSnapshots.officialTitle,
    sourceUrl: statuteSourceSnapshots.sourceUrl,
    contentHash: statuteSourceSnapshots.contentHash,
    hashBasis: statuteSourceSnapshots.hashBasis,
    retrievedAt: statuteSourceSnapshots.retrievedAt,
    manifestImportedAt: statuteSourceSnapshots.manifestImportedAt,
    effectiveDateStart: statuteSourceSnapshots.effectiveDateStart,
    effectiveDateEnd: statuteSourceSnapshots.effectiveDateEnd,
    supersedesSnapshotId: statuteSourceSnapshots.supersedesSnapshotId,
    metadata: statuteSourceSnapshots.metadata,
  }).from(statuteSourceSnapshots)
    .innerJoin(statuteSources, eq(statuteSourceSnapshots.sourceId, statuteSources.id))
    .where(and(
      authoritySnapshotScope(jurisdiction),
      eq(statuteSourceSnapshots.status, "pending_review"),
      eq(statuteSourceSnapshots.requiresReview, true),
    ))
    .orderBy(desc(statuteSourceSnapshots.manifestImportedAt));

  const predecessorIds = rows
    .map((row) => row.supersedesSnapshotId)
    .filter((id): id is string => Boolean(id));
  const predecessors = predecessorIds.length === 0
    ? []
    : await db.select({
      id: statuteSourceSnapshots.id,
      contentHash: statuteSourceSnapshots.contentHash,
      hashBasis: statuteSourceSnapshots.hashBasis,
      citation: statuteSourceSnapshots.citation,
      section: statuteSourceSnapshots.section,
      officialTitle: statuteSourceSnapshots.officialTitle,
      sourceUrl: statuteSourceSnapshots.sourceUrl,
      retrievedAt: statuteSourceSnapshots.retrievedAt,
      manifestImportedAt: statuteSourceSnapshots.manifestImportedAt,
      effectiveDateStart: statuteSourceSnapshots.effectiveDateStart,
      effectiveDateEnd: statuteSourceSnapshots.effectiveDateEnd,
      status: statuteSourceSnapshots.status,
    }).from(statuteSourceSnapshots).where(and(
      authoritySnapshotScope(jurisdiction),
      inArray(statuteSourceSnapshots.id, predecessorIds),
    ));
  const predecessorById = new Map(predecessors.map((predecessor) => [predecessor.id, predecessor]));

  return rows.map((row) => ({
    ...row,
    predecessor: row.supersedesSnapshotId
      ? (() => {
        const predecessor = predecessorById.get(row.supersedesSnapshotId);
        return predecessor
          ? { ...predecessor, status: predecessor.status as "current" | "superseded" }
          : null;
      })()
      : null,
  }));
}

export async function getAuthoritySourceReviewDecisions(
  jurisdiction: string,
) {
  return db.select({
    id: statuteSourceReviewDecisions.id,
    snapshotId: statuteSourceReviewDecisions.snapshotId,
    jurisdiction: statuteSourceReviewDecisions.jurisdiction,
    decision: statuteSourceReviewDecisions.decision,
    reviewer: statuteSourceReviewDecisions.reviewer,
    note: statuteSourceReviewDecisions.note,
    snapshotHash: statuteSourceReviewDecisions.snapshotHash,
    previousSnapshotId: statuteSourceReviewDecisions.previousSnapshotId,
    decidedAt: statuteSourceReviewDecisions.decidedAt,
  }).from(statuteSourceReviewDecisions)
    .where(eq(statuteSourceReviewDecisions.jurisdiction, jurisdiction))
    .orderBy(desc(statuteSourceReviewDecisions.decidedAt));
}

/**
 * Promote or reject one exact pending snapshot. Every state transition,
 * affected-link update, queue completion, and audit record is committed in a
 * single transaction so a reviewer can never publish a partially restored
 * charge.
 */
export async function reviewAuthoritySourceSnapshot(
  input: AuthoritySourceReviewInput,
): Promise<AuthoritySourceReviewResult> {
  if (!input.snapshotId || input.snapshotId.length > 200) {
    throw new AuthoritySourceReviewError("Invalid snapshotId", 400);
  }
  if (!input.jurisdiction || input.jurisdiction.length > 10) {
    throw new AuthoritySourceReviewError("Invalid jurisdiction", 400);
  }
  if (input.decision !== "approve" && input.decision !== "reject") {
    throw new AuthoritySourceReviewError("Decision must be approve or reject", 400);
  }
  if (!input.reviewer.trim() || input.reviewer.length > 200) {
    throw new AuthoritySourceReviewError("Reviewer is required", 400);
  }
  if ((input.note ?? "").length > 10000) {
    throw new AuthoritySourceReviewError("Review note is too long", 400);
  }

  return db.transaction(async (tx) => {
    // Serialize decisions within a jurisdiction. Pending snapshots can be
    // created by successive imports before either is reviewed; locking before
    // the read ensures only one can replace a given current predecessor.
    await tx.execute(sql`SELECT pg_advisory_xact_lock(
      hashtextextended(${input.jurisdiction}, 0)
    )`);

    const [pending] = await tx.select({
      id: statuteSourceSnapshots.id,
      sourceKey: statuteSources.sourceKey,
      jurisdiction: statuteSourceSnapshots.jurisdiction,
      publisher: statuteSources.publisher,
      citation: statuteSourceSnapshots.citation,
      section: statuteSourceSnapshots.section,
      officialTitle: statuteSourceSnapshots.officialTitle,
      sourceUrl: statuteSourceSnapshots.sourceUrl,
      contentHash: statuteSourceSnapshots.contentHash,
      hashBasis: statuteSourceSnapshots.hashBasis,
      retrievedAt: statuteSourceSnapshots.retrievedAt,
      manifestImportedAt: statuteSourceSnapshots.manifestImportedAt,
      effectiveDateStart: statuteSourceSnapshots.effectiveDateStart,
      effectiveDateEnd: statuteSourceSnapshots.effectiveDateEnd,
      status: statuteSourceSnapshots.status,
      requiresReview: statuteSourceSnapshots.requiresReview,
      supersedesSnapshotId: statuteSourceSnapshots.supersedesSnapshotId,
      metadata: statuteSourceSnapshots.metadata,
    }).from(statuteSourceSnapshots)
      .innerJoin(statuteSources, eq(statuteSourceSnapshots.sourceId, statuteSources.id))
      .where(and(
        eq(statuteSourceSnapshots.id, input.snapshotId),
        authoritySnapshotScope(input.jurisdiction),
      )).limit(1);

    if (!pending) {
      throw new AuthoritySourceReviewError("Pending snapshot not found", 404);
    }
    if (pending.status !== "pending_review" || !pending.requiresReview) {
      throw new AuthoritySourceReviewError(
        "Snapshot has already been reviewed or is not pending review",
        409,
      );
    }

    const previous = pending.supersedesSnapshotId
      ? (await tx.select({
        id: statuteSourceSnapshots.id,
        status: statuteSourceSnapshots.status,
      }).from(statuteSourceSnapshots).where(
        eq(statuteSourceSnapshots.id, pending.supersedesSnapshotId),
      ).limit(1))[0]
      : undefined;
    if (input.decision === "approve" &&
        (!previous || previous.status !== "current")) {
      throw new AuthoritySourceReviewError(
        "Pending snapshot does not have a current predecessor to replace",
        409,
      );
    }

    const predecessorLinks = previous
      ? await tx.select({
        id: statuteChargeLinks.id,
        chargeId: statuteChargeLinks.chargeId,
        supportRole: statuteChargeLinks.supportRole,
        citation: statuteChargeLinks.citation,
        subdivision: statuteChargeLinks.subdivision,
        isCurrent: statuteChargeLinks.isCurrent,
      }).from(statuteChargeLinks).where(
        eq(statuteChargeLinks.snapshotId, previous.id),
      )
      : [];
    const storedRestorableLinks = (
      pending.metadata as { authorityReview?: { restorableLinks?: unknown } } | null
    )?.authorityReview?.restorableLinks;
    const previousLinks = Array.isArray(storedRestorableLinks)
      ? storedRestorableLinks.filter((link): link is {
        chargeId: string;
        supportRole: string;
        citation: string;
        subdivision: string | null;
      } => Boolean(link && typeof link === "object" &&
        typeof (link as { chargeId?: unknown }).chargeId === "string" &&
        typeof (link as { supportRole?: unknown }).supportRole === "string" &&
        typeof (link as { citation?: unknown }).citation === "string" &&
        ((link as { subdivision?: unknown }).subdivision === null ||
          typeof (link as { subdivision?: unknown }).subdivision === "string")))
      : predecessorLinks.filter((link) => link.isCurrent).map((link) => ({
        chargeId: link.chargeId,
        supportRole: link.supportRole,
        citation: link.citation,
        subdivision: link.subdivision,
      }));
    const restorablePredecessorIds = predecessorLinks
      .filter((link) => previousLinks.some((candidate) =>
        candidate.chargeId === link.chargeId &&
        candidate.supportRole === link.supportRole &&
        candidate.citation === link.citation &&
        candidate.subdivision === link.subdivision,
      ))
      .map((link) => link.id);

    if (input.decision === "approve" && previous) {
      const [retiredPrevious] = await tx.update(statuteSourceSnapshots).set({
        status: "superseded",
        requiresReview: false,
      }).where(and(
        eq(statuteSourceSnapshots.id, previous.id),
        eq(statuteSourceSnapshots.status, "current"),
      )).returning({ id: statuteSourceSnapshots.id });
      if (!retiredPrevious) {
        throw new AuthoritySourceReviewError(
          "The current predecessor changed before this review completed",
          409,
        );
      }
    }

    // Conditional update makes duplicate/concurrent reviewer submissions
    // fail closed rather than applying links twice.
    const [reviewedSnapshot] = await tx.update(statuteSourceSnapshots).set({
      status: input.decision === "approve" ? "current" : "superseded",
      requiresReview: false,
    }).where(and(
      eq(statuteSourceSnapshots.id, pending.id),
      eq(statuteSourceSnapshots.status, "pending_review"),
      eq(statuteSourceSnapshots.requiresReview, true),
    )).returning({
      id: statuteSourceSnapshots.id,
      status: statuteSourceSnapshots.status,
      requiresReview: statuteSourceSnapshots.requiresReview,
    });
    if (!reviewedSnapshot) {
      throw new AuthoritySourceReviewError(
        "Snapshot was reviewed by another reviewer",
        409,
      );
    }

    let restoredLinkCount = 0;
    if (previous) {
      if (input.decision === "approve") {
        if (restorablePredecessorIds.length > 0) {
          await tx.update(statuteChargeLinks).set({ isCurrent: false }).where(
            inArray(statuteChargeLinks.id, restorablePredecessorIds),
          );
        }
      }

      if (input.decision === "approve") {
        // The predecessor's links are the authoritative set of affected
        // charge/support-role relationships. No unrelated jurisdiction links
        // are touched.
        for (const link of previousLinks) {
          const inserted = await tx.insert(statuteChargeLinks).values({
            chargeId: link.chargeId,
            snapshotId: pending.id,
            supportRole: link.supportRole,
            citation: link.citation,
            subdivision: link.subdivision,
            isCurrent: true,
          }).onConflictDoUpdate({
            target: [
              statuteChargeLinks.chargeId,
              statuteChargeLinks.snapshotId,
              statuteChargeLinks.supportRole,
            ],
            set: {
              citation: link.citation,
              subdivision: link.subdivision,
              isCurrent: true,
            },
          });
          if ((inserted.rowCount ?? 0) > 0) {
            restoredLinkCount++;
          }
        }
      }
      if (input.decision === "reject") {
        if (restorablePredecessorIds.length > 0) {
          await tx.update(statuteChargeLinks).set({ isCurrent: true }).where(
            inArray(statuteChargeLinks.id, restorablePredecessorIds),
          );
        }
        restoredLinkCount = previousLinks.length;
      }
    }

    await tx.update(statuteUpdateQueue).set({
      status: "completed",
      completedAt: new Date(),
      errorMessage: input.decision === "reject"
        ? input.note || "Pending source snapshot rejected; prior current snapshot retained."
        : null,
    }).where(and(
      eq(statuteUpdateQueue.jurisdiction, input.jurisdiction),
      eq(statuteUpdateQueue.citation, pending.citation),
      eq(statuteUpdateQueue.snapshotId, pending.id),
      eq(statuteUpdateQueue.status, "pending"),
    ));

    const [audit] = await tx.insert(statuteSourceReviewDecisions).values({
      snapshotId: pending.id,
      jurisdiction: pending.jurisdiction,
      decision: input.decision,
      reviewer: input.reviewer.trim(),
      note: input.note ?? "",
      snapshotHash: pending.contentHash,
      previousSnapshotId: pending.supersedesSnapshotId,
    }).returning({
      id: statuteSourceReviewDecisions.id,
    });
    if (!audit) throw new Error("Unable to record source review decision");

    return {
      decision: input.decision,
      snapshot: {
        id: pending.id,
        sourceKey: pending.sourceKey,
        jurisdiction: pending.jurisdiction,
        publisher: pending.publisher,
        citation: pending.citation,
        section: pending.section,
        officialTitle: pending.officialTitle,
        sourceUrl: pending.sourceUrl,
        contentHash: pending.contentHash,
        hashBasis: pending.hashBasis,
        retrievedAt: pending.retrievedAt,
        manifestImportedAt: pending.manifestImportedAt,
        effectiveDateStart: pending.effectiveDateStart,
        effectiveDateEnd: pending.effectiveDateEnd,
        supersedesSnapshotId: pending.supersedesSnapshotId,
        metadata: pending.metadata,
        predecessor: null,
        status: reviewedSnapshot.status as "current" | "superseded",
        requiresReview: reviewedSnapshot.requiresReview,
      },
      affectedChargeIds: [...new Set(previousLinks.map((link) => link.chargeId))],
      restoredLinkCount,
      auditId: audit.id,
    };
  });
}

export function selectPrimaryAuthoritySource<T extends { citation: string; supportRole: string }>(
  rows: readonly T[],
  expectedCitation?: string,
): T | undefined {
  return expectedCitation
    ? rows.find(row => row.supportRole === "offense" && row.citation === expectedCitation)
    : rows[0];
}

export async function getAuthorityChargeProvenance(
  jurisdiction: string,
  chargeId: string,
): Promise<{
  chargeId: string;
  officialTitle: string;
  citation: string;
  sources: Array<Record<string, unknown>>;
} | null> {
  if (!(await getCurrentAuthoritySelectableChargeIds(jurisdiction)).has(chargeId)) return null;
  const rows = await db.select({
    chargeId: statuteChargeLinks.chargeId,
    officialTitle: statuteSourceSnapshots.officialTitle,
    citation: statuteSourceSnapshots.citation,
    section: statuteSourceSnapshots.section,
    sourceUrl: statuteSourceSnapshots.sourceUrl,
    publisher: statuteSources.publisher,
    sourceType: statuteSources.sourceType,
    retrievedAt: statuteSourceSnapshots.retrievedAt,
    manifestImportedAt: statuteSourceSnapshots.manifestImportedAt,
    effectiveDateStart: statuteSourceSnapshots.effectiveDateStart,
    effectiveDateEnd: statuteSourceSnapshots.effectiveDateEnd,
    contentAvailable: sql<boolean>`${statuteSourceSnapshots.content} is not null`,
    contentHash: statuteSourceSnapshots.contentHash,
    hashBasis: statuteSourceSnapshots.hashBasis,
    status: statuteSourceSnapshots.status,
    supportRole: statuteChargeLinks.supportRole,
    subdivision: statuteChargeLinks.subdivision,
  }).from(statuteChargeLinks)
    .innerJoin(statuteSourceSnapshots, eq(statuteChargeLinks.snapshotId, statuteSourceSnapshots.id))
    .innerJoin(statuteSources, eq(statuteSourceSnapshots.sourceId, statuteSources.id))
    .where(and(
      eq(statuteChargeLinks.chargeId, chargeId),
      eq(statuteChargeLinks.isCurrent, true),
      authoritySnapshotScope(jurisdiction, true),
      eq(statuteSourceSnapshots.status, "current"),
    ));
  // SQL row order does not identify the offense: definitions also have the
  // "offense" support role. Use the reviewed pilot's exact primary citation.
  const expectedCitation = jurisdiction === "OH"
    ? OHIO_CHAPTER_2903_PILOT_CHARGES.find(charge => charge.id === chargeId)?.statuteCitations?.[0]
    : jurisdiction === "TX" && texasReviewedById.has(chargeId)
      ? (()=> { const ref=texasReviewedById.get(chargeId)!.references[0]; return texasIncorporatedCitation(ref) ?? texasEnactmentReader(ref)?.label ?? texasReviewedCitation({ ...ref, subdivision: null }); })() : undefined;
  const primary = selectPrimaryAuthoritySource(rows, expectedCitation);
  if (!primary) return null;
  return {
    chargeId,
    officialTitle: primary.officialTitle,
    citation: primary.citation,
    sources: [primary, ...rows.filter(row => row !== primary)],
  };
}
