import { TEXAS_BASELINE_HOLD_IDS } from "@shared/texas-baseline-hold";
import { parseOlrcCurrentThrough } from "./texas-incorporated-document";
import { texasIncorporatedSource, texasIncorporatedCitation, texasReviewedSourceKey } from "../../shared/texas-incorporated-sources";
import { validateTexasIncorporatedDocument, type TexasIncorporatedEvidence } from "./texas-incorporated-document";
import { texasEvidenceKey, texasEnactmentReader, type TexasEnactmentIdentity } from "../../shared/texas-enactment-identity";
import { validateTexasEnactmentDocument, type TexasEnactmentEvidence } from "./texas-enactment-document";
import { texasHeldHinderingId, texasHeldDisorderlyId, texasHeldThreatId, texasHeldOfficerId, texasHeldFraudIds, texasHeldRoadId, texasHeldDeliveryIds, texasHeldCarryId, texasReviewedById, texasReviewedUrl } from "@shared/texas-reviewed";
import { texasReviewedTextHashes } from "./texas-reviewed-hashes";
import { createHash } from "node:crypto";
import { criminalCharges, type CriminalCharge } from "@shared/criminal-charges";
import { CHARGE_CITATIONS } from "@shared/criminal-charge-citations";
import {
  type AuthorityCatalogRecord,
  type AuthorityChargeLinkSeed,
  type AuthorityProvisionSeed,
  type AuthoritySnapshotSeed,
  type AuthoritySourceDatabaseSeed,
  type AuthoritySourceSeed,
  type AuthoritySupportRole,
} from "../services/authority-source-database";

export const TEXAS_SOURCE_POLICY = "official_texas_legislative_council_tcss";
export const TEXAS_SOURCE_BASE = "https://tcss.legis.texas.gov/resources";

export interface TexasAuthorityManifest {
  jurisdiction: "TX";
  generatedAt: Date;
  source: "Texas Legislative Council TCSS static HTML (tcss.legis.texas.gov/resources)" | "Official Texas statutes and enrolled Acts; incorporated U.S. Code definitions from OLRC";
  catalogRecords: AuthorityCatalogRecord[];
}

export interface TexasSourceDocument {
  incorporatedEvidence?: TexasIncorporatedEvidence;
  enactment?: TexasEnactmentIdentity;
  enactmentEvidence?: TexasEnactmentEvidence;
  code: string;
  section: string;
  title: string;
  text: string;
  sourceUrl: string;
  retrievedAt: Date;
  effectiveDateStart: string | null;
}

const CODE_MAP: Array<[string, string]> = [
  ["Lab. Code", "LA"],
  ["Labor Code", "LA"],
  ["Prop. Code", "PR"],
  ["Property Code", "PR"],
  ["Est. Code", "ES"],
  ["Estates Code", "ES"],
  ["Bus. & Com. Code", "BC"],
  ["Business & Commerce Code", "BC"],
  ["Loc. Gov’t Code", "LG"],
  ["Local Government Code", "LG"],
  ["Fin. Code", "FI"],
  ["Finance Code", "FI"],
  ["Water Code", "WA"],
  ["Util. Code", "UT"],
  ["Utilities Code", "UT"],
  ["Gov’t Code", "GV"],
  ["Government Code", "GV"],
  ["Ins. Code", "IN"],
  ["Insurance Code", "IN"],
  ["Penal Code", "PE"],
  ["Transportation Code", "TN"],
  ["Transp. Code", "TN"],
  ["Health & Safety Code", "HS"],
  ["Tax Code", "TX"],
  ["Civ. Prac. & Rem. Code", "CP"],
  ["Code Crim. Proc.", "CR"],
  ["Code of Criminal Procedure", "CR"],
  ["Alco. Bev. Code", "AL"],
  ["Alcoholic Beverage Code", "AL"],
  ["Hum. Res. Code", "HR"],
  ["Human Resources Code", "HR"],
  ["Educ. Code", "ED"],
  ["Education Code", "ED"],
  ["Occ. Code", "OC"],
  ["Occupations Code", "OC"],
  ["Parks & Wild. Code", "PW"],
  ["Parks and Wildlife Code", "PW"],
  ["Fam. Code", "FA"],
  ["Family Code", "FA"],
];

const CODE_PREFIX: Record<string, string> = {
  LA: "Tex. Lab. Code",
  PR: "Tex. Prop. Code",
  ES: "Tex. Est. Code",
  BC: "Tex. Bus. & Com. Code",
  LG: "Tex. Loc. Gov’t Code",
  FI: "Tex. Fin. Code",
  WA: "Tex. Water Code",
  UT: "Tex. Util. Code",
  GV: "Tex. Gov’t Code",
  IN: "Tex. Ins. Code",
  PE: "Tex. Penal Code",
  TN: "Tex. Transp. Code",
  HS: "Tex. Health & Safety Code",
  TX: "Tex. Tax Code",
  CP: "Tex. Civ. Prac. & Rem. Code",
  CR: "Tex. Code Crim. Proc.",
  AL: "Tex. Alco. Bev. Code",
  HR: "Tex. Hum. Res. Code",
  ED: "Tex. Educ. Code",
  OC: "Tex. Occ. Code",
  PW: "Tex. Parks & Wild. Code",
  FA: "Tex. Fam. Code",
};

/**
 * Explicitly reviewed aliases. A title mismatch is never accepted merely
 * because the section exists: it must be exact or appear here.
 */
export const TEXAS_CANONICAL_TITLES: Record<string, string> = {
  "tx-involuntary-manslaughter": "Manslaughter",
  "tx-criminally-negligent-homicide": "Criminally Negligent Homicide",
  "tx-vehicular-homicide": "Intoxication Manslaughter",
  "tx-assault-on-peace-officer": "Assault on Public Servant",
  "tx-sexual-assault-in-the-first-degree": "Aggravated Sexual Assault",
  "tx-sexual-assault-in-the-second-degree": "Sexual Assault",
  "tx-statutory-rape": "Sexual Assault",
  "tx-sexual-exploitation-of-minor": "Sexual Performance by a Child",
  "tx-identity-theft": "Fraudulent Use or Possession of Identifying Information",
  "tx-credit-card-fraud": "Credit Card Abuse",
  "tx-burglary-in-the-first-degree": "Burglary of Building or Habitation",
  "tx-burglary-in-the-second-degree": "Burglary of Building or Habitation",
  "tx-residential-burglary": "Burglary of Building or Habitation",
  "tx-commercial-burglary": "Burglary of Building or Habitation",
  "tx-auto-burglary": "Burglary of Vehicles",
  "tx-robbery-in-the-first-degree": "Aggravated Robbery",
  "tx-robbery-in-the-second-degree": "Robbery",
  "tx-possession-with-intent-to-distribute": "Manufacture or Delivery of Controlled Substance",
  "tx-distribution-of-controlled-substance": "Manufacture or Delivery of Controlled Substance",
  "tx-manufacturing-controlled-substance": "Manufacture or Delivery of Controlled Substance",
  "tx-unlawful-carrying-of-weapon": "Unlawful Carrying Weapons",
  "tx-felon-in-possession-of-firearm": "Unlawful Possession of Firearm by Felon",
  "tx-possession-of-prohibited-weapon": "Prohibited Weapons",
  "tx-dui-first-offense": "Driving While Intoxicated",
  "tx-dui-second-offense": "Driving While Intoxicated",
  "tx-dui-third-offense": "Driving While Intoxicated",
  "tx-hit-and-run": "Leaving the Scene of Accident",
  "tx-evading-arrest": "Evading Arrest or Detention",
  "tx-failure-to-identify": "Failure to Identify",
  "tx-criminal-mischief": "Criminal Mischief",
  "tx-terroristic-threat": "Terroristic Threat",
  "tx-resisting-arrest": "Resisting Arrest",
  "tx-protective-order-violation": "Violation of Protective Order",
  "tx-false-info-to-police": "False Report to a Peace Officer",
  "tx-driving-without-insurance": "Operation of Vehicle Without Financial Responsibility",
  "tx-expired-registration": "Operation of Vehicle with Wrong, Fictitious, Altered, or Obscured Insignia",
  "tx-expired-inspection": "Operation of Vehicle with Defective Equipment",
  "tx-curfew-violation": "Delinquent Conduct",
  "tx-trespass-after-warning": "Criminal Trespass",
  "tx-defective-vehicle-equipment": "Required Equipment",
  "tx-illegal-fireworks": "Regulation of Fireworks",
  "tx-criminal-attempt": "Criminal Attempt",
  "tx-conspiracy": "Criminal Conspiracy",
  "tx-aiding-and-abetting": "Criminal Responsibility for Conduct of Another",
  "tx-accessory-after-the-fact": "Hindering Apprehension or Prosecution",
  "tx-criminal-solicitation": "Criminal Solicitation",
  "tx-rico-organized-crime": "Engaging in Organized Criminal Activity",
  "tx-money-laundering": "Money Laundering",
  "tx-juvenile-delinquency-felony": "Delinquent Conduct",
  "tx-juvenile-delinquency-misdemeanor": "Delinquent Conduct",
  "tx-juvenile-transfer-adult-court": "Waiver of Jurisdiction and Discretionary Transfer of Child",
  "tx-juvenile-firearm-possession": "Child with Firearm",
};

function normalizeTitle(value: string): string {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
}

function titleMatches(charge: CriminalCharge, title: string): boolean {
  const normalized = normalizeTitle(title);
  return normalized === normalizeTitle(charge.name) ||
    normalized === normalizeTitle(TEXAS_CANONICAL_TITLES[charge.id] ?? "");
}

function referenceHash(value: unknown): string {
  return createHash("sha256").update(JSON.stringify(value)).digest("hex");
}

export function parseTexasCitation(citation: string): Array<{
  code: string;
  section: string;
  subdivision: string | null;
}> {
  const entry = CODE_MAP.find(([name]) => citation.includes(name));
  if (!entry) return [];
  const afterMarker = citation.match(/§§?\s*(.+)$/)?.[1];
  if (!afterMarker) return [];
  const values = afterMarker
    .split(/\s*(?:,|;)\s*/)
    .map((value) => value.replace(/\.$/, "").trim())
    .filter(Boolean);
  return values.flatMap((value) => {
    const match = value.match(/^(\d+[A-Z]?\.\d+|\d+)(.*)$/i);
    if (!match) return [];
    const section = match[1];
    const subdivision = match[2].trim() || null;
    return [{ code: entry[1], section, subdivision }];
  });
}

export function buildTexasSourceKey(code: string, section: string, enactment?: TexasEnactmentIdentity): string {
  return texasReviewedSourceKey({code,section,enactment});
}

export function buildTexasSourceUrl(code: string, chapter: string, section: string): string {
  return `${TEXAS_SOURCE_BASE}/${code}/htm/${code}.${chapter}.htm#${section}`;
}

export function provisionFromDocument(
  charge: CriminalCharge,
  reference: { code: string; section: string; subdivision: string | null; enactment?: TexasEnactmentIdentity },
  document: TexasSourceDocument,
  supportRole: AuthoritySupportRole,
  importedAt: Date,
): AuthorityProvisionSeed {
  if (reference.code === "PE" && reference.section === "32.56" && reference.enactment === undefined) throw new Error("Repeated Texas section requires an explicit enactment");
  const incorporated = texasIncorporatedSource(reference);
  if (incorporated || document.incorporatedEvidence !== undefined || reference.code.startsWith("USC")) {
    if (texasEvidenceKey(reference) !== texasEvidenceKey(document)) throw new Error("Incorporated reference mismatch");
    validateTexasIncorporatedDocument(document);
  } else if (reference.enactment !== undefined || document.enactment !== undefined || document.enactmentEvidence !== undefined) {
    if (reference.enactment === undefined || texasEvidenceKey(reference) !== texasEvidenceKey(document)) throw new Error("Texas enactment reference mismatch");
    validateTexasEnactmentDocument(document);
  }
  const sourceKey = buildTexasSourceKey(reference.code, reference.section, reference.enactment);
  const citation = texasIncorporatedCitation(reference) ?? texasEnactmentReader(reference)?.label ?? (reference.code === "CR" ? `Tex. Code Crim. Proc. art. ${reference.section}` : `${CODE_PREFIX[reference.code] ?? `Tex. ${reference.code} Code`} § ${reference.section}`);
  const contentHash = referenceHash(document.text);
  return {
    sourceKey,
    lawId: reference.code,
    section: reference.section,
    citation,
    officialTitle: document.title,
    sourceUrl: document.sourceUrl,
    content: document.text,
    contentHash,
    hashBasis: "source_content",
    retrievedAt: document.retrievedAt,
    effectiveDateStart: document.effectiveDateStart,
    effectiveDateEnd: null,
    supportRole,
    subdivision: reference.subdivision,
    metadata: {
      ...(document.enactment === undefined ? {} : { enactment: document.enactment, enactmentEvidence: document.enactmentEvidence }),
      ...(document.incorporatedEvidence === undefined ? {} : { incorporatedEvidence: document.incorporatedEvidence }),
      chargeId: charge.id,
      catalogLabel: charge.name,
      catalogCode: charge.code,
      catalogClassification: charge.category,
      elements: { basis: "verbatim_official_text", source: incorporated ? (incorporated.jurisdiction === "US" ? "olrc_html" : "enrolled_bill_html") : "tcss_html" },
      grading: { basis: "verbatim_official_text", source: incorporated ? (incorporated.jurisdiction === "US" ? "olrc_html" : "enrolled_bill_html") : "tcss_html" },
      penalty: { basis: "verbatim_official_text", source: incorporated ? (incorporated.jurisdiction === "US" ? "olrc_html" : "enrolled_bill_html") : "tcss_html" },
      currentnessEvidence: incorporated?.jurisdiction === "US" ? { currentThrough: document.incorporatedEvidence!.currentThrough, currentThroughDate: parseOlrcCurrentThrough(document.incorporatedEvidence!.currentThrough!).date } : { effectiveDateStart: document.effectiveDateStart },
      attorneyReview: "pending",
      fingerprint: referenceHash({
        sourceKey,
        citation,
        officialTitle: document.title,
        sourceUrl: document.sourceUrl,
        contentHash,
        effectiveDateStart: document.effectiveDateStart,
      }),
      manifestImportedAt: importedAt.toISOString(),
    },
  };
}

const heldNonsupportId = "tx-failure-to-pay-child-support";

export function texasReferencesForCharge(charge: CriminalCharge): Array<{ code: string; section: string; subdivision: string | null; supportRole: string; enactment?: TexasEnactmentIdentity }> {
  // Preserve the existing verified section mismatch on re-import. This legacy
  // misdemeanor can never become a selectable alias for the reviewed felonies.
  if (charge.id === heldNonsupportId) return [{code: "PE", section: "25.05", subdivision: null, supportRole: "offense"}];
  if (TEXAS_BASELINE_HOLD_IDS.has(charge.id) || charge.id === texasHeldHinderingId || charge.id === texasHeldDisorderlyId || charge.id === texasHeldThreatId || charge.id === texasHeldOfficerId || texasHeldFraudIds.has(charge.id) || charge.id === texasHeldRoadId || charge.id === texasHeldCarryId || texasHeldDeliveryIds.has(charge.id)) return [];
  const reviewed = texasReviewedById.get(charge.id);
  if (reviewed) return reviewed.references;
  return parseTexasCitation(CHARGE_CITATIONS[charge.id]?.citation ?? "").map((ref, i) => ({
    ...ref, supportRole: i === 0 ? "offense" : "grading",
  }));
}

export function buildTexasManifestRecord(
  charge: CriminalCharge,
  documents: TexasSourceDocument[],
  importedAt: Date,
  error?: string,
): AuthorityCatalogRecord {
  const reviewed = texasReviewedById.get(charge.id);
  const references = texasReferencesForCharge(charge);
  if (references.length === 0) {
    return {
      chargeId: charge.id,
      catalogLabel: charge.name,
      catalogCode: charge.code,
      catalogCategory: charge.category,
      disposition: "require_exact_reselection",
      dispositionReason: error ?? (charge.id === texasHeldHinderingId ? "The generic hindering identity requires exact conduct and grade reselection; no automatic successor is assigned." : charge.id === texasHeldDisorderlyId ? "The section-wide disorderly-conduct identity requires selection of the applicable reviewed conduct and grading branch; no automatic successor is assigned." : charge.id === texasHeldThreatId ? "The section-wide terroristic-threat identity requires selection of its intent and grading branch." : charge.id === texasHeldOfficerId ? "The legacy officer-assault identity requires selection of the applicable role, conduct and grade." : texasHeldFraudIds.has(charge.id) ? "The generic fraud identity requires selection of its conduct and quantity/grade branch." : charge.id === texasHeldRoadId ? "The generic collision identity requires selection of the applicable duty and injury/damage grade." : texasHeldDeliveryIds.has(charge.id) ? "The section-wide drug identity requires selection of the applicable substance group and weight branch." : charge.id === texasHeldCarryId ? "The section-wide carrying-weapons identity requires selection of the applicable conduct and grading branch." :
        "The catalog citation is not a Texas statutory citation supported by TCSS; do not infer a state-law replacement."),
      canonicalTitle: null,
      provisions: [],
      apiStatus: error ? "api_error" : "placeholder",
      ...(error ? { error } : {}),
    };
  }
  if (documents.length !== references.length || documents.some((doc, index) => {
    const ref = references[index];
    if (ref.code === "PE" && ref.section === "32.56" && ref.enactment === undefined) return true;
    if (texasIncorporatedSource(ref) || doc.incorporatedEvidence !== undefined || ref.code.startsWith("USC")) {
      try {
        if (!reviewed || texasEvidenceKey(ref) !== texasEvidenceKey(doc)) return true;
        validateTexasIncorporatedDocument(doc);
        return createHash("sha256").update(doc.text).digest("hex") !== texasReviewedTextHashes[texasEvidenceKey(ref)];
      } catch { return true; }
    }
    if (ref.enactment !== undefined || doc.enactment !== undefined || doc.enactmentEvidence !== undefined) {
      try {
        if (ref.enactment === undefined || texasEvidenceKey(ref) !== texasEvidenceKey(doc)) return true;
        validateTexasEnactmentDocument(doc);
      } catch { return true; }
    }
    if (doc.code !== ref.code || doc.section !== ref.section || doc.sourceUrl !== texasReviewedUrl(ref)) return true;
    if (!reviewed && charge.id !== heldNonsupportId) return false;
    const digest = createHash("sha256").update(doc.text).digest("hex");
    const header = `${ref.code === "CR" ? "Art." : "Sec."} ${ref.section}. ${doc.title} `;
    // This reviewed dependency deliberately retains both unharmonized 2025 versions.
    // The exact reviewed hash remains mandatory; this is not a generic preamble bypass.
    const retainedOfficerVersions = ref.code === "CR" && ref.section === "2A.001"
      && doc.title === "PEACE OFFICERS GENERALLY."
      && doc.text.startsWith("Text of article as amended by Acts 2025,")
      && doc.text.split(header).length === 3;
    return digest !== texasReviewedTextHashes[texasEvidenceKey(ref)]
      || !(doc.text.startsWith(header) || retainedOfficerVersions)
      || !Number.isFinite(doc.retrievedAt.getTime()) || doc.effectiveDateStart === null
      || (doc.effectiveDateStart !== null && !(Date.parse(doc.effectiveDateStart) <= doc.retrievedAt.getTime()));
  })) {
    return {
      chargeId: charge.id,
      catalogLabel: charge.name,
      catalogCode: charge.code,
      catalogCategory: charge.category,
      disposition: "require_exact_reselection",
      dispositionReason: error ??
        "One or more required TCSS provisions was unavailable; the compound or section-specific charge is incomplete.",
      canonicalTitle: null,
      provisions: [],
      apiStatus: "api_error",
      error: error ?? "Missing required TCSS provision",
    };
  }
  const mismatched = documents.find((document, i) => reviewed
    ? references[i].supportRole === "offense" && normalizeTitle(document.title) !== normalizeTitle(reviewed.officialTitle)
    : charge.id === heldNonsupportId || !titleMatches(charge, document.title));
  if (mismatched) {
    return {
      chargeId: charge.id,
      catalogLabel: charge.name,
      catalogCode: charge.code,
      catalogCategory: charge.category,
      disposition: "require_exact_reselection",
      dispositionReason: `TCSS section exists, but its official title "${mismatched.title}" is not an exact or explicitly reviewed mapping for the catalog label.`,
      canonicalTitle: mismatched.title,
      provisions: [],
      apiStatus: "verified",
    };
  }
  const provisions = references.map((reference, index) =>
    provisionFromDocument(
      charge,
      reference,
      documents[index],
      reference.supportRole as AuthoritySupportRole,
      importedAt,
    ),
  );
  const titleChanged = documents.some((document) =>
    normalizeTitle(document.title) !== normalizeTitle(charge.name));
  return {
    chargeId: charge.id,
    catalogLabel: charge.name,
    catalogCode: charge.code,
    catalogCategory: charge.category,
    disposition: titleChanged ? "exact_alias_rename" : "retain",
    dispositionReason: titleChanged
      ? "The official TCSS title is supported by an explicit reviewed Texas alias mapping."
      : "Catalog label matches the official TCSS title.",
    canonicalTitle: documents[0].title,
    provisions,
    apiStatus: "verified",
  };
}

export function buildPlaceholderTexasManifest(generatedAt: Date): TexasAuthorityManifest {
  return {
    jurisdiction: "TX",
    generatedAt,
    source: "Texas Legislative Council TCSS static HTML (tcss.legis.texas.gov/resources)",
    catalogRecords: criminalCharges
      .filter((charge) => charge.jurisdiction === "TX")
      .map((charge) => buildTexasManifestRecord(charge, [], generatedAt)),
  };
}

export function buildTexasSourceDatabaseSeed(
  manifest: TexasAuthorityManifest,
): AuthoritySourceDatabaseSeed {
  for (const record of manifest.catalogRecords) {
    if (TEXAS_BASELINE_HOLD_IDS.has(record.chargeId) && ["retain", "exact_alias_rename"].includes(record.disposition)) throw new Error("Legacy Texas baseline identity requires exact reselection");
    if (record.chargeId === texasHeldHinderingId && ["retain", "exact_alias_rename"].includes(record.disposition)) throw new Error("Legacy Texas hindering identity requires exact reselection");
    if (record.chargeId === texasHeldThreatId && ["retain", "exact_alias_rename"].includes(record.disposition)) throw new Error("Legacy Texas terroristic-threat identity requires exact reselection");
    if (record.chargeId === texasHeldOfficerId && ["retain", "exact_alias_rename"].includes(record.disposition)) throw new Error("Legacy Texas officer-assault identity requires exact reselection");
    if (texasHeldFraudIds.has(record.chargeId) && ["retain", "exact_alias_rename"].includes(record.disposition)) throw new Error("Legacy Texas fraud identity requires exact reselection");
    if (record.chargeId === texasHeldRoadId && ["retain", "exact_alias_rename"].includes(record.disposition)) {
      throw new Error("Legacy Texas collision identity requires exact reselection");
    }
    if (record.chargeId === texasHeldCarryId && ["retain", "exact_alias_rename"].includes(record.disposition)) {
      throw new Error("Legacy Texas carrying-weapons identity requires reselection");
    }
    if (texasHeldDeliveryIds.has(record.chargeId) && ["retain", "exact_alias_rename"].includes(record.disposition)) {
      throw new Error("Legacy Texas manufacture or delivery identity requires exact reselection");
    }
    const reviewed = texasReviewedById.get(record.chargeId);
    if (record.provisions.some(p => p.sourceKey.includes(":enactment:") || p.metadata.enactment !== undefined || p.metadata.enactmentEvidence !== undefined || p.metadata.incorporatedEvidence !== undefined || p.lawId.startsWith("USC")) && (!reviewed || !criminalCharges.some(c => c.id === record.chargeId))) throw new Error("Enactment source does not authorize an unreviewed Texas catalog identity");
    if (!reviewed || !["retain", "exact_alias_rename"].includes(record.disposition)) continue;
    const charge = criminalCharges.find(row => row.id === record.chargeId);
    const documents = record.provisions.map(p => ({
      code: p.lawId, section: p.section, title: p.officialTitle, text: p.content ?? "",
      sourceUrl: p.sourceUrl, retrievedAt: p.retrievedAt ?? new Date(NaN), effectiveDateStart: p.effectiveDateStart,
      ...(p.metadata.incorporatedEvidence === undefined ? {} : { incorporatedEvidence: p.metadata.incorporatedEvidence as TexasIncorporatedEvidence }),
      ...(p.metadata.enactment === undefined ? {} : { enactment: p.metadata.enactment as TexasEnactmentIdentity, enactmentEvidence: p.metadata.enactmentEvidence as TexasEnactmentEvidence }),
    }));
    const rebuilt = charge && buildTexasManifestRecord(charge, documents, manifest.generatedAt);
    if (!rebuilt?.provisions.length || rebuilt.provisions.some((p, i) => {
      const supplied = record.provisions[i];
      return p.sourceKey !== supplied.sourceKey || p.contentHash !== supplied.contentHash ||
        p.supportRole !== supplied.supportRole || p.subdivision !== supplied.subdivision ||
        p.citation !== supplied.citation || (p.metadata.incorporatedEvidence !== undefined && (JSON.stringify(p.metadata.currentnessEvidence) !== JSON.stringify(supplied.metadata.currentnessEvidence) || JSON.stringify(p.metadata.incorporatedEvidence) !== JSON.stringify(supplied.metadata.incorporatedEvidence) || ["elements","grading","penalty"].some(field=>JSON.stringify(p.metadata[field]) !== JSON.stringify(supplied.metadata[field])))) || supplied.hashBasis !== "source_content" || supplied.effectiveDateEnd !== null;
    })) throw new Error(`Incomplete or unreviewed Texas evidence for ${record.chargeId}`);
  }
  const sources = new Map<string, AuthoritySourceSeed>();
  const snapshots: AuthoritySnapshotSeed[] = [];
  const links: AuthorityChargeLinkSeed[] = [];
  for (const record of manifest.catalogRecords) {
    if (TEXAS_BASELINE_HOLD_IDS.has(record.chargeId) && ["retain", "exact_alias_rename"].includes(record.disposition)) throw new Error("Legacy Texas baseline identity requires exact reselection");
    if (record.chargeId === texasHeldHinderingId && ["retain", "exact_alias_rename"].includes(record.disposition)) throw new Error("Legacy Texas hindering identity requires exact reselection");
    if (record.disposition !== "retain" && record.disposition !== "exact_alias_rename") continue;
    for (const provision of record.provisions) {
      const incorporated = texasIncorporatedSource({code: provision.lawId, section: provision.section, enactment: provision.metadata.enactment as TexasEnactmentIdentity | undefined});
      if (incorporated || provision.metadata.incorporatedEvidence !== undefined || provision.lawId.startsWith("USC")) {
        const document = {code: provision.lawId, section: provision.section, title: provision.officialTitle, text: provision.content ?? "", sourceUrl: provision.sourceUrl, retrievedAt: provision.retrievedAt ?? new Date(NaN), effectiveDateStart: provision.effectiveDateStart, enactment: provision.metadata.enactment as TexasEnactmentIdentity | undefined, incorporatedEvidence: provision.metadata.incorporatedEvidence as TexasIncorporatedEvidence};
        validateTexasIncorporatedDocument(document);
        if (provision.sourceKey !== buildTexasSourceKey(document.code,document.section,document.enactment) || provision.citation !== texasIncorporatedCitation(document) || provision.contentHash !== referenceHash(document.text)) throw new Error("Incorporated seed identity mismatch");
      } else if (provision.sourceKey.includes(":enactment:") || provision.metadata.enactment !== undefined || provision.metadata.enactmentEvidence !== undefined) {
        const document = { code: provision.lawId, section: provision.section, title: provision.officialTitle, text: provision.content ?? "", sourceUrl: provision.sourceUrl, retrievedAt: provision.retrievedAt ?? new Date(NaN), effectiveDateStart: provision.effectiveDateStart, enactment: provision.metadata.enactment as TexasEnactmentIdentity, enactmentEvidence: provision.metadata.enactmentEvidence as TexasEnactmentEvidence };
        validateTexasEnactmentDocument(document);
        if (provision.sourceKey !== buildTexasSourceKey(document.code, document.section, document.enactment) || provision.citation !== texasEnactmentReader(document)!.label || provision.contentHash !== referenceHash(document.text)) throw new Error("Texas enactment seed identity mismatch");
      }
      if (!sources.has(provision.sourceKey)) {
        sources.set(provision.sourceKey, {
          sourceKey: provision.sourceKey,
          jurisdiction: incorporated?.jurisdiction ?? "TX",
          publisher: incorporated?.publisher ?? "Texas Legislative Council TCSS",
          sourceType: "statute",
          canonicalUrl: provision.sourceUrl,
          apiIdentifier: provision.metadata.enactment === undefined ? `${provision.lawId}/${provision.section}` : provision.sourceKey,
          accessPolicy: "store_text",
          reuseStatus: "permitted",
          canStoreContent: true,
          lastRetrievedAt: provision.retrievedAt,
          lastCheckedAt: provision.retrievedAt,
          metadata: {
            source: incorporated?.publisher ?? "Texas Legislative Council TCSS static HTML",
            ...(incorporated ? { incorporatedSource: incorporated.key, currentThrough: (provision.metadata.incorporatedEvidence as TexasIncorporatedEvidence).currentThrough } : {}),
            code: provision.lawId,
            section: provision.section,
            ...(provision.metadata.enactment === undefined ? {} : { enactment: provision.metadata.enactment }),
            attorneyReview: "pending",
          },
        });
      }
      snapshots.push({
        sourceKey: provision.sourceKey,
        jurisdiction: incorporated?.jurisdiction ?? "TX",
        citation: provision.citation,
        section: `${provision.lawId}/${provision.section}`,
        officialTitle: provision.officialTitle,
        sourceUrl: provision.sourceUrl,
        content: provision.content,
        contentHash: provision.contentHash,
        hashBasis: provision.hashBasis,
        retrievedAt: provision.retrievedAt,
        manifestImportedAt: manifest.generatedAt,
        effectiveDateStart: provision.effectiveDateStart,
        effectiveDateEnd: provision.effectiveDateEnd,
        status: "current",
        requiresReview: false,
        supersedesSnapshotId: null,
        metadata: provision.metadata,
      });
      links.push({
        chargeId: record.chargeId,
        snapshotKey: provision.sourceKey,
        supportRole: provision.supportRole,
        citation: provision.citation,
        subdivision: provision.subdivision,
      });
    }
  }
  return {
    jurisdiction: "TX",
    sourcePolicy: [...sources.values()].some(s => s.jurisdiction === "US") ? "official_texas_statutes_with_incorporated_olrc_definitions" : TEXAS_SOURCE_POLICY,
    sources: [...sources.values()],
    snapshots,
    links,
    catalogRecords: manifest.catalogRecords,
    selectableChargeIds: manifest.catalogRecords
      .filter((record) => (
        record.disposition === "retain" || record.disposition === "exact_alias_rename"
      ) && record.provisions.length > 0)
      .map((record) => record.chargeId),
    generatedAt: manifest.generatedAt,
  };
}