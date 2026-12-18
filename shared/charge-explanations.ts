import { canOfferCharge } from './guidance-fact-policy';
import { hasSentencingClaim } from './guidance-claims';
import { arizonaAssault, arizonaAssaultPenalty } from './arizona-assault';
import { normalizeJurisdictionCode } from "./guidance-jurisdiction";
import { texasStashHouseCaseSources } from "./texas-stash-house-sources";
import { texasKidnappingCaseSources } from "./texas-kidnapping-sources";
import { isHeldTexasBaseline } from "./texas-baseline-hold";
import { texasHeldThreatId, texasHeldOfficerId, texasHeldFraudIds, texasHeldRoadId, texasHeldDeliveryIds, texasHeldCarryId, texasHeldTheftId, texasReviewedById, texasReviewedRecords, texasReviewedCitation, texasReviewedUrl } from "./texas-reviewed";
import { FLORIDA_LEGACY_REMAINING } from "./florida-legacy-remaining";
import { FLORIDA_LEGACY_SEXUAL } from "./florida-legacy-sexual";
import { FLORIDA_LEGACY_PROPERTY } from "./florida-legacy-property";
import { OHIO_ODOMETER_FRAUD_BATCH, OHIO_ODOMETER_FRAUD_IDS } from "./ohio-odometer-fraud-batch";
import { OHIO_TRANSIT_VENUES_BATCH, OHIO_TRANSIT_VENUES_IDS } from "./ohio-transit-venues-batch";
import { OHIO_LIQUOR_ID_BATCH, OHIO_LIQUOR_ID_IDS } from "./ohio-liquor-id-batch";
import { OHIO_CIVIL_RIGHTS_BATCH, OHIO_CIVIL_RIGHTS_IDS } from "./ohio-civil-rights-batch";
import { OHIO_ANIMAL_PROTECTION_BATCH, OHIO_ANIMAL_PROTECTION_IDS } from "./ohio-animal-protection-batch";
import { OHIO_TOOLS_TRANSACTIONS_BATCH, OHIO_TOOLS_TRANSACTIONS_IDS } from "./ohio-tools-transactions-batch";
import { OHIO_DANGEROUS_DRIVING_BATCH, OHIO_DANGEROUS_DRIVING_IDS } from "./ohio-dangerous-driving-batch";
import { OHIO_CRASH_IDENTITY_BATCH, OHIO_CRASH_IDENTITY_IDS } from "./ohio-crash-identity-batch";
import { OHIO_DRIVING_LICENSE_BATCH, OHIO_DRIVING_LICENSE_IDS } from "./ohio-driving-license-batch";
import { OHIO_GAMBLING_BATCH, OHIO_GAMBLING_IDS } from "./ohio-gambling-batch";
import { OHIO_WEAPONS_LOCATION_BATCH, OHIO_WEAPONS_LOCATION_IDS } from "./ohio-weapons-location-batch";
import { OHIO_DRUG_REMAINDER_BATCH, OHIO_DRUG_REMAINDER_IDS } from "./ohio-drug-remainder-batch";
import { OHIO_DRUG_CONDUCT_BATCH, OHIO_DRUG_CONDUCT_IDS } from "./ohio-drug-conduct-batch";
import { OHIO_COMMERCIAL_SEX_BATCH, OHIO_COMMERCIAL_SEX_IDS } from "./ohio-commercial-sex-batch";
import { OHIO_PRIORITY_GAPS_BATCH, OHIO_PRIORITY_GAPS_IDS } from "./ohio-priority-gaps-batch";
import { OHIO_PRIVACY_BATCH, OHIO_PRIVACY_IDS } from "./ohio-privacy-batch";
import { OHIO_PROTECTION_BATCH, OHIO_PROTECTION_IDS } from "./ohio-protection-batch";
import { OHIO_FAMILY_BATCH, OHIO_FAMILY_IDS } from "./ohio-family-batch";
import { OHIO_PUBLIC_PEACE_BATCH, OHIO_PUBLIC_PEACE_IDS } from "./ohio-public-peace-batch";
import { OHIO_CUSTODY_BATCH, OHIO_CUSTODY_IDS } from "./ohio-custody-batch";
import { OHIO_JUSTICE_BATCH, OHIO_JUSTICE_IDS } from "./ohio-justice-batch";
import { OHIO_BENEFITS_FRAUD_BATCH, OHIO_BENEFITS_FRAUD_IDS } from "./ohio-benefits-fraud-batch";
import { OHIO_THEFT_FRAUD_BATCH, OHIO_THEFT_FRAUD_IDS } from "./ohio-theft-fraud-batch";
import { OHIO_RESIDUAL_BATCH, OHIO_RESIDUAL_IDS } from "./ohio-residual-batch";
import { FLORIDA_PERSONS_BATCH, FLORIDA_PERSONS_IDS } from "./florida-persons-batch";
import { FLORIDA_ROBBERY_BATCH } from "./florida-robbery-batch";
import { FLORIDA_FALSE_REPORTS_BATCH } from "./florida-false-reports-batch";
import { FLORIDA_OBSCENITY_BATCH } from "./florida-obscenity-batch";
import { FLORIDA_COMPUTER_FINANCIAL_BATCH } from "./florida-computer-financial-batch";
import { FLORIDA_FIRE_RIOT_BATCH } from "./florida-fire-riot-batch";
import { FLORIDA_REGULATORY_BATCH } from "./florida-regulatory-batch";
import { FLORIDA_CHILD_RESTRAINT_BATCH } from "./florida-child-restraint-batch";
import { FLORIDA_CHILD_VICTIMS_BATCH } from "./florida-child-victims-batch";
import { FLORIDA_VEHICLE_IDENTIFIERS_BATCH } from "./florida-vehicle-identifiers-batch";
import { FLORIDA_PAYMENT_FRAUD_BATCH } from "./florida-payment-fraud-batch";
import { FLORIDA_PRESCRIPTION_FRAUD_BATCH } from "./florida-prescription-fraud-batch";
import { FLORIDA_THEFT_THRESHOLDS_BATCH } from "./florida-theft-thresholds-batch";
import { FLORIDA_BOATING_BATCH } from "./florida-boating-batch";
import { FLORIDA_PROTECTED_PERSONS_BATCH } from "./florida-protected-persons-batch";
import { FLORIDA_LICENSE_DOCUMENTS_BATCH } from "./florida-license-documents-batch";
import { FLORIDA_PROPERTY_DAMAGE_BATCH } from "./florida-property-damage-batch";
import { FLORIDA_EXPLOITATION_BATCH } from "./florida-exploitation-batch";
import { FLORIDA_FORGED_INSTRUMENTS_BATCH } from "./florida-forged-instruments-batch";
import { FLORIDA_CORRUPTION_BATCH } from "./florida-corruption-batch";
import { FLORIDA_ROAD_RACING_BATCH } from "./florida-road-racing-batch";
import { FLORIDA_COURT_OFFICIALS_BATCH } from "./florida-court-officials-batch";
import { FLORIDA_JUSTICE_BATCH } from "./florida-justice-batch";
import { FLORIDA_CREDIT_CARD_BATCH } from "./florida-credit-card-batch";
import { FLORIDA_RESTRAINT_BATCH } from "./florida-restraint-batch";
import { FLORIDA_CRASH_FLIGHT_BATCH } from "./florida-crash-flight-batch";
import { OHIO_MAJOR_BATCH, OHIO_MAJOR_IDS } from "./ohio-major-batch";
import { CHARGE_EXPLANATION_JURISDICTION_OVERLAY, type JurisdictionChargeDetail } from "./charge-explanation-jurisdiction-overlay";
import { CHARGE_EXPLANATION_TRANSLATIONS } from "./charge-explanations-translations";
import { getScopedCaseGuidance } from "./charge-explanation-case-guidance";
import { getCaliforniaConductSupplement, getCaliforniaExplanationSlug, getCaliforniaAddition, getCaliforniaBatchCorrection, getCaliforniaCanonicalRecord } from "./california-authority";
import { OHIO_MANSLAUGHTER_EXPLANATIONS } from "./ohio-manslaughter-explanations";
import { OHIO_AGGRAVATED_ASSAULT_EXPLANATION } from "./ohio-aggravated-assault";
import { OHIO_FELONIOUS_ASSAULT_EXPLANATION } from "./ohio-felonious-assault";
import { OHIO_CHAPTER_BATCH_EXPLANATIONS } from "./ohio-chapter-batch";
import { OHIO_HAZING_AND_PROTECTION_EXPLANATIONS } from "./ohio-hazing-and-protection";
import { OHIO_PATIENT_CARE_BATCH } from "./ohio-patient-care";
import { OHIO_REVIEWED_BATCH, OHIO_UNTRANSLATED_CORRECTION_IDS } from "./ohio-reviewed-batch";
import { FLORIDA_REVIEWED_BATCH } from "./florida-reviewed-batch";
import { getChargeById, getVerifiedCitation } from "./criminal-charges";

export interface LegalTermExplanation {
  term: string;
  plainMeaning: string;
  example?: string;
}

/** A real, citable statutory source backing an entry's plainSummary/keyTerms/degreeContext.
 *  `jurisdiction` is a state postal code, "federal", or "MPC" (Model Penal Code, used for
 *  doctrinal entries that are uniform-by-design rather than state-specific). */
export interface ChargeExplanationSource {
  citation: string;
  jurisdiction: string;
  url?: string;
}

export interface ChargeExplanation {
  /** Exact catalog identity for source-first entries. When callers provide an
   * ID, lookup must not fall through to another same-name explanation. */
  canonicalChargeId?: string;
  /** Restrict an explanation to this jurisdiction; generic callers skip it. */
  jurisdiction?: string;
  chargePattern: RegExp;
  /** Stable identifier matching the shared/criminal-charge-citations.ts slug convention
   *  (the part after the state prefix, e.g. "ny-murder-in-the-first-degree" -> this slug is
   *  "murder-in-the-first-degree"). Used to join against
   *  shared/charge-explanation-jurisdiction-overlay.ts for per-state detail. */
  slug: string;
  plainSummary: string;
  keyTerms: LegalTermExplanation[];
  degreeContext?: string;
  /** Absent means unverified/not yet sourced. Same convention as
   *  shared/criminal-charges.ts and shared/jurisdiction-procedure-rules.ts. */
  sources?: ChargeExplanationSource[];
  dataConfidence?: 'high' | 'medium' | 'low';
  /** YYYY-MM */
  lastVerified?: string;
  notes?: string;
  /** True for every entry that has not yet been reviewed by a licensed criminal
   *  defense attorney. Distinct from `dataConfidence`, which reflects statutory-
   *  source quality and may be high even when attorney review is still pending.
   *  When true, the UI and PDF both show a visible "not yet attorney-reviewed"
   *  warning. Set to false (or omit) only after a licensed attorney has signed
   *  off and added a review comment to the entry. */
  pendingAttorneyReview?: boolean;
}

export const chargeExplanations: ChargeExplanation[] = [
  ...FLORIDA_REVIEWED_BATCH.explanations,
  ...FLORIDA_PERSONS_BATCH.explanations, ...FLORIDA_ROBBERY_BATCH.explanations, ...FLORIDA_FALSE_REPORTS_BATCH.explanations, ...FLORIDA_OBSCENITY_BATCH.explanations, ...FLORIDA_COMPUTER_FINANCIAL_BATCH.explanations, ...FLORIDA_FIRE_RIOT_BATCH.explanations, ...FLORIDA_REGULATORY_BATCH.explanations, ...FLORIDA_CHILD_RESTRAINT_BATCH.explanations, ...FLORIDA_CHILD_VICTIMS_BATCH.explanations, ...FLORIDA_VEHICLE_IDENTIFIERS_BATCH.explanations, ...FLORIDA_PAYMENT_FRAUD_BATCH.explanations, ...FLORIDA_PRESCRIPTION_FRAUD_BATCH.explanations, ...FLORIDA_THEFT_THRESHOLDS_BATCH.explanations, ...FLORIDA_BOATING_BATCH.explanations, ...FLORIDA_PROTECTED_PERSONS_BATCH.explanations, ...FLORIDA_LICENSE_DOCUMENTS_BATCH.explanations, ...FLORIDA_PROPERTY_DAMAGE_BATCH.explanations, ...FLORIDA_EXPLOITATION_BATCH.explanations, ...FLORIDA_FORGED_INSTRUMENTS_BATCH.explanations, ...FLORIDA_CORRUPTION_BATCH.explanations, ...FLORIDA_ROAD_RACING_BATCH.explanations, ...FLORIDA_COURT_OFFICIALS_BATCH.explanations, ...FLORIDA_JUSTICE_BATCH.explanations, ...FLORIDA_CREDIT_CARD_BATCH.explanations, ...FLORIDA_RESTRAINT_BATCH.explanations, ...FLORIDA_CRASH_FLIGHT_BATCH.explanations,
  ...FLORIDA_LEGACY_PROPERTY.explanations,
  ...FLORIDA_LEGACY_SEXUAL.explanations,
  ...FLORIDA_LEGACY_REMAINING.explanations,
  ...OHIO_CHAPTER_BATCH_EXPLANATIONS,
  ...OHIO_HAZING_AND_PROTECTION_EXPLANATIONS,
  ...OHIO_PATIENT_CARE_BATCH.explanations,
  ...OHIO_REVIEWED_BATCH.explanations,
  ...OHIO_MAJOR_BATCH.explanations,
  ...OHIO_RESIDUAL_BATCH.explanations,
  ...OHIO_THEFT_FRAUD_BATCH.explanations,
  ...OHIO_BENEFITS_FRAUD_BATCH.explanations,
  ...OHIO_JUSTICE_BATCH.explanations,
  ...OHIO_ODOMETER_FRAUD_BATCH.explanations,
  ...OHIO_TRANSIT_VENUES_BATCH.explanations,
  ...OHIO_LIQUOR_ID_BATCH.explanations,
  ...OHIO_CIVIL_RIGHTS_BATCH.explanations,
  ...OHIO_ANIMAL_PROTECTION_BATCH.explanations,
  ...OHIO_TOOLS_TRANSACTIONS_BATCH.explanations,
  ...OHIO_DANGEROUS_DRIVING_BATCH.explanations,
  ...OHIO_CRASH_IDENTITY_BATCH.explanations,
  ...OHIO_DRIVING_LICENSE_BATCH.explanations,
  ...OHIO_GAMBLING_BATCH.explanations,
  ...OHIO_WEAPONS_LOCATION_BATCH.explanations,
  ...OHIO_DRUG_REMAINDER_BATCH.explanations,
  ...OHIO_DRUG_CONDUCT_BATCH.explanations,
  ...OHIO_COMMERCIAL_SEX_BATCH.explanations,
  ...OHIO_PRIORITY_GAPS_BATCH.explanations,
  ...OHIO_PRIVACY_BATCH.explanations,
  ...OHIO_PROTECTION_BATCH.explanations,
  ...OHIO_FAMILY_BATCH.explanations,
  ...OHIO_PUBLIC_PEACE_BATCH.explanations,
  ...OHIO_CUSTODY_BATCH.explanations,
  OHIO_FELONIOUS_ASSAULT_EXPLANATION,
  OHIO_AGGRAVATED_ASSAULT_EXPLANATION,
  ...OHIO_MANSLAUGHTER_EXPLANATIONS,
  {
    chargePattern: /^reckless homicide$/i, slug: "reckless-homicide",
    plainSummary: "Reckless homicide concerns causing a death with the legally required reckless mental state. Recklessness is not the same as negligence or an intent to kill. Match the jurisdiction and statutory citation on the charging document; the exact elements and penalties come from that law.",
    keyTerms: [], pendingAttorneyReview: true,
  },
  {
    chargePattern: /^negligent homicide$/i, slug: "negligent-homicide",
    plainSummary: "Negligent homicide concerns causing a death with the legally required negligent mental state. Not every accidental death meets the offense's requirements. The cited statute may require a particular means of causing harm, so use the exact statutory citation rather than a similar-sounding charge name.",
    keyTerms: [], pendingAttorneyReview: true,
  },
  {
    chargePattern: /^negligent assault$/i, slug: "negligent-assault",
    plainSummary: "Negligent assault concerns causing physical harm with the legally required negligent mental state. The applicable statute determines the required means of harm and protected persons. Do not substitute an intentional or reckless assault charge merely because its name sounds similar.",
    keyTerms: [], pendingAttorneyReview: true,
  },
  {
    chargePattern: /^aggravated murder$/i,
    slug: "aggravated-murder",
    plainSummary: "Aggravated murder is a homicide charge involving circumstances specified by the applicable statute. The exact requirements depend on the jurisdiction and cited provision. Match the statutory citation on your charging document; do not assume this name is interchangeable with first-degree murder.",
    keyTerms: [],
    pendingAttorneyReview: true,
  },
  {
    chargePattern: /^murder$/i,
    slug: "murder",
    plainSummary: "Murder is a homicide charge whose exact requirements depend on the jurisdiction and cited provision. A charge named Murder does not by itself establish a first- or second-degree classification. Use the statutory citation on your charging document to identify the applicable offense and consult defense counsel about its elements and possible penalties.",
    keyTerms: [],
    pendingAttorneyReview: true,
  },
  {
    chargePattern: /murder.*first.*degree|first.*degree.*murder/i,
    slug: "murder-in-the-first-degree",
    plainSummary: "First degree murder is the most serious homicide charge, but what makes a killing 'first degree' is not the same in every state. In many states, including California, Florida, and Virginia, it means the killing was planned ahead of time ('premeditated') or happened during another serious felony like robbery or rape. In New York, first degree murder does not turn on planning at all. It requires an intentional killing plus one of a specific list of aggravating facts, such as killing a police officer or committing a killing for hire. Some states, including Ohio, do not use the term 'first degree murder' at all and call the most serious murder charge 'aggravated murder' instead.",
    keyTerms: [
      {
        term: "Premeditation",
        plainMeaning: "Thinking about and planning the killing beforehand, even if just for a few moments. This is the core test for first degree murder in states like California, Florida, and Virginia.",
        example: "Deciding to harm someone and then going to get a weapon"
      },
      {
        term: "Felony Murder Rule",
        plainMeaning: "In most states, a death that happens during certain serious felonies, like robbery, burglary, or rape, can be charged as first degree murder even without an intent to kill",
        example: "Someone dies during a robbery, even if the robber did not intend to kill them"
      },
      {
        term: "Aggravating Circumstances (New York model)",
        plainMeaning: "In New York, prosecutors do not have to prove planning. They must prove an intentional killing plus one of 13 specific factors listed in the statute",
        example: "Killing a police officer who is performing official duties, or killing more than one person in the same incident"
      }
    ],
    degreeContext: "Because the definition varies so much by state, whether a killing counts as 'first degree' depends entirely on which state's law applies. In California (Cal. Penal Code § 189), Florida (Fla. Stat. § 782.04(1)), and Virginia (Va. Code § 18.2-32), first degree murder generally requires premeditation or that the killing happened during a listed felony. New York (N.Y. Penal Law § 125.27) instead requires an intentional killing plus a specific aggravating factor from a set list. Ohio (Ohio Rev. Code § 2903.01) does not use 'first degree' at all. It calls the equivalent charge 'aggravated murder.' Given this variation, confirm the exact standard for your state with your attorney.",
    sources: [
      { citation: "Cal. Penal Code § 189", jurisdiction: "CA", url: "https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=PEN&sectionNum=189." },
      { citation: "N.Y. Penal Law § 125.27", jurisdiction: "NY", url: "https://www.nysenate.gov/legislation/laws/PEN/125.27" },
      { citation: "Fla. Stat. § 782.04(1)", jurisdiction: "FL", url: "https://www.flsenate.gov/Laws/Statutes/2024/782.04" },
      { citation: "Va. Code Ann. § 18.2-32", jurisdiction: "VA", url: "https://law.lis.virginia.gov/vacode/18.2-32/" },
      { citation: "Ohio Rev. Code Ann. § 2903.01", jurisdiction: "OH", url: "https://codes.ohio.gov/ohio-revised-code/section-2903.01" },
      { citation: "Tex. Penal Code § 19.03 (capital murder)", jurisdiction: "TX", url: "https://tcss.legis.texas.gov/resources/PE/htm/PE.19.htm" },
      { citation: "18 Pa.C.S. § 2502(a)", jurisdiction: "PA", url: "https://codes.findlaw.com/pa/title-18-pacsa-crimes-and-offenses/pa-csa-sect-18-2502/" },
      { citation: "Mich. Comp. Laws § 750.316", jurisdiction: "MI", url: "https://codes.findlaw.com/mi/chapter-750-michigan-penal-code/mi-comp-laws-750-316/" },
      { citation: "Wash. Rev. Code § 9A.32.030", jurisdiction: "WA", url: "https://app.leg.wa.gov/rcw/default.aspx?cite=9A.32.030" },
      { citation: "Mass. Gen. Laws ch. 265, § 1", jurisdiction: "MA", url: "https://malegislature.gov/Laws/GeneralLaws/PartIV/TitleI/Chapter265/Section1" },
      { citation: "Tenn. Code Ann. § 39-13-202", jurisdiction: "TN", url: "https://codes.findlaw.com/tn/title-39-criminal-offenses/tn-code-sect-39-13-202/" },
      { citation: "Ind. Code § 35-42-1-1", jurisdiction: "IN", url: "https://codes.findlaw.com/in/title-35-criminal-law-and-procedure/in-code-sect-35-42-1-1/" },
      { citation: "Mo. Rev. Stat. § 565.020", jurisdiction: "MO", url: "https://revisor.mo.gov/main/OneSection.aspx?section=565.020" },
      { citation: "Md. Code Ann., Crim. Law § 2-201", jurisdiction: "MD", url: "https://codes.findlaw.com/md/criminal-law/md-code-crim-law-sect-2-201/" },
      { citation: "Wis. Stat. § 940.01", jurisdiction: "WI", url: "https://docs.legis.wisconsin.gov/statutes/statutes/940/i/01" },
      { citation: "Colo. Rev. Stat. § 18-3-102", jurisdiction: "CO", url: "https://static.openlaws.us/laws/co/stat/title_18/article_3/part_1/section_18_3_102" },
      { citation: "Minn. Stat. § 609.185", jurisdiction: "MN", url: "https://www.revisor.mn.gov/statutes/cite/609.185" },
      { citation: "S.C. Code Ann. § 16-3-10", jurisdiction: "SC", url: "https://www.scstatehouse.gov/code/t16c003.php" },
      { citation: "Ala. Code § 13A-6-2", jurisdiction: "AL", url: "https://codes.findlaw.com/al/title-13a-criminal-code/al-code-sect-13a-6-2/" },
      { citation: "La. Rev. Stat. § 14:30", jurisdiction: "LA", url: "https://codes.findlaw.com/la/revised-statutes/la-rev-stat-tit-14-sect-30/" },
      { citation: "Ky. Rev. Stat. Ann. § 507.020", jurisdiction: "KY", url: "https://codes.findlaw.com/ky/title-l-kentucky-penal-code/ky-rev-st-sect-507-020.html" },
      { citation: "Or. Rev. Stat. § 163.107", jurisdiction: "OR", url: "https://www.oregonlegislature.gov/bills_laws/ors/ors163.html" },
      { citation: "Okla. Stat. tit. 21, § 701.7", jurisdiction: "OK", url: "https://law.justia.com/codes/oklahoma/title-21/section-21-701-7/" },
      { citation: "Conn. Gen. Stat. § 53a-54a", jurisdiction: "CT", url: "https://codes.findlaw.com/ct/title-53a-penal-code/ct-gen-st-sect-53a-54a.html" },
      { citation: "Utah Code Ann. § 76-5-202", jurisdiction: "UT", url: "https://codes.findlaw.com/ut/title-76-utah-criminal-code/ut-code-sect-76-5-202.html" },
      { citation: "Nev. Rev. Stat. § 200.030 (degrees); § 200.010 (murder defined)", jurisdiction: "NV", url: "https://www.leg.state.nv.us/nrs/NRS-200.html" },
      { citation: "Iowa Code § 707.2", jurisdiction: "IA", url: "https://law.justia.com/codes/iowa/title-xvi/chapter-707/section-707-2/" },
      { citation: "Ark. Code Ann. § 5-10-102", jurisdiction: "AR", url: "https://law.justia.com/codes/arkansas/2017/title-5/subtitle-2/chapter-10/section-5-10-102/" },
      { citation: "Miss. Code Ann. § 97-3-19(1)(a)", jurisdiction: "MS", url: "https://law.justia.com/codes/mississippi/title-97/chapter-3/section-97-3-19/" },
      { citation: "Kan. Stat. Ann. § 21-5402", jurisdiction: "KS", url: "https://law.justia.com/codes/kansas/2017/chapter-21/article-54/section-21-5402/" },
      { citation: "N.M. Stat. Ann. § 30-2-1(A)", jurisdiction: "NM", url: "https://law.justia.com/codes/new-mexico/2017/chapter-30/article-2/section-30-2-1/" },
      { citation: "33 L.P.R.A. § 5142 (Código Penal Art. 93)", jurisdiction: "PR", url: "https://law.justia.com/codes/puerto-rico/2018/titulo-33/subtitulo-7/parte-i/capitulo-330/subcapitulo-i/5142/" },
      { citation: "Neb. Rev. Stat. § 28-303", jurisdiction: "NE", url: "https://nebraskalegislature.gov/laws/statutes.php?statute=28-303" },
      { citation: "Idaho Code § 18-4003", jurisdiction: "ID", url: "https://legislature.idaho.gov/statutesrules/idstat/Title18/T18CH40/SECT18-4003/" },
      { citation: "W. Va. Code § 61-2-1", jurisdiction: "WV", url: "https://code.wvlegislature.gov/61-2-1/" },
      { citation: "Haw. Rev. Stat. § 707-701", jurisdiction: "HI", url: "https://law.justia.com/codes/hawaii/title-37/chapter-707/section-707-701/" },
      { citation: "N.H. Rev. Stat. Ann. § 630:1-a", jurisdiction: "NH", url: "https://law.justia.com/codes/new-hampshire/2022/title-lxii/title-630/section-630-1-a/" },
      { citation: "17-A M.R.S. § 201", jurisdiction: "ME", url: "https://legislature.maine.gov/statutes/17-A/title17-Asec201.html" },
      { citation: "Mont. Code Ann. § 45-5-102 (deliberate homicide)", jurisdiction: "MT", url: "https://mca.legmt.gov/bills/mca/title_0450/chapter_0050/part_0010/section_0020/0450-0050-0010-0020.html" },
      { citation: "R.I. Gen. Laws § 11-23-1", jurisdiction: "RI", url: "http://webserver.rilegislature.gov/Statutes/TITLE11/11-23/11-23-1.HTM" },
      { citation: "Del. Code Ann. tit. 11, § 636", jurisdiction: "DE", url: "https://delcode.delaware.gov/title11/c005/sc02/index.html" },
      { citation: "N.D. Cent. Code § 12.1-16-01(1)", jurisdiction: "ND", url: "https://www.ndlegis.gov/cencode/t12-1c16.pdf" },
      { citation: "13 V.S.A. § 2301", jurisdiction: "VT", url: "https://codes.findlaw.com/vt/title-13-crimes-and-criminal-procedure/vt-st-tit-13-sect-2301/" },
      { citation: "D.C. Code § 22-2101", jurisdiction: "DC", url: "https://code.dccouncil.gov/us/dc/council/code/sections/22-2101" },
      { citation: "Wyo. Stat. § 6-2-101", jurisdiction: "WY", url: "https://www.wyoleg.gov/statutes/compress/title06.pdf" }
    ],
    dataConfidence: "medium",
    lastVerified: "2026-08",
    notes: "Verified against the original 10 anchor jurisdictions (CA, NY, FL, VA, OH, IL, GA, NC, NJ, AZ) plus TX, PA, MI, WA, MA, TN, IN, MO, MD, WI, CO, MN, and SC. NY and OH use structurally different tests than the premeditation/felony-murder model used in CA/FL/VA/NC/AZ. NJ does not grade murder into degrees at all; GA has no general second-degree category; TX does not use 'first degree' terminology and calls its top charge capital murder. PA's first degree test is unusually simple: any intentional killing, with no premeditation language or felony list in the statute itself. MI combines premeditation and felony murder into the same first-degree tier. WA limits first-degree felony murder to an enumerated list of felonies, unlike a death during any other felony, which is second degree there. MA uses a single statute for both degrees and explicitly assigns the degree-finding job to the jury. TN's felony-murder qualifying list unusually includes plain theft, not just robbery or burglary. IN and SC both go furthest of any states surveyed: neither has a degree split at all, just one murder offense (SC's is 'the killing of any person with malice aforethought'). MO's first degree murder is purely deliberation-based, with the felony murder rule living entirely in second degree instead. MD's first degree murder folds felony murder in directly and even extends to solicitation or conspiracy to commit first degree murder when a death results. WI's first-degree statute is intent-only, with what other states call voluntary manslaughter handled as an affirmative defense that downgrades the charge to second degree rather than a separate offense. CO's felony murder rule also lives in second degree rather than first, and its first-degree list includes two genuinely unusual paths: procuring an innocent person's execution through perjury, and 'universal malice' extreme indifference to human life generally. MN's first-degree list includes a genuinely distinct path not seen this way elsewhere: killing through a documented pattern of prior domestic abuse against the same victim or a family member. SC's felony murder rule is structurally unlike any other state surveyed: rather than a charge or degree, it is one of 12 statutory aggravating circumstances used only at capital sentencing. Alabama joins Indiana and South Carolina in having no degree split for murder, but unlike South Carolina, its felony murder path is a fully chargeable subsection of the same murder statute rather than a sentencing-only aggravator. Louisiana's first degree murder statute has the longest aggravating-circumstance list of any state surveyed, 12 separate paths including killing a taxicab driver on duty and a prior killing with the same specific intent, on top of its felony murder list. Kentucky joins Indiana, South Carolina, and Alabama in having no degree split for murder, but is genuinely distinct from all three: Kentucky is one of only a handful of states that has fully abolished the felony murder rule by statute, so a death during another felony does not automatically become murder there. Oregon is the only state surveyed with a rare three-tier homicide structure: 'aggravated murder' (the only capital-eligible tier) sits above 'murder in the first degree,' which is not its own standalone definition but simply second degree murder elevated by aggravating circumstances like a paid killing or multiple victims in one episode. Oklahoma's first degree murder is explicitly labeled 'Class Y,' the new top felony tier created statewide by the Oklahoma Sentencing Modernization Act, effective January 1, 2026, confirmed directly in the current statute text. Connecticut also has no true degree split: its base 'murder' statute is mapped here as the closest general equivalent, with extreme emotional disturbance as an affirmative defense reducing the charge to first degree manslaughter; unusually, Connecticut's actual 'second degree'-labeled citation in the project's underlying database points to a MORE serious elevated tier ('murder with special circumstances'), not a lesser one, an inversion flagged and corrected in this pass rather than followed blindly. Utah's top tier is also called 'aggravated murder,' not 'first degree,' the same naming pattern as Ohio and Oregon, with an unusually long aggravating-factor list including killing two or more people in one episode and witness intimidation. Nevada keeps genuine numbered degrees, with first degree covering killing by poison, lying in wait, or torture, willful and premeditated killing, felony murder, and a distinctive school-property path covering killings that create a substantial risk to multiple people on campus. Iowa also keeps genuine numbered degrees, and its felony murder rule is tied to a single defined statutory term, 'forcible felony,' rather than a list spelled out directly in the murder statute itself. Arkansas has a rare three-tier homicide structure of its own: 'capital murder' (the only death-eligible tier, requiring one of about 10 aggravating circumstances) sits above murder in the first degree, which holds Arkansas's general felony murder rule, broader than capital murder's own narrower violent-felony list. Mississippi's felony murder rule is genuinely inverted from the pattern used in most states surveyed: felony murder during rape, kidnapping, burglary, arson, robbery, sexual battery, or felonious child abuse specifically escalates to capital murder instead, so first degree murder's felony-murder path applies only to felonies NOT on that violent-felony list. Kansas folds premeditated killing and felony murder into the same single statute as two alternative ways of proving the same crime, rather than a degree split within the offense. New Mexico also folds premeditated killing, felony murder (during ANY felony, not an enumerated list), and depraved-mind killing into a single statute, with all three paths leading to the same capital felony classification. Puerto Rico folds its felony-murder rule directly into first degree murder (asesinato en primer grado), the same structural choice as Michigan, Massachusetts, Tennessee, Indiana, Minnesota, Alabama, and Maryland, via an enumerated felony list rather than an open-ended 'any felony' rule; unusually for a U.S. jurisdiction, it sentences by a fixed determinate term (99 years) rather than an indeterminate range or life sentence, a civil-law-influenced departure from every other jurisdiction surveyed. Nebraska's felony-murder list is folded directly into first degree murder and is one of the few surveyed to include hijacking of a public or private means of transportation alongside the more common sexual assault, arson, robbery, kidnapping, and burglary paths; whether a conviction is punished as a Class I or Class IA felony is set by a separate aggravating-circumstances sentencing procedure rather than the murder statute itself. Idaho's felony-murder rule is folded into first degree murder via a list distinctive for including aggravated battery on a child under 12, mayhem, terrorism, and use of a weapon of mass destruction alongside the more common arson/rape/robbery/burglary/kidnapping paths; first degree also uniquely covers killing an official known to be acting in that capacity, a second murder by someone already convicted of murder, and murders committed by an incarcerated person, none of which are framed as felony-murder paths elsewhere. West Virginia's felony-murder list is folded into first degree murder and is the only one surveyed so far to include felony manufacturing or delivery of a controlled substance; it also separately lists breaking and entering alongside burglary as its own qualifying felony. Hawaii uses no premeditation or felony-murder test at all for first degree murder; instead it lists specific circumstances (killing more than one person, killing a law enforcement officer/judge/prosecutor on official duty, killing a known witness, or a murder for hire), a purely circumstance-based rather than mental-state-based top tier. New Hampshire's first degree murder covers purposeful killing or knowing killing during felonious sexual assault, armed robbery or burglary, or arson, plus a distinct path for killing a U.S. President, governor, or member of Congress with knowledge of their position. Maine has no degree split for murder at all, joining Indiana, South Carolina, Alabama, and Kentucky; its single 'Murder' statute covers intentional/knowing killing, depraved-indifference killing, or intentionally/knowingly causing another to commit suicide by force, duress, or deception. Montana has no degree split for murder at all, joining Indiana, South Carolina, Alabama, Kentucky, and Maine; its single 'deliberate homicide' offense covers purposeful/knowing killing, a broad felony-murder list, and knowingly causing a fetus's death. Rhode Island's felony-murder list separately lists 'breaking and entering' alongside 'burglary' and includes felony drug manufacture/sale/delivery as its own predicate, the same pattern West Virginia uses, on top of the more typical arson, rape, robbery, and kidnapping paths. Delaware keeps two entirely separate, dedicated child-abuse-murder statutes (§§633-634) outside its general first/second degree murder statutes, a fourth homicide tier not folded into the numbered-degree structure at all. North Dakota's felony-murder rule includes a codified accomplice-liability affirmative defense: an unarmed participant who didn't commit the homicidal act and reasonably believed no other participant was armed or intended violence is not guilty of murder, an explicit Enmund/Tison-style limitation written directly into the statute. Vermont defines both first and second degree murder in the very same statutory section rather than separate statutes; first degree covers poison, lying in wait, premeditation, or an enumerated felony-murder list (arson, sexual assault, aggravated sexual assault, kidnapping, robbery, or burglary). DC's felony-murder rule is folded directly into first degree murder itself via an enumerated felony list (arson, sexual abuse offenses, cruelty to children, mayhem, robbery, kidnapping, armed housebreaking, controlled-substance felonies), the same top tier as premeditated or poison killings, and its sentence floor is unusually high: not less than 30 years up to life without release, with a defendant under 18 categorically barred from that maximum. Wyoming's felony-murder rule is folded directly into first degree murder itself via an enumerated felony list that unusually includes both escape and resisting arrest alongside the more common sexual assault/arson/robbery/burglary/kidnapping paths, the same top tier as a premeditated killing; a defendant under 18 can only receive life imprisonment, never death or life without parole. Expansion to the remaining 2 jurisdictions is ongoing.",
  },
  {
    chargePattern: /murder.*second.*degree|second.*degree.*murder/i,
    slug: "murder-in-the-second-degree",
    plainSummary: "Second degree murder means the prosecutor believes you killed someone intentionally but without planning it beforehand, or that you acted with such extreme recklessness toward human life that the law treats it the same as an intentional killing. In most states this is the 'default' murder charge: a killing that is not premeditated and does not fit the specific list of factors that make a killing first degree. Some states, including Ohio, do not use 'degrees' at all. Ohio's equivalent charge is simply called 'murder,' distinct from the more serious 'aggravated murder.'",
    keyTerms: [
      {
        term: "Intent to Kill",
        plainMeaning: "Meaning to cause someone's death at the time you acted",
        example: "Grabbing a weapon during a heated argument"
      },
      {
        term: "Depraved Indifference",
        plainMeaning: "Acting so recklessly that you showed you didn't care if someone died. Some states describe this as a 'depraved mind' or 'depraved heart' standard",
        example: "Firing a gun into a crowd without aiming at anyone specific"
      },
      {
        term: "Felony Murder (Second Degree)",
        plainMeaning: "In several states, a death that happens during certain felonies can be charged as second degree murder rather than first, depending on which felony was involved",
        example: "A death that happens during a robbery, charged as second degree because the underlying felony is not on that state's first degree list"
      }
    ],
    degreeContext: "Unlike first degree murder, second degree generally does not require planning. It requires either intent to kill in the moment, or recklessness so extreme the law treats it as equivalent to intent. Ohio does not use 'second degree' at all: its version of this charge is called 'murder,' separate from the more serious 'aggravated murder.'",
    sources: [
      { citation: "Cal. Penal Code § 187(a)", jurisdiction: "CA", url: "https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=PEN&sectionNum=187." },
      { citation: "N.Y. Penal Law § 125.25", jurisdiction: "NY", url: "https://www.nysenate.gov/legislation/laws/PEN/125.25" },
      { citation: "Fla. Stat. § 782.04(2)", jurisdiction: "FL", url: "https://www.flsenate.gov/Laws/Statutes/2024/782.04" },
      { citation: "Va. Code Ann. § 18.2-32", jurisdiction: "VA", url: "https://law.lis.virginia.gov/vacode/18.2-32/" },
      { citation: "Ohio Rev. Code Ann. § 2903.02", jurisdiction: "OH", url: "https://codes.ohio.gov/ohio-revised-code/section-2903.02" },
      { citation: "Tex. Penal Code § 19.02", jurisdiction: "TX", url: "https://tcss.legis.texas.gov/resources/PE/htm/PE.19.htm" },
      { citation: "18 Pa.C.S. § 2502(b)", jurisdiction: "PA", url: "https://codes.findlaw.com/pa/title-18-pacsa-crimes-and-offenses/pa-csa-sect-18-2502/" },
      { citation: "Mich. Comp. Laws § 750.317", jurisdiction: "MI", url: "https://codes.findlaw.com/mi/chapter-750-michigan-penal-code/mi-comp-laws-750-317/" },
      { citation: "Wash. Rev. Code § 9A.32.050", jurisdiction: "WA", url: "https://app.leg.wa.gov/rcw/default.aspx?cite=9A.32.050" },
      { citation: "Mass. Gen. Laws ch. 265, § 1", jurisdiction: "MA", url: "https://malegislature.gov/Laws/GeneralLaws/PartIV/TitleI/Chapter265/Section1" },
      { citation: "Tenn. Code Ann. § 39-13-210", jurisdiction: "TN", url: "https://codes.findlaw.com/tn/title-39-criminal-offenses/tn-code-sect-39-13-210/" },
      { citation: "Ind. Code § 35-42-1-1", jurisdiction: "IN", url: "https://codes.findlaw.com/in/title-35-criminal-law-and-procedure/in-code-sect-35-42-1-1/" },
      { citation: "Mo. Rev. Stat. § 565.021", jurisdiction: "MO", url: "https://revisor.mo.gov/main/OneSection.aspx?section=565.021" },
      { citation: "Md. Code Ann., Crim. Law § 2-204", jurisdiction: "MD", url: "https://codes.findlaw.com/md/criminal-law/md-code-crim-law-sect-2-204/" },
      { citation: "Wis. Stat. § 940.05", jurisdiction: "WI", url: "https://docs.legis.wisconsin.gov/statutes/statutes/940/i/05" },
      { citation: "Colo. Rev. Stat. § 18-3-103", jurisdiction: "CO", url: "https://static.openlaws.us/laws/co/stat/title_18/article_3/part_1/section_18_3_103" },
      { citation: "Minn. Stat. § 609.19", jurisdiction: "MN", url: "https://www.revisor.mn.gov/statutes/cite/609.19" },
      { citation: "S.C. Code Ann. § 16-3-10", jurisdiction: "SC", url: "https://www.scstatehouse.gov/code/t16c003.php" },
      { citation: "Ala. Code § 13A-6-2", jurisdiction: "AL", url: "https://codes.findlaw.com/al/title-13a-criminal-code/al-code-sect-13a-6-2/" },
      { citation: "La. Rev. Stat. § 14:30.1", jurisdiction: "LA", url: "https://codes.findlaw.com/la/revised-statutes/la-rev-stat-tit-14-sect-30-1/" },
      { citation: "Ky. Rev. Stat. Ann. § 507.020", jurisdiction: "KY", url: "https://codes.findlaw.com/ky/title-l-kentucky-penal-code/ky-rev-st-sect-507-020.html" },
      { citation: "Or. Rev. Stat. § 163.115", jurisdiction: "OR", url: "https://www.oregonlegislature.gov/bills_laws/ors/ors163.html" },
      { citation: "Okla. Stat. tit. 21, § 701.8", jurisdiction: "OK", url: "https://law.justia.com/codes/oklahoma/title-21/section-21-701-8/" },
      { citation: "Conn. Gen. Stat. § 53a-54a", jurisdiction: "CT", url: "https://codes.findlaw.com/ct/title-53a-penal-code/ct-gen-st-sect-53a-54a.html" },
      { citation: "Utah Code Ann. § 76-5-203", jurisdiction: "UT", url: "https://codes.findlaw.com/ut/title-76-utah-criminal-code/ut-code-sect-76-5-203.html" },
      { citation: "Nev. Rev. Stat. § 200.030 (degrees); § 200.010 (murder defined)", jurisdiction: "NV", url: "https://www.leg.state.nv.us/nrs/NRS-200.html" },
      { citation: "Iowa Code § 707.3", jurisdiction: "IA", url: "https://law.justia.com/codes/iowa/title-xvi/chapter-707/section-707-3/" },
      { citation: "Ark. Code Ann. § 5-10-103", jurisdiction: "AR", url: "https://law.justia.com/codes/arkansas/title-5/subtitle-2/chapter-10/section-5-10-103/" },
      { citation: "Miss. Code Ann. § 97-3-19(1)(b)", jurisdiction: "MS", url: "https://law.justia.com/codes/mississippi/title-97/chapter-3/section-97-3-19/" },
      { citation: "Kan. Stat. Ann. § 21-5403", jurisdiction: "KS", url: "https://law.justia.com/codes/kansas/2015/chapter-21/article-54/section-21-5403/" },
      { citation: "N.M. Stat. Ann. § 30-2-1(B)", jurisdiction: "NM", url: "https://law.justia.com/codes/new-mexico/2017/chapter-30/article-2/section-30-2-1/" },
      { citation: "33 L.P.R.A. § 5142 (Código Penal Art. 93)", jurisdiction: "PR", url: "https://law.justia.com/codes/puerto-rico/2018/titulo-33/subtitulo-7/parte-i/capitulo-330/subcapitulo-i/5142/" },
      { citation: "Neb. Rev. Stat. § 28-304", jurisdiction: "NE", url: "https://nebraskalegislature.gov/laws/statutes.php?statute=28-304" },
      { citation: "Idaho Code § 18-4003(g)", jurisdiction: "ID", url: "https://legislature.idaho.gov/statutesrules/idstat/Title18/T18CH40/SECT18-4003/" },
      { citation: "W. Va. Code § 61-2-1", jurisdiction: "WV", url: "https://code.wvlegislature.gov/61-2-1/" },
      { citation: "Haw. Rev. Stat. § 707-701.5", jurisdiction: "HI", url: "https://law.justia.com/codes/hawaii/title-37/chapter-707/section-707-701-5/" },
      { citation: "N.H. Rev. Stat. Ann. § 630:1-b", jurisdiction: "NH", url: "https://law.justia.com/codes/new-hampshire/2022/title-lxii/title-630/" },
      { citation: "17-A M.R.S. § 201", jurisdiction: "ME", url: "https://legislature.maine.gov/statutes/17-A/title17-Asec201.html" },
      { citation: "Mont. Code Ann. § 45-5-102 (deliberate homicide)", jurisdiction: "MT", url: "https://mca.legmt.gov/bills/mca/title_0450/chapter_0050/part_0010/section_0020/0450-0050-0010-0020.html" },
      { citation: "R.I. Gen. Laws § 11-23-1", jurisdiction: "RI", url: "http://webserver.rilegislature.gov/Statutes/TITLE11/11-23/11-23-1.HTM" },
      { citation: "Del. Code Ann. tit. 11, § 635", jurisdiction: "DE", url: "https://delcode.delaware.gov/title11/c005/sc02/index.html" },
      { citation: "N.D. Cent. Code § 12.1-16-01(2)", jurisdiction: "ND", url: "https://www.ndlegis.gov/cencode/t12-1c16.pdf" },
      { citation: "13 V.S.A. § 2301", jurisdiction: "VT", url: "https://codes.findlaw.com/vt/title-13-crimes-and-criminal-procedure/vt-st-tit-13-sect-2301/" },
      { citation: "D.C. Code § 22-2103", jurisdiction: "DC", url: "https://code.dccouncil.gov/us/dc/council/code/sections/22-2103" },
      { citation: "Wyo. Stat. § 6-2-104", jurisdiction: "WY", url: "https://www.wyoleg.gov/statutes/compress/title06.pdf" }
    ],
    dataConfidence: "medium",
    lastVerified: "2026-08",
    notes: "Verified against the original 10 anchor jurisdictions (CA, NY, FL, VA, OH, IL, GA, NC, NJ, AZ) plus TX, PA, MI, WA, MA, TN, IN, MO, MD, WI, CO, MN, and SC. TX does not have a separate second-degree murder statute; it is a punishment-stage reduction within the same murder statute. PA's second degree murder IS its felony murder rule and nothing else. MI's second degree is a pure catch-all for murder that isn't first degree. WA's second degree includes a broad felony-murder path covering any felony not on first degree's enumerated list. MA's is also a pure catch-all, same statute as first degree. TN's second degree adds overdose-death provisions: a death from unlawfully distributing certain drugs is charged as second degree murder. IN, SC, and AL have no second degree murder at all; all three citations point to the same single murder statute as first degree. MO's second degree also holds its felony murder rule, applying broadly to any felony rather than an enumerated list. MD's second degree is also a pure catch-all, but unlike most states caps the sentence at 40 years rather than allowing life. WI's second degree requires the same intent-to-kill conduct as first degree; the only difference is whether the state can disprove a mitigating circumstance. CO's second degree also holds the state's felony murder rule; unusually, sudden heat of passion here lowers the felony class of second degree murder itself rather than reducing the charge to manslaughter. MN's second degree covers intentional killing without premeditation, felony murder outside the first-degree list, and an unusual path: intentional bodily harm death while subject to a protective order against the victim. Louisiana's underlying citation database had flagged its second degree murder citation 'needs_review'; that flag was independently checked during this pass and found incorrect, the statute is current and correctly cited, joining Maryland's and Alabama's earlier false-flag findings. Kentucky also has no second degree murder at all; its citation points to the same single murder statute as first degree. Oregon's second degree murder is its base homicide tier and, unusually, the one that actually contains the felony murder rule rather than first degree. Oklahoma's second degree murder covers depraved-mind reckless killing and, like Texas and Louisiana, also holds half of its own felony murder rule: a death during any felony not on first degree's enumerated list. Connecticut has no second degree murder either; its citation points to the same base murder statute as first degree. Connecticut does have a separately named, genuinely more serious tier ('murder with special circumstances,' an eight-factor list including killing a police officer or a victim under 16), but it functions as an aggravated tier on top of base murder, not a second-degree offense, so it is deliberately not mapped to this slug despite what the numbering convention elsewhere might suggest. Utah's base 'murder' tier is mapped here since, unlike Connecticut, Utah's own citation numbering runs in the expected direction; its felony-murder predicate list is unusually long at 24 separate offenses. Nevada's second degree is a pure catch-all: any unlawful killing with malice that doesn't meet one of first degree's specific enumerated paths. Iowa's second degree is also a pure catch-all, notable for an unusually high maximum among its own Class B felonies: while most Iowa Class B felonies cap at 25 years, second degree murder specifically carries up to 50. Arkansas's second degree covers extreme-indifference knowing killing, or causing death while purposely intending only serious injury rather than death itself. Mississippi's second degree uses the classic 'depraved heart' formulation: an act imminently dangerous to others, evincing a depraved heart regardless of human life, without design to kill a particular person. Kansas's second degree is a catch-all for murder that doesn't meet first degree's premeditation-or-inherently-dangerous-felony test. New Mexico's second degree is explicitly labeled a lesser included offense of first degree murder in the statute's own text, and carries a distinctive sentencing classification, 'second degree felony resulting in the death of a human being,' a more severe category than an ordinary second degree felony. Puerto Rico's second degree murder (50 years fixed) is framed as a reckless killing rather than an intent-minus-premeditation catch-all; the purposeful heat-of-passion killing that most states handle as either murder or voluntary manslaughter is instead its own separate 'asesinato atenuado' statute (15 years fixed), mapped to the manslaughter category below rather than here. Nebraska's second degree murder is a clean catch-all: an intentional killing without premeditation, Class IB felony, one tier below first degree's Class I/IA classification. Idaho's second degree murder is a pure catch-all, 'all other kinds of murder are of the second degree,' with no separate statutory definition of its own. West Virginia's second degree murder is a pure catch-all, 'all other murder,' punished by a 10-to-40-year definite term rather than first degree's fixed life sentence. Hawaii's second degree murder is a pure catch-all: intentionally or knowingly causing another's death for any circumstance not on first degree's specific list. New Hampshire's felony-murder rule is codified within second degree murder rather than first, the same structural placement Washington, Missouri, and Oregon use. Maine has no second degree murder tier; the same single 'Murder' statute cited for first degree above is the only murder offense in its code. Montana has no second degree murder tier; the same single 'deliberate homicide' statute cited for first degree above is the only murder-equivalent offense in its code. Rhode Island's second degree murder is a pure catch-all, 'any other murder,' and its own statute explicitly lets the jury find either degree or a lesser included offense even when only one degree is charged. Delaware's second degree murder carries the same Class A felony classification as first degree, unlike most states where the degree label tracks a genuinely lower penalty tier. North Dakota's second degree murder is structurally distinctive: rather than a separate, less culpable killing, it's the SAME conduct that would be Class AA (first degree) murder, mitigated specifically because it occurred under extreme emotional disturbance with a reasonable excuse, functioning as the heat-of-passion path most states instead handle as manslaughter. Vermont's second degree murder is a pure catch-all, 'all other kinds of murder,' defined in the same section as first degree. DC's second degree murder is a clean malice-aforethought catch-all, but its penalty structure is notably narrow compared to most states surveyed: up to life, generally capped at 40 years absent specific statutory circumstances, only a 10-year gap below first degree's 30-year floor. Wyoming's second degree murder is a clean malice-without-premeditation catch-all, with a notably narrow sentencing gap below first degree: not less than 20 years or during life, only a 10-year floor difference from first degree's own severe minimum. Expansion to the remaining 2 jurisdictions is ongoing.",
  },
  {
    chargePattern: /felony.*murder/i,
    slug: "felony-murder",
    plainSummary: "Felony murder means someone died while you were committing another serious crime, even if you didn't intend for anyone to die. The law treats this as murder because the death happened during your crime. Which felonies count, how the charge is graded, and who can be held liable (only the actual killer, or anyone involved in the underlying crime) varies significantly by state.",
    keyTerms: [
      {
        term: "Underlying Felony",
        plainMeaning: "The other serious crime you were committing when the death occurred. States differ on which felonies qualify",
        example: "Robbery, burglary, arson, kidnapping, or sexual assault"
      },
      {
        term: "Liability Limits",
        plainMeaning: "Some states, including California since a 2018 reform, only allow a felony murder charge against the actual killer, someone who aided with intent to kill, or a major participant who acted with reckless indifference to human life, not every person involved in the underlying crime",
        example: "A getaway driver who did not know a codefendant would use deadly force may not qualify for felony murder liability in a reform state"
      }
    ],
    degreeContext: "Felony murder does not require intent to kill. In most states the intent to commit the underlying felony is enough for a murder charge, but the degree assigned varies: it is typically first degree in states like California, New York, and Florida, but is classified as second degree murder in Virginia. Some states have also narrowed who can be charged, limiting liability to the actual killer or a major, reckless participant rather than every accomplice.",
    sources: [
      { citation: "Cal. Penal Code § 189", jurisdiction: "CA", url: "https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=PEN&sectionNum=189." },
      { citation: "N.Y. Penal Law § 125.25(3)", jurisdiction: "NY", url: "https://www.nysenate.gov/legislation/laws/PEN/125.25" },
      { citation: "Fla. Stat. § 782.04(1)(a)", jurisdiction: "FL", url: "https://www.flsenate.gov/Laws/Statutes/2024/782.04" },
      { citation: "Va. Code Ann. § 18.2-33", jurisdiction: "VA", url: "https://law.lis.virginia.gov/vacode/18.2-33/" },
      { citation: "Ohio Rev. Code Ann. § 2903.02", jurisdiction: "OH", url: "https://codes.ohio.gov/ohio-revised-code/section-2903.02" },
      { citation: "720 ILCS 5/9-1(a)(3)", jurisdiction: "IL", url: "https://codes.findlaw.com/il/chapter-720-criminal-offenses/il-st-sect-720-5-9-1/" },
      { citation: "O.C.G.A. § 16-5-1(c)", jurisdiction: "GA", url: "https://codes.findlaw.com/ga/title-16-crimes-and-offenses/ga-code-sect-16-5-1/" },
      { citation: "N.C. Gen. Stat. § 14-17(a)", jurisdiction: "NC", url: "https://www.ncleg.gov/EnactedLegislation/Statutes/HTML/BySection/Chapter_14/GS_14-17.html" },
      { citation: "N.J. Stat. § 2C:11-3(a)(3)", jurisdiction: "NJ", url: "https://codes.findlaw.com/nj/title-2c-the-new-jersey-code-of-criminal-justice/nj-st-sect-2c-11-3/" },
      { citation: "Ariz. Rev. Stat. § 13-1105(A)(2)", jurisdiction: "AZ", url: "https://www.azleg.gov/ars/13/01105.htm" },
      { citation: "Tex. Penal Code § 19.02(b)(3)", jurisdiction: "TX", url: "https://tcss.legis.texas.gov/resources/PE/htm/PE.19.htm" },
      { citation: "18 Pa.C.S. § 2502(b)", jurisdiction: "PA", url: "https://codes.findlaw.com/pa/title-18-pacsa-crimes-and-offenses/pa-csa-sect-18-2502/" },
      { citation: "Mich. Comp. Laws § 750.316(1)(b)", jurisdiction: "MI", url: "https://codes.findlaw.com/mi/chapter-750-michigan-penal-code/mi-comp-laws-750-316/" },
      { citation: "Wash. Rev. Code § 9A.32.030(1)(c)", jurisdiction: "WA", url: "https://app.leg.wa.gov/rcw/default.aspx?cite=9A.32.030" },
      { citation: "Mass. Gen. Laws ch. 265, § 1", jurisdiction: "MA", url: "https://malegislature.gov/Laws/GeneralLaws/PartIV/TitleI/Chapter265/Section1" },
      { citation: "Tenn. Code Ann. § 39-13-202(a)(2)", jurisdiction: "TN", url: "https://codes.findlaw.com/tn/title-39-criminal-offenses/tn-code-sect-39-13-202/" },
      { citation: "Ind. Code § 35-42-1-1(2)", jurisdiction: "IN", url: "https://codes.findlaw.com/in/title-35-criminal-law-and-procedure/in-code-sect-35-42-1-1/" },
      { citation: "Mo. Rev. Stat. § 565.021", jurisdiction: "MO", url: "https://revisor.mo.gov/main/OneSection.aspx?section=565.021" },
      { citation: "Md. Code Ann., Crim. Law § 2-201", jurisdiction: "MD", url: "https://codes.findlaw.com/md/criminal-law/md-code-crim-law-sect-2-201/" },
      { citation: "Wis. Stat. § 940.03", jurisdiction: "WI", url: "https://docs.legis.wisconsin.gov/statutes/statutes/940/i/03" },
      { citation: "Colo. Rev. Stat. § 18-3-103", jurisdiction: "CO", url: "https://static.openlaws.us/laws/co/stat/title_18/article_3/part_1/section_18_3_103" },
      { citation: "Minn. Stat. § 609.185(a)(3)", jurisdiction: "MN", url: "https://www.revisor.mn.gov/statutes/cite/609.185" },
      { citation: "S.C. Code Ann. § 16-3-10 (via § 16-3-20 sentencing aggravator)", jurisdiction: "SC", url: "https://www.scstatehouse.gov/code/t16c003.php" },
      { citation: "Ala. Code § 13A-6-2(a)(3)", jurisdiction: "AL", url: "https://codes.findlaw.com/al/title-13a-criminal-code/al-code-sect-13a-6-2/" },
      { citation: "La. Rev. Stat. § 14:30 (first degree list); § 14:30.1 (second degree list)", jurisdiction: "LA", url: "https://codes.findlaw.com/la/revised-statutes/la-rev-stat-tit-14-sect-30/" },
      { citation: "No felony murder rule (§ 507.020 contains no felony-murder path)", jurisdiction: "KY", url: "https://codes.findlaw.com/ky/title-l-kentucky-penal-code/ky-rev-st-sect-507-020.html" },
      { citation: "Or. Rev. Stat. § 163.115(1)(b)", jurisdiction: "OR", url: "https://www.oregonlegislature.gov/bills_laws/ors/ors163.html" },
      { citation: "Okla. Stat. tit. 21, § 701.7(B) (first degree list); § 701.8(2) (second degree, any other felony)", jurisdiction: "OK", url: "https://law.justia.com/codes/oklahoma/title-21/section-21-701-7/" },
      { citation: "Conn. Gen. Stat. § 53a-54c", jurisdiction: "CT", url: "https://codes.findlaw.com/ct/title-53a-penal-code/ct-gen-st-sect-53a-54c.html" },
      { citation: "Utah Code Ann. § 76-5-203(2)(d)", jurisdiction: "UT", url: "https://codes.findlaw.com/ut/title-76-utah-criminal-code/ut-code-sect-76-5-203.html" },
      { citation: "Nev. Rev. Stat. § 200.030(1)(b)", jurisdiction: "NV", url: "https://www.leg.state.nv.us/nrs/NRS-200.html" },
      { citation: "Iowa Code § 707.2(1)(b); § 702.11 (forcible felony defined)", jurisdiction: "IA", url: "https://law.justia.com/codes/iowa/title-xvi/chapter-702/section-702-11/" },
      { citation: "Ark. Code Ann. § 5-10-102(a)(1)", jurisdiction: "AR", url: "https://law.justia.com/codes/arkansas/2017/title-5/subtitle-2/chapter-10/section-5-10-102/" },
      { citation: "Miss. Code Ann. § 97-3-19(2) (capital murder list); § 97-3-19(1)(a) (first degree, all other felonies)", jurisdiction: "MS", url: "https://law.justia.com/codes/mississippi/title-97/chapter-3/section-97-3-19/" },
      { citation: "Kan. Stat. Ann. § 21-5402(a)(2)", jurisdiction: "KS", url: "https://law.justia.com/codes/kansas/2017/chapter-21/article-54/section-21-5402/" },
      { citation: "N.M. Stat. Ann. § 30-2-1(A)(2)", jurisdiction: "NM", url: "https://law.justia.com/codes/new-mexico/2017/chapter-30/article-2/section-30-2-1/" },
      { citation: "33 L.P.R.A. § 5142 (Código Penal Art. 93(b))", jurisdiction: "PR", url: "https://law.justia.com/codes/puerto-rico/2018/titulo-33/subtitulo-7/parte-i/capitulo-330/subcapitulo-i/5142/" },
      { citation: "Neb. Rev. Stat. § 28-303(2)", jurisdiction: "NE", url: "https://nebraskalegislature.gov/laws/statutes.php?statute=28-303" },
      { citation: "Idaho Code § 18-4003(d)", jurisdiction: "ID", url: "https://legislature.idaho.gov/statutesrules/idstat/Title18/T18CH40/SECT18-4003/" },
      { citation: "W. Va. Code § 61-2-1", jurisdiction: "WV", url: "https://code.wvlegislature.gov/61-2-1/" },
      { citation: "N/A, no felony-murder rule exists", jurisdiction: "HI", url: "https://law.justia.com/codes/hawaii/title-37/chapter-707/section-707-701/" },
      { citation: "N.H. Rev. Stat. Ann. § 630:1-b, I(b)", jurisdiction: "NH", url: "https://law.justia.com/codes/new-hampshire/2022/title-lxii/title-630/" },
      { citation: "N/A, no felony-murder rule found in the murder statute", jurisdiction: "ME", url: "https://legislature.maine.gov/statutes/17-A/title17-Asec201.html" },
      { citation: "Mont. Code Ann. § 45-5-102(1)(b)", jurisdiction: "MT", url: "https://mca.legmt.gov/bills/mca/title_0450/chapter_0050/part_0010/section_0020/0450-0050-0010-0020.html" },
      { citation: "R.I. Gen. Laws § 11-23-1", jurisdiction: "RI", url: "http://webserver.rilegislature.gov/Statutes/TITLE11/11-23/11-23-1.HTM" },
      { citation: "Del. Code Ann. tit. 11, §§ 635-636", jurisdiction: "DE", url: "https://delcode.delaware.gov/title11/c005/sc02/index.html" },
      { citation: "N.D. Cent. Code § 12.1-16-01(1)(c)", jurisdiction: "ND", url: "https://www.ndlegis.gov/cencode/t12-1c16.pdf" },
      { citation: "13 V.S.A. § 2301", jurisdiction: "VT", url: "https://codes.findlaw.com/vt/title-13-crimes-and-criminal-procedure/vt-st-tit-13-sect-2301/" },
      { citation: "D.C. Code § 22-2101", jurisdiction: "DC", url: "https://code.dccouncil.gov/us/dc/council/code/sections/22-2101" },
      { citation: "Wyo. Stat. § 6-2-101", jurisdiction: "WY", url: "https://www.wyoleg.gov/statutes/compress/title06.pdf" }
    ],
    dataConfidence: "medium",
    lastVerified: "2026-08",
    notes: "Verified against the original 10 anchor jurisdictions (CA, NY, FL, VA, OH, IL, GA, NC, NJ, AZ) plus TX, PA, MI, WA, MA, TN, IN, MO, MD, WI, CO, MN, and SC. In Pennsylvania, felony murder is not layered on top of murder as a separate rule; it is literally the entire definition of second degree murder there. Michigan, Massachusetts, Tennessee, Indiana, and Minnesota all fold felony murder into a single murder charge alongside premeditation, without treating it as a separate degree; Maryland does too, at first degree. Washington, Missouri, and Colorado all put felony murder in second degree; Washington limits it to an enumerated felony list, Missouri applies it to a death during any felony at all, and Colorado limits it to a specific list (arson, robbery, burglary, kidnapping, sexual assault, escape) with an affirmative defense for unarmed, uninvolved participants. Tennessee's, Indiana's, and Minnesota's qualifying-felony lists all go beyond the usual robbery/burglary set; TN includes plain theft, IN includes child molesting and human trafficking, MN includes drive-by shooting and drug trafficking. Wisconsin is structurally unique among all states surveyed: its felony murder rule is not a separately graded murder charge at all, but a straight 15-year sentence enhancement on top of the underlying felony's own maximum penalty. South Carolina is arguably even more distinct than Wisconsin: felony murder there is not a charge, degree, or sentence enhancement on a separate offense; it is one of 12 aggravating circumstances used only to determine death-penalty eligibility during capital sentencing on the single murder charge. Alabama's felony murder rule folds into its single murder statute alongside premeditation, the same pattern as Michigan, Massachusetts, Tennessee, Indiana, and Minnesota, with a qualifying-felony list (arson, burglary, escape, kidnapping, rape, robbery, sodomy, aggravated child abuse) similar in shape to the traditional enumerated approach. Louisiana is the only state surveyed with two distinct felony-murder rules rather than one: first degree murder's qualifying-felony list is longer and more serious than second degree murder's shorter list, so which list applies determines the degree the death is charged as. Kentucky is the first state surveyed with no felony murder concept at all in any form: the 1974 penal code recodification deliberately abolished the felony murder rule, so a death during another felony must independently satisfy Kentucky's intentional or wanton-extreme-indifference murder test rather than being automatically elevated; the felony itself may be used only as evidence of mental state. Oregon's felony murder rule lives in its base second degree tier, not first degree, the same structural pattern as Washington, Missouri, and Colorado, and covers a shorter enumerated felony list (arson, burglary, robbery, or a sexual offense) than most states surveyed. Oklahoma splits felony murder across both degrees, the same structural pattern as Louisiana and Texas: an enumerated list of serious felonies makes the death first degree, while a death during any other felony not on that list is second degree instead. Connecticut instead keeps felony murder as a fully separate, third homicide statute distinct from both of its murder tiers, covering a death during robbery, home invasion, burglary, kidnapping, certain sexual assaults, or escape, with an affirmative defense for an unarmed, non-homicidal participant. Utah's felony murder rule lives in its base murder tier, not aggravated murder, the same structural pattern as Oregon, Washington, Missouri, and Colorado, with the longest predicate-felony list of any state surveyed, 24 separate offenses. Nevada's felony murder rule lives entirely within first degree, not second, the same structural pattern as most anchor states, covering sexual assault, kidnapping, arson, robbery, burglary, home invasion, child sexual abuse, and terrorism. Iowa's felony murder rule is structurally distinct from every other state surveyed: it isn't tied to a list written into the murder statute at all, but to a separately defined term, 'forcible felony' (child endangerment, assault, murder, sexual abuse, kidnapping, robbery, human trafficking, first degree arson, first degree burglary), with several offenses specifically carved out of that definition, including simple assault and domestic abuse assault. Arkansas's general felony murder rule applies broadly to a death during ANY felony, not an enumerated list, living in first degree murder rather than the state's separate, narrower capital murder statute; this project's underlying citation database had actually pointed this entry to capital murder instead, a genuine mismapping corrected here since capital murder's felony-based path is a distinct, narrower, death-eligible track, not the rule most defendants would face. Mississippi's structure runs the opposite direction from Arkansas's: rather than the general felony-murder rule living in the lower tier and violent felonies escalating separately (as in Arkansas, Louisiana, Texas, and Oklahoma), Mississippi's list of violent felonies (rape, kidnapping, burglary, arson, robbery, sexual battery, felonious child abuse) is specifically EXCLUDED from first degree murder's felony-murder path and instead escalates straight to capital murder, while first degree catches only the felonies left off that list. Kansas's felony murder rule is structurally elegant compared to most states surveyed: it applies to a death during any 'inherently dangerous felony' (a single defined statutory term), and Kansas's own manslaughter statute cross-references that exact same term from the opposite direction, a death during any felony that is NOT inherently dangerous is manslaughter instead, making the murder and manslaughter statutes genuinely complementary rather than overlapping or gapped. New Mexico's felony murder rule, like Missouri's and Washington's second-degree rule, applies broadly to a death during any felony at all, but unusually lives in New Mexico's TOP, capital-eligible murder tier rather than a lesser one. Puerto Rico's felony-murder rule lives entirely within first degree, the same top, 99-year tier as premeditated killing, and like Mississippi's approach uses a specific enumerated felony list (aggravated arson, sexual assault, robbery, aggravated burglary, kidnapping, kidnapping of a minor, property damage, poisoning a public water supply, mutilating aggravated assault, escape, and intentional child abuse or abandonment) rather than New Mexico's or Missouri's open-ended 'any felony' rule. Nebraska's felony-murder rule lives entirely within first degree murder via a specific enumerated felony list (first degree sexual assault, arson, robbery, kidnapping, hijacking, burglary), the same top tier as premeditated killing, rather than an open-ended 'any felony' rule like New Mexico's or Missouri's. Idaho's felony-murder list (aggravated battery on a child under 12, arson, rape, robbery, burglary, kidnapping, mayhem, terrorism, or a weapon of mass destruction) is one of the more unusual combinations surveyed, no other state has paired child-victim aggravated battery and WMD/terrorism on the same felony-murder list. West Virginia's felony-murder list (arson, kidnapping, sexual assault, robbery, burglary, breaking and entering, escape from lawful custody, or felony drug manufacturing/delivery) is the only one surveyed so far to include a drug-manufacturing/delivery predicate. Hawaii is the second state surveyed, after Kentucky, to have fully abolished the felony murder rule by statute; neither murder degree contains a felony-murder path, and a death during another felony must independently satisfy the intentional/knowing murder test or fall to manslaughter, with the underlying felony usable only as a sentencing factor. New Hampshire's felony-murder rule lives in second degree murder, not first, joining Washington, Missouri, and Oregon in that minority structural choice among states surveyed. Maine's murder statute contains no felony-murder provision at all, making it the third state surveyed, after Kentucky and Hawaii, without a felony-murder rule, though unlike those two no explicit legislative abolition statement was found, so this is inferred from the statute's silence rather than a stated policy. Montana's felony-murder rule is folded into deliberate homicide via an unusually broad list including a catch-all 'any other forcible felony' phrase, broader than the closed enumerated lists most states surveyed use, and notably lists assault with a weapon and aggravated assault themselves as qualifying predicate felonies. Rhode Island's felony-murder rule is folded into first degree murder via a list that, like West Virginia's, separately lists breaking and entering alongside burglary and includes felony drug manufacture/sale/delivery. Delaware is unique among every state surveyed in this project: it splits its felony-murder rule across BOTH murder degrees by MENTAL STATE during the underlying felony rather than by which felony is involved, recklessness makes it first degree, criminal negligence makes it second degree, with no enumerated felony list restricting either path. North Dakota's felony-murder rule sits entirely within first degree murder via an enumerated list (treason, robbery, burglary, kidnapping, felonious restraint, arson, gross sexual imposition, certain felony child-sex offenses, or escape), and carries a codified accomplice-liability affirmative defense for unarmed, non-committing participants. Vermont's felony-murder rule lives entirely within first degree murder via an enumerated list (arson, sexual assault, aggravated sexual assault, kidnapping, robbery, or burglary), defined in the same statutory section as the rest of first degree. DC's felony-murder rule lives entirely within first degree murder via a specific enumerated felony list (arson, sexual abuse offenses, cruelty to children, mayhem, robbery, kidnapping, armed housebreaking, controlled-substance felonies), the same structural approach used in Nebraska and North Dakota rather than an open-ended 'any felony' rule. Wyoming's felony-murder rule lives entirely within first degree murder via an enumerated felony list that unusually includes both escape and resisting arrest, a combination not seen paired together in other states surveyed. Expansion to the remaining 2 jurisdictions is ongoing.",
  },
  {
    chargePattern: /^(?!.*sexual)(?:.*assault.*first.*degree|.*first.*degree.*assault)/i,
    slug: "assault-in-the-first-degree",
    plainSummary: "First degree assault is a term used by some states, including New York and Virginia (where the equivalent charge is called 'malicious wounding'), for the most serious non-lethal assault charge: causing serious physical injury, often with a weapon or with intent to permanently injure someone. Other states, including California, Florida, and Ohio, do not use 'degrees' for assault at all. Their most serious equivalent charges go by other names, such as aggravated assault, assault with a deadly weapon, or felonious assault.",
    keyTerms: [
      {
        term: "Serious Bodily Injury",
        plainMeaning: "Injuries that create a substantial risk of death, cause permanent disfigurement, or result in long-term loss of function of a body part",
        example: "Broken bones, deep cuts requiring stitches, injuries causing lasting damage"
      },
      {
        term: "Deadly Weapon or Dangerous Instrument",
        plainMeaning: "Any object that can cause death or serious injury when used to attack someone",
        example: "Guns, knives, bats, or even everyday objects used as weapons"
      },
      {
        term: "Intent to Maim or Disfigure",
        plainMeaning: "In some states, this charge requires a specific intent to seriously and permanently injure, disfigure, or disable someone, not just an intent to cause any injury",
        example: "Virginia's malicious wounding statute requires intent to maim, disfigure, disable, or kill"
      }
    ],
    degreeContext: "In New York, first degree assault (a class B felony) requires intent to cause serious physical injury with a weapon, intent to permanently disfigure someone, extreme recklessness causing serious injury, or serious injury caused during a felony. Virginia's closest equivalent, malicious wounding, splits into a Class 3 felony (malicious) or Class 6 felony (unlawful but not malicious) depending on intent. California, Florida, and Ohio do not use 'first degree assault' as a category. Their most serious non-lethal assault charges are covered under aggravated assault and assault with a deadly weapon instead.",
    sources: [
      { citation: "N.Y. Penal Law § 120.10", jurisdiction: "NY", url: "https://www.nysenate.gov/legislation/laws/PEN/120.10" },
      { citation: "Va. Code Ann. § 18.2-51 (malicious wounding)", jurisdiction: "VA", url: "https://law.lis.virginia.gov/vacode/18.2-51/" },
      { citation: "Tex. Penal Code § 22.02(b) (aggravated assault, first-degree tier)", jurisdiction: "TX", url: "https://tcss.legis.texas.gov/resources/PE/htm/PE.22.htm" },
      { citation: "18 Pa.C.S. § 2702(a)(1)", jurisdiction: "PA", url: "https://codes.findlaw.com/pa/title-18-pacsa-crimes-and-offenses/pa-csa-sect-18-2702/" },
      { citation: "Mich. Comp. Laws § 750.84", jurisdiction: "MI", url: "https://codes.findlaw.com/mi/chapter-750-michigan-penal-code/mi-comp-laws-750-84/" },
      { citation: "Wash. Rev. Code § 9A.36.011", jurisdiction: "WA", url: "https://app.leg.wa.gov/rcw/default.aspx?cite=9A.36.011" },
      { citation: "Mass. Gen. Laws ch. 265, § 13A(b)", jurisdiction: "MA", url: "https://malegislature.gov/Laws/GeneralLaws/PartIV/TitleI/Chapter265/Section13A" },
      { citation: "Tenn. Code Ann. § 39-13-102 (aggravated assault)", jurisdiction: "TN", url: "https://codes.findlaw.com/tn/title-39-criminal-offenses/tn-code-sect-39-13-102/" },
      { citation: "Ind. Code § 35-42-2-1.5 (aggravated battery)", jurisdiction: "IN", url: "https://codes.findlaw.com/in/title-35-criminal-law-and-procedure/in-code-sect-35-42-2-1-5/" },
      { citation: "Mo. Rev. Stat. § 565.050 (assault, first degree)", jurisdiction: "MO", url: "https://revisor.mo.gov/main/OneSection.aspx?section=565.050" },
      { citation: "Md. Code Ann., Crim. Law § 3-202", jurisdiction: "MD", url: "https://codes.findlaw.com/md/criminal-law/md-code-crim-law-sect-3-202/" },
      { citation: "Wis. Stat. § 940.60(3) (aggravated battery)", jurisdiction: "WI", url: "https://docs.legis.wisconsin.gov/statutes/statutes/940/iii/60" },
      { citation: "Colo. Rev. Stat. § 18-3-202", jurisdiction: "CO", url: "https://static.openlaws.us/laws/co/stat/title_18/article_3/part_2/section_18_3_202" },
      { citation: "Minn. Stat. § 609.221", jurisdiction: "MN", url: "https://www.revisor.mn.gov/statutes/cite/609.221" },
      { citation: "S.C. Code Ann. § 16-3-600(B) (assault and battery of a high and aggravated nature)", jurisdiction: "SC", url: "https://www.scstatehouse.gov/code/t16c003.php" },
      { citation: "Ala. Code § 13A-6-20", jurisdiction: "AL", url: "https://codes.findlaw.com/al/title-13a-criminal-code/al-code-sect-13a-6-20/" },
      { citation: "La. Rev. Stat. § 14:34 (aggravated battery)", jurisdiction: "LA", url: "https://codes.findlaw.com/la/revised-statutes/la-rev-stat-tit-14-sect-34/" },
      { citation: "Ky. Rev. Stat. Ann. § 508.010", jurisdiction: "KY", url: "https://codes.findlaw.com/ky/title-l-kentucky-penal-code/ky-rev-st-sect-508-010.html" },
      { citation: "Or. Rev. Stat. § 163.185", jurisdiction: "OR", url: "https://www.oregonlegislature.gov/bills_laws/ors/ors163.html" },
      { citation: "Okla. Stat. tit. 21, § 646 (aggravated assault and battery)", jurisdiction: "OK", url: "https://law.justia.com/codes/oklahoma/title-21/section-21-646/" },
      { citation: "Conn. Gen. Stat. § 53a-59", jurisdiction: "CT", url: "https://codes.findlaw.com/ct/title-53a-penal-code/ct-gen-st-sect-53a-59.html" },
      { citation: "Utah Code Ann. § 76-5-103", jurisdiction: "UT", url: "https://codes.findlaw.com/ut/title-76-utah-criminal-code/ut-code-sect-76-5-103.html" },
      { citation: "Nev. Rev. Stat. § 200.481(1)(b) (battery)", jurisdiction: "NV", url: "https://www.leg.state.nv.us/nrs/NRS-200.html" },
      { citation: "Iowa Code § 708.2(1)", jurisdiction: "IA", url: "https://law.justia.com/codes/iowa/title-xvi/chapter-708/section-708-2/" },
      { citation: "Ark. Code Ann. § 5-13-205", jurisdiction: "AR", url: "https://law.justia.com/codes/arkansas/title-5/subtitle-2/chapter-13/subchapter-2/section-5-13-205/" },
      { citation: "Miss. Code Ann. § 97-3-7(2)(a)", jurisdiction: "MS", url: "https://codes.findlaw.com/ms/title-97-crimes/ms-code-sect-97-3-7/" },
      { citation: "Kan. Stat. Ann. § 21-5412(b) (aggravated assault)", jurisdiction: "KS", url: "https://law.justia.com/codes/kansas/2013/chapter-21/article-54/section-21-5412/" },
      { citation: "N.M. Stat. Ann. § 30-3-2", jurisdiction: "NM", url: "https://law.justia.com/codes/new-mexico/2018/chapter-30/article-3/section-30-3-2/" },
      { citation: "33 L.P.R.A. § 5162 (Código Penal Art. 123)", jurisdiction: "PR", url: "https://law.justia.com/codes/puerto-rico/2019/titulo-33/subtitulo-7/parte-i/capitulo-331/5162/" },
      { citation: "Neb. Rev. Stat. § 28-308", jurisdiction: "NE", url: "https://nebraskalegislature.gov/laws/statutes.php?statute=28-308" },
      { citation: "Idaho Code § 18-907 (aggravated battery)", jurisdiction: "ID", url: "https://legislature.idaho.gov/statutesrules/idstat/title18/t18ch9/" },
      { citation: "W. Va. Code § 61-2-9(a) (malicious wounding)", jurisdiction: "WV", url: "https://code.wvlegislature.gov/61-2-9/" },
      { citation: "Haw. Rev. Stat. § 707-710", jurisdiction: "HI", url: "https://law.justia.com/codes/hawaii/title-37/chapter-707/section-707-710/" },
      { citation: "N.H. Rev. Stat. Ann. § 631:1", jurisdiction: "NH", url: "https://law.justia.com/codes/new-hampshire/2022/title-lxii/title-631/section-631-1/" },
      { citation: "17-A M.R.S. § 208(1)(A-1)", jurisdiction: "ME", url: "https://legislature.maine.gov/statutes/17-A/title17-Asec208.html" },
      { citation: "Mont. Code Ann. § 45-5-202 (aggravated assault)", jurisdiction: "MT", url: "https://mca.legmt.gov/bills/mca/title_0450/chapter_0050/part_0020/section_0020/0450-0050-0020-0020.html" },
      { citation: "R.I. Gen. Laws § 11-5-2 (felony assault or battery)", jurisdiction: "RI", url: "http://webserver.rilegislature.gov/Statutes/TITLE11/11-5/11-5-2.HTM" },
      { citation: "Del. Code Ann. tit. 11, § 613", jurisdiction: "DE", url: "https://delcode.delaware.gov/title11/c005/sc02/index.html" },
      { citation: "N.D. Cent. Code § 12.1-17-02 (aggravated assault)", jurisdiction: "ND", url: "https://www.ndlegis.gov/cencode/t12-1c17.pdf" },
      { citation: "13 V.S.A. § 1024 (serious-injury/weapon paths)", jurisdiction: "VT", url: "https://codes.findlaw.com/vt/title-13-crimes-and-criminal-procedure/vt-st-tit-13-sect-1024/" },
      { citation: "D.C. Code § 22-404.01", jurisdiction: "DC", url: "https://code.dccouncil.gov/us/dc/council/code/sections/22-404.01" },
      { citation: "Wyo. Stat. § 6-2-502", jurisdiction: "WY", url: "https://www.wyoleg.gov/statutes/compress/title06.pdf" }
    ],
    dataConfidence: "medium",
    lastVerified: "2026-08",
    notes: "Verified against the original 10 anchor jurisdictions plus TX, PA, MI, WA, MA, TN, IN, MO, MD, WI, CO, MN, and SC. NY, VA, NC, and NJ use 'first degree' or an equivalent named tier; CA, FL, OH, GA, AZ, TX, PA, MI, WA, MA, TN, IN, and WI do not use this term and are covered under the aggravated-assault and assault-with-a-deadly-weapon entries instead. IL, IN, and WI are covered here via their aggravated battery statutes; IN and WI both have no 'assault' offense at all, only battery. MO, MD, CO, and MN all use 'first degree' terminology, keeping numbered assault degrees; MD's is unusually written specifically around firearms rather than deadly weapons generally, CO's reduces the felony class for sudden heat of passion rather than creating a separate lesser charge, and MN's carries steep enhanced penalties and mandatory minimums specifically when the victim is a protected official. WI's citation reflects the current § 940.60 numbering following an August 2025 recodification from the older § 940.19. SC's own statute doesn't literally label this tier 'first degree' at all (that label is on a less serious subsection); it is mapped here because 'assault and battery of a high and aggravated nature' (ABHAN) carries the harshest penalty of SC's four assault tiers. AL joins MO/MD/CO/MN in keeping genuine 'first degree' terminology, and its version notably folds in a fifth path not seen elsewhere: causing serious injury while driving under the influence. LA does not use numbered assault-degree terminology at all; it keeps the traditional common-law assault/battery split, and this entry is mapped to aggravated battery (weapon-based touching) as the closest severity equivalent, marked medium confidence since it's a mapped analog rather than a literally matching statute name. KY keeps genuine numbered assault degrees (one through four), and its first degree covers intentional serious injury by deadly weapon or wanton extreme-indifference conduct causing serious injury. OR also keeps genuine numbered degrees one through four, and its first degree adds two paths not seen elsewhere: intentionally injuring a child under six, and recklessly causing serious injury while driving under the influence with prior DUI convictions. OK doesn't use numbered assault degrees at all; this entry is mapped to 'aggravated assault and battery,' Oklahoma's most serious general assault offense, covering great bodily injury or an attack on an aged, decrepit, or incapacitated victim. CT keeps genuine numbered degrees, and its first degree carries a 5-year non-suspendable minimum for the weapon path, rising to 10 years if the victim is under 10 or a known witness, among the steepest mandatory floors for this category surveyed. UT doesn't use numbered degrees at all; this entry is mapped to the most severe tier of its 'aggravated assault' statute (a first degree felony reserved specifically for causing serious injury to a law enforcement officer). NV also has no numbered assault degrees; like Louisiana and Oklahoma, it keeps genuinely separate assault (threat, no contact) and battery (actual force) statutes, and this entry is mapped to battery's more serious felony tier as the closest equivalent, marked medium confidence pending confirmation of NRS 200.481's new version effective July 1, 2026. IA doesn't use numbered degrees either; its assault statute grades by circumstance across seven subsections instead, and this entry is mapped to the most serious general tier: assault with intent to inflict serious injury. AR is the richest state surveyed for this category: it has genuinely separate, independently numbered three-degree ladders for BOTH assault (misdemeanors) AND battery (felonies) at the same time; this project's underlying citation database had the assault-ladder slugs pointing to the BATTERY statutes instead, a real substantive mismapping (not a typo) corrected here to point to the actual 'Assault in the First Degree' statute, itself only a Class A misdemeanor. MS doesn't use numbered degrees either; it has 'simple assault' and 'aggravated assault' instead, both defined within the same mega-statute that also covers its domestic violence provisions. KS is the third state surveyed with the exact same citation-index failure mode as Arkansas: every numbered assault slug was pointed to the BATTERY statute instead of the real, separately-numbered ASSAULT statute; corrected here to Kansas's actual aggravated assault provision. NM also keeps genuinely separate assault and battery statutes, and this entry is mapped to its literally named aggravated assault statute: assault with a deadly weapon, while disguised to conceal identity, or with intent to commit any felony. Puerto Rico doesn't use numbered assault degrees at all; like Oklahoma, its 'agresión grave' (serious assault) statute grades purely by resulting injury severity rather than weapon use or intent, and this entry is mapped to that statute's most serious tier: a mutilating injury, fixed 15-year term. Nebraska keeps genuine numbered assault degrees; first degree is a clean, single-element test, intentionally or knowingly causing serious bodily injury, with no separate weapon requirement. Idaho keeps a genuine common-law assault/battery split, joining Louisiana, Oklahoma, Nevada, Arkansas, Kansas, and New Mexico, rather than numbered assault degrees; this entry is mapped to the most serious contact-based tier, aggravated battery (great bodily harm, permanent disability/disfigurement, a deadly weapon, or a caustic/noxious substance). West Virginia doesn't use numbered assault degrees; its assault/battery statute is a single section with four graded tiers instead, mapped here to the most serious: malicious wounding, causing bodily injury by any means with intent to maim, disfigure, disable, or kill. Hawaii's first degree assault combines its most culpable mental states with the most serious bodily injury short of homicide, a Class B felony. New Hampshire's manslaughter statute covers both the voluntary path (extreme emotional disturbance from extreme provocation) and the involuntary path (recklessness) in one statute, with a notably high 30-year maximum compared to most states surveyed. Maine doesn't use numbered assault degrees; its aggravated assault statute grades internally by outcome, mapped here to its most serious path, bodily injury causing permanent disfigurement or substantial loss of bodily function. Montana doesn't use numbered assault degrees; it keeps only two tiers, misdemeanor assault and felony aggravated assault, mapped here to aggravated assault as the most serious general tier. Rhode Island doesn't use numbered assault degrees; its felony assault/battery statute (combining both concepts in one offense) grades purely by outcome, mapped here to its most serious tier, resulting serious bodily injury. Delaware's first degree assault list includes an unusually long roster of on-duty protected professionals and a specific age-62 threshold for elderly victims, distinct from the more common age-60 or age-65 lines used elsewhere. North Dakota's manslaughter statute covers only reckless killing; the heat-of-passion/voluntary path most states handle as manslaughter is instead a mitigated form of murder itself in North Dakota (see second degree murder above). Vermont's manslaughter statute is unusually undifferentiated for a state surveyed in this project: its text does not spell out separate voluntary and involuntary elements, relying instead on the common-law definition of the term. DC uses no numbered assault degrees at all, instead grading assault across five distinct statutes by injury, weapon, and intent; aggravated assault (knowing or purposeful serious bodily injury, up to 10 years) is mapped here as the closest equivalent to 'first degree' assault. Wyoming uses no numbered assault degrees at all; its sole felony-level assault offense, literally named 'aggravated assault and battery,' is mapped here as the closest equivalent to 'first degree' assault since it is Wyoming's only felony assault tier. Expansion to the remaining 2 jurisdictions is ongoing.",
  },
  {
    chargePattern: /^(?!.*sexual)(?:.*assault.*second.*degree|.*second.*degree.*assault)/i,
    slug: "assault-in-the-second-degree",
    plainSummary: "Second degree assault is a serious charge that typically involves causing physical injury to someone, but without the extreme circumstances of first degree assault. This could include using a weapon, attacking certain protected people like peace officers, or intentional injury without a weapon. California and Virginia do not use the term 'second degree assault'; their closest equivalents (battery and misdemeanor assault and battery) are generally less serious than what most states call second degree assault.",
    keyTerms: [
      {
        term: "Physical Injury",
        plainMeaning: "Any physical pain or impairment of physical condition, even if temporary",
        example: "Bruises, minor cuts, swelling, or temporary pain"
      },
      {
        term: "Recklessly",
        plainMeaning: "Consciously disregarding a substantial risk that your actions could hurt someone",
        example: "Throwing objects in anger without looking where they land"
      }
    ],
    degreeContext: "In New York, second degree assault (a class D felony) covers intent to cause serious physical injury, causing physical injury with a weapon, injuring certain protected workers like peace officers or nurses, reckless serious injury with a weapon, or injury during a felony. California and Virginia do not have a matching 'second degree' category: California's closest equivalent is basic battery (a misdemeanor, up to 6 months in jail and a $2,000 fine), and Virginia's is assault and battery (a Class 1 misdemeanor, elevated to a Class 6 felony for certain protected victims or hate-crime circumstances).",
    sources: [
      { citation: "N.Y. Penal Law § 120.05", jurisdiction: "NY", url: "https://www.nysenate.gov/legislation/laws/PEN/120.05" },
      { citation: "Cal. Penal Code §§ 242, 243", jurisdiction: "CA", url: "https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=PEN&sectionNum=243." },
      { citation: "Va. Code Ann. § 18.2-57", jurisdiction: "VA", url: "https://law.lis.virginia.gov/vacode/18.2-57/" },
      { citation: "Tex. Penal Code § 22.01(a)(1)", jurisdiction: "TX", url: "https://tcss.legis.texas.gov/resources/PE/htm/PE.22.htm" },
      { citation: "18 Pa.C.S. § 2701(a)(1)", jurisdiction: "PA", url: "https://codes.findlaw.com/pa/title-18-pacsa-crimes-and-offenses/pa-csa-sect-18-2701/" },
      { citation: "Mich. Comp. Laws § 750.81", jurisdiction: "MI", url: "https://codes.findlaw.com/mi/chapter-750-michigan-penal-code/mi-comp-laws-750-81/" },
      { citation: "Wash. Rev. Code § 9A.36.021", jurisdiction: "WA", url: "https://app.leg.wa.gov/rcw/default.aspx?cite=9A.36.021" },
      { citation: "Mass. Gen. Laws ch. 265, § 13A(a)", jurisdiction: "MA", url: "https://malegislature.gov/Laws/GeneralLaws/PartIV/TitleI/Chapter265/Section13A" },
      { citation: "Tenn. Code Ann. § 39-13-101(a)(1)-(2)", jurisdiction: "TN", url: "https://codes.findlaw.com/tn/title-39-criminal-offenses/tn-code-sect-39-13-101/" },
      { citation: "Ind. Code § 35-42-2-1", jurisdiction: "IN", url: "https://codes.findlaw.com/in/title-35-criminal-law-and-procedure/in-code-sect-35-42-2-1/" },
      { citation: "Mo. Rev. Stat. § 565.052", jurisdiction: "MO", url: "https://revisor.mo.gov/main/OneSection.aspx?section=565.052" },
      { citation: "Md. Code Ann., Crim. Law § 3-203", jurisdiction: "MD", url: "https://codes.findlaw.com/md/criminal-law/md-code-crim-law-sect-3-203/" },
      { citation: "Wis. Stat. § 940.60(2) (substantial battery)", jurisdiction: "WI", url: "https://docs.legis.wisconsin.gov/statutes/statutes/940/iii/60" },
      { citation: "Colo. Rev. Stat. § 18-3-203", jurisdiction: "CO", url: "https://static.openlaws.us/laws/co/stat/title_18/article_3/part_2/section_18_3_203" },
      { citation: "Minn. Stat. § 609.222", jurisdiction: "MN", url: "https://www.revisor.mn.gov/statutes/cite/609.222" },
      { citation: "S.C. Code Ann. § 16-3-600(D)", jurisdiction: "SC", url: "https://www.scstatehouse.gov/code/t16c003.php" },
      { citation: "Ala. Code § 13A-6-21", jurisdiction: "AL", url: "https://codes.findlaw.com/al/title-13a-criminal-code/al-code-sect-13a-6-21/" },
      { citation: "La. Rev. Stat. § 14:34.1 (second degree battery)", jurisdiction: "LA", url: "https://codes.findlaw.com/la/revised-statutes/la-rev-stat-tit-14-sect-34-1/" },
      { citation: "Ky. Rev. Stat. Ann. § 508.020", jurisdiction: "KY", url: "https://codes.findlaw.com/ky/title-l-kentucky-penal-code/ky-rev-st-sect-508-020.html" },
      { citation: "Or. Rev. Stat. § 163.175", jurisdiction: "OR", url: "https://www.oregonlegislature.gov/bills_laws/ors/ors163.html" },
      { citation: "Okla. Stat. tit. 21, § 645 (assault with dangerous weapon)", jurisdiction: "OK", url: "https://law.justia.com/codes/oklahoma/title-21/section-21-645/" },
      { citation: "Conn. Gen. Stat. § 53a-60", jurisdiction: "CT", url: "https://codes.findlaw.com/ct/title-53a-penal-code/ct-gen-st-sect-53a-60.html" },
      { citation: "Utah Code Ann. § 76-5-103", jurisdiction: "UT", url: "https://codes.findlaw.com/ut/title-76-utah-criminal-code/ut-code-sect-76-5-103.html" },
      { citation: "Nev. Rev. Stat. § 200.481(1)(a) (battery)", jurisdiction: "NV", url: "https://www.leg.state.nv.us/nrs/NRS-200.html" },
      { citation: "Iowa Code § 708.2(2)", jurisdiction: "IA", url: "https://law.justia.com/codes/iowa/title-xvi/chapter-708/section-708-2/" },
      { citation: "Ark. Code Ann. § 5-13-206", jurisdiction: "AR", url: "https://law.justia.com/codes/arkansas/title-5/subtitle-2/chapter-13/subchapter-2/section-5-13-206/" },
      { citation: "Miss. Code Ann. § 97-3-7(1)", jurisdiction: "MS", url: "https://codes.findlaw.com/ms/title-97-crimes/ms-code-sect-97-3-7/" },
      { citation: "Kan. Stat. Ann. § 21-5412(c) (assault of a law enforcement officer)", jurisdiction: "KS", url: "https://law.justia.com/codes/kansas/2013/chapter-21/article-54/section-21-5412/" },
      { citation: "N.M. Stat. Ann. § 30-3-1 (protected-victim tier)", jurisdiction: "NM", url: "https://law.justia.com/codes/new-mexico/2018/chapter-30/article-3/section-30-3-1/" },
      { citation: "33 L.P.R.A. § 5162 (Código Penal Art. 123)", jurisdiction: "PR", url: "https://law.justia.com/codes/puerto-rico/2019/titulo-33/subtitulo-7/parte-i/capitulo-331/5162/" },
      { citation: "Neb. Rev. Stat. § 28-309", jurisdiction: "NE", url: "https://nebraskalegislature.gov/laws/statutes.php?statute=28-309" },
      { citation: "Idaho Code § 18-905 (aggravated assault)", jurisdiction: "ID", url: "https://legislature.idaho.gov/statutesrules/idstat/title18/t18ch9/" },
      { citation: "W. Va. Code § 61-2-9(a) (unlawful wounding)", jurisdiction: "WV", url: "https://code.wvlegislature.gov/61-2-9/" },
      { citation: "Haw. Rev. Stat. § 707-711", jurisdiction: "HI", url: "https://law.justia.com/codes/hawaii/title-37/chapter-707/section-707-711/" },
      { citation: "N.H. Rev. Stat. Ann. § 631:2", jurisdiction: "NH", url: "https://law.justia.com/codes/new-hampshire/title-lxii/chapter-631/section-631-2" },
      { citation: "17-A M.R.S. § 208(1)(A), (B), (C)", jurisdiction: "ME", url: "https://legislature.maine.gov/statutes/17-A/title17-Asec208.html" },
      { citation: "Mont. Code Ann. § 45-5-202 (aggravated assault)", jurisdiction: "MT", url: "https://mca.legmt.gov/bills/mca/title_0450/chapter_0050/part_0020/section_0020/0450-0050-0020-0020.html" },
      { citation: "R.I. Gen. Laws § 11-5-2 (felony assault or battery)", jurisdiction: "RI", url: "http://webserver.rilegislature.gov/Statutes/TITLE11/11-5/11-5-2.HTM" },
      { citation: "Del. Code Ann. tit. 11, § 612", jurisdiction: "DE", url: "https://delcode.delaware.gov/title11/c005/sc02/index.html" },
      { citation: "N.D. Cent. Code § 12.1-17-01.1 (assault)", jurisdiction: "ND", url: "https://www.ndlegis.gov/cencode/t12-1c17.pdf" },
      { citation: "13 V.S.A. § 1024 (lesser paths)", jurisdiction: "VT", url: "https://codes.findlaw.com/vt/title-13-crimes-and-criminal-procedure/vt-st-tit-13-sect-1024/" },
      { citation: "D.C. Code § 22-404(b)", jurisdiction: "DC", url: "https://code.dccouncil.gov/us/dc/council/code/sections/22-404" },
      { citation: "Wyo. Stat. § 6-2-502", jurisdiction: "WY", url: "https://www.wyoleg.gov/statutes/compress/title06.pdf" }
    ],
    dataConfidence: "medium",
    lastVerified: "2026-08",
    notes: "Verified against the original 10 anchor jurisdictions plus TX, PA, MI, WA, MA, TN, IN, MO, MD, WI, CO, MN, and SC. CA and VA do not use this term (see the battery entry). FL, OH, TX, PA, MI, MA, TN, IN, and WI do not use it either. WA does have a genuine second degree assault tier, a class B felony covering seven distinct ways to commit the offense including strangulation and deadly weapon use. IN and WI have no 'assault' concept at all; this maps to each state's battery statute's middle tier. MO keeps genuine numbered degrees, and its second degree assault is entirely a felony (Class D), with no misdemeanor assault tier anywhere in Missouri's statutes. MD, unlike MO, has only two assault degrees total; its second degree is the base misdemeanor tier covering both threats and injury. CO also keeps genuine numbered degrees, with second degree assault covering nine distinct paths and its own heat-of-passion felony-class reduction. MN's second degree assault is unusual in requiring a dangerous weapon as its core, defining element rather than one optional aggravating factor among several. SC's second degree is a misdemeanor covering moderate bodily injury or nonconsensual private-part contact, one of four genuine numbered tiers in its 'assault and battery' statute. AL's second degree is a felony (Class C), unlike most states' misdemeanor-tier second degree, and includes an unusually long list of protected-victim provisions covering peace officers, correctional and emergency medical personnel, utility workers, firefighters, teachers, healthcare workers, DHR social workers, and letter carriers acting in the line of duty. LA is mapped to second degree battery, its intentional-serious-injury tier that requires no weapon; marked medium confidence as a mapped analog rather than a literally matching statute name. KY's second degree covers intentional serious injury without a weapon, intentional injury with a weapon, or wanton serious injury with a weapon, a three-path structure broader than most states' second tier. OR's second degree is structurally similar to Kentucky's, three paths turning on weapon use and mental state. OK is mapped to its dangerous-weapon assault and battery statute, one of the few genuinely matching real Oklahoma offense names encountered for this category. CT's second degree is the most granular surveyed for this tier, seven distinct paths including non-consensual drugging, a parolee injuring a correctional employee, and two specifically described head-strike scenarios. UT is mapped to its aggravated assault statute's middle outcome-based tier: a second degree felony when the offense results in serious bodily injury or strangulation-caused unconsciousness. NV is mapped to battery's base felony-adjacent tier, the same July-2026-version caveat applying here as in the first degree entry. IA is mapped to the tier covering an assault that actually causes bodily injury or mental illness, without the specific intent-to-cause-serious-injury element required for the more serious tier. AR's second degree, like all three of its assault tiers, is a misdemeanor: recklessly creating a substantial risk of physical injury, with the felony-level injury offenses graded entirely separately under Arkansas's parallel battery ladder. MS is mapped to simple assault as a whole, the misdemeanor tier below aggravated assault, as the closest equivalent to a middle-severity tier. KS is mapped to its protected-victim assault tier, assault against a law enforcement officer performing official duty, a genuine middle severity level between base simple assault and aggravated assault. NM is mapped to its own protected-victim assault enhancement (a misdemeanor when the victim is a school employee, sports official, or healthcare worker on duty), after correcting a real mismapping that had this slug pointing to New Mexico's battery statute instead. Puerto Rico's same 'agresión grave' statute mapped to first degree above is mapped here to its lower injury-severity tier: an injury requiring hospitalization or prolonged treatment but not amounting to mutilation, fixed 8-year term. Nebraska's second degree assault is its deadly-weapon-assault path: intentionally or knowingly causing bodily injury with a dangerous instrument, or recklessly causing serious bodily injury with one, plus a separate custody-assault path for unlawfully striking or wounding someone while the actor is incarcerated. Mapped to Idaho's aggravated assault, the severity tier below aggravated battery: a threat or attempt to injure with a deadly weapon, means likely to produce great bodily harm, or a caustic chemical, with no actual contact required. Mapped to West Virginia's unlawful wounding, the same intent-to-maim/disfigure/disable/kill conduct as malicious wounding but done without malice, a lesser mental-state felony tier one step down. Hawaii's second degree assault covers five distinct paths, including bodily injury to a correctional worker on duty and separately to an educational worker on duty within the same degree, a protected-class pairing not seen quite this way in other states surveyed. New Hampshire's first degree assault combines a miscarriage/stillbirth-causing path and a child-under-13 path within the same top degree, a combination not seen quite this way in other states surveyed. Mapped to aggravated assault's other three paths (substantial risk of death, a dangerous weapon, or extreme indifference to human life including a defined strangulation path), all one class below the permanent-disfigurement tier above. Montana's two-tier assault structure has no intermediate tier between misdemeanor assault and felony aggravated assault, so this entry maps to the same aggravated assault statute as first degree above. Mapped to the same felony assault/battery statute's lower tier: a dangerous weapon, acid, or fire, regardless of whether actual bodily injury results. Delaware's second degree assault has one of the longest protected-class lists found in this project, covering on-duty first responders and healthcare/transit workers, pregnant victims, children under 6, and a specific electronic-control-device enhancement for assaults on first responders. North Dakota doesn't use numbered assault degrees; it grades by injury severity across three named tiers (simple assault, assault, aggravated assault), mapped here to the top tier, aggravated assault. Vermont doesn't use numbered assault degrees; its aggravated assault statute internally splits into two penalty bands, mapped here to the more serious band covering serious bodily injury or a deadly weapon. DC's second degree assault equivalent is the middle rung of its five-step ladder, the 'significant bodily injury' tier within its general assault statute, precisely defined (bone fracture, a laceration at least 1 inch long, second-degree-or-worse burns, any loss of consciousness) and capped at 3 years, one step below the weapon and aggravated-assault tiers. Wyoming has no intermediate felony assault tier between its misdemeanor battery statute and its single felony 'aggravated assault and battery' statute, so this slug points to the same aggravated statute as first degree assault, the same treatment given to other clean two-tier (misdemeanor/felony) assault states surveyed. Expansion to the remaining 2 jurisdictions is ongoing.",
  },
  {
    chargePattern: /^(?!.*(?:domestic|sexual))(?:.*assault.*third.*degree|.*third.*degree.*assault|.*simple.*assault)/i,
    slug: "assault-in-the-third-degree",
    plainSummary: "Third degree or simple assault is generally the least serious assault charge. It typically means you caused minor injury, or acted recklessly or with criminal negligence in a way that caused injury. This is usually a misdemeanor. Not every state uses 'third degree' as a label: Ohio simply calls this charge 'assault,' and it can become a felony if the victim is a peace officer or certain other protected workers.",
    keyTerms: [
      {
        term: "Offensive Physical Contact",
        plainMeaning: "Touching someone in a way they didn't want, even without causing injury. In states that separate assault from battery, this is usually charged as battery rather than assault",
        example: "Pushing, grabbing, or spitting on someone"
      },
      {
        term: "Causing Fear",
        plainMeaning: "Making someone reasonably believe they were about to be hurt, even without contact",
        example: "Raising your fist as if to punch, even if you don't follow through"
      },
      {
        term: "Criminal Negligence",
        plainMeaning: "In some states, this charge can apply even without intent or recklessness, if you caused injury with a weapon through a level of carelessness the law treats as criminal",
        example: "Handling a weapon so carelessly that someone is injured, without meaning to hurt them"
      }
    ],
    degreeContext: "In New York, third degree assault (a class A misdemeanor) covers intentional injury, reckless injury, or injury caused by criminal negligence with a weapon. Ohio does not use degree numbers: its plain 'assault' statute is a first degree misdemeanor by default, but becomes a felony (fourth or fifth degree depending on the victim) when committed against a caretaker's dependent, correctional staff, peace officers, or several other protected categories. Florida's closest equivalent is battery, described in the battery entry.",
    sources: [
      { citation: "N.Y. Penal Law § 120.00", jurisdiction: "NY", url: "https://www.nysenate.gov/legislation/laws/PEN/120.00" },
      { citation: "Ohio Rev. Code Ann. § 2903.13", jurisdiction: "OH", url: "https://codes.ohio.gov/ohio-revised-code/section-2903.13" },
      { citation: "Tex. Penal Code § 22.01(a)(2)-(3)", jurisdiction: "TX", url: "https://tcss.legis.texas.gov/resources/PE/htm/PE.22.htm" },
      { citation: "18 Pa.C.S. § 2701(a)(3)", jurisdiction: "PA", url: "https://codes.findlaw.com/pa/title-18-pacsa-crimes-and-offenses/pa-csa-sect-18-2701/" },
      { citation: "Mich. Comp. Laws § 750.81(1)", jurisdiction: "MI", url: "https://codes.findlaw.com/mi/chapter-750-michigan-penal-code/mi-comp-laws-750-81/" },
      { citation: "Wash. Rev. Code § 9A.36.031", jurisdiction: "WA", url: "https://app.leg.wa.gov/rcw/default.aspx?cite=9A.36.031" },
      { citation: "Mass. Gen. Laws ch. 265, § 13A(a)", jurisdiction: "MA", url: "https://malegislature.gov/Laws/GeneralLaws/PartIV/TitleI/Chapter265/Section13A" },
      { citation: "Tenn. Code Ann. § 39-13-101(a)(3)", jurisdiction: "TN", url: "https://codes.findlaw.com/tn/title-39-criminal-offenses/tn-code-sect-39-13-101/" },
      { citation: "Ind. Code § 35-42-2-1(b)(1)", jurisdiction: "IN", url: "https://codes.findlaw.com/in/title-35-criminal-law-and-procedure/in-code-sect-35-42-2-1/" },
      { citation: "Mo. Rev. Stat. § 565.054", jurisdiction: "MO", url: "https://revisor.mo.gov/main/OneSection.aspx?section=565.054" },
      { citation: "Md. Code Ann., Crim. Law § 3-203(a)", jurisdiction: "MD", url: "https://codes.findlaw.com/md/criminal-law/md-code-crim-law-sect-3-203/" },
      { citation: "Wis. Stat. § 940.60(1) (battery)", jurisdiction: "WI", url: "https://docs.legis.wisconsin.gov/statutes/statutes/940/iii/60" },
      { citation: "Colo. Rev. Stat. § 18-3-204", jurisdiction: "CO", url: "https://static.openlaws.us/laws/co/stat/title_18/article_3/part_2/section_18_3_204" },
      { citation: "Minn. Stat. § 609.223", jurisdiction: "MN", url: "https://www.revisor.mn.gov/statutes/cite/609.223" },
      { citation: "S.C. Code Ann. § 16-3-600(E)", jurisdiction: "SC", url: "https://www.scstatehouse.gov/code/t16c003.php" },
      { citation: "Ala. Code § 13A-6-22", jurisdiction: "AL", url: "https://codes.findlaw.com/al/title-13a-criminal-code/al-code-sect-13a-6-22/" },
      { citation: "La. Rev. Stat. § 14:35 (simple battery)", jurisdiction: "LA", url: "https://codes.findlaw.com/la/revised-statutes/la-rev-stat-tit-14-sect-35/" },
      { citation: "Ky. Rev. Stat. Ann. § 508.025", jurisdiction: "KY", url: "https://codes.findlaw.com/ky/title-l-kentucky-penal-code/ky-rev-st-sect-508-025.html" },
      { citation: "Or. Rev. Stat. § 163.165", jurisdiction: "OR", url: "https://www.oregonlegislature.gov/bills_laws/ors/ors163.html" },
      { citation: "Okla. Stat. tit. 21, § 641 (assault); § 642 (battery)", jurisdiction: "OK", url: "https://law.justia.com/codes/oklahoma/title-21/section-21-641/" },
      { citation: "Conn. Gen. Stat. § 53a-61", jurisdiction: "CT", url: "https://codes.findlaw.com/ct/title-53a-penal-code/ct-gen-st-sect-53a-61.html" },
      { citation: "Utah Code Ann. § 76-5-102", jurisdiction: "UT", url: "https://codes.findlaw.com/ut/title-76-utah-criminal-code/ut-code-sect-76-5-102.html" },
      { citation: "Nev. Rev. Stat. § 200.471 (assault)", jurisdiction: "NV", url: "https://www.leg.state.nv.us/nrs/NRS-200.html" },
      { citation: "Iowa Code § 708.1", jurisdiction: "IA", url: "https://law.justia.com/codes/iowa/title-xvi/chapter-708/" },
      { citation: "Ark. Code Ann. § 5-13-207", jurisdiction: "AR", url: "https://law.justia.com/codes/arkansas/title-5-criminal-offenses/ar-code-sect-5-13-207.html" },
      { citation: "Miss. Code Ann. § 97-3-7(1)(a)", jurisdiction: "MS", url: "https://codes.findlaw.com/ms/title-97-crimes/ms-code-sect-97-3-7/" },
      { citation: "Kan. Stat. Ann. § 21-5412(a) (simple assault)", jurisdiction: "KS", url: "https://law.justia.com/codes/kansas/2013/chapter-21/article-54/section-21-5412/" },
      { citation: "N.M. Stat. Ann. § 30-3-1", jurisdiction: "NM", url: "https://law.justia.com/codes/new-mexico/2015/chapter-30/article-3/section-30-3-1/" },
      { citation: "33 L.P.R.A. § 5161 (Código Penal Art. 122)", jurisdiction: "PR", url: "https://law.justia.com/codes/puerto-rico/2020/titulo-33/subtitulo-7/parte-i/capitulo-331/" },
      { citation: "Neb. Rev. Stat. § 28-310", jurisdiction: "NE", url: "https://nebraskalegislature.gov/laws/statutes.php?statute=28-310" },
      { citation: "Idaho Code § 18-903 (battery)", jurisdiction: "ID", url: "https://legislature.idaho.gov/statutesrules/idstat/title18/t18ch9/" },
      { citation: "W. Va. Code § 61-2-9(b) (assault)", jurisdiction: "WV", url: "https://code.wvlegislature.gov/61-2-9/" },
      { citation: "Haw. Rev. Stat. § 707-712", jurisdiction: "HI", url: "https://law.justia.com/codes/hawaii/title-37/chapter-707/section-707-712/" },
      { citation: "N.H. Rev. Stat. Ann. § 631:2-a (simple assault)", jurisdiction: "NH", url: "https://gc.nh.gov/rsa/html/LXII/631/631-2-a.htm" },
      { citation: "17-A M.R.S. § 207", jurisdiction: "ME", url: "https://legislature.maine.gov/statutes/17-A/title17-Asec207.html" },
      { citation: "Mont. Code Ann. § 45-5-201 (assault)", jurisdiction: "MT", url: "https://mca.legmt.gov/bills/mca/title_0450/chapter_0050/part_0020/section_0010/0450-0050-0020-0010.html" },
      { citation: "R.I. Gen. Laws § 11-5-3 (simple assault or battery)", jurisdiction: "RI", url: "http://webserver.rilegislature.gov/Statutes/TITLE11/11-5/11-5-3.HTM" },
      { citation: "Del. Code Ann. tit. 11, § 611", jurisdiction: "DE", url: "https://delcode.delaware.gov/title11/c005/sc02/index.html" },
      { citation: "N.D. Cent. Code § 12.1-17-01 (simple assault)", jurisdiction: "ND", url: "https://www.ndlegis.gov/cencode/t12-1c17.pdf" },
      { citation: "13 V.S.A. § 1023 (simple assault)", jurisdiction: "VT", url: "https://codes.findlaw.com/vt/title-13-crimes-and-criminal-procedure/vt-st-tit-13-sect-1023/" },
      { citation: "D.C. Code § 22-404(a)", jurisdiction: "DC", url: "https://code.dccouncil.gov/us/dc/council/code/sections/22-404" },
      { citation: "Wyo. Stat. § 6-2-501(a)", jurisdiction: "WY", url: "https://www.wyoleg.gov/statutes/compress/title06.pdf" }
    ],
    dataConfidence: "medium",
    lastVerified: "2026-08",
    notes: "Verified against the original 10 anchor jurisdictions plus TX, PA, MI, WA, MA, TN, IN, MO, MD, WI, CO, MN, and SC. CA and VA do not use this term (see the battery entry). Washington and Missouri are both notable outliers: their third degree assault is a felony (WA class C, MO class E, Missouri's lowest felony class), not a misdemeanor like every other state's lowest or middle assault tier surveyed so far. Tennessee's own assault statute explicitly states it has no third-degree category; its two misdemeanor tiers (A and B) are the closest structural equivalent. Indiana and Wisconsin go further still: neither has an assault concept at all, so this maps to the base tier of each state's battery statute. Maryland also has no third degree; this maps to the same base second-degree misdemeanor statute. CO does have a genuine third degree assault, a misdemeanor, and its own statute explicitly notes the required injury need not be crippling or incapacitating. MN's third degree assault is, like Washington's and Missouri's, a felony, and includes a dedicated child-victim provision distinct from its general substantial-bodily-harm test. SC's third degree, its lowest tier, is a straightforward misdemeanor covering unlawfully injuring or attempting to injure someone. AL's third degree is a Class A misdemeanor covering intentional, reckless, or criminally-negligent-with-a-weapon injury, plus a dedicated path for injuring a peace officer while intending to prevent them from performing a lawful duty. LA is mapped to simple battery, its base misdemeanor touching-without-consent offense; LA's separately named 'simple assault' (no touching, no weapon) is an even lower tier, covered in this category's general description rather than mapped to its own slug. KY's third degree assault is structurally unusual: rather than a general lower-severity tier, it is a protected-class statute covering injury to peace officers, healthcare workers, firefighters, and other public-facing workers on duty; this project's underlying citation database had mismapped this slug to KY's fourth degree (general-victim) statute instead, a genuine citation error (not a false 'needs_review' flag) caught and corrected here. OR's third degree, unlike Kentucky's, is a genuine middling-severity felony tier covering reckless weapon-based injury, with a protected-victim path of its own for transit operators and emergency responders and an enhancement to a higher felony class if committed while driving impaired. OK is mapped to its base assault and battery statutes, misdemeanors on their own; Oklahoma is one of the few states surveyed, along with Louisiana, with genuinely separate assault and battery definitions rather than one combined or interchangeable concept. CT's third degree, though a misdemeanor overall, carries its own mandatory non-suspendable one-year sentence for the weapon-based path specifically, an unusual combination of a low base classification with a steep mandatory floor. UT is mapped to its base 'assault' statute (a misdemeanor, not a felony degree); unusually, the statute explicitly states that causing serious bodily injury is not a defense to this lesser charge, preserving prosecutorial discretion to charge down even from a severe injury. NV is mapped to its actual, separately named 'assault' statute (threat or attempt of force, no contact required), since Nevada keeps assault and battery as genuinely distinct crimes rather than degrees of one offense. IA is mapped to its base assault definition, which unusually covers BOTH an actual injurious/offensive touching AND a mere threat of one within the same single statute, rather than splitting them the way Nevada, Louisiana, and Oklahoma do. AR's third degree is its base misdemeanor assault tier; this project's underlying citation database had this slug pointing to what is actually Arkansas's FIRST degree assault statute, a genuine off-by-two-tiers mismapping corrected after independently confirming the text of all three assault-ladder sections. MS is mapped to simple assault's base subsection specifically, its lowest general tier. KS is mapped to its base simple assault tier: knowingly placing another person in reasonable apprehension of immediate bodily harm, no touching or weapon required. NM's base assault statute is notably broad, covering not just an attempted battery or menacing conduct but also pure insulting language impugning someone's honor or reputation, a words-only path not seen in other states surveyed. Puerto Rico's base 'agresión' statute is mapped here as the least serious tier; unlike Louisiana, Oklahoma, Nevada, Arkansas, Kansas, and New Mexico, Puerto Rico does not keep a genuinely separate no-touching threat-only assault statute alongside a touching-based battery statute, so this entry and the battery entry below cite the same statute. Nebraska's base assault tier is unusual in one respect: it downgrades from a Class I misdemeanor to a lesser Class II misdemeanor specifically when the offense happens during a fight or scuffle entered into by mutual consent, a mutual-combat carve-out not seen quite this way in other states surveyed. Mapped to Idaho's base battery statute, any willful and unlawful use of force or violence on another person; unusually, the maximum jail term doubles from 6 months to a year specifically when the defendant knew the victim was pregnant, an enhancement not seen in other states surveyed. Mapped to West Virginia's base misdemeanor 'assault': an unlawful attempt to commit a violent injury, or an act placing another in reasonable apprehension of one, no contact required, the lighter half of West Virginia's genuine assault/battery split. Hawaii's base assault tier reduces to a petty misdemeanor, one step lighter than the standard misdemeanor, specifically when the injury happens during a mutually-consented-to fight, the same mutual-combat downgrade pattern found in Nebraska. New Hampshire's second degree assault mirrors first degree's child-victim provision at a lower culpability threshold (purposeful/knowing bodily injury rather than serious bodily injury) to a child under 13. Maine's base assault statute already covers bodily injury OR offensive physical contact in one offense, with a mandatory minimum $300 fine that generally can't be suspended, and elevates by one class when an adult commits it against a victim under 6. Montana's single base assault statute already covers both no-contact threat conduct and actual physical contact within one offense, so no separate battery statute is needed. Rhode Island's base tier combines assault and battery into a single misdemeanor offense rather than splitting no-contact threats from actual physical contact. Delaware's base assault statute covers physical injury directly, whether intentional, reckless, or (with a deadly weapon) criminally negligent, so no separate battery statute is needed. Mapped to North Dakota's middle severity tier, literally named just 'Assault': causing substantial bodily injury, a lower threshold than aggravated assault's serious bodily injury requirement. Mapped to aggravated assault's lower penalty band: non-consensual drugging, interfering with a law enforcement officer's duties, or an armed threat. DC's base assault tier requires no injury at all, just an assault or a credible menacing threat, and is capped at 180 days, the only misdemeanor rung on its five-step assault ladder. Wyoming's base assault tier, 'simple assault,' is unusually light: a fine-only misdemeanor capped at $750 with no possible jail time at all, a genuinely rare structural choice among states surveyed, where attempting to cause bodily injury without actually causing it carries less exposure than nearly anywhere else. Expansion to the remaining 2 jurisdictions is ongoing.",
  },
  {
    chargePattern: /aggravated(?!.*sexual).*assault/i,
    slug: "aggravated-assault",
    plainSummary: "In most states, aggravated assault means a basic assault charge made more serious by certain factors, usually a deadly weapon, intent to commit a felony, or serious injury. Ohio is a notable exception: its 'aggravated assault' statute is actually a mitigated charge, not an enhanced one. It applies when someone commits what would otherwise be felonious assault, but did so while under sudden passion or rage caused by serious provocation from the victim, similar to how voluntary manslaughter is a reduced version of murder.",
    keyTerms: [
      {
        term: "Serious Bodily Injury",
        plainMeaning: "Injuries beyond minor bruises or cuts. Injuries that risk death, require surgery, or cause permanent damage",
        example: "Deep wounds, broken bones, head trauma, or injuries requiring hospitalization"
      },
      {
        term: "Deadly Weapon",
        plainMeaning: "Any object capable of causing death or serious harm when used to attack someone",
        example: "Guns, knives, bottles, cars, or even hands if you're trained in fighting"
      },
      {
        term: "Sudden Passion or Rage (Ohio's mitigating version)",
        plainMeaning: "In Ohio only, this charge can apply as a REDUCED charge when the defendant acted under sudden passion or rage brought on by serious provocation from the victim, not as an enhancement",
        example: "A person who causes serious harm during a sudden physical confrontation they did not start"
      }
    ],
    degreeContext: "In California, Florida, and most states, aggravated assault (or its equivalent) is more serious than simple assault because of the weapon involved, the severity of injuries, or intent to commit a felony, and is usually a felony. Florida's aggravated assault specifically requires either a deadly weapon without intent to kill, or intent to commit a felony (a third degree felony). Ohio inverts this: its aggravated assault (a fourth degree felony, more serious if the victim is a peace officer) is a mitigated version of felonious assault, available only when the defendant acted under sudden passion or rage from serious provocation. New York and Virginia do not use the term 'aggravated assault' as a separate category; their most serious non-lethal assault charges are covered under first degree assault and malicious wounding instead.",
    sources: [
      { citation: "Cal. Penal Code § 245", jurisdiction: "CA", url: "https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=PEN&sectionNum=245." },
      { citation: "Fla. Stat. § 784.021", jurisdiction: "FL", url: "https://www.flsenate.gov/Laws/Statutes/2024/784.021" },
      { citation: "Ohio Rev. Code Ann. § 2903.12", jurisdiction: "OH", url: "https://codes.ohio.gov/ohio-revised-code/section-2903.12" },
      { citation: "Tex. Penal Code § 22.02", jurisdiction: "TX", url: "https://tcss.legis.texas.gov/resources/PE/htm/PE.22.htm" },
      { citation: "18 Pa.C.S. § 2702", jurisdiction: "PA", url: "https://codes.findlaw.com/pa/title-18-pacsa-crimes-and-offenses/pa-csa-sect-18-2702/" },
      { citation: "Mich. Comp. Laws § 750.81a", jurisdiction: "MI", url: "https://codes.findlaw.com/mi/chapter-750-michigan-penal-code/mi-comp-laws-750-81a/" },
      { citation: "Wash. Rev. Code § 9A.36.011", jurisdiction: "WA", url: "https://app.leg.wa.gov/rcw/default.aspx?cite=9A.36.011" },
      { citation: "Mass. Gen. Laws ch. 265, § 13A(b)", jurisdiction: "MA", url: "https://malegislature.gov/Laws/GeneralLaws/PartIV/TitleI/Chapter265/Section13A" },
      { citation: "Tenn. Code Ann. § 39-13-102", jurisdiction: "TN", url: "https://codes.findlaw.com/tn/title-39-criminal-offenses/tn-code-sect-39-13-102/" },
      { citation: "Ind. Code § 35-42-2-1.5 (aggravated battery)", jurisdiction: "IN", url: "https://codes.findlaw.com/in/title-35-criminal-law-and-procedure/in-code-sect-35-42-2-1-5/" },
      { citation: "Mo. Rev. Stat. § 565.050 (assault, first degree)", jurisdiction: "MO", url: "https://revisor.mo.gov/main/OneSection.aspx?section=565.050" },
      { citation: "Md. Code Ann., Crim. Law § 3-202 (assault, first degree)", jurisdiction: "MD", url: "https://codes.findlaw.com/md/criminal-law/md-code-crim-law-sect-3-202/" },
      { citation: "Wis. Stat. § 940.60(3) (aggravated battery)", jurisdiction: "WI", url: "https://docs.legis.wisconsin.gov/statutes/statutes/940/iii/60" },
      { citation: "Colo. Rev. Stat. § 18-3-203 (assault, second degree)", jurisdiction: "CO", url: "https://static.openlaws.us/laws/co/stat/title_18/article_3/part_2/section_18_3_203" },
      { citation: "Minn. Stat. § 609.221 (assault, first degree)", jurisdiction: "MN", url: "https://www.revisor.mn.gov/statutes/cite/609.221" },
      { citation: "S.C. Code Ann. § 16-3-600(B)", jurisdiction: "SC", url: "https://www.scstatehouse.gov/code/t16c003.php" },
      { citation: "Ala. Code § 13A-6-20", jurisdiction: "AL", url: "https://codes.findlaw.com/al/title-13a-criminal-code/al-code-sect-13a-6-20/" },
      { citation: "La. Rev. Stat. § 14:37", jurisdiction: "LA", url: "https://codes.findlaw.com/la/revised-statutes/la-rev-stat-tit-14-sect-37/" },
      { citation: "Ky. Rev. Stat. Ann. § 508.010", jurisdiction: "KY", url: "https://codes.findlaw.com/ky/title-l-kentucky-penal-code/ky-rev-st-sect-508-010.html" },
      { citation: "Or. Rev. Stat. § 163.185", jurisdiction: "OR", url: "https://www.oregonlegislature.gov/bills_laws/ors/ors163.html" },
      { citation: "Okla. Stat. tit. 21, § 646", jurisdiction: "OK", url: "https://law.justia.com/codes/oklahoma/title-21/section-21-646/" },
      { citation: "Conn. Gen. Stat. § 53a-59", jurisdiction: "CT", url: "https://codes.findlaw.com/ct/title-53a-penal-code/ct-gen-st-sect-53a-59.html" },
      { citation: "Utah Code Ann. § 76-5-103", jurisdiction: "UT", url: "https://codes.findlaw.com/ut/title-76-utah-criminal-code/ut-code-sect-76-5-103.html" },
      { citation: "Nev. Rev. Stat. § 200.471", jurisdiction: "NV", url: "https://www.leg.state.nv.us/nrs/NRS-200.html" },
      { citation: "Iowa Code § 708.2(1)", jurisdiction: "IA", url: "https://law.justia.com/codes/iowa/title-xvi/chapter-708/section-708-2/" },
      { citation: "Ark. Code Ann. § 5-13-204", jurisdiction: "AR", url: "https://law.justia.com/codes/arkansas/section-5-13-204/" },
      { citation: "Miss. Code Ann. § 97-3-7(2)(a)", jurisdiction: "MS", url: "https://codes.findlaw.com/ms/title-97-crimes/ms-code-sect-97-3-7/" },
      { citation: "Kan. Stat. Ann. § 21-5412(b)", jurisdiction: "KS", url: "https://law.justia.com/codes/kansas/2013/chapter-21/article-54/section-21-5412/" },
      { citation: "N.M. Stat. Ann. § 30-3-2", jurisdiction: "NM", url: "https://law.justia.com/codes/new-mexico/2018/chapter-30/article-3/section-30-3-2/" },
      { citation: "33 L.P.R.A. § 5162 (Código Penal Art. 123)", jurisdiction: "PR", url: "https://law.justia.com/codes/puerto-rico/2019/titulo-33/subtitulo-7/parte-i/capitulo-331/5162/" },
      { citation: "Neb. Rev. Stat. § 28-308 (first degree assault)", jurisdiction: "NE", url: "https://nebraskalegislature.gov/laws/statutes.php?statute=28-308" },
      { citation: "Idaho Code § 18-905", jurisdiction: "ID", url: "https://legislature.idaho.gov/statutesrules/idstat/title18/t18ch9/" },
      { citation: "W. Va. Code § 61-2-9(a) (malicious wounding)", jurisdiction: "WV", url: "https://code.wvlegislature.gov/61-2-9/" },
      { citation: "Haw. Rev. Stat. § 707-710", jurisdiction: "HI", url: "https://law.justia.com/codes/hawaii/title-37/chapter-707/section-707-710/" },
      { citation: "N.H. Rev. Stat. Ann. § 631:1", jurisdiction: "NH", url: "https://law.justia.com/codes/new-hampshire/2022/title-lxii/title-631/section-631-1/" },
      { citation: "17-A M.R.S. § 208", jurisdiction: "ME", url: "https://legislature.maine.gov/statutes/17-A/title17-Asec208.html" },
      { citation: "Mont. Code Ann. § 45-5-202", jurisdiction: "MT", url: "https://mca.legmt.gov/bills/mca/title_0450/chapter_0050/part_0020/section_0020/0450-0050-0020-0020.html" },
      { citation: "R.I. Gen. Laws § 11-5-2", jurisdiction: "RI", url: "http://webserver.rilegislature.gov/Statutes/TITLE11/11-5/11-5-2.HTM" },
      { citation: "Del. Code Ann. tit. 11, § 613", jurisdiction: "DE", url: "https://delcode.delaware.gov/title11/c005/sc02/index.html" },
      { citation: "N.D. Cent. Code § 12.1-17-02", jurisdiction: "ND", url: "https://www.ndlegis.gov/cencode/t12-1c17.pdf" },
      { citation: "13 V.S.A. § 1024", jurisdiction: "VT", url: "https://codes.findlaw.com/vt/title-13-crimes-and-criminal-procedure/vt-st-tit-13-sect-1024/" },
      { citation: "D.C. Code § 22-404.01", jurisdiction: "DC", url: "https://code.dccouncil.gov/us/dc/council/code/sections/22-404.01" },
      { citation: "Wyo. Stat. § 6-2-502", jurisdiction: "WY", url: "https://www.wyoleg.gov/statutes/compress/title06.pdf" }
    ],
    dataConfidence: "medium",
    lastVerified: "2026-08",
    notes: "Verified against the original 10 anchor jurisdictions plus TX, PA, MI, WA, MA, TN, IN, MO, MD, WI, CO, MN, and SC. NY and VA do not use 'aggravated assault' as a distinct category; see the assault-in-the-first-degree entry for their equivalents. WA, MO, MD, CO, MN, and SC don't use the term either; CO's equivalent is second degree assault rather than first, and SC's actual term is 'assault and battery of a high and aggravated nature.' MI, MA, and TN all do use 'aggravated' as a named enhanced tier of their assault statutes. IN and WI both use 'aggravated battery,' consistent with having no separate assault concept at all. MN's underlying citation database had pointed this entry to Minn. Stat. § 609.225, which was repealed by the state legislature in 1979; that stale citation was caught and corrected here to point to first degree assault instead. Alabama also doesn't use the term at all; the state's own citation database maps this concept to first degree assault, the same statute mapped for that entry directly. Louisiana is one of the few states surveyed where 'aggravated assault' is the actual, literal statute name: an assault (no touching required) committed with a dangerous weapon, with a 2021 amendment adding a mandatory minimum 120-day non-suspendable sentence when committed against a retail employee during a theft. Kentucky doesn't use the term either; the state's own citation database maps this concept to first degree assault, the same statute mapped for that entry directly. Oregon also doesn't use the term; its citation database maps this concept to first degree assault as well. Oklahoma is a rare exception where the term is the actual, literal statute name: 'aggravated assault and battery,' with 'great bodily injury' itself statutorily defined as a bone fracture, protracted disfigurement, protracted loss or impairment of a body part or organ, or a substantial risk of death. Connecticut doesn't use the term either; its citation database maps this concept to first degree assault as well. Utah is another rare exception where the term is the actual, literal statute name: 'aggravated assault,' graded from third degree felony up to first degree depending on injury severity and whether the victim is a law enforcement officer. Nevada doesn't use the term; it's mapped to the weapon-enhanced tier of its base assault statute instead. Iowa doesn't use the term either; its own citation database maps this concept to the intent-to-inflict-serious-injury tier of the general assault statute, the same tier mapped for the first-degree entry. Arkansas is a rare exception where 'aggravated assault' is a real, literally named statute, and unlike its own base assault ladder (all misdemeanors), aggravated assault is a felony: extreme-indifference conduct creating a substantial danger of death or serious injury, displaying a firearm that way, or strangulation, with explicit carve-outs for officers acting in their duty and legitimate self-defense. Mississippi is another rare exception where 'aggravated assault' is the actual, literal statute name: attempting or causing serious injury (including under extreme-indifference circumstances), causing injury with a deadly weapon, or injuring a child boarding or exiting a school bus, a specific path not seen in other states surveyed. Kansas also has a real, literally named 'aggravated assault' statute: assault with a deadly weapon, while disguised to conceal identity, or with intent to commit a felony. New Mexico's own 'aggravated assault' statute matches Kansas's almost element-for-element: deadly weapon, disguise to conceal identity, or intent to commit any felony. Puerto Rico's 'agresión grave' is its aggravated-assault statute, scaled entirely by resulting injury severity (8 years fixed for hospitalization, 15 years fixed for a mutilating injury) rather than a weapon-based or intent-based test. Nebraska has no 'aggravated assault' terminology; first degree assault (serious bodily injury, intentional or knowing) is mapped here as the closest equivalent. 'Aggravated assault' is Idaho's literal statute name (§18-905): a threat or attempt to injure with a deadly weapon, means likely to produce great bodily harm, or a caustic chemical, without actual contact or intent to kill. West Virginia has no 'aggravated assault' terminology; malicious wounding, the most serious tier of its four-tier assault/battery statute, is mapped here as the closest equivalent. Hawaii has no 'aggravated assault' terminology; first degree assault, its most serious non-lethal tier, is mapped here as the closest equivalent. New Hampshire's base 'simple assault' statute has an unusually light mutual-combat downgrade: conduct during a mutually-consented-to fight drops all the way to a violation, not merely a lesser misdemeanor, the lightest such downgrade found in this project. 'Aggravated assault' is Maine's literal statute name, grading bodily injury across four distinct paths (substantial risk of death, permanent disfigurement, a dangerous weapon, or extreme indifference including strangulation) into two felony classes. 'Aggravated assault' is Montana's literal statute name for its only felony-level general assault offense. Rhode Island has no 'aggravated assault' terminology; a separate, more specific statute (§11-5-1) covers assault committed with intent to then commit murder, robbery, sexual assault, or burglary, a distinctive assault-with-intent-to-commit-a-further-felony framing not seen quite this way in other states surveyed. Delaware has no 'aggravated assault' terminology; first degree assault, its most serious general assault tier, is mapped here as the closest equivalent. North Dakota's base 'simple assault' tier elevates from misdemeanor to felony specifically when the victim is a peace officer, correctional employee, judicial participant, or on-duty first responder. Vermont's base assault tier reduces its maximum from 1 year to 60 days specifically when the injury happened during a mutually-consented fight. DC is one of the few jurisdictions surveyed where 'aggravated assault' is the state's own literal statutory term rather than a mapped equivalent: knowing or purposeful serious bodily injury, or extreme-indifference conduct creating and causing a grave risk of it, up to 10 years. Wyoming is one of the few jurisdictions surveyed where 'aggravated assault' is the state's own literal statutory term, 'aggravated assault and battery,' rather than a mapped equivalent, covering serious-bodily-injury, deadly-weapon, drawn-weapon-threat, and known-pregnancy paths, with a separate harsher tier for female genital mutilation on a minor (5 to 25 years). Expansion to the remaining 2 jurisdictions is ongoing.",
  },
  {
    chargePattern: /assault.*deadly.*weapon|adw/i,
    slug: "assault-with-a-deadly-weapon",
    plainSummary: "Assault with a deadly weapon means you attacked, or in some states threatened, someone while using an object that could kill or seriously injure them. The weapon doesn't have to be a gun or knife: courts have found many everyday objects to qualify. Florida does not have a separate 'assault with a deadly weapon' statute; the weapon element there is simply one way to commit aggravated assault.",
    keyTerms: [
      {
        term: "Deadly Weapon",
        plainMeaning: "Any object that could cause death or serious injury when used to attack",
        example: "Guns, knives, bats, bottles, cars, or heavy objects"
      },
      {
        term: "Assault",
        plainMeaning: "Either hitting someone or making them fear you're about to hit them, though the exact definition of 'assault' as an act varies by state",
        example: "Swinging at someone or pointing a weapon at them"
      },
      {
        term: "Force Likely to Produce Great Bodily Injury",
        plainMeaning: "In some states, this charge does not actually require a weapon. Using enough physical force to be likely to cause serious injury can qualify on its own",
        example: "Repeatedly striking someone with fists hard enough to risk serious injury, with no weapon involved"
      }
    ],
    degreeContext: "Using a weapon generally elevates a simple assault to a much more serious charge. In California, this charge (Penal Code § 245) covers both assault with a deadly weapon and assault by means of force likely to produce great bodily injury, as alternative ways to commit the same offense, punishable by 2 to 4 years in state prison. In New York, the weapon element appears within assault in the second degree (a class D felony) alongside several other ways to commit that charge. Ohio calls this 'felonious assault' (a second degree felony, elevated to first degree if the victim is a peace officer). Florida folds the weapon element into its aggravated assault statute rather than having a separate charge.",
    sources: [
      { citation: "Cal. Penal Code § 245(a)(1)", jurisdiction: "CA", url: "https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=PEN&sectionNum=245." },
      { citation: "N.Y. Penal Law § 120.05(2)", jurisdiction: "NY", url: "https://www.nysenate.gov/legislation/laws/PEN/120.05" },
      { citation: "Va. Code Ann. § 18.2-51 (malicious wounding)", jurisdiction: "VA", url: "https://law.lis.virginia.gov/vacode/18.2-51/" },
      { citation: "Ohio Rev. Code Ann. § 2903.11 (felonious assault)", jurisdiction: "OH", url: "https://codes.ohio.gov/ohio-revised-code/section-2903.11" },
      { citation: "Tex. Penal Code § 22.02(a)(2)", jurisdiction: "TX", url: "https://tcss.legis.texas.gov/resources/PE/htm/PE.22.htm" },
      { citation: "18 Pa.C.S. § 2702(a)(4)", jurisdiction: "PA", url: "https://codes.findlaw.com/pa/title-18-pacsa-crimes-and-offenses/pa-csa-sect-18-2702/" },
      { citation: "Mich. Comp. Laws § 750.82 (felonious assault)", jurisdiction: "MI", url: "https://codes.findlaw.com/mi/chapter-750-michigan-penal-code/mi-comp-laws-750-82/" },
      { citation: "Wash. Rev. Code § 9A.36.021(1)(c)", jurisdiction: "WA", url: "https://app.leg.wa.gov/rcw/default.aspx?cite=9A.36.021" },
      { citation: "Mass. Gen. Laws ch. 265, § 15B", jurisdiction: "MA", url: "https://malegislature.gov/Laws/GeneralLaws/PartIV/TitleI/Chapter265/Section15B" },
      { citation: "Tenn. Code Ann. § 39-13-102(a)(1)(A)(iii)", jurisdiction: "TN", url: "https://codes.findlaw.com/tn/title-39-criminal-offenses/tn-code-sect-39-13-102/" },
      { citation: "Ind. Code § 35-42-2-1(c)(1)", jurisdiction: "IN", url: "https://codes.findlaw.com/in/title-35-criminal-law-and-procedure/in-code-sect-35-42-2-1/" },
      { citation: "Mo. Rev. Stat. § 565.052(1)(1)", jurisdiction: "MO", url: "https://revisor.mo.gov/main/OneSection.aspx?section=565.052" },
      { citation: "Md. Code Ann., Crim. Law § 3-202(a)(1)", jurisdiction: "MD", url: "https://codes.findlaw.com/md/criminal-law/md-code-crim-law-sect-3-202/" },
      { citation: "Wis. Stat. § 940.60(3)", jurisdiction: "WI", url: "https://docs.legis.wisconsin.gov/statutes/statutes/940/iii/60" },
      { citation: "Colo. Rev. Stat. § 18-3-202(1)(b)", jurisdiction: "CO", url: "https://static.openlaws.us/laws/co/stat/title_18/article_3/part_2/section_18_3_202" },
      { citation: "Minn. Stat. § 609.222", jurisdiction: "MN", url: "https://www.revisor.mn.gov/statutes/cite/609.222" },
      { citation: "S.C. Code Ann. § 16-3-600(E)(1)", jurisdiction: "SC", url: "https://www.scstatehouse.gov/code/t16c003.php" },
      { citation: "Ala. Code § 13A-6-20(a)(1)", jurisdiction: "AL", url: "https://codes.findlaw.com/al/title-13a-criminal-code/al-code-sect-13a-6-20/" },
      { citation: "La. Rev. Stat. § 14:37", jurisdiction: "LA", url: "https://codes.findlaw.com/la/revised-statutes/la-rev-stat-tit-14-sect-37/" },
      { citation: "Ky. Rev. Stat. Ann. § 508.010(1)(a)", jurisdiction: "KY", url: "https://codes.findlaw.com/ky/title-l-kentucky-penal-code/ky-rev-st-sect-508-010.html" },
      { citation: "Or. Rev. Stat. § 163.185(1)(a)", jurisdiction: "OR", url: "https://www.oregonlegislature.gov/bills_laws/ors/ors163.html" },
      { citation: "Okla. Stat. tit. 21, § 645", jurisdiction: "OK", url: "https://law.justia.com/codes/oklahoma/title-21/section-21-645/" },
      { citation: "Conn. Gen. Stat. § 53a-59(a)(1)", jurisdiction: "CT", url: "https://codes.findlaw.com/ct/title-53a-penal-code/ct-gen-st-sect-53a-59.html" },
      { citation: "Utah Code Ann. § 76-5-103", jurisdiction: "UT", url: "https://codes.findlaw.com/ut/title-76-utah-criminal-code/ut-code-sect-76-5-103.html" },
      { citation: "Nev. Rev. Stat. § 200.471(2)(b)", jurisdiction: "NV", url: "https://www.leg.state.nv.us/nrs/NRS-200.html" },
      { citation: "Iowa Code § 708.1", jurisdiction: "IA", url: "https://law.justia.com/codes/iowa/title-xvi/chapter-708/" },
      { citation: "Ark. Code Ann. § 5-13-201(a)(1) (battery, first degree)", jurisdiction: "AR", url: "https://law.justia.com/codes/arkansas/2019/title-5/subtitle-2/chapter-13/subchapter-2/section-5-13-201/" },
      { citation: "Miss. Code Ann. § 97-3-7(2)(a)(ii)", jurisdiction: "MS", url: "https://codes.findlaw.com/ms/title-97-crimes/ms-code-sect-97-3-7/" },
      { citation: "Kan. Stat. Ann. § 21-5413(b)(1)(B) (aggravated battery)", jurisdiction: "KS", url: "https://law.justia.com/codes/kansas/2014/chapter-21/article-54/section-21-5413/" },
      { citation: "N.M. Stat. Ann. § 30-3-2(A)", jurisdiction: "NM", url: "https://law.justia.com/codes/new-mexico/2018/chapter-30/article-3/section-30-3-2/" },
      { citation: "33 L.P.R.A. § 5162 (Código Penal Art. 123)", jurisdiction: "PR", url: "https://law.justia.com/codes/puerto-rico/2019/titulo-33/subtitulo-7/parte-i/capitulo-331/5162/" },
      { citation: "Neb. Rev. Stat. § 28-309 (dangerous instrument path)", jurisdiction: "NE", url: "https://nebraskalegislature.gov/laws/statutes.php?statute=28-309" },
      { citation: "Idaho Code § 18-905", jurisdiction: "ID", url: "https://legislature.idaho.gov/statutesrules/idstat/title18/t18ch9/" },
      { citation: "W. Va. Code § 61-2-9(a)", jurisdiction: "WV", url: "https://code.wvlegislature.gov/61-2-9/" },
      { citation: "Haw. Rev. Stat. § 707-711(1)(d)", jurisdiction: "HI", url: "https://law.justia.com/codes/hawaii/title-37/chapter-707/section-707-711/" },
      { citation: "N.H. Rev. Stat. Ann. § 631:1(b)", jurisdiction: "NH", url: "https://law.justia.com/codes/new-hampshire/2022/title-lxii/title-631/section-631-1/" },
      { citation: "17-A M.R.S. § 208(1)(B)", jurisdiction: "ME", url: "https://legislature.maine.gov/statutes/17-A/title17-Asec208.html" },
      { citation: "Mont. Code Ann. § 45-5-202", jurisdiction: "MT", url: "https://mca.legmt.gov/bills/mca/title_0450/chapter_0050/part_0020/section_0020/0450-0050-0020-0020.html" },
      { citation: "R.I. Gen. Laws § 11-5-2", jurisdiction: "RI", url: "http://webserver.rilegislature.gov/Statutes/TITLE11/11-5/11-5-2.HTM" },
      { citation: "Del. Code Ann. tit. 11, § 613", jurisdiction: "DE", url: "https://delcode.delaware.gov/title11/c005/sc02/index.html" },
      { citation: "N.D. Cent. Code § 12.1-17-02(1)(b), (d)", jurisdiction: "ND", url: "https://www.ndlegis.gov/cencode/t12-1c17.pdf" },
      { citation: "13 V.S.A. § 1024", jurisdiction: "VT", url: "https://codes.findlaw.com/vt/title-13-crimes-and-criminal-procedure/vt-st-tit-13-sect-1024/" },
      { citation: "D.C. Code § 22-402", jurisdiction: "DC", url: "https://code.dccouncil.gov/us/dc/council/code/sections/22-402" },
      { citation: "Wyo. Stat. § 6-2-502(a)(ii)", jurisdiction: "WY", url: "https://www.wyoleg.gov/statutes/compress/title06.pdf" }
    ],
    dataConfidence: "medium",
    lastVerified: "2026-08",
    notes: "Verified against 9 of the original 10 anchor jurisdictions (all but IL, which has no separate citation for this specific term and is covered under aggravated-assault instead) plus TX, PA, MI, WA, MA, TN, IN, MO, MD, WI, CO, MN, and SC. FL does not have a separate statute; see the aggravated-assault entry. Michigan calls its weapon-based assault charge 'felonious assault,' a distinct statute (§750.82) from its unarmed aggravated-assault and great-bodily-harm charges. Massachusetts also has a dedicated dangerous-weapon assault statute (§15B) with its own enhanced mandatory minimums for repeat offenses against elderly victims. Tennessee folds the deadly-weapon path into its aggravated assault statute rather than a separate one; Indiana folds it into the felony tier of its battery statute; Missouri folds it into second degree assault; Colorado folds it into first degree assault as one of several intent-based paths. Maryland's first-degree assault statute is unusually written specifically around firearms rather than deadly weapons generally. Wisconsin's August 2025 recodification (§940.19 to §940.60) removed the older explicit standalone deadly-weapon subsection; weapon-related great bodily harm now falls within the aggravated battery tiers, marked medium confidence here pending a closer look at whether a distinct weapon-specific provision still exists elsewhere in the recodified chapter. Minnesota is unusual in the opposite direction from most states: rather than folding a weapon element into a broader assault charge, its second degree assault statute is built entirely around the weapon, making it its own dedicated charge. SC's entry (a subsection of its third degree assault statute) is marked medium confidence pending independent confirmation of the exact weapon-specific text. Alabama also folds the deadly-weapon path into its first degree assault statute rather than a separate one, the same pattern as Tennessee's aggravated assault and Missouri's second degree assault. Louisiana has no separate assault-with-a-deadly-weapon statute distinct from aggravated assault; they are the identical offense, so this entry and the aggravated-assault entry point to the same citation. Kentucky also folds the deadly-weapon path into its first degree assault statute rather than a separate one, the same pattern as Alabama. Oregon does too, folding the weapon path into its first degree assault statute. Oklahoma has its own genuinely separate, literally named weapon statute for this concept ('assault, battery, or assault and battery with a dangerous weapon'), distinct from its aggravated assault and battery statute. Connecticut also folds the weapon path into its first degree assault statute, the same subsection that carries the 5-year non-suspendable minimum. Utah folds the weapon path directly into its aggravated assault statute as well; using a dangerous weapon or motor vehicle is the primary trigger for the offense itself, not an add-on to a separate crime. Nevada's weapon path is a direct subsection of assault (the threat-based crime) rather than battery, meaning a weapon threat alone qualifies without any actual contact. Iowa has no standalone deadly-weapon assault statute; a weapon element is folded into the general assault statute two different ways: displaying or pointing a weapon threateningly is itself one of the base definitions of assault, and separately, using or displaying a weapon during any assault elevates the penalty to an aggravated misdemeanor regardless of which base-assault path applies. Arkansas has no standalone deadly-weapon assault statute either; the weapon-based injury path is a subsection of Battery in the First Degree specifically, not the assault ladder, since Arkansas's assault statutes require no touching at all. Mississippi's felony-level deadly-weapon path is a subsection of aggravated assault; this project's underlying citation database had instead pointed this entry to simple assault's negligent-deadly-weapon subsection, a lesser misdemeanor path for unintentional injury, corrected here to the felony-level intentional path that better matches what other states call assault with a deadly weapon. Kansas's deadly-weapon injury path also lives in its BATTERY statute rather than assault, since Kansas assault never requires touching at all; unlike the other Kansas assault-ladder entries, this specific citation was already correctly pointed at battery in the underlying database, so no correction was needed here. New Mexico's deadly-weapon path runs the other direction: it is a literal subsection of the ASSAULT statute ('assaulting or striking at another with a deadly weapon'), and this project's underlying citation database had it mismapped to New Mexico's BATTERY statute instead, corrected here after independently confirming the subsection text. Puerto Rico has no standalone deadly-weapon assault statute; a weapon-involved assault is prosecuted under the same 'agresión grave' statute as any other aggravated assault and graded by the resulting injury rather than the fact of a weapon. The precise treatment of weapon use as an independent aggravating circumstance within that statute's subsections was not independently confirmed against full statutory text, so this entry is marked lower confidence than most in this project. Nebraska has no standalone deadly-weapon-assault statute; the dangerous-instrument path within second degree assault, covering both intentional bodily injury and reckless serious bodily injury caused with a dangerous instrument, is mapped here as the closest equivalent. Idaho has no standalone deadly-weapon-assault statute; the deadly-weapon prong of aggravated assault, which explicitly reaches even an unloaded or inoperable firearm, is its literal equivalent, the same statute cited for aggravated assault above. West Virginia has no standalone deadly-weapon-assault statute; malicious/unlawful wounding requires only bodily injury 'by any means' with intent to maim, disfigure, disable, or kill, a weapon is one way to satisfy that element but not a separately required one. Hawaii has no standalone deadly-weapon-assault statute; the dangerous-instrument path within second degree assault is mapped here as the closest equivalent. New Hampshire has no 'aggravated assault' terminology; first degree assault, its most serious general assault tier, is mapped here as the closest equivalent. Mapped to aggravated assault's dangerous-weapon path directly: causing bodily injury with use of a dangerous weapon. Montana's deliberate homicide felony-murder list separately references 'assault with a weapon' as its own predicate felony, suggesting a standalone weapon-assault offense may exist or have been folded into aggravated assault over time; the exact current citation could not be independently confirmed this pass. Mapped directly to the felony assault/battery statute's weapon prong: a dangerous weapon, acid or another dangerous substance, or fire. Delaware has no standalone deadly-weapon-assault statute; first degree assault's deadly-weapon-serious-injury path is mapped here, with second degree assault's own deadly-weapon path (ordinary injury) as the lesser-injury counterpart. 'Aggravated assault' is North Dakota's literal statute name for its most serious general assault tier, covering serious bodily injury, a dangerous weapon, or firing a firearm or hurling a destructive device at a person. 'Aggravated assault' is Vermont's literal statute name, covering five distinct paths across two penalty bands, from serious bodily injury/a deadly weapon at the top down to non-consensual drugging or an armed threat at the lower tier. DC likewise uses 'assault with a dangerous weapon' as its own literal statutory term, combined in the same section with assault committed with intent to commit mayhem, sharing a single 10-year cap, the same maximum as aggravated assault despite a lower injury threshold since the weapon itself substitutes for a serious-injury showing. Wyoming's deadly-weapon-assault path falls within the same 'aggravated assault and battery' statute as its general aggravated-assault provision rather than a standalone statute, covering both causing bodily injury with a deadly weapon and merely threatening with a drawn one. Expansion to the remaining 2 jurisdictions is ongoing.",
  },
  {
    chargePattern: /domestic.*violence|domestic.*assault|family.*violence/i,
    slug: "domestic-violence",
    plainSummary: "Domestic violence charges involve an assault, battery, or threat directed at someone in your household or a close relationship. Whether this is its own separate crime or an add-on to an existing assault charge depends on the state. Ohio and California have dedicated domestic violence statutes. New York and Florida do not: they charge the underlying assault or battery statute and add the domestic relationship as an element, which changes which court handles the case and what protective orders apply, rather than creating a separate offense.",
    keyTerms: [
      {
        term: "Domestic Relationship / Family or Household Member",
        plainMeaning: "Current or former spouses, romantic partners, people you live with, or family members. The exact legal definition varies by state",
        example: "Ex-girlfriend, roommate, parent, child, or spouse"
      },
      {
        term: "Protective Order",
        plainMeaning: "A court order requiring you to stay away from the victim, often issued automatically once charges are filed",
        example: "Can't go home, can't contact the person, can't go to their workplace"
      }
    ],
    degreeContext: "California has a dedicated felony statute for domestic violence causing injury (corporal injury on a spouse or cohabitant, up to 4 years in state prison), separate from its lower-level domestic battery misdemeanor, which does not require visible injury. Ohio's domestic violence statute (§2919.25) is its own standalone crime, starting as a first or fourth degree misdemeanor depending on the conduct and escalating to a felony with prior convictions. Virginia charges assault and battery against a family or household member under a dedicated statute, starting as a Class 1 misdemeanor and becoming a Class 6 felony after two prior qualifying convictions within 20 years. Illinois also has a dedicated domestic battery statute, escalating by prior convictions from a Class A misdemeanor up to a Class 2 felony with four or more priors. New York, Florida, Georgia, North Carolina, and Arizona do not have a standalone domestic violence crime: their domestic violence statutes mainly define who qualifies as a family or household member and apply that definition to an existing charge like assault or battery, affecting which court handles the case, mandatory arrest policies, and protective orders rather than creating a separate offense. In all of these states, domestic violence charges commonly carry consequences beyond the criminal case itself, including loss of firearm rights, mandatory counseling, immigration consequences, and effects on custody cases, though the specifics vary by state.",
    sources: [
      { citation: "Cal. Penal Code §§ 273.5, 243(e)(1)", jurisdiction: "CA", url: "https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=PEN&sectionNum=273.5." },
      { citation: "Fla. Stat. § 741.28 (definitions only)", jurisdiction: "FL", url: "https://www.flsenate.gov/Laws/Statutes/2024/741.28" },
      { citation: "Va. Code Ann. § 18.2-57.2", jurisdiction: "VA", url: "https://law.lis.virginia.gov/vacode/18.2-57.2/" },
      { citation: "Ohio Rev. Code Ann. § 2919.25", jurisdiction: "OH", url: "https://codes.ohio.gov/ohio-revised-code/section-2919.25" },
      { citation: "720 ILCS 5/12-3.2", jurisdiction: "IL", url: "https://codes.findlaw.com/il/chapter-720-criminal-offenses/il-st-sect-720-5-12-3-2/" },
      { citation: "O.C.G.A. § 19-13-1 (definitions only)", jurisdiction: "GA", url: "https://codes.findlaw.com/ga/title-19-domestic-relations/ga-code-sect-19-13-1/" },
      { citation: "N.C. Gen. Stat. § 50B-1 (definitions only)", jurisdiction: "NC", url: "https://www.ncleg.gov/EnactedLegislation/Statutes/HTML/BySection/Chapter_50B/GS_50B-1.html" },
      { citation: "Ariz. Rev. Stat. § 13-3601 (definitions/procedure only)", jurisdiction: "AZ", url: "https://www.azleg.gov/ars/13/03601.htm" },
      { citation: "Tex. Penal Code § 22.01(b)(2) (assault, family violence enhancement)", jurisdiction: "TX", url: "https://tcss.legis.texas.gov/resources/PE/htm/PE.22.htm" },
      { citation: "23 Pa.C.S. § 6102 (definitions only)", jurisdiction: "PA", url: "https://codes.findlaw.com/pa/title-23-pacsa-domestic-relations/pa-csa-sect-23-6102/" },
      { citation: "Mich. Comp. Laws § 750.81(2)", jurisdiction: "MI", url: "https://codes.findlaw.com/mi/chapter-750-michigan-penal-code/mi-comp-laws-750-81/" },
      { citation: "Wash. Rev. Code § 9A.36.041", jurisdiction: "WA", url: "https://app.leg.wa.gov/rcw/default.aspx?cite=9A.36.041" },
      { citation: "Mass. Gen. Laws ch. 265, § 13M", jurisdiction: "MA", url: "https://malegislature.gov/Laws/GeneralLaws/PartIV/TitleI/Chapter265/Section13M" },
      { citation: "Tenn. Code Ann. § 39-13-111", jurisdiction: "TN", url: "https://codes.findlaw.com/tn/title-39-criminal-offenses/tn-code-sect-39-13-111/" },
      { citation: "Ind. Code § 35-42-2-1.3 (domestic battery)", jurisdiction: "IN", url: "https://codes.findlaw.com/in/title-35-criminal-law-and-procedure/in-code-sect-35-42-2-1-3/" },
      { citation: "Mo. Rev. Stat. § 565.076 (domestic assault, fourth degree)", jurisdiction: "MO", url: "https://revisor.mo.gov/main/OneSection.aspx?section=565.076" },
      { citation: "Md. Code Ann., Fam. Law § 4-501 (definitions only)", jurisdiction: "MD", url: "https://codes.findlaw.com/md/criminal-law/md-code-crim-law-sect-3-203/" },
      { citation: "Wis. Stat. § 968.075 (definitions/procedure only)", jurisdiction: "WI", url: "https://docs.legis.wisconsin.gov/statutes/statutes/968/075" },
      { citation: "Colo. Rev. Stat. § 18-6-800.3 (definitions only)", jurisdiction: "CO", url: "https://law.justia.com/codes/colorado/section-18-6-800-3/" },
      { citation: "Minn. Stat. § 609.2242", jurisdiction: "MN", url: "https://www.revisor.mn.gov/statutes/cite/609.2242" },
      { citation: "S.C. Code Ann. § 16-25-20", jurisdiction: "SC", url: "https://www.scstatehouse.gov/code/t16c025.php" },
      { citation: "Ala. Code § 13A-6-130 (first degree); § 13A-6-131 (second degree); § 13A-6-132 (third degree)", jurisdiction: "AL", url: "https://codes.findlaw.com/al/title-13a-criminal-code/al-code-sect-13a-6-130/" },
      { citation: "La. Rev. Stat. § 14:35.3 (domestic abuse battery)", jurisdiction: "LA", url: "https://codes.findlaw.com/la/revised-statutes/la-rev-stat-tit-14-sect-35-3/" },
      { citation: "Ky. Rev. Stat. Ann. § 403.720 (definitions only)", jurisdiction: "KY", url: "https://codes.findlaw.com/ky/title-xxxv-domestic-relations/ky-rev-st-sect-403-720/" },
      { citation: "Or. Rev. Stat. § 163.160 (assault, fourth degree); § 132.586 (domestic violence designation)", jurisdiction: "OR", url: "https://www.oregonlegislature.gov/bills_laws/ors/ors163.html" },
      { citation: "Okla. Stat. tit. 21, § 644", jurisdiction: "OK", url: "https://law.justia.com/codes/oklahoma/title-21/section-21-644/" },
      { citation: "Conn. Gen. Stat. § 46b-38a (definitions only)", jurisdiction: "CT", url: "https://law.justia.com/codes/connecticut/title-46b/chapter-815e/section-46b-38a/" },
      { citation: "Utah Code Ann. § 77-36-1 (definitions only)", jurisdiction: "UT", url: "https://law.justia.com/codes/utah/title-77/chapter-36/section-1/" },
      { citation: "Nev. Rev. Stat. § 200.485 (battery constituting domestic violence)", jurisdiction: "NV", url: "https://www.leg.state.nv.us/nrs/NRS-200.html" },
      { citation: "Iowa Code § 708.2A", jurisdiction: "IA", url: "https://law.justia.com/codes/iowa/title-xvi/chapter-708/section-708-2a/" },
      { citation: "Ark. Code Ann. § 5-26-303 (first degree); § 5-26-304 (second degree); § 5-26-305 (third degree)", jurisdiction: "AR", url: "https://law.justia.com/codes/arkansas/2018/title-5/subtitle-3/chapter-26/subchapter-3/section-5-26-305/" },
      { citation: "Miss. Code Ann. § 97-3-7(3) et seq.", jurisdiction: "MS", url: "https://codes.findlaw.com/ms/title-97-crimes/ms-code-sect-97-3-7/" },
      { citation: "Kan. Stat. Ann. § 21-5414", jurisdiction: "KS", url: "https://law.justia.com/codes/kansas/2021/chapter-21/article-54/section-21-5414/" },
      { citation: "N.M. Stat. Ann. § 30-3-15 (battery against a household member); § 30-3-16 (aggravated)", jurisdiction: "NM", url: "https://law.justia.com/codes/new-mexico/chapter-30/article-3/section-30-3-15/" },
      { citation: "P.R. Laws Ann. tit. 8, § 601 et seq. (Ley 54-1989, Art. 3.1-3.2)", jurisdiction: "PR", url: "https://www.lexjuris.com/lexlex/Leyes2023/lexl2023041.htm" },
      { citation: "Neb. Rev. Stat. § 28-323", jurisdiction: "NE", url: "https://nebraskalegislature.gov/laws/statutes.php?statute=28-323" },
      { citation: "Idaho Code § 18-918", jurisdiction: "ID", url: "https://legislature.idaho.gov/statutesrules/idstat/title18/t18ch9/sect18-918/" },
      { citation: "W. Va. Code § 61-2-28", jurisdiction: "WV", url: "https://code.wvlegislature.gov/61-2-28/" },
      { citation: "Haw. Rev. Stat. § 709-906", jurisdiction: "HI", url: "https://law.justia.com/codes/hawaii/title-37/chapter-709/section-709-906/" },
      { citation: "N.H. Rev. Stat. Ann. § 631:2-b", jurisdiction: "NH", url: "https://law.justia.com/codes/new-hampshire/title-lxii/chapter-631/section-631-2-b" },
      { citation: "17-A M.R.S. § 207-A", jurisdiction: "ME", url: "https://legislature.maine.gov/statutes/17-A/title17-Asec207-A.html" },
      { citation: "Mont. Code Ann. § 45-5-206 (PFMA)", jurisdiction: "MT", url: "https://mca.legmt.gov/bills/mca/title_0450/chapter_0050/part_0020/section_0060/0450-0050-0020-0060.html" },
      { citation: "R.I. Gen. Laws § 12-29-5; § 11-5-2.3", jurisdiction: "RI", url: "http://webserver.rilegislature.gov/Statutes/TITLE11/11-5/INDEX.HTM" },
      { citation: "Del. Code Ann. tit. 11, § 1271A", jurisdiction: "DE", url: "https://delcode.delaware.gov/title11/c005/sc06/index.html" },
      { citation: "N.D. Cent. Code § 12.1-17-01.2", jurisdiction: "ND", url: "https://www.ndlegis.gov/cencode/t12-1c17.pdf" },
      { citation: "13 V.S.A. § 1042", jurisdiction: "VT", url: "https://codes.findlaw.com/vt/title-13-crimes-and-criminal-procedure/vt-st-tit-13-sect-1042/" },
      { citation: "D.C. Code § 16-1001", jurisdiction: "DC", url: "https://code.dccouncil.gov/us/dc/council/code/sections/16-1001" },
      { citation: "Wyo. Stat. § 6-2-510", jurisdiction: "WY", url: "https://www.wyoleg.gov/statutes/compress/title06.pdf" }
    ],
    dataConfidence: "medium",
    lastVerified: "2026-08",
    notes: "Verified against CA, FL, VA, OH, IL, GA, NC, AZ, TX, PA, MI, WA, MA, TN, IN, MO, MD, WI, CO, MN, SC, AL, and LA. NY does not have a dedicated statute; it is charged under general assault/harassment law with a relationship element. TX and PA likewise have no standalone crime; TX charges enhanced assault, PA's statute defines 'abuse' only for civil Protection From Abuse orders and explicitly does not apply to criminal prosecutions. MI and WA both charge domestic violence through their base assault statutes with a relationship element and prior-conviction escalation. MA, TN, IN, MO, MN, SC, AL, and LA all have genuinely dedicated domestic violence statutes with their own escalating penalties; TN's citation (§39-13-111) had been flagged 'repealed' by an earlier automated check in this project's underlying citation database, which was independently confirmed incorrect during this pass. The statute is current; MN's own citation database entry documents a similar prior correction, from a civil definitions statute (§518B.01) to the actual criminal offense (§609.2242). SC's is a genuine three-degree system, one of the more fully built-out standalone domestic violence statutes surveyed so far. AL's is also a genuine three-degree system, the second found after SC, with its own distinct twist: the degree is set entirely by which underlying assault/stalking/burglary offense was committed, not by a separately defined set of elements; its first-degree citation had been flagged 'needs_review' in this project's underlying citation database, and was independently confirmed current and correctly cited during this pass. LA's domestic abuse battery statute has the most granular repeat-offense ladder surveyed so far, four separately penalized tiers (first through fourth-or-more), layered with its own aggravating-factor list covering strangulation, burning, serious injury, a weapon, a pregnant victim, or a child under 13 present. MD, WI, and CO all have no standalone crime either, charging the applicable underlying offense with a 'domestically related'/'domestic abuse' designation; their procedural sections are definitions/mandatory-arrest-procedure only, same pattern as GA/NC/AZ; CO's entry is marked medium confidence since a direct fetch was not independently completed for this specific section. KY also has no standalone crime; its § 403.720 is definitions-only for the civil protective-order system, and underlying conduct is charged as ordinary assault. OR also has no standalone crime; conduct is charged as ordinary fourth degree assault, with a separate procedural statute (§132.586) determining the domestic violence designation on the judgment rather than creating a distinct offense; unusually, OR's base fourth degree assault escalates to a felony if witnessed by a minor child regardless of whether the case is a domestic violence case at all. OK has a genuine, dedicated three-tier domestic abuse statute (basic, aggravated with a weapon, and strangulation), similar in shape to South Carolina's and Alabama's; this project's underlying citation database had also mismapped Oklahoma's numbered assault-degree slugs to subsections of this same domestic-abuse statute, a genuine error corrected in this pass by pointing those entries to Oklahoma's actual general assault statutes instead. CT also has no standalone crime; §46b-38a is definitions-only for the civil protective-order and mandatory police-response system, and any existing crime becomes a 'family violence crime' when committed against a household member, affecting procedure rather than creating a new offense. UT also has no standalone crime; its Cohabitant Abuse Procedures Act (§77-36-1) only defines which existing offenses qualify as 'domestic violence' when committed between cohabitants, a notably broad qualifying list that even includes aggravated cruelty to an animal done to threaten a cohabitant. NV breaks the recent pattern: unlike most states surveyed lately, it has a genuine, dedicated domestic violence battery statute (§200.485) with its own escalating penalties, a mandatory jury-trial right, restrictions on probation, and firearm-surrender requirements, rather than a definitions-only procedural section. IA also has a genuine, dedicated domestic abuse assault statute (§708.2A), with a real dual-axis penalty structure that scales both by the severity of the specific incident and, separately, by prior-offense count; a mandatory non-suspendable 2-day minimum applies to its injury and weapon tiers. AR also has a genuine, dedicated three-degree domestic battering statute, separate from both its general assault ladder and its general battery ladder, with a repeat-offense escalation that turns a base misdemeanor into a felony after a prior domestic battering conviction within 5 years, or if the victim was known to be pregnant. MS also has a genuine, dedicated domestic violence structure, but unlike most states it's folded directly into the same mega-statute as its general assault provisions rather than a separate chapter: simple domestic violence, aggravated domestic violence, and enhanced 'third' tiers of each for repeat offenders, with aggravated domestic violence third reaching 10 to 20 years, one of the steepest penalties for this category surveyed. KS also has a genuine, dedicated domestic battery statute with escalating penalties by offense count, a misdemeanor first offense, a mandatory-minimum second offense, and a felony third-or-subsequent offense within 5 years, plus a separate, more serious aggravated (strangulation-based) tier. NM also has a genuine, dedicated domestic violence structure: 'battery against a household member' is a misdemeanor that requires completing an approved domestic violence offender treatment program, with a separately named aggravated felony tier for more serious cases. NJ not yet checked (no citation found in the overlay for this category). Puerto Rico's domestic violence law is a separate statute from its penal code, Ley 54-1989 ('Ley para la Prevención e Intervención con la Violencia Doméstica'). Base 'maltrato' (Art. 3.1) covers physical force or psychological or economic violence, intimidation, or persecution against a spouse, ex-spouse, cohabitant, or co-parent; 'maltrato agravado' (Art. 3.2) elevates this to a third degree felony when aggravating circumstances are present. Nebraska's domestic assault statute mirrors its general assault ladder in structure: a second degree tier for intimate-partner bodily injury with a dangerous instrument, and a first degree tier for intimate-partner serious bodily injury, layered on top of a base tier that is a Class I misdemeanor on a first offense but jumps straight to a Class IIIA felony on any subsequent violation. Idaho's domestic violence statute uses an injury-triggered automatic felony threshold rather than a separately defined aggravated tier: assault or battery against a household member is a misdemeanor unless it causes a 'traumatic injury' (any bodily wound or internal/external injury from physical force), which alone elevates the offense to a felony regardless of prior record. West Virginia's domestic violence statute mirrors its general assault/battery split: domestic assault (threat only, misdemeanor) and domestic battery (contact, misdemeanor with a notably higher $2,000 fine cap than general battery's $500), with enhanced penalties for repeat offenses within 10 years. Hawaii's domestic violence statute unusually combines two prongs in one section: physically abusing a family or household member, or refusing to comply with a police officer's lawful order under the statute's own subsection, with a broad household-member definition including reciprocal beneficiaries (Hawaii's civil-union-equivalent status). New Hampshire has no standalone deadly-weapon-assault statute; first degree assault's deadly-weapon prong, purposely or knowingly causing bodily injury by a deadly weapon, is mapped here, notably not requiring serious injury. Maine's domestic violence assault statute is a violation of the base assault statute against a family/household member or dating partner, escalating by one class with a qualifying prior conviction, an enumerated list that includes prior protective-order and bail-condition violations, not just prior assault convictions. Montana's domestic violence statute (partner or family member assault) has a genuine three-tier offense-count ladder, misdemeanor on a first and second offense with escalating minimums, then a felony on a third or subsequent offense, plus a mandatory counseling requirement on every conviction. Rhode Island has no standalone 'domestic violence' crime for most conduct; the Domestic Violence Prevention Act instead layers additional penalties on top of an existing assault/battery conviction once a domestic relationship applies, a procedural enhancement rather than a separately defined offense, except for domestic assault by strangulation, which is its own standalone crime. Delaware does not appear to have a dedicated substantive domestic violence assault statute; domestic-relationship conduct is prosecuted under the same general assault statutes as any other assault, and the clearest domestic-violence-specific criminal provision found only criminalizes violating a protective order, not the underlying violence itself. North Dakota has no standalone deadly-weapon-assault statute; the dangerous-weapon and firearm-discharge prongs of aggravated assault are mapped here as the closest equivalent. Mapped directly to aggravated assault's deadly-weapon prong: attempting or causing bodily injury with a deadly weapon. DC has no separate criminal domestic-violence offense or sentencing enhancement at all, a genuinely distinctive structure among jurisdictions surveyed; 'intrafamily offense' is defined only for civil-proceedings purposes, triggering the Domestic Violence Division's civil protection order process, while the actual criminal charge is filed under whichever general offense applies, most often the assault statutes above. Wyoming runs a genuine, dedicated pair of domestic assault and domestic battery statutes mirroring its general assault/battery split, each with an unusually granular repeat-offense ladder built from roughly ten enumerated qualifying predicate offenses (including strangulation, kidnapping, felonious restraint, and false imprisonment); domestic battery's third qualifying conviction within 10 years escalates all the way to a felony, up to 10 years. Remaining 2 jurisdictions not yet checked.",
  },
  {
    chargePattern: /battery/i,
    slug: "battery",
    plainSummary: "Battery generally means you actually touched or struck someone without their consent, or intentionally caused them bodily harm. Whether 'battery' is its own separate charge from assault depends entirely on the state. California and Florida keep them as separate statutes. Virginia combines them into one 'assault and battery' charge. Ohio does not have a battery statute at all; contact-based offenses there are charged under its general 'assault' statute instead.",
    keyTerms: [
      {
        term: "Unlawful Touching / Use of Force",
        plainMeaning: "Any willful and unlawful physical contact, or use of force or violence against another person",
        example: "Hitting, pushing, grabbing, or even spitting on someone"
      },
      {
        term: "Without Consent",
        plainMeaning: "The other person didn't agree to be touched in that way",
        example: "Even if you meant it as a joke, if they didn't want it, it can be battery"
      }
    ],
    degreeContext: "California defines battery as any willful and unlawful use of force or violence upon another person (Penal Code § 242), punishable as a basic misdemeanor of up to 6 months in jail and a $2,000 fine (§ 243), with enhanced penalties for protected victims or domestic violence contexts. Florida's battery statute requires either intentionally touching or striking someone against their will, or intentionally causing bodily harm; it is a first degree misdemeanor, elevated to a third degree felony with a prior battery conviction or during a riot. Illinois' battery statute is nearly identical in structure to California's: knowingly causing bodily harm or making insulting or provoking contact, a Class A misdemeanor, with a felony-level 'aggravated battery' version for serious injury or weapons. Georgia's simple battery covers intentionally causing physical harm or insulting or provoking contact, a misdemeanor, elevated to a more serious misdemeanor for certain protected victims. Virginia, North Carolina, New Jersey, and Arizona do not have separate battery statutes; the conduct is charged under those states' combined or general assault statutes instead. Ohio also has no battery statute.",
    sources: [
      { citation: "Cal. Penal Code §§ 242, 243", jurisdiction: "CA", url: "https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=PEN&sectionNum=242." },
      { citation: "Fla. Stat. § 784.03", jurisdiction: "FL", url: "https://www.flsenate.gov/Laws/Statutes/2024/784.03" },
      { citation: "Va. Code Ann. § 18.2-57", jurisdiction: "VA", url: "https://law.lis.virginia.gov/vacode/18.2-57/" },
      { citation: "720 ILCS 5/12-3", jurisdiction: "IL", url: "https://codes.findlaw.com/il/chapter-720-criminal-offenses/il-st-sect-720-5-12-3/" },
      { citation: "O.C.G.A. § 16-5-23", jurisdiction: "GA", url: "https://codes.findlaw.com/ga/title-16-crimes-and-offenses/ga-code-sect-16-5-23/" },
      { citation: "Ind. Code § 35-42-2-1", jurisdiction: "IN", url: "https://codes.findlaw.com/in/title-35-criminal-law-and-procedure/in-code-sect-35-42-2-1/" },
      { citation: "Wis. Stat. § 940.60(1)", jurisdiction: "WI", url: "https://docs.legis.wisconsin.gov/statutes/statutes/940/iii/60" },
      { citation: "La. Rev. Stat. § 14:35 (simple battery)", jurisdiction: "LA", url: "https://codes.findlaw.com/la/revised-statutes/la-rev-stat-tit-14-sect-35/" },
      { citation: "Okla. Stat. tit. 21, § 642", jurisdiction: "OK", url: "https://law.justia.com/codes/oklahoma/title-21/section-21-642/" },
      { citation: "Conn. Gen. Stat. § 53a-61 (assault, third degree)", jurisdiction: "CT", url: "https://codes.findlaw.com/ct/title-53a-penal-code/ct-gen-st-sect-53a-61.html" },
      { citation: "Utah Code Ann. § 76-5-102 (assault)", jurisdiction: "UT", url: "https://codes.findlaw.com/ut/title-76-utah-criminal-code/ut-code-sect-76-5-102.html" },
      { citation: "Nev. Rev. Stat. § 200.481", jurisdiction: "NV", url: "https://www.leg.state.nv.us/nrs/NRS-200.html" },
      { citation: "Iowa Code § 708.1", jurisdiction: "IA", url: "https://law.justia.com/codes/iowa/title-xvi/chapter-708/" },
      { citation: "Ark. Code Ann. § 5-13-201 (first degree)", jurisdiction: "AR", url: "https://law.justia.com/codes/arkansas/2019/title-5/subtitle-2/chapter-13/subchapter-2/section-5-13-201/" },
      { citation: "Miss. Code Ann. § 97-3-7 (assault, simple and aggravated)", jurisdiction: "MS", url: "https://codes.findlaw.com/ms/title-97-crimes/ms-code-sect-97-3-7/" },
      { citation: "Kan. Stat. Ann. § 21-5413(a)", jurisdiction: "KS", url: "https://law.justia.com/codes/kansas/2014/chapter-21/article-54/section-21-5413/" },
      { citation: "N.M. Stat. Ann. § 30-3-4", jurisdiction: "NM", url: "https://law.justia.com/codes/new-mexico/2021/chapter-30/article-3/section-30-3-4/" },
      { citation: "33 L.P.R.A. § 5161 (Código Penal Art. 122)", jurisdiction: "PR", url: "https://law.justia.com/codes/puerto-rico/2020/titulo-33/subtitulo-7/parte-i/capitulo-331/" },
      { citation: "Neb. Rev. Stat. § 28-310", jurisdiction: "NE", url: "https://nebraskalegislature.gov/laws/statutes.php?statute=28-310" },
      { citation: "Idaho Code § 18-903", jurisdiction: "ID", url: "https://legislature.idaho.gov/statutesrules/idstat/title18/t18ch9/" },
      { citation: "W. Va. Code § 61-2-9(c)", jurisdiction: "WV", url: "https://code.wvlegislature.gov/61-2-9/" },
      { citation: "Haw. Rev. Stat. § 707-712", jurisdiction: "HI", url: "https://law.justia.com/codes/hawaii/title-37/chapter-707/section-707-712/" },
      { citation: "N.H. Rev. Stat. Ann. § 631:2-a", jurisdiction: "NH", url: "https://gc.nh.gov/rsa/html/LXII/631/631-2-a.htm" },
      { citation: "17-A M.R.S. § 207", jurisdiction: "ME", url: "https://legislature.maine.gov/statutes/17-A/title17-Asec207.html" },
      { citation: "Mont. Code Ann. § 45-5-201 (assault)", jurisdiction: "MT", url: "https://mca.legmt.gov/bills/mca/title_0450/chapter_0050/part_0020/section_0010/0450-0050-0020-0010.html" },
      { citation: "R.I. Gen. Laws § 11-5-3", jurisdiction: "RI", url: "http://webserver.rilegislature.gov/Statutes/TITLE11/11-5/11-5-3.HTM" },
      { citation: "Del. Code Ann. tit. 11, § 611", jurisdiction: "DE", url: "https://delcode.delaware.gov/title11/c005/sc02/index.html" },
      { citation: "N.D. Cent. Code § 12.1-17-01 (simple assault)", jurisdiction: "ND", url: "https://www.ndlegis.gov/cencode/t12-1c17.pdf" },
      { citation: "13 V.S.A. § 1023", jurisdiction: "VT", url: "https://codes.findlaw.com/vt/title-13-crimes-and-criminal-procedure/vt-st-tit-13-sect-1023/" },
      { citation: "D.C. Code § 22-404(a)", jurisdiction: "DC", url: "https://code.dccouncil.gov/us/dc/council/code/sections/22-404" },
      { citation: "Wyo. Stat. § 6-2-501(b)", jurisdiction: "WY", url: "https://www.wyoleg.gov/statutes/compress/title06.pdf" }
    ],
    dataConfidence: "medium",
    lastVerified: "2026-08",
    notes: "Verified against CA, FL, VA, IL, GA, IN, WI, LA, and OK. NY, OH, TX, PA, MI, WA, MA, TN, MO, MD, CO, MN, SC, and AL do not have a separate battery statute (see the assault entries). NC, NJ, and AZ also do not; their equivalents are covered under the assault-in-the-second/third-degree entries. SC combines assault and battery into a single graded statute, the same pattern as Virginia. AL folds contact-based offenses entirely into its three-tier assault scheme, closer to Ohio's approach than to South Carolina's combined-name statute. Indiana and Wisconsin are the strongest cases for this entry of any states surveyed: neither has an 'assault' crime at all, so battery is genuinely each state's core, primary offense against the person rather than one option among several. Louisiana is the clearest surviving example of the traditional common-law assault/battery split found so far: assault never requires touching and battery always does, and each side is independently graded into its own tiers (simple, second degree, and aggravated battery on the touching side); this entry covers the base simple battery tier, with the second degree and aggravated tiers covered under the assault-in-the-second/first-degree entries. Kentucky has no separate battery statute either, folding contact-based offenses entirely into its four-tier assault scheme, the same pattern as Alabama and Ohio. Oregon also has no separate battery statute, folding contact-based offenses into its four-tier assault scheme, the same pattern as Ohio, Alabama, and Kentucky. Oklahoma is the second state surveyed, after Louisiana, with genuinely separate assault and battery definitions, though the two are typically charged and referred to together as 'assault and battery' rather than as fully independent offenses. Connecticut also has no separate battery statute, folding contact-based offenses into its three-tier assault scheme. Utah also has no separate battery statute, folding contact-based offenses into its assault/aggravated assault scheme. Nevada is the third state surveyed, after Louisiana and Oklahoma, with a genuinely separate battery statute distinct from assault; battery requires no proof of actual injury, just willful unlawful force. Iowa also has no separate battery statute, but unlike Ohio/Alabama/Kentucky/Oregon/Utah's pattern of folding contact into a graded assault SCHEME, Iowa's single, ungraded assault DEFINITION itself covers both the threat and the contact within the very same subsection. Arkansas, by contrast, is the most fully built-out assault/battery split surveyed: it keeps a genuinely separate, independently numbered three-degree BATTERY ladder (all felonies, actual injury required) running alongside its separate three-degree ASSAULT ladder (all misdemeanors, no touching required) at the same time, rather than folding one concept into the other the way every other state surveyed does. Mississippi also has no separate battery statute, folding contact-based offenses into its simple/aggravated assault scheme, the same pattern as Ohio, Alabama, Kentucky, Oregon, Utah, and Connecticut. Kansas, by contrast, is the third state surveyed with a genuinely separate battery statute (touching required) alongside its separate assault statute (no touching required), the same structural pattern as Arkansas, Louisiana, Oklahoma, and Nevada. New Mexico is the fourth: base battery is simply unlawful, intentional touching done in a rude, insolent, or angry manner, with no injury requirement at all. Puerto Rico has no separate battery statute; 'agresión' (Art. 122) is itself the unwanted-physical-contact offense, the same statute cited for assault in the third degree above. This mirrors the unified assault/battery structure found in Indiana, Wisconsin, and Iowa rather than the split structure found in Louisiana, Oklahoma, Nevada, Arkansas, Kansas, and New Mexico. Nebraska has no separate battery statute; base 'assault in the third degree' is itself the unwanted-physical-contact offense, the same statute cited for assault in the third degree above, the same unified structure found in Indiana, Wisconsin, Iowa, and Puerto Rico. Idaho's base battery statute, any willful and unlawful use of force or violence on another person, is the same statute mapped to assault in the third degree above, reflecting Idaho's genuine assault/battery split rather than a separate battery-specific entry. West Virginia's base battery statute, unlawful and intentional insulting/provoking contact or physical harm, is the contact-based counterpart to the third degree assault entry above, reflecting the state's genuine common-law assault/battery split. Hawaii has no separate battery statute; base assault in the third degree is itself the unwanted-physical-contact offense, mirroring the unified assault/battery structure found in Indiana, Wisconsin, Iowa, Puerto Rico, and Nebraska. New Hampshire's domestic violence statute is popularly known as 'Joshua's Law,' the first state surveyed where the statute itself carries a widely used personal-name nickname; it uses a clean binary structure, misdemeanor base escalating straight to a felony if a deadly weapon is used or threatened, with no intermediate tiers. Maine has no separate battery statute; base assault, which already covers bodily injury or offensive physical contact, is the same statute cited for assault in the third degree above. Montana has no separate battery statute; base assault, which already covers insulting/provoking physical contact, is the same statute cited for assault in the third degree above. Rhode Island combines assault and battery terminology into single statutes at both the misdemeanor and felony level; this entry cites the same base statute as assault in the third degree above. Delaware has no separate battery statute; base assault in the third degree, which already covers intentional or reckless physical injury, is the same statute cited for assault in the third degree above. North Dakota's domestic violence statute mirrors the general assault ladder's three injury-severity tiers applied to a family/household member, with automatic felony escalation when the victim is under 12 and a genuine second-offense-across-any-assault-statute escalation trigger. Vermont's domestic assault statute is unusually flat: a single penalty tier applies regardless of whether the conduct was an attempt, actual bodily injury, or merely causing fear of imminent serious injury, unlike the general assault ladder's graded severity tiers. DC has no separate battery statute; base 'assault in the third degree,' unlawfully assaulting or threatening another in a menacing manner, is itself the unwanted-contact offense, the same unified structure found in Nebraska, Indiana, Wisconsin, and Puerto Rico. Wyoming keeps a genuine, separately defined battery offense distinct from simple assault: actual bodily injury caused by physical force, as opposed to simple assault's mere attempt, with a related 'unlawful contact' provision covering rude or insolent touching at the same misdemeanor penalty level. Remaining 2 jurisdictions not yet checked.",
  },
  {
    chargePattern: /manslaughter/i,
    slug: "manslaughter",
    plainSummary: "Manslaughter generally means causing someone's death without the intent to kill, or after being provoked into a sudden loss of control. Most states split this into voluntary manslaughter (an intentional killing committed in the heat of passion after provocation) and involuntary manslaughter (an unintentional death caused by recklessness or during a minor crime). Not every state uses this same structure: Florida has a single manslaughter statute that does not separate voluntary from involuntary, and Virginia's manslaughter statutes state only the penalty. The actual test comes from case law, not the statute text itself.",
    keyTerms: [
      {
        term: "Voluntary Manslaughter",
        plainMeaning: "An intentional killing committed in the heat of passion after serious provocation, without the time to 'cool off'",
        example: "Finding your spouse with someone else and reacting violently immediately"
      },
      {
        term: "Involuntary Manslaughter",
        plainMeaning: "Accidentally killing someone through recklessness, or during a minor crime or otherwise-lawful act done in an unlawful or careless manner",
        example: "A death caused by extremely dangerous driving or a fight gone wrong"
      },
      {
        term: "Heat of Passion / Sudden Passion",
        plainMeaning: "Acting immediately after something that would make a reasonable person lose self-control, with no meaningful time to calm down between the provocation and the killing",
        example: "No 'cooling off' time between the provocation and your actions"
      }
    ],
    degreeContext: "Manslaughter is less serious than murder because it lacks premeditation and, for the involuntary form, lacks intent to kill altogether. Most states, including California, New York, and Ohio, split manslaughter into voluntary and involuntary categories with separate statutes. New York actually reverses the naming convention many people expect: what most states call 'voluntary manslaughter' is New York's 'manslaughter in the first degree,' and what most states call 'involuntary manslaughter' is New York's 'manslaughter in the second degree.' Florida uses one statute for both, based on culpable negligence, without a separate voluntary category. Virginia and North Carolina's manslaughter statutes set only the penalty and leave the actual definition to case law rather than statute text. Illinois does not have a separate voluntary manslaughter statute at all; that concept is folded into its second degree murder charge. Georgia has an unusual two-tier involuntary manslaughter: causing a death during an unlawful act that is not a felony is a felony, but causing a death through a lawful act performed in an unlawful, dangerous manner is only a misdemeanor. New Jersey adds a more serious 'aggravated manslaughter' tier above ordinary manslaughter for extreme-recklessness killings, and its heat-of-passion provision explicitly states that a victim's gender identity or sexual orientation cannot count as reasonable provocation.",
    sources: [
      { citation: "Cal. Penal Code § 192", jurisdiction: "CA", url: "https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=PEN&sectionNum=192." },
      { citation: "N.Y. Penal Law §§ 125.20, 125.15", jurisdiction: "NY", url: "https://www.nysenate.gov/legislation/laws/PEN/125.20" },
      { citation: "Fla. Stat. § 782.07", jurisdiction: "FL", url: "https://www.flsenate.gov/Laws/Statutes/2024/782.07" },
      { citation: "Va. Code Ann. §§ 18.2-35, 18.2-36", jurisdiction: "VA", url: "https://law.lis.virginia.gov/vacode/18.2-35/" },
      { citation: "720 ILCS 5/9-3", jurisdiction: "IL", url: "https://codes.findlaw.com/il/chapter-720-criminal-offenses/il-st-sect-720-5-9-3/" },
      { citation: "O.C.G.A. §§ 16-5-2, 16-5-3", jurisdiction: "GA", url: "https://codes.findlaw.com/ga/title-16-crimes-and-offenses/ga-code-sect-16-5-2/" },
      { citation: "N.C. Gen. Stat. § 14-18", jurisdiction: "NC", url: "https://www.ncleg.gov/EnactedLegislation/Statutes/HTML/BySection/Chapter_14/GS_14-18.html" },
      { citation: "N.J. Stat. § 2C:11-4", jurisdiction: "NJ", url: "https://codes.findlaw.com/nj/title-2c-the-new-jersey-code-of-criminal-justice/nj-st-sect-2c-11-4/" },
      { citation: "Ariz. Rev. Stat. § 13-1103", jurisdiction: "AZ", url: "https://www.azleg.gov/ars/13/01103.htm" },
      { citation: "Ohio Rev. Code Ann. §§ 2903.03, 2903.04", jurisdiction: "OH", url: "https://codes.ohio.gov/ohio-revised-code/section-2903.03" },
      { citation: "Tex. Penal Code § 19.04", jurisdiction: "TX", url: "https://tcss.legis.texas.gov/resources/PE/htm/PE.19.htm" },
      { citation: "18 Pa.C.S. §§ 2503, 2504", jurisdiction: "PA", url: "https://codes.findlaw.com/pa/title-18-pacsa-crimes-and-offenses/pa-csa-sect-18-2503/" },
      { citation: "Mich. Comp. Laws § 750.321", jurisdiction: "MI", url: "https://codes.findlaw.com/mi/chapter-750-michigan-penal-code/mi-comp-laws-750-321/" },
      { citation: "Wash. Rev. Code §§ 9A.32.060, 9A.32.070", jurisdiction: "WA", url: "https://app.leg.wa.gov/rcw/default.aspx?cite=9A.32.060" },
      { citation: "Mass. Gen. Laws ch. 265, § 13", jurisdiction: "MA", url: "https://malegislature.gov/Laws/GeneralLaws/PartIV/TitleI/Chapter265/Section13" },
      { citation: "Tenn. Code Ann. § 39-13-211, 39-13-212", jurisdiction: "TN", url: "https://codes.findlaw.com/tn/title-39-criminal-offenses/tn-code-sect-39-13-211/" },
      { citation: "Ind. Code § 35-42-1-3, 35-42-1-4", jurisdiction: "IN", url: "https://codes.findlaw.com/in/title-35-criminal-law-and-procedure/in-code-sect-35-42-1-3/" },
      { citation: "Mo. Rev. Stat. § 565.023, 565.024", jurisdiction: "MO", url: "https://revisor.mo.gov/main/OneSection.aspx?section=565.023" },
      { citation: "Md. Code Ann., Crim. Law § 2-207", jurisdiction: "MD", url: "https://codes.findlaw.com/md/criminal-law/md-code-crim-law-sect-2-207/" },
      { citation: "Wis. Stat. § 940.06 (second degree reckless homicide)", jurisdiction: "WI", url: "https://docs.legis.wisconsin.gov/statutes/statutes/940/i/06" },
      { citation: "Colo. Rev. Stat. § 18-3-104", jurisdiction: "CO", url: "https://static.openlaws.us/laws/co/stat/title_18/article_3/part_1/section_18_3_104" },
      { citation: "Minn. Stat. § 609.20 (first degree); § 609.205 (second degree)", jurisdiction: "MN", url: "https://www.revisor.mn.gov/statutes/cite/609.20" },
      { citation: "S.C. Code Ann. § 16-3-50 (voluntary); § 16-3-60 (involuntary)", jurisdiction: "SC", url: "https://www.scstatehouse.gov/code/t16c003.php" },
      { citation: "Ala. Code § 13A-6-3", jurisdiction: "AL", url: "https://codes.findlaw.com/al/title-13a-criminal-code/al-code-sect-13a-6-3/" },
      { citation: "La. Rev. Stat. § 14:31", jurisdiction: "LA", url: "https://codes.findlaw.com/la/revised-statutes/la-rev-stat-tit-14-sect-31/" },
      { citation: "Ky. Rev. Stat. Ann. § 507.030 (first degree); § 507.040 (second degree)", jurisdiction: "KY", url: "https://codes.findlaw.com/ky/title-l-kentucky-penal-code/ky-rev-st-sect-507-030.html" },
      { citation: "Or. Rev. Stat. § 163.118 (first degree); § 163.125 (second degree)", jurisdiction: "OR", url: "https://www.oregonlegislature.gov/bills_laws/ors/ors163.html" },
      { citation: "Okla. Stat. tit. 21, § 711 (first degree); § 716 (second degree)", jurisdiction: "OK", url: "https://law.justia.com/codes/oklahoma/title-21/section-21-711/" },
      { citation: "Conn. Gen. Stat. § 53a-55 (first degree); § 53a-56 (second degree)", jurisdiction: "CT", url: "https://codes.findlaw.com/ct/title-53a-penal-code/ct-gen-st-sect-53a-55.html" },
      { citation: "Utah Code Ann. § 76-5-205", jurisdiction: "UT", url: "https://codes.findlaw.com/ut/title-76-utah-criminal-code/ut-code-sect-76-5-205.html" },
      { citation: "Nev. Rev. Stat. § 200.050 (voluntary); § 200.070 (involuntary)", jurisdiction: "NV", url: "https://www.leg.state.nv.us/nrs/NRS-200.html" },
      { citation: "Iowa Code § 707.4 (voluntary); § 707.5 (involuntary)", jurisdiction: "IA", url: "https://law.justia.com/codes/iowa/title-xvi/chapter-707/" },
      { citation: "Ark. Code Ann. § 5-10-104", jurisdiction: "AR", url: "https://law.justia.com/codes/arkansas/title-5/subtitle-2/chapter-10/section-5-10-104/" },
      { citation: "Miss. Code Ann. § 97-3-35 (voluntary); § 97-3-47 (involuntary)", jurisdiction: "MS", url: "https://law.justia.com/codes/mississippi/title-97/chapter-3/" },
      { citation: "Kan. Stat. Ann. § 21-5404 (voluntary); § 21-5405 (involuntary)", jurisdiction: "KS", url: "https://law.justia.com/codes/kansas/2014/chapter-21/article-54/section-21-5404/" },
      { citation: "N.M. Stat. Ann. § 30-2-3", jurisdiction: "NM", url: "https://law.justia.com/codes/new-mexico/2015/chapter-30/article-2/section-30-2-3/" },
      { citation: "33 L.P.R.A. § 5145 (Código Penal Art. 110); § 5144 (Art. 94, asesinato atenuado)", jurisdiction: "PR", url: "https://law.justia.com/codes/puerto-rico/2019/titulo-33/subtitulo-7/parte-i/capitulo-330/subcapitulo-i/5145/" },
      { citation: "Neb. Rev. Stat. § 28-305", jurisdiction: "NE", url: "https://nebraskalegislature.gov/laws/statutes.php?statute=28-305" },
      { citation: "Idaho Code § 18-4006", jurisdiction: "ID", url: "https://law.justia.com/codes/idaho/title-18/chapter-40/section-18-4006/" },
      { citation: "W. Va. Code § 61-2-4 (voluntary); § 61-2-5 (involuntary)", jurisdiction: "WV", url: "https://code.wvlegislature.gov/61-2-5/" },
      { citation: "Haw. Rev. Stat. § 707-702", jurisdiction: "HI", url: "https://law.justia.com/codes/hawaii/title-37/chapter-707/section-707-702/" },
      { citation: "N.H. Rev. Stat. Ann. § 630:2", jurisdiction: "NH", url: "https://law.justia.com/codes/new-hampshire/2022/title-lxii/title-630/section-630-2/" },
      { citation: "17-A M.R.S. § 203", jurisdiction: "ME", url: "https://legislature.maine.gov/statutes/17-A/title17-Asec203.html" },
      { citation: "Mont. Code Ann. § 45-5-103; § 45-5-104", jurisdiction: "MT", url: "https://mca.legmt.gov/bills/mca/title_0450/chapter_0050/part_0010/section_0030/0450-0050-0010-0030.html" },
      { citation: "R.I. Gen. Laws § 11-23-3", jurisdiction: "RI", url: "http://webserver.rilegislature.gov/Statutes/TITLE11/11-23/11-23-3.HTM" },
      { citation: "Del. Code Ann. tit. 11, § 632", jurisdiction: "DE", url: "https://delcode.delaware.gov/title11/c005/sc02/index.html" },
      { citation: "N.D. Cent. Code § 12.1-16-02", jurisdiction: "ND", url: "https://www.ndlegis.gov/cencode/t12-1c16.pdf" },
      { citation: "13 V.S.A. § 2304", jurisdiction: "VT", url: "https://codes.findlaw.com/vt/title-13-crimes-and-criminal-procedure/vt-st-tit-13-sect-2304/" },
      { citation: "D.C. Code § 22-2105", jurisdiction: "DC", url: "https://code.dccouncil.gov/us/dc/council/code/sections/22-2105" },
      { citation: "Wyo. Stat. § 6-2-105", jurisdiction: "WY", url: "https://www.wyoleg.gov/statutes/compress/title06.pdf" }
    ],
    dataConfidence: "medium",
    lastVerified: "2026-08",
    notes: "Verified against the original 10 anchor jurisdictions (CA, NY, FL, VA, OH, IL, GA, NC, NJ, AZ) plus TX, PA, MI, WA, MA, TN, IN, MO, MD, WI, CO, MN, and SC. TX, MI, MA, and MD all have a single manslaughter offense with no voluntary/involuntary split; MI's, MA's, and MD's statutes don't even define the offense in their text, just the penalty. TN does split into voluntary manslaughter and a separately named 'criminally negligent homicide' rather than calling the second tier 'involuntary manslaughter.' MO's involuntary manslaughter is confusingly labeled 'first degree' in its own statute despite being the less serious of the two homicide charges. MD's manslaughter statute explicitly rules out spousal-infidelity discovery and bias-related discovery as adequate provocation defenses. WI does not use the word 'manslaughter' at all: its voluntary-equivalent is an affirmative defense within the murder statutes, and its involuntary-equivalent is called second degree reckless homicide. CO's manslaughter statute has no heat-of-passion provision at all (repealed 1996) and covers only reckless killing or assisted suicide; CO's voluntary-manslaughter equivalent is instead a reduced felony class within second degree murder. MN, unusually, includes causing a death by unlawfully distributing a Schedule III, IV, or V drug within its first degree manslaughter statute rather than its murder statute. SC's voluntary manslaughter statute is unusually spare, defining the offense only as an unlawful killing without malice, with the actual heat-of-passion test filled in by case law rather than the statute text. AL, like TX/MI/MA/MD, has a single manslaughter offense with no voluntary/involuntary split, but is more detailed than most: alongside heat-of-passion and reckless killing, it adds a third path added by a 2024 amendment for knowingly distributing fentanyl-laced drugs that cause a death, where lack of knowledge the substance contained fentanyl is explicitly not a defense. LA also has a single manslaughter statute, covering heat-of-passion killing, unintentional killing during a non-murder felony, a death during a foreseeably dangerous continuous crime of violence, and two drug-distribution-death paths mirroring its own murder statutes; an enhanced 10-to-40-year floor applies if the victim was under 10. Kentucky splits manslaughter into first and second degree; first degree covers intent-to-injure killings, extreme-emotional-disturbance killings that would otherwise be murder, child/helpless-victim abuse deaths, and a 2023-amendment path for a fatal fentanyl sale. Oregon also splits into first and second degree; first degree covers extreme-indifference reckless killing, extreme-emotional-disturbance killings, and certain DUI-related deaths, while second degree covers ordinary reckless homicide and intentionally aiding another person's suicide, a path not seen framed this way in other states surveyed. Oklahoma also splits into first and second degree; first degree covers an unintentional killing during a misdemeanor, a heat-of-passion killing done cruelly or with a weapon, and an unnecessary killing while resisting or after a failed crime attempt by the victim, while second degree is a pure catch-all for any killing that isn't murder, first degree manslaughter, or a justified/excusable homicide. Connecticut also splits into first and second degree; first degree covers intent-to-injure killings, extreme-emotional-disturbance killings that would otherwise be murder, and extreme-indifference reckless conduct, while second degree is narrower than most states' equivalent, ordinary reckless killing or intentionally aiding a suicide by means other than force, duress, or deception. Utah has a single manslaughter statute with no voluntary/involuntary split, the same pattern as Texas, Michigan, Massachusetts, and Maryland: reckless killing, intentionally aiding a suicide, or a homicide reduced from murder by statute, all as one second degree felony. Nevada instead keeps a genuine voluntary/involuntary split; voluntary requires a serious, highly provoking injury sufficient to excite an irresistible passion in a reasonable person, or the victim's own attempted serious injury against the defendant, while involuntary excludes vehicular manslaughter, which Nevada tracks as its own separate statute. Iowa also keeps a genuine voluntary/involuntary split; involuntary is graded by the underlying conduct, a Class D felony if the death occurred during a public offense other than a forcible felony or escape, but only an aggravated misdemeanor if it occurred during an otherwise-lawful act performed in a manner likely to cause death or serious injury. Arkansas has a single manslaughter statute with no voluntary/involuntary split, the same pattern as Texas, Michigan, Massachusetts, Maryland, and Utah, covering extreme-emotional-disturbance killings, purposely aiding a suicide, reckless killing, and a negligent death during a felony. Mississippi instead keeps a genuine voluntary/involuntary split across two separately numbered statutes, closer to the traditional two-tier structure used by most anchor states. Kansas also keeps a genuine voluntary/involuntary split, with a distinctive complementary-statute design: involuntary manslaughter's felony-death path explicitly covers only felonies that are NOT 'inherently dangerous,' the same defined term that separately makes a death felony murder when the underlying felony IS on that list. New Mexico also keeps a genuine voluntary/involuntary split, and its involuntary tier carries a notably lower felony class (fourth degree) than most states' equivalent, since New Mexico's felony murder rule already absorbs deaths during any felony into its top, capital-eligible tier rather than leaving that scenario for manslaughter to catch. Puerto Rico is the only jurisdiction surveyed to split the voluntary/involuntary manslaughter distinction across two entirely separate statutes with different names: 'asesinato atenuado' (attenuated murder, Art. 94) covers a purposeful killing caused by sufficient emotional disturbance or sudden provocation, the heat-of-passion analog, fixed 15 years, while 'homicidio negligente' (negligent homicide, Art. 110, the statute cited here) covers an ordinary-negligence death at a fixed 3 years, rising to 8 years fixed for grossly negligent vehicular deaths. Nebraska keeps a single manslaughter statute covering both the voluntary path (sudden-quarrel killing without malice) and the involuntary path (unintentional death during an unlawful act), rather than splitting them into two differently-named offenses the way Puerto Rico does. Idaho's manslaughter statute unusually splits into THREE named types in one statute rather than the typical two: voluntary (sudden quarrel/heat of passion), involuntary (a non-felony unlawful act, a lawful act without due caution, or reckless firearm/weapon use), and a separately named vehicular manslaughter (motor vehicle operation as a significant contributing cause of death through gross negligence). West Virginia is the only state surveyed so far where involuntary manslaughter is a misdemeanor rather than a felony, capped at 1 year in jail and a $1,000 fine, a genuinely striking departure from every other jurisdiction surveyed; voluntary manslaughter remains a felony. Hawaii's manslaughter statute covers two distinct paths, reckless killing and intentionally causing another to commit suicide, the latter a path not framed as manslaughter in most other states surveyed; extreme emotional disturbance is a separate affirmative defense reducing murder to manslaughter. New Hampshire has no separate battery statute; simple assault, which already covers 'unprivileged physical contact,' is the same statute cited for assault in the third degree above. Maine's manslaughter statute has a genuinely distinctive third path not seen in other states surveyed: an employer with direct personal control who intentionally or knowingly violates an occupational safety standard, causing a foreseeable employee death, layered alongside the more typical reckless and provoked-killing paths. Montana splits the voluntary/involuntary manslaughter distinction across two differently-named statutes, similar in structure to Puerto Rico's split: 'mitigated deliberate homicide' (heat-of-passion analog) and 'negligent homicide,' with the code explicitly stating the latter is NOT a lesser included offense of deliberate homicide. Rhode Island keeps a single, undifferentiated manslaughter offense rather than separately naming voluntary and involuntary paths, with a notably high 30-year maximum. Delaware's manslaughter statute folds four distinct paths (reckless killing, intentional killing by a means likely to cause death, extreme-emotional-disturbance killing, and causing another's suicide) into one undifferentiated offense, all graded the same. North Dakota has no separate battery statute; simple assault, which already covers willfully causing actual bodily injury, is the same statute cited for assault in the third degree above. Vermont has no separate battery statute; simple assault, which already covers attempted or actual bodily injury, is the same statute cited for assault in the third degree above. Like Vermont, DC's manslaughter statute is entirely undifferentiated, a single flat provision with no voluntary/involuntary split written into the text, just an offense name and a 30-year cap. Wyoming keeps both the voluntary (sudden heat of passion) and involuntary (reckless) manslaughter paths under one statute and one flat penalty, up to 20 years, rather than splitting them into separately graded offenses. Expansion to the remaining 2 jurisdictions is ongoing.",
  },
  {
    chargePattern: /robbery/i,
    slug: "robbery",
    plainSummary: "Robbery generally means taking property from a person or their immediate presence using force, threat of force, or fear. It's more serious than theft because it involves confronting the victim directly, and it is a felony in every state. How each state grades robbery into degrees, and what raises it from a lower to a higher tier, varies: some focus mainly on whether a weapon was used, others on the resulting injury.",
    keyTerms: [
      {
        term: "Force or Fear",
        plainMeaning: "Using physical force, or threatening immediate force, to take property or overcome resistance",
        example: "Pushing someone down to grab their bag, or saying 'give me your wallet or I'll hurt you'"
      },
      {
        term: "From Their Person or Presence",
        plainMeaning: "Taking something the victim was carrying, wearing, or had immediate control over",
        example: "Snatching a phone from their hand, not stealing from their car"
      }
    ],
    degreeContext: "California defines robbery as the felonious taking of personal property from someone's person or immediate presence, against their will, by force or fear (Penal Code § 211), then grades it into first or second degree based on the setting and circumstances. Florida's degree line depends specifically on whether the offender carried a firearm or other weapon: carrying one makes it first degree, not carrying one makes it second degree. New York defines robbery as forcible stealing, using or threatening immediate force during a larceny to take or keep property. Virginia's statute does not define robbery in the text itself; it sets penalties by circumstance instead, ranging from a Class 6 felony for robbery by threat with no weapon up to a Class 2 felony when the robbery causes serious injury or death. Ohio's base robbery statute covers having a deadly weapon, inflicting or threatening physical harm, or using or threatening force during a theft, and is a second or third degree felony depending on which of those applies; a separate 'aggravated robbery' statute covers more serious circumstances. Illinois' base robbery is force or threatened force during a taking, a Class 2 felony (Class 1 if the victim is 60 or older, disabled, or the crime happens at a school, day care, or place of worship); Illinois' armed robbery enhancement applies even if the offender only indicates having a weapon without actually possessing one. Georgia's robbery statute explicitly includes 'sudden snatching,' meaning a purse-snatch-style taking can qualify without separate proof of force or fear. North Carolina only has a codified robbery statute for armed robbery (robbery with a dangerous weapon); unarmed robbery is prosecuted under judge-made common law rather than a specific statute. New Jersey's robbery is a second degree crime by default, elevated to first degree for an attempted killing, serious injury, or a weapon. Arizona's base robbery is a class 4 felony for taking property using or threatening force, with a separate, more serious armed robbery statute for weapon use.",
    sources: [
      { citation: "Cal. Penal Code §§ 211, 212.5", jurisdiction: "CA", url: "https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=PEN&sectionNum=211." },
      { citation: "N.Y. Penal Law § 160.00", jurisdiction: "NY", url: "https://www.nysenate.gov/legislation/laws/PEN/160.00" },
      { citation: "Fla. Stat. § 812.13", jurisdiction: "FL", url: "https://www.flsenate.gov/Laws/Statutes/2024/812.13" },
      { citation: "Va. Code Ann. § 18.2-58", jurisdiction: "VA", url: "https://law.lis.virginia.gov/vacode/18.2-58/" },
      { citation: "Ohio Rev. Code Ann. § 2911.02 (robbery); § 2911.01 (aggravated robbery)", jurisdiction: "OH", url: "https://codes.ohio.gov/ohio-revised-code/section-2911.02" },
      { citation: "720 ILCS 5/18-1", jurisdiction: "IL", url: "https://codes.findlaw.com/il/chapter-720-criminal-offenses/il-st-sect-720-5-18-1/" },
      { citation: "O.C.G.A. § 16-8-40", jurisdiction: "GA", url: "https://codes.findlaw.com/ga/title-16-crimes-and-offenses/ga-code-sect-16-8-40/" },
      { citation: "N.C. Gen. Stat. § 14-87 (armed robbery only)", jurisdiction: "NC", url: "https://www.ncleg.gov/EnactedLegislation/Statutes/HTML/BySection/Chapter_14/GS_14-87.html" },
      { citation: "N.J. Stat. § 2C:15-1", jurisdiction: "NJ", url: "https://codes.findlaw.com/nj/title-2c-the-new-jersey-code-of-criminal-justice/nj-st-sect-2c-15-1/" },
      { citation: "Ariz. Rev. Stat. § 13-1902", jurisdiction: "AZ", url: "https://www.azleg.gov/ars/13/01902.htm" },
      { citation: "Tex. Penal Code § 29.02 (robbery); § 29.03 (aggravated robbery)", jurisdiction: "TX", url: "https://tcss.legis.texas.gov/resources/PE/htm/PE.29.htm" },
      { citation: "18 Pa.C.S. § 3701", jurisdiction: "PA", url: "https://codes.findlaw.com/pa/title-18-pacsa-crimes-and-offenses/pa-csa-sect-18-3701/" },
      { citation: "Mich. Comp. Laws § 750.530 (robbery); § 750.529 (armed robbery)", jurisdiction: "MI", url: "https://codes.findlaw.com/mi/chapter-750-michigan-penal-code/mi-comp-laws-750-529/" },
      { citation: "Wash. Rev. Code § 9A.56.190, 200, 210", jurisdiction: "WA", url: "https://app.leg.wa.gov/rcw/default.aspx?cite=9A.56.200" },
      { citation: "Mass. Gen. Laws ch. 265, §§ 17, 19", jurisdiction: "MA", url: "https://malegislature.gov/Laws/GeneralLaws/PartIV/TitleI/Chapter265/Section17" },
      { citation: "Tenn. Code Ann. § 39-13-401, 39-13-402", jurisdiction: "TN", url: "https://codes.findlaw.com/tn/title-39-criminal-offenses/tn-code-sect-39-13-401/" },
      { citation: "Ind. Code § 35-42-5-1", jurisdiction: "IN", url: "https://codes.findlaw.com/in/title-35-criminal-law-and-procedure/in-code-sect-35-42-5-1/" },
      { citation: "Mo. Rev. Stat. § 570.023, 570.025", jurisdiction: "MO", url: "https://revisor.mo.gov/main/OneSection.aspx?section=570.023" },
      { citation: "Md. Code Ann., Crim. Law § 3-402, 3-403", jurisdiction: "MD", url: "https://codes.findlaw.com/md/criminal-law/md-code-crim-law-sect-3-402/" },
      { citation: "Wis. Stat. § 943.32", jurisdiction: "WI", url: "https://docs.legis.wisconsin.gov/statutes/statutes/943/iii/32" },
      { citation: "Colo. Rev. Stat. § 18-4-301, 18-4-302", jurisdiction: "CO", url: "https://static.openlaws.us/laws/co/stat/title_18/article_4/part_3/section_18_4_301" },
      { citation: "Minn. Stat. § 609.24, 609.245", jurisdiction: "MN", url: "https://www.revisor.mn.gov/statutes/cite/609.24" },
      { citation: "S.C. Code Ann. § 16-11-330 (armed robbery); § 16-11-325 (strong-arm robbery)", jurisdiction: "SC", url: "https://www.scstatehouse.gov/code/t16c011.php" },
      { citation: "Ala. Code § 13A-8-41 (first degree); § 13A-8-43 (third degree, base robbery)", jurisdiction: "AL", url: "https://codes.findlaw.com/al/title-13a-criminal-code/al-code-sect-13a-8-41/" },
      { citation: "La. Rev. Stat. § 14:64 (armed robbery)", jurisdiction: "LA", url: "https://codes.findlaw.com/la/revised-statutes/la-rev-stat-tit-14-sect-64/" },
      { citation: "Ky. Rev. Stat. Ann. § 515.020", jurisdiction: "KY", url: "https://codes.findlaw.com/ky/title-l-kentucky-penal-code/ky-rev-st-sect-515-020.html" },
      { citation: "Or. Rev. Stat. § 164.415", jurisdiction: "OR", url: "https://www.oregonlegislature.gov/bills_laws/ors/ors164.html" },
      { citation: "Okla. Stat. tit. 21, § 797 (degrees of robbery); § 801 (armed robbery enhancement)", jurisdiction: "OK", url: "https://law.justia.com/codes/oklahoma/title-21/section-21-797/" },
      { citation: "Conn. Gen. Stat. § 53a-134", jurisdiction: "CT", url: "https://codes.findlaw.com/ct/title-53a-penal-code/ct-gen-st-sect-53a-134.html" },
      { citation: "Utah Code Ann. § 76-6-301 (base); § 76-6-302 (aggravated)", jurisdiction: "UT", url: "https://codes.findlaw.com/ut/title-76-utah-criminal-code/ut-code-sect-76-6-302.html" },
      { citation: "Nev. Rev. Stat. § 200.380", jurisdiction: "NV", url: "https://www.leg.state.nv.us/nrs/NRS-200.html" },
      { citation: "Iowa Code § 711.2 (first degree); § 711.3 (second degree)", jurisdiction: "IA", url: "https://law.justia.com/codes/iowa/title-xvi/chapter-711/section-711-2/" },
      { citation: "Ark. Code Ann. § 5-12-102 (robbery); § 5-12-103 (aggravated robbery)", jurisdiction: "AR", url: "https://law.justia.com/codes/arkansas/title-5/subtitle-2/chapter-12/section-5-12-103/" },
      { citation: "Miss. Code Ann. § 97-3-73 (robbery); § 97-3-79 (armed robbery)", jurisdiction: "MS", url: "https://law.justia.com/codes/mississippi/2023/title-97/chapter-3/section-97-3-79/" },
      { citation: "Kan. Stat. Ann. § 21-5420", jurisdiction: "KS", url: "https://law.justia.com/codes/kansas/2017/chapter-21/article-54/section-21-5420/" },
      { citation: "N.M. Stat. Ann. § 30-16-2", jurisdiction: "NM", url: "https://law.justia.com/codes/new-mexico/2018/chapter-30/article-16/section-30-16-2/" },
      { citation: "33 L.P.R.A. § 5259 (Código Penal Art. 189)", jurisdiction: "PR", url: "https://law.justia.com/codes/puerto-rico/2020/titulo-33/subtitulo-7/parte-ii/capitulo-335/subcapitulo-ii/5259/" },
      { citation: "Neb. Rev. Stat. § 28-324", jurisdiction: "NE", url: "https://nebraskalegislature.gov/laws/statutes.php?statute=28-324" },
      { citation: "Idaho Code § 18-6501", jurisdiction: "ID", url: "https://legislature.idaho.gov/statutesrules/idstat/title18/t18ch65/sect18-6501/" },
      { citation: "W. Va. Code § 61-2-12", jurisdiction: "WV", url: "https://code.wvlegislature.gov/61-2-12/" },
      { citation: "Haw. Rev. Stat. § 708-840; § 708-841", jurisdiction: "HI", url: "https://law.justia.com/codes/hawaii/title-37/chapter-708/section-708-840/" },
      { citation: "N.H. Rev. Stat. Ann. § 636:1", jurisdiction: "NH", url: "https://law.justia.com/codes/new-hampshire/title-lxii/chapter-636/section-636-1/" },
      { citation: "17-A M.R.S. § 651", jurisdiction: "ME", url: "https://legislature.maine.gov/statutes/17-A/title17-Asec651.html" },
      { citation: "Mont. Code Ann. § 45-5-401", jurisdiction: "MT", url: "https://mca.legmt.gov/bills/mca/title_0450/chapter_0050/part_0040/section_0010/0450-0050-0040-0010.html" },
      { citation: "R.I. Gen. Laws § 11-39-1", jurisdiction: "RI", url: "http://webserver.rilegislature.gov/Statutes/TITLE11/11-39/11-39-1.HTM" },
      { citation: "Del. Code Ann. tit. 11, § 831; § 832", jurisdiction: "DE", url: "https://delcode.delaware.gov/title11/c005/sc03/index.html" },
      { citation: "N.D. Cent. Code § 12.1-22-01", jurisdiction: "ND", url: "https://www.ndlegis.gov/cencode/t12-1c22.pdf" },
      { citation: "13 V.S.A. § 608", jurisdiction: "VT", url: "https://codes.findlaw.com/vt/title-13-crimes-and-criminal-procedure/vt-st-tit-13-sect-608/" },
      { citation: "D.C. Code § 22-2801", jurisdiction: "DC", url: "https://code.dccouncil.gov/us/dc/council/code/sections/22-2801" },
      { citation: "Wyo. Stat. § 6-2-401", jurisdiction: "WY", url: "https://www.wyoleg.gov/statutes/compress/title06.pdf" }
    ],
    dataConfidence: "medium",
    lastVerified: "2026-08",
    notes: "Verified against the original 10 anchor jurisdictions (CA, NY, FL, VA, OH, IL, GA, NC, NJ, AZ) plus TX, PA, MI, WA, MA, TN, IN, MO, MD, WI, CO, MN, and SC. Michigan's armed-robbery enhancement applies even for merely claiming to have a weapon, without actually possessing one, similar to Illinois. Massachusetts is unusual in giving armed and unarmed robbery the same maximum penalty (life or any term of years) for a first offense; the real difference is in mandatory minimums that apply only to specific armed scenarios. Indiana has an unusual separate, more severe tier specifically for robbing a pharmacist or pharmacy of controlled substances, not reflected in this general entry. Missouri's second degree robbery, unlike most states' unarmed default, still requires the offense to cause physical injury. Maryland's base robbery statute does not define the offense in its own text at all, leaving it to case law, similar to Virginia's approach. Wisconsin's armed-robbery enhancement, like Michigan's, applies based on the victim's reasonable belief a weapon was present, not actual possession of one. Colorado's aggravated robbery statute specifically requires the deadly weapon to place the victim in reasonable fear of death or bodily injury, a slightly different framing than most states' simple weapon-possession test. Minnesota calls its base tier 'simple robbery,' distinct terminology from most states' plain 'robbery.' South Carolina's armed robbery carries a mandatory minimum of 10 years with no parole until at least 7 are served, one of the steeper mandatory floors surveyed so far; its unarmed version, 'strong-arm robbery,' is defined simply as the common law offense rather than a detailed statutory test. Alabama's robbery statute is built backward compared to most states surveyed: the third degree statute defines the base offense (force or threatened force during a theft), and first degree simply layers being armed or causing serious injury on top of that base definition; merely possessing an object that appears to be a weapon, or falsely claiming to be armed, is enough to satisfy the armed element, similar to Michigan's and Wisconsin's approach. Louisiana's armed robbery carries a mandatory minimum of 10 years with no parole, probation, or suspension, comparable to South Carolina's mandatory floor and among the steepest surveyed. Kentucky's first degree robbery has a distinctive disaster-area enhancement: the same offense that is normally a Class B felony becomes a Class A felony if committed within a declared emergency area during that emergency, a provision not seen in any other state surveyed. Oregon's second degree robbery is unusual in requiring no actual weapon at all; merely representing that one is armed, or simply having another person present assisting, is enough. Oklahoma's degree line turns purely on injury rather than weapon use: first degree is inflicting serious bodily injury during the theft, and everything else (including armed robbery by weapon alone, absent injury) is second degree by that base test, though a separate enhancement statute imposes its own severe penalty, life imprisonment or a minimum of 5 years, specifically for robbery with a dangerous weapon or imitation firearm regardless of which base degree otherwise applies. Connecticut's first degree robbery carries a 5-year non-suspendable minimum specifically for the armed-with-a-deadly-weapon path, the same mandatory-floor pattern seen across several of Connecticut's other weapon-based offenses. Utah calls its enhanced tier 'aggravated robbery' rather than 'first degree,' adding a distinctive third trigger alongside the usual weapon/injury factors: taking or attempting to take an operable motor vehicle during the robbery. Nevada is the only state surveyed with a single, entirely ungraded robbery statute, no degree split at all; a deadly weapon instead triggers a separate, additional 1-to-20-year sentencing enhancement stacked on top of the base sentence rather than elevating the offense to a different named degree. Iowa keeps a genuine two-degree split, with second degree operating as a pure catch-all for any robbery that doesn't meet first degree's serious-injury-or-armed test. Arkansas calls its enhanced tier 'aggravated robbery' rather than 'first degree,' reaching all the way up to Class Y (10 to 60 years), an unusually severe ceiling for robbery compared to most states surveyed; base robbery requires no weapon at all, just employing or threatening physical force. Mississippi's armed robbery penalty is structured unusually: the jury may fix the sentence at life imprisonment, but if the jury declines to set that penalty, the court sets it at a minimum of just 3 years, an unusually wide possible sentencing range for the same offense compared to other states surveyed. Kansas keeps a straightforward base/aggravated robbery split, with aggravated robbery reaching severity level 3, one of Kansas's more serious felony tiers. New Mexico has a distinctive repeat-offense escalation for armed robbery not seen quite this way elsewhere: a first armed-robbery offense is a second degree felony, but a second or subsequent armed-robbery offense jumps all the way to a first degree felony. Puerto Rico's base robbery ('robo') is a fixed 15-year felony, and aggravated robbery jumps to a fixed 25 years for a list of factors including use of a minor, a stolen motor vehicle, physical injury, an occupied building, a firearm, or physically restraining the victim, one of the steepest base-to-aggravated jumps of any state surveyed. Nebraska's robbery statute is, like Nevada's, completely ungraded: a single offense (forcible taking, or taking by putting the victim in fear) with no first/second degree split regardless of whether a weapon was involved. Like Nevada's and Nebraska's robbery statutes, Idaho's robbery has no numbered degree split; its wide penalty range (5 years to life) absorbs aggravating facts like weapon use through sentencing discretion rather than a separate degree. West Virginia keeps a genuine two-degree robbery split, a contrast with the several recently surveyed states (Nevada, Nebraska, Idaho) that leave robbery completely ungraded; first degree requires actual violence or the threat of deadly force with a weapon, second degree covers fear of injury by other means or a disabling substance/device. Hawaii's first degree robbery notably does not require unlawfully entering a building, so it can be committed without also committing burglary, a distinction the state's own courts have drawn explicitly against the burglary statute's own dwelling-entry element. New Hampshire's robbery statute escalates from a Class B to a Class A felony if the actor was actually or apparently armed with a deadly weapon, or inflicted or attempted serious injury, with a further firearm-specific sentencing enhancement layered on top. Maine's robbery statute is a genuinely fine-grained five-path ladder across two classes, distinguishing reckless injury and threat-based takings (lower class) from intentional force, intentional injury, and being armed (higher class), rather than a simple two-degree split. Montana's robbery statute is completely ungraded, with an exceptionally wide 2-to-40-year sentencing range absorbing everything from a minor threat-based robbery to an armed, injury-causing one within a single offense rather than a degree split. Rhode Island's first degree robbery unusually combines three distinct aggravators (a dangerous weapon, victim injury, or an elderly/severely impaired victim) into one tier, while second degree's own range overlaps heavily with first degree's floor. Delaware's second degree robbery has a genuinely distinctive escalation trigger not seen in other states surveyed: taking a motor vehicle during the robbery and then committing another felony, driving under the influence, or creating an injury risk with it independently bumps the offense up a felony class. North Dakota's robbery statute is a single offense graded purely by weapon/force facts (firing a weapon, possessing one, menacing, injury, or an accomplice present) rather than numbered degrees. Vermont's robbery statute is literally titled 'Assault and Robbery' and has three internal, escalating penalty tiers (base, armed, bodily-injury-caused) within the same section rather than separate numbered degrees. DC's robbery statute is completely ungraded, like Nebraska's and Nevada's: a single offense covering force, sudden or stealthy seizure, or fear, with no first/second degree split regardless of whether a weapon was involved, since armed robbery is handled as a separate enhancement elsewhere in the code. Wyoming's robbery statute builds a clean two-tier structure mirroring its own burglary statute: base robbery is a flat 10-year felony regardless of a weapon, escalating to aggravated robbery (5 to 25 years) specifically for intentional serious bodily injury or use of a deadly weapon. Expansion to the remaining 2 jurisdictions is ongoing.",
  },
  {
    chargePattern: /burglary|breaking\s+and\s+entering/i,
    slug: "burglary",
    plainSummary: "Burglary generally means entering a building or structure without permission with the intent to commit a crime inside. In most modern versions of this charge, you don't have to actually steal anything or force your way in. Just entering with criminal intent is enough. Virginia is a notable exception: its core burglary statute still requires an actual 'breaking' and applies specifically to nighttime entry of a dwelling, closer to the traditional common-law definition than most other states.",
    keyTerms: [
      {
        term: "Unlawful Entry",
        plainMeaning: "Going into a building without permission. In most states, even entry through an open or unlocked door counts, and no physical force or 'breaking' is required",
        example: "Walking into a home through an unlocked door, or staying after being told to leave"
      },
      {
        term: "Intent to Commit a Crime",
        plainMeaning: "You planned to do something illegal once inside: theft, assault, vandalism, or another offense",
        example: "Entering a store after hours intending to steal, even before taking anything"
      },
      {
        term: "Breaking (Virginia and traditional common-law states)",
        plainMeaning: "Some form of force used to gain entry, even minimal force like pushing open a closed but unlocked door. This is not required in most modern burglary statutes, but still applies in states that follow the traditional common-law definition",
        example: "Virginia's core burglary statute requires breaking into a dwelling at night, not just entering"
      }
    ],
    degreeContext: "California and Florida do not require breaking in. California's burglary statute covers entering any house, room, or other listed structure with intent to commit theft or any felony inside. Florida's covers entering a dwelling, structure, or vehicle with intent to commit an offense inside, and grades the offense by degree based on whether the offender assaulted someone, was armed, caused significant property damage, or entered an occupied versus unoccupied space. New York requires knowingly entering or remaining unlawfully in a building with intent to commit a crime, with first degree adding aggravating factors like a weapon, injury to someone present, or displaying what appears to be a firearm. Virginia's core burglary statute is unusually traditional: it requires an actual breaking and entering of a dwelling specifically at night, a Class 3 felony, elevated to Class 2 if the person was armed; other Virginia statutes cover daytime or non-dwelling entry with different penalties. Ohio's most serious version, aggravated burglary, requires trespassing by force, stealth, or deception into an occupied structure with someone other than an accomplice present, combined with either inflicting or threatening physical harm or possessing a deadly weapon. Illinois, like California, needs no breaking, just knowingly entering or remaining without authority with intent to commit a felony or theft, and separately criminalizes residential burglary of a dwelling as a more serious offense. Georgia grades by whether the structure is a dwelling: first degree covers any dwelling, occupied or not, even one that is vacant, while second degree covers non-dwelling buildings and structures. North Carolina still requires an actual breaking and entering into a dwelling or sleeping apartment, like Virginia, but unlike Virginia has no nighttime requirement; degree there turns on whether the dwelling was occupied at the time. New Jersey's degree split is based on harm and weapons rather than the type of structure: it is second degree if the person inflicts, attempts, or threatens injury, or is armed with or displays what appears to be a weapon or explosives, and third degree otherwise. Arizona layers a weapon-based first degree on top of an underlying residential/non-residential distinction: entering a structure with intent to commit a felony or theft is third degree (nonresidential) or second degree (residential), and either becomes first degree if the person knowingly possesses explosives, a deadly weapon, or a dangerous instrument while committing it.",
    sources: [
      { citation: "Cal. Penal Code §§ 459, 460(a)", jurisdiction: "CA", url: "https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=PEN&sectionNum=459." },
      { citation: "N.Y. Penal Law § 140.30", jurisdiction: "NY", url: "https://www.nysenate.gov/legislation/laws/PEN/140.30" },
      { citation: "Fla. Stat. § 810.02", jurisdiction: "FL", url: "https://www.flsenate.gov/Laws/Statutes/2024/810.02" },
      { citation: "Va. Code Ann. § 18.2-89", jurisdiction: "VA", url: "https://law.lis.virginia.gov/vacode/18.2-89/" },
      { citation: "Ohio Rev. Code Ann. § 2911.11 (aggravated burglary)", jurisdiction: "OH", url: "https://codes.ohio.gov/ohio-revised-code/section-2911.11" },
      { citation: "720 Ill. Comp. Stat. 5/19-1, 5/19-3", jurisdiction: "IL", url: "https://codes.findlaw.com/il/chapter-720-criminal-offenses/il-st-sect-720-5-19-3/" },
      { citation: "Ga. Code Ann. § 16-7-1", jurisdiction: "GA", url: "https://codes.findlaw.com/ga/title-16-crimes-and-offenses/ga-code-sect-16-7-1/" },
      { citation: "N.C. Gen. Stat. § 14-51", jurisdiction: "NC", url: "https://www.ncleg.gov/EnactedLegislation/Statutes/HTML/BySection/Chapter_14/GS_14-51.html" },
      { citation: "N.J. Stat. Ann. § 2C:18-2", jurisdiction: "NJ", url: "https://codes.findlaw.com/nj/title-2c-the-new-jersey-code-of-criminal-justice/nj-st-sect-2c-18-2/" },
      { citation: "Ariz. Rev. Stat. §§ 13-1506, 13-1507, 13-1508", jurisdiction: "AZ", url: "https://www.azleg.gov/ars/13/01508.htm" },
      { citation: "Tex. Penal Code § 30.02", jurisdiction: "TX", url: "https://tcss.legis.texas.gov/resources/PE/htm/PE.30.htm" },
      { citation: "18 Pa.C.S. § 3502", jurisdiction: "PA", url: "https://codes.findlaw.com/pa/title-18-pacsa-crimes-and-offenses/pa-csa-sect-18-3502/" },
      { citation: "Mich. Comp. Laws § 750.110a (home invasion); § 750.110 (breaking and entering)", jurisdiction: "MI", url: "https://codes.findlaw.com/mi/chapter-750-michigan-penal-code/mi-comp-laws-750-110a/" },
      { citation: "Wash. Rev. Code § 9A.52.020, 030", jurisdiction: "WA", url: "https://app.leg.wa.gov/rcw/default.aspx?cite=9A.52.020" },
      { citation: "Mass. Gen. Laws ch. 266, §§ 14, 16", jurisdiction: "MA", url: "https://malegislature.gov/Laws/GeneralLaws/PartIV/TitleI/Chapter266/Section14" },
      { citation: "Tenn. Code Ann. § 39-14-402, 39-14-403", jurisdiction: "TN", url: "https://law.justia.com/codes/tennessee/title-39/chapter-14/part-4/section-39-14-402/" },
      { citation: "Ind. Code § 35-43-2-1", jurisdiction: "IN", url: "https://codes.findlaw.com/in/title-35-criminal-law-and-procedure/in-code-sect-35-43-2-1/" },
      { citation: "Mo. Rev. Stat. § 569.160, 569.170", jurisdiction: "MO", url: "https://revisor.mo.gov/main/OneSection.aspx?section=569.160" },
      { citation: "Md. Code Ann., Crim. Law § 6-202, 6-203", jurisdiction: "MD", url: "https://codes.findlaw.com/md/criminal-law/md-code-crim-law-sect-6-202/" },
      { citation: "Wis. Stat. § 943.10", jurisdiction: "WI", url: "https://docs.legis.wisconsin.gov/statutes/statutes/943/ii/10" },
      { citation: "Colo. Rev. Stat. § 18-4-202, 18-4-203", jurisdiction: "CO", url: "https://static.openlaws.us/laws/co/stat/title_18/article_4/part_2/section_18_4_202" },
      { citation: "Minn. Stat. § 609.582", jurisdiction: "MN", url: "https://www.revisor.mn.gov/statutes/cite/609.582" },
      { citation: "S.C. Code Ann. § 16-11-311 (first degree); § 16-11-312 (second degree)", jurisdiction: "SC", url: "https://www.scstatehouse.gov/code/t16c011.php" },
      { citation: "Ala. Code § 13A-7-5", jurisdiction: "AL", url: "https://codes.findlaw.com/al/title-13a-criminal-code/al-code-sect-13a-7-5/" },
      { citation: "La. Rev. Stat. § 14:60 (aggravated burglary)", jurisdiction: "LA", url: "https://codes.findlaw.com/la/revised-statutes/la-rev-stat-tit-14-sect-60/" },
      { citation: "Ky. Rev. Stat. Ann. § 511.020", jurisdiction: "KY", url: "https://codes.findlaw.com/ky/title-l-kentucky-penal-code/ky-rev-st-sect-511-020.html" },
      { citation: "Or. Rev. Stat. § 164.225", jurisdiction: "OR", url: "https://www.oregonlegislature.gov/bills_laws/ors/ors164.html" },
      { citation: "Okla. Stat. tit. 21, § 1431 (first degree); § 1436 (penalties)", jurisdiction: "OK", url: "https://law.justia.com/codes/oklahoma/title-21/section-21-1431/" },
      { citation: "Conn. Gen. Stat. § 53a-101", jurisdiction: "CT", url: "https://codes.findlaw.com/ct/title-53a-penal-code/ct-gen-st-sect-53a-101.html" },
      { citation: "Utah Code Ann. § 76-6-203 (aggravated burglary)", jurisdiction: "UT", url: "https://law.justia.com/codes/utah/title-76/chapter-6/part-2/section-203/" },
      { citation: "Nev. Rev. Stat. § 205.060", jurisdiction: "NV", url: "https://www.leg.state.nv.us/nrs/NRS-205.html" },
      { citation: "Iowa Code § 713.3", jurisdiction: "IA", url: "https://law.justia.com/codes/iowa/title-xvi/chapter-713/section-713-3/" },
      { citation: "Ark. Code Ann. § 5-39-201", jurisdiction: "AR", url: "https://law.justia.com/codes/arkansas/title-5/subtitle-4/chapter-39/subchapter-2/section-5-39-201/" },
      { citation: "Miss. Code Ann. § 97-17-23", jurisdiction: "MS", url: "https://law.justia.com/codes/mississippi/2017/title-97/chapter-17/in-general/section-97-17-23/" },
      { citation: "Kan. Stat. Ann. § 21-5807", jurisdiction: "KS", url: "https://law.justia.com/codes/kansas/2016/chapter-21/article-58/section-21-5807/" },
      { citation: "N.M. Stat. Ann. § 30-16-3", jurisdiction: "NM", url: "https://law.justia.com/codes/new-mexico/2019/chapter-30/article-16/section-30-16-3/" },
      { citation: "33 L.P.R.A. § 5264 (Código Penal Art. 194)", jurisdiction: "PR", url: "https://law.justia.com/codes/puerto-rico/2018/titulo-33/subtitulo-7/parte-ii/capitulo-335/subcapitulo-v/5264/" },
      { citation: "Neb. Rev. Stat. § 28-507", jurisdiction: "NE", url: "https://nebraskalegislature.gov/laws/statutes.php?statute=28-507" },
      { citation: "Idaho Code § 18-1401", jurisdiction: "ID", url: "https://legislature.idaho.gov/statutesrules/idstat/title18/t18ch14/sect18-1401/" },
      { citation: "W. Va. Code § 61-3-11", jurisdiction: "WV", url: "https://code.wvlegislature.gov/61-3-11/" },
      { citation: "Haw. Rev. Stat. § 708-810; § 708-811", jurisdiction: "HI", url: "https://law.justia.com/codes/hawaii/title-37/chapter-708/section-708-810/" },
      { citation: "N.H. Rev. Stat. Ann. § 635:1", jurisdiction: "NH", url: "https://law.justia.com/codes/new-hampshire/title-lxii/chapter-635/section-635-1/" },
      { citation: "17-A M.R.S. § 401", jurisdiction: "ME", url: "https://legislature.maine.gov/statutes/17-A/title17-Asec401.html" },
      { citation: "Mont. Code Ann. § 45-6-204", jurisdiction: "MT", url: "https://mca.legmt.gov/bills/mca/title_0450/chapter_0060/part_0020/section_0040/0450-0060-0020-0040.html" },
      { citation: "R.I. Gen. Laws § 11-8-1", jurisdiction: "RI", url: "http://webserver.rilegislature.gov/Statutes/TITLE11/11-8/11-8-1.HTM" },
      { citation: "Del. Code Ann. tit. 11, § 824; § 825; § 826", jurisdiction: "DE", url: "https://delcode.delaware.gov/title11/c005/sc03/index.html" },
      { citation: "N.D. Cent. Code § 12.1-22-02", jurisdiction: "ND", url: "https://www.ndlegis.gov/cencode/t12-1c22.pdf" },
      { citation: "13 V.S.A. § 1201", jurisdiction: "VT", url: "https://codes.findlaw.com/vt/title-13-crimes-and-criminal-procedure/vt-st-tit-13-sect-1201/" },
      { citation: "D.C. Code § 22-801", jurisdiction: "DC", url: "https://code.dccouncil.gov/us/dc/council/code/sections/22-801" },
      { citation: "Wyo. Stat. § 6-3-301", jurisdiction: "WY", url: "https://www.wyoleg.gov/statutes/compress/title06.pdf" }
    ],
    dataConfidence: "high",
    lastVerified: "2026-08",
    notes: "Verified against the original 10 anchor jurisdictions (CA, NY, FL, VA, OH, IL, GA, NC, NJ, AZ) plus TX, PA, MI, WA, MA, TN, IN, MO, MD, WI, CO, MN, and SC. Pennsylvania is a notable structural outlier: it has no third degree burglary tier at all, unlike most states surveyed here. Michigan is the only state surveyed where the breaking requirement runs backward: no breaking is required to enter a dwelling (home invasion), but breaking IS required for a non-dwelling building. Massachusetts is the strictest surveyed: it requires both an actual breaking AND nighttime entry of a dwelling, with a minimum sentence of 10 years. Tennessee inverts the meaning of 'aggravated' in its own statutes: elsewhere in Tennessee law aggravated means weapon- or injury-based, but its 'aggravated burglary' just means burglary of a dwelling. Indiana is one of the few states that still requires an actual breaking for ordinary burglary, not just unauthorized entry; Missouri, like most modern states, requires only unauthorized entry, no breaking. Maryland also requires an actual breaking, like Indiana and Massachusetts, and its first degree burglary statute splits into two separately named offenses (burglary and 'home invasion') based on the intended crime inside. Wisconsin requires only unlawful entry, no breaking, but its aggravated tier notably includes committing a battery against someone present, in addition to the more typical weapon/occupancy factors. Colorado requires only unlawful entry for first degree, but its second degree tier offers an alternative breaking-based path, and grades severity by structure type (dwelling and drug/firearm targets are more serious than other buildings) rather than purely by aggravating factors. Minnesota goes further than any state surveyed so far, with a genuine four-tier degree system (most states have two or three); its second degree tier specifically singles out banks, pharmacies, and government/religious/historic/school buildings for enhanced treatment. South Carolina requires only unlawful entry, no breaking, for both degrees, and its first degree penalty is notably harsh: the statute defines the life sentence as running until death, though a court may discretionarily reduce it to a minimum of 15 years. Alabama also requires only unlawful entry, no breaking, for first degree, adding being armed with explosives as a unique aggravating factor not seen in other states surveyed. Louisiana also requires only unlawful entry, no breaking, for its aggravated tier, and uniquely includes committing a battery against someone present as an independent aggravating path alongside the more typical weapon factors, similar to Wisconsin's approach. Kentucky requires only unlawful entry, no breaking, for first degree, and carries the same disaster-area Class A felony enhancement found in its robbery statute. Oregon requires only unlawful entry too, and is one of the few states surveyed where simply the building being a dwelling, with no other aggravating factor at all, is enough on its own to make it first degree. Oklahoma is one of the few states surveyed with a genuine three-degree burglary system (like South Carolina's four-tier and Kentucky's/Louisiana's two-tier systems, but distinct from both) and, unusually among modern states, still requires an actual breaking for its first degree tier, closer to the traditional common-law approach shared by Virginia, North Carolina, Indiana, Massachusetts, and Maryland. Connecticut requires no breaking for its weapon or injury paths, but does still require nighttime entry of a dwelling specifically for its third path, an echo of the traditional common-law approach layered onto an otherwise modern no-breaking statute; its weapon path also carries a 5-year non-suspendable minimum. Utah's genuine top tier is called 'aggravated burglary,' not 'first degree'; this project's underlying citation database had instead pointed to the base burglary statute, which tops out at only a second degree felony even for a dwelling, a real mismapping corrected here after independently confirming both statutes' text. Nevada grades burglary by structure type rather than numbered degrees, residential burglary is the most serious tier, business next, then general structure, then motor vehicle (the only tier with its own repeat-offense enhancement); a weapon during any of these triggers its own elevated felony penalty regardless of which structure type applies. Iowa's first degree requires the structure to actually be occupied at the time (not merely a dwelling), combined with an explosive, a weapon, actual injury, or a sexual-abuse-level act; no breaking is required. Arkansas grades burglary by structure type rather than an occupancy or weapon test: residential burglary (any residential structure, regardless of whether anyone is present) outranks commercial burglary of a non-residential structure, with no breaking required for either. Mississippi, by contrast, still requires an actual breaking and entering of a dwelling, closer to the traditional common-law approach shared by Virginia, North Carolina, Massachusetts, Maryland, and Indiana, with a distinct enhancement raising the mandatory minimum substantially if the offense occurs under circumstances likely to terrorize an occupant actually present. Kansas requires no breaking at all and applies the exact same base intent test uniformly across dwellings, non-dwelling structures, and vehicles alike; its aggravated tier turns purely on whether a person happens to be present in the dwelling, not on a weapon or injury element the way most other states' top burglary tier works. New Mexico also grades purely by structure type rather than a weapon or injury test: unauthorized entry of a dwelling is a third degree felony, while the identical conduct in a vehicle or other non-dwelling structure is only a fourth degree felony, with no breaking required for either. Puerto Rico's base 'escalamiento' requires no breaking, just entering a structure with intent to commit a felony or illegal appropriation, fixed 3-year term; the aggravated version rises to a fixed 8 years for an occupied building, government-assigned public housing, or forced entry specifically, an unusual combination of factors not seen quite this way in other states surveyed. Nebraska's burglary statute is also completely ungraded, and still requires an actual breaking, joining Virginia, North Carolina, Massachusetts, Maryland, Indiana, and Mississippi rather than the no-breaking-required modern majority. Idaho's burglary statute is unusually broad in the range of places it covers beyond ordinary buildings, including tents, vessels, vehicles, trailers, airplanes, and railroad cars entered with intent to commit theft or any felony; like Nebraska's and Nevada's, no breaking is required and there is no numbered degree split. West Virginia's burglary statute requires no breaking, entry alone with unlawful intent suffices, and a separate lower-penalty statute covers non-dwelling structures including offices, warehouses, railroad cars, and vessels. Hawaii's burglary statute treats dwelling status as only one of three equally sufficient paths to first degree (alongside being armed with a dangerous instrument or inflicting/attempting bodily injury), rather than dwelling status being a required element the way it is in some other states surveyed. New Hampshire's burglary statute requires BOTH dwelling status AND nighttime together to trigger its top felony tier, a narrower dwelling-based aggravator condition than the simple dwelling enhancement most states use. Maine's burglary statute uses a three-tier C/B/A structure, more granular than most states' simple two-tier split, and reserves its top tier specifically for being armed with a firearm, with dwelling status just one of several equal paths to the middle tier rather than an automatic top-tier trigger. Montana's burglary statute requires no breaking, and its aggravated tier (weapon, explosives, or injury) simply doubles the maximum sentence from 20 to 40 years rather than creating a differently-numbered offense. Rhode Island keeps two separate burglary-adjacent offenses rather than a numbered degree split: 'burglary' itself, and a distinct lesser statute for unlawfully breaking and entering a dwelling any time of day, which doesn't require the same nighttime/felonious-intent elements as traditional burglary. Delaware's burglary structure runs three full degrees plus a distinct 'home invasion' variant within first degree carrying its own 6-year mandatory minimum when a specific serious felony is committed during the entry, one of the richest burglary structures found in this project. North Dakota's burglary statute escalates from Class C to Class B for either a nighttime dwelling entry specifically or a weapon/injury/restraint during entry or flight from any structure, two independent aggravating paths to the same top tier. Vermont's burglary statute builds a genuinely rich four-tier structure from two independent aggravating factors, weapon and occupied dwelling, combined, rather than a single degree split. DC keeps a genuine two-degree burglary structure, but the dividing line is occupancy at the time of entry rather than a weapon: first degree requires a person present in the dwelling (5 to 30 years), second degree covers unoccupied dwellings and other structures like banks, stores, vessels, and railcars (2 to 15 years); notably, no actual breaking is required for either degree. Wyoming's burglary statute structurally mirrors robbery's own weapon/injury-based aggravation scheme rather than grading by dwelling occupancy the way most states surveyed do: base burglary is a flat 10-year felony regardless of whether the structure is a dwelling, escalating to aggravated burglary (5 to 25 years) only for a weapon or bodily injury during the entry, and no actual breaking is required for either tier. Expansion to the remaining 2 jurisdictions is ongoing.",
  },
  {
    chargePattern: /^(?!.*(?:shoplifting|retail.theft)).*(?:theft|larceny|stealing|fare.evasion)/i,
    slug: "theft",
    plainSummary: "Theft or larceny means taking someone else's property without permission and without intending to return it. The seriousness depends heavily on how much the property was worth, and the exact dollar line between a misdemeanor and a felony is set separately by each state, and varies significantly.",
    keyTerms: [
      {
        term: "Intent to Permanently Deprive",
        plainMeaning: "Planning to keep the property, not just borrow it",
        example: "Taking a bike to sell is theft; taking it for a quick ride might not be"
      },
      {
        term: "Petty/Petit vs. Grand Theft",
        plainMeaning: "The dollar amount determines the charge level. Below the state's threshold is a misdemeanor (called petty or petit theft/larceny); at or above it is a felony (grand theft/larceny)",
        example: "Florida's felony threshold is $750; New York's and Virginia's are $1,000"
      }
    ],
    degreeContext: "The felony threshold varies dramatically by state. New Jersey's is by far the lowest found so far: theft of $200 or more is already a fourth degree crime (New Jersey's felony-equivalent tier). Illinois sets its threshold at $500, Florida at $750, and New York, Virginia, Ohio, and Arizona all at $1,000. North Carolina's is also $1,000, though certain items (property taken from a person, firearms, explosives, and repeat offenders with four or more prior larceny convictions) are automatic felonies regardless of value. Georgia's is the highest surveyed at $1,500. Above these baselines, states structure their felony tiers very differently: Florida has three grand theft degrees topping out at $100,000+, Ohio has five felony degrees scaling to $1,500,000+, and Illinois has felony tiers reaching a non-probationable Class 1 felony and Class X felony at the highest amounts. California's theft statute (Penal Code § 484) does not state a specific felony dollar threshold in the base definition itself; that threshold is set in a separate section. Certain items, including firearms and motor vehicles, are often treated as felony-level theft in some states regardless of their dollar value.",
    sources: [
      { citation: "Cal. Penal Code § 484", jurisdiction: "CA", url: "https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=PEN&sectionNum=484." },
      { citation: "N.Y. Penal Law §§ 155.25, 155.30", jurisdiction: "NY", url: "https://www.nysenate.gov/legislation/laws/PEN/155.25" },
      { citation: "Fla. Stat. § 812.014", jurisdiction: "FL", url: "https://www.flsenate.gov/Laws/Statutes/2024/812.014" },
      { citation: "Va. Code Ann. § 18.2-96", jurisdiction: "VA", url: "https://law.lis.virginia.gov/vacode/18.2-96/" },
      { citation: "Ohio Rev. Code Ann. § 2913.02", jurisdiction: "OH", url: "https://codes.ohio.gov/ohio-revised-code/section-2913.02" },
      { citation: "720 ILCS 5/16-1", jurisdiction: "IL", url: "https://codes.findlaw.com/il/chapter-720-criminal-offenses/il-st-sect-720-5-16-1/" },
      { citation: "O.C.G.A. §§ 16-8-2, 16-8-12", jurisdiction: "GA", url: "https://codes.findlaw.com/ga/title-16-crimes-and-offenses/ga-code-sect-16-8-2/" },
      { citation: "N.C. Gen. Stat. § 14-72", jurisdiction: "NC", url: "https://www.ncleg.gov/EnactedLegislation/Statutes/HTML/BySection/Chapter_14/GS_14-72.html" },
      { citation: "N.J. Stat. §§ 2C:20-3, 2C:20-2", jurisdiction: "NJ", url: "https://codes.findlaw.com/nj/title-2c-the-new-jersey-code-of-criminal-justice/nj-st-sect-2c-20-3/" },
      { citation: "Ariz. Rev. Stat. § 13-1802", jurisdiction: "AZ", url: "https://www.azleg.gov/ars/13/01802.htm" },
      { citation: "Tex. Penal Code § 31.03", jurisdiction: "TX", url: "https://tcss.legis.texas.gov/resources/PE/htm/PE.31.htm" },
      { citation: "18 Pa.C.S. §§ 3921, 3903", jurisdiction: "PA", url: "https://codes.findlaw.com/pa/title-18-pacsa-crimes-and-offenses/pa-csa-sect-18-3903/" },
      { citation: "Mich. Comp. Laws § 750.356", jurisdiction: "MI", url: "https://codes.findlaw.com/mi/chapter-750-michigan-penal-code/mi-comp-laws-750-356/" },
      { citation: "Wash. Rev. Code §§ 9A.56.030, 040, 050", jurisdiction: "WA", url: "https://app.leg.wa.gov/rcw/default.aspx?cite=9A.56.030" },
      { citation: "Mass. Gen. Laws ch. 266, § 30", jurisdiction: "MA", url: "https://malegislature.gov/Laws/GeneralLaws/PartIV/TitleI/Chapter266/Section30" },
      { citation: "Tenn. Code Ann. § 39-14-105", jurisdiction: "TN", url: "https://codes.findlaw.com/tn/title-39-criminal-offenses/tn-code-sect-39-14-105/" },
      { citation: "Ind. Code § 35-43-4-2", jurisdiction: "IN", url: "https://codes.findlaw.com/in/title-35-criminal-law-and-procedure/in-code-sect-35-43-4-2/" },
      { citation: "Mo. Rev. Stat. § 570.030 (stealing)", jurisdiction: "MO", url: "https://revisor.mo.gov/main/OneSection.aspx?section=570.030" },
      { citation: "Md. Code Ann., Crim. Law § 7-104", jurisdiction: "MD", url: "https://codes.findlaw.com/md/criminal-law/md-code-crim-law-sect-7-104/" },
      { citation: "Wis. Stat. § 943.20", jurisdiction: "WI", url: "https://docs.legis.wisconsin.gov/statutes/statutes/943/iii/20" },
      { citation: "Colo. Rev. Stat. § 18-4-401", jurisdiction: "CO", url: "https://static.openlaws.us/laws/co/stat/title_18/article_4/part_4/section_18_4_401" },
      { citation: "Minn. Stat. § 609.52", jurisdiction: "MN", url: "https://www.revisor.mn.gov/statutes/cite/609.52" },
      { citation: "S.C. Code Ann. § 16-13-30", jurisdiction: "SC", url: "https://www.scstatehouse.gov/code/t16c013.php" },
      { citation: "Ala. Code § 13A-8-3", jurisdiction: "AL", url: "https://codes.findlaw.com/al/title-13a-criminal-code/al-code-sect-13a-8-3/" },
      { citation: "La. Rev. Stat. § 14:67", jurisdiction: "LA", url: "https://codes.findlaw.com/la/revised-statutes/la-rev-stat-tit-14-sect-67/" },
      { citation: "Ky. Rev. Stat. Ann. § 514.030", jurisdiction: "KY", url: "https://codes.findlaw.com/ky/title-l-kentucky-penal-code/ky-rev-st-sect-514-030.html" },
      { citation: "Or. Rev. Stat. § 164.043-164.057", jurisdiction: "OR", url: "https://www.oregonlegislature.gov/bills_laws/ors/ors164.html" },
      { citation: "Okla. Stat. tit. 21, § 1704, 1705", jurisdiction: "OK", url: "https://law.justia.com/codes/oklahoma/title-21/section-21-1704/" },
      { citation: "Conn. Gen. Stat. § 53a-122 to § 53a-125b", jurisdiction: "CT", url: "https://codes.findlaw.com/ct/title-53a-penal-code/ct-gen-st-sect-53a-122/" },
      { citation: "Utah Code Ann. § 76-6-412", jurisdiction: "UT", url: "https://law.justia.com/codes/utah/title-76/chapter-6/part-4/section-412/" },
      { citation: "Nev. Rev. Stat. § 205.220, 205.222", jurisdiction: "NV", url: "https://www.leg.state.nv.us/nrs/NRS-205.html" },
      { citation: "Iowa Code § 714.2", jurisdiction: "IA", url: "https://law.justia.com/codes/iowa/title-xvi/chapter-714/section-714-2/" },
      { citation: "Ark. Code Ann. § 5-36-103", jurisdiction: "AR", url: "https://law.justia.com/codes/arkansas/2020/title-5/subtitle-4/chapter-36/subchapter-1/section-5-36-103/" },
      { citation: "Miss. Code Ann. § 97-17-41", jurisdiction: "MS", url: "https://law.justia.com/codes/mississippi/2019/title-97/chapter-17/in-general/section-97-17-41/" },
      { citation: "Kan. Stat. Ann. § 21-5801", jurisdiction: "KS", url: "https://law.justia.com/codes/kansas/chapter-21/article-58/section-21-5801/" },
      { citation: "N.M. Stat. Ann. § 30-16-1", jurisdiction: "NM", url: "https://law.justia.com/codes/new-mexico/2011/chapter30/article16/section30-16-1/" },
      { citation: "33 L.P.R.A. § 5251 (Código Penal Art. 181)", jurisdiction: "PR", url: "https://law.justia.com/codes/puerto-rico/2018/titulo-33/subtitulo-7/parte-ii/capitulo-335/subcapitulo-i/5252/" },
      { citation: "Neb. Rev. Stat. § 28-518", jurisdiction: "NE", url: "https://nebraskalegislature.gov/laws/statutes.php?statute=28-518" },
      { citation: "Idaho Code § 18-2403; § 18-2407 (grading)", jurisdiction: "ID", url: "https://legislature.idaho.gov/statutesrules/idstat/title18/t18ch24/sect18-2407/" },
      { citation: "W. Va. Code § 61-3-13", jurisdiction: "WV", url: "https://code.wvlegislature.gov/61-3-13/" },
      { citation: "Haw. Rev. Stat. §§ 708-830.5 to 708-833", jurisdiction: "HI", url: "https://law.justia.com/codes/hawaii/title-37/chapter-708/section-708-831/" },
      { citation: "N.H. Rev. Stat. Ann. § 637:11", jurisdiction: "NH", url: "https://law.justia.com/codes/new-hampshire/title-lxii/chapter-637/section-637-11/" },
      { citation: "17-A M.R.S. § 353", jurisdiction: "ME", url: "https://legislature.maine.gov/statutes/17-A/title17-Asec353.html" },
      { citation: "Mont. Code Ann. § 45-6-301", jurisdiction: "MT", url: "https://mca.legmt.gov/bills/mca/title_0450/chapter_0060/part_0030/section_0010/0450-0060-0030-0010.html" },
      { citation: "R.I. Gen. Laws § 11-41-5", jurisdiction: "RI", url: "http://webserver.rilegislature.gov/Statutes/TITLE11/11-41/11-41-5.HTM" },
      { citation: "Del. Code Ann. tit. 11, § 841", jurisdiction: "DE", url: "https://delcode.delaware.gov/title11/c005/sc03/index.html" },
      { citation: "N.D. Cent. Code § 12.1-23-05", jurisdiction: "ND", url: "https://www.ndlegis.gov/cencode/t12-1c23.pdf" },
      { citation: "13 V.S.A. § 2501", jurisdiction: "VT", url: "https://codes.findlaw.com/vt/title-13-crimes-and-criminal-procedure/vt-st-tit-13-sect-2501/" },
      { citation: "D.C. Code § 22-3212", jurisdiction: "DC", url: "https://code.dccouncil.gov/us/dc/council/code/sections/22-3212" },
      { citation: "Wyo. Stat. § 6-3-402", jurisdiction: "WY", url: "https://www.wyoleg.gov/statutes/compress/title06.pdf" }
    ],
    dataConfidence: "medium",
    lastVerified: "2026-08",
    notes: "Verified against the original 10 anchor jurisdictions (CA, NY, FL, VA, OH, IL, GA, NC, NJ, AZ) plus TX, PA, MI, WA, MA, TN, IN, MO, MD, WI, CO, MN, and SC. Missouri's 'stealing' statute is the most granular, item-specific theft ladder surveyed so far, grading many categories (firearms, livestock, motor vehicles, financial-institution property) by their own rules rather than value alone. Wisconsin's felony threshold, $2,500, is notably higher than most states surveyed; Colorado's, at $2,000, is also on the higher end. Minnesota has a distinct middle gross-misdemeanor tier ($500-$1,000) most states don't have, plus a separate enhancement that can add up to 50 percent to a felony sentence if the theft created a foreseeable risk of bodily harm. South Carolina's felony threshold, $2,000, sits in the middle of the range surveyed, with a further step up to a more serious felony tier at $10,000. Alabama's felony threshold, $2,500, is on the higher end of the range surveyed, and its first degree tier automatically includes any property taken directly from a person or any stolen motor vehicle, regardless of dollar value, similar to North Carolina's automatic-felony carve-outs. Louisiana has four value tiers rather than the two or three seen in most states (under $1,000, $1,000-$5,000, $5,000-$25,000, and $25,000+), each with its own separate penalty range, and allows multiple distinct acts of theft to be aggregated together to reach a higher tier. Kentucky has the most finely graded value ladder found so far, six tiers from a base Class B misdemeanor under $500 up through two separate million-dollar-and-above felony tiers, with a firearm as an automatic felony regardless of value and a three-strikes-within-five-years escalation for repeat low-value theft. Oregon's degree numbering runs backward from the convention most states use: third degree is its lowest tier (under $100) and first degree is its highest named tier ($1,000+), with a separate 'aggravated first degree' label (not a numbered degree) for $10,000 and above; first degree also automatically applies regardless of value to theft during a declared emergency or of a firearm, explosive, or certain animals. Oklahoma's felony threshold, recently raised from $500 to $1,000 by 2021 legislation, is on the lower end of the range surveyed, but its felony penalty is notably lenient by comparison: grand larceny caps at 5 years regardless of how far above $1,000 the property's value goes, with no higher escalating tiers the way most other states structure their theft ladders; property taken directly from a person is automatically grand larceny regardless of value. Connecticut has the most finely graded theft ladder surveyed, six numbered degrees running from $20,000+ (first degree) down to under $500 (sixth degree), and, like Oklahoma, automatically treats property taken directly from a person as a higher degree regardless of value; it also automatically elevates fraud against elderly, disabled, or otherwise vulnerable victims to second degree regardless of the dollar amount. Utah's felony threshold, $1,500, sits toward the lower end of the range surveyed, and automatically treats theft of a firearm or motor vehicle as a second degree felony regardless of value; this project's underlying citation database had pointed the felony-grading citation to a different, unrelated theft section, corrected here to the actual classification statute. Nevada's felony threshold, $1,200, is also toward the lower end of the range surveyed, scaling up to a Category B felony (1 to 10 years, up to $10,000 fine) at $2,500 and above. Iowa's felony threshold, $1,500, sits in a similar range, but its five-tier ladder (first through fifth degree) is more finely graded than most, and, like several other states surveyed, automatically treats property taken directly from a person as first degree regardless of value. Arkansas's top felony threshold, $25,000, is notably high compared to every other state surveyed, but it also has a distinctive repeat-offense trap: a theft under $1,000 automatically becomes a felony if the person has any prior theft conviction of any classification within the preceding 10 years, regardless of how small the current theft is. Mississippi's felony threshold, $1,000, is on the lower end of the range surveyed, and it has its own distinctive carve-out: theft from a church, synagogue, temple, or other place of worship is automatically grand larceny at a lower dollar threshold than the general rule. Kansas's felony threshold, $1,500, is also on the lower end, with its own repeat-offense trap similar to Arkansas's: theft between $50 and $1,500 becomes a felony rather than a misdemeanor if the person has a prior theft conviction within the preceding 5 years, regardless of how small the current theft is. New Mexico's felony threshold, $500, is among the lowest found in this project, with value-independent automatic-felony carve-outs for livestock (always third degree) and firearms (always at least fourth degree below $2,500), similar in spirit to Louisiana's and Oklahoma's automatic-felony property carve-outs. Puerto Rico's theft equivalent, 'apropiación ilegal' (illegal appropriation), is a misdemeanor below $500 and a fixed-term felony above it (3 years for $500-$10,000, 8 years for $10,000 or more, 15 years specifically for public funds or government property), a determinate-sentencing structure distinct from every indeterminate-range or felony-class state surveyed so far. Nebraska's theft statute carries a repeat-offense escalation trap similar to Arkansas's and Kansas's: a misdemeanor theft conviction escalates by a full class on a second offense and again on a third, with prior convictions counting only within a 10-year look-back window. Idaho's grand theft threshold combines a $1,000 value line with several value-independent automatic-felony triggers not seen combined quite this way elsewhere: any firearm regardless of value, livestock over $150, anything taken directly from a person's body regardless of value, and an aggregate of $50 or more across three or more incidents within three days. West Virginia's petit larceny misdemeanor carries a $2,500 maximum fine, notably the same cap as the discretionary jail-alternative sentence for the felony grand larceny tier above it. Hawaii grades theft into four numbered degrees rather than the two or three seen in most states; the exact top-line value thresholds separating first from second degree, and fourth degree's own threshold, could not be independently confirmed with confidence this pass, so this entry is marked lower confidence pending a closer follow-up read. New Hampshire's theft statute carries a repeat-offense escalation trap similar to Arkansas's, Kansas's, and Nebraska's: two or more prior theft convictions alone can bump a small theft into a felony tier, and any firearm theft is an automatic felony regardless of value. Maine's theft statute has an oddly specific carve-out not seen in other states surveyed: unauthorized audio/video recording in a movie theater without the owner's consent is graded at the same class as theft of $500-$1,000 in property. Montana's theft statute has a distinctive livestock carve-out: a value-independent mandatory minimum FINE of at least $5,000 regardless of the animals' actual worth, rather than a mandatory prison term the way some other states' livestock carve-outs work. Rhode Island's theft statute has a striking, genuinely distinctive elder-victim enhancement running on its own separate, far harsher scale: theft under $500 from a victim 65 or older is a mandatory 1-to-5-year felony, far more severe than the same-value theft from a non-elderly victim under the standard misdemeanor tier. Delaware's theft statute has a distinctive vulnerable-victim structure that shifts the ENTIRE grading ladder up by classes for victims 62+, impaired adults, or persons with disabilities, rather than running a separate parallel scale the way Rhode Island's elder-victim enhancement does. North Dakota's theft statute has an unusually dense Class C felony tier triggered by many alternative value-independent categories beyond the standard $1,000 line, including firearms, livestock, government records, and credit/debit cards, alongside a separate repeat-shoplifting escalation trap. Vermont's grand larceny threshold, $900, is a notably precise, non-round value line compared to most states' $500/$1,000/$1,500 thresholds. DC's first degree theft threshold, $1,000 or more, includes a distinctive aggregation rule not seen this way in other states surveyed: two or more thefts within six months with a combined value of $1,000 or more also qualify, and a person with two or more prior theft convictions faces a steep enhancement to 15 years with a mandatory one-year minimum. Wyoming's theft statute carries a distinctive automatic-felony carve-out regardless of value, tied to its agricultural economy: theft of a firearm, horse, mule, sheep, cattle, buffalo, or swine is a felony no matter how little the property is worth, and a third or subsequent theft-type conviction is also automatically a felony regardless of value. Expansion to the remaining 2 jurisdictions is ongoing.",
  },
  {
    chargePattern: /\b(?:dui|dwi|owi|oui|ovi|ovuii)\b|drunk.*driv|driving.{0,30}under.(?:the.)?influence|driving.while.intoxicated|operating.while.intox|operating.under.(?:the.)?influence|operating.under.influence/i,
    slug: "dui",
    plainSummary: "DUI (Driving Under the Influence), DWI (Driving While Intoxicated), and OVI (Operating a Vehicle Impaired, Ohio's term) all describe operating a vehicle while impaired by alcohol or drugs. You can be charged either for showing signs of impairment, or for testing at or above the state's blood alcohol content (BAC) threshold, regardless of whether your driving seemed fine. New York uniquely has a separate, lower-threshold charge, Driving While Ability Impaired (DWAI), for impairment below the level needed for a full DWI.",
    keyTerms: [
      {
        term: "Blood Alcohol Content (BAC)",
        plainMeaning: "The percentage of alcohol in your blood. 0.08% is the standard legal limit in most states, but the exact structure of the law around that number varies",
        example: "0.08% is roughly 2 to 3 drinks in an hour for most people, but varies by weight"
      },
      {
        term: "Under the Influence / Impairment",
        plainMeaning: "Your ability to drive safely is affected by alcohol or drugs, which can be charged separately from or in addition to a BAC-based charge",
        example: "You can be arrested below 0.08% if you show signs of impairment"
      },
      {
        term: "Implied Consent",
        plainMeaning: "By driving, you automatically agreed to take a breath or blood test if asked",
        example: "Refusing the test often means automatic license suspension"
      }
    ],
    degreeContext: "California, Florida, and Virginia all use 0.08% BAC as the standard per se threshold, alongside a separate general-impairment test that does not depend on a specific number. New York adds a lower tier: Driving While Ability Impaired (DWAI) applies below the 0.08% DWI threshold, and there is a separate aggravated DWI at 0.18% BAC, with an additional enhancement if a child under 16 is in the car. Ohio's OVI statute does not use a simple single threshold: the standard offense covers 0.08% up to 0.16% BAC, with a separate 'high-test' enhanced penalty starting at 0.17%. Illinois, Georgia, North Carolina, and Arizona all add a zero-tolerance rule for controlled substances: any detectable amount of certain drugs or their metabolites in your system while driving is a violation on its own, with no impairment or specific concentration required. Arizona's impairment standard is unusually strict, worded as impaired 'to the slightest degree.' New Jersey is unusual in a different way: DWI is codified in its motor vehicle title rather than its criminal code, and a first offense has three separate BAC tiers (0.08 to 0.10, 0.10 or more, and 0.15 or more) with penalties that increase directly with the BAC level, not just with prior offenses. First offense DUI is usually a misdemeanor (or a non-criminal traffic violation in New Jersey) across these states, but a high BAC, prior offenses, an accident causing injury, or a child passenger can elevate the charge or penalty significantly.",
    sources: [
      { citation: "Cal. Veh. Code § 23152", jurisdiction: "CA", url: "https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=VEH&sectionNum=23152." },
      { citation: "N.Y. Veh. & Traf. Law § 1192", jurisdiction: "NY", url: "https://www.nysenate.gov/legislation/laws/VAT/1192" },
      { citation: "Fla. Stat. § 316.193", jurisdiction: "FL", url: "https://www.flsenate.gov/Laws/Statutes/2024/316.193" },
      { citation: "Va. Code Ann. § 18.2-266", jurisdiction: "VA", url: "https://law.lis.virginia.gov/vacode/18.2-266/" },
      { citation: "625 ILCS 5/11-501", jurisdiction: "IL", url: "https://codes.findlaw.com/il/chapter-625-vehicles/il-st-sect-625-5-11-501/" },
      { citation: "O.C.G.A. § 40-6-391", jurisdiction: "GA", url: "https://codes.findlaw.com/ga/title-40-motor-vehicles-and-traffic/ga-code-sect-40-6-391/" },
      { citation: "N.C. Gen. Stat. § 20-138.1", jurisdiction: "NC", url: "https://www.ncleg.gov/EnactedLegislation/Statutes/HTML/BySection/Chapter_20/GS_20-138.1.html" },
      { citation: "N.J. Stat. § 39:4-50", jurisdiction: "NJ", url: "https://codes.findlaw.com/nj/title-39-motor-vehicles-and-traffic-regulation/nj-st-sect-39-4-50/" },
      { citation: "Ariz. Rev. Stat. § 28-1381", jurisdiction: "AZ", url: "https://www.azleg.gov/ars/28/01381.htm" },
      { citation: "Ohio Rev. Code Ann. § 4511.19", jurisdiction: "OH", url: "https://codes.ohio.gov/ohio-revised-code/section-4511.19" },
      { citation: "Tex. Penal Code § 49.04 (DWI)", jurisdiction: "TX", url: "https://tcss.legis.texas.gov/resources/PE/htm/PE.49.htm" },
      { citation: "75 Pa.C.S. § 3802", jurisdiction: "PA", url: "https://codes.findlaw.com/pa/title-75-pacsa-vehicles/pa-csa-sect-75-3802/" },
      { citation: "Mich. Comp. Laws § 257.625 (OWI)", jurisdiction: "MI", url: "https://codes.findlaw.com/mi/chapter-257-motor-vehicles/mi-comp-laws-257-625/" },
      { citation: "Wash. Rev. Code § 46.61.502", jurisdiction: "WA", url: "https://app.leg.wa.gov/rcw/default.aspx?cite=46.61.502" },
      { citation: "Mass. Gen. Laws ch. 90, § 24", jurisdiction: "MA", url: "https://malegislature.gov/Laws/GeneralLaws/PartI/TitleXIV/Chapter90/Section24" },
      { citation: "Tenn. Code Ann. § 55-10-401, 55-10-402", jurisdiction: "TN", url: "https://codes.findlaw.com/tn/title-55-motor-and-other-vehicles/tn-code-sect-55-10-401/" },
      { citation: "Ind. Code § 9-30-5-1, 9-30-5-2", jurisdiction: "IN", url: "https://codes.findlaw.com/in/title-9-motor-vehicles/in-code-sect-9-30-5-1/" },
      { citation: "Mo. Rev. Stat. § 577.010 (driving while intoxicated)", jurisdiction: "MO", url: "https://revisor.mo.gov/main/OneSection.aspx?section=577.010" },
      { citation: "Md. Code Ann., Transp. § 21-902", jurisdiction: "MD", url: "https://codes.findlaw.com/md/transportation/md-code-trans-sect-21-902/" },
      { citation: "Wis. Stat. § 346.63 (operating while intoxicated)", jurisdiction: "WI", url: "https://docs.legis.wisconsin.gov/statutes/statutes/346/x/63" },
      { citation: "Colo. Rev. Stat. § 42-4-1301", jurisdiction: "CO", url: "https://law.justia.com/codes/colorado/title-42/regulation-of-vehicles-and-traffic/article-4/part-13/section-42-4-1301/" },
      { citation: "Minn. Stat. § 169A.20 (definition); § 169A.27 (fourth degree, base tier)", jurisdiction: "MN", url: "https://www.revisor.mn.gov/statutes/cite/169A.20" },
      { citation: "S.C. Code Ann. § 56-5-2930", jurisdiction: "SC", url: "https://www.scstatehouse.gov/code/t56c005.php" },
      { citation: "Ala. Code § 32-5A-191", jurisdiction: "AL", url: "https://codes.findlaw.com/al/title-32-motor-vehicles-and-traffic/al-code-sect-32-5a-191/" },
      { citation: "La. Rev. Stat. § 14:98", jurisdiction: "LA", url: "https://codes.findlaw.com/la/revised-statutes/la-rev-stat-tit-14-sect-98/" },
      { citation: "Ky. Rev. Stat. Ann. § 189A.010", jurisdiction: "KY", url: "https://codes.findlaw.com/ky/title-xvi-motor-vehicles/ky-rev-st-sect-189a-010.html" },
      { citation: "Or. Rev. Stat. § 813.010", jurisdiction: "OR", url: "https://www.oregonlegislature.gov/bills_laws/ors/ors813.html" },
      { citation: "Okla. Stat. tit. 47, § 11-902", jurisdiction: "OK", url: "https://law.justia.com/codes/oklahoma/2014/title-47/section-47-11-902" },
      { citation: "Conn. Gen. Stat. § 14-227a", jurisdiction: "CT", url: "https://www.jud.ct.gov/JI/Criminal/" },
      { citation: "Utah Code Ann. § 41-6a-502", jurisdiction: "UT", url: "https://codes.findlaw.com/ut/title-41-motor-vehicles/ut-code-sect-41-6a-502.html" },
      { citation: "Nev. Rev. Stat. § 484C.110, 484C.400", jurisdiction: "NV", url: "https://www.leg.state.nv.us/nrs/NRS-484C.html" },
      { citation: "Iowa Code § 321J.2", jurisdiction: "IA", url: "https://www.legis.iowa.gov/docs/code/321J.2.pdf" },
      { citation: "Ark. Code Ann. § 5-65-103", jurisdiction: "AR", url: "https://law.justia.com/codes/arkansas/section-5-65-103/" },
      { citation: "Miss. Code Ann. § 63-11-30", jurisdiction: "MS", url: "https://codes.findlaw.com/ms/title-63-motor-vehicles-and-traffic-regulations/ms-code-sect-63-11-30/" },
      { citation: "Kan. Stat. Ann. § 8-1567", jurisdiction: "KS", url: "https://law.justia.com/codes/kansas/chapter-8/article-15/section-8-1567/" },
      { citation: "N.M. Stat. Ann. § 66-8-102", jurisdiction: "NM", url: "https://law.justia.com/codes/new-mexico/2018/chapter-66/article-8/section-66-8-102/" },
      { citation: "9 L.P.R.A. § 5202 (Ley 22-2000, Art. 7.02)", jurisdiction: "PR", url: "https://law.justia.com/codes/puerto-rico/2020/titulo-9/capitulo-27/subcapitulo-vii/5204/" },
      { citation: "Neb. Rev. Stat. § 60-6,196; § 60-6,197.03 (penalties)", jurisdiction: "NE", url: "https://nebraskalegislature.gov/laws/statutes.php?statute=60-6%2C197.03" },
      { citation: "Idaho Code § 18-8004", jurisdiction: "ID", url: "https://legislature.idaho.gov/statutesrules/idstat/title18/t18ch80/sect18-8004/" },
      { citation: "W. Va. Code § 17C-5-2", jurisdiction: "WV", url: "https://code.wvlegislature.gov/17C-5-2/" },
      { citation: "Haw. Rev. Stat. § 291E-61", jurisdiction: "HI", url: "https://law.justia.com/codes/hawaii/title-17/chapter-291e/section-291e-61/" },
      { citation: "N.H. Rev. Stat. Ann. § 265-A:2", jurisdiction: "NH", url: "https://law.justia.com/codes/new-hampshire/title-xxi/chapter-265-a/section-265-a-18/" },
      { citation: "29-A M.R.S. § 2411", jurisdiction: "ME", url: "https://legislature.maine.gov/statutes/29-A/title29-Asec2411.html" },
      { citation: "Mont. Code Ann. § 61-8-1002", jurisdiction: "MT", url: "https://mca.legmt.gov/bills/mca/title_0610/chapter_0080/part_0100/section_0020/0610-0080-0100-0020.html" },
      { citation: "R.I. Gen. Laws § 31-27-2", jurisdiction: "RI", url: "http://webserver.rilegislature.gov/Statutes/TITLE31/31-27/31-27-2.HTM" },
      { citation: "Del. Code Ann. tit. 21, § 4177", jurisdiction: "DE", url: "https://delcode.delaware.gov/title21/c041/sc09/index.html" },
      { citation: "N.D. Cent. Code § 39-08-01", jurisdiction: "ND", url: "https://www.ndlegis.gov/cencode/t39c08.pdf" },
      { citation: "23 V.S.A. §§ 1201, 1210", jurisdiction: "VT", url: "https://codes.findlaw.com/vt/title-23-motor-vehicles/vt-st-tit-23-sect-1210/" },
      { citation: "D.C. Code § 50-2206.13", jurisdiction: "DC", url: "https://code.dccouncil.gov/us/dc/council/code/sections/50-2206.13" },
      { citation: "Wyo. Stat. § 31-5-233", jurisdiction: "WY", url: "https://www.wyoleg.gov/statutes/compress/title31.pdf" }
    ],
    dataConfidence: "medium",
    lastVerified: "2026-08",
    notes: "Verified against the original 10 anchor jurisdictions (CA, NY, FL, VA, OH, IL, GA, NC, NJ, AZ) plus TX, PA, MI, WA, MA, TN, IN, MO, MD, WI, CO, MN, and SC. TX calls this DWI, defined in its Penal Code rather than a motor vehicle code; PA also codifies it in its vehicle code (Title 75) with three distinct BAC tiers rather than a single 0.08% line. MI calls it OWI (Operating While Intoxicated), similar to Ohio's OVI naming. MA and TN both call it 'driving/operating under the influence,' also in their motor vehicle titles. IN also calls it OWI, and unusually splits the offense across two separate statutes: one purely BAC-tiered, one for general intoxication regardless of a specific number. MO also calls it DWI, with an intoxication-based core test rather than a BAC-first one. MD goes furthest of any state surveyed, splitting impaired driving into four distinct tiers, including a notably lighter 'impaired by alcohol' tier below full 'under the influence.' WI also calls it OWI; unusually, its own statute does not state the first-offense penalty at all, deferring entirely to a separate sentencing section. CO has a lower-severity DWAI (driving while ability impaired) tier below full DUI, similar in concept to New York's DWAI/DWI split; this entry's confidence is marked medium since the official primary text was not independently confirmed. MN's numbering is genuinely counterintuitive: its base, most common first-offense charge is labeled 'fourth degree,' with first through third degree reserved for progressively more aggravated versions, the opposite of what the numbering would suggest. SC's first-offense penalty scales directly with the specific BAC reading rather than a flat first-offense penalty, and requires an ignition interlock device for every first-time offender regardless of tier; this entry is marked medium confidence since the official statute text for the exact tier breakdown was not independently confirmed. Alabama uses a straightforward single 0.08% BAC line alongside a general-impairment test, closer to California's/Florida's/Virginia's approach than to the multi-tier structures seen in Maryland, Ohio, or South Carolina. Louisiana also uses a single 0.08% BAC line, but its definitional statute sets no penalty of its own, deferring entirely to a separate sentencing section, the same structural pattern as Wisconsin. Kentucky also uses a single 0.08% BAC line and, unusually, lets a first-offense sentence be served entirely as community labor instead of jail time or a fine if the judge approves. Oregon also uses a single 0.08% BAC line, but its mandatory minimum first-offense fine, $1,000, is notably higher than any other state surveyed. Oklahoma's base first-offense DUI is a misdemeanor, but the state's DUI law changed significantly and very recently: Senate Bill 54, effective November 1, 2025, made 'aggravated DUI' a felony even on a first offense whenever an aggravating factor is present (0.15% BAC or higher, causing an accident, a minor passenger, excessive speeding, or refusing a breath/blood test), a marked departure from the first-offense-is-always-a-misdemeanor pattern every other state surveyed in this project follows. Connecticut calls this OUI (Operating Under the Influence) and keeps a standard first-offense misdemeanor structure, with a distinctive enhancement (30 days to 1 year, up to $2,000) specifically triggered by a minor passenger being in the vehicle at the time. Utah has the lowest per se BAC threshold of any state surveyed by a wide margin, 0.05% rather than the 0.08% standard used everywhere else in this project, after becoming the first state in the nation to adopt that lower limit in 2018. Nevada uses the standard 0.08% line and gives courts a community-service alternative to jail time for a first offense; prior offenses only count toward repeat-offense enhancement within a 7-year window. Iowa calls this OWI and layers three different BAC thresholds by driver category: 0.08% for drivers 21 and over, 0.04% for commercial drivers, and 0.02% (effectively zero tolerance) for drivers under 21; unusually, refusing the chemical test triggers a longer license revocation than actually failing it. Arkansas uses the standard 0.08% line and is notable for a distinctive procedural rule: DWI charges cannot be plea-bargained down to a lesser offense at all. Mississippi also uses the standard 0.08% line (0.04% for commercial drivers), plus a separately numbered lesser offense specifically for drivers under 21 with a BAC between 0.02% and 0.08%; its first-offense maximum jail term, just 48 hours, is unusually short compared to most states surveyed. Kansas uses the same 0.08%/0.04%/0.02% tiered thresholds and also has a mandatory 48-hour jail minimum, plus a mandatory ignition interlock device for every first offender regardless of BAC level, 6 months if under 0.15% or a full year at or above it. New Mexico's first-offense penalty is notably lighter than most states surveyed, a maximum fine of just $500 and 90 days jail, but pairs that with a mandatory 24-hour community service requirement, and its 'aggravated DWI' designation (0.16%+ BAC, or causing injury) adds a mandatory extra 48 hours in jail even on a first offense. Puerto Rico is the only jurisdiction surveyed where a first DUI offense is classified as a felony (a 'delito menos grave,' lesser felony) by default rather than a misdemeanor or traffic infraction. Nebraska uses a distinctive 'Class W misdemeanor' classification specific to traffic offenses, not seen in other states surveyed, for a first or base second DUI offense; a BAC of .15 or higher, or a refused test, elevates a second offense to a full Class I misdemeanor with a mandatory minimum 90 days in jail, and a third or subsequent offense escalates to a felony. Idaho's DUI statute doubles penalties on a second offense within 10 years and escalates to a felony on a third offense within that same window, a fairly standard three-tier structure, but its 30-day absolute license suspension followed by a 60-150 day restricted-driving period on a first offense is more granular than most states surveyed. West Virginia has one of the more finely graded DUI statutes surveyed, with separate first-offense tiers for a base violation, a high-BAC (.15%+) violation with a mandatory minimum actual-confinement period, and a violation causing bodily injury, on top of escalating second-offense and felony third-offense tiers and further enhanced tiers for causing death or serious bodily injury. Hawaii's DUI statute is distinctive for barring probation or a suspended sentence entirely, even on a first offense, a stricter default than most states surveyed use for a first-time misdemeanor DUI. New Hampshire's 'aggravated DWI' tier (BAC .16+, an injury accident, or a child passenger) carries a 17-day mandatory minimum jail term even on a first offense, layered on top of the base first-offense misdemeanor penalty. Maine calls this offense 'OUI' (operating under the influence) rather than DUI, and layers a BAC-.15-or-higher enhancement onto the first-offense mandatory minimum independently of its four-tier offense-count ladder (48 hours up to 6 months minimum jail across first through fourth-plus offenses). Montana's DUI statute sets a specific THC impairment threshold (5 ng/ml) alongside the standard BAC lines, a marijuana-specific per se limit not framed this way in most states surveyed, and imposes absolute liability limiting available defenses. Rhode Island's DUI statute independently tiers three BAC bands across first, second, and third-or-subsequent offenses, producing roughly nine distinct penalty combinations, one of the most finely graded DUI structures found in this project. Delaware's DUI statute already reaches felony status at a third offense (Class G), one offense sooner than several states surveyed, and separately extends license revocation periods by 25-100% based on BAC band, treating a refused chemical test as equivalent to a .20%+ result. North Dakota's DUI statute layers a separate, more serious offense, 'criminal vehicular homicide' or 'criminal vehicular injury,' on top of the base offense-count ladder specifically for DUI-caused death or serious injury, with its own independent mandatory minimums. Vermont's DUI statute adds mandatory non-suspendable jail minimums starting at the second offense (60 hours) that escalate through the third (96 hours) and fourth-or-subsequent offense (192 hours, with presumptive incarceration absent documented compelling reasons). DC's DUI penalty structure stacks mandatory minimums directly onto its base sentencing cap rather than replacing it: a first offense tops out at 180 days regardless of BAC, but high-BAC tiers (.20+ up to .30+ blood/breath) and certain drug findings add mandatory minimum floors of 10 to 20 days within that same cap; a third offense adds a mandatory 5-year license revocation if within the past 5 years. Wyoming's DUI statute reaches felony status on a fourth offense within a 10-year look-back window, a notably shorter window than some states' lifetime look-back for the same felony trigger; the first through third offenses stack escalating mandatory minimum jail days (7 days on the second, 30 days on the third) within an otherwise flat misdemeanor cap. Expansion to the remaining 2 jurisdictions is ongoing.",
  },
  {
    chargePattern: /drug.*possession|possession.*controlled|simple.possession(?!.*(?:marijuana|cannabis|thc))|unlawful.possession.of.scheduled/i,
    slug: "drug-possession",
    plainSummary: "Drug possession means having a controlled substance without a valid prescription. Whether simple possession is a misdemeanor or a felony varies dramatically by state: California and New York have reduced simple possession to a misdemeanor, while Florida makes it a third degree felony by default. Virginia and Ohio scale the penalty by the drug's schedule, and Ohio additionally scales it by quantity, with dramatically higher penalties at larger amounts.",
    keyTerms: [
      {
        term: "Actual vs. Constructive Possession",
        plainMeaning: "Actual means on your person; constructive means in your control, like your car or home",
        example: "Drugs in your pocket vs. drugs in a car you were driving"
      },
      {
        term: "Possession with Intent to Distribute",
        plainMeaning: "Having enough drugs or packaging that suggests you planned to sell, not just use. This is a separate, more serious charge covered in its own entry",
        example: "Large quantities, scales, baggies, or large amounts of cash"
      },
      {
        term: "Schedule",
        plainMeaning: "The drug classification system. Schedule I and II are generally the most serious (heroin, cocaine, LSD), Schedule V is generally the least. States vary in exactly how they classify individual drugs and what penalty attaches to each schedule",
        example: "Heroin and cocaine are Schedule I/II; some prescription drugs are Schedule III-V"
      }
    ],
    degreeContext: "In California, simple possession of most controlled substances is a misdemeanor, punishable by up to a year in county jail. New York's lowest possession charge, criminal possession in the seventh degree, is also a misdemeanor. Florida and Illinois both treat simple possession of most drugs as a felony by default: Florida a third degree felony regardless of amount, and Illinois a Class 1 or Class 4 felony depending on the specific drug and quantity. Virginia and North Carolina scale the charge by schedule, with North Carolina reaching down to a Class 1 misdemeanor for smaller Schedule II-IV amounts but a felony for larger amounts of drugs like cocaine or methamphetamine specifically. New Jersey scales by schedule too, but has notably decriminalized small amounts: 6 ounces or less of marijuana is not a crime at all, and small amounts of psilocybin are only a minor disorderly persons offense. Arizona charges simple possession of narcotic drugs as a felony. Ohio has the most complex structure among these states, scaling penalties by both drug type and quantity, from a minor misdemeanor for small amounts of some drugs up to a mandatory first degree felony for large quantities of drugs like cocaine, heroin, or fentanyl.",
    sources: [
      { citation: "Cal. Health & Saf. Code § 11350", jurisdiction: "CA", url: "https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=HSC&sectionNum=11350." },
      { citation: "N.Y. Penal Law § 220.03", jurisdiction: "NY", url: "https://www.nysenate.gov/legislation/laws/PEN/220.03" },
      { citation: "Fla. Stat. § 893.13(6)(a)", jurisdiction: "FL", url: "https://www.flsenate.gov/Laws/Statutes/2024/893.13" },
      { citation: "Va. Code Ann. § 18.2-250", jurisdiction: "VA", url: "https://law.lis.virginia.gov/vacode/18.2-250/" },
      { citation: "Ohio Rev. Code Ann. § 2925.11", jurisdiction: "OH", url: "https://codes.ohio.gov/ohio-revised-code/section-2925.11" },
      { citation: "720 ILCS 570/402", jurisdiction: "IL", url: "https://codes.findlaw.com/il/chapter-720-criminal-offenses/il-st-sect-720-570-402/" },
      { citation: "O.C.G.A. § 16-13-30(a)", jurisdiction: "GA", url: "https://codes.findlaw.com/ga/title-16-crimes-and-offenses/ga-code-sect-16-13-30/" },
      { citation: "N.C. Gen. Stat. § 90-95(a)(3)", jurisdiction: "NC", url: "https://www.ncleg.gov/EnactedLegislation/Statutes/HTML/BySection/Chapter_90/GS_90-95.html" },
      { citation: "N.J. Stat. § 2C:35-10", jurisdiction: "NJ", url: "https://codes.findlaw.com/nj/title-2c-the-new-jersey-code-of-criminal-justice/nj-st-sect-2c-35-10/" },
      { citation: "Ariz. Rev. Stat. § 13-3408", jurisdiction: "AZ", url: "https://www.azleg.gov/ars/13/03408.htm" },
      { citation: "Tex. Health & Safety Code § 481.115", jurisdiction: "TX", url: "https://codes.findlaw.com/tx/health-and-safety-code/health-safety-sect-481-115/" },
      { citation: "35 P.S. § 780-113(a)(16)", jurisdiction: "PA", url: "https://codes.findlaw.com/pa/title-35-ps-health-and-safety/pa-st-sect-35-780-113/" },
      { citation: "Mich. Comp. Laws § 333.7403", jurisdiction: "MI", url: "https://law.onecle.com/michigan/chapter-333/333.7403.html" },
      { citation: "Wash. Rev. Code § 69.50.4013", jurisdiction: "WA", url: "https://app.leg.wa.gov/rcw/default.aspx?cite=69.50.4013" },
      { citation: "Mass. Gen. Laws ch. 94C, § 34", jurisdiction: "MA", url: "https://malegislature.gov/Laws/GeneralLaws/PartI/TitleXV/Chapter94C/Section34" },
      { citation: "Tenn. Code Ann. § 39-17-418", jurisdiction: "TN", url: "https://codes.findlaw.com/tn/title-39-criminal-offenses/tn-code-sect-39-17-418/" },
      { citation: "Ind. Code § 35-48-4-7", jurisdiction: "IN", url: "https://codes.findlaw.com/in/title-35-criminal-law-and-procedure/in-code-sect-35-48-4-7/" },
      { citation: "Mo. Rev. Stat. § 579.015", jurisdiction: "MO", url: "https://revisor.mo.gov/main/OneSection.aspx?section=579.015" },
      { citation: "Md. Code Ann., Crim. Law § 5-601", jurisdiction: "MD", url: "https://codes.findlaw.com/md/criminal-law/md-code-crim-law-sect-5-601/" },
      { citation: "Wis. Stat. § 961.41(3g)", jurisdiction: "WI", url: "https://docs.legis.wisconsin.gov/statutes/statutes/961/iv/41/3g" },
      { citation: "Colo. Rev. Stat. § 18-18-403.5", jurisdiction: "CO", url: "https://static.openlaws.us/laws/co/stat/title_18/article_18/part_4/section_18_18_403_5" },
      { citation: "Minn. Stat. § 152.025 (controlled substance crime, fifth degree)", jurisdiction: "MN", url: "https://www.revisor.mn.gov/statutes/cite/152.025" },
      { citation: "S.C. Code Ann. § 44-53-370(c)", jurisdiction: "SC", url: "https://www.scstatehouse.gov/code/t44c053.php" },
      { citation: "Ala. Code § 13A-12-212", jurisdiction: "AL", url: "https://codes.findlaw.com/al/title-13a-criminal-code/al-code-sect-13a-12-212/" },
      { citation: "La. Rev. Stat. § 40:966(C)", jurisdiction: "LA", url: "https://codes.findlaw.com/la/revised-statutes/la-rev-stat-tit-40-sect-966/" },
      { citation: "Ky. Rev. Stat. Ann. § 218A.1415", jurisdiction: "KY", url: "https://codes.findlaw.com/ky/title-xviii-public-health/ky-rev-st-sect-218a-1415/" },
      { citation: "Or. Rev. Stat. § 475.752", jurisdiction: "OR", url: "https://www.oregonlegislature.gov/bills_laws/ors/ors475.html" },
      { citation: "Okla. Stat. tit. 63, § 2-402", jurisdiction: "OK", url: "https://law.justia.com/codes/oklahoma/title-63/section-63-2-402/" },
      { citation: "Conn. Gen. Stat. § 21a-279", jurisdiction: "CT", url: "https://law.justia.com/codes/connecticut/title-21a/chapter-420b/section-21a-279-formerly-sec-19-481/" },
      { citation: "Utah Code Ann. § 58-37-8", jurisdiction: "UT", url: "https://law.justia.com/codes/utah/title-58/chapter-37/section-8/" },
      { citation: "Nev. Rev. Stat. § 453.336", jurisdiction: "NV", url: "https://law.justia.com/codes/nevada/chapter-453/statute-453-336/" },
      { citation: "Iowa Code § 124.401(5)", jurisdiction: "IA", url: "https://www.legis.iowa.gov/docs/code/124.401.pdf" },
      { citation: "Ark. Code Ann. § 5-64-419", jurisdiction: "AR", url: "https://law.justia.com/codes/arkansas/2017/title-5/subtitle-6/chapter-64/subchapter-4/section-5-64-419/" },
      { citation: "Miss. Code Ann. § 41-29-139", jurisdiction: "MS", url: "https://law.justia.com/codes/mississippi/title-41/chapter-29/article-3/section-41-29-139/" },
      { citation: "Kan. Stat. Ann. § 21-5706", jurisdiction: "KS", url: "https://law.justia.com/codes/kansas/2018/chapter-21/article-57/section-21-5706/" },
      { citation: "N.M. Stat. Ann. § 30-31-23", jurisdiction: "NM", url: "https://law.justia.com/codes/new-mexico/chapter-30/article-31/section-30-31-23/" },
      { citation: "24 L.P.R.A. § 2404 (Ley 4-1971, Art. 404)", jurisdiction: "PR", url: "https://law.justia.com/codes/puerto-rico/2020/titulo-24/parte-v/capitulo-111/subcapitulo-iv/2404/" },
      { citation: "Neb. Rev. Stat. § 28-416(3)", jurisdiction: "NE", url: "https://nebraskalegislature.gov/laws/statutes.php?statute=28-416" },
      { citation: "Idaho Code § 37-2732", jurisdiction: "ID", url: "https://legislature.idaho.gov/statutesrules/idstat/title37/t37ch27/sect37-2732/" },
      { citation: "W. Va. Code § 60A-4-401(c)", jurisdiction: "WV", url: "https://code.wvlegislature.gov/60A-4-401/" },
      { citation: "Haw. Rev. Stat. § 712-1243", jurisdiction: "HI", url: "https://law.justia.com/codes/hawaii/title-37/chapter-712/section-712-1243/" },
      { citation: "N.H. Rev. Stat. Ann. § 318-B:2", jurisdiction: "NH", url: "https://law.justia.com/codes/new-hampshire/title-xxx/chapter-318-b/section-318-b-2/" },
      { citation: "17-A M.R.S. § 1107-A", jurisdiction: "ME", url: "https://legislature.maine.gov/statutes/17-A/title17-Asec1107-A.html" },
      { citation: "Mont. Code Ann. § 45-9-102", jurisdiction: "MT", url: "https://mca.legmt.gov/bills/mca/title_0450/chapter_0090/part_0010/section_0020/0450-0090-0010-0020.html" },
      { citation: "R.I. Gen. Laws § 21-28-4.01", jurisdiction: "RI", url: "http://webserver.rilegislature.gov/Statutes/TITLE21/21-28/21-28-4.01.HTM" },
      { citation: "Del. Code Ann. tit. 16, § 4763", jurisdiction: "DE", url: "https://delcode.delaware.gov/title16/c047/sc04/index.html" },
      { citation: "N.D. Cent. Code § 19-03.1-23(7)", jurisdiction: "ND", url: "https://www.ndlegis.gov/cencode/t19c03-1.pdf" },
      { citation: "18 V.S.A. § 4233 (heroin, representative)", jurisdiction: "VT", url: "https://codes.findlaw.com/vt/title-18-health/vt-st-tit-18-sect-4233/" },
      { citation: "D.C. Code § 48-904.01(d)", jurisdiction: "DC", url: "https://code.dccouncil.gov/us/dc/council/code/sections/48-904.01" },
      { citation: "Wyo. Stat. § 35-7-1031(c)", jurisdiction: "WY", url: "https://codes.findlaw.com/wy/title-35-public-health-and-safety/wy-st-sect-35-7-1031/" }
    ],
    dataConfidence: "medium",
    lastVerified: "2026-08",
    notes: "Verified against the original 10 anchor jurisdictions (CA, NY, FL, VA, OH, IL, GA, NC, NJ, AZ) plus TX, PA, MI, WA, MA, TN, IN, MO, MD, WI, CO, MN, and SC. TX's entry covers only Penalty Group 1/1-B substances (heroin, cocaine, methamphetamine); other drug categories are covered by separate Health & Safety Code sections not reflected here. PA and WA are both notably different from most states surveyed: simple possession is a single flat misdemeanor with no scaling by drug schedule or quantity at all, though PA reached this by statute and WA reached it via the state supreme court's 2021 Blake decision. MI still scales steeply by schedule and, for narcotics, by weight. MA sets penalty by specific drug (heroin gets its own tier) rather than a uniform schedule system. TN is similar to PA/WA: a flat Class A misdemeanor for most drugs regardless of schedule or amount, with narrow exceptions for methamphetamine (mandatory minimum) and repeat heroin possession (felony). IN is also a flat Class A misdemeanor across Schedule I-IV substances by default, escalating to a felony only with an unspecified 'enhancing circumstance.' MO does not use drug schedules for grading at all; it separates marijuana/synthetic cannabinoids (misdemeanor, scaled by weight) from every other controlled substance (flat felony regardless of type or amount). MD is the only state surveyed so far that scales purely by prior convictions, not drug type, schedule, or quantity at all. WI scales by specific drug name, similar in shape to Massachusetts, rather than a uniform schedule. CO returns to a more traditional schedule-and-weight model, but with a fourth-offense escalation clause layered on top, similar in spirit to some of TN's and IN's repeat-offense enhancements. MN's numbering is, like its DUI statute, counterintuitive: this is called 'fifth degree,' but it is the least serious tier in a 1st-through-5th-degree drug crime scheme, and unlike most states its penalty turns mainly on quantity and prior record rather than which schedule the drug falls into. SC scales by schedule, like Virginia and North Carolina, and gives marijuana its own separate, lighter first-offense treatment distinct from other drugs; this entry is marked medium confidence since the exact current penalty text of subsection (c) was not independently confirmed. Alabama does not scale simple possession by schedule at all; it is a single flat Class D felony regardless of which schedule the drug falls into, structurally closer to Missouri's flat-felony approach for non-marijuana drugs than to the schedule-based systems most states surveyed use. Louisiana scales possession by weight rather than a flat penalty, with heroin carrying its own separate, harsher floor regardless of amount, and small first-offense marijuana amounts (14 grams or less) treated as a citation-only fine rather than a jailable offense. Kentucky's first degree possession statute covers a specific list of Schedule I/II narcotics and named substances (methamphetamine, LSD, PCP, GHB, flunitrazepam) rather than scaling by schedule broadly, and is unusually diversion-oriented: deferred prosecution is the statutorily preferred outcome for a first offense, with presumptive probation as the default fallback. Oregon's drug possession law changed dramatically and recently: 2020's Measure 110 decriminalized small-quantity possession to a non-arrestable violation, and 2024's House Bill 4002 (effective September 1, 2024) repealed that and created a new possession misdemeanor with a pre-booking deflection option (completing it means no charges are filed) and mandatory-treatment probation rather than jail unless violated; this entry is marked medium confidence since the exact current subsection number and full penalty text of the new HB 4002 misdemeanor were not independently confirmed beyond secondary summaries, and several cached sources for this statute still reflect stale pre-2024 penalty language. Oklahoma, unusually, does not scale simple possession by drug schedule at all; any Schedule I through V substance is treated identically, with the penalty turning entirely on whether the person has a prior conviction under the same statute from 10 or more years earlier, closer in spirit to Maryland's prior-conviction-based approach than to the schedule-based systems most states use. Connecticut also treats simple possession of any controlled substance other than cannabis as a single flat Class A misdemeanor since a 2015 reform, the same structural pattern as Tennessee, Pennsylvania, and Washington; cannabis itself is handled entirely separately following Connecticut's 2021 recreational legalization for adults 21 and older. Utah scales possession of Schedule I/II substances as a Class A misdemeanor for a first or second offense, escalating to a felony only on a third or subsequent offense within a specific 7-year look-back window, a distinctively narrow repeat-offense timeframe not seen in other states surveyed. Nevada is unusual in the opposite direction: simple possession is a felony from the very first offense, not a misdemeanor, though its lowest felony category (Category E) is generally probation-eligible; large quantities and specific named substances (flunitrazepam, GHB) can reach a Category B felony instead. Iowa treats simple possession as a flat serious misdemeanor regardless of drug schedule, closer to Tennessee's/Connecticut's flat-misdemeanor approach, except that marijuana specifically carries a lower maximum fine and jail term than other substances; possession near a school, park, pool, or on a school bus adds a 100-hour community service penalty on top of the base sentence. Arkansas is unusual in the opposite direction from Iowa: simple possession of Schedule I or II substances is a felony starting from the first offense, scaling by weight, with methamphetamine, fentanyl, heroin, and cocaine singled out for harsher treatment than other Schedule I/II substances at the same weight; possessing any controlled substance while incarcerated bumps the offense up to the next-higher classification. Mississippi scales by a dosage-unit-or-weight system with an unusually low felony threshold: under 0.1 grams (or fewer than 2 dosage units) of a Schedule I/II substance is a misdemeanor, but 0.1 grams is already enough to become a felony, among the lowest felony thresholds by weight found in this project; first-time offenders may have judgment withheld pending successful probation. Kansas splits possession by drug category rather than weight: opiates, opium, narcotics, and certain stimulants are a felony outright regardless of amount, while other controlled substances (depressants, hallucinogens) stay a misdemeanor unless the person has a qualifying prior conviction or the substance is specifically designated (including MDMA and marijuana), in which case it also becomes a felony. New Mexico treats simple possession of any Schedule I-IV substance as a single flat misdemeanor regardless of drug type or amount, closer to Connecticut's, Tennessee's, and Iowa's flat-misdemeanor approach; marijuana is handled entirely separately following New Mexico's 2021 recreational legalization for adults, and minors face a lighter petty-misdemeanor tier with community service instead of the standard adult penalty. Puerto Rico treats simple drug possession as felony-level from the first offense, a fixed 3-year term adjustable from 2 to 5 years for mitigating or aggravating circumstances, unlike the several states surveyed with a misdemeanor-tier first offense. Unlike most states surveyed, Nebraska's simple-possession penalty for any controlled substance outside marijuana and hemp-derived compounds is a single flat Class IV felony regardless of drug schedule; schedule-based tiering applies to manufacturing, distribution, and possession-with-intent instead. Marijuana is carved out separately with a much lighter graduated scheme starting at an infraction for one ounce or less on a first offense. Idaho grades simple drug possession primarily by schedule: a Schedule I narcotic or any Schedule II substance is a felony, while Schedule III-VI substances and most nonnarcotic Schedule I substances are a misdemeanor, with LSD specifically carved out of that lighter path despite being nonnarcotic. Marijuana is handled on its own separate value-based scale. West Virginia's drug possession statute has a counterintuitive schedule inversion: Schedule V substances carry a HIGHER misdemeanor penalty range than the general/base possession provision, the opposite of the usual pattern where lower schedule numbers mean more serious penalties; a separate felony tier reaches Schedule I/II narcotics and methamphetamine specifically. Unlike most states surveyed, Hawaii's simple drug possession offense (any amount of a dangerous drug) is a felony from the very first gram, with no misdemeanor tier at all; a separate, more serious felony tier is reserved for distribution-scale quantities. Unlike most states surveyed, New Hampshire's simple possession of any Schedule I-IV substance other than marijuana has no misdemeanor tier at all, a felony from the first offense, while marijuana was separately decriminalized to a violation in 2017. Maine grades drug possession by its own schedule letters (W being most severe) combined with specific drug-and-quantity thresholds, rather than a single clean value or schedule-number line, one of the more granular drug-possession structures found in this project. Unlike most states surveyed, Montana's simple drug possession is a single flat felony regardless of drug schedule or type, though a first offense carries a presumption of a deferred sentence, softening the practical exposure despite the technical felony classification. Rhode Island's simple possession of any Schedule I-V substance other than marijuana and buprenorphine is a single flat felony regardless of schedule number, while marijuana is handled on an entirely separate, much lighter civil-offense scale. Delaware grades drug possession by defined 'Tier' quantities that vary per specific substance, escalating a misdemeanor base offense to felony classes as high as Class B, the same top classification used for first degree murder, for the largest Tier 3 quantities. North Dakota's drug possession statute escalates simple possession from a Class A misdemeanor to a Class C felony on a second or subsequent offense, and to a Class B felony specifically for offenses on or near school property, while marijuana and THC are handled on an entirely separate, much lighter scale with no felony tier for possession alone. Vermont grades drug possession by specific named drug (heroin, cocaine, LSD, depressants/stimulants, and marijuana each in their own dedicated statute section) rather than a unified schedule-number-based provision, and its heroin possession base offense is notably light (only up to 1 year) before escalating steeply by quantity to as much as 20 years at 2 grams or more. Unlike most states surveyed, DC's simple-possession penalty for essentially any controlled substance is a single flat misdemeanor, up to 180 days, regardless of drug schedule, with schedule-based tiering reserved for manufacturing, distribution, and possession-with-intent instead; the one carve-out is liquid PCP, elevated to a felony. Adults 21 and older may lawfully possess up to 2 ounces of marijuana and grow limited plants at home. Wyoming's simple-possession penalty is misdemeanor-only under specific, narrow per-drug weight thresholds (3 grams powder, 0.5 grams crack cocaine, 0.3 grams LSD), with felony exposure above those thresholds scaled by schedule; unusually, a third-or-subsequent offense caps at a flat 5 years regardless of schedule, actually lower than the maximum exposure for a first-offense Schedule I/II narcotic felony. Expansion to the remaining 2 jurisdictions is ongoing.",
  },
  // ── Driving on Suspended / Revoked License ────────────────────────────────
  {
    chargePattern: /(?:driving|operating).{0,30}(?:suspen[ds]|revo[ck]|barred|invalid|restrain(?:t|ed))|operating.unregistered|operating.uninsured|dwls|dwlr|dwli/i,
    slug: "driving-while-suspended",
    plainSummary: "This charge means you were driving on a public road while your license was suspended, revoked, or otherwise not legally valid. To convict you, the prosecutor must prove you were operating the vehicle and that your driving privileges had been legally taken away at the time. This is most often a misdemeanor, but can become a felony for repeat offenses.",
    keyTerms: [
      {
        term: "Suspension vs. Revocation",
        plainMeaning: "A suspension is a temporary removal of your license, usually for a set period. A revocation is a full cancellation. You would need to reapply entirely to get your license back.",
        example: "Missing a court date may trigger a 30-day suspension; a DUI conviction may result in full revocation"
      },
      {
        term: "Operating a Vehicle",
        plainMeaning: "Being in physical control of a car while it's in motion or with the engine running",
        example: "Sitting in the driver's seat with the car running in a parking lot can count as 'operating'"
      },
      {
        term: "DWLS / DWLI",
        plainMeaning: "Abbreviations for Driving While License Suspended or Invalid: the same legal allegation as driving on a suspended license",
        example: "Being pulled over for a taillight and the officer discovering your license is currently suspended"
      }
    ],
    degreeContext: "Typically a Class B or C misdemeanor carrying fines and potentially a short jail term. A second or third offense, or a suspension tied to a DUI or serious crime, can elevate the charge to a felony with mandatory jail time and extended license loss."
  },
  // ── Driving Without License / Minor Traffic Offenses ──────────────────────
  {
    chargePattern: /driving.{0,25}without.{0,15}(?:license|insurance|privileges)|aggravated.unlicensed.operation|driving.with.expired|driving.without.valid|defective.vehicle|aggravated.speeding/i,
    slug: "driving-without-license",
    plainSummary: "These charges involve operating a vehicle while missing a required legal credential, such as a valid license, current insurance, valid registration, or a passing inspection, or driving significantly over the speed limit. The prosecutor must prove you were driving and that the specific requirement was not met at that time. Most of these are traffic-level misdemeanors or civil infractions, though some can become more serious with prior convictions.",
    keyTerms: [
      {
        term: "Unlicensed Operation",
        plainMeaning: "Driving without ever having obtained a valid license, or driving while your license has been taken away",
        example: "Being pulled over and not being able to produce any valid license because you never applied for one"
      },
      {
        term: "Proof of Compliance",
        plainMeaning: "Documentation showing you actually had the required credential on the date of the offense, which can sometimes dismiss the charge",
        example: "Showing the court a valid insurance card or registration that was active on the date you were cited"
      },
      {
        term: "Aggravated",
        plainMeaning: "A version of the offense made more serious by additional factors like prior convictions or driving significantly over the limit",
        example: "A third offense for driving without a license, or driving 30 mph over the posted speed limit"
      }
    ],
    degreeContext: "Most of these are civil infractions or Class C misdemeanors resulting in fines, but no jail time for a first offense. Driving without insurance or an expired registration is often handled with proof of compliance. Aggravated unlicensed operation with multiple prior offenses can become a misdemeanor or low-level felony."
  },
  // ── Criminal Mischief / Vandalism / Property Damage ───────────────────────
  {
    chargePattern: /criminal.mischief|criminal.damage|criminal.damaging|criminal.property.damage|malicious.mischief|malicious.destruction|malicious.injury|malicious.damage|mdop|vandalism|destruction.of.property|damage.to.property|property.damage.\d|injury.to.personal.property|unlawful.mischief/i,
    slug: "criminal-mischief",
    plainSummary: "This charge means the prosecutor believes you intentionally or recklessly damaged, defaced, or destroyed property belonging to someone else. They must prove the damage was deliberate or at minimum reckless. Accidentally breaking something is not a crime. The severity of the charge almost always depends on the dollar value of the damage caused.",
    keyTerms: [
      {
        term: "Intent or Recklessness",
        plainMeaning: "You either meant to cause the damage, or you ignored an obvious risk that your actions would damage something",
        example: "Deliberately keying a car is intentional; throwing a bottle in anger without looking where it lands may be reckless"
      },
      {
        term: "Dollar Threshold",
        plainMeaning: "The amount of damage caused determines whether the charge is a minor or serious offense: most states have cutoffs at $500, $1,000, or $2,500",
        example: "Spray-painting a wall that costs $300 to repaint may be a misdemeanor; breaking a $10,000 storefront window could be a felony"
      },
      {
        term: "Restitution",
        plainMeaning: "A court order requiring you to pay the victim back for the cost of repair or replacement",
        example: "Paying a homeowner the actual cost to repaint or fix what was damaged"
      }
    ],
    degreeContext: "Low-dollar damage (usually under $500–$1,000) is typically a misdemeanor carrying fines and possible short jail time. Damage above the felony threshold ($1,000–$2,500 depending on the state) can mean a felony conviction with 1–5 years in prison. Prior convictions or damage to certain protected property (schools, places of worship) can elevate the charge.",
    sources: [
      { citation: "Cal. Penal Code § 594", jurisdiction: "CA", url: "https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=PEN&sectionNum=594." },
      { citation: "N.Y. Penal Law § 145.00", jurisdiction: "NY", url: "https://www.nysenate.gov/legislation/laws/PEN/145.00" },
      { citation: "Fla. Stat. § 806.13", jurisdiction: "FL", url: "https://www.flsenate.gov/Laws/Statutes/2024/806.13" },
      { citation: "Va. Code Ann. § 18.2-137 (injuring property)", jurisdiction: "VA", url: "https://law.lis.virginia.gov/vacode/18.2-137/" },
      { citation: "Ohio Rev. Code § 2909.06 (criminal damaging or endangering)", jurisdiction: "OH", url: "https://codes.ohio.gov/ohio-revised-code/section-2909.06" },
      { citation: "720 ILCS 5/21-1 (criminal damage to property)", jurisdiction: "IL", url: "https://codes.findlaw.com/il/chapter-720-criminal-offenses/il-st-sect-720-5-21-1/" },
      { citation: "O.C.G.A. § 16-7-23 (criminal damage to property, second degree)", jurisdiction: "GA", url: "https://codes.findlaw.com/ga/title-16-crimes-and-offenses/ga-code-sect-16-7-23/" },
      { citation: "N.C. Gen. Stat. § 14-160 (injury to personal property)", jurisdiction: "NC", url: "https://www.ncleg.gov/EnactedLegislation/Statutes/HTML/BySection/Chapter_14/GS_14-160.html" },
      { citation: "N.J.S.A. 2C:17-3", jurisdiction: "NJ", url: "https://codes.findlaw.com/nj/title-2c-the-new-jersey-code-of-criminal-justice/nj-st-sect-2c-17-3/" },
      { citation: "A.R.S. § 13-1602 (criminal damage)", jurisdiction: "AZ", url: "https://codes.findlaw.com/az/title-13-criminal-code/az-rev-st-sect-13-1602/" },
      { citation: "Tex. Penal Code § 28.03", jurisdiction: "TX", url: "https://codes.findlaw.com/tx/penal-code/penal-sect-28-03/" },
      { citation: "18 Pa.C.S. § 3304", jurisdiction: "PA", url: "https://law.onecle.com/pennsylvania/title-18/3304.html" },
      { citation: "MCL § 750.377a (malicious destruction of property)", jurisdiction: "MI", url: "https://law.onecle.com/michigan/chapter-750/750.377a.html" },
      { citation: "RCW 9A.48.070 (first degree); § 9A.48.090 (third degree)", jurisdiction: "WA", url: "https://app.leg.wa.gov/rcw/default.aspx?cite=9A.48.070" },
      { citation: "M.G.L. c. 266, § 127 (malicious destruction of property)", jurisdiction: "MA", url: "https://malegislature.gov/Laws/GeneralLaws/PartIV/TitleI/Chapter266/Section127" },
      { citation: "Tenn. Code Ann. § 39-14-408 (vandalism)", jurisdiction: "TN", url: "https://codes.findlaw.com/tn/title-39-criminal-offenses/tn-code-sect-39-14-408/" },
      { citation: "Ind. Code § 35-43-1-2", jurisdiction: "IN", url: "https://codes.findlaw.com/in/title-35-criminal-law-and-procedure/in-code-sect-35-43-1-2/" },
      { citation: "Mo. Rev. Stat. § 569.100 (property damage, first degree)", jurisdiction: "MO", url: "https://revisor.mo.gov/main/OneSection.aspx?section=569.100" },
      { citation: "Md. Code, Crim. Law § 6-301 (malicious destruction of property)", jurisdiction: "MD", url: "https://codes.findlaw.com/md/criminal-law/md-code-crim-law-sect-6-301/" },
      { citation: "Wis. Stat. § 943.01 (criminal damage to property)", jurisdiction: "WI", url: "https://docs.legis.wisconsin.gov/document/statutes/943.01" },
      { citation: "C.R.S. § 18-4-501", jurisdiction: "CO", url: "https://codes.findlaw.com/co/title-18-criminal-code/co-rev-st-sect-18-4-501/" },
      { citation: "Minn. Stat. § 609.595 (criminal damage to property)", jurisdiction: "MN", url: "https://www.revisor.mn.gov/statutes/cite/609.595" },
      { citation: "S.C. Code Ann. § 16-11-510 (malicious injury to animals and personal property)", jurisdiction: "SC", url: "https://www.scstatehouse.gov/code/t16c011.php" },
      { citation: "Ala. Code §§ 13A-7-21, 13A-7-22, 13A-7-23", jurisdiction: "AL", url: "https://law.onecle.com/alabama/title-13a/13A-7-22.html" },
      { citation: "La. Rev. Stat. § 14:56 (simple criminal damage to property)", jurisdiction: "LA", url: "https://codes.findlaw.com/la/revised-statutes/la-rev-stat-tit-14-sect-56/" },
      { citation: "Ky. Rev. Stat. Ann. § 512.020 (criminal mischief, first degree)", jurisdiction: "KY", url: "https://codes.findlaw.com/ky/title-l-kentucky-penal-code/ky-rev-st-sect-512-020.html" },
      { citation: "Or. Rev. Stat. §§ 164.345, 164.354, 164.365", jurisdiction: "OR", url: "https://www.oregonlegislature.gov/bills_laws/ors/ors164.html" },
      { citation: "Conn. Gen. Stat. § 53a-115 (criminal mischief, first degree)", jurisdiction: "CT", url: "https://codes.findlaw.com/ct/title-53a-penal-code/ct-gen-st-sect-53a-115.html" },
      { citation: "Utah Code Ann. § 76-6-106", jurisdiction: "UT", url: "https://codes.findlaw.com/ut/title-76-utah-criminal-code/ut-code-sect-76-6-106.html" },
      { citation: "Nev. Rev. Stat. § 206.310 (injury to other property)", jurisdiction: "NV", url: "https://www.leg.state.nv.us/nrs/NRS-206.html" },
      { citation: "Iowa Code § 716.6 (criminal mischief, fourth and fifth degrees)", jurisdiction: "IA", url: "https://www.legis.iowa.gov/docs/code/716.6.pdf" },
      { citation: "Ark. Code Ann. § 5-38-203 (criminal mischief, first degree)", jurisdiction: "AR", url: "https://codes.findlaw.com/ar/title-5-criminal-offenses/ar-code-sect-5-38-203/" },
      { citation: "Miss. Code Ann. § 97-17-67 (malicious mischief)", jurisdiction: "MS", url: "https://codes.findlaw.com/ms/title-97-crimes/ms-code-sect-97-17-67/" },
      { citation: "Kan. Stat. Ann. § 21-5813 (criminal damage to property)", jurisdiction: "KS", url: "https://www.ksrevisor.gov/statutes/chapters/ch21/021_058_0013.html" },
      { citation: "Neb. Rev. Stat. § 28-519", jurisdiction: "NE", url: "https://nebraskalegislature.gov/laws/statutes.php?statute=28-519" },
      { citation: "Idaho Code § 18-7001 (malicious injury to property)", jurisdiction: "ID", url: "https://legislature.idaho.gov/statutesrules/idstat/Title18/T18CH70/SECT18-7001/" },
      { citation: "W. Va. Code § 61-3-30 (destruction of property)", jurisdiction: "WV", url: "https://code.wvlegislature.gov/61-3-30/" },
      { citation: "Haw. Rev. Stat. § 708-820 (criminal property damage, first degree)", jurisdiction: "HI", url: "https://law.onecle.com/hawaii/title-37/708-820.html" },
      { citation: "N.H. Rev. Stat. Ann. § 634:2", jurisdiction: "NH", url: "https://gc.nh.gov/rsa/html/LXII/634/634-2.htm" },
      { citation: "17-A M.R.S. § 806", jurisdiction: "ME", url: "https://legislature.maine.gov/statutes/17-A/title17-Asec806.html" },
      { citation: "Mont. Code Ann. § 45-6-101", jurisdiction: "MT", url: "https://mca.legmt.gov/bills/mca/title_0450/chapter_0060/part_0010/section_0010/0450-0060-0010-0010.html" },
      { citation: "R.I. Gen. Laws § 11-44-1 (vandalism)", jurisdiction: "RI", url: "http://webserver.rilegislature.gov/Statutes/TITLE11/11-44/11-44-1.HTM" },
      { citation: "11 Del. C. § 811", jurisdiction: "DE", url: "https://codes.findlaw.com/de/title-11-crimes-and-criminal-procedure/de-code-sect-11-811/" },
      { citation: "N.D. Cent. Code § 12.1-21-05", jurisdiction: "ND", url: "https://www.ndlegis.gov/cencode/t12-1c21.pdf" },
      { citation: "13 V.S.A. § 3701 (unlawful mischief)", jurisdiction: "VT", url: "https://codes.findlaw.com/vt/title-13-crimes-and-criminal-procedure/vt-st-tit-13-sect-3701/" },
      { citation: "D.C. Code § 22-303", jurisdiction: "DC", url: "https://code.dccouncil.gov/us/dc/council/code/sections/22-303" },
      { citation: "Wyo. Stat. § 6-3-201", jurisdiction: "WY", url: "https://www.wyoleg.gov/statutes/compress/title06.pdf" },
      { citation: "Alaska Stat. § 11.46.475 (first degree)", jurisdiction: "AK", url: "https://law.onecle.com/alaska/title-11/11.46.475.html" },
      { citation: "N.M. Stat. Ann. § 30-15-1 (criminal damage to property)", jurisdiction: "NM", url: "https://codes.findlaw.com/nm/chapter-30-criminal-offenses/nm-st-sect-30-15-1/" },
      { citation: "33 L.P.R.A. §§ 5398-5399 (Código Penal arts. 198-199, daños; daño agravado)", jurisdiction: "PR", url: "https://www.lexjuris.com/LexLex/Leyes2012/CodigoPenal2012.pdf" }
    ],
    dataConfidence: "high",
    lastVerified: "2026-08",
    notes: "California calls this offense 'vandalism' and sets its felony/misdemeanor line at $400 in damage, notably lower than most states' $500-$1,000 threshold, with a $50,000 fine ceiling once damage reaches $10,000 or more. Fresh Tier 2 sourcing project (2026-08): all 10 anchor states (CA, NY, FL, VA, OH, IL, GA, NC, NJ, AZ) plus expansion to the remaining 41 jurisdictions is ongoing.New York's base criminal mischief tier sets its reckless-damage threshold at $250 and includes a distinctive standalone path for disabling emergency communication equipment to prevent someone from calling for help, unrelated to any property-value threshold. Florida grades primarily by dollar damage across three clean tiers, with automatic third degree felony treatment for a prior conviction or for damaging religious property. Virginia splits first on intent to steal rather than value: damage without intent to steal is a flat Class 3 misdemeanor dismissible if the owner confirms full restitution by affidavit, while intentional damage is graded separately by value. Ohio's actual 'criminal mischief' statute (§2909.07) is narrowly limited to tampering with specific systems (survey markers, safety devices, computers); the real general-vandalism equivalent is criminal damaging (§2909.06), which uses NO dollar-value threshold at all, grading instead purely by risk of harm to a person. Illinois doubles its entire value ladder up one full class at every tier for damage to schools, places of worship, farm equipment, or memorials, rather than adding a single flat enhancement. Georgia has no misdemeanor tier at all under this section: intentional damage over $500, or ANY fire/explosive damage regardless of value, is a flat 1-to-5-year felony. North Carolina is the opposite extreme: a simple two-tier misdemeanor-only structure split at $200, with no felony tier for ordinary property damage under this statute at all. New Jersey escalates all the way to second degree if reckless tampering with a public service (water, power, communication) causes a death, a severe outcome-based jump layered on the dollar-value tiers. Arizona requires only RECKLESS conduct at every tier rather than intentional damage, and automatically grades any gang-related property destruction at Class 5 felony regardless of value. Texas layers independent target-based enhancements (habitations, agricultural fencing, utilities, schools, catalytic converters) on top of its value ladder. Pennsylvania grades graffiti on its own separate, lower $150 threshold rather than the $500 line used for ordinary property damage. Michigan combines dollar amount and prior convictions as independent cross-cutting triggers, so a small-value repeat offense reaches the same felony tier as a much larger first offense. Washington adds a distinctive top-tier path for tampering with an official ballot deposit box, graded identically to $5,000+ in ordinary damage. Massachusetts's primary grading axis is mens rea, not dollar value: willful and malicious destruction reaches 10 years while merely wanton destruction has no state-prison exposure at all. Tennessee grades ordinary vandalism as theft by value, but carves out a distinctive lower flat misdemeanor tier specifically for government property under $2,500. Indiana runs a parallel two-track structure, ordinary criminal mischief alongside a separate 'institutional criminal mischief' provision for religious, school, and research-facility targets with its own value ladder. Missouri calls this 'property damage' and automatically bumps the degree specifically when the victim is a law enforcement officer or their close relative. Maryland is a genuine outlier: this offense stays a misdemeanor at every tier, with no felony escalation at all regardless of how much damage occurred. Wisconsin has distinct named felony enhancements for rock art sites, research plants, vending machines, and energy infrastructure, an unusually specific breadth of named targets. Colorado uses the exact same eight-tier value ladder for criminal mischief as its general theft statute, an unusually direct alignment. Minnesota builds bias motivation directly into this statute's own degree structure, with its own dedicated second and third degree tiers for bias-motivated damage. South Carolina separately enhances damage to places of worship to a 6-month-to-10-year felony floor regardless of dollar value. Alabama layers a mandatory-minimum jail term onto repeat religious-property convictions within 5 years, without changing the misdemeanor classification itself. Louisiana's top tier requires a genuinely severe mandatory minimum of 1 year at hard labor once damage crosses $50,000. Kentucky builds a pre-trial restorative off-ramp directly into the statute, repair or restitution can reduce the felony down to a misdemeanor before trial. Oregon's lowest tier requires no damage threshold at all, merely tampering with intent to cause substantial inconvenience qualifies. Connecticut's top tier separately criminalizes tampering with a court-ordered electronic monitoring device at felony level. Utah reaches second-degree felony status for critical infrastructure disruption regardless of the dollar value of any damage. Nevada's statute applies only when no other specific law covers the conduct, grading damage proportionately without fixed dollar brackets in its own text. Iowa reaches fourth degree for damaging a land-surveyor's boundary monument at any dollar value at all. Arkansas reaches its top felony tier at any damage amount when critical infrastructure is involved. Mississippi grades malicious mischief on the identical value ladder used for its own grand larceny and forgery statutes. Kansas reaches a harsher aggravated tier for metal-theft-motivated vandalism over $5,000, regardless of the base statute's own value ladder. Nebraska has a standalone felony tier for disrupting rail infrastructure or utilities, regardless of the resulting dollar loss. Idaho's felony threshold sits at exactly $1,000, and the statute explicitly protects co-owned marital property from this charge. West Virginia has a distinctive low-penalty carve-out for destroying boundary monuments or posted no-trespassing signs. Hawaii independently reaches felony status for damage during a declared emergency, regardless of the dollar amount. New Hampshire independently criminalizes disabling a smoke detector in a rental dwelling, unrelated to dollar value. Maine has no monetary threshold at all, a single flat class, but separately targets logging-equipment sabotage specifically. Montana independently criminalizes failing to close a gate on enclosed rural premises as its own listed conduct. Rhode Island has no value tiers at all, but mandates 100 hours of community service on a first offense, 200 on repeat. Delaware's criminal mischief statute independently reaches felony status for interrupting public utility service, regardless of the dollar value of damage. North Dakota's criminal mischief statute independently reaches felony status for damage caused by an explosive or destructive device, regardless of dollar value. Vermont's own literal statute name is 'unlawful mischief,' grading damage by an explosive device at the same top felony tier as damage over $1,000 regardless of the device's own dollar impact. DC's criminal mischief statute explicitly reaches destruction 'by fire or otherwise,' overlapping with its arson statute for lower-value property damage. Wyoming grades property destruction by restoration cost, but makes it a felony regardless of value if the target is unlawfully entered agricultural or grazing land. Alaska reserves its first degree tier for a narrow, infrastructure-focused set of paths like damaging an oil or gas pipeline rather than a simple top-dollar-value threshold. New Mexico uses an unusually simple two-tier structure, a petty misdemeanor up to $1,000 in damage and a single felony tier above that. Puerto Rico's aggravated tier turns on five independent triggers, including damage to historically or culturally significant property, rather than dollar value alone.",
  },
  // ── Trespass / Unlawful Entry ─────────────────────────────────────────────
  {
    chargePattern: /trespass|unlawful.entry/i,
    slug: "trespass",
    plainSummary: "A trespass charge means you entered or stayed on someone else's property without permission. The prosecutor must prove you knew you were not allowed to be there, either because you were told to leave, there were posted signs, or the property was clearly private. Entering a home is treated far more seriously than entering land or a commercial property.",
    keyTerms: [
      {
        term: "Notice",
        plainMeaning: "Being informed, verbally, by a sign, or by a prior ban, that you are not permitted on the property",
        example: "A 'No Trespassing' sign at the fence line, or a store manager who previously told you not to return"
      },
      {
        term: "Dwelling",
        plainMeaning: "A building used as a home, such as a house or apartment, which carries elevated penalties compared to trespassing on open land",
        example: "Entering an apartment building you don't live in without authorization is trespass to a dwelling"
      },
      {
        term: "Remaining After Warning",
        plainMeaning: "Trespass is committed not just by entering, but by staying after being told to leave",
        example: "Being asked to leave a bar and refusing to go for 20 minutes"
      }
    ],
    degreeContext: "Trespassing on open land or a business is usually a misdemeanor or infraction with a fine. Entering a home or occupied dwelling bumps it to a more serious misdemeanor or low-level felony. Being armed during a trespass, or having prior trespass convictions, significantly increases the grade. Criminal trespass is distinct from burglary: trespass does not require intent to commit another crime inside.",
    sources: [
      { citation: "Cal. Penal Code § 602", jurisdiction: "CA", url: "https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=PEN&sectionNum=602." },
      { citation: "N.Y. Penal Law § 140.05", jurisdiction: "NY", url: "https://www.nysenate.gov/legislation/laws/PEN/140.05" },
      { citation: "Fla. Stat. § 810.08 (trespass in structure or conveyance)", jurisdiction: "FL", url: "https://www.flsenate.gov/Laws/Statutes/2024/810.08" },
      { citation: "Va. Code Ann. § 18.2-119", jurisdiction: "VA", url: "https://law.lis.virginia.gov/vacode/18.2-119/" },
      { citation: "Ohio Rev. Code § 2911.21", jurisdiction: "OH", url: "https://codes.ohio.gov/ohio-revised-code/section-2911.21" },
      { citation: "720 ILCS 5/21-3", jurisdiction: "IL", url: "https://codes.findlaw.com/il/chapter-720-criminal-offenses/il-st-sect-720-5-21-3/" },
      { citation: "O.C.G.A. § 16-7-21", jurisdiction: "GA", url: "https://codes.findlaw.com/ga/title-16-crimes-and-offenses/ga-code-sect-16-7-21/" },
      { citation: "N.C. Gen. Stat. § 14-159.13 (second degree trespass)", jurisdiction: "NC", url: "https://www.ncleg.gov/EnactedLegislation/Statutes/HTML/BySection/Chapter_14/GS_14-159.13.html" },
      { citation: "N.J.S.A. 2C:18-3", jurisdiction: "NJ", url: "https://codes.findlaw.com/nj/title-2c-the-new-jersey-code-of-criminal-justice/nj-st-sect-2c-18-3/" },
      { citation: "A.R.S. § 13-1504 (first degree)", jurisdiction: "AZ", url: "https://codes.findlaw.com/az/title-13-criminal-code/az-rev-st-sect-13-1504/" },
      { citation: "Tex. Penal Code § 30.05", jurisdiction: "TX", url: "https://codes.findlaw.com/tx/penal-code/penal-sect-30-05/" },
      { citation: "18 Pa.C.S. § 3503", jurisdiction: "PA", url: "https://law.onecle.com/pennsylvania/title-18/3503.html" },
      { citation: "MCL § 750.552", jurisdiction: "MI", url: "https://law.onecle.com/michigan/chapter-750/750.552.html" },
      { citation: "RCW 9A.52.070 (first degree)", jurisdiction: "WA", url: "https://app.leg.wa.gov/rcw/default.aspx?cite=9A.52.070" },
      { citation: "M.G.L. c. 266, § 120", jurisdiction: "MA", url: "https://malegislature.gov/Laws/GeneralLaws/PartIV/TitleI/Chapter266/Section120" },
      { citation: "Tenn. Code Ann. § 39-14-405", jurisdiction: "TN", url: "https://codes.findlaw.com/tn/title-39-criminal-offenses/tn-code-sect-39-14-405/" },
      { citation: "Ind. Code § 35-43-2-2", jurisdiction: "IN", url: "https://codes.findlaw.com/in/title-35-criminal-law-and-procedure/in-code-sect-35-43-2-2/" },
      { citation: "Mo. Rev. Stat. § 569.140 (first degree)", jurisdiction: "MO", url: "https://revisor.mo.gov/main/OneSection.aspx?section=569.140" },
      { citation: "Md. Code, Crim. Law § 6-403 (posted property)", jurisdiction: "MD", url: "https://codes.findlaw.com/md/criminal-law/md-code-crim-law-sect-6-403/" },
      { citation: "Wis. Stat. § 943.13", jurisdiction: "WI", url: "https://docs.legis.wisconsin.gov/document/statutes/943.13" },
      { citation: "C.R.S. § 18-4-502 (first degree)", jurisdiction: "CO", url: "https://codes.findlaw.com/co/title-18-criminal-code/co-rev-st-sect-18-4-502/" },
      { citation: "Minn. Stat. § 609.605", jurisdiction: "MN", url: "https://www.revisor.mn.gov/statutes/cite/609.605" },
      { citation: "S.C. Code Ann. § 16-11-620 (entering after warning)", jurisdiction: "SC", url: "https://www.scstatehouse.gov/code/t16c011.php" },
      { citation: "Ala. Code §§ 13A-7-2, 13A-7-3 (criminal trespass, first and second degree)", jurisdiction: "AL", url: "https://law.onecle.com/alabama/title-13a/13A-7-2.html" },
      { citation: "La. Rev. Stat. § 14:63", jurisdiction: "LA", url: "https://codes.findlaw.com/la/revised-statutes/la-rev-stat-tit-14-sect-63/" },
      { citation: "Ky. Rev. Stat. Ann. § 511.080 (criminal trespass, third degree)", jurisdiction: "KY", url: "https://codes.findlaw.com/ky/title-l-kentucky-penal-code/ky-rev-st-sect-511-080.html" },
      { citation: "Or. Rev. Stat. §§ 164.245, 164.255, 164.265", jurisdiction: "OR", url: "https://www.oregonlegislature.gov/bills_laws/ors/ors164.html" },
      { citation: "Conn. Gen. Stat. § 53a-109 (criminal trespass, third degree)", jurisdiction: "CT", url: "https://codes.findlaw.com/ct/title-53a-penal-code/ct-gen-st-sect-53a-109.html" },
      { citation: "Utah Code Ann. § 76-6-206", jurisdiction: "UT", url: "https://codes.findlaw.com/ut/title-76-utah-criminal-code/ut-code-sect-76-6-206.html" },
      { citation: "Nev. Rev. Stat. § 207.200", jurisdiction: "NV", url: "https://www.leg.state.nv.us/nrs/NRS-207.html" },
      { citation: "Iowa Code §§ 716.7, 716.8", jurisdiction: "IA", url: "https://www.legis.iowa.gov/docs/code/716.8.pdf" },
      { citation: "Ark. Code Ann. § 5-39-203", jurisdiction: "AR", url: "https://codes.findlaw.com/ar/title-5-criminal-offenses/ar-code-sect-5-39-203/" },
      { citation: "Miss. Code Ann. § 97-17-93", jurisdiction: "MS", url: "https://codes.findlaw.com/ms/title-97-crimes/ms-code-sect-97-17-93/" },
      { citation: "Kan. Stat. Ann. § 21-5808", jurisdiction: "KS", url: "https://www.ksrevisor.gov/statutes/chapters/ch21/021_058_0008.html" },
      { citation: "Neb. Rev. Stat. § 28-520 (criminal trespass, first degree)", jurisdiction: "NE", url: "https://nebraskalegislature.gov/laws/statutes.php?statute=28-520" },
      { citation: "Idaho Code § 18-7008", jurisdiction: "ID", url: "https://legislature.idaho.gov/statutesrules/idstat/Title18/T18CH70/SECT18-7008/" },
      { citation: "W. Va. Code § 61-3B-3", jurisdiction: "WV", url: "https://code.wvlegislature.gov/61-3B-3/" },
      { citation: "Haw. Rev. Stat. § 708-813 (criminal trespass, first degree)", jurisdiction: "HI", url: "https://law.onecle.com/hawaii/title-37/708-813.html" },
      { citation: "N.H. Rev. Stat. Ann. § 635:2", jurisdiction: "NH", url: "https://gc.nh.gov/rsa/html/LXII/635/635-2.htm" },
      { citation: "17-A M.R.S. § 402", jurisdiction: "ME", url: "https://legislature.maine.gov/statutes/17-A/title17-Asec402.html" },
      { citation: "Mont. Code Ann. § 45-6-203 (criminal trespass to property)", jurisdiction: "MT", url: "https://mca.legmt.gov/bills/mca/title_0450/chapter_0060/part_0020/section_0030/0450-0060-0020-0030.html" },
      { citation: "R.I. Gen. Laws § 11-44-26", jurisdiction: "RI", url: "http://webserver.rilegislature.gov/Statutes/TITLE11/11-44/11-44-26.HTM" },
      { citation: "11 Del. C. § 822 (criminal trespass, second degree)", jurisdiction: "DE", url: "https://codes.findlaw.com/de/title-11-crimes-and-criminal-procedure/de-code-sect-11-822/" },
      { citation: "N.D. Cent. Code § 12.1-22-03", jurisdiction: "ND", url: "https://www.ndlegis.gov/cencode/t12-1c22.pdf" },
      { citation: "13 V.S.A. § 3705", jurisdiction: "VT", url: "https://codes.findlaw.com/vt/title-13-crimes-and-criminal-procedure/vt-st-tit-13-sect-3705/" },
      { citation: "D.C. Code § 22-3302", jurisdiction: "DC", url: "https://code.dccouncil.gov/us/dc/council/code/sections/22-3302" },
      { citation: "Wyo. Stat. § 6-3-303", jurisdiction: "WY", url: "https://www.wyoleg.gov/statutes/compress/title06.pdf" },
      { citation: "Alaska Stat. § 11.46.320 (first degree)", jurisdiction: "AK", url: "https://law.onecle.com/alaska/title-11/11.46.320.html" },
      { citation: "N.M. Stat. Ann. § 30-14-1", jurisdiction: "NM", url: "https://codes.findlaw.com/nm/chapter-30-criminal-offenses/nm-st-sect-30-14-1/" },
      { citation: "33 L.P.R.A. § 5370 (Código Penal art. 170, violación de morada)", jurisdiction: "PR", url: "https://www.lexjuris.com/LexLex/Leyes2012/CodigoPenal2012.pdf" }
    ],
    dataConfidence: "high",
    lastVerified: "2026-08",
    notes: "Unlike most states' single unified trespass test, California lists more than 25 separately enumerated prohibited acts (timber cutting, unauthorized soil removal, damaging road signs, entering livestock land, leaving gates open, occupying a structure without consent, and more) rather than one general definition. Fresh Tier 2 sourcing project (2026-08): all 10 anchor states (CA, NY, FL, VA, OH, IL, GA, NC, NJ, AZ) plus expansion to the remaining 41 jurisdictions is ongoing.New York classifies base trespass as a VIOLATION, below even a misdemeanor in its three-tier felony/misdemeanor/violation system, one of the lightest classifications for this offense among states surveyed. Florida escalates trespass to a third degree felony specifically when the trespasser is armed with a firearm or dangerous weapon. Virginia's trespass statute requires the defendant to have actually received a prior warning (notice, posted sign, or court order) before entry counts as criminal, a narrower base element than states criminalizing any unauthorized entry outright. Ohio doubles fines specifically for trespassing by snowmobile, off-highway motorcycle, or all-purpose vehicle, with repeat vehicle-based offenders facing registration impoundment. Illinois includes a distinctive fraud-based path not seen in most other states' trespass statutes: falsely representing your identity orally to a property owner or occupant to gain entry. Georgia unusually folds low-value ($500 or less) property damage directly into its trespass statute rather than keeping it as a separate criminal-mischief offense. North Carolina grades nighttime curtilage trespass (midnight to 6 AM near a dwelling) as MORE serious than ordinary notice-based trespass, independent of whether any notice was given. New Jersey carves out a distinct 'peering into dwellings' voyeurism-adjacent offense within its trespass statute, a specific privacy-invasion crime not folded into most other states' trespass laws. Arizona spreads six distinct trespass paths across three severity levels within one section, so merely peering into a fenced yard is graded far lower than entering the residential structure itself. Texas recognizes purple paint marks on trees as valid legal notice forbidding entry, a distinctive rural notice mechanism. Pennsylvania splits this into five separate subsections with their own minimum fines written directly into the agricultural provisions. Michigan is one of the lightest trespass statutes surveyed, a single flat misdemeanor capped at 30 days and $250, with no felony tier of any kind. Washington's base tier is a gross misdemeanor with no weapon or occupancy-based aggravating factors spelled out in this specific section. Massachusetts is one of the lightest trespass statutes surveyed, capped at $100 and 30 days, and expressly bars using this statute against a tenant or lawful occupant. Tennessee maintains a statewide no-trespass registry letting employers list properties with the Secretary of State to establish a presumption of notice. Indiana lists twelve distinct trespass paths, including unauthorized train riding and fraudulently entering a research facility and causing damage as its own named path. Missouri's top tier reaches Class E felony specifically for trespassing on a nuclear power plant, a narrow infrastructure-specific enhancement. Maryland uses a graduated misdemeanor ladder purely by repeat-offense count within a 2-year window, from 90 days up to a full year. Wisconsin is a genuine outlier among every state surveyed: base trespass to land is only a Class B forfeiture, a civil-type penalty, not even reaching misdemeanor level. Colorado grades unoccupied-dwelling trespass and vehicle-entry-with-criminal-intent identically, while occupied-dwelling trespass jumps straight to felony. Minnesota lists 11 distinct base-level trespass paths, and separately elevates trespassing at a domestic-violence shelter to gross misdemeanor. South Carolina splits trespass into several narrow provisions, all capped at 30 days or less, notably lighter than some other states' felony-eligible tiers. Alabama's degree line turns on the type of property entered: any dwelling entry is automatically first degree regardless of fencing or posting. Louisiana grades trespass by repeat-offense count and specifically protects children age 10 or younger from arrest for this offense. Kentucky's base tier is a mere violation, not even a full misdemeanor, unless it occurs during a declared emergency. Oregon treats unlawful entry while armed with a firearm as equally serious as trespassing in an occupied dwelling. Connecticut bumps hunting/trapping/fishing on posted land UP to a harsher tier than the statute's own general base tier. Utah allows a valid trespass warning via fluorescent orange paint markings, alongside more conventional posting methods. Nevada's trespass warning stays valid for a genuinely long 36-month window, longer than most other states surveyed. Iowa's definition expressly covers unauthorized drone entry and folds in a voyeurism-adjacent window-viewing offense. Arkansas independently reaches its top misdemeanor tier for possessing specialized tools like a lock-breaking device while trespassing. Mississippi gives the property owner an explicit statutory veto: prosecution can be dismissed simply upon the landowner's request. Kansas separately lists interfering with healthcare facility access as its own qualifying trespass scenario. Nebraska independently reaches its top misdemeanor tier for trespassing at a fenced public power infrastructure facility. Idaho separately criminalizes entering a church to disrupt a service, and reaches felony status on a third damage-related offense. West Virginia grades by repeat-offense count for its base fine structure, with jail exposure only added for armed or damage-causing trespass. Hawaii independently reaches its misdemeanor tier for entering fenced property while carrying a firearm. New Hampshire reaches felony status specifically for a subsequent offense causing over $1,500 in damage. Maine independently criminalizes entering a cemetery at night, and specifies an exact paint-marking standard for posted land. Montana independently triggers up to 24 months of hunting and fishing license revocation for trespass on wildlife agency property. Rhode Island explicitly excludes lawful tenants, directing landlords to civil eviction rather than criminal prosecution. Delaware's middle trespass tier covers fenced or enclosed property and stays at the state's mildest unclassified-misdemeanor grade. North Dakota escalates residential trespass specifically for a second offense at the SAME dwelling, from class C felony to class B felony. Vermont's 'unlawful trespass' statute is the same provision used for both ordinary criminal trespass and its after-warning variant. DC's unlawful entry statute treats mere presence in a visibly vacant, secured dwelling as prima facie evidence of unlawful entry on its own. Wyoming's trespass statute is a flat misdemeanor with no degree structure or value-based grading of any kind. Alaska's first degree tier requires no additional criminal intent at all for unlawfully entering a dwelling specifically, while entering other land requires an intent to commit a crime there. New Mexico layers a distinctive civil-damages provision on top of its trespass statute, doubling the value of any property damage caused while trespassing. Puerto Rico separately criminalizes a broader taking of dominion over land ('usurpación') alongside its core dwelling-trespass offense, with unlawfully occupying government-assigned public-housing land escalating to a felony.",
  },
  // ── Shoplifting / Retail Theft / Transit Fraud ────────────────────────────
  {
    chargePattern: /shoplifting|retail.theft|retail.fraud|turnstile.jumping|willful.concealment/i,
    slug: "shoplifting",
    plainSummary: "Shoplifting means taking merchandise from a store without paying, or concealing it with the intent to leave without paying. Retail fraud and willful concealment are different names for the same basic act. Turnstile jumping (transit fraud) means using public transit without paying the fare. The prosecutor must prove you intended to take the item. Accidentally leaving with something in your cart is a defense.",
    keyTerms: [
      {
        term: "Intent to Steal",
        plainMeaning: "You specifically meant to take the item without paying, which is the element the prosecutor must prove",
        example: "Hiding an item in your bag or under your clothing while still in the store shows intent"
      },
      {
        term: "Concealment",
        plainMeaning: "Hiding merchandise to avoid detection by store staff or security",
        example: "Placing a smaller item inside a larger item's packaging, or tucking something under your coat"
      },
      {
        term: "Value Threshold",
        plainMeaning: "The retail price of what was taken determines whether it's a misdemeanor or felony",
        example: "A $30 item is typically a misdemeanor; items valued over $500–$1,000 (depending on the state) can be charged as a felony"
      }
    ],
    degreeContext: "Shoplifting under the state's threshold (usually $500–$1,000) is a misdemeanor with fines and possible jail time up to one year. Above that threshold, or with prior shoplifting convictions, it becomes a felony. Many first-time offenders are eligible for diversion programs or civil settlement with the retailer that keeps the offense off their record.",
    sources: [
      { citation: "Cal. Penal Code § 459.5", jurisdiction: "CA", url: "https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=PEN&sectionNum=459.5." },
      { citation: "N.Y. Penal Law § 155.25 (petit larceny)", jurisdiction: "NY", url: "https://www.nysenate.gov/legislation/laws/PEN/155.25" },
      { citation: "Fla. Stat. § 812.015 (retail theft)", jurisdiction: "FL", url: "https://www.flsenate.gov/Laws/Statutes/2024/812.015" },
      { citation: "Va. Code Ann. § 18.2-103 (concealment of merchandise)", jurisdiction: "VA", url: "https://law.lis.virginia.gov/vacode/18.2-103/" },
      { citation: "Ohio Rev. Code § 2913.02 (general theft, no standalone shoplifting statute)", jurisdiction: "OH", url: "https://codes.ohio.gov/ohio-revised-code/section-2913.02" },
      { citation: "720 ILCS 5/16-25 (retail theft)", jurisdiction: "IL", url: "https://codes.findlaw.com/il/chapter-720-criminal-offenses/il-st-sect-720-5-16-25/" },
      { citation: "O.C.G.A. § 16-8-14", jurisdiction: "GA", url: "https://codes.findlaw.com/ga/title-16-crimes-and-offenses/ga-code-sect-16-8-14/" },
      { citation: "N.C. Gen. Stat. § 14-72.1 (concealment of merchandise)", jurisdiction: "NC", url: "https://www.ncleg.gov/EnactedLegislation/Statutes/HTML/BySection/Chapter_14/GS_14-72.1.html" },
      { citation: "N.J.S.A. 2C:20-11", jurisdiction: "NJ", url: "https://codes.findlaw.com/nj/title-2c-the-new-jersey-code-of-criminal-justice/nj-st-sect-2c-20-11/" },
      { citation: "A.R.S. § 13-1805", jurisdiction: "AZ", url: "https://codes.findlaw.com/az/title-13-criminal-code/az-rev-st-sect-13-1805/" },
      { citation: "Tex. Penal Code § 31.03 (general theft, no standalone shoplifting statute)", jurisdiction: "TX", url: "https://codes.findlaw.com/tx/penal-code/penal-sect-31-03/" },
      { citation: "18 Pa.C.S. § 3929 (retail theft)", jurisdiction: "PA", url: "https://law.onecle.com/pennsylvania/title-18/3929.html" },
      { citation: "MCL § 750.356c (retail fraud, 1st degree)", jurisdiction: "MI", url: "https://law.onecle.com/michigan/chapter-750/750.356c.html" },
      { citation: "RCW 9A.56.020 (general theft, no standalone shoplifting statute confirmed)", jurisdiction: "WA", url: "https://app.leg.wa.gov/rcw/default.aspx?cite=9A.56.020" },
      { citation: "M.G.L. c. 266, § 30A", jurisdiction: "MA", url: "https://malegislature.gov/Laws/GeneralLaws/PartIV/TitleI/Chapter266/Section30A" },
      { citation: "Tenn. Code Ann. § 39-14-103/§ 39-14-105 (general theft, no standalone shoplifting statute)", jurisdiction: "TN", url: "https://codes.findlaw.com/tn/title-39-criminal-offenses/tn-code-sect-39-14-105/" },
      { citation: "Ind. Code § 35-43-4-2 (general theft, no standalone shoplifting statute)", jurisdiction: "IN", url: "https://codes.findlaw.com/in/title-35-criminal-law-and-procedure/in-code-sect-35-43-4-2/" },
      { citation: "Mo. Rev. Stat. § 570.030 (general stealing, no standalone shoplifting statute)", jurisdiction: "MO", url: "https://revisor.mo.gov/main/OneSection.aspx?section=570.030" },
      { citation: "Md. Code, Crim. Law § 7-104 (general theft, no standalone shoplifting statute confirmed)", jurisdiction: "MD", url: "https://codes.findlaw.com/md/criminal-law/md-code-crim-law-sect-7-104/" },
      { citation: "Wis. Stat. § 943.50 (retail theft)", jurisdiction: "WI", url: "https://docs.legis.wisconsin.gov/document/statutes/943.50" },
      { citation: "C.R.S. § 18-4-401 (general theft, no standalone shoplifting statute)", jurisdiction: "CO", url: "https://codes.findlaw.com/co/title-18-criminal-code/co-rev-st-sect-18-4-401/" },
      { citation: "Minn. Stat. § 609.52 (general theft, no standalone shoplifting statute)", jurisdiction: "MN", url: "https://www.revisor.mn.gov/statutes/cite/609.52" },
      { citation: "S.C. Code Ann. § 16-13-110", jurisdiction: "SC", url: "https://www.scstatehouse.gov/code/t16c013.php" },
      { citation: "Ala. Code §§ 13A-8-3, 13A-8-4 (general theft, no standalone shoplifting statute)", jurisdiction: "AL", url: "https://law.onecle.com/alabama/title-13a/13A-8-3.html" },
      { citation: "La. Rev. Stat. § 14:67 (general theft, no standalone shoplifting statute)", jurisdiction: "LA", url: "https://codes.findlaw.com/la/revised-statutes/la-rev-stat-tit-14-sect-67/" },
      { citation: "Ky. Rev. Stat. Ann. § 514.030 (general theft, no standalone shoplifting statute)", jurisdiction: "KY", url: "https://codes.findlaw.com/ky/title-l-kentucky-penal-code/ky-rev-st-sect-514-030.html" },
      { citation: "Or. Rev. Stat. § 164.015 (general theft); § 164.098 (organized retail theft)", jurisdiction: "OR", url: "https://www.oregonlegislature.gov/bills_laws/ors/ors164.html" },
      { citation: "Conn. Gen. Stat. § 53a-119 (larceny, subdivision 9)", jurisdiction: "CT", url: "https://codes.findlaw.com/ct/title-53a-penal-code/ct-gen-st-sect-53a-119.html" },
      { citation: "Utah Code Ann. § 76-6-602 (retail theft)", jurisdiction: "UT", url: "https://codes.findlaw.com/ut/title-76-utah-criminal-code/ut-code-sect-76-6-602.html" },
      { citation: "Nev. Rev. Stat. § 205.0835 (general theft, no standalone shoplifting statute)", jurisdiction: "NV", url: "https://www.leg.state.nv.us/nrs/NRS-205.html" },
      { citation: "Iowa Code § 714.2 (general theft, no standalone shoplifting statute)", jurisdiction: "IA", url: "https://www.legis.iowa.gov/docs/code/714.2.pdf" },
      { citation: "Ark. Code Ann. § 5-36-103 (general theft, no standalone shoplifting statute)", jurisdiction: "AR", url: "https://codes.findlaw.com/ar/title-5-criminal-offenses/ar-code-sect-5-36-103/" },
      { citation: "Miss. Code Ann. § 97-23-93", jurisdiction: "MS", url: "https://codes.findlaw.com/ms/title-97-crimes/ms-code-sect-97-23-93/" },
      { citation: "Kan. Stat. Ann. § 21-5801 (general theft, no standalone shoplifting statute)", jurisdiction: "KS", url: "https://www.ksrevisor.gov/statutes/chapters/ch21/021_058_0001.html" },
      { citation: "Neb. Rev. Stat. § 28-511 (general theft, no standalone shoplifting statute)", jurisdiction: "NE", url: "https://nebraskalegislature.gov/laws/statutes.php?statute=28-511" },
      { citation: "Idaho Code § 18-4626 (willful concealment)", jurisdiction: "ID", url: "https://legislature.idaho.gov/statutesrules/idstat/Title18/T18CH46/SECT18-4626/" },
      { citation: "W. Va. Code §§ 61-3A-1, 61-3A-3", jurisdiction: "WV", url: "https://code.wvlegislature.gov/61-3A-3/" },
      { citation: "Haw. Rev. Stat. § 708-830(8) (general theft, no standalone shoplifting statute)", jurisdiction: "HI", url: "https://law.onecle.com/hawaii/title-37/708-830.html" },
      { citation: "N.H. Rev. Stat. Ann. § 637:1 (general theft, no standalone shoplifting statute)", jurisdiction: "NH", url: "https://gc.nh.gov/rsa/html/LXII/637/637-1.htm" },
      { citation: "17-A M.R.S. § 353 (general theft, no standalone shoplifting statute)", jurisdiction: "ME", url: "https://legislature.maine.gov/statutes/17-A/title17-Asec353.html" },
      { citation: "Mont. Code Ann. § 45-6-301 (general theft, no standalone shoplifting statute)", jurisdiction: "MT", url: "https://mca.legmt.gov/bills/mca/title_0450/chapter_0060/part_0030/section_0010/0450-0060-0030-0010.html" },
      { citation: "R.I. Gen. Laws § 11-41-1 (general larceny, no standalone shoplifting statute)", jurisdiction: "RI", url: "http://webserver.rilegislature.gov/Statutes/TITLE11/11-41/11-41-1.HTM" },
      { citation: "11 Del. C. § 840", jurisdiction: "DE", url: "https://codes.findlaw.com/de/title-11-crimes-and-criminal-procedure/de-code-sect-11-840/" },
      { citation: "N.D. Cent. Code §§ 12.1-23-05, 12.1-23-10(11)", jurisdiction: "ND", url: "https://www.ndlegis.gov/cencode/t12-1c23.pdf" },
      { citation: "13 V.S.A. § 2575", jurisdiction: "VT", url: "https://codes.findlaw.com/vt/title-13-crimes-and-criminal-procedure/vt-st-tit-13-sect-2575/" },
      { citation: "D.C. Code § 22-3212 (theft, no standalone shoplifting statute)", jurisdiction: "DC", url: "https://code.dccouncil.gov/us/dc/council/code/sections/22-3212" },
      { citation: "Wyo. Stat. § 6-3-402 (general theft statute); detention procedure at § 6-3-405", jurisdiction: "WY", url: "https://www.wyoleg.gov/statutes/compress/title06.pdf" },
      { citation: "Alaska Stat. § 11.46.220 (concealment of merchandise)", jurisdiction: "AK", url: "https://law.onecle.com/alaska/title-11/11.46.220.html" },
      { citation: "N.M. Stat. Ann. § 30-16-20", jurisdiction: "NM", url: "https://codes.findlaw.com/nm/chapter-30-criminal-offenses/nm-st-sect-30-16-20/" },
      { citation: "33 L.P.R.A. § 5384 (Código Penal art. 184, ratería o hurto de mercancía en establecimientos comerciales)", jurisdiction: "PR", url: "https://www.lexjuris.com/LexLex/Leyes2012/CodigoPenal2012.pdf" }
    ],
    dataConfidence: "high",
    lastVerified: "2026-08",
    notes: "Created by Proposition 47 as its own standalone misdemeanor for entering a business to steal $950 or less; California expressly bars charging the same conduct as burglary or theft instead, closing off a route around Prop 47's misdemeanor treatment. Fresh Tier 2 sourcing project (2026-08): all 10 anchor states (CA, NY, FL, VA, OH, IL, GA, NC, NJ, AZ) plus expansion to the remaining 41 jurisdictions is ongoing.New York has no standalone shoplifting statute; a shoplifting-type theft is simply charged as ordinary petit or grand larceny, the same statute used for any other theft. Florida's retail theft statute targets organized and repeat shoplifting specifically, coordinated rings, resale conspiracies, or 10+ items across stores in 120 days, rather than a single low-value taking. Virginia's shoplifting statute is a simple concealment-or-price-tampering offense graded by the general larceny value line, with concealment on store premises itself creating a presumption of intent to steal. Ohio has no standalone shoplifting statute at all; a shoplifting-type taking is charged as ordinary theft under the general value ladder. Illinois's retail theft statute lists eight distinct prohibited acts beyond simple concealment, including under-ringing at a register and failing to return leased property after a 10-day demand. Georgia uses its own dedicated $500 line with a graduated misdemeanor repeat-offense ladder (mandatory fine, then mandatory jail days) that still stays below felony level. North Carolina's repeat-offense ladder culminates in an 11-day MANDATORY minimum on a third offense that good-time credit cannot reduce, and separately makes security-defeating devices an automatic felony regardless of value. New Jersey adds an organized-retail-theft path with its own much lower $1,000 threshold for its top two felony degrees, and mandates minimum community service or jail time baked directly into the statute. Arizona automatically bumps any shoplifting with a prior theft conviction to Class 4 felony regardless of the current incident's value, a categorical rather than value-scaled repeat-offense rule. Texas has no standalone shoplifting statute at all; it's prosecuted as ordinary theft under the general value ladder. Pennsylvania uses a combined prior-offense-and-value matrix where a second offense under $150 is already a misdemeanor and a third offense is an automatic felony regardless of value. Michigan has a dedicated retail fraud statute with a genuinely high $1,000 line for its top felony tier, and automatically bumps repeat offenders to first-degree regardless of current value. Washington does not appear to have a standalone shoplifting statute; it's prosecuted under the same consolidated theft law. Massachusetts uses a graduated fine-only ladder by offense count below $250, with jail only becoming available on a third offense. Tennessee has no standalone shoplifting statute at all; it's prosecuted under the same general theft value ladder. Indiana has no standalone shoplifting statute; it's prosecuted under the same general theft value ladder. Missouri's stealing statute carries a distinctive enhanced-penalty provision specifically for organized, coordinated retail theft exceeding $750. Maryland has no standalone shoplifting statute; it's prosecuted under the same general theft value ladder. Wisconsin extends this statute to theft of SERVICES (absconding without paying a service provider), and bumps a sub-$500 theft to felony when tied to an internet-resale conspiracy. Colorado has no standalone shoplifting statute; it's prosecuted under the general theft value ladder. Minnesota likewise has no standalone shoplifting statute; it's prosecuted under the same consolidated theft law. South Carolina, unlike most states surveyed, has a dedicated standalone shoplifting statute separate from its general larceny law. Alabama has no standalone shoplifting statute; it's prosecuted under the same general theft framework used for financial-fraud. Louisiana has no standalone shoplifting statute; it's prosecuted under the general theft law, which itself names retail-specific behaviors as evidence. Kentucky likewise has no standalone shoplifting statute; it's prosecuted under the general theft-by-unlawful-taking framework. Oregon has a distinctive separate organized-retail-theft felony for coordinated rings stealing $5,000+ within 180 days. Connecticut explicitly names shoplifting as one of its 18 listed larceny conduct categories rather than a standalone offense. Utah, unlike most states surveyed, has a dedicated standalone retail theft statute with its own catalytic-converter automatic-felony trigger. Nevada has no standalone shoplifting statute; it's prosecuted under the general theft value ladder. Iowa has no standalone shoplifting statute; it's prosecuted under the general five-degree theft ladder. Arkansas likewise has no standalone shoplifting statute; it's prosecuted under the general theft value ladder. Mississippi has a dedicated shoplifting statute where a third conviction for $500-$1,000 in merchandise independently becomes a felony. Kansas has no standalone shoplifting statute; it's prosecuted under the general theft statute's value ladder. Nebraska has no standalone shoplifting statute; it's prosecuted under the general theft statute. Idaho has a dedicated shoplifting statute framed entirely around concealment, with no dollar-value threshold at all. West Virginia requires a mandatory restitution payment to the store, $50 or double the merchandise value, on every conviction. Hawaii has no standalone shoplifting statute; it's explicitly named as one conduct category within the general theft statute. New Hampshire has no standalone shoplifting statute; it's prosecuted under the consolidated theft statute. Maine likewise has no standalone shoplifting statute; it's prosecuted under the general theft statute. Montana has no standalone shoplifting statute; it's prosecuted under the general theft value ladder. Rhode Island likewise has no standalone shoplifting statute; it's prosecuted under the general larceny value ladder. Delaware's shoplifting statute reaches felony status through a multi-store aggregation path: $1,500 taken across 3+ stores counts the same as a single $1,500 theft. North Dakota gives shoplifting its own more lenient first-offense misdemeanor tier than general theft, but a fourth offense within four years jumps straight to felony. Vermont has a genuine standalone shoplifting statute rather than folding retail theft into its general larceny value ladder. DC has no standalone shoplifting statute; retail theft is prosecuted under the same general theft statute, including its distinctive six-month aggregation rule. Wyoming has no standalone shoplifting statute at all, prosecuting retail theft under the general theft law's ordinary value-based grading. Alaska's equivalent, titled 'concealment of merchandise,' treats merchandise found concealed on a person as prima facie evidence of knowing concealment. New Mexico grades shoplifting across five value tiers with a distinctive 'aggravated shoplifting' path for using a deadly weapon to retain the goods or escape. Puerto Rico's version escalates from a first-offense misdemeanor to a flat fixed 3-year felony specifically on a second or subsequent conviction for this same offense, regardless of the merchandise's value.",
  },
  // ── Disorderly Conduct / Disturbing the Peace / Public Order ──────────────
  {
    chargePattern: /disorderly.conduct|disorderly.person|disorderly.intoxication|disturbing.the.peace|breach.of.peace|appearing.in.public.under.the.influence|curfew.violation|truancy|chronic.absenteeism|simple.aggression/i,
    slug: "disorderly-conduct",
    plainSummary: "These charges cover behavior that disrupts public order: acting aggressively in public, being visibly intoxicated in a public place, making excessive noise, or violating time-based rules like curfew. The prosecutor must show your conduct was disruptive enough to alarm or annoy a reasonable person, or that you violated a specific rule (like curfew). These are almost always misdemeanors or minor infractions.",
    keyTerms: [
      {
        term: "Public Place",
        plainMeaning: "Any space open to the general public: streets, parks, stores, parking lots",
        example: "Yelling aggressively outside a convenience store counts as a public-place offense"
      },
      {
        term: "Unreasonable Noise or Conduct",
        plainMeaning: "Behavior that goes beyond what a normal person would tolerate in that setting",
        example: "Playing loud music at 3 a.m. in a residential area, or blocking a sidewalk while yelling at passersby"
      },
      {
        term: "Public Intoxication",
        plainMeaning: "Being visibly drunk or impaired in a public place to the degree that you are a danger to yourself or others",
        example: "Stumbling in the street, unable to care for yourself, causing traffic to stop"
      }
    ],
    degreeContext: "Almost all of these are misdemeanors or non-criminal infractions. Fines and community service are the most common outcomes, with jail time (up to 90 days or one year) possible for repeat offenses or conduct that caused a serious disturbance. Curfew violations for juveniles are typically handled in juvenile court with no adult criminal record.",
    sources: [
      { citation: "Cal. Penal Code § 647", jurisdiction: "CA", url: "https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=PEN&sectionNum=647." },
      { citation: "N.Y. Penal Law § 240.20", jurisdiction: "NY", url: "https://www.nysenate.gov/legislation/laws/PEN/240.20" },
      { citation: "Fla. Stat. § 877.03 (breach of the peace)", jurisdiction: "FL", url: "https://www.flsenate.gov/Laws/Statutes/2024/877.03" },
      { citation: "Va. Code Ann. § 18.2-415", jurisdiction: "VA", url: "https://law.lis.virginia.gov/vacode/18.2-415/" },
      { citation: "Ohio Rev. Code § 2917.11", jurisdiction: "OH", url: "https://codes.ohio.gov/ohio-revised-code/section-2917.11" },
      { citation: "720 ILCS 5/26-1", jurisdiction: "IL", url: "https://codes.findlaw.com/il/chapter-720-criminal-offenses/il-st-sect-720-5-26-1/" },
      { citation: "O.C.G.A. § 16-11-39", jurisdiction: "GA", url: "https://codes.findlaw.com/ga/title-16-crimes-and-offenses/ga-code-sect-16-11-39/" },
      { citation: "N.C. Gen. Stat. § 14-288.4", jurisdiction: "NC", url: "https://www.ncleg.gov/EnactedLegislation/Statutes/HTML/BySection/Chapter_14/GS_14-288.4.html" },
      { citation: "N.J.S.A. 2C:33-2", jurisdiction: "NJ", url: "https://codes.findlaw.com/nj/title-2c-the-new-jersey-code-of-criminal-justice/nj-st-sect-2c-33-2/" },
      { citation: "A.R.S. § 13-2904", jurisdiction: "AZ", url: "https://codes.findlaw.com/az/title-13-criminal-code/az-rev-st-sect-13-2904/" },
      { citation: "Tex. Penal Code § 42.01", jurisdiction: "TX", url: "https://codes.findlaw.com/tx/penal-code/penal-sect-42-01/" },
      { citation: "18 Pa.C.S. § 5503", jurisdiction: "PA", url: "https://law.onecle.com/pennsylvania/title-18/5503.html" },
      { citation: "MCL § 750.167", jurisdiction: "MI", url: "https://law.onecle.com/michigan/chapter-750/750.167.html" },
      { citation: "RCW 9A.84.030", jurisdiction: "WA", url: "https://app.leg.wa.gov/rcw/default.aspx?cite=9A.84.030" },
      { citation: "M.G.L. c. 272, § 53(b)", jurisdiction: "MA", url: "https://malegislature.gov/Laws/GeneralLaws/PartIV/TitleI/Chapter272/Section53" },
      { citation: "Tenn. Code Ann. § 39-17-305", jurisdiction: "TN", url: "https://codes.findlaw.com/tn/title-39-criminal-offenses/tn-code-sect-39-17-305/" },
      { citation: "Ind. Code § 35-45-1-3", jurisdiction: "IN", url: "https://codes.findlaw.com/in/title-35-criminal-law-and-procedure/in-code-sect-35-45-1-3/" },
      { citation: "Mo. Rev. Stat. § 574.010 (peace disturbance)", jurisdiction: "MO", url: "https://revisor.mo.gov/main/OneSection.aspx?section=574.010" },
      { citation: "Md. Code, Crim. Law § 10-201", jurisdiction: "MD", url: "https://codes.findlaw.com/md/criminal-law/md-code-crim-law-sect-10-201/" },
      { citation: "Wis. Stat. § 947.01", jurisdiction: "WI", url: "https://docs.legis.wisconsin.gov/document/statutes/947.01" },
      { citation: "C.R.S. § 18-9-106", jurisdiction: "CO", url: "https://codes.findlaw.com/co/title-18-criminal-code/co-rev-st-sect-18-9-106/" },
      { citation: "Minn. Stat. § 609.72", jurisdiction: "MN", url: "https://www.revisor.mn.gov/statutes/cite/609.72" },
      { citation: "S.C. Code Ann. § 16-17-530", jurisdiction: "SC", url: "https://www.scstatehouse.gov/code/t16c017.php" },
      { citation: "Ala. Code § 13A-11-7", jurisdiction: "AL", url: "https://law.onecle.com/alabama/title-13a/13A-11-7.html" },
      { citation: "La. Rev. Stat. § 14:103 (disturbing the peace)", jurisdiction: "LA", url: "https://codes.findlaw.com/la/revised-statutes/la-rev-stat-tit-14-sect-103/" },
      { citation: "Ky. Rev. Stat. Ann. § 525.060 (disorderly conduct, second degree)", jurisdiction: "KY", url: "https://codes.findlaw.com/ky/title-l-kentucky-penal-code/ky-rev-st-sect-525-060.html" },
      { citation: "Or. Rev. Stat. § 166.025 (disorderly conduct, second degree)", jurisdiction: "OR", url: "https://www.oregonlegislature.gov/bills_laws/ors/ors166.html" },
      { citation: "Conn. Gen. Stat. § 53a-182", jurisdiction: "CT", url: "https://codes.findlaw.com/ct/title-53a-penal-code/ct-gen-st-sect-53a-182.html" },
      { citation: "Utah Code Ann. § 76-9-102", jurisdiction: "UT", url: "https://codes.findlaw.com/ut/title-76-utah-criminal-code/ut-code-sect-76-9-102.html" },
      { citation: "Nev. Rev. Stat. § 203.010 (breach of the peace)", jurisdiction: "NV", url: "https://www.leg.state.nv.us/nrs/NRS-203.html" },
      { citation: "Iowa Code § 723.4", jurisdiction: "IA", url: "https://www.legis.iowa.gov/docs/code/723.4.pdf" },
      { citation: "Ark. Code Ann. § 5-71-207", jurisdiction: "AR", url: "https://codes.findlaw.com/ar/title-5-criminal-offenses/ar-code-sect-5-71-207/" },
      { citation: "Miss. Code Ann. § 97-35-7", jurisdiction: "MS", url: "https://codes.findlaw.com/ms/title-97-crimes/ms-code-sect-97-35-7/" },
      { citation: "Kan. Stat. Ann. § 21-6203", jurisdiction: "KS", url: "https://www.ksrevisor.gov/statutes/chapters/ch21/021_062_0003.html" },
      { citation: "Neb. Rev. Stat. § 28-1322 (disturbing the peace)", jurisdiction: "NE", url: "https://nebraskalegislature.gov/laws/statutes.php?statute=28-1322" },
      { citation: "Idaho Code § 18-6409 (disturbing the peace)", jurisdiction: "ID", url: "https://legislature.idaho.gov/statutesrules/idstat/Title18/T18CH64/SECT18-6409/" },
      { citation: "W. Va. Code § 61-6-1b", jurisdiction: "WV", url: "https://code.wvlegislature.gov/61-6-1b/" },
      { citation: "Haw. Rev. Stat. § 711-1101", jurisdiction: "HI", url: "https://law.onecle.com/hawaii/title-37/711-1101.html" },
      { citation: "N.H. Rev. Stat. Ann. § 644:2", jurisdiction: "NH", url: "https://gc.nh.gov/rsa/html/LXII/644/644-2.htm" },
      { citation: "17-A M.R.S. § 501-A", jurisdiction: "ME", url: "https://legislature.maine.gov/statutes/17-A/title17-Asec501-A.html" },
      { citation: "Mont. Code Ann. § 45-8-101", jurisdiction: "MT", url: "https://mca.legmt.gov/bills/mca/title_0450/chapter_0080/part_0010/section_0010/0450-0080-0010-0010.html" },
      { citation: "R.I. Gen. Laws § 11-45-1", jurisdiction: "RI", url: "http://webserver.rilegislature.gov/Statutes/TITLE11/11-45/11-45-1.HTM" },
      { citation: "11 Del. C. § 1301", jurisdiction: "DE", url: "https://delcode.delaware.gov/title11/c005/sc07/index.html" },
      { citation: "N.D. Cent. Code § 12.1-31-01", jurisdiction: "ND", url: "https://www.ndlegis.gov/cencode/t12-1c31.pdf" },
      { citation: "13 V.S.A. § 1026", jurisdiction: "VT", url: "https://codes.findlaw.com/vt/title-13-crimes-and-criminal-procedure/vt-st-tit-13-sect-1026/" },
      { citation: "D.C. Code § 22-1321", jurisdiction: "DC", url: "https://code.dccouncil.gov/us/dc/council/code/sections/22-1321" },
      { citation: "Wyo. Stat. § 6-6-102", jurisdiction: "WY", url: "https://www.wyoleg.gov/statutes/compress/title06.pdf" },
      { citation: "Alaska Stat. § 11.61.110", jurisdiction: "AK", url: "https://law.onecle.com/alaska/title-11/11.61.110.html" },
      { citation: "N.M. Stat. Ann. § 30-20-1", jurisdiction: "NM", url: "https://codes.findlaw.com/nm/chapter-30-criminal-offenses/nm-st-sect-30-20-1/" },
      { citation: "33 L.P.R.A. § 5421 (Código Penal art. 241, alteración a la paz)", jurisdiction: "PR", url: "https://www.lexjuris.com/LexLex/Leyes2012/CodigoPenal2012.pdf" }
    ],
    dataConfidence: "high",
    lastVerified: "2026-08",
    notes: "California's disorderly conduct statute is a genuinely broad omnibus provision folding in lewd conduct, prostitution/solicitation, begging, loitering near restrooms, public intoxication (with a mandatory 72-hour civil hold rather than jail), and voyeurism/unlawful recording, all under one statute. Fresh Tier 2 sourcing project (2026-08): all 10 anchor states (CA, NY, FL, VA, OH, IL, GA, NC, NJ, AZ) plus expansion to the remaining 41 jurisdictions is ongoing.Like trespass, New York classifies disorderly conduct as a VIOLATION rather than a misdemeanor, its lightest classification tier, covering fighting, unreasonable noise, obstructing traffic, and refusing a dispersal order among other paths. Florida uses old-fashioned, broadly worded 'corrupts the public morals' language rather than an enumerated list of prohibited acts. Virginia's statute exempts elementary and secondary students from prosecution for conduct at school or school events, a carve-out not seen in most other states' disorderly conduct laws. Ohio's base tier is a minor misdemeanor, the lightest classification in the entire state offense structure, one notch below even a fourth degree misdemeanor. Illinois builds its disorderly conduct statute almost entirely around false reports (fire alarms, bomb threats, 911 calls, child-abuse reports) rather than the fighting/noise/public-alarm test most other states use as the base offense. Georgia includes a distinctive standalone path criminalizing obscene or profane language directed at a child under 14, in person or by phone. North Carolina grades funeral/memorial-service disruption on its own steep separate ladder, escalating from misdemeanor to Class H felony by offense count, far harsher than the flat misdemeanor covering every other disorderly-conduct path. New Jersey's statute is a single flat petty disorderly persons offense, the state's lowest criminal classification, with an unusually broad definition of 'public' expressly including apartment buildings and neighborhoods. Arizona makes reckless display or discharge of a deadly weapon during disorderly conduct its own standalone Class 6 felony, distinct from every other form of the offense. Texas lists eleven distinct prohibited acts including creating noxious odors by chemical means and several firearm-specific paths folded into the same statute. Pennsylvania's felony-adjacent misdemeanor tier ties specifically to intent to cause substantial harm or persistence after a warning, not to any objective severity measure. Michigan's disorderly-persons statute is a sprawling omnibus that folds in window peeping, vagrancy, begging, and even baseline family nonsupport as the same misdemeanor offense. Washington adds a distinctive, specifically measured funeral-protest provision, conduct within 500 feet of a funeral or burial that adversely affects the event. Massachusetts's first offense is fine-only, capped at $150, with jail time only available on a subsequent offense. Tennessee's version is a narrow, flat Class C misdemeanor covering fighting, dispersal-order refusal, hazardous conditions, and unreasonable noise. Indiana has two specific standalone felony enhancements: disrupting airport security, and conduct within 500 feet of a funeral that adversely affects the event. Missouri grades purely by offense count, shifting to a flat $1,000-$5,000 fine on a third conviction rather than escalating toward incarceration. Maryland includes a peculiar county-specific sixth path banning overnight beach bonfires in Worcester County alone, a hyper-local provision. Wisconsin explicitly exempts lawful firearm and knife possession from this statute absent other evidence of criminal intent, a specific legislative carve-out. Colorado grades each of its five listed paths on its own separate tier, from petty offense up to Class 1 misdemeanor for firearm discharge. Minnesota's lawful-assembly-disruption element has already been held unconstitutional by a court, a notable legal-history finding. South Carolina caps this offense at an unusually low $100 fine or 30 days, among the lightest maximums surveyed in this project. Alabama expressly protects a visibly holstered, legally carried firearm from being treated as disorderly conduct on its own. Louisiana has a genuinely distinctive set of funeral-protection provisions carrying their own elevated penalty above the flat base tier. Kentucky separately criminalizes creating any hazardous or physically offensive condition serving no legitimate purpose, a broad open-ended catch-all. Oregon separately criminalizes initiating a false emergency report and elevates the penalty within 200 feet of a funeral service. Connecticut folds a peeping-tom-style covert-observation offense directly into its general disorderly conduct statute. Utah has a distinctive graduated-warning structure, starting at a mere infraction and escalating one full step per repeat violation within 5 years. Nevada's version is titled breach of the peace and is a single flat misdemeanor with no graded tiers at all. Iowa criminalizes flag desecration only when done to incite trespass or assault, a narrow incitement-based test. Arkansas separately lists public exposure and damaging patriotic or religious symbols as their own qualifying paths. Mississippi's statute is built almost entirely around refusing a specific enumerated law enforcement order during a breach-of-peace situation. Kansas is unusually narrow, built around only three paths, with fighting words defined using the precise constitutional standard. Nebraska's statute is unusually terse, a single flat misdemeanor built around one general standard rather than an enumerated list. Idaho has a standalone subsection specifically protecting funeral services from malicious disturbance. West Virginia applies only to an enumerated list of place types and requires an officer's request to stop before an offense occurs. Hawaii's identical conduct is only a non-criminal violation by default, becoming a petty misdemeanor only with intent or persistence. New Hampshire's identical conduct is only a violation by default, escalating to a misdemeanor only if it continues after a request to stop. Maine's original disorderly conduct statute was fully repealed in 2007 and replaced with this section, which separately covers funeral disruption. Montana caps most conduct at a minimal $100/10-day penalty but carves out a tenfold-harsher tier for false explosion warnings. Rhode Island folds a standalone voyeurism path, looking into a bathroom or bedroom for a lascivious purpose, into this same statute. Delaware's disorderly conduct statute folds interference with a school bus into the same unclassified-misdemeanor section as fighting and noise. North Dakota's disorderly conduct statute covers surveillance-camera window-peeping, with a built-in seven-day cure period after police notice. Vermont's disorderly conduct statute is a standalone provision separate from its harassment and stalking statutes. DC's disorderly conduct statute is unusually granular, seven separately lettered subsections covering everything from funeral disruption to nighttime noise, under one flat misdemeanor penalty. Wyoming has no statute literally titled disorderly conduct, using breach of the peace as the closest equivalent instead. Alaska's version reaches an unusually broad seventh path, intentionally exposing the buttocks or anus with reckless disregard for its offensive effect, alongside the more typical noise and fighting provisions. New Mexico's version separately criminalizes maliciously touching an occupied house to threaten its occupants, a path not seen framed this way in other states surveyed. Puerto Rico layers a distinctive two-tier mandatory fine schedule on top of its misdemeanor classification, a higher fine for committing the offense inside a government building than at a private business.",
  },
  // ── Drug Distribution / Trafficking / School Zone ─────────────────────────
  {
    chargePattern: /^(?!.*use.of.(?:a.)?firearm).*(?:drug.traffick|distribution.of.controlled.substance|drug.distribution|drug.offense.*school|school.zone|possession.with.intent.to.distribute|manufacturing.controlled|maintaining.drug.house|promoting.a.detrimental.drug|drug.paraphernalia|criminal.sale.of.a.controlled.substance|unlawful.manufacture.of.methamphetamine|operating.as.a.major.trafficker|criminal.nuisance.in.the.first.degree|personal.use.of.cannabis)/i,
    slug: "drug-distribution",
    plainSummary: "Drug distribution and trafficking charges mean the prosecutor believes you were selling, delivering, or moving controlled substances, not just using them. Simple possession of marijuana or cannabis without a prescription in states that still criminalize it is a lesser but related charge. A school zone enhancement adds extra penalties if the drug activity occurred within a set distance of a school. Prosecution must prove you intended to distribute, not just that you personally used the substance.",
    keyTerms: [
      {
        term: "Distribution vs. Possession",
        plainMeaning: "Distribution means you were selling or handing drugs to others; possession means you had them for your own use. Prosecutors use quantity, packaging, scales, and cash to argue distribution.",
        example: "Having 20 individual baggies of cocaine suggests distribution; having one baggie suggests personal use"
      },
      {
        term: "Drug Trafficking",
        plainMeaning: "A more serious charge than distribution; it's typically tied to larger quantities or crossing state or international lines",
        example: "Being caught moving a large quantity of drugs across state lines triggers federal trafficking charges"
      },
      {
        term: "School Zone Enhancement",
        plainMeaning: "Many states automatically increase the penalty if the drug offense happened within 1,000 feet of a school, park, or playground",
        example: "Selling drugs in a car parked on a street near an elementary school, even on a weekend when school is not in session"
      }
    ],
    degreeContext: "Simple cannabis possession in a state that still criminalizes it is often a misdemeanor. Distribution of any controlled substance is typically a felony, with sentences ranging from 2–5 years for small amounts up to mandatory minimums of 10–20 years for large-scale trafficking. School zone enhancements often double the potential sentence."
  },
  // ── Weapons Charges ───────────────────────────────────────────────────────
  {
    chargePattern: /unlawful.carrying.of.weapon|discharge.of.firearm|use.of.(?:a.)?firearm|felon.in.possession|felon.*possess.*(?:firearm|weapon)|possession.of.(?:stolen.)?firearm|prohibited.person.*(?:firearm|weapon)|possession.of.prohibited.weapon/i,
    slug: "weapons-charges",
    plainSummary: "Weapons charges mean you are accused of illegally possessing, carrying, using, or firing a firearm or other weapon. These charges arise from having a weapon when you are legally barred from doing so (such as a prior felony conviction), carrying one without the required permit, firing one in a prohibited area, or using one during another crime. Most weapons charges are felonies and carry serious mandatory sentences.",
    keyTerms: [
      {
        term: "Prohibited Person",
        plainMeaning: "Someone legally barred from owning or possessing firearms, most commonly because of a prior felony conviction or certain domestic violence convictions",
        example: "If you have any prior felony conviction, federal law makes it a crime for you to touch a firearm, even briefly"
      },
      {
        term: "Constructive Possession",
        plainMeaning: "You don't have to be physically holding a weapon to 'possess' it. Having access and control is enough",
        example: "A gun found in a car you were driving or in a home you share with others can still lead to a possession charge"
      },
      {
        term: "Enhancement",
        plainMeaning: "Using or carrying a firearm during another crime automatically increases the sentence for that underlying crime",
        example: "Committing a robbery while armed adds mandatory years to the robbery sentence on top of any weapons charge"
      }
    ],
    degreeContext: "Unlawful carrying or discharge in a city is typically a felony carrying 1–5 years. A felon in possession of a firearm is a federal felony with a mandatory minimum of up to 15 years for repeat offenders (Armed Career Criminal Act). Using a firearm during a crime of violence triggers federal mandatory minimums of 5-10 years consecutive, meaning served after, not instead of, the underlying sentence.",
    sources: [
      { citation: "Cal. Penal Code § 29800", jurisdiction: "CA", url: "https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=PEN&sectionNum=29800." },
      { citation: "N.Y. Penal Law § 265.02", jurisdiction: "NY", url: "https://www.nysenate.gov/legislation/laws/PEN/265.02" },
      { citation: "Fla. Stat. § 790.23", jurisdiction: "FL", url: "https://www.flsenate.gov/Laws/Statutes/2024/790.23" },
      { citation: "Va. Code Ann. § 18.2-308.2", jurisdiction: "VA", url: "https://law.lis.virginia.gov/vacode/18.2-308.2/" },
      { citation: "Ohio Rev. Code § 2923.13", jurisdiction: "OH", url: "https://codes.ohio.gov/ohio-revised-code/section-2923.13" },
      { citation: "720 ILCS 5/24-1.1", jurisdiction: "IL", url: "https://codes.findlaw.com/il/chapter-720-criminal-offenses/il-st-sect-720-5-24-1-1/" },
      { citation: "O.C.G.A. § 16-11-131", jurisdiction: "GA", url: "https://codes.findlaw.com/ga/title-16-crimes-and-offenses/ga-code-sect-16-11-131/" },
      { citation: "N.C. Gen. Stat. § 14-415.1", jurisdiction: "NC", url: "https://www.ncleg.gov/EnactedLegislation/Statutes/HTML/BySection/Chapter_14/GS_14-415.1.html" },
      { citation: "N.J.S.A. 2C:39-7", jurisdiction: "NJ", url: "https://codes.findlaw.com/nj/title-2c-the-new-jersey-code-of-criminal-justice/nj-st-sect-2c-39-7/" },
      { citation: "A.R.S. § 13-3102 (misconduct involving weapons)", jurisdiction: "AZ", url: "https://codes.findlaw.com/az/title-13-criminal-code/az-rev-st-sect-13-3102/" },
      { citation: "Tex. Penal Code § 46.04", jurisdiction: "TX", url: "https://codes.findlaw.com/tx/penal-code/penal-sect-46-04/" },
      { citation: "18 Pa.C.S. § 6105", jurisdiction: "PA", url: "https://law.onecle.com/pennsylvania/title-18/6105.html" },
      { citation: "MCL § 750.224f", jurisdiction: "MI", url: "https://law.onecle.com/michigan/chapter-750/750.224f.html" },
      { citation: "RCW 9.41.040", jurisdiction: "WA", url: "https://app.leg.wa.gov/rcw/default.aspx?cite=9.41.040" },
      { citation: "M.G.L. c. 269, § 10(a)", jurisdiction: "MA", url: "https://malegislature.gov/Laws/GeneralLaws/PartIV/TitleI/Chapter269/Section10" },
      { citation: "Tenn. Code Ann. § 39-17-1307", jurisdiction: "TN", url: "https://codes.findlaw.com/tn/title-39-criminal-offenses/tn-code-sect-39-17-1307/" },
      { citation: "Ind. Code § 35-47-4-5", jurisdiction: "IN", url: "https://codes.findlaw.com/in/title-35-criminal-law-and-procedure/in-code-sect-35-47-4-5/" },
      { citation: "Mo. Rev. Stat. § 571.070", jurisdiction: "MO", url: "https://revisor.mo.gov/main/OneSection.aspx?section=571.070" },
      { citation: "Md. Code, Pub. Safety § 5-133", jurisdiction: "MD", url: "https://mgaleg.maryland.gov/mgawebsite/Laws/StatuteText?article=gps&section=5-133&enactments=false" },
      { citation: "Wis. Stat. § 941.29", jurisdiction: "WI", url: "https://docs.legis.wisconsin.gov/document/statutes/941.29" },
      { citation: "C.R.S. § 18-12-108", jurisdiction: "CO", url: "https://codes.findlaw.com/co/title-18-criminal-code/co-rev-st-sect-18-12-108/" },
      { citation: "Minn. Stat. § 624.713", jurisdiction: "MN", url: "https://www.revisor.mn.gov/statutes/cite/624.713" },
      { citation: "S.C. Code Ann. § 16-23-20", jurisdiction: "SC", url: "https://www.scstatehouse.gov/code/t16c023.php" },
      { citation: "Ala. Code § 13A-11-72", jurisdiction: "AL", url: "https://law.onecle.com/alabama/title-13a/13A-11-72.html" },
      { citation: "La. Rev. Stat. § 14:95", jurisdiction: "LA", url: "https://codes.findlaw.com/la/revised-statutes/la-rev-stat-tit-14-sect-95/" },
      { citation: "Ky. Rev. Stat. Ann. § 527.020", jurisdiction: "KY", url: "https://codes.findlaw.com/ky/title-l-kentucky-penal-code/ky-rev-st-sect-527-020.html" },
      { citation: "Or. Rev. Stat. § 166.270", jurisdiction: "OR", url: "https://www.oregonlegislature.gov/bills_laws/ors/ors166.html" },
      { citation: "Conn. Gen. Stat. § 53a-217 (criminal possession of a firearm)", jurisdiction: "CT", url: "https://codes.findlaw.com/ct/title-53a-penal-code/ct-gen-st-sect-53a-217.html" },
      { citation: "Utah Code Ann. § 76-10-503", jurisdiction: "UT", url: "https://codes.findlaw.com/ut/title-76-utah-criminal-code/ut-code-sect-76-10-503.html" },
      { citation: "Nev. Rev. Stat. § 202.360", jurisdiction: "NV", url: "https://www.leg.state.nv.us/nrs/NRS-202.html" },
      { citation: "Iowa Code § 724.26", jurisdiction: "IA", url: "https://www.legis.iowa.gov/docs/code/724.26.pdf" },
      { citation: "Ark. Code Ann. § 5-73-103", jurisdiction: "AR", url: "https://codes.findlaw.com/ar/title-5-criminal-offenses/ar-code-sect-5-73-103/" },
      { citation: "Miss. Code Ann. § 97-37-1", jurisdiction: "MS", url: "https://codes.findlaw.com/ms/title-97-crimes/ms-code-sect-97-37-1/" },
      { citation: "Kan. Stat. Ann. § 21-6304", jurisdiction: "KS", url: "https://www.ksrevisor.gov/statutes/chapters/ch21/021_063_0004.html" },
      { citation: "Neb. Rev. Stat. § 28-1206", jurisdiction: "NE", url: "https://nebraskalegislature.gov/laws/statutes.php?statute=28-1206" },
      { citation: "Idaho Code § 18-3316", jurisdiction: "ID", url: "https://legislature.idaho.gov/statutesrules/idstat/Title18/T18CH33/SECT18-3316/" },
      { citation: "W. Va. Code § 61-7-7", jurisdiction: "WV", url: "https://code.wvlegislature.gov/61-7-7/" },
      { citation: "Haw. Rev. Stat. § 134-7", jurisdiction: "HI", url: "https://law.onecle.com/hawaii/title-10/134-7.html" },
      { citation: "N.H. Rev. Stat. Ann. § 159:3", jurisdiction: "NH", url: "https://gc.nh.gov/rsa/html/LXII/159/159-3.htm" },
      { citation: "15 M.R.S. § 393", jurisdiction: "ME", url: "https://legislature.maine.gov/statutes/15/title15sec393.html" },
      { citation: "Mont. Code Ann. § 45-8-313", jurisdiction: "MT", url: "https://mca.legmt.gov/bills/mca/title_0450/chapter_0080/part_0030/section_0130/0450-0080-0030-0130.html" },
      { citation: "R.I. Gen. Laws § 11-47-5", jurisdiction: "RI", url: "http://webserver.rilegislature.gov/Statutes/TITLE11/11-47/11-47-5.HTM" },
      { citation: "11 Del. C. § 1447", jurisdiction: "DE", url: "https://codes.findlaw.com/de/title-11-crimes-and-criminal-procedure/de-code-sect-11-1447/" },
      { citation: "N.D. Cent. Code § 62.1-02-01", jurisdiction: "ND", url: "https://www.ndlegis.gov/cencode/t62-1c02.pdf" },
      { citation: "13 V.S.A. § 4003", jurisdiction: "VT", url: "https://codes.findlaw.com/vt/title-13-crimes-and-criminal-procedure/vt-st-tit-13-sect-4003/" },
      { citation: "D.C. Code § 22-4503", jurisdiction: "DC", url: "https://code.dccouncil.gov/us/dc/council/code/sections/22-4503" },
      { citation: "Wyo. Stat. § 6-8-102", jurisdiction: "WY", url: "https://www.wyoleg.gov/statutes/compress/title06.pdf" },
      { citation: "Alaska Stat. § 11.61.200 (misconduct involving weapons in the third degree)", jurisdiction: "AK", url: "https://law.onecle.com/alaska/title-11/11.61.200.html" },
      { citation: "N.M. Stat. Ann. § 30-7-16", jurisdiction: "NM", url: "https://codes.findlaw.com/nm/chapter-30-criminal-offenses/nm-st-sect-30-7-16/" },
      { citation: "Ley de Armas de Puerto Rico (Ley Núm. 168-2019), arts. cross-referenced at Código Penal art. 73(c)", jurisdiction: "PR", url: "https://www.lexjuris.com/LexLex/Leyes2012/CodigoPenal2012.pdf" }
    ],
    dataConfidence: "high",
    lastVerified: "2026-08",
    notes: "California's prohibited-person firearm statute (§ 29800) covers anyone with any prior felony conviction, specified misdemeanors, narcotics addiction, or a known outstanding warrant for a qualifying offense, and extends to minors certified as adults. Fresh Tier 2 sourcing project (2026-08): all 10 anchor states (CA, NY, FL, VA, OH, IL, GA, NC, NJ, AZ) plus expansion to the remaining 41 jurisdictions is ongoing.New York's third-degree weapon possession statute covers a genuinely broad list of separate paths (prior-conviction elevation, explosives/silencers/machine guns, defaced or disguised firearms, possessing three or more firearms, assault weapons, or an unloaded firearm during specified felonies) rather than one simple prohibited-person test. Florida elevates felon-in-possession from a second to a first degree felony specifically upon a prior gang-related enhancement, a narrower escalation trigger than a generic prior-violent-felony test. Virginia attaches mandatory minimum sentences on top of its Class 6 felony base, 5 years for a prior violent felony, 2 years for any other felony within the past 10 years, both running consecutively. Ohio's disability-based weapons ban reaches people merely INDICTED for a qualifying felony, not just those convicted, one of the broader triggers among states surveyed. Illinois punishes the identical conduct far more severely when committed while actually incarcerated (Class X felony for a firearm, up to a 12-50 year mandatory minimum for a machine gun) than when committed by a non-incarcerated felon (Class 3 felony first offense). Georgia adds a mandatory 5-year floor, layered on top of the ordinary range, specifically when the underlying felony was itself a defined 'forcible felony.' North Carolina escalates through four separate degrees keyed to the manner of use during another crime committed while possessing the firearm, from mere possession up through discharge. New Jersey treats an active domestic-violence firearm-seizure order or Extreme Risk Protective Order as its own independent disqualifying category, even without a criminal conviction. Arizona folds prohibited-possessor weapons offenses into a single broad misconduct statute and criminalizes selling to a known prohibited possessor under the same section. Texas uses a time-based rather than flat ban: a felon is barred from possessing a firearm anywhere for 5 years after release, but only outside their own residence after that window. Pennsylvania treats an active protection-from-abuse order as its own disqualifying category, with a distinct lower-grade misdemeanor specifically for failing to relinquish a firearm under one. Michigan uses a time-based rather than flat ban: a felon is barred for only 3 years after completing their entire sentence, or 5 years for specified violent/drug/firearm felonies, which also require formal rights restoration. Washington splits this into two degrees by the severity of the disqualifying history, with second degree sweeping broadly enough to include being on pretrial release for a serious offense. Massachusetts frames this around possession WITHOUT a valid license generally rather than naming felon-in-possession specifically, with an 18-month mandatory minimum that cannot be reduced, suspended, or made eligible for early release. Tennessee grades by the severity of the underlying prior conviction, a prior violent felony is a Class B felony while a general felon-in-possession offense is only a Class E felony. Indiana requires the prior conviction to fall within an unusually long, specifically enumerated list of 32 categories of 'serious violent felony' rather than any felony at all. Missouri's disqualifying-status list reaches beyond felony convictions to include being a fugitive from justice or habitually intoxicated or drugged. Maryland attaches a mandatory, non-suspendable 5-to-15-year floor specifically when the disqualification stems from a prior violent-crime conviction. Wisconsin treats being subject to a stalking or harassment firearms-prohibition order, or a domestic abuse injunction, as independently disqualifying without requiring an actual conviction. Colorado enumerates 56 specifically named felonies that trigger the prohibition regardless of the standard felony definition, and bars probation entirely if the firearm was used or threatened in another crime. Minnesota includes being in a pretrial diversion program for a violent crime as its own disqualifying category, and expressly clarifies that lawful cannabis use alone doesn't disqualify someone. South Carolina's primary weapons statute is location-based, barring carry into an enumerated list of specific places, rather than a general unlicensed-carry offense. Alabama's disqualifying-persons framework centers on felony convictions, addiction/habitual drunkenness, and mental-health commitment. Louisiana layers a distinct armed-during-a-crime mandatory minimum, 5-10 years hard labor, on top of whatever the underlying crime already carries. Kentucky jumps straight from a Class A misdemeanor to a Class D felony specifically when the defendant has a prior felony conviction involving a deadly weapon. Oregon's felon-in-possession bar self-expires 15 years after discharge for a person with only one qualifying prior felony. Connecticut pairs the felony charge with a mandatory 2-year-and-1-day non-suspendable minimum and a non-reducible $5,000 fine component. Utah splits disqualified persons into two categories with genuinely different felony penalties for identical possession conduct. Nevada's official statute page truncates before this section; the citation is confirmed via table of contents but exact penalty text was not independently fetched this pass. Iowa's mandatory-minimum ladder climbs from 2 to 10 years by offense count, with earned time barred from reducing any mandatory-minimum portion. Arkansas reaches its top felony tier for a prior violent felony or committing another crime with the firearm. Mississippi's repeat-offense ladder jumps to 1-5 years on a third conviction, and 1-10 years with any prior felony. Kansas grades the disqualification lookback period itself by the prior conviction's severity, from 3 months to 8 years. Nebraska's felony-firearm penalty doubles from Class ID to Class IB on any second offense, a steep single-repeat escalation. Idaho keeps a single flat felony tier with no offense-count ladder, and expressly restores eligibility once rights are formally restored. West Virginia's default felon-in-possession penalty is only a misdemeanor, with felony status reserved for a narrower violent/drug-felon subset. Hawaii bars possession by anyone under 25 with a qualifying juvenile felony adjudication, an age-limited trigger. New Hampshire independently criminalizes a felon merely completing and signing a firearm purchase application, even if the sale never happens. Maine codifies this in its criminal procedure title rather than the general penal code, with a 5-year restoration path through the Governor's office. Montana's bar applies only to felons with an added weapon-use sentence enhancement or a registry requirement, not felons generally. Rhode Island's disqualifying list reaches specific misdemeanors like simple assault and cyberstalking, with a 2-year mandatory minimum. Delaware's felony-weapon enhancement attaches to possessing a deadly weapon during ANY felony, not just violent ones, reaching a flat class B felony. North Dakota scales its firearm-disqualification period itself, 10 years for violent felonies versus 5 for other predicates, rather than just the violation penalty. Vermont's core weapons offense turns on intent to injure rather than the actor's prohibited status, escalating to a felony specifically when multiple people are targeted. DC's felon-in-possession statute independently bars anyone convicted of an intrafamily offense or stalking within the past 5 years, with mandatory minimums that cannot be suspended. Wyoming grades felon-in-possession by the nature of the prior conviction, a felony for a violent prior, a misdemeanor otherwise, rather than a flat ban. Alaska folds felon-in-possession into a broader third-degree weapons statute covering altered serial numbers and domestic-violence-context possession alike. New Mexico's 'serious violent felon' path carries a mandatory 6-year floor on top of the same third degree felony classification used for an ordinary felon-in-possession conviction. Puerto Rico's weapons offenses live entirely in a dedicated special law outside the Código Penal, though the penal code's own habitual-offender provision cross-references specific weapons-law articles as qualifying predicate felonies for its harshest 99-year repeat-offender tier.",
  },
  // ── Sexual Assault (generic / criminal sexual assault) ────────────────────
  {
    chargePattern: /^(?:aggravated.)?(?:criminal.)?sexual.(?:assault|abuse)(?:.*(?:first|second|third).degree)?$|attempted.sexual.(?:assault|abuse)/i,
    slug: "sexual-assault",
    plainSummary: "Sexual assault means you are accused of non-consensual sexual contact or penetration with another person. The prosecutor must prove the act occurred and that the victim did not or could not legally consent. 'Criminal sexual assault' and 'criminal sexual abuse' are formal names used in some states for the same category of offense. These charges are prosecuted as serious felonies.",
    keyTerms: [
      {
        term: "Consent",
        plainMeaning: "A clear, voluntary, ongoing agreement to engage in sexual activity. Someone who is unconscious, severely intoxicated, or under a certain age cannot legally consent",
        example: "A person who said 'yes' earlier in the evening cannot be assumed to have consented to all subsequent activity"
      },
      {
        term: "Criminal Sexual Abuse",
        plainMeaning: "In states that use this term, it typically covers unwanted sexual contact that falls short of penetration, such as touching, groping, or fondling",
        example: "Grabbing someone in a sexual way without their consent when no penetration occurred"
      },
      {
        term: "Attempted",
        plainMeaning: "Taking a substantial step toward committing sexual assault even if the act was interrupted or not completed",
        example: "Physically restraining someone and attempting to remove their clothing before being stopped"
      }
    ],
    degreeContext: "Sexual assault is universally a felony. Depending on the state and degree, sentences range from 3–5 years for lower-level offenses to 20+ years or life for aggravated forms. Many convictions also require lifetime sex offender registration, which carries significant restrictions on where you can live and work.",
    sources: [
      { citation: "Cal. Penal Code § 243.4", jurisdiction: "CA", url: "https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=PEN&sectionNum=243.4." },
      { citation: "N.Y. Penal Law § 130.65", jurisdiction: "NY", url: "https://www.nysenate.gov/legislation/laws/PEN/130.65" },
      { citation: "Fla. Stat. § 794.011 (sexual battery)", jurisdiction: "FL", url: "https://www.flsenate.gov/Laws/Statutes/2024/794.011" },
      { citation: "Va. Code Ann. § 18.2-67.3 (aggravated sexual battery)", jurisdiction: "VA", url: "https://law.lis.virginia.gov/vacode/18.2-67.3/" },
      { citation: "Ohio Rev. Code § 2907.03 (sexual battery)", jurisdiction: "OH", url: "https://codes.ohio.gov/ohio-revised-code/section-2907.03" },
      { citation: "720 ILCS 5/11-1.20", jurisdiction: "IL", url: "https://codes.findlaw.com/il/chapter-720-criminal-offenses/il-st-sect-720-5-11-1-20/" },
      { citation: "O.C.G.A. § 16-6-22.1 (sexual battery)", jurisdiction: "GA", url: "https://codes.findlaw.com/ga/title-16-crimes-and-offenses/ga-code-sect-16-6-22-1/" },
      { citation: "N.C. Gen. Stat. § 14-27.33 (sexual battery)", jurisdiction: "NC", url: "https://www.ncleg.gov/EnactedLegislation/Statutes/HTML/BySection/Chapter_14/GS_14-27.33.html" },
      { citation: "N.J.S.A. 2C:14-2", jurisdiction: "NJ", url: "https://codes.findlaw.com/nj/title-2c-the-new-jersey-code-of-criminal-justice/nj-st-sect-2c-14-2/" },
      { citation: "A.R.S. § 13-1406", jurisdiction: "AZ", url: "https://codes.findlaw.com/az/title-13-criminal-code/az-rev-st-sect-13-1406/" },
      { citation: "Tex. Penal Code § 22.011", jurisdiction: "TX", url: "https://codes.findlaw.com/tx/penal-code/penal-sect-22-011/" },
      { citation: "18 Pa.C.S. § 3124.1", jurisdiction: "PA", url: "https://law.onecle.com/pennsylvania/title-18/3124.1.html" },
      { citation: "MCL § 750.520e (criminal sexual conduct, 4th degree)", jurisdiction: "MI", url: "https://law.onecle.com/michigan/chapter-750/750.520e.html" },
      { citation: "RCW 9A.44.100 (indecent liberties)", jurisdiction: "WA", url: "https://app.leg.wa.gov/rcw/default.aspx?cite=9A.44.100" },
      { citation: "M.G.L. c. 265, § 13H (indecent assault and battery)", jurisdiction: "MA", url: "https://malegislature.gov/Laws/GeneralLaws/PartIV/TitleI/Chapter265/Section13H" },
      { citation: "Tenn. Code Ann. § 39-13-505 (sexual battery)", jurisdiction: "TN", url: "https://codes.findlaw.com/tn/title-39-criminal-offenses/tn-code-sect-39-13-505/" },
      { citation: "Ind. Code § 35-42-4-8 (sexual battery)", jurisdiction: "IN", url: "https://codes.findlaw.com/in/title-35-criminal-law-and-procedure/in-code-sect-35-42-4-8/" },
      { citation: "Mo. Rev. Stat. § 566.031 (rape in the second degree)", jurisdiction: "MO", url: "https://revisor.mo.gov/main/OneSection.aspx?section=566.031" },
      { citation: "Md. Code, Crim. Law § 3-307 (sexual offense, third degree)", jurisdiction: "MD", url: "https://codes.findlaw.com/md/criminal-law/md-code-crim-law-sect-3-307/" },
      { citation: "Wis. Stat. § 940.225 (fourth degree)", jurisdiction: "WI", url: "https://docs.legis.wisconsin.gov/document/statutes/940.225" },
      { citation: "C.R.S. § 18-3-402", jurisdiction: "CO", url: "https://codes.findlaw.com/co/title-18-criminal-code/co-rev-st-sect-18-3-402/" },
      { citation: "Minn. Stat. § 609.3451 (fifth degree)", jurisdiction: "MN", url: "https://www.revisor.mn.gov/statutes/cite/609.3451" },
      { citation: "S.C. Code Ann. § 16-3-654 (criminal sexual conduct, third degree)", jurisdiction: "SC", url: "https://www.scstatehouse.gov/code/t16c003.php" },
      { citation: "Ala. Code § 13A-6-67 (sexual abuse, second degree)", jurisdiction: "AL", url: "https://law.onecle.com/alabama/title-13a/13A-6-67.html" },
      { citation: "La. Rev. Stat. § 14:43.1 (sexual battery)", jurisdiction: "LA", url: "https://codes.findlaw.com/la/revised-statutes/la-rev-stat-tit-14-sect-43-1/" },
      { citation: "Ky. Rev. Stat. Ann. § 510.120 (sexual abuse, second degree)", jurisdiction: "KY", url: "https://codes.findlaw.com/ky/title-l-kentucky-penal-code/ky-rev-st-sect-510-120.html" },
      { citation: "Or. Rev. Stat. § 163.415 (sexual abuse, third degree)", jurisdiction: "OR", url: "https://www.oregonlegislature.gov/bills_laws/ors/ors163.html" },
      { citation: "Conn. Gen. Stat. § 53a-73a (sexual assault, fourth degree)", jurisdiction: "CT", url: "https://codes.findlaw.com/ct/title-53a-penal-code/ct-gen-st-sect-53a-73a.html" },
      { citation: "Utah Code Ann. § 76-5-404 (forcible sexual abuse)", jurisdiction: "UT", url: "https://codes.findlaw.com/ut/title-76-utah-criminal-code/ut-code-sect-76-5-404.html" },
      { citation: "Nev. Rev. Stat. § 201.210 (open or gross lewdness)", jurisdiction: "NV", url: "https://www.leg.state.nv.us/nrs/NRS-201.html" },
      { citation: "Iowa Code § 709.4 (sexual abuse, third degree)", jurisdiction: "IA", url: "https://www.legis.iowa.gov/docs/code/709.4.pdf" },
      { citation: "Ark. Code Ann. § 5-14-127 (sexual assault, fourth degree)", jurisdiction: "AR", url: "https://codes.findlaw.com/ar/title-5-criminal-offenses/ar-code-sect-5-14-127/" },
      { citation: "Miss. Code Ann. § 97-3-95 (sexual battery); § 97-3-101 (penalty)", jurisdiction: "MS", url: "https://codes.findlaw.com/ms/title-97-crimes/ms-code-sect-97-3-95/" },
      { citation: "Kan. Stat. Ann. § 21-5505 (sexual battery)", jurisdiction: "KS", url: "https://www.ksrevisor.gov/statutes/chapters/ch21/021_055_0005.html" },
      { citation: "Neb. Rev. Stat. § 28-320 (sexual assault, third degree)", jurisdiction: "NE", url: "https://nebraskalegislature.gov/laws/statutes.php?statute=28-320" },
      { citation: "Idaho Code § 18-1508A (sexual battery of a minor, ages 16-17)", jurisdiction: "ID", url: "https://legislature.idaho.gov/statutesrules/idstat/Title18/T18CH15/SECT18-1508A/" },
      { citation: "W. Va. Code § 61-8B-9 (sexual abuse, third degree)", jurisdiction: "WV", url: "https://code.wvlegislature.gov/61-8B-9/" },
      { citation: "Haw. Rev. Stat. § 707-733 (sexual assault, fourth degree)", jurisdiction: "HI", url: "https://law.onecle.com/hawaii/title-37/707-733.html" },
      { citation: "N.H. Rev. Stat. Ann. § 632-A:4", jurisdiction: "NH", url: "https://gc.nh.gov/rsa/html/LXII/632-A/632-A-4.htm" },
      { citation: "17-A M.R.S. § 255-A", jurisdiction: "ME", url: "https://legislature.maine.gov/statutes/17-A/title17-Asec255-A.html" },
      { citation: "Mont. Code Ann. § 45-5-502", jurisdiction: "MT", url: "https://mca.legmt.gov/bills/mca/title_0450/chapter_0050/part_0050/section_0020/0450-0050-0050-0020.html" },
      { citation: "R.I. Gen. Laws §§ 11-37-6, 11-37-7", jurisdiction: "RI", url: "http://webserver.rilegislature.gov/Statutes/TITLE11/11-37/11-37-7.HTM" },
      { citation: "11 Del. C. § 772", jurisdiction: "DE", url: "https://delcode.delaware.gov/title11/c005/sc02/index.html" },
      { citation: "N.D. Cent. Code § 12.1-20-07", jurisdiction: "ND", url: "https://www.ndlegis.gov/cencode/t12-1c20.pdf" },
      { citation: "13 V.S.A. § 3252", jurisdiction: "VT", url: "https://codes.findlaw.com/vt/title-13-crimes-and-criminal-procedure/vt-st-tit-13-sect-3252/" },
      { citation: "D.C. Code § 22-3002", jurisdiction: "DC", url: "https://code.dccouncil.gov/us/dc/council/code/sections/22-3002" },
      { citation: "Wyo. Stat. §§ 6-2-302 through 6-2-304, penalties § 6-2-306", jurisdiction: "WY", url: "https://www.wyoleg.gov/statutes/compress/title06.pdf" },
      { citation: "Alaska Stat. § 11.41.410", jurisdiction: "AK", url: "https://law.onecle.com/alaska/title-11/11.41.410.html" },
      { citation: "N.M. Stat. Ann. § 30-9-11", jurisdiction: "NM", url: "https://codes.findlaw.com/nm/chapter-30-criminal-offenses/nm-st-sect-30-9-11/" },
      { citation: "33 L.P.R.A. § 5142 (Código Penal art. 130, agresión sexual)", jurisdiction: "PR", url: "https://www.lexjuris.com/LexLex/Leyes2012/CodigoPenal2012.pdf" }
    ],
    dataConfidence: "high",
    lastVerified: "2026-08",
    notes: "California's closest equivalent to generic 'sexual assault' (short of rape) is sexual battery, graded by circumstance (restrained, institutionalized, or deceived-unconscious victim = felony) rather than by numbered degrees, with a lesser 'simple sexual battery' misdemeanor tier absent those aggravating facts. Fresh Tier 2 sourcing project (2026-08): all 10 anchor states (CA, NY, FL, VA, OH, IL, GA, NC, NJ, AZ) plus expansion to the remaining 41 jurisdictions is ongoing.New York does not use the term 'sexual assault' at all, calling its closest equivalent 'sexual abuse'; first degree covers forcible compulsion, a physically helpless victim, or specified young-victim age combinations. Florida is unusually severe at the top: an adult offender against a victim under 12 faces a capital felony, and even a minor offender against the same age victim faces a life felony. Virginia's aggravated sexual battery statute treats every qualifying aggravating circumstance (victim's age, incapacity, force, weapon, family relationship, or professional abuse of trust) identically, one flat felony range regardless of which circumstance applied. Ohio's sexual battery statute lists 14 distinct qualifying circumstances, including abusing positions of authority or professional relationships (teachers, coaches, clergy, medical providers), rather than a short victim-status/force test. Illinois includes two relationship-based paths requiring no force at all: a family member offender against a victim under 18, and a person in a position of trust or authority against a victim 13 to 17. Georgia's base sexual battery is only a misdemeanor of a high and aggravated nature for a first offense against an adult, jumping to a felony for a victim under 16 or any repeat conviction. North Carolina's version stays a flat Class A1 misdemeanor with no felony escalation built into this specific statute at all, unlike most states surveyed. New Jersey calls its top rape-equivalent offense 'aggravated sexual assault' and its lesser tier 'sexual assault,' a genuine naming outlier compared to states that use 'sexual assault' or 'sexual battery' for the lesser offense. Arizona's base offense already carries a mandatory minimum 5.25 years with no suspension, probation, or pardon eligibility, and requires consecutive sentencing for multiple assaults. Texas lists 14 circumstances negating consent, including a detailed authority-figure list (clergy, coaches, hired caregivers) exploiting a dependency relationship. Pennsylvania's statute is a deliberate residual tier, applying only when the more serious rape or involuntary deviate sexual intercourse statutes don't. Michigan uses a numbered criminal sexual conduct system rather than naming offenses assault or battery, with a detailed roster of professional-relationship abuses covered at the fourth-degree tier. Washington's equivalent, indecent liberties, covers sexual contact rather than penetration and lists institutional-authority relationships including health care providers and residential facility staff. Massachusetts's equivalent is a single flat tier for victims 14 and older, with a separate, harsher enhancement for elder or disabled victims that bars filing the case away without a finding. Tennessee's version is a single flat Class E felony covering force, non-consent, incapacity, or fraud, with a specific professional-abuse provision for clergy and healthcare providers. Indiana separately covers touching someone's intimate areas while they are unaware it's happening at all, a non-forcible path distinct from incapacity. Missouri's version is defined unusually simply as intercourse without consent, with no force or incapacity element spelled out within this specific section. Maryland's third-degree sexual offense is a single flat felony tier covering five genuinely distinct circumstances at once, with no internal grading between them. Wisconsin's second-degree tier lists an unusually explicit set of covered institutional relationships, including correctional staff, healthcare workers, and law enforcement officers. Colorado requires courts to formally notify a convicted offender about parental-rights and inheritance consequences for any child conceived from the assault. Minnesota splits sexual contact (gross misdemeanor) from penetration (a separate felony track) within the same base-tier section rather than one shared scale. South Carolina frames its sexual offenses entirely as criminal sexual conduct degrees rather than using the terms rape or sexual assault in the statutory text. Alabama escalates this tier from misdemeanor to felony on a repeat conviction within one year or a 15-plus year age gap, without any change in the underlying act. Louisiana's base tier covers three distinct pathways, non-consensual touching, an age-based path, and a vulnerable-victim path, under one section. Kentucky's tier covers age-gap cases plus correctional and peace-officer position-abuse scenarios under one flat misdemeanor. Oregon's base tier requires only that the victim be incapable of consenting, with no separate nonconsent or age-gap path in this section. Connecticut lists 11 distinct qualifying scenarios in its base tier, including psychotherapist-patient and coach-student contact. Utah's base tier is a genuinely severe second-degree felony rather than a misdemeanor or lower felony class. Nevada's own 'sexual assault' statute is reserved for penetration at a severe life-imprisonment tier; this lewdness statute is the closer lesser-tier analog. Iowa's base tier is already a straight class C felony with no misdemeanor path at all. Arkansas's base tier turns on an age-gap test (offender 20+, victim under 16) rather than force or incapacity. Mississippi gives offenders aged 18-20 a distinctly lighter 5-year ceiling than the 30-year ceiling faced by offenders 21+ for identical conduct. Kansas's base tier is a Class A misdemeanor requiring only that the victim be 16 or older, with force or incapacity separately triggering felony status. Nebraska's base tier stays a flat misdemeanor unless serious personal injury results, which alone triggers felony status. Idaho has no general adult non-rape sexual offense found this pass; the closest analog is age-specific, so this entry is directional. West Virginia's close-in-age defense requires the defendant to be BOTH under 16 AND fewer than four years older than the victim. Hawaii's base tier separately criminalizes voyeurism and fear-inducing indecent exposure within the same misdemeanor section. New Hampshire expressly bars a consent defense for correctional or psychiatric staff engaging supervised individuals. Maine's base tier reaches merely negligent (not knowing) conduct as to consent, a distinctly lower mental-state threshold. Montana's escalation is driven purely by repeat-offense count, from a fine-only first conviction to a 10-year third conviction. Rhode Island's base tier includes a specific close-in-age exception for consensual conduct between two 16-to-20-year-olds. Delaware grades rape through a five-degree system keyed to specific aggravators like injury or a position of trust, not a single unified offense. North Dakota's contact-only sexual assault tier is driven primarily by the actor-victim relationship; custodial authority or guardianship independently triggers felony status. Vermont's harshest sexual assault tier, 3 years to life, covers force, incapacitation, and custodial-relationship paths together, separate from a comparatively lower 20-year ceiling for other under-16 conduct. DC's first degree sexual abuse statute reaches any term of years to life, generally capped at 30 years absent specific statutory circumstances. Wyoming grades its three degrees by the method used to overcome the victim's will rather than by the physical act performed. Alaska's first degree includes a distinct health-care-worker path covering penetration of a patient unaware a sexual act is occurring. New Mexico calls this offense 'criminal sexual penetration' and grades it across five tiers, including an aggravated first degree above its own first degree. Puerto Rico punishes this offense as a single flat fixed 50-year term, among the harshest sexual-assault penalties found in this project, covering eight distinct circumstances under one severity level rather than a graded ladder.",
  },
  // ── Sex Offenses Against Minors ───────────────────────────────────────────
  {
    chargePattern: /child.sexual.abuse|sexual.exploitation.of.minor|statutory.rape|unlawful.sexual.activity.*minor|sexual.penetration.*foreign.object/i,
    slug: "sex-offenses-against-minors",
    plainSummary: "These charges involve alleged sexual conduct with a person under the legal age of consent, or using a minor in sexual material. The defining feature of statutory rape and similar charges is that the victim's age itself makes the act illegal. Even if the minor appeared to agree, the law says a minor cannot legally consent. Sexual exploitation of a minor includes producing, distributing, or possessing images of minors in sexual situations.",
    keyTerms: [
      {
        term: "Age of Consent",
        plainMeaning: "The minimum legal age at which a person can agree to sexual activity. It varies by state, typically between 16 and 18",
        example: "In a state where the age of consent is 17, sexual activity with a 16-year-old is illegal regardless of what the minor said"
      },
      {
        term: "Strict Liability",
        plainMeaning: "In many states, genuinely believing the person was of legal age is not a defense. The act is illegal regardless of your belief",
        example: "Being told by the minor that they were 18 may not protect you from prosecution if they were actually 15"
      },
      {
        term: "Sexual Exploitation",
        plainMeaning: "Any use of a minor in sexually explicit material, including taking photos or video, sharing it, or possessing it, which is a separate federal crime even without physical contact",
        example: "Having explicit images of minors on a device, even if received rather than taken, is a federal felony"
      }
    ],
    degreeContext: "These are among the most serious charges in the criminal system. Sentences typically range from 5–25 years, with life imprisonment possible for the most serious offenses. Federal charges for child exploitation carry mandatory minimums. Nearly all convictions require lifetime sex offender registration. Judges have very limited ability to reduce these sentences."
  },
  // ── Financial Fraud (wire, tax, credit card, computer, RICO, embezzlement) ─
  {
    chargePattern: /credit.card.fraud|wire.fraud|mail.fraud|tax.fraud|insurance.fraud|computer.fraud|money.laundering|rico|racketeering|embezzlement|extortion|misappropriation/i,
    slug: "financial-fraud",
    plainSummary: "These charges accuse you of obtaining money or property through deception, concealment, or threats, or of participating in a broader criminal enterprise. The prosecutor must prove you acted deliberately: that you knew what you were doing was illegal. These offenses are almost always felonies, frequently prosecuted federally, and can carry decades in prison plus financial penalties.",
    keyTerms: [
      {
        term: "Intent to Defraud",
        plainMeaning: "You deliberately deceived someone to cause them financial loss or to gain something you weren't entitled to",
        example: "Filing false tax returns claiming refunds you knew you weren't owed"
      },
      {
        term: "Money Laundering",
        plainMeaning: "Moving illegally obtained money through legitimate-looking transactions to hide where it came from",
        example: "Depositing drug money into a business account in small amounts to make it appear to be normal revenue"
      },
      {
        term: "RICO / Racketeering",
        plainMeaning: "A federal law that allows prosecution of an entire criminal organization and all its members when there is a pattern of criminal activity over time",
        example: "Being part of a group that ran multiple fraud schemes over several years can trigger RICO charges against everyone involved, even if you only participated in one scheme"
      },
      {
        term: "Embezzlement",
        plainMeaning: "Stealing money that was legally entrusted to you in your role as an employee or fiduciary",
        example: "A bookkeeper who transfers company funds to their personal account over several years"
      }
    ],
    degreeContext: "Wire fraud and tax fraud carry federal sentences of up to 20 years per count, and prosecutors often stack multiple counts. RICO convictions can result in 20 years per predicate act plus forfeiture of all proceeds. Embezzlement sentencing tracks the amount stolen: under $10,000 is often a misdemeanor; above $100,000 almost certainly means prison. Financial penalties, restitution, and asset forfeiture accompany almost all convictions in this category.",
    sources: [
      { citation: "Cal. Penal Code § 503 (embezzlement, definition); § 514 (penalty)", jurisdiction: "CA", url: "https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=PEN&sectionNum=514." },
      { citation: "N.Y. Penal Law § 155.05 (definition); § 155.30 (grand larceny 4th degree)", jurisdiction: "NY", url: "https://www.nysenate.gov/legislation/laws/PEN/155.30" },
      { citation: "Fla. Stat. § 817.034 (Florida Communications Fraud Act)", jurisdiction: "FL", url: "https://www.flsenate.gov/Laws/Statutes/2024/817.034" },
      { citation: "Va. Code Ann. § 18.2-111 (embezzlement); §§ 18.2-95, 18.2-96 (penalty)", jurisdiction: "VA", url: "https://law.lis.virginia.gov/vacode/18.2-111/" },
      { citation: "Ohio Rev. Code § 2913.02", jurisdiction: "OH", url: "https://codes.ohio.gov/ohio-revised-code/section-2913.02" },
      { citation: "720 ILCS 5/16-1", jurisdiction: "IL", url: "https://codes.findlaw.com/il/chapter-720-criminal-offenses/il-st-sect-720-5-16-1/" },
      { citation: "O.C.G.A. § 16-8-3 (theft by deception); § 16-8-12 (penalty)", jurisdiction: "GA", url: "https://codes.findlaw.com/ga/title-16-crimes-and-offenses/ga-code-sect-16-8-3/" },
      { citation: "N.C. Gen. Stat. § 14-90 (embezzlement)", jurisdiction: "NC", url: "https://www.ncleg.gov/EnactedLegislation/Statutes/HTML/BySection/Chapter_14/GS_14-90.html" },
      { citation: "N.J.S.A. 2C:20-4 (theft by deception); § 2C:20-2 (grading)", jurisdiction: "NJ", url: "https://codes.findlaw.com/nj/title-2c-the-new-jersey-code-of-criminal-justice/nj-st-sect-2c-20-4/" },
      { citation: "A.R.S. § 13-1802", jurisdiction: "AZ", url: "https://codes.findlaw.com/az/title-13-criminal-code/az-rev-st-sect-13-1802/" },
      { citation: "Tex. Penal Code § 31.03", jurisdiction: "TX", url: "https://codes.findlaw.com/tx/penal-code/penal-sect-31-03/" },
      { citation: "18 Pa.C.S. § 3922 (theft by deception); § 3903 (grading)", jurisdiction: "PA", url: "https://law.onecle.com/pennsylvania/title-18/3922.html" },
      { citation: "MCL § 750.174 (embezzlement)", jurisdiction: "MI", url: "https://law.onecle.com/michigan/chapter-750/750.174.html" },
      { citation: "RCW 9A.56.020 (definition); § 9A.56.030 (grading)", jurisdiction: "WA", url: "https://app.leg.wa.gov/rcw/default.aspx?cite=9A.56.020" },
      { citation: "M.G.L. c. 266, § 30 (larceny)", jurisdiction: "MA", url: "https://malegislature.gov/Laws/GeneralLaws/PartIV/TitleI/Chapter266/Section30" },
      { citation: "Tenn. Code Ann. § 39-14-103 (definition); § 39-14-105 (grading)", jurisdiction: "TN", url: "https://codes.findlaw.com/tn/title-39-criminal-offenses/tn-code-sect-39-14-103/" },
      { citation: "Ind. Code § 35-43-4-2 (theft)", jurisdiction: "IN", url: "https://codes.findlaw.com/in/title-35-criminal-law-and-procedure/in-code-sect-35-43-4-2/" },
      { citation: "Mo. Rev. Stat. § 570.030 (stealing)", jurisdiction: "MO", url: "https://revisor.mo.gov/main/OneSection.aspx?section=570.030" },
      { citation: "Md. Code, Crim. Law § 7-104 (theft)", jurisdiction: "MD", url: "https://codes.findlaw.com/md/criminal-law/md-code-crim-law-sect-7-104/" },
      { citation: "Wis. Stat. § 943.20 (theft)", jurisdiction: "WI", url: "https://docs.legis.wisconsin.gov/document/statutes/943.20" },
      { citation: "C.R.S. § 18-4-401 (theft)", jurisdiction: "CO", url: "https://codes.findlaw.com/co/title-18-criminal-code/co-rev-st-sect-18-4-401/" },
      { citation: "Minn. Stat. § 609.52 (theft)", jurisdiction: "MN", url: "https://www.revisor.mn.gov/statutes/cite/609.52" },
      { citation: "S.C. Code Ann. § 16-13-30 (grand/petit larceny)", jurisdiction: "SC", url: "https://www.scstatehouse.gov/code/t16c013.php" },
      { citation: "Ala. Code §§ 13A-8-2, 13A-8-3, 13A-8-4 (theft of property)", jurisdiction: "AL", url: "https://law.onecle.com/alabama/title-13a/13A-8-3.html" },
      { citation: "La. Rev. Stat. § 14:67 (theft)", jurisdiction: "LA", url: "https://codes.findlaw.com/la/revised-statutes/la-rev-stat-tit-14-sect-67/" },
      { citation: "Ky. Rev. Stat. Ann. § 514.030 (theft by unlawful taking)", jurisdiction: "KY", url: "https://codes.findlaw.com/ky/title-l-kentucky-penal-code/ky-rev-st-sect-514-030.html" },
      { citation: "Or. Rev. Stat. §§ 164.015-164.057 (theft)", jurisdiction: "OR", url: "https://www.oregonlegislature.gov/bills_laws/ors/ors164.html" },
      { citation: "Conn. Gen. Stat. § 53a-119 (larceny); § 53a-125 (fourth degree)", jurisdiction: "CT", url: "https://codes.findlaw.com/ct/title-53a-penal-code/ct-gen-st-sect-53a-119.html" },
      { citation: "Utah Code Ann. § 76-6-404 (theft, definition and grading)", jurisdiction: "UT", url: "https://codes.findlaw.com/ut/title-76-utah-criminal-code/ut-code-sect-76-6-404.html" },
      { citation: "Nev. Rev. Stat. §§ 205.0832, 205.0835 (theft)", jurisdiction: "NV", url: "https://www.leg.state.nv.us/nrs/NRS-205.html" },
      { citation: "Iowa Code § 714.2 (degrees of theft)", jurisdiction: "IA", url: "https://www.legis.iowa.gov/docs/code/714.2.pdf" },
      { citation: "Ark. Code Ann. § 5-36-103 (theft of property)", jurisdiction: "AR", url: "https://codes.findlaw.com/ar/title-5-criminal-offenses/ar-code-sect-5-36-103/" },
      { citation: "Miss. Code Ann. § 97-17-41 (grand larceny)", jurisdiction: "MS", url: "https://codes.findlaw.com/ms/title-97-crimes/ms-code-sect-97-17-41/" },
      { citation: "Kan. Stat. Ann. § 21-5801 (theft)", jurisdiction: "KS", url: "https://www.ksrevisor.gov/statutes/chapters/ch21/021_058_0001.html" },
      { citation: "Neb. Rev. Stat. §§ 28-511 (theft), 28-518 (grading)", jurisdiction: "NE", url: "https://nebraskalegislature.gov/laws/statutes.php?statute=28-518" },
      { citation: "Idaho Code § 18-2403 (theft, definition)", jurisdiction: "ID", url: "https://legislature.idaho.gov/statutesrules/idstat/Title18/T18CH24/SECT18-2403/" },
      { citation: "W. Va. Code § 61-3-13 (grand/petit larceny)", jurisdiction: "WV", url: "https://code.wvlegislature.gov/61-3-13/" },
      { citation: "Haw. Rev. Stat. §§ 708-830, 708-831", jurisdiction: "HI", url: "https://law.onecle.com/hawaii/title-37/708-831.html" },
      { citation: "N.H. Rev. Stat. Ann. §§ 637:1, 637:11", jurisdiction: "NH", url: "https://gc.nh.gov/rsa/html/LXII/637/637-11.htm" },
      { citation: "17-A M.R.S. § 353", jurisdiction: "ME", url: "https://legislature.maine.gov/statutes/17-A/title17-Asec353.html" },
      { citation: "Mont. Code Ann. § 45-6-301 (theft)", jurisdiction: "MT", url: "https://mca.legmt.gov/bills/mca/title_0450/chapter_0060/part_0030/section_0010/0450-0060-0030-0010.html" },
      { citation: "R.I. Gen. Laws §§ 11-41-1, 11-41-5", jurisdiction: "RI", url: "http://webserver.rilegislature.gov/Statutes/TITLE11/11-41/11-41-5.HTM" },
      { citation: "11 Del. C. § 854", jurisdiction: "DE", url: "https://codes.findlaw.com/de/title-11-crimes-and-criminal-procedure/de-code-sect-11-854/" },
      { citation: "N.D. Cent. Code § 12.1-23-11", jurisdiction: "ND", url: "https://www.ndlegis.gov/cencode/t12-1c23.pdf" },
      { citation: "13 V.S.A. § 2002", jurisdiction: "VT", url: "https://codes.findlaw.com/vt/title-13-crimes-and-criminal-procedure/vt-st-tit-13-sect-2002/" },
      { citation: "D.C. Code §§ 22-3221, 22-3222", jurisdiction: "DC", url: "https://code.dccouncil.gov/us/dc/council/code/sections/22-3222" },
      { citation: "Wyo. Stat. § 6-3-901", jurisdiction: "WY", url: "https://www.wyoleg.gov/statutes/compress/title06.pdf" },
      { citation: "Alaska Stat. § 11.46.565 (criminal impersonation in the first degree)", jurisdiction: "AK", url: "https://law.onecle.com/alaska/title-11/11.46.565.html" },
      { citation: "N.M. Stat. Ann. § 30-16-24.1", jurisdiction: "NM", url: "https://codes.findlaw.com/nm/chapter-30-criminal-offenses/nm-st-sect-30-16-24-1/" },
      { citation: "33 L.P.R.A. § 5209 (Código Penal art. 209, apropiación ilegal de identidad)", jurisdiction: "PR", url: "https://www.lexjuris.com/LexLex/Leyes2012/CodigoPenal2012.pdf" }
    ],
    dataConfidence: "high",
    lastVerified: "2026-08",
    notes: "California has no single 'financial fraud' statute; wire fraud, mail fraud, tax fraud, money laundering, and RICO are uniform federal crimes, not state-specific. The state-level component, embezzlement, is punished exactly like theft of the same value, using the same $950 felony/misdemeanor line, except embezzlement of public funds is always a felony regardless of amount. Fresh Tier 2 sourcing project (2026-08): all 10 anchor states (CA, NY, FL, VA, OH, IL, GA, NC, NJ, AZ) plus expansion to the remaining 41 jurisdictions is ongoing.New York has no separate embezzlement or false-pretenses statute; its larceny definition explicitly consolidates trespassory taking, embezzlement, false pretenses, extortion, bad checks, and even wage/deed theft into one unified offense graded by value rather than by fraud method. Florida's closest equivalent is the Communications Fraud Act, an organized-scheme statute graded by aggregate value, with a full one-level reclassification for elderly, minor, or disabled victims. Virginia, like California, treats embezzlement as a legal fiction of larceny outright, with the penalty set entirely by the general larceny-value statutes rather than stated in the embezzlement section itself. Ohio, like New York, fully consolidates deception/threat-based property crimes into one theft statute rather than keeping embezzlement as a separate offense, with enhanced penalties for elderly, disabled, or military victims. Illinois automatically charges theft by deception against a senior or disabled victim as a Class 2 felony regardless of the dollar amount taken, a categorical rather than value-based enhancement. Georgia grades theft by deception on the same general theft value ladder used for all property crimes, with a separate 1-to-15-year enhancement for fiduciary breaches regardless of amount. North Carolina keeps embezzlement as a genuinely separate offense limited to positions of trust, graded on a simple two-tier, single-$100,000-line structure. New Jersey uses a genuinely low $75,000 line for its top second-degree tier, with a distinct, lower $50,000 threshold specifically for fiduciary-breach theft. Arizona fully consolidates theft, embezzlement, AND receiving stolen property into one statute, the most complete three-way consolidation found among any state surveyed. Texas fully consolidates theft, deception, and receiving stolen property (including from a law-enforcement sting) into one statute with a seven-tier value ladder. Pennsylvania uses an unusually low $2,000 line for its third-degree-felony tier, notably lower than most other states' equivalent threshold. Michigan keeps embezzlement as its own dedicated offense limited to agents/employees/trustees, graded on a fine six-tier value ladder up to 20 years. Washington fully consolidates unauthorized-control theft, deception, and misdelivered property into one statute, with a distinctive automatic-felony carve-out for stealing a working search-and-rescue dog. Massachusetts fully consolidates larceny, embezzlement, and false pretenses, with a dramatically lower $250 threshold and harsher penalty specifically for elderly or disabled victims. Tennessee attaches a mandatory minimum 180 days of confinement specifically for a stolen firearm, layered on top of whatever the value-based tier otherwise calls for. Indiana treats a motor vehicle as an automatic felony aggravator regardless of the vehicle's actual dollar value. Missouri uses an unusually specific agricultural/infrastructure value ladder, anhydrous ammonia in bulk containers is a straight Class A felony, its most severe classification. Maryland lets a fifth or subsequent theft under $1,500 be charged as if it were a higher-value offense, treating 4+ priors as itself a value-equivalent aggravator. Wisconsin automatically bumps theft of a domestic animal, firearm, or property from an at-risk individual to Class H felony regardless of the item's actual dollar value. Colorado automatically makes theft directly from a person's body a Class 5 felony regardless of the dollar value taken. Minnesota explicitly names wage theft as one of its 19 listed conduct categories, and adds a 50% sentence increase whenever the theft created a foreseeable risk of bodily harm. South Carolina's felony threshold is genuinely low: over $2,000 already reaches felony grand larceny. Alabama automatically makes any motor vehicle theft first-degree regardless of its dollar value. Louisiana's theft statute explicitly names five suspicious retail behaviors as evidence of intent to steal, folding shoplifting presumptions into the general theft law itself. Kentucky has an unusually granular seven-tier value ladder topping out separately at $1 million and $10 million. Oregon's 'aggravated theft in the first degree' tier is its own separate Class B felony category for thefts of $10,000 or more. Connecticut lists an unusually granular 18 specific larceny conduct categories in one section, including motor fuel theft and air bag fraud. Utah automatically reaches second-degree felony status for any firearm, operable motor vehicle, or theft from a person's body regardless of value. Nevada uses a genuinely fine-grained six-tier value ladder that splits its top bracket into two separate sentencing ranges within the same felony category. Iowa's five-degree ladder automatically reaches first degree for theft from a physical disaster area, at any value. Arkansas independently reaches felony status for a firearm worth $2,500+, and sets a $5,000 mandatory minimum fine for emergency-related theft. Mississippi doubles the maximum sentence for theft from a place of worship at both the low and high value tiers. Kansas elevates theft under $1,500 to felony if spread across three separate stores within 72 hours. Nebraska's repeat-offense trap lets a second low-value conviction alone jump straight to felony status. Idaho's statute explicitly names unlawful taking, deceptive transfer, and receiving stolen property together as forms of theft. West Virginia's felony threshold sits at $1,000, with a judge able to discretionarily downgrade even the felony tier to a max 1-year jail sentence. Hawaii's felony threshold is a notably low $300, with a separate $100-$20,000 line specifically for agricultural theft. New Hampshire reaches felony status for theft spread across three separate businesses within a 72-hour window. Maine separately lists unauthorized movie theater recording as its own theft category, unrelated to dollar value. Montana has a standalone livestock-theft tier reaching $5,000-$50,000 in fines regardless of the animals' actual value. Rhode Island's elder-victim scale runs entirely separate from the general ladder, reaching a 2-15 year felony for just $500+. Delaware's identity theft statute has no value tiers at all, a flat class D felony regardless of amount obtained. North Dakota's identity theft statute automatically escalates to a class A felony on any second offense, regardless of that offense's own dollar amount. Vermont's false pretenses statute uses the same precise $900 value line as its theft statute, rather than a round $500/$1,000 threshold. DC splits fraud by whether property was actually obtained (first degree) versus merely attempted (second degree), with fines that can reach twice the property's value. Wyoming grades identity theft purely by economic benefit gained, with no separate provision for the method used to obtain the information. Alaska does not use the term 'identity theft' at all, calling the equivalent offense 'criminal impersonation' instead. New Mexico splits this into two parallel fourth degree felonies, 'theft of identity' and a separately named 'obtaining identity by electronic fraud.' Puerto Rico's identity-theft equivalent, 'apropiación ilegal de identidad,' uses an unusually long enumerated list of identification media that includes biometric data and even a victim's parents' names.",
  },
  // ── Attempted Murder / Kidnapping / Arson / Carjacking / Vehicular Homicide
  {
    chargePattern: /attempted.murder/i,
    slug: "attempted-murder",
    plainSummary: "Attempted murder means the prosecutor believes you took a real, concrete step toward killing someone with the specific intent to kill them, but the killing did not actually happen, whether because you were stopped, missed, or the victim survived. Simply wanting someone dead, or even threatening to kill them, is not enough on its own. The prosecutor must prove both that you specifically intended to kill (not just to injure) and that you took a substantial step toward carrying it out.",
    keyTerms: [
      {
        term: "Substantial Step",
        plainMeaning: "More than just thinking about or planning the act. You must have taken a real action toward carrying it out",
        example: "Obtaining a weapon and driving to the victim's location is a substantial step, even if you were stopped before the act"
      },
      {
        term: "Specific Intent to Kill",
        plainMeaning: "Unlike some assault charges, attempted murder requires proof you actually meant to kill the person, not just to hurt them",
        example: "Firing a gun at someone's chest supports an intent-to-kill inference more strongly than throwing a punch"
      },
      {
        term: "Legal Impossibility Is Not a Defense",
        plainMeaning: "In most states, it does not matter that the killing was actually impossible under the circumstances (for example, the intended victim was never really there)",
        example: "Shooting into a bed believing someone is asleep in it, when they are actually elsewhere, can still be attempted murder in many states"
      }
    ],
    degreeContext: "Attempted murder is a serious felony everywhere, typically carrying a substantial fraction of the sentence for a completed murder, commonly 5 years to life depending on the state and whether a weapon was used. Some states grade attempted first degree murder and attempted second degree murder separately, tracking the same degree distinctions used for completed murder."
  },
  // ── Kidnapping ─────────────────────────────────────────────────────────────
  {
    chargePattern: /^kidnapp?ing|unlawful.imprisonment.*abduct|abduction(?!.*deceptive)/i,
    slug: "kidnapping",
    plainSummary: "Kidnapping means the prosecutor believes you unlawfully seized, confined, or moved another person against their will, usually to hold them for ransom, to use as a hostage or shield, to facilitate another crime, or to inflict harm or terrorize them. Most states require some movement or confinement beyond what is inherently part of another crime being committed at the same time (like briefly restraining someone during a robbery); this line is one of the most heavily litigated parts of kidnapping law.",
    keyTerms: [
      {
        term: "Asportation",
        plainMeaning: "Moving the victim from one place to another against their will. In many states even a short distance can satisfy this element, though some require the movement to be more than merely incidental to another crime",
        example: "Forcing someone into a car and driving them two blocks is legally sufficient movement for kidnapping in many states"
      },
      {
        term: "Confinement",
        plainMeaning: "Restraining someone's freedom of movement without necessarily relocating them, which many states treat as an alternative way to commit kidnapping instead of movement",
        example: "Tying someone to a chair in their own home, without ever moving them, can satisfy the confinement element"
      },
      {
        term: "Incidental Restraint Doctrine",
        plainMeaning: "Many states will not stack a separate kidnapping charge on top of another crime (like robbery) if the restraint or movement was merely incidental to committing that other crime and did not substantially increase the victim's risk of harm",
        example: "Briefly grabbing someone's arm during a robbery usually will not support a separate kidnapping charge; forcing them into a back room first often will"
      }
    ],
    degreeContext: "Kidnapping is a felony everywhere, with sentences commonly ranging from 3 to 25 years depending on the state and circumstances. Aggravating factors that increase the sentence typically include holding the victim for ransom, harming the victim, kidnapping a child, or using a weapon. A defendant who voluntarily releases the victim unharmed before trial receives a substantially lower sentence in many states.",
    sources: [
      { citation: "Cal. Penal Code § 207 (definition); § 208 (base penalty); § 209 (aggravated)", jurisdiction: "CA", url: "https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=PEN&sectionNum=209." },
      { citation: "N.Y. Penal Law § 135.20 (2nd degree); § 135.25 (1st degree)", jurisdiction: "NY", url: "https://www.nysenate.gov/legislation/laws/PEN/135.25" },
      { citation: "Fla. Stat. § 787.01", jurisdiction: "FL", url: "https://www.flsenate.gov/Laws/Statutes/2024/787.01" },
      { citation: "Va. Code Ann. § 18.2-47 (abduction)", jurisdiction: "VA", url: "https://law.lis.virginia.gov/vacode/18.2-47/" },
      { citation: "Ohio Rev. Code § 2905.01", jurisdiction: "OH", url: "https://codes.ohio.gov/ohio-revised-code/section-2905.01" },
      { citation: "720 ILCS 5/10-1 (base); 5/10-2 (aggravated)", jurisdiction: "IL", url: "https://codes.findlaw.com/il/chapter-720-criminal-offenses/il-st-sect-720-5-10-2/" },
      { citation: "O.C.G.A. § 16-5-40", jurisdiction: "GA", url: "https://codes.findlaw.com/ga/title-16-crimes-and-offenses/ga-code-sect-16-5-40/" },
      { citation: "N.C. Gen. Stat. § 14-39", jurisdiction: "NC", url: "https://www.ncleg.gov/EnactedLegislation/Statutes/HTML/BySection/Chapter_14/GS_14-39.html" },
      { citation: "N.J.S.A. 2C:13-1", jurisdiction: "NJ", url: "https://codes.findlaw.com/nj/title-2c-the-new-jersey-code-of-criminal-justice/nj-st-sect-2c-13-1/" },
      { citation: "A.R.S. § 13-1304", jurisdiction: "AZ", url: "https://codes.findlaw.com/az/title-13-criminal-code/az-rev-st-sect-13-1304/" },
      { citation: "Tex. Penal Code § 20.03", jurisdiction: "TX", url: "https://codes.findlaw.com/tx/penal-code/penal-sect-20-03/" },
      { citation: "18 Pa.C.S. § 2901", jurisdiction: "PA", url: "https://law.onecle.com/pennsylvania/title-18/2901.html" },
      { citation: "MCL § 750.349", jurisdiction: "MI", url: "https://law.onecle.com/michigan/chapter-750/750.349.html" },
      { citation: "RCW 9A.40.020 (first degree)", jurisdiction: "WA", url: "https://app.leg.wa.gov/rcw/default.aspx?cite=9A.40.020" },
      { citation: "M.G.L. c. 265, § 26", jurisdiction: "MA", url: "https://malegislature.gov/Laws/GeneralLaws/PartIV/TitleI/Chapter265/Section26" },
      { citation: "Tenn. Code Ann. § 39-13-303", jurisdiction: "TN", url: "https://codes.findlaw.com/tn/title-39-criminal-offenses/tn-code-sect-39-13-303/" },
      { citation: "Ind. Code § 35-42-3-2", jurisdiction: "IN", url: "https://codes.findlaw.com/in/title-35-criminal-law-and-procedure/in-code-sect-35-42-3-2/" },
      { citation: "Mo. Rev. Stat. § 565.110 (first degree)", jurisdiction: "MO", url: "https://revisor.mo.gov/main/OneSection.aspx?section=565.110" },
      { citation: "Md. Code, Crim. Law § 3-502", jurisdiction: "MD", url: "https://mgaleg.maryland.gov/mgawebsite/Laws/StatuteText?article=gcr&section=3-502&enactments=false" },
      { citation: "Wis. Stat. § 940.31", jurisdiction: "WI", url: "https://docs.legis.wisconsin.gov/document/statutes/940.31" },
      { citation: "C.R.S. § 18-3-302 (second degree)", jurisdiction: "CO", url: "https://codes.findlaw.com/co/title-18-criminal-code/co-rev-st-sect-18-3-302/" },
      { citation: "Minn. Stat. § 609.25", jurisdiction: "MN", url: "https://www.revisor.mn.gov/statutes/cite/609.25" },
      { citation: "S.C. Code Ann. § 16-3-910 (section number per standard legal reference; not independently fetched)", jurisdiction: "SC", url: "https://www.scstatehouse.gov/code/t16c003.php" },
      { citation: "Ala. Code §§ 13A-6-43, 13A-6-44", jurisdiction: "AL", url: "https://law.onecle.com/alabama/title-13a/13A-6-43.html" },
      { citation: "La. Rev. Stat. § 14:44.1 (second degree kidnapping)", jurisdiction: "LA", url: "https://codes.findlaw.com/la/revised-statutes/la-rev-stat-tit-14-sect-44-1/" },
      { citation: "Ky. Rev. Stat. Ann. § 509.040", jurisdiction: "KY", url: "https://codes.findlaw.com/ky/title-l-kentucky-penal-code/ky-rev-st-sect-509-040.html" },
      { citation: "Or. Rev. Stat. §§ 163.225, 163.235", jurisdiction: "OR", url: "https://www.oregonlegislature.gov/bills_laws/ors/ors163.html" },
      { citation: "Conn. Gen. Stat. § 53a-94 (kidnapping, second degree)", jurisdiction: "CT", url: "https://codes.findlaw.com/ct/title-53a-penal-code/ct-gen-st-sect-53a-94.html" },
      { citation: "Utah Code Ann. § 76-5-301", jurisdiction: "UT", url: "https://codes.findlaw.com/ut/title-76-utah-criminal-code/ut-code-sect-76-5-301.html" },
      { citation: "Nev. Rev. Stat. § 200.330 (second degree)", jurisdiction: "NV", url: "https://www.leg.state.nv.us/nrs/NRS-200.html" },
      { citation: "Iowa Code § 710.3 (kidnapping, second degree)", jurisdiction: "IA", url: "https://www.legis.iowa.gov/docs/code/710.3.pdf" },
      { citation: "Ark. Code Ann. § 5-11-102", jurisdiction: "AR", url: "https://codes.findlaw.com/ar/title-5-criminal-offenses/ar-code-sect-5-11-102/" },
      { citation: "Miss. Code Ann. § 97-3-53", jurisdiction: "MS", url: "https://codes.findlaw.com/ms/title-97-crimes/ms-code-sect-97-3-53/" },
      { citation: "Kan. Stat. Ann. § 21-5408", jurisdiction: "KS", url: "https://www.ksrevisor.gov/statutes/chapters/ch21/021_054_0008.html" },
      { citation: "Neb. Rev. Stat. § 28-313", jurisdiction: "NE", url: "https://nebraskalegislature.gov/laws/statutes.php?statute=28-313" },
      { citation: "Idaho Code §§ 18-4502, 18-4504", jurisdiction: "ID", url: "https://legislature.idaho.gov/statutesrules/idstat/Title18/T18CH45/SECT18-4504/" },
      { citation: "W. Va. Code § 61-2-14a", jurisdiction: "WV", url: "https://code.wvlegislature.gov/61-2-14a/" },
      { citation: "Haw. Rev. Stat. § 707-720", jurisdiction: "HI", url: "https://law.onecle.com/hawaii/title-37/707-720.html" },
      { citation: "N.H. Rev. Stat. Ann. § 633:1", jurisdiction: "NH", url: "https://gc.nh.gov/rsa/html/LXII/633/633-1.htm" },
      { citation: "17-A M.R.S. § 301", jurisdiction: "ME", url: "https://legislature.maine.gov/statutes/17-A/title17-Asec301.html" },
      { citation: "Mont. Code Ann. § 45-5-302", jurisdiction: "MT", url: "https://mca.legmt.gov/bills/mca/title_0450/chapter_0050/part_0030/section_0020/0450-0050-0030-0020.html" },
      { citation: "R.I. Gen. Laws § 11-26-1", jurisdiction: "RI", url: "http://webserver.rilegislature.gov/Statutes/TITLE11/11-26/11-26-1.HTM" },
      { citation: "11 Del. C. § 783 (kidnapping, second degree)", jurisdiction: "DE", url: "https://codes.findlaw.com/de/title-11-crimes-and-criminal-procedure/de-code-sect-11-783/" },
      { citation: "N.D. Cent. Code § 12.1-18-01", jurisdiction: "ND", url: "https://www.ndlegis.gov/cencode/t12-1c18.pdf" },
      { citation: "13 V.S.A. § 2405", jurisdiction: "VT", url: "https://codes.findlaw.com/vt/title-13-crimes-and-criminal-procedure/vt-st-tit-13-sect-2405/" },
      { citation: "D.C. Code § 22-2001", jurisdiction: "DC", url: "https://code.dccouncil.gov/us/dc/council/code/sections/22-2001" },
      { citation: "Wyo. Stat. § 6-2-201", jurisdiction: "WY", url: "https://www.wyoleg.gov/statutes/compress/title06.pdf" },
      { citation: "Alaska Stat. § 11.41.300", jurisdiction: "AK", url: "https://law.onecle.com/alaska/title-11/11.41.300.html" },
      { citation: "N.M. Stat. Ann. § 30-4-1", jurisdiction: "NM", url: "https://codes.findlaw.com/nm/chapter-30-criminal-offenses/nm-st-sect-30-4-1/" },
      { citation: "33 L.P.R.A. § 5219 (Código Penal art. 157, secuestro)", jurisdiction: "PR", url: "https://www.lexjuris.com/LexLex/Leyes2012/CodigoPenal2012.pdf" }
    ],
    dataConfidence: "high",
    lastVerified: "2026-08",
    notes: "Base kidnapping is 3, 5, or 8 years (5, 8, or 11 if the victim is under 14), while a separate aggravated-kidnapping statute for ransom/extortion or to facilitate robbery/a sex offense reaches life without parole or life with parole, with the robbery/sex-offense path requiring the movement to have increased the victim's risk of harm beyond what the underlying offense itself would have caused. Fresh Tier 2 sourcing project (2026-08): all 10 anchor states (CA, NY, FL, VA, OH, IL, GA, NC, NJ, AZ) plus expansion to the remaining 41 jurisdictions is ongoing.New York's second degree kidnapping is a strikingly minimal base offense, simply 'abducts another person' with no further elements spelled out, while first degree requires ransom intent, 12+ hour restraint with an aggravating intent, or the victim's death. Florida already sets its base kidnapping at a first degree felony up to life, escalating to a life felony only for a child-under-13 confinement combined with a listed accompanying offense. Virginia calls this offense 'abduction' and separately criminalizes forced labor, with 'intimidation' in that context expanded to include threatening someone's immigration status. Ohio has a genuinely unusual inverted incentive: releasing the victim unharmed in a safe place DROPS the offense from first to second degree felony, rather than the plain aggravating-factor lists most states use. Illinois stacks eight independent aggravating paths onto aggravated kidnapping, each a minimum Class X felony, with firearm-related paths adding fixed extra years (15, 20, or 25-to-life) directly on top. Georgia's movement requirement is genuinely minimal, even slight movement can suffice, and grading turns primarily on the victim's age rather than force or injury alone. North Carolina mirrors Ohio's inverted-incentive structure: releasing the victim safely and unharmed is what triggers the LOWER second-degree tier, directly rewarding a safe release. New Jersey's aggravated tier (victim under 16 plus a sexual offense during the kidnapping) carries a mandatory 25 years without parole, one of the harshest floors surveyed for this category. Arizona uses a distinctive three-tier release structure (unharmed release, state-agreement release, or none) rather than the simpler released-or-not split most other states use. Texas's base kidnapping statute is genuinely terse, simply 'abducts another person,' with the detailed purpose-based paths reserved for a separate aggravated-kidnapping statute. Pennsylvania's base kidnapping offense is already a first degree felony with no lower base tier at all, the harshest starting point among states surveyed. Michigan requires no minimum restraint duration at all, and a single flat tier reaches life imprisonment or any term of years. Washington's extreme-mental-distress intent path notably extends to a THIRD PARTY, not just the direct victim, a broader reach than most other states' equivalent lists. Massachusetts layers independent aggravators (extortion, firearm, serious injury) that compound rather than replace a single degree number, reaching a mandatory minimum 25 years at the top. Tennessee's base kidnapping statute is genuinely minimal, defined by cross-reference to false imprisonment plus a bodily-injury-risk element, with no purpose requirement in this section at all. Indiana's most severe tier is reserved for the purpose of the abduction (ransom, hijacking, hostage) regardless of whether any physical injury actually occurred. Missouri's structure is genuinely inverted: ransom and hostage-taking sit at the TOP tier while facilitating another felony or terrorizing the victim sits at a lower tier. Maryland's base statute is unusually narrow, requiring intent to CONCEAL the person, and explicitly exempts a parent carrying their own minor child. Wisconsin's ransom-kidnapping felony automatically reduces back to the base tier if the victim is released unharmed before the first trial witness is sworn, a court-proceeding-tied deadline. Colorado's core test requires the movement to actually INCREASE THE RISK OF HARM beyond what remaining in place would have posed, a distinctive articulated risk standard. Minnesota's victim-under-16 status alone independently triggers the harshest 40-year tier, even absent any injury or purpose like ransom. South Carolina's official code page truncates before reaching this section; the citation is directional and not independently source-verified this pass. Alabama's voluntary-release affirmative defense applies only to the first-degree, purpose-driven charge, not to general second-degree abduction. Louisiana reaches its felony tier through six alternative triggers, including detention lasting 72+ hours alone, with no weapon or ransom purpose required. Kentucky can reach capital-offense status if the victim isn't released alive, placing kidnapping on the same extreme tier as murder in that outcome. Oregon's second-degree tier requires no purpose-based element at all, just non-consensual confinement with intent to interfere with liberty. Connecticut's statute is strikingly bare-bones, simply 'abducts another person,' paired with a mandatory non-suspendable 3-year minimum. Utah has a distinctive separate path: detaining a minor without a parent or guardian's consent qualifies regardless of force, injury, or duration. Nevada treats several alternative purposes as one undifferentiated felony rather than splitting them into further degrees. Iowa reaches its felony tier through ransom, a dangerous weapon, OR the victim simply being under 18, any one alone sufficing. Arkansas's base tier is Class Y felony, its most severe classification, dropping to Class B only with proven voluntary safe release. Mississippi doesn't require intent to confine at all for a vulnerable person or child under 16 seized against a guardian's will. Kansas splits kidnapping and aggravated kidnapping by a single factor, whether bodily harm was actually inflicted. Nebraska courts treat this as one offense with two penalty ranges, with the safe-release factor decided by the judge, not the jury. Idaho's first-degree tier is genuinely capital-eligible, one of the only kidnapping statutes surveyed carrying potential death. West Virginia's default penalty is life without parole, one of the most severe base-tier kidnapping penalties found in this project. Hawaii explicitly covers unlawfully obtaining labor or services through restraint, regardless of any debt-collection purpose. New Hampshire has a standalone child-specific path requiring no ransom, hostage, or terrorizing purpose at all. Maine has a genuine reckless path to kidnapping, exposing someone to injury risk qualifies even absent any listed intentional purpose. Montana's base tier requires no ransom, hostage, or terrorizing purpose at all, just isolation or force. Rhode Island is a single flat felony tier with no degree split at all, regardless of purpose. Delaware's base kidnapping tier already includes a built-in safe-release mitigation directly in the offense definition. North Dakota's kidnapping statute drops a full grade, from class A to class B felony, for the same voluntary safe-release mitigation. Vermont's kidnapping statute has the same safe-release mitigation seen in several other states, capping the sentence at 30 years if the victim is voluntarily released unharmed before arraignment. DC's kidnapping statute is a single flat felony tier with no degree split and no safe-release mitigation built in at all. Wyoming grades its kidnapping statute entirely by whether the victim is voluntarily released substantially unharmed in a safe place before trial. Alaska's statute includes a distinct path for restraining someone to facilitate a sexual offense against a minor specifically. New Mexico's safe-release mitigation still leaves the offense a felony rather than dropping it further, a second degree felony rather than the base first degree. Puerto Rico's kidnapping statute explicitly does not require the victim's movement to cover a substantial time or distance, mere movement from one place to another is enough to consummate the offense.",
  },
  // ── Arson ──────────────────────────────────────────────────────────────────
  {
    chargePattern: /^arson\b/i,
    slug: "arson",
    plainSummary: "Arson means the prosecutor believes you intentionally or maliciously set fire to, or caused an explosion damaging, a structure, vehicle, or other property. Accidentally starting a fire is not arson; the state must prove you meant to start it (or, in some states, that you acted with extreme recklessness). Whether the fire damaged an occupied building, an unoccupied one, or was set to collect insurance money all change the specific charge and its severity.",
    keyTerms: [
      {
        term: "Occupied Structure",
        plainMeaning: "A building, vehicle, or other structure where a person is present, or where a person could reasonably be expected to be present, whether or not anyone was actually inside at the time",
        example: "Setting fire to an apartment building at 2 a.m. is treated as an occupied-structure arson even if you believed everyone had left"
      },
      {
        term: "Incendiary Intent",
        plainMeaning: "The state must prove you meant to start the fire (or, in some states, that you consciously disregarded an obvious risk of doing so), not that a fire simply happened while you were present",
        example: "Deliberately pouring gasoline and lighting it shows intent; a cigarette that accidentally ignites nearby debris typically does not"
      },
      {
        term: "Insurance Fraud Arson",
        plainMeaning: "Setting fire to your own property specifically to collect an insurance payout is charged the same as, or sometimes as a separate, additional crime from, arson of someone else's property",
        example: "A business owner burning down a failing store to file an insurance claim faces both arson and insurance fraud charges"
      }
    ],
    degreeContext: "Arson of an occupied structure is typically the most serious tier, often carrying 10 to 30 years, especially if someone was injured or killed. Arson of an unoccupied structure or of personal property is graded lower, frequently based on the dollar value of the property destroyed, and can be a felony or a misdemeanor depending on that value. Nearly every state also has a lesser reckless-burning or negligent-fire offense for cases where intent to burn a specific target cannot be proven.",
    sources: [
      { citation: "Cal. Penal Code § 451", jurisdiction: "CA", url: "https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=PEN&sectionNum=451." },
      { citation: "N.Y. Penal Law § 150.05 (4th degree); § 150.20 (1st degree)", jurisdiction: "NY", url: "https://www.nysenate.gov/legislation/laws/PEN/150.20" },
      { citation: "Fla. Stat. § 806.01", jurisdiction: "FL", url: "https://www.flsenate.gov/Laws/Statutes/2024/806.01" },
      { citation: "Va. Code Ann. § 18.2-77", jurisdiction: "VA", url: "https://law.lis.virginia.gov/vacode/18.2-77/" },
      { citation: "Ohio Rev. Code § 2909.03 (base arson); § 2909.02 (aggravated arson)", jurisdiction: "OH", url: "https://codes.ohio.gov/ohio-revised-code/section-2909.02" },
      { citation: "720 ILCS 5/20-1", jurisdiction: "IL", url: "https://codes.findlaw.com/il/chapter-720-criminal-offenses/il-st-sect-720-5-20-1/" },
      { citation: "O.C.G.A. § 16-7-60 (first degree arson)", jurisdiction: "GA", url: "https://codes.findlaw.com/ga/title-16-crimes-and-offenses/ga-code-sect-16-7-60/" },
      { citation: "N.C. Gen. Stat. § 14-58", jurisdiction: "NC", url: "https://www.ncleg.gov/EnactedLegislation/Statutes/HTML/BySection/Chapter_14/GS_14-58.html" },
      { citation: "N.J.S.A. 2C:17-1", jurisdiction: "NJ", url: "https://codes.findlaw.com/nj/title-2c-the-new-jersey-code-of-criminal-justice/nj-st-sect-2c-17-1/" },
      { citation: "A.R.S. § 13-1704 (arson of an occupied structure)", jurisdiction: "AZ", url: "https://codes.findlaw.com/az/title-13-criminal-code/az-rev-st-sect-13-1704/" },
      { citation: "Tex. Penal Code § 28.02", jurisdiction: "TX", url: "https://codes.findlaw.com/tx/penal-code/penal-sect-28-02/" },
      { citation: "18 Pa.C.S. § 3301", jurisdiction: "PA", url: "https://law.onecle.com/pennsylvania/title-18/3301.html" },
      { citation: "MCL § 750.72 (first degree)", jurisdiction: "MI", url: "https://law.onecle.com/michigan/chapter-750/750.72.html" },
      { citation: "RCW 9A.48.020 (first degree)", jurisdiction: "WA", url: "https://app.leg.wa.gov/rcw/default.aspx?cite=9A.48.020" },
      { citation: "M.G.L. c. 266, § 1 (dwelling houses)", jurisdiction: "MA", url: "https://malegislature.gov/Laws/GeneralLaws/PartIV/TitleI/Chapter266/Section1" },
      { citation: "Tenn. Code Ann. § 39-14-301", jurisdiction: "TN", url: "https://codes.findlaw.com/tn/title-39-criminal-offenses/tn-code-sect-39-14-301/" },
      { citation: "Ind. Code § 35-43-1-1", jurisdiction: "IN", url: "https://codes.findlaw.com/in/title-35-criminal-law-and-procedure/in-code-sect-35-43-1-1/" },
      { citation: "Mo. Rev. Stat. § 569.040 (first degree)", jurisdiction: "MO", url: "https://revisor.mo.gov/main/OneSection.aspx?section=569.040" },
      { citation: "Md. Code, Crim. Law § 6-102 (first degree)", jurisdiction: "MD", url: "https://mgaleg.maryland.gov/mgawebsite/Laws/StatuteText?article=gcr&section=6-102&enactments=false" },
      { citation: "Wis. Stat. § 943.02 (arson of buildings)", jurisdiction: "WI", url: "https://docs.legis.wisconsin.gov/document/statutes/943.02" },
      { citation: "C.R.S. § 18-4-102 (first degree)", jurisdiction: "CO", url: "https://codes.findlaw.com/co/title-18-criminal-code/co-rev-st-sect-18-4-102/" },
      { citation: "Minn. Stat. § 609.561 (first degree)", jurisdiction: "MN", url: "https://www.revisor.mn.gov/statutes/cite/609.561" },
      { citation: "S.C. Code Ann. § 16-11-110", jurisdiction: "SC", url: "https://www.scstatehouse.gov/code/t16c011.php" },
      { citation: "Ala. Code § 13A-7-41 (arson, first degree)", jurisdiction: "AL", url: "https://law.onecle.com/alabama/title-13a/13A-7-41.html" },
      { citation: "La. Rev. Stat. § 14:51 (aggravated arson)", jurisdiction: "LA", url: "https://codes.findlaw.com/la/revised-statutes/la-rev-stat-tit-14-sect-51/" },
      { citation: "Ky. Rev. Stat. Ann. § 513.030 (arson, second degree)", jurisdiction: "KY", url: "https://codes.findlaw.com/ky/title-l-kentucky-penal-code/ky-rev-st-sect-513-030.html" },
      { citation: "Or. Rev. Stat. §§ 164.315, 164.325", jurisdiction: "OR", url: "https://www.oregonlegislature.gov/bills_laws/ors/ors164.html" },
      { citation: "Conn. Gen. Stat. § 53a-113 (arson, third degree)", jurisdiction: "CT", url: "https://codes.findlaw.com/ct/title-53a-penal-code/ct-gen-st-sect-53a-113.html" },
      { citation: "Utah Code Ann. § 76-6-102", jurisdiction: "UT", url: "https://codes.findlaw.com/ut/title-76-utah-criminal-code/ut-code-sect-76-6-102.html" },
      { citation: "Nev. Rev. Stat. § 205.010 (arson, first degree)", jurisdiction: "NV", url: "https://www.leg.state.nv.us/nrs/NRS-205.html" },
      { citation: "Iowa Code § 712.3 (arson, second degree)", jurisdiction: "IA", url: "https://www.legis.iowa.gov/docs/code/712.3.pdf" },
      { citation: "Ark. Code Ann. § 5-38-301", jurisdiction: "AR", url: "https://codes.findlaw.com/ar/title-5-criminal-offenses/ar-code-sect-5-38-301/" },
      { citation: "Miss. Code Ann. § 97-17-1 (arson, first degree)", jurisdiction: "MS", url: "https://codes.findlaw.com/ms/title-97-crimes/ms-code-sect-97-17-1/" },
      { citation: "Kan. Stat. Ann. § 21-5812", jurisdiction: "KS", url: "https://www.ksrevisor.gov/statutes/chapters/ch21/021_058_0012.html" },
      { citation: "Neb. Rev. Stat. § 28-502 (arson, first degree)", jurisdiction: "NE", url: "https://nebraskalegislature.gov/laws/statutes.php?statute=28-502" },
      { citation: "Idaho Code § 18-802 (arson, first degree)", jurisdiction: "ID", url: "https://legislature.idaho.gov/statutesrules/idstat/Title18/T18CH8/SECT18-802/" },
      { citation: "W. Va. Code § 61-3-1 (arson, first degree)", jurisdiction: "WV", url: "https://code.wvlegislature.gov/61-3-1/" },
      { citation: "Haw. Rev. Stat. § 708-8252 (arson, second degree)", jurisdiction: "HI", url: "https://law.onecle.com/hawaii/title-37/708-8252.html" },
      { citation: "N.H. Rev. Stat. Ann. § 634:1", jurisdiction: "NH", url: "https://gc.nh.gov/rsa/html/LXII/634/634-1.htm" },
      { citation: "17-A M.R.S. § 802", jurisdiction: "ME", url: "https://legislature.maine.gov/statutes/17-A/title17-Asec802.html" },
      { citation: "Mont. Code Ann. § 45-6-103", jurisdiction: "MT", url: "https://mca.legmt.gov/bills/mca/title_0450/chapter_0060/part_0010/section_0030/0450-0060-0010-0030.html" },
      { citation: "R.I. Gen. Laws § 11-4-2 (arson, first degree)", jurisdiction: "RI", url: "http://webserver.rilegislature.gov/Statutes/TITLE11/11-4/11-4-2.HTM" },
      { citation: "11 Del. C. § 803 (arson, first degree)", jurisdiction: "DE", url: "https://codes.findlaw.com/de/title-11-crimes-and-criminal-procedure/de-code-sect-11-803/" },
      { citation: "N.D. Cent. Code § 12.1-21-01", jurisdiction: "ND", url: "https://www.ndlegis.gov/cencode/t12-1c21.pdf" },
      { citation: "13 V.S.A. § 502 (arson, first degree)", jurisdiction: "VT", url: "https://codes.findlaw.com/vt/title-13-crimes-and-criminal-procedure/vt-st-tit-13-sect-502/" },
      { citation: "D.C. Code § 22-301", jurisdiction: "DC", url: "https://code.dccouncil.gov/us/dc/council/code/sections/22-301" },
      { citation: "Wyo. Stat. §§ 6-3-101 (first degree), 6-3-102 (second degree), 6-3-103 (third degree), 6-3-104 (fourth degree)", jurisdiction: "WY", url: "https://www.wyoleg.gov/statutes/compress/title06.pdf" },
      { citation: "Alaska Stat. § 11.46.400 (first degree)", jurisdiction: "AK", url: "https://law.onecle.com/alaska/title-11/11.46.400.html" },
      { citation: "N.M. Stat. Ann. § 30-17-5", jurisdiction: "NM", url: "https://codes.findlaw.com/nm/chapter-30-criminal-offenses/nm-st-sect-30-17-5/" },
      { citation: "33 L.P.R.A. § 5461 (Código Penal art. 230, incendio)", jurisdiction: "PR", url: "https://www.lexjuris.com/LexLex/Leyes2012/CodigoPenal2012.pdf" }
    ],
    dataConfidence: "high",
    lastVerified: "2026-08",
    notes: "A clean four-tier felony ladder graded by outcome and target (great bodily injury, inhabited structure, structure/forest land, property generally) rather than by intent variations; burning your own personal property is generally not arson absent fraud or injury to another. Fresh Tier 2 sourcing project (2026-08): all 10 anchor states (CA, NY, FL, VA, OH, IL, GA, NC, NJ, AZ) plus expansion to the remaining 41 jurisdictions is ongoing.New York's base arson tier is unusually reckless-only rather than intentional (recklessly damaging property by intentionally starting a fire), while the top tier requires an incendiary device or explosive plus a known or reasonably foreseeable non-participant present in the structure. Florida uses a two-tier occupancy-based structure (first degree for occupied/dwelling, second degree for other structures) rather than California's four-tier outcome ladder. Virginia's occupied-structure arson carries one of the harshest floors surveyed, life or a minimum of five years, dropping all the way to a Class 4 felony for the identical conduct against an unoccupied structure. Ohio splits this offense across two entirely separate statutes by risk to people rather than degree numbers within one section, with aggravated arson reaching first degree felony for mere risk creation, regardless of dollar value. Illinois uses a clean two-tier occupancy structure where damaging a dwelling or place of worship jumps straight to Class 1 felony regardless of value, and extends coverage to co-owned property even where the offender holds a partial ownership stake. Georgia's first-degree arson statute reaches five entirely distinct paths under one section, including defrauding an insurer or a spouse/co-owner's rights, all graded identically. North Carolina uses a clean single-factor occupancy test, whether the dwelling was occupied at the time of burning, to split first from second degree. New Jersey inverts the usual severity order: its single highest tier is reserved for 'fire-for-hire' (being paid to set a fire) rather than for the most physically destructive arson itself. Arizona's occupied-structure arson statute is genuinely terse, a flat Class 2 felony with no aggravating circumstances or insurance-fraud paths spelled out within the section itself. Texas's base felony structure covers reckless endangerment or targeting another's inhabited building, with a state-jail-felony carve-out specifically for arson during drug manufacturing. Pennsylvania separately protects buildings simply for being historic (100+ years old or register-listed) regardless of occupancy or value, its own distinct middle tier. Michigan covers any multiunit dwelling regardless of actual occupancy at the same flat life-or-any-term-of-years tier as arson causing injury. Washington treats $10,000+ insurance-fraud arson as equally severe as arson endangering human life, rather than a lesser category. Massachusetts uses a single flat felony tier up to 20 years regardless of ownership or occupancy, with dwelling defined broadly to include hotels, dormitories, and hospitals. Tennessee's base arson offense explicitly extends to farm equipment as an equally covered target, a distinctive agricultural-economy inclusion. Indiana carves out a distinctive low-value tier for $250-$5,000 in damage at a much lower felony level, with fraud-motivated arson graded there regardless of value. Missouri folds a distinctive drug-production-specific path directly into its base arson statute: starting a fire while attempting to manufacture methamphetamine. Maryland's flat felony tier reaches a genuinely steep $50,000 fine ceiling, one of the higher fine caps for this category surveyed. Wisconsin uses a single flat Class C felony tier across property damage, insurance fraud, and explosives, with no occupancy-based escalation within this section at all. Colorado uses a clean, purely occupancy-based two-tier split, one of the more minimal arson structures surveyed. Minnesota's three arson paths share an identical 20-year prison ceiling, with only the FINE amount varying by path. South Carolina's first-degree tier sets a 30-year mandatory minimum when death or serious injury results, a floor rather than a ceiling. Alabama reaches its top felony tier even without actual knowledge of anyone's presence, so long as their presence was a reasonable possibility. Louisiana's top tier turns on foreseeable danger to human life rather than actual knowledge anyone was present, with a mandatory 2-year no-parole floor. Kentucky specifically covers insurance-fraud arson under the identical felony class as burning someone else's property outright. Oregon's degree split turns on property type and danger created rather than dollar value alone. Connecticut's base tier requires intentional ignition but only reckless causation of the resulting damage, a distinctive split mens rea. Utah's insurance-fraud arson path reaches felony status at any damage amount, no dollar threshold at all, unlike its ordinary value-graded tiers. Nevada's first-degree tier applies whether or not the structure was occupied, and even covers burning one's own property. Iowa's second-degree tier is defined purely as a residual category, everything that isn't first degree. Arkansas independently reaches a severe felony tier for agricultural or timber arson over $5,000, overriding its own value ladder. Mississippi imposes treble civil damages directly within its criminal arson statute, layered on top of the criminal sentence. Kansas separately charges an accidental fire during illegal drug manufacturing as arson, even without intent to burn anything. Nebraska folds a felony-murder-style predicate structure directly into arson for fires started during robbery or burglary. Idaho enumerates an unusually detailed list of structures presumed occupied, from jails to department stores. West Virginia's first-degree tier is defined by dwelling status, including hospitals, nursing homes, and jails as qualifying dwellings. Hawaii's arson lives in its own dedicated code part, reached through either endangerment or a $1,500 damage threshold independently. New Hampshire reserves its top felony tier for historic structures, treated identically to an occupied structure. Maine's arson is a single flat top-tier felony at every path, with no lesser-degree structure built into the statute at all. Montana requires no minimum value for structures or vehicles, but $1,500 for unowned personal property specifically. Rhode Island's mandatory floor jumps to 20 years if the fire causes a death, including a responding firefighter's. Delaware's top arson tier turns on the actor's knowledge that someone was or could reasonably be present, not on actual injury. North Dakota's arson statute unusually covers an actor's own property; burning it for insurance or to defeat a co-owner's interest is the same felony as burning someone else's building. Vermont's top arson tier covers dwellings and adjoining structures regardless of occupancy status, and applies even when the property burned is the actor's own. DC's arson statute carries a genuine mandatory 1-year floor alongside its 10-year ceiling, and specifically names churches, schools, and government buildings. Wyoming's four-degree structure grades primarily by intent and outcome rather than a single value threshold, escalating to an aggravated tier for reckless disregard causing death. Alaska's first degree tier expressly defines 'another person' to include responding firefighters and police regardless of rank. New Mexico's 'occupied structure' definition reaches boats, trailers, and airplanes used for shelter or business, not just conventional buildings. Puerto Rico's arson statute explicitly clarifies that the building need not be destroyed, merely catching fire in any part of its material is enough to consummate the offense.",
  },
  // ── Carjacking ─────────────────────────────────────────────────────────────
  {
    chargePattern: /carjacking/i,
    slug: "carjacking",
    plainSummary: "Carjacking means the prosecutor believes you took a motor vehicle directly from another person's immediate possession by force, threat of force, or intimidation. It differs from ordinary auto theft (stealing a parked, unattended car) specifically because the vehicle is taken from a person who is present with it, the same distinction that separates robbery from simple theft. Carjacking can be charged under state law, federal law (when a firearm is involved or the vehicle crossed state lines), or both.",
    keyTerms: [
      {
        term: "From the Person's Immediate Presence",
        plainMeaning: "The defining element separating carjacking from ordinary car theft: the vehicle must be taken directly from someone who is in or near it at the time",
        example: "Forcing a driver out of their car at a stoplight is carjacking; stealing the same car an hour later from an empty parking lot is not"
      },
      {
        term: "Force, Fear, or Intimidation",
        plainMeaning: "The taking must be accomplished through actual violence, a threat of violence, or conduct that would put a reasonable person in fear",
        example: "Brandishing a weapon and ordering the driver out satisfies this element even if the weapon is never fired or physically used"
      },
      {
        term: "Federal Carjacking",
        plainMeaning: "A separate federal charge (18 U.S.C. § 2119) applies when a firearm is used to take a vehicle that has traveled in interstate commerce, which covers nearly any car; federal charges carry their own, often harsher, penalty scale from state carjacking laws",
        example: "The same act can be prosecuted under both a state carjacking statute and the federal carjacking statute, though double punishment for the identical conduct raises separate legal issues"
      }
    ],
    degreeContext: "State carjacking statutes typically carry sentences in the 3 to 20 year range, with the higher end reserved for cases involving a weapon or an injured victim. The federal carjacking statute carries up to 15 years, 25 years if serious bodily injury results, and up to life or the death penalty if the victim dies.",
    sources: [
      { citation: "Cal. Penal Code § 215", jurisdiction: "CA", url: "https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=PEN&sectionNum=215." },
      { citation: "N.Y. Penal Law Article 160 (robbery)", jurisdiction: "NY", url: "https://www.nysenate.gov/legislation/laws/PEN/160.00" },
      { citation: "Fla. Stat. § 812.133", jurisdiction: "FL", url: "https://www.flsenate.gov/Laws/Statutes/2024/812.133" },
      { citation: "Va. Code Ann. § 18.2-58.1", jurisdiction: "VA", url: "https://law.lis.virginia.gov/vacode/18.2-58.1/" },
      { citation: "Ohio Rev. Code § 2911.01 (aggravated robbery, no standalone carjacking statute found)", jurisdiction: "OH", url: "https://codes.ohio.gov/ohio-revised-code/section-2911.01" },
      { citation: "720 ILCS 5/18-3 (vehicular hijacking)", jurisdiction: "IL", url: "https://codes.findlaw.com/il/chapter-720-criminal-offenses/il-st-sect-720-5-18-3/" },
      { citation: "O.C.G.A. § 16-5-44.1 (hijacking a motor vehicle)", jurisdiction: "GA", url: "https://codes.findlaw.com/ga/title-16-crimes-and-offenses/ga-code-sect-16-5-44-1/" },
      { citation: "N.C. Gen. Stat. § 14-87 (robbery with a dangerous weapon, no standalone carjacking statute found)", jurisdiction: "NC", url: "https://www.ncleg.gov/EnactedLegislation/Statutes/HTML/BySection/Chapter_14/GS_14-87.html" },
      { citation: "N.J.S.A. 2C:15-2", jurisdiction: "NJ", url: "https://codes.findlaw.com/nj/title-2c-the-new-jersey-code-of-criminal-justice/nj-st-sect-2c-15-2/" },
      { citation: "A.R.S. § 13-1904 (armed robbery, no standalone carjacking statute found)", jurisdiction: "AZ", url: "https://codes.findlaw.com/az/title-13-criminal-code/az-rev-st-sect-13-1904/" },
      { citation: "Tex. Penal Code § 29.03 (aggravated robbery, no standalone carjacking statute found)", jurisdiction: "TX", url: "https://codes.findlaw.com/tx/penal-code/penal-sect-29-03/" },
      { citation: "18 Pa.C.S. § 3702 (robbery of motor vehicle)", jurisdiction: "PA", url: "https://law.onecle.com/pennsylvania/title-18/3702.html" },
      { citation: "MCL § 750.529a", jurisdiction: "MI", url: "https://law.onecle.com/michigan/chapter-750/750.529a.html" },
      { citation: "RCW 9A.56.200 (robbery in the first degree, no standalone carjacking statute found)", jurisdiction: "WA", url: "https://app.leg.wa.gov/rcw/default.aspx?cite=9A.56.200" },
      { citation: "M.G.L. c. 265, § 21A", jurisdiction: "MA", url: "https://malegislature.gov/Laws/GeneralLaws/PartIV/TitleI/Chapter265/Section21A" },
      { citation: "Tenn. Code Ann. § 39-13-403 (especially aggravated robbery, no standalone carjacking statute found)", jurisdiction: "TN", url: "https://codes.findlaw.com/tn/title-39-criminal-offenses/tn-code-sect-39-13-403/" },
      { citation: "Ind. Code § 35-42-5-1 (robbery, no standalone carjacking statute found)", jurisdiction: "IN", url: "https://codes.findlaw.com/in/title-35-criminal-law-and-procedure/in-code-sect-35-42-5-1/" },
      { citation: "Mo. Rev. Stat. § 570.023 (robbery, first degree, no standalone carjacking statute found)", jurisdiction: "MO", url: "https://revisor.mo.gov/main/OneSection.aspx?section=570.023" },
      { citation: "Md. Code, Crim. Law § 3-405", jurisdiction: "MD", url: "https://mgaleg.maryland.gov/mgawebsite/Laws/StatuteText?article=gcr&section=3-405&enactments=false" },
      { citation: "Wis. Stat. § 943.32 (robbery, no standalone carjacking statute found)", jurisdiction: "WI", url: "https://docs.legis.wisconsin.gov/document/statutes/943.32" },
      { citation: "C.R.S. § 18-4-302 (aggravated robbery, no standalone carjacking statute found)", jurisdiction: "CO", url: "https://codes.findlaw.com/co/title-18-criminal-code/co-rev-st-sect-18-4-302/" },
      { citation: "Minn. Stat. § 609.245 (aggravated robbery, no standalone carjacking statute found)", jurisdiction: "MN", url: "https://www.revisor.mn.gov/statutes/cite/609.245" },
      { citation: "S.C. Code Ann. § 16-11-330 (armed robbery, no standalone carjacking statute found)", jurisdiction: "SC", url: "https://www.scstatehouse.gov/code/t16c011.php" },
      { citation: "Ala. Code § 13A-8-41 (robbery, first degree; no standalone carjacking statute found)", jurisdiction: "AL", url: "https://law.onecle.com/alabama/title-13a/13A-8-41.html" },
      { citation: "La. Rev. Stat. § 14:64.2", jurisdiction: "LA", url: "https://codes.findlaw.com/la/revised-statutes/la-rev-stat-tit-14-sect-64-2/" },
      { citation: "Ky. Rev. Stat. Ann. § 515.020 (robbery, first degree; no standalone carjacking statute found)", jurisdiction: "KY", url: "https://codes.findlaw.com/ky/title-l-kentucky-penal-code/ky-rev-st-sect-515-020.html" },
      { citation: "Or. Rev. Stat. §§ 164.395, 164.405, 164.415 (robbery, no standalone carjacking statute found)", jurisdiction: "OR", url: "https://www.oregonlegislature.gov/bills_laws/ors/ors164.html" },
      { citation: "Conn. Gen. Stat. § 53a-134 (robbery, first degree; no standalone carjacking statute found)", jurisdiction: "CT", url: "https://codes.findlaw.com/ct/title-53a-penal-code/ct-gen-st-sect-53a-134.html" },
      { citation: "Utah Code Ann. § 76-6-301 (robbery; no standalone carjacking statute found)", jurisdiction: "UT", url: "https://codes.findlaw.com/ut/title-76-utah-criminal-code/ut-code-sect-76-6-301.html" },
      { citation: "Nev. Rev. Stat. § 200.380 (robbery; no standalone carjacking statute found)", jurisdiction: "NV", url: "https://www.leg.state.nv.us/nrs/NRS-200.html" },
      { citation: "Iowa Code § 711.3 (robbery, second degree; no standalone carjacking statute found)", jurisdiction: "IA", url: "https://www.legis.iowa.gov/docs/code/711.3.pdf" },
      { citation: "Ark. Code Ann. § 5-12-102 (robbery; no standalone carjacking statute found)", jurisdiction: "AR", url: "https://codes.findlaw.com/ar/title-5-criminal-offenses/ar-code-sect-5-12-102/" },
      { citation: "Miss. Code Ann. §§ 97-3-73, 97-3-75 (robbery; no standalone carjacking statute found)", jurisdiction: "MS", url: "https://codes.findlaw.com/ms/title-97-crimes/ms-code-sect-97-3-75/" },
      { citation: "Kan. Stat. Ann. § 21-5420 (robbery; no standalone carjacking statute found)", jurisdiction: "KS", url: "https://www.ksrevisor.gov/statutes/chapters/ch21/021_054_0020.html" },
      { citation: "Neb. Rev. Stat. § 28-324 (robbery; no standalone carjacking statute found)", jurisdiction: "NE", url: "https://nebraskalegislature.gov/laws/statutes.php?statute=28-324" },
      { citation: "Idaho Code §§ 18-6501, 18-6503 (robbery; no standalone carjacking statute found)", jurisdiction: "ID", url: "https://legislature.idaho.gov/statutesrules/idstat/Title18/T18CH65/SECT18-6503/" },
      { citation: "W. Va. Code § 61-2-12 (robbery; no standalone carjacking statute found)", jurisdiction: "WV", url: "https://code.wvlegislature.gov/61-2-12/" },
      { citation: "Haw. Rev. Stat. § 708-841 (robbery, second degree; no standalone carjacking statute found)", jurisdiction: "HI", url: "https://law.onecle.com/hawaii/title-37/708-841.html" },
      { citation: "N.H. Rev. Stat. Ann. § 636:1 (robbery; no standalone carjacking statute found)", jurisdiction: "NH", url: "https://gc.nh.gov/rsa/html/LXII/636/636-1.htm" },
      { citation: "17-A M.R.S. § 651 (robbery; no standalone carjacking statute found)", jurisdiction: "ME", url: "https://legislature.maine.gov/statutes/17-A/title17-Asec651.html" },
      { citation: "Mont. Code Ann. § 45-5-401 (robbery; no standalone carjacking statute found)", jurisdiction: "MT", url: "https://mca.legmt.gov/bills/mca/title_0450/chapter_0050/part_0040/section_0010/0450-0050-0040-0010.html" },
      { citation: "R.I. Gen. Laws § 11-39-1 (robbery; no standalone carjacking statute found)", jurisdiction: "RI", url: "http://webserver.rilegislature.gov/Statutes/TITLE11/11-39/11-39-1.HTM" },
      { citation: "11 Del. C. § 832 (robbery, first degree); no standalone carjacking statute found", jurisdiction: "DE", url: "https://codes.findlaw.com/de/title-11-crimes-and-criminal-procedure/de-code-sect-11-832/" },
      { citation: "N.D. Cent. Code § 12.1-22-01 (robbery); no standalone carjacking statute found", jurisdiction: "ND", url: "https://www.ndlegis.gov/cencode/t12-1c22.pdf" },
      { citation: "13 V.S.A. § 608 (robbery; no standalone carjacking statute found)", jurisdiction: "VT", url: "https://codes.findlaw.com/vt/title-13-crimes-and-criminal-procedure/vt-st-tit-13-sect-608/" },
      { citation: "D.C. Code § 22-2803", jurisdiction: "DC", url: "https://code.dccouncil.gov/us/dc/council/code/sections/22-2803" },
      { citation: "No standalone carjacking statute; robbery and aggravated robbery at Wyo. Stat. § 6-2-401 are the closest analog", jurisdiction: "WY", url: "https://www.wyoleg.gov/statutes/compress/title06.pdf" },
      { citation: "Alaska Stat. § 11.41.500 (robbery in the first degree, no standalone carjacking statute)", jurisdiction: "AK", url: "https://law.onecle.com/alaska/title-11/11.41.500.html" },
      { citation: "N.M. Stat. Ann. § 30-16D-1 (unlawful taking of a vehicle, no standalone carjacking-by-force statute)", jurisdiction: "NM", url: "https://codes.findlaw.com/nm/chapter-30-criminal-offenses/nm-st-sect-30-16d-1/" },
      { citation: "33 L.P.R.A. § 5192(b) (Código Penal art. 190(b), robo agravado)", jurisdiction: "PR", url: "https://www.lexjuris.com/LexLex/Leyes2012/CodigoPenal2012.pdf" }
    ],
    dataConfidence: "high",
    lastVerified: "2026-08",
    notes: "California's carjacking statute (3, 5, or 9 years) is explicitly not a substitute for robbery; the same conduct can be charged under both statutes, though the defendant cannot be punished twice for the identical act. Fresh Tier 2 sourcing project (2026-08): all 10 anchor states (CA, NY, FL, VA, OH, IL, GA, NC, NJ, AZ) plus expansion to the remaining 41 jurisdictions is ongoing.New York has no standalone carjacking statute; forcibly taking a vehicle directly from a person is prosecuted as ordinary robbery under the same degree structure that applies to any other property. Florida's carjacking is a first degree felony up to life regardless of whether the offender was armed, a genuine outlier among the states surveyed so far. Virginia has its own standalone carjacking statute, unlike New York's robbery-based approach, carrying a mandatory minimum of 15 years regardless of weapon use, similar to Florida's weapon-agnostic grading. Ohio does not appear to have a standalone carjacking statute; forcibly taking a vehicle would be prosecuted as aggravated robbery when a weapon or serious harm is involved. Illinois does have its own standalone statute, called vehicular hijacking, a single flat Class 1 felony that draws no armed-vs-unarmed distinction within the base statute at all. Georgia's armed-vs-unarmed carjacking gap is one of the starkest surveyed: a mandatory non-suspendable 10-to-20-year floor when armed, versus a comparatively modest 1-to-10 years when unarmed. North Carolina does not appear to have a standalone carjacking statute; forcibly taking a vehicle would likely be prosecuted as armed robbery instead. New Jersey has one of the nation's earliest standalone carjacking statutes, a flat first degree crime with no lesser unarmed tier regardless of which of four qualifying methods applied. Arizona does not appear to have a standalone carjacking statute; a forcible vehicle taking while armed would likely be prosecuted as ordinary armed robbery. Texas does not appear to have a standalone carjacking statute; a forcible vehicle taking would likely be prosecuted as aggravated robbery. Pennsylvania does have a standalone statute, distinctively requiring only that the taking occur in the presence of the person in lawful possession, with no explicit force or weapon element in the core definition. Michigan has its own standalone statute with no explicit weapon requirement, carrying the same severe life-or-any-term-of-years range as its own kidnapping and arson statutes. Washington does not appear to have a standalone carjacking statute; a forcible vehicle taking would likely be prosecuted as first degree robbery. Massachusetts has its own standalone statute punishing an unsuccessful attempt identically to a completed carjacking, with an armed-firearm floor of 7 years and no stated maximum. Tennessee does not appear to have a standalone carjacking statute; it would likely be prosecuted as especially aggravated robbery, requiring both a deadly weapon and serious bodily injury. Indiana does not appear to have a standalone carjacking statute; forcibly taking a vehicle would likely be prosecuted as robbery. Missouri likewise does not appear to have a standalone carjacking statute; it would meet the definition of first degree robbery instead. Maryland's base and armed carjacking share the identical 30-year maximum, with no separate, harsher ceiling for the armed version, and eliminates the permanent-deprivation intent requirement entirely. Wisconsin has no standalone carjacking statute, confirmed directly by a court-of-appeals annotation applying ordinary robbery law to vehicle takings by force. Colorado does not appear to have a standalone carjacking statute; it would likely be prosecuted as aggravated robbery, an 'extraordinary risk crime.' Minnesota's second-degree tier reaches even merely IMPLYING possession of a weapon by word or act, still a serious felony despite nothing ever being displayed. South Carolina has no standalone carjacking statute; armed robbery carries a mandatory minimum 10 years with no parole eligibility before 7 years served. Alabama likewise has no standalone carjacking statute; an armed or injurious vehicle taking is prosecuted as first-degree robbery. Louisiana, unlike most states surveyed, has its own dedicated carjacking statute with a severe 5-year no-parole mandatory minimum even at the base tier. Kentucky has no standalone carjacking statute; an armed or injurious vehicle taking is prosecuted as first-degree robbery. Oregon has no standalone carjacking statute; an armed or injurious vehicle taking is prosecuted under its three-degree robbery framework. Connecticut likewise has no standalone carjacking statute; the armed-robbery path carries a mandatory non-suspendable 5-year minimum. Utah has no standalone carjacking statute; a forcible vehicle taking is prosecuted as robbery, a single flat second-degree felony. Nevada likewise has no standalone carjacking statute; robbery is a single flat Category B felony with no armed/unarmed split. Iowa has no standalone carjacking statute; second-degree robbery is defined as a residual category covering everything not first degree. Arkansas likewise has no standalone carjacking statute; base robbery is a single flat felony with armed scenarios handled separately. Mississippi has no standalone carjacking statute; robbery is a single flat felony reaching up to 15 years. Kansas likewise has no standalone carjacking statute; aggravated robbery reaches severity level 3 when armed or injury results. Nebraska has no standalone carjacking statute; robbery is a single flat felony covering property of any value. Idaho likewise has no standalone carjacking statute; robbery carries an open-ended 5-years-to-life sentencing structure. West Virginia has no standalone carjacking statute; armed robbery carries a mandatory 10-year floor with no stated maximum. Hawaii's robbery statute explicitly names non-consensual vehicle taking within its own text via a 2006 amendment. New Hampshire's top tier is reached by either actually being armed or merely appearing armed to the victim's reasonable perception. Maine has a finely graded five-path structure where intentional force, injury, or being armed each independently reach the top felony class. Montana has a genuinely wide single 2-to-40-year range rather than a tiered degree structure. Rhode Island's first-degree tier combines a weapon, injury, or elderly victim into one severe 10-year-to-life mandatory minimum. Delaware has no separate carjacking offense; forcibly taking a vehicle is prosecuted as first-degree robbery with its own mandatory minimum. North Dakota likewise has no separate carjacking offense; forcibly taking a vehicle is prosecuted as robbery, graded in three tiers by the weapon actually used. Vermont has no separate carjacking offense; forcibly taking a vehicle is prosecuted under the same 'Assault and Robbery' statute used for any robbery. DC is the first jurisdiction surveyed in this project with a genuine, standalone carjacking statute, carrying its own severe mandatory minimums separate from ordinary robbery. Wyoming has no carjacking-specific offense, prosecuting a forcibly taken vehicle as ordinary or aggravated robbery instead. Alaska likewise has no dedicated carjacking statute, reaching first degree robbery only when the offender is armed or claims to be armed. New Mexico's closest equivalent, 'unlawful taking of a vehicle,' requires no force at all, closer to grand theft auto than a true carjacking offense. Puerto Rico folds a vehicle taken by force into aggravated robbery as one of six independent triggers, alongside using a minor as an accomplice or binding the victim.",
  },
  // ── Vehicular Homicide / Criminally Negligent Homicide / Reckless Homicide ─
  {
    chargePattern: /vehicular.homicide|criminally.negligent.homicide|reckless.homicide|negligent.homicide/i,
    slug: "vehicular-homicide",
    plainSummary: "These charges mean the prosecutor believes you caused another person's death through reckless or criminally negligent conduct, most commonly while driving. This is different from murder or manslaughter's usual focus on intent: the state does not have to prove you meant to hurt anyone, only that your disregard for an obvious, serious risk to human life was extreme enough to be treated as criminal rather than as an ordinary accident or civil negligence claim.",
    keyTerms: [
      {
        term: "Criminal Negligence",
        plainMeaning: "Acting with such extreme carelessness about human life that it goes beyond a simple mistake and becomes criminal, a much higher bar than the negligence used in a civil lawsuit",
        example: "Racing through a school zone at 90 mph and striking a pedestrian: the recklessness is so extreme it's treated as criminal, unlike an ordinary rear-end fender-bender"
      },
      {
        term: "DUI Aggravation",
        plainMeaning: "Causing a death while driving under the influence of alcohol or drugs typically triggers a separate, more serious version of this charge with a substantially higher sentencing range",
        example: "A vehicular homicide charge where the driver's BAC was over the legal limit is charged and sentenced more severely than the same crash caused by ordinary distracted driving"
      },
      {
        term: "Proximate Cause",
        plainMeaning: "The state must prove your reckless or negligent conduct was a direct and foreseeable cause of the death, not just that a death happened to occur near you",
        example: "If the victim's own reckless conduct, or an unrelated mechanical failure, was the actual cause of the crash, that can break the chain of proximate cause"
      }
    ],
    degreeContext: "Sentences typically range from 1 to 15 years depending on the state and whether aggravating factors like DUI, excessive speed, or a prior record are present. Some states grade this as its own homicide offense with its own sentencing range; others fold it into the involuntary manslaughter category instead. A DUI-involved death frequently carries a mandatory minimum sentence that a non-impaired negligent death does not.",
    sources: [
      { citation: "Cal. Penal Code § 191.5", jurisdiction: "CA", url: "https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=PEN&sectionNum=191.5." },
      { citation: "N.Y. Penal Law § 125.12 (2nd degree)", jurisdiction: "NY", url: "https://www.nysenate.gov/legislation/laws/PEN/125.12" },
      { citation: "Fla. Stat. § 782.071", jurisdiction: "FL", url: "https://www.flsenate.gov/Laws/Statutes/2024/782.071" },
      { citation: "Va. Code Ann. § 18.2-36.1", jurisdiction: "VA", url: "https://law.lis.virginia.gov/vacode/18.2-36.1/" },
      { citation: "Ohio Rev. Code § 2903.06", jurisdiction: "OH", url: "https://codes.ohio.gov/ohio-revised-code/section-2903.06" },
      { citation: "720 ILCS 5/9-3 (reckless homicide)", jurisdiction: "IL", url: "https://codes.findlaw.com/il/chapter-720-criminal-offenses/il-st-sect-720-5-9-3/" },
      { citation: "O.C.G.A. § 40-6-393 (homicide by vehicle)", jurisdiction: "GA", url: "https://codes.findlaw.com/ga/title-40-motor-vehicles-and-traffic/ga-code-sect-40-6-393/" },
      { citation: "N.C. Gen. Stat. § 20-141.4 (death by vehicle)", jurisdiction: "NC", url: "https://www.ncleg.gov/EnactedLegislation/Statutes/HTML/BySection/Chapter_20/GS_20-141.4.html" },
      { citation: "N.J.S.A. 2C:11-5 (reckless vehicular homicide)", jurisdiction: "NJ", url: "https://codes.findlaw.com/nj/title-2c-the-new-jersey-code-of-criminal-justice/nj-st-sect-2c-11-5/" },
      { citation: "A.R.S. § 13-1103 (manslaughter, no distinct vehicular-homicide statute found)", jurisdiction: "AZ", url: "https://codes.findlaw.com/az/title-13-criminal-code/az-rev-st-sect-13-1103/" },
      { citation: "Tex. Penal Code § 49.08 (intoxication manslaughter)", jurisdiction: "TX", url: "https://codes.findlaw.com/tx/penal-code/penal-sect-49-08/" },
      { citation: "75 Pa.C.S. § 3732 (homicide by vehicle); § 3735 (homicide by vehicle while DUI)", jurisdiction: "PA", url: "https://law.onecle.com/pennsylvania/title-75/3732.html" },
      { citation: "MCL § 257.625(4) (OWI causing death)", jurisdiction: "MI", url: "https://law.onecle.com/michigan/chapter-257/257.625.html" },
      { citation: "RCW 46.61.520", jurisdiction: "WA", url: "https://app.leg.wa.gov/rcw/default.aspx?cite=46.61.520" },
      { citation: "M.G.L. c. 90, § 24G", jurisdiction: "MA", url: "https://malegislature.gov/Laws/GeneralLaws/PartI/TitleXIV/Chapter90/Section24G" },
      { citation: "Tenn. Code Ann. § 39-13-213", jurisdiction: "TN", url: "https://codes.findlaw.com/tn/title-39-criminal-offenses/tn-code-sect-39-13-213/" },
      { citation: "Ind. Code § 9-30-5-5 (operating while intoxicated causing death)", jurisdiction: "IN", url: "https://codes.findlaw.com/in/title-9-motor-vehicles/in-code-sect-9-30-5-5/" },
      { citation: "Mo. Rev. Stat. § 565.024 (involuntary manslaughter, first degree, no distinct vehicular-homicide statute found)", jurisdiction: "MO", url: "https://revisor.mo.gov/main/OneSection.aspx?section=565.024" },
      { citation: "Md. Code, Crim. Law § 2-209 (gross negligence); § 2-503 (while under the influence)", jurisdiction: "MD", url: "https://mgaleg.maryland.gov/mgawebsite/Laws/StatuteText?article=gcr&section=2-209&enactments=false" },
      { citation: "Wis. Stat. § 940.09 (homicide by intoxicated use of a vehicle or firearm)", jurisdiction: "WI", url: "https://docs.legis.wisconsin.gov/document/statutes/940.09" },
      { citation: "C.R.S. § 18-3-106", jurisdiction: "CO", url: "https://codes.findlaw.com/co/title-18-criminal-code/co-rev-st-sect-18-3-106/" },
      { citation: "Minn. Stat. § 609.2112 (criminal vehicular homicide)", jurisdiction: "MN", url: "https://www.revisor.mn.gov/statutes/cite/609.2112" },
      { citation: "S.C. Code Ann. § 56-5-2910 (section number per standard legal reference; not independently fetched)", jurisdiction: "SC", url: "https://www.scstatehouse.gov/code/t56c005.php" },
      { citation: "Ala. Code § 13A-6-4 (criminally negligent homicide, vehicle enhancement)", jurisdiction: "AL", url: "https://law.onecle.com/alabama/title-13a/13A-6-4.html" },
      { citation: "La. Rev. Stat. § 14:32.1", jurisdiction: "LA", url: "https://codes.findlaw.com/la/revised-statutes/la-rev-stat-tit-14-sect-32-1/" },
      { citation: "Ky. Rev. Stat. Ann. § 507.050 (reckless homicide, no standalone vehicular-homicide statute found)", jurisdiction: "KY", url: "https://codes.findlaw.com/ky/title-l-kentucky-penal-code/ky-rev-st-sect-507-050.html" },
      { citation: "Or. Rev. Stat. § 163.149 (aggravated vehicular homicide)", jurisdiction: "OR", url: "https://www.oregonlegislature.gov/bills_laws/ors/ors163.html" },
      { citation: "Conn. Gen. Stat. § 53a-56b (manslaughter, second degree, with a motor vehicle)", jurisdiction: "CT", url: "https://codes.findlaw.com/ct/title-53a-penal-code/ct-gen-st-sect-53a-56b.html" },
      { citation: "Utah Code Ann. § 76-5-207 (automobile homicide)", jurisdiction: "UT", url: "https://codes.findlaw.com/ut/title-76-utah-criminal-code/ut-code-sect-76-5-207.html" },
      { citation: "Nev. Rev. Stat. § 484B.657 (vehicular manslaughter)", jurisdiction: "NV", url: "https://www.leg.state.nv.us/nrs/NRS-484B.html" },
      { citation: "Iowa Code § 707.6A (homicide or serious injury by vehicle)", jurisdiction: "IA", url: "https://www.legis.iowa.gov/docs/code/707.6A.pdf" },
      { citation: "Ark. Code Ann. § 5-10-105 (negligent homicide)", jurisdiction: "AR", url: "https://codes.findlaw.com/ar/title-5-criminal-offenses/ar-code-sect-5-10-105/" },
      { citation: "Miss. Code Ann. § 63-11-30(5) (aggravated DUI causing death)", jurisdiction: "MS", url: "https://codes.findlaw.com/ms/title-63-motor-vehicles-and-traffic-regulations/ms-code-sect-63-11-30/" },
      { citation: "Kan. Stat. Ann. § 21-5406", jurisdiction: "KS", url: "https://www.ksrevisor.gov/statutes/chapters/ch21/021_054_0006.html" },
      { citation: "Neb. Rev. Stat. § 28-306 (motor vehicle homicide)", jurisdiction: "NE", url: "https://nebraskalegislature.gov/laws/statutes.php?statute=28-306" },
      { citation: "Idaho Code §§ 18-4006(3), 18-4007(3) (vehicular manslaughter)", jurisdiction: "ID", url: "https://legislature.idaho.gov/statutesrules/idstat/Title18/T18CH40/SECT18-4007/" },
      { citation: "W. Va. Code § 17C-5-2(b) (DUI causing death)", jurisdiction: "WV", url: "https://code.wvlegislature.gov/17C-5-2/" },
      { citation: "Haw. Rev. Stat. § 707-702.5 (negligent homicide, first degree)", jurisdiction: "HI", url: "https://law.onecle.com/hawaii/title-37/707-702.5.html" },
      { citation: "N.H. Rev. Stat. Ann. § 630:3", jurisdiction: "NH", url: "https://gc.nh.gov/rsa/html/LXII/630/630-3.htm" },
      { citation: "29-A M.R.S. § 2411(1-A)(D) (OUI causing death)", jurisdiction: "ME", url: "https://legislature.maine.gov/statutes/29-A/title29-Asec2411.html" },
      { citation: "Mont. Code Ann. § 45-5-106 (vehicular homicide while under the influence)", jurisdiction: "MT", url: "https://mca.legmt.gov/bills/mca/title_0450/chapter_0050/part_0010/section_0060/0450-0050-0010-0060.html" },
      { citation: "R.I. Gen. Laws § 31-27-2.2 (driving under the influence, death resulting)", jurisdiction: "RI", url: "http://webserver.rilegislature.gov/Statutes/TITLE31/31-27/31-27-2.2.HTM" },
      { citation: "11 Del. C. § 630A (vehicular homicide, first degree)", jurisdiction: "DE", url: "https://delcode.delaware.gov/title11/c005/sc02/index.html" },
      { citation: "N.D. Cent. Code § 12.1-16-03 (negligent homicide); no standalone vehicular homicide statute found", jurisdiction: "ND", url: "https://www.ndlegis.gov/cencode/t12-1c16.pdf" },
      { citation: "23 V.S.A. § 1091(b) (grossly negligent operation, death resulting)", jurisdiction: "VT", url: "https://codes.findlaw.com/vt/title-23-motor-vehicles/vt-st-tit-23-sect-1091/" },
      { citation: "D.C. Code §§ 50-2203.01, 50-2203.02", jurisdiction: "DC", url: "https://code.dccouncil.gov/us/dc/council/code/sections/50-2203.01" },
      { citation: "Wyo. Stat. § 6-2-106", jurisdiction: "WY", url: "https://www.wyoleg.gov/statutes/compress/title06.pdf" },
      { citation: "No standalone Alaska vehicular-homicide statute identified; charged as manslaughter (Alaska Stat. § 11.41.120)", jurisdiction: "AK", url: "https://law.onecle.com/alaska/title-11/11.41.120.html" },
      { citation: "N.M. Stat. Ann. § 66-8-101 (homicide by vehicle)", jurisdiction: "NM", url: "https://codes.findlaw.com/nm/chapter-66-motor-vehicles/nm-st-sect-66-8-101/" },
      { citation: "33 L.P.R.A. § 4737 (Código Penal art. 96, homicidio negligente)", jurisdiction: "PR", url: "https://www.lexjuris.com/LexLex/Leyes2012/CodigoPenal2012.pdf" }
    ],
    dataConfidence: "high",
    lastVerified: "2026-08",
    notes: "California's vehicular-homicide-equivalent offense is specifically tied to DUI (gross vehicular manslaughter while intoxicated, 4/6/10 years, rising to 15-to-life with a qualifying prior); a separate ordinary-negligence DUI-death subsection caps at 4 years, and non-DUI vehicular manslaughter is governed by a different statute (§ 192(c)) not covered here. Fresh Tier 2 sourcing project (2026-08): all 10 anchor states (CA, NY, FL, VA, OH, IL, GA, NC, NJ, AZ) plus expansion to the remaining 41 jurisdictions is ongoing.New York's base vehicular-homicide offense, like California's, is tied specifically to impaired driving, with a rebuttable presumption that proven intoxication caused the death; a separate first-degree statute exists for aggravated circumstances not independently confirmed to subsection-level detail in this pass. Florida's vehicular homicide has no DUI element at all, unlike California and New York; it turns purely on reckless operation, with a first degree felony enhancement specifically for leaving the scene. Virginia, like California, ties this offense specifically to DUI, escalating to a mandatory one-year-minimum aggravated tier when the conduct showed a gross, wanton, and culpable disregard for human life. Ohio splits this into three separately NAMED offenses by culpability, aggravated vehicular homicide (OVI/reckless), vehicular homicide (ordinary negligence, with a mandatory minimum 15 days in jail), and vehicular manslaughter (minor-misdemeanor traffic violation), rather than one statute with internal tiers. Illinois calls this 'reckless homicide' and explicitly permits the fact-finder to INFER recklessness itself from a co-occurring DUI violation, lowering the practical proof burden for the DUI-enhanced tier. Georgia's harshest tier (5-20 years, mandatory minimum 1 year served) is reserved specifically for a death caused by a declared habitual traffic violator driving on a revoked license. North Carolina uses six separately defined subsections rather than a simple base/aggravated split, and expressly bars prosecuting both this offense and manslaughter for the same incident. New Jersey includes a distinctive downward path: proving the ONLY reckless conduct was failing to maintain a single lane reduces the offense all the way to third degree. Arizona is a genuine outlier: it does not appear to have any distinct vehicular-homicide or DUI-death statute at all; a reckless driving death would be prosecuted as ordinary manslaughter with no vehicle-specific element. Texas's dedicated DUI-death statute also covers aircraft, watercraft, and amusement rides operated while intoxicated, not just motor vehicles. Pennsylvania's base homicide-by-vehicle statute explicitly EXCLUDES DUI violations from its own coverage, routing DUI deaths to a separate, harsher statute with a per-victim consecutive mandatory minimum. Michigan's DUI-death statute lives in the Vehicle Code and layers a high-BAC-plus-prior enhancement onto the same 15-year base as a separate emergency-responder-victim enhancement. Washington already covers DUI, reckless driving, AND mere disregard for others' safety under one flat Class A felony, adding a flat 2 years per prior DUI-related offense on top. Massachusetts combines impairment with recklessness in an unusual three-tier structure, with the harshest tier requiring BOTH DUI and reckless/negligent driving together. Tennessee builds a granular mandatory-minimum ladder tied directly to the defendant's number of prior alcohol-related convictions, from 48 hours up to 150 consecutive days. Indiana separately criminalizes causing the death of a LAW ENFORCEMENT ANIMAL under the same impaired-driving conditions, a distinctive companion provision. Missouri is a genuine outlier: it does not appear to have any distinct vehicular-homicide or DWI-death statute at all, relying on general involuntary manslaughter instead. Maryland has a genuinely inverted severity structure: its non-DUI gross-negligence statute carries a HIGHER maximum than its specifically DUI-tied statute. Wisconsin is a structural outlier: this single statute covers BOTH intoxicated vehicle operation AND intoxicated firearm handling causing death under the identical section. Colorado explicitly labels its DUI path a STRICT LIABILITY crime directly in the statute's text, and grades it more severely than reckless or impaired driving alone. Minnesota lists a genuinely unusual path: causing death while driving a vehicle with a mechanical defect a peace officer had previously cited, regardless of impairment or recklessness. South Carolina's official code page truncates before reaching this section; the citation is directional and not independently source-verified this pass. Alabama repealed its dedicated vehicular-homicide statute in 2014; this conduct is now prosecuted under criminally negligent homicide, enhanced to felony when a DUI driver caused the death. Louisiana has its own dedicated DUI-specific vehicular homicide statute, with a BAC over 0.20% requiring sentencing as a violent-crime offender. Kentucky has no distinct vehicular-homicide statute; a DUI-caused death is prosecuted as reckless homicide, with the DUI's own mandatory minimums separately increased. Oregon's most severe tier is reserved specifically for a repeat offender with a prior vehicular homicide or assault conviction. Connecticut layers a mandatory 1-year license suspension and 2-year ignition interlock requirement directly into the penal code sentencing statute. Utah has the lowest per se BAC threshold of any state surveyed in this project, 0.05%, the first state in the nation to adopt that lower limit in 2018. Nevada's official statute page truncates before this section; the citation is confirmed via table of contents, including a new work-zone enhancement effective July 1, 2026, but full text was not independently fetched this pass. Iowa treats electronic-device use while driving as prima facie evidence of reckless driving for this charge. Arkansas has a distinctive fatigue-based path: 24+ hours without sleep reaches the same felony tier as intoxicated driving. Mississippi applies the identical adult per se BAC threshold to underage drivers who negligently cause a death. Kansas defines the culpability standard precisely as a 'material deviation,' exceeding simple negligence but short of gross negligence. Nebraska grades by which specific traffic statute was violated, with a felony conviction carrying a mandatory 15-year license revocation. Idaho reaches a mandatory 10-to-25-year sentence specifically for a repeat offender with a prior DUI or drug-related conviction. West Virginia splits DUI-caused death by a 'deliberate disregard for safety' finding, doubling the mandatory minimum sentence when present. Hawaii independently reaches the same felony tier for negligently killing a pedestrian or cyclist, regardless of impairment. New Hampshire's impaired-driving-death tier carries an indefinite license revocation with a mandatory 7-year minimum wait to reapply. Maine's statute clarifies the state need only prove operation caused the death, not that impairment itself was the cause. Montana explicitly excludes this from being charged as deliberate homicide, and bars any deferred sentencing. Rhode Island names toluene, an inhalant solvent, as its own listed impairing substance alongside alcohol and drugs. Delaware splits vehicular homicide into two full degrees by the actor's mental state, mirroring its broader homicide-grading pattern. North Dakota has no distinct vehicular homicide statute at all; a driving death is prosecuted under the same general negligent-homicide statute used for any other death. Vermont's statute reaches up to 15 years for grossly negligent operation causing death, and allows a separate conviction for each person killed or injured in the same incident. DC's negligent homicide statute is explicitly a lesser-included offense within vehicular manslaughter, letting a jury that acquits on manslaughter still convict on negligent homicide. Wyoming's base vehicular-homicide offense is an unusually lenient misdemeanor capped at 1 year, escalating to a felony only when aggravating circumstances are present. Alaska has no standalone vehicular-homicide statute at all after a full review of its DUI and reckless-driving provisions, prosecuting such deaths as ordinary manslaughter instead. New Mexico keys its penalty to the underlying cause of death rather than a single flat offense, with an intoxication-caused death reaching its most severe tier. Puerto Rico folds vehicular homicide into its general negligent-homicide statute as two of three graded paths, with a DUI-caused death carrying the harshest fixed 15-year term despite living inside the general homicide article rather than a dedicated vehicle-specific one.",
  },
  // ── Assault (generic / lower degree / on officer) ─────────────────────────
  {
    chargePattern: /^assault\b(?!.*(?:deadly|first|second|third|aggravated|domestic|family|sexual))/i,
    slug: "assault-generic",
    plainSummary: "An assault charge means you are accused of intentionally causing bodily injury to another person, or placing them in reasonable fear of imminent harm. Lower-degree assault charges typically involve minor physical contact or threats without a weapon. Assault on a peace officer is a more serious variant that applies when the victim is a police officer, sheriff, or other law enforcement official acting in their official capacity.",
    keyTerms: [
      {
        term: "Bodily Injury",
        plainMeaning: "Any physical pain or harm to the body, even minor: a bruise, scratch, or nosebleed qualifies",
        example: "Punching someone and leaving a bruise satisfies the bodily injury element even without a hospital visit"
      },
      {
        term: "Reasonable Apprehension",
        plainMeaning: "Making someone genuinely believe they were about to be hurt, even without touching them",
        example: "Raising your fist and stepping toward someone who then steps back in fear"
      },
      {
        term: "Peace Officer",
        plainMeaning: "A law enforcement official performing their duties: police officers, sheriffs, corrections officers, and sometimes probation officers",
        example: "Pushing a police officer who is arresting you elevates the assault to 'assault on a peace officer,' a more serious felony"
      }
    ],
    degreeContext: "Generic or misdemeanor-level assault (4th/5th degree or Class B/D) typically carries fines and up to 90 days to one year in jail. Assault on a peace officer is usually a felony regardless of injury level, carrying 1–5 years. The presence of any weapon or serious injury shifts the charge to aggravated assault, which carries much higher sentences."
  },
  // ── Conspiracy / Accessory / Aiding & Abetting / Criminal Attempt ─────────
  {
    chargePattern: /conspiracy(?!.*commit\s+a\s+federal\s+offense.*already)|accessory.after.the.fact|aiding.and.abetting|accomplice.liability|criminal.solicitation|criminal.street.gang|^criminal.attempt/i,
    slug: "conspiracy-accessory-attempt",
    plainSummary: "These charges hold you legally responsible for a crime even if you were not the one who carried out the final act. Conspiracy means you agreed with at least one other person to commit a crime and at least one of you took a step toward doing it. Aiding and abetting means you helped someone commit a crime. Being an accessory after the fact means you helped a criminal escape or avoid arrest after the crime was committed. Criminal attempt means you took a substantial step toward committing a crime, even if it was never completed.",
    keyTerms: [
      {
        term: "Agreement (Conspiracy)",
        plainMeaning: "Two or more people reaching an understanding to commit a crime together. It doesn't have to be in writing or even explicit",
        example: "Verbally agreeing with a friend to rob a store is a conspiracy, even if you never go through with it"
      },
      {
        term: "Overt Act",
        plainMeaning: "A concrete action taken in furtherance of the conspiracy, required to prove the agreement was real",
        example: "Buying zip ties and rope in preparation for the planned crime counts as an overt act"
      },
      {
        term: "Accomplice Liability",
        plainMeaning: "When you help someone commit a crime, you can be charged with the same crime as if you did it yourself",
        example: "Driving the getaway car makes you liable for the robbery even if you never entered the store"
      }
    ],
    degreeContext: "Conspiracy and aiding-and-abetting charges typically carry the same sentence as the underlying crime. Being an accessory after the fact carries a lesser sentence, usually half the maximum of the crime helped. Criminal attempt is also typically punished at half the full sentence. The Armed Career Criminal Act (federal) mandates a 15-year minimum for defendants with three prior violent felony or drug trafficking convictions."
  },
  // ── Contempt / Violation of Probation or Protective Order ─────────────────
  {
    chargePattern: /contempt.of.court|criminal.contempt|violation.of.(?:probation|order.of.protection|protective.order)|dvpo.violation|probation.violation/i,
    slug: "contempt-probation-violation",
    plainSummary: "These charges mean you are accused of disobeying a direct order from a court. Contempt of court covers refusing to follow a judge's ruling or disrupting court proceedings. A probation violation means you broke one or more conditions set when you were placed on probation instead of prison. A violation of a protective or restraining order means you contacted, approached, or otherwise violated the specific restrictions the order imposed.",
    keyTerms: [
      {
        term: "Probation Conditions",
        plainMeaning: "The specific rules you agreed to follow in exchange for probation instead of jail. These may include regular check-ins, drug testing, curfews, and no new arrests",
        example: "Testing positive for drugs when your probation conditions require you to stay clean"
      },
      {
        term: "Protective Order",
        plainMeaning: "A court order forbidding you from contacting or coming near a specific person, often issued in domestic violence cases",
        example: "Sending a text message to someone protected by a no-contact order violates the order even if the message seems harmless"
      },
      {
        term: "Willful Violation",
        plainMeaning: "You knew about the order and consciously chose to break it. Accidental or inadvertent contact may be a defense",
        example: "Running into the protected person at a grocery store by accident is different from going to their home"
      }
    ],
    degreeContext: "Contempt of court can result in fines or short jail stays (civil contempt) or criminal charges with up to one year in jail. Probation violations can result in your probation being revoked and your original suspended sentence being imposed, meaning you go to jail or prison for the original crime. Protective order violations are typically misdemeanors for first offenses but escalate to felonies with repeat violations or when accompanied by violence."
  },
  // ── Stalking / Harassment / Terroristic Threats ───────────────────────────
  {
    chargePattern: /stalking|harassment|terroristic.threat|threatening.and.intimidating|menacing/i,
    slug: "stalking-harassment",
    plainSummary: "These charges involve conduct that caused another person to reasonably fear for their safety. Stalking typically requires a pattern of repeated unwanted contact or surveillance. Harassment covers persistent unwanted communication or conduct intended to alarm or distress. Terroristic threats involve communicating an intent to commit violence to terrorize a person or group. The threat does not have to be carried out. The prosecutor must show the victim's fear was reasonable and that you caused it intentionally.",
    keyTerms: [
      {
        term: "Pattern of Conduct",
        plainMeaning: "A series of acts, not just one incident, that together establish a course of behavior",
        example: "Showing up at someone's home, then their workplace, then their gym over the course of two weeks"
      },
      {
        term: "Reasonable Fear",
        plainMeaning: "Fear that a normal person in the same situation would also feel, not just the specific victim's personal reaction",
        example: "Sending messages saying 'I know where you sleep' would cause most people to fear for their safety"
      },
      {
        term: "Terroristic Threat",
        plainMeaning: "A communication, spoken, written, or electronic, that threatens violence against a person or group to cause terror or coerce action",
        example: "Calling someone and saying you will harm them if they testify in court, even if you have no intention of following through"
      }
    ],
    degreeContext: "First-offense harassment or stalking is typically a misdemeanor with fines and up to one year in jail. A prior stalking conviction, use of a weapon, violation of a protective order while stalking, or targeting a minor or public official elevates it to a felony with 2–5 years or more. Terroristic threats are usually felonies from the first offense.",
    sources: [
      { citation: "Cal. Penal Code § 646.9", jurisdiction: "CA", url: "https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=PEN&sectionNum=646.9." },
      { citation: "N.Y. Penal Law § 120.45", jurisdiction: "NY", url: "https://www.nysenate.gov/legislation/laws/PEN/120.45" },
      { citation: "Fla. Stat. § 784.048", jurisdiction: "FL", url: "https://www.flsenate.gov/Laws/Statutes/2024/784.048" },
      { citation: "Va. Code Ann. § 18.2-60.3", jurisdiction: "VA", url: "https://law.lis.virginia.gov/vacode/18.2-60.3/" },
      { citation: "Ohio Rev. Code § 2903.211 (menacing by stalking)", jurisdiction: "OH", url: "https://codes.ohio.gov/ohio-revised-code/section-2903.211" },
      { citation: "720 ILCS 5/12-7.3", jurisdiction: "IL", url: "https://codes.findlaw.com/il/chapter-720-criminal-offenses/il-st-sect-720-5-12-7-3/" },
      { citation: "O.C.G.A. § 16-5-90", jurisdiction: "GA", url: "https://codes.findlaw.com/ga/title-16-crimes-and-offenses/ga-code-sect-16-5-90/" },
      { citation: "N.C. Gen. Stat. § 14-277.3A", jurisdiction: "NC", url: "https://www.ncleg.gov/EnactedLegislation/Statutes/HTML/BySection/Chapter_14/GS_14-277.3A.html" },
      { citation: "N.J.S.A. 2C:12-10", jurisdiction: "NJ", url: "https://codes.findlaw.com/nj/title-2c-the-new-jersey-code-of-criminal-justice/nj-st-sect-2c-12-10/" },
      { citation: "A.R.S. § 13-2923", jurisdiction: "AZ", url: "https://codes.findlaw.com/az/title-13-criminal-code/az-rev-st-sect-13-2923/" },
      { citation: "Tex. Penal Code § 42.072", jurisdiction: "TX", url: "https://codes.findlaw.com/tx/penal-code/penal-sect-42-072/" },
      { citation: "18 Pa.C.S. § 2709.1", jurisdiction: "PA", url: "https://law.onecle.com/pennsylvania/title-18/2709.1.html" },
      { citation: "MCL § 750.411h", jurisdiction: "MI", url: "https://law.onecle.com/michigan/chapter-750/750.411h.html" },
      { citation: "RCW 9A.46.110", jurisdiction: "WA", url: "https://app.leg.wa.gov/rcw/default.aspx?cite=9A.46.110" },
      { citation: "M.G.L. c. 265, § 43", jurisdiction: "MA", url: "https://malegislature.gov/Laws/GeneralLaws/PartIV/TitleI/Chapter265/Section43" },
      { citation: "Tenn. Code Ann. § 39-17-315", jurisdiction: "TN", url: "https://codes.findlaw.com/tn/title-39-criminal-offenses/tn-code-sect-39-17-315/" },
      { citation: "Ind. Code § 35-45-10-5", jurisdiction: "IN", url: "https://codes.findlaw.com/in/title-35-criminal-law-and-procedure/in-code-sect-35-45-10-5/" },
      { citation: "Mo. Rev. Stat. § 565.225 (stalking, first degree)", jurisdiction: "MO", url: "https://revisor.mo.gov/main/OneSection.aspx?section=565.225" },
      { citation: "Md. Code, Crim. Law § 3-802", jurisdiction: "MD", url: "https://mgaleg.maryland.gov/mgawebsite/Laws/StatuteText?article=gcr&section=3-802&enactments=false" },
      { citation: "Wis. Stat. § 940.32", jurisdiction: "WI", url: "https://docs.legis.wisconsin.gov/document/statutes/940.32" },
      { citation: "C.R.S. § 18-3-602", jurisdiction: "CO", url: "https://codes.findlaw.com/co/title-18-criminal-code/co-rev-st-sect-18-3-602/" },
      { citation: "Minn. Stat. § 609.749", jurisdiction: "MN", url: "https://www.revisor.mn.gov/statutes/cite/609.749" },
      { citation: "S.C. Code Ann. § 16-3-1700 (section number per standard legal reference; not independently fetched)", jurisdiction: "SC", url: "https://www.scstatehouse.gov/code/t16c003.php" },
      { citation: "Ala. Code § 13A-6-90 (stalking, first degree)", jurisdiction: "AL", url: "https://law.onecle.com/alabama/title-13a/13A-6-90.html" },
      { citation: "La. Rev. Stat. § 14:40.2", jurisdiction: "LA", url: "https://codes.findlaw.com/la/revised-statutes/la-rev-stat-tit-14-sect-40-2/" },
      { citation: "Ky. Rev. Stat. Ann. § 508.140 (stalking, first degree)", jurisdiction: "KY", url: "https://codes.findlaw.com/ky/title-l-kentucky-penal-code/ky-rev-st-sect-508-140.html" },
      { citation: "Or. Rev. Stat. § 163.732", jurisdiction: "OR", url: "https://www.oregonlegislature.gov/bills_laws/ors/ors163.html" },
      { citation: "Conn. Gen. Stat. § 53a-181e (stalking, third degree)", jurisdiction: "CT", url: "https://codes.findlaw.com/ct/title-53a-penal-code/ct-gen-st-sect-53a-181e.html" },
      { citation: "Utah Code Ann. § 76-5-106.5", jurisdiction: "UT", url: "https://codes.findlaw.com/ut/title-76-utah-criminal-code/ut-code-sect-76-5-106-5.html" },
      { citation: "Nev. Rev. Stat. § 200.575", jurisdiction: "NV", url: "https://www.leg.state.nv.us/nrs/NRS-200.html" },
      { citation: "Iowa Code § 708.11", jurisdiction: "IA", url: "https://www.legis.iowa.gov/docs/code/708.11.pdf" },
      { citation: "Ark. Code Ann. § 5-71-229", jurisdiction: "AR", url: "https://codes.findlaw.com/ar/title-5-criminal-offenses/ar-code-sect-5-71-229/" },
      { citation: "Miss. Code Ann. § 97-3-107", jurisdiction: "MS", url: "https://codes.findlaw.com/ms/title-97-crimes/ms-code-sect-97-3-107/" },
      { citation: "Kan. Stat. Ann. § 21-5427", jurisdiction: "KS", url: "https://www.ksrevisor.gov/statutes/chapters/ch21/021_054_0027.html" },
      { citation: "Neb. Rev. Stat. § 28-311.03 (stalking); § 28-311.04 (penalty)", jurisdiction: "NE", url: "https://nebraskalegislature.gov/laws/statutes.php?statute=28-311.04" },
      { citation: "Idaho Code § 18-7905 (stalking, first degree)", jurisdiction: "ID", url: "https://legislature.idaho.gov/statutesrules/idstat/Title18/T18CH79/SECT18-7905/" },
      { citation: "W. Va. Code § 61-2-9a", jurisdiction: "WV", url: "https://code.wvlegislature.gov/61-2-9a/" },
      { citation: "Haw. Rev. Stat. § 711-1106.5 (harassment by stalking)", jurisdiction: "HI", url: "https://law.onecle.com/hawaii/title-37/711-1106.5.html" },
      { citation: "N.H. Rev. Stat. Ann. § 633:3-a", jurisdiction: "NH", url: "https://gc.nh.gov/rsa/html/LXII/633/633-3-a.htm" },
      { citation: "17-A M.R.S. § 210-A", jurisdiction: "ME", url: "https://legislature.maine.gov/statutes/17-A/title17-Asec210-A.html" },
      { citation: "Mont. Code Ann. § 45-5-220", jurisdiction: "MT", url: "https://mca.legmt.gov/bills/mca/title_0450/chapter_0050/part_0020/section_0200/0450-0050-0020-0200.html" },
      { citation: "R.I. Gen. Laws § 11-59-2", jurisdiction: "RI", url: "http://webserver.rilegislature.gov/Statutes/TITLE11/11-59/11-59-2.HTM" },
      { citation: "11 Del. C. § 1312 (stalking); § 1311 (harassment)", jurisdiction: "DE", url: "https://delcode.delaware.gov/title11/c005/sc07/index.html" },
      { citation: "N.D. Cent. Code §§ 12.1-17-07.1 (stalking), 12.1-17-07 (harassment)", jurisdiction: "ND", url: "https://www.ndlegis.gov/cencode/t12-1c17.pdf" },
      { citation: "13 V.S.A. § 1062 (stalking); § 1063 (aggravated stalking)", jurisdiction: "VT", url: "https://codes.findlaw.com/vt/title-13-crimes-and-criminal-procedure/vt-st-tit-13-sect-1063/" },
      { citation: "D.C. Code §§ 22-3133, 22-3134", jurisdiction: "DC", url: "https://code.dccouncil.gov/us/dc/council/code/sections/22-3134" },
      { citation: "Wyo. Stat. § 6-2-506", jurisdiction: "WY", url: "https://www.wyoleg.gov/statutes/compress/title06.pdf" },
      { citation: "Alaska Stat. § 11.41.260 (first degree)", jurisdiction: "AK", url: "https://law.onecle.com/alaska/title-11/11.41.260.html" },
      { citation: "N.M. Stat. Ann. § 30-3A-3", jurisdiction: "NM", url: "https://codes.findlaw.com/nm/chapter-30-criminal-offenses/nm-st-sect-30-3a-3/" },
      { citation: "33 L.P.R.A. § 4013 (Ley Núm. 284-1999, según enmendada, Ley Contra el Acecho en Puerto Rico)", jurisdiction: "PR", url: "https://www.lexjuris.com/LexLex/Leyes2012/CodigoPenal2012.pdf" }
    ],
    dataConfidence: "high",
    lastVerified: "2026-08",
    notes: "California's stalking statute requires BOTH a repeated harassing course of conduct AND a separate credible threat element, a higher bar than harassment alone; a restraining-order violation or qualifying prior escalates the base misdemeanor directly to a felony. Fresh Tier 2 sourcing project (2026-08): all 10 anchor states (CA, NY, FL, VA, OH, IL, GA, NC, NJ, AZ) plus expansion to the remaining 41 jurisdictions is ongoing.New York's fourth-degree stalking statute expressly defines 'following' to include unauthorized GPS or electronic location tracking, and covers threats to employment through continued workplace contact after a warning to stop. Florida's aggravated stalking felony tier is triggered by a credible threat, a protective order violation, a victim under 16, or a qualifying sex-offense conviction. Virginia builds in a rebuttable presumption of intent whenever the person contacts or follows the target after being told to stop, a lower practical bar than requiring a standalone credible threat. Ohio's menacing-by-stalking statute lists nine separate aggravating facts that each independently trigger felony treatment, a notably broad escalation list. Illinois's base stalking offense is ALREADY a Class 4 felony, unlike most other states surveyed where base stalking is only a misdemeanor. Georgia's statute explicitly does NOT require an overt threat of death or bodily injury to have been made, a notably lower bar, and adds a path for publishing someone's information to cause OTHERS to harass them. North Carolina's first-offense misdemeanor carries MANDATORY supervised probation rather than it being merely available, and violating an existing court order is graded even more seriously than an ordinary repeat offense. New Jersey escalates to third degree specifically when the defendant was already serving a sentence, parole, or probation for any indictable offense, tying severity to unrelated criminal-justice status. Arizona's base stalking offense is already a Class 5 felony with no misdemeanor tier at all, a genuine outlier among states surveyed. Texas's base stalking offense is already a third degree felony with no misdemeanor tier, and explicitly extends 'property' to include pets and assistance animals. Pennsylvania escalates to felony level for a first offense too, specifically when the defendant has a prior conviction against the SAME victim for an unrelated violent crime. Michigan requires the harassment to both objectively warrant distress AND actually cause it in the specific victim, with a rebuttable presumption once contact continues after a request to stop. Washington explicitly states that prior notice is NOT required as a defense and that intent to frighten is NOT a required element for harassment specifically. Massachusetts requires both a pattern of conduct AND a separate threat element together, a higher combined bar than states treating these as alternative paths. Tennessee escalates straight to a felony if the defendant is a registered sex offender, regardless of anything else about the current conduct. Indiana's base stalking offense is already a Level 6 felony with no misdemeanor tier, escalating through seven independent aggravating factors to Level 5. Missouri's version is likewise already a felony at base and explicitly covers 'technological abuse conduct' as its own independently sufficient path. Maryland again classifies this as a misdemeanor yet allows up to 5 years, another instance of its recurring severe-misdemeanor pattern. Wisconsin's base stalking offense is already a Class I felony with no misdemeanor tier, escalating on triggers including unlawfully accessing the victim's personal records. Colorado's base stalking offense is already a Class 5 felony with no misdemeanor tier, and 'Vonnie's Law' mandates a protective order automatically upon arrest, not just conviction. Minnesota separately defines harassment, aggravated harassment, and stalking as three genuinely distinct tiers, with hate motivation listed as one of the aggravated triggers. South Carolina's official code page truncates before reaching this section; the citation is directional and not independently source-verified this pass. Alabama's first-degree tier requires both repeated harassment AND an accompanying threat of death or serious bodily harm, a combined two-part test. Louisiana mandates a psychiatric evaluation on a first conviction and bars expungement entirely at every tier. Kentucky requires both a threat AND one of four additional aggravating circumstances, a genuinely layered multi-part test. Oregon's base stalking tier is already a Class B felony with no misdemeanor tier at all. Connecticut's more severe sibling tier separately covers workplace harassment and doxxing, two modern conduct types. Utah expressly forecloses both a lack-of-notice and a lack-of-intent defense directly in the statute's text. Nevada's official statute page truncates before this section; the citation is confirmed via table of contents but full text was not independently fetched this pass. Iowa bars citations in lieu of arrest for stalking and requires an initial court appearance before any release. Arkansas defines its qualifying course of conduct with a distinctive 36-hour minimum spacing between acts. Mississippi's harshest tier triggers specifically when the perpetrator is already a registered sex offender and the victim is a minor. Kansas reaches a severity level 7 felony on a first offense when the course of conduct targets a child under 14. Nebraska's base stalking tier is already a straight Class IIIA felony with no misdemeanor path at all. Idaho reaches its felony tier through any of six alternative aggravating circumstances, an unusually long qualifying list. West Virginia independently reaches a severe 2-10 year felony for conduct creating a risk the victim will self-injure. Hawaii merges harassment and stalking into one titled offense and expressly extends to email and electronic contact. New Hampshire's felony trigger is purely a prior conviction within 7 years, with no weapon or injury factor built in at all. Maine independently reaches felony status for stalking two or more members of an identifiable group. Montana treats continued contact after a stop notice as prima facie evidence of purposeful stalking conduct. Rhode Island has no misdemeanor tier at all, a straight felony from the first offense. Delaware grades stalking on its own escalating felony ladder entirely separate from harassment, which stays capped at a misdemeanor. North Dakota treats continued contact after actual notice of unwantedness as prima facie evidence of stalking intent, and separately bars misusing 911 to harass. Vermont grades stalking on its own two-tier ladder separate from harassment, with aggravated stalking independently designated a violent act for bail purposes. DC's stalking statute reaches conduct the actor merely 'should have known' would cause fear, a lower knowledge standard than an actual-intent requirement. Wyoming's stalking statute escalates from a misdemeanor to a felony on several distinct triggers, including a repeat offense within 5 years. Alaska layers six separate aggravating triggers onto its base second-degree stalking offense to reach the felony first-degree tier. New Mexico defines its 'pattern of conduct' element as two or more acts of following, monitoring, or communicating, escalating to a felony only on a second or subsequent conviction. Puerto Rico handles stalking ('acecho') entirely through a dedicated special law outside the Código Penal, the same structural pattern used for its weapons and animal-cruelty offenses.",
  },
  // ── DV Abbreviation Variants ──────────────────────────────────────────────
  {
    chargePattern: /^dv[\s\-]|domestic.battering|partner.or.family.member.assault/i,
    slug: "dv-abbreviation-variants",
    plainSummary: "DV (domestic violence) charges filed under abbreviated names like 'DV Assault' or 'DV 3rd Degree' are the same as domestic violence assault or battery charges. They involve physical harm or threats against a family member, household member, or intimate partner. The DV designation triggers a separate set of consequences beyond the underlying assault charge, including mandatory no-contact orders and loss of firearm rights.",
    keyTerms: [
      {
        term: "Domestic Relationship",
        plainMeaning: "The relationship between you and the alleged victim: must be a current or former spouse, romantic partner, cohabitant, or family member",
        example: "Current girlfriend, ex-husband, roommate, parent, or child"
      },
      {
        term: "Mandatory Arrest",
        plainMeaning: "In many states, police must make an arrest when responding to a domestic violence call if there is visible evidence of injury, even if the victim does not want charges filed",
        example: "Officers arriving and seeing a bruise may arrest even over the victim's objection"
      },
      {
        term: "No-Contact Order",
        plainMeaning: "A court order issued automatically in most DV cases requiring you to have zero contact with the alleged victim. Violating it is a separate crime",
        example: "Texting the victim to apologize while a no-contact order is in place is itself a criminal violation"
      }
    ],
    degreeContext: "DV assault at the lower degrees is typically a misdemeanor (fines, up to one year in jail, mandatory counseling). Any DV conviction permanently strips federal gun rights. A second DV conviction, use of a weapon, or visible serious injury usually elevates to a felony. Immigration consequences for non-citizens can be severe: DV convictions are deportable offenses."
  },
  // ── Animal Cruelty ────────────────────────────────────────────────────────
  {
    chargePattern: /animal.cruelty|animal.at.large|leash.law/i,
    slug: "animal-cruelty",
    plainSummary: "Animal cruelty charges mean you are accused of intentionally harming, neglecting, or torturing an animal. Animal at large or leash law violations are far less serious and mean your animal was off-leash or loose in an area where that's prohibited. For cruelty charges, the prosecutor must prove you intentionally or recklessly caused pain, suffering, or death to an animal.",
    keyTerms: [
      {
        term: "Intentional Cruelty",
        plainMeaning: "Deliberately harming an animal: beating, burning, or torturing it",
        example: "Hitting a dog repeatedly as punishment in a way that causes injury"
      },
      {
        term: "Neglect",
        plainMeaning: "Failing to provide an animal in your care with adequate food, water, shelter, or veterinary care",
        example: "Leaving a dog in a hot car for hours without water"
      },
      {
        term: "Animal at Large",
        plainMeaning: "Your animal being loose in a public area without a leash or proper containment where local ordinances require it",
        example: "Your dog running loose in a neighborhood where a leash is legally required"
      }
    ],
    degreeContext: "Animal at large is typically a civil infraction with a small fine. Animal cruelty is a misdemeanor for first offenses in most states but can be a felony for deliberate torture, killing, or cases involving multiple animals. Aggravated animal cruelty, meaning deliberate, prolonged suffering, is a felony in all 50 states, with sentences of 1-5 years.",
    sources: [
      { citation: "Cal. Penal Code § 597", jurisdiction: "CA", url: "https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=PEN&sectionNum=597." },
      { citation: "N.Y. Agriculture & Markets Law § 353", jurisdiction: "NY", url: "https://www.nysenate.gov/legislation/laws/AGM/353" },
      { citation: "Fla. Stat. § 828.12", jurisdiction: "FL", url: "https://www.flsenate.gov/Laws/Statutes/2024/828.12" },
      { citation: "Va. Code Ann. § 3.2-6570", jurisdiction: "VA", url: "https://law.lis.virginia.gov/vacode/3.2-6570/" },
      { citation: "Ohio Rev. Code § 959.13 (penalty at § 959.99)", jurisdiction: "OH", url: "https://codes.ohio.gov/ohio-revised-code/section-959.13" },
      { citation: "510 ILCS 70/3.01", jurisdiction: "IL", url: "https://codes.findlaw.com/il/chapter-510-animals/il-st-sect-510-70-3-01/" },
      { citation: "O.C.G.A. § 16-12-4", jurisdiction: "GA", url: "https://codes.findlaw.com/ga/title-16-crimes-and-offenses/ga-code-sect-16-12-4/" },
      { citation: "N.C. Gen. Stat. § 14-360", jurisdiction: "NC", url: "https://www.ncleg.gov/EnactedLegislation/Statutes/HTML/BySection/Chapter_14/GS_14-360.html" },
      { citation: "N.J.S.A. 4:22-17", jurisdiction: "NJ", url: "https://codes.findlaw.com/nj/title-4-agriculture-and-domestic-animals/nj-st-sect-4-22-17/" },
      { citation: "A.R.S. § 13-2910", jurisdiction: "AZ", url: "https://codes.findlaw.com/az/title-13-criminal-code/az-rev-st-sect-13-2910/" },
      { citation: "Tex. Penal Code § 42.092", jurisdiction: "TX", url: "https://codes.findlaw.com/tx/penal-code/penal-sect-42-092/" },
      { citation: "18 Pa.C.S. § 5511", jurisdiction: "PA", url: "https://law.onecle.com/pennsylvania/title-18/5511.html" },
      { citation: "MCL § 750.50", jurisdiction: "MI", url: "https://law.onecle.com/michigan/chapter-750/750.50.html" },
      { citation: "RCW 16.52.205 (first degree)", jurisdiction: "WA", url: "https://app.leg.wa.gov/rcw/default.aspx?cite=16.52.205" },
      { citation: "M.G.L. c. 272, § 77", jurisdiction: "MA", url: "https://malegislature.gov/Laws/GeneralLaws/PartIV/TitleI/Chapter272/Section77" },
      { citation: "Tenn. Code Ann. § 39-14-202", jurisdiction: "TN", url: "https://codes.findlaw.com/tn/title-39-criminal-offenses/tn-code-sect-39-14-202/" },
      { citation: "Ind. Code § 35-46-3-12", jurisdiction: "IN", url: "https://codes.findlaw.com/in/title-35-criminal-law-and-procedure/in-code-sect-35-46-3-12/" },
      { citation: "Mo. Rev. Stat. § 578.012 (animal abuse)", jurisdiction: "MO", url: "https://revisor.mo.gov/main/OneSection.aspx?section=578.012" },
      { citation: "Md. Code, Crim. Law § 10-604 (base cruelty); § 10-606 (aggravated cruelty)", jurisdiction: "MD", url: "https://mgaleg.maryland.gov/mgawebsite/Laws/StatuteText?article=gcr&section=10-606&enactments=false" },
      { citation: "Wis. Stat. § 951.02 (mistreating animals); § 951.18 (penalties)", jurisdiction: "WI", url: "https://docs.legis.wisconsin.gov/document/statutes/951.18" },
      { citation: "C.R.S. § 18-9-202", jurisdiction: "CO", url: "https://codes.findlaw.com/co/title-18-criminal-code/co-rev-st-sect-18-9-202/" },
      { citation: "Minn. Stat. § 343.21", jurisdiction: "MN", url: "https://www.revisor.mn.gov/statutes/cite/343.21" },
      { citation: "S.C. Code Ann. § 47-1-40", jurisdiction: "SC", url: "https://www.scstatehouse.gov/code/t47c001.php" },
      { citation: "Ala. Code § 13A-11-14", jurisdiction: "AL", url: "https://law.onecle.com/alabama/title-13a/13A-11-14.html" },
      { citation: "La. Rev. Stat. § 14:102.1", jurisdiction: "LA", url: "https://codes.findlaw.com/la/revised-statutes/la-rev-stat-tit-14-sect-102-1/" },
      { citation: "Ky. Rev. Stat. Ann. § 525.130 (cruelty to animals, second degree)", jurisdiction: "KY", url: "https://codes.findlaw.com/ky/title-l-kentucky-penal-code/ky-rev-st-sect-525-130.html" },
      { citation: "Or. Rev. Stat. §§ 167.315, 167.320, 167.322, 167.325, 167.330", jurisdiction: "OR", url: "https://www.oregonlegislature.gov/bills_laws/ors/ors167.html" },
      { citation: "Conn. Gen. Stat. § 53-247", jurisdiction: "CT", url: "https://codes.findlaw.com/ct/title-53-crimes/ct-gen-st-sect-53-247.html" },
      { citation: "Utah Code Ann. § 76-9-301", jurisdiction: "UT", url: "https://codes.findlaw.com/ut/title-76-utah-criminal-code/ut-code-sect-76-9-301.html" },
      { citation: "Nev. Rev. Stat. § 574.100", jurisdiction: "NV", url: "https://www.leg.state.nv.us/nrs/NRS-574.html" },
      { citation: "Iowa Code § 717B.2 (animal abuse)", jurisdiction: "IA", url: "https://www.legis.iowa.gov/docs/code/717B.2.pdf" },
      { citation: "Ark. Code Ann. § 5-62-103", jurisdiction: "AR", url: "https://codes.findlaw.com/ar/title-5-criminal-offenses/ar-code-sect-5-62-103/" },
      { citation: "Miss. Code Ann. § 97-41-1", jurisdiction: "MS", url: "https://codes.findlaw.com/ms/title-97-crimes/ms-code-sect-97-41-1/" },
      { citation: "Kan. Stat. Ann. § 21-6412", jurisdiction: "KS", url: "https://www.ksrevisor.gov/statutes/chapters/ch21/021_064_0012.html" },
      { citation: "Neb. Rev. Stat. § 28-1009", jurisdiction: "NE", url: "https://nebraskalegislature.gov/laws/statutes.php?statute=28-1009" },
      { citation: "Idaho Code §§ 25-3504, 25-3520A", jurisdiction: "ID", url: "https://legislature.idaho.gov/statutesrules/idstat/Title25/T25CH35/SECT25-3520A/" },
      { citation: "W. Va. Code § 61-8-19", jurisdiction: "WV", url: "https://code.wvlegislature.gov/61-8-19/" },
      { citation: "Haw. Rev. Stat. § 711-1109 (cruelty to animals, second degree)", jurisdiction: "HI", url: "https://law.onecle.com/hawaii/title-37/711-1109.html" },
      { citation: "N.H. Rev. Stat. Ann. § 644:8", jurisdiction: "NH", url: "https://gc.nh.gov/rsa/html/LXII/644/644-8.htm" },
      { citation: "17 M.R.S. § 1031", jurisdiction: "ME", url: "https://legislature.maine.gov/statutes/17/title17sec1031.html" },
      { citation: "Mont. Code Ann. § 45-8-211", jurisdiction: "MT", url: "https://mca.legmt.gov/bills/mca/title_0450/chapter_0080/part_0020/section_0110/0450-0080-0020-0110.html" },
      { citation: "R.I. Gen. Laws § 4-1-2", jurisdiction: "RI", url: "http://webserver.rilegislature.gov/Statutes/TITLE4/4-1/4-1-2.HTM" },
      { citation: "11 Del. C. § 1325", jurisdiction: "DE", url: "https://delcode.delaware.gov/title11/c005/sc07/index.html" },
      { citation: "N.D. Cent. Code § 36-21.2-03", jurisdiction: "ND", url: "https://www.ndlegis.gov/cencode/t36c21-2.pdf" },
      { citation: "13 V.S.A. § 352 (cruelty); § 352a (aggravated cruelty)", jurisdiction: "VT", url: "https://codes.findlaw.com/vt/title-13-crimes-and-criminal-procedure/vt-st-tit-13-sect-352/" },
      { citation: "D.C. Code § 22-1001", jurisdiction: "DC", url: "https://code.dccouncil.gov/us/dc/council/code/sections/22-1001" },
      { citation: "Wyo. Stat. §§ 6-3-1002 (misdemeanor cruelty), 6-3-1005 (felony cruelty)", jurisdiction: "WY", url: "https://www.wyoleg.gov/statutes/compress/title06.pdf" },
      { citation: "Alaska Stat. § 11.61.140", jurisdiction: "AK", url: "https://law.onecle.com/alaska/title-11/11.61.140.html" },
      { citation: "N.M. Stat. Ann. § 30-18-1", jurisdiction: "NM", url: "https://codes.findlaw.com/nm/chapter-30-criminal-offenses/nm-st-sect-30-18-1/" },
      { citation: "Ley para el Bienestar y Protección de los Animales de Puerto Rico (special law outside the Código Penal)", jurisdiction: "PR", url: "https://www.lexjuris.com/LexLex/Leyes2012/CodigoPenal2012.pdf" }
    ],
    dataConfidence: "high",
    lastVerified: "2026-08",
    notes: "California's animal cruelty statute is unusual among wobbler offenses: both the felony and misdemeanor versions share the identical $20,000 fine ceiling rather than the fine dropping for the lesser charge. Fresh Tier 2 sourcing project (2026-08): all 10 anchor states (CA, NY, FL, VA, OH, IL, GA, NC, NJ, AZ) plus expansion to the remaining 41 jurisdictions is ongoing.New York's animal cruelty offense is a genuine structural outlier: it lives in the Agriculture and Markets Law, not the Penal Law at all, though it is still treated as a criminal misdemeanor for procedural purposes. Florida's aggravated cruelty felony carries its own mandatory minimum fine and jail time specifically for proven intentional torture, on top of the base aggravated tier. Virginia's animal cruelty statute, like New York's, lives outside the general criminal code (Title 3.2, Agriculture), and its felony tier for cruel killing applies only when a death or euthanasia is linked to a prior offense within five years. Ohio's general cruelty offense under this section is a single flat misdemeanor tier with no felony escalation built into the statute itself, unlike most states surveyed. Illinois, like New York and Virginia, keeps animal cruelty entirely outside the criminal code (in the Humane Care for Animals Act), and adds a distinctive mandatory penalty enhancement specifically when the violation occurs in front of children. Georgia's aggravated-cruelty felony tier starts at the first offense (1-5 years) and escalates sharply on a repeat aggravated conviction (1-10 years, up to $100,000). North Carolina exempts a genuinely broad list of activities (wildlife management, biomedical research, livestock production, standard breed alterations) from its cruelty statute entirely. New Jersey, like New York, Illinois, and Virginia, keeps animal cruelty outside the general criminal code entirely, in its agriculture title. Arizona lists 16 separately enumerated violation types across three tiers, with a distinctive top felony tier reserved specifically for DOMESTIC animals. Texas splits into three separate tracks by conduct type (neglect, torture, fighting) rather than one unified severity ladder. Pennsylvania singles out dogs and cats for enhanced protection above general domestic animals, with its own higher minimum fine and felony escalation on repeat offenses. Michigan is genuinely distinctive: it grades primarily by the NUMBER OF ANIMALS AFFECTED rather than the severity of harm, from a 93-day misdemeanor for one animal up to a 4-year felony for ten or more. Washington, like New York and Illinois, keeps this entirely outside the criminal code, with a separately defined sexual-abuse-of-animals provision at the same felony tier as intentional torture. Massachusetts sets an unusually severe base tier: even a first offense is already felony-level, up to 7 years, with a mandatory lifetime occupational ban from animal-related work. Tennessee uses a clean two-tier structure by offense count alone: any subsequent conviction is a felony regardless of whether the repeat conduct is more or less severe than the first. Indiana independently bumps the offense to a felony when animal abuse is used specifically to threaten a family member, a distinctive domestic-intimidation trigger. Missouri's felony tier is precisely defined as torture or mutilation 'consciously inflicted while the animal was alive,' distinguishing live torture from post-death harm. Maryland's aggravated-cruelty felony specifically and separately names sexual contact with an animal as its own qualifying act. Wisconsin escalates through five distinct steps, starting at a mere Class C forfeiture for a first violation, before reaching felony level. Colorado escalates basic cruelty to a straight felony on any second offense at all, a notably low bar for reaching felony territory. Minnesota separately criminalizes harming a service animal, escalating to its harshest 4-year tier specifically if the service animal dies. South Carolina, like several other states surveyed, keeps this offense outside its criminal code, and reserves felony status for a separately defined aggravated-cruelty tier. Alabama stays a flat misdemeanor even on a third or subsequent conviction, escalating only the mandatory-minimum fine rather than the offense classification. Louisiana's repeat-offense jump for simple cruelty reaches the exact same penalty range as its own aggravated-cruelty tier. Kentucky keeps dog fighting as its own separate felony statute, with this general neglect provision staying a flat misdemeanor with no felony escalation. Oregon runs abuse and neglect as two fully parallel tracks sharing the exact same felony-triggering circumstances. Connecticut separately criminalizes killing a police or search-and-rescue animal at up to 10 years, far harsher than its general cruelty tier. Utah grades base cruelty by mental state (intentional vs. reckless) rather than harm severity, and reserves a species-specific felony for torturing a dog or cat. Nevada has a genuinely distinctive standalone dog-fighting felony ladder graded by offense count and the participant's role. Iowa treats any prior conviction from a wide family of related animal offenses as qualifying for its felony repeat-offense tier. Arkansas's minimum fine climbs sharply by offense count while the maximum stays fixed, narrowing the range toward the ceiling. Mississippi treats intentional and merely criminally negligent conduct identically, both a flat misdemeanor with no felony tier in this section. Kansas separately lists causing a horse to lose balance or fall for sport as its own listed offense. Nebraska skips the misdemeanor tier entirely on a first offense for torture, repeated beating, or mutilation specifically. Idaho's minimum and maximum fine both climb together at each repeat-offense tier, from $100-$5,000 up to $500-$9,000. West Virginia separately names baiting an animal for amusement as its own listed misdemeanor conduct. Hawaii's felony trigger is scale-based, ten or more pet animals in one instance, rather than tied to injury severity. New Hampshire has a distinctive standalone provision protecting young horses, barring separation from their mother before 90 days old. Maine keeps this offense outside its main penal code and separately lists using an animal to intimidate a person as its own violation. Montana independently criminalizes organizing an animal race over 2 miles unless it's a sanctioned endurance event. Rhode Island keeps this outside its criminal code entirely and mandates a non-suspendable 100-hour community restitution on repeat offenses. Delaware's animal cruelty statute jumps from misdemeanor to felony specifically on intentional killing or serious injury, not on value or repeat offenses. North Dakota splits animal-welfare offenses into four separate statutes; cruelty (bone-breaking, torture) is a felony from the first offense, while abuse only escalates on a third offense. Vermont's base cruelty statute lists an unusually granular 11 separate categories of prohibited conduct in one section. DC's animal cruelty statute jumps from a $250-fine misdemeanor to a $25,000-fine felony specifically for intentional serious injury or extreme indifference to animal life. Wyoming's felony tier applies specifically to intentional or knowing torture or killing, with a separate misdemeanor path for negligent mistreatment. Alaska splits its seven paths by both act and mental state, with intentional torture reaching a felony while negligent failure to provide care stays a misdemeanor. New Mexico's 'extreme cruelty to animals' path is a felony from the first offense, while its base 'cruelty to animals' misdemeanor only escalates to a felony on a fourth conviction. Puerto Rico has no animal-cruelty provision anywhere within its 309-article Código Penal, handling this offense entirely through a dedicated animal-welfare special law instead.",
  },
  // ── Solicitation / Prostitution ───────────────────────────────────────────
  {
    chargePattern: /prostitut|solicitation.*sex|sex.*solicitation/i,
    slug: "prostitution-solicitation",
    plainSummary: "Prostitution charges mean you are accused of exchanging sexual acts for money or anything of value. Solicitation (or 'patronizing') charges mean you offered money or value to someone else for a sexual act. The prosecutor must prove an agreement or offer was made. The act itself does not have to be completed. These are typically misdemeanors on a first offense but carry significant collateral consequences.",
    keyTerms: [
      {
        term: "Offer or Agreement",
        plainMeaning: "The crime is completed when an offer is made and understood. You don't have to follow through with the act",
        example: "Agreeing to pay a price and specifying the act in an undercover officer's presence is legally sufficient"
      },
      {
        term: "Undercover Operations",
        plainMeaning: "Police commonly use undercover officers posing as buyers or sellers. Contact initiated by an undercover officer is not entrapment unless the officer induced you to do something you wouldn't otherwise have done",
        example: "Responding to an ad and agreeing to terms with an undercover officer meets the legal standard for arrest"
      },
      {
        term: "Sex Trafficking",
        plainMeaning: "A far more serious charge: compelling or coercing another person into prostitution, especially minors. Distinct from simple prostitution.",
        example: "Controlling another person's prostitution through force or threats is trafficking, not a misdemeanor"
      }
    ],
    degreeContext: "First-offense prostitution or solicitation is typically a misdemeanor with fines and possible jail time up to 6–12 months. Repeat offenses or involvement with minors becomes a felony. Even a misdemeanor conviction carries collateral consequences: it appears on background checks, can affect housing and employment, and carries immigration consequences for non-citizens.",
    sources: [
      { citation: "Cal. Penal Code § 647(b)", jurisdiction: "CA", url: "https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=PEN&sectionNum=647." },
      { citation: "N.Y. Penal Law § 230.00", jurisdiction: "NY", url: "https://www.nysenate.gov/legislation/laws/PEN/230.00" },
      { citation: "Fla. Stat. § 796.07", jurisdiction: "FL", url: "https://www.flsenate.gov/Laws/Statutes/2024/796.07" },
      { citation: "Va. Code Ann. § 18.2-346", jurisdiction: "VA", url: "https://law.lis.virginia.gov/vacode/18.2-346/" },
      { citation: "Ohio Rev. Code § 2907.25", jurisdiction: "OH", url: "https://codes.ohio.gov/ohio-revised-code/section-2907.25" },
      { citation: "720 ILCS 5/11-14", jurisdiction: "IL", url: "https://codes.findlaw.com/il/chapter-720-criminal-offenses/il-st-sect-720-5-11-14/" },
      { citation: "O.C.G.A. § 16-6-9 (definition); § 16-6-13 (penalty)", jurisdiction: "GA", url: "https://codes.findlaw.com/ga/title-16-crimes-and-offenses/ga-code-sect-16-6-13/" },
      { citation: "N.C. Gen. Stat. § 14-204", jurisdiction: "NC", url: "https://www.ncleg.gov/EnactedLegislation/Statutes/HTML/BySection/Chapter_14/GS_14-204.html" },
      { citation: "N.J.S.A. 2C:34-1", jurisdiction: "NJ", url: "https://codes.findlaw.com/nj/title-2c-the-new-jersey-code-of-criminal-justice/nj-st-sect-2c-34-1/" },
      { citation: "A.R.S. § 13-3214", jurisdiction: "AZ", url: "https://codes.findlaw.com/az/title-13-criminal-code/az-rev-st-sect-13-3214/" },
      { citation: "Tex. Penal Code § 43.02", jurisdiction: "TX", url: "https://codes.findlaw.com/tx/penal-code/penal-sect-43-02/" },
      { citation: "18 Pa.C.S. § 5902", jurisdiction: "PA", url: "https://law.onecle.com/pennsylvania/title-18/5902.html" },
      { citation: "MCL § 750.448 (accosting/soliciting); § 750.451 (penalty)", jurisdiction: "MI", url: "https://law.onecle.com/michigan/chapter-750/750.448.html" },
      { citation: "RCW 9A.88.030", jurisdiction: "WA", url: "https://app.leg.wa.gov/rcw/default.aspx?cite=9A.88.030" },
      { citation: "M.G.L. c. 272, § 53A", jurisdiction: "MA", url: "https://malegislature.gov/Laws/GeneralLaws/PartIV/TitleI/Chapter272/Section53A" },
      { citation: "Tenn. Code Ann. § 39-13-513", jurisdiction: "TN", url: "https://codes.findlaw.com/tn/title-39-criminal-offenses/tn-code-sect-39-13-513/" },
      { citation: "Ind. Code § 35-45-4-2", jurisdiction: "IN", url: "https://codes.findlaw.com/in/title-35-criminal-law-and-procedure/in-code-sect-35-45-4-2/" },
      { citation: "Mo. Rev. Stat. § 567.020", jurisdiction: "MO", url: "https://revisor.mo.gov/main/OneSection.aspx?section=567.020" },
      { citation: "Md. Code, Crim. Law § 11-306", jurisdiction: "MD", url: "https://mgaleg.maryland.gov/mgawebsite/Laws/StatuteText?article=gcr&section=11-306&enactments=false" },
      { citation: "Wis. Stat. § 944.30", jurisdiction: "WI", url: "https://docs.legis.wisconsin.gov/document/statutes/944.30" },
      { citation: "C.R.S. § 18-7-201", jurisdiction: "CO", url: "https://codes.findlaw.com/co/title-18-criminal-code/co-rev-st-sect-18-7-201/" },
      { citation: "Minn. Stat. § 609.324", jurisdiction: "MN", url: "https://www.revisor.mn.gov/statutes/cite/609.324" },
      { citation: "S.C. Code Ann. §§ 16-15-90, 16-15-110", jurisdiction: "SC", url: "https://www.scstatehouse.gov/code/t16c015.php" },
      { citation: "Ala. Code §§ 13A-12-121, 13A-12-122", jurisdiction: "AL", url: "https://law.onecle.com/alabama/title-13a/13A-12-122.html" },
      { citation: "La. Rev. Stat. § 14:82", jurisdiction: "LA", url: "https://codes.findlaw.com/la/revised-statutes/la-rev-stat-tit-14-sect-82/" },
      { citation: "Ky. Rev. Stat. Ann. § 529.020", jurisdiction: "KY", url: "https://codes.findlaw.com/ky/title-l-kentucky-penal-code/ky-rev-st-sect-529-020.html" },
      { citation: "Or. Rev. Stat. §§ 167.007, 167.008", jurisdiction: "OR", url: "https://www.oregonlegislature.gov/bills_laws/ors/ors167.html" },
      { citation: "Conn. Gen. Stat. § 53a-82", jurisdiction: "CT", url: "https://codes.findlaw.com/ct/title-53a-penal-code/ct-gen-st-sect-53a-82.html" },
      { citation: "Utah Code Ann. § 76-10-1302", jurisdiction: "UT", url: "https://codes.findlaw.com/ut/title-76-utah-criminal-code/ut-code-sect-76-10-1302.html" },
      { citation: "Nev. Rev. Stat. §§ 201.353, 201.354", jurisdiction: "NV", url: "https://www.leg.state.nv.us/nrs/NRS-201.html" },
      { citation: "Iowa Code § 725.1", jurisdiction: "IA", url: "https://www.legis.iowa.gov/docs/code/725.1.pdf" },
      { citation: "Ark. Code Ann. § 5-70-102", jurisdiction: "AR", url: "https://codes.findlaw.com/ar/title-5-criminal-offenses/ar-code-sect-5-70-102/" },
      { citation: "Miss. Code Ann. § 97-29-49", jurisdiction: "MS", url: "https://codes.findlaw.com/ms/title-97-crimes/ms-code-sect-97-29-49/" },
      { citation: "Kan. Stat. Ann. § 21-6419 (selling sexual relations)", jurisdiction: "KS", url: "https://www.ksrevisor.gov/statutes/chapters/ch21/021_064_0019.html" },
      { citation: "Neb. Rev. Stat. § 28-801", jurisdiction: "NE", url: "https://nebraskalegislature.gov/laws/statutes.php?statute=28-801" },
      { citation: "Idaho Code § 18-5613 (providing commercial sexual activity)", jurisdiction: "ID", url: "https://legislature.idaho.gov/statutesrules/idstat/Title18/T18CH56/SECT18-5613/" },
      { citation: "W. Va. Code § 61-8-5", jurisdiction: "WV", url: "https://code.wvlegislature.gov/61-8-5/" },
      { citation: "Haw. Rev. Stat. § 712-1200", jurisdiction: "HI", url: "https://law.onecle.com/hawaii/title-37/712-1200.html" },
      { citation: "N.H. Rev. Stat. Ann. § 645:2", jurisdiction: "NH", url: "https://gc.nh.gov/rsa/html/LXII/645/645-2.htm" },
      { citation: "17-A M.R.S. § 853-B (engaging a person for prostitution)", jurisdiction: "ME", url: "https://legislature.maine.gov/statutes/17-A/title17-Asec853-B.html" },
      { citation: "Mont. Code Ann. § 45-5-601", jurisdiction: "MT", url: "https://mca.legmt.gov/bills/mca/title_0450/chapter_0050/part_0060/section_0010/0450-0050-0060-0010.html" },
      { citation: "R.I. Gen. Laws § 11-34.1-2", jurisdiction: "RI", url: "http://webserver.rilegislature.gov/Statutes/TITLE11/11-34.1/11-34.1-2.HTM" },
      { citation: "11 Del. C. § 1342", jurisdiction: "DE", url: "https://delcode.delaware.gov/title11/c005/sc07/index.html" },
      { citation: "N.D. Cent. Code § 12.1-29-03", jurisdiction: "ND", url: "https://www.ndlegis.gov/cencode/t12-1c29.pdf" },
      { citation: "13 V.S.A. § 2632", jurisdiction: "VT", url: "https://codes.findlaw.com/vt/title-13-crimes-and-criminal-procedure/vt-st-tit-13-sect-2632/" },
      { citation: "D.C. Code § 22-2701", jurisdiction: "DC", url: "https://code.dccouncil.gov/us/dc/council/code/sections/22-2701" },
      { citation: "Wyo. Stat. §§ 6-4-101 (prostitution), 6-4-102 (soliciting), 6-4-103 (promoting)", jurisdiction: "WY", url: "https://www.wyoleg.gov/statutes/compress/title06.pdf" },
      { citation: "Alaska Stat. § 11.66.100", jurisdiction: "AK", url: "https://law.onecle.com/alaska/title-11/11.66.100.html" },
      { citation: "N.M. Stat. Ann. § 30-9-2", jurisdiction: "NM", url: "https://codes.findlaw.com/nm/chapter-30-criminal-offenses/nm-st-sect-30-9-2/" },
      { citation: "33 L.P.R.A. § 5252 (Código Penal art. 138, prostitución)", jurisdiction: "PR", url: "https://www.lexjuris.com/LexLex/Leyes2012/CodigoPenal2012.pdf" }
    ],
    dataConfidence: "high",
    lastVerified: "2026-08",
    notes: "California has no standalone prostitution statute; prostitution and solicitation are charged under the same disorderly conduct statute (§ 647) that also covers lewd conduct and public intoxication, as one listed subsection rather than its own law. Fresh Tier 2 sourcing project (2026-08): all 10 anchor states (CA, NY, FL, VA, OH, IL, GA, NC, NJ, AZ) plus expansion to the remaining 41 jurisdictions is ongoing.Unlike California, New York keeps prostitution as its own dedicated statute (Article 230) rather than folding it into a general disorderly conduct law. Florida escalates purely by repeat-offense count, from a second degree misdemeanor first offense to a third degree felony by the third. Virginia, like New York, keeps prostitution as its own dedicated statute, but requires solicitation to be followed by a substantial act in furtherance, not just the offer itself. Ohio's base tier is a third degree misdemeanor, genuinely lighter than most anchor states, but engaging in prostitution with knowledge of a positive HIV test is elevated to a felony regardless of whether transmission occurred. Illinois grants minors outright immunity from prosecution under this statute, routing them to protective custody instead, and provides an explicit affirmative trafficking defense for adults. Georgia's penalty statute shares one severe escalation ladder across prostitution and related pimping/pandering offenses, reaching 10-to-30-years and a $100,000 fine for any violation involving a minor. North Carolina offers a detailed first-offender conditional-discharge track: 12 months of structured probation resulting in full dismissal and expunction eligibility on completion, not counted as a conviction. New Jersey layers a substantial mandatory civil penalty ($10,000-$50,000) on top of the criminal sentence for every violation, funding a dedicated trafficking-survivor assistance fund. Arizona keeps a single misdemeanor classification across every offense count but escalates through a mandatory minimum jail-day ladder (15/30/60 days) baked into that same grade before converting to felony on a fourth offense. Texas is a genuine outlier: this statute currently criminalizes only the seller, not the buyer, after a 2021 amendment removed the patron-side offense from this section. Pennsylvania grades patronizing on the exact same scale as prostitution itself, and requires public disclosure of sentencing orders for repeat patronizing convictions. Michigan builds in a strong protective presumption: anyone under 18 engaged in this conduct is presumed a trafficking victim unless the prosecution proves otherwise beyond a reasonable doubt. Washington uses a single flat misdemeanor with no repeat-offense escalation ladder at all, a simpler structure than most other states surveyed. Massachusetts punishes the buyer more severely than the seller, an inversion of Texas's current buyer-decriminalized structure. Tennessee grades by location rather than repeat-offense count, with a mandatory minimum 7 days near a school specifically, using an unusually large 1.5-mile radius. Indiana's felony escalation is tied to a genuinely narrow third-offense-with-two-priors window compared to states that escalate earlier. Missouri jumps straight from a Class B misdemeanor to a Class B FELONY for known HIV-positive status at the time of the act, skipping intermediate tiers entirely. Maryland frames this specifically around PROCURING or SOLICITING prostitution, a third-party-facilitation orientation, with a strict 10-day pretrial notice deadline for the trafficking defense. Wisconsin covers five distinct conduct paths identically as a flat misdemeanor, with a discretionary consent-decree diversion path for anyone under 18. Colorado is a genuine outlier: prostitution is only a petty offense, the state's lightest classification. Minnesota grades minor-victim patronage across three distinct age bands (under 14, 14-15, 16-17) rather than one flat enhancement. South Carolina's penalty escalates sharply on repeat offenses: a third offense carries a full 1-year mandatory minimum, up from a 6-month cap on the second. Alabama's base offense is a single flat misdemeanor covering both buyers and sellers, without age-graded minor-victim tiers. Louisiana's minor-victim penalties are exceptionally severe, up to 50 years hard labor when the other party is under 14. Kentucky's base statute is a single flat misdemeanor with no repeat-offense ladder or minor-victim enhancement in this section. Oregon grades the seller and buyer identically at a flat misdemeanor with no repeat-offense ladder for either side. Connecticut's statute applies only to persons 18 or older, an age carve-out built directly into the offense definition itself. Utah has a distinctive victim-of-crime exception protecting someone who witnessed or was victimized by a serious crime and reported it in good faith. Nevada is a genuine outlier: prostitution is lawful inside a licensed house of prostitution, an explicit carve-out for its regulated-brothel counties. Iowa automatically expunges a minor seller's conviction after 2 years as a matter of law if no other convictions occurred. Arkansas layers a mandatory $1,000-$2,500 fine on buyers specifically, funding trafficking-victim services directly. Mississippi's penalty ceiling is capped at just $200 or 6 months, among the lowest maximums for this offense found in this project. Kansas titles this 'selling sexual relations' and keeps it a single flat misdemeanor with trafficking-victim status as a complete defense. Nebraska grades purely by repeat-offense count, with no felony tier at all, and mandates a substance-abuse assessment as a probation condition. Idaho retitled this offense in a 2024 update and reaches felony status only on a third or subsequent conviction. West Virginia splits operating a place of prostitution from personal participation into two genuinely distinct penalty scales. Hawaii bars sentence suspension or deferral on any subsequent offense, unusual for a petty-misdemeanor-level charge. New Hampshire imposes a mandatory $500 fine specifically on patrons, directed to the state's human trafficking task force. Maine appears to have repealed seller-side prostitution offenses in 2005 and 2021, leaving only a buyer-focused provision confirmed this pass. Montana's patron penalty (up to 5 years) is tenfold harsher than the seller's (up to 6 months) for the identical transaction. Rhode Island writes a genuinely detailed trafficking-coercion affirmative defense directly into the statute's own text. Delaware escalates its base prostitution offense specifically when committed near a school or place of worship. North Dakota keeps prostitution itself a flat misdemeanor but separately makes promoting or facilitating it a class C felony. Vermont handles the entire spectrum of prostitution-related conduct within one comprehensive nine-part statute, with a steep repeat-offense jump on a second conviction. DC grades prostitution purely by prior-offense count and grants minors full immunity from prosecution, referring them to services instead. Wyoming grades both prostitution and soliciting it as mirror-image misdemeanors, with a separate felony for promoting or compelling someone into prostitution. Alaska's statute escalates to a felony specifically when the buyer is an adult patronizing a prostitute under 18 with a specified age gap. New Mexico's base tier is an unusually light petty misdemeanor for a first offense, its lowest criminal grade, before rising to an ordinary misdemeanor on a repeat conviction. Puerto Rico covers both parties under one flat misdemeanor statute and explicitly states the sex of the parties involved is not a defense.",
  },
  // ── Criminal Possession of Stolen Property ────────────────────────────────
  {
    chargePattern: /possession.of.stolen.property|receiving.stolen/i,
    slug: "receiving-stolen-property",
    plainSummary: "Criminal possession of stolen property means you had property in your possession that you knew, or had reason to know, was stolen. You don't have to be the one who stole it. Receiving, buying, or even holding stolen goods can be charged. The prosecutor must prove you knew or reasonably should have known the property was stolen.",
    keyTerms: [
      {
        term: "Knowledge",
        plainMeaning: "The key element: prosecutors prove you knew the property was stolen through the circumstances (low price, no receipt, seller's behavior)",
        example: "Buying a brand-new phone for $20 from a stranger on the street: the price suggests you should have known it was stolen"
      },
      {
        term: "Constructive Possession",
        plainMeaning: "Having stolen property in a place you control counts as possession, even if it's not on your person",
        example: "Stolen goods stored in your garage or vehicle are in your constructive possession"
      },
      {
        term: "Value Determines Grade",
        plainMeaning: "Like theft, the charge level depends on the value of the stolen property: higher value means a more serious charge",
        example: "Receiving a $200 stolen bicycle may be a misdemeanor; receiving a $5,000 stolen laptop may be a felony"
      }
    ],
    degreeContext: "Receiving stolen property under the state's threshold is a misdemeanor. Above the threshold ($500–$1,000 in most states) it becomes a felony. If the stolen property is a firearm or vehicle, it's typically a felony regardless of value. Sentences mirror theft charges at the same dollar level.",
    sources: [
      { citation: "Cal. Penal Code § 496", jurisdiction: "CA", url: "https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=PEN&sectionNum=496." },
      { citation: "N.Y. Penal Law § 165.40", jurisdiction: "NY", url: "https://www.nysenate.gov/legislation/laws/PEN/165.40" },
      { citation: "Fla. Stat. § 812.019 (dealing in stolen property)", jurisdiction: "FL", url: "https://www.flsenate.gov/Laws/Statutes/2024/812.019" },
      { citation: "Va. Code Ann. § 18.2-108", jurisdiction: "VA", url: "https://law.lis.virginia.gov/vacode/18.2-108/" },
      { citation: "Ohio Rev. Code § 2913.51", jurisdiction: "OH", url: "https://codes.ohio.gov/ohio-revised-code/section-2913.51" },
      { citation: "720 ILCS 5/16-1(a)(4) (folded into general theft, no standalone statute)", jurisdiction: "IL", url: "https://codes.findlaw.com/il/chapter-720-criminal-offenses/il-st-sect-720-5-16-1/" },
      { citation: "O.C.G.A. § 16-8-7 (theft by receiving stolen property); § 16-8-12 (penalty)", jurisdiction: "GA", url: "https://codes.findlaw.com/ga/title-16-crimes-and-offenses/ga-code-sect-16-8-7/" },
      { citation: "N.C. Gen. Stat. § 14-71.1 (possession of stolen goods)", jurisdiction: "NC", url: "https://www.ncleg.gov/EnactedLegislation/Statutes/HTML/BySection/Chapter_14/GS_14-71.1.html" },
      { citation: "N.J.S.A. 2C:20-7", jurisdiction: "NJ", url: "https://codes.findlaw.com/nj/title-2c-the-new-jersey-code-of-criminal-justice/nj-st-sect-2c-20-7/" },
      { citation: "A.R.S. § 13-1802 (folded into general theft, no standalone statute)", jurisdiction: "AZ", url: "https://codes.findlaw.com/az/title-13-criminal-code/az-rev-st-sect-13-1802/" },
      { citation: "Tex. Penal Code § 31.03 (folded into general theft, no standalone statute)", jurisdiction: "TX", url: "https://codes.findlaw.com/tx/penal-code/penal-sect-31-03/" },
      { citation: "18 Pa.C.S. § 3925", jurisdiction: "PA", url: "https://law.onecle.com/pennsylvania/title-18/3925.html" },
      { citation: "MCL § 750.535", jurisdiction: "MI", url: "https://law.onecle.com/michigan/chapter-750/750.535.html" },
      { citation: "RCW 9A.56.140 (definition); § 9A.56.150 (grading)", jurisdiction: "WA", url: "https://app.leg.wa.gov/rcw/default.aspx?cite=9A.56.150" },
      { citation: "M.G.L. c. 266, § 60", jurisdiction: "MA", url: "https://malegislature.gov/Laws/GeneralLaws/PartIV/TitleI/Chapter266/Section60" },
      { citation: "Tenn. Code Ann. § 39-14-103/§ 39-14-105 (general theft, no standalone statute confirmed)", jurisdiction: "TN", url: "https://codes.findlaw.com/tn/title-39-criminal-offenses/tn-code-sect-39-14-103/" },
      { citation: "Ind. Code § 35-43-4-2 (theft); § 35-43-4-1 (definitions)", jurisdiction: "IN", url: "https://codes.findlaw.com/in/title-35-criminal-law-and-procedure/in-code-sect-35-43-4-1/" },
      { citation: "Mo. Rev. Stat. § 570.030 (stealing)", jurisdiction: "MO", url: "https://revisor.mo.gov/main/OneSection.aspx?section=570.030" },
      { citation: "Md. Code, Crim. Law § 7-104 (theft)", jurisdiction: "MD", url: "https://codes.findlaw.com/md/criminal-law/md-code-crim-law-sect-7-104/" },
      { citation: "Wis. Stat. § 943.20 (general theft, no standalone statute confirmed)", jurisdiction: "WI", url: "https://docs.legis.wisconsin.gov/document/statutes/943.20" },
      { citation: "C.R.S. § 18-4-401 (theft)", jurisdiction: "CO", url: "https://codes.findlaw.com/co/title-18-criminal-code/co-rev-st-sect-18-4-401/" },
      { citation: "Minn. Stat. § 609.52 (theft)", jurisdiction: "MN", url: "https://www.revisor.mn.gov/statutes/cite/609.52" },
      { citation: "S.C. Code Ann. § 16-13-180", jurisdiction: "SC", url: "https://www.scstatehouse.gov/code/t16c013.php" },
      { citation: "Ala. Code §§ 13A-8-16, 13A-8-17", jurisdiction: "AL", url: "https://law.onecle.com/alabama/title-13a/13A-8-17.html" },
      { citation: "La. Rev. Stat. § 14:69 (illegal possession of stolen things)", jurisdiction: "LA", url: "https://codes.findlaw.com/la/revised-statutes/la-rev-stat-tit-14-sect-69/" },
      { citation: "Ky. Rev. Stat. Ann. § 514.110", jurisdiction: "KY", url: "https://codes.findlaw.com/ky/title-l-kentucky-penal-code/ky-rev-st-sect-514-110.html" },
      { citation: "Or. Rev. Stat. § 164.095", jurisdiction: "OR", url: "https://www.oregonlegislature.gov/bills_laws/ors/ors164.html" },
      { citation: "Conn. Gen. Stat. § 53a-119 (larceny, subdivision 8)", jurisdiction: "CT", url: "https://codes.findlaw.com/ct/title-53a-penal-code/ct-gen-st-sect-53a-119.html" },
      { citation: "Utah Code Ann. § 76-6-408", jurisdiction: "UT", url: "https://codes.findlaw.com/ut/title-76-utah-criminal-code/ut-code-sect-76-6-408.html" },
      { citation: "Nev. Rev. Stat. § 205.275", jurisdiction: "NV", url: "https://www.leg.state.nv.us/nrs/NRS-205.html" },
      { citation: "Iowa Code § 714.1(4) (theft)", jurisdiction: "IA", url: "https://www.legis.iowa.gov/docs/code/714.1.pdf" },
      { citation: "Ark. Code Ann. § 5-36-106 (theft by receiving)", jurisdiction: "AR", url: "https://codes.findlaw.com/ar/title-5-criminal-offenses/ar-code-sect-5-36-106/" },
      { citation: "Miss. Code Ann. § 97-17-70", jurisdiction: "MS", url: "https://codes.findlaw.com/ms/title-97-crimes/ms-code-sect-97-17-70/" },
      { citation: "Kan. Stat. Ann. § 21-5801 (theft)", jurisdiction: "KS", url: "https://www.ksrevisor.gov/statutes/chapters/ch21/021_058_0001.html" },
      { citation: "Neb. Rev. Stat. § 28-517 (theft)", jurisdiction: "NE", url: "https://nebraskalegislature.gov/laws/statutes.php?statute=28-517" },
      { citation: "Idaho Code § 18-2403(4) (theft)", jurisdiction: "ID", url: "https://legislature.idaho.gov/statutesrules/idstat/Title18/T18CH24/SECT18-2403/" },
      { citation: "W. Va. Code § 61-3-18", jurisdiction: "WV", url: "https://code.wvlegislature.gov/61-3-18/" },
      { citation: "Haw. Rev. Stat. § 708-830(7) (theft)", jurisdiction: "HI", url: "https://law.onecle.com/hawaii/title-37/708-830.html" },
      { citation: "N.H. Rev. Stat. Ann. § 637:1 (theft)", jurisdiction: "NH", url: "https://gc.nh.gov/rsa/html/LXII/637/637-1.htm" },
      { citation: "17-A M.R.S. § 359", jurisdiction: "ME", url: "https://legislature.maine.gov/statutes/17-A/title17-Asec359.html" },
      { citation: "Mont. Code Ann. § 45-6-301 (theft)", jurisdiction: "MT", url: "https://mca.legmt.gov/bills/mca/title_0450/chapter_0060/part_0030/section_0010/0450-0060-0030-0010.html" },
      { citation: "R.I. Gen. Laws § 11-41-2", jurisdiction: "RI", url: "http://webserver.rilegislature.gov/Statutes/TITLE11/11-41/11-41-2.HTM" },
      { citation: "11 Del. C. § 851", jurisdiction: "DE", url: "https://codes.findlaw.com/de/title-11-crimes-and-criminal-procedure/de-code-sect-11-851/" },
      { citation: "N.D. Cent. Code § 12.1-23-02(3)", jurisdiction: "ND", url: "https://www.ndlegis.gov/cencode/t12-1c23.pdf" },
      { citation: "13 V.S.A. § 2561", jurisdiction: "VT", url: "https://codes.findlaw.com/vt/title-13-crimes-and-criminal-procedure/vt-st-tit-13-sect-2561/" },
      { citation: "D.C. Code § 22-3232", jurisdiction: "DC", url: "https://code.dccouncil.gov/us/dc/council/code/sections/22-3232" },
      { citation: "Wyo. Stat. § 6-3-402(a)", jurisdiction: "WY", url: "https://www.wyoleg.gov/statutes/compress/title06.pdf" },
      { citation: "Alaska Stat. § 11.46.190 (theft by receiving)", jurisdiction: "AK", url: "https://law.onecle.com/alaska/title-11/11.46.190.html" },
      { citation: "N.M. Stat. Ann. § 30-16-11", jurisdiction: "NM", url: "https://codes.findlaw.com/nm/chapter-30-criminal-offenses/nm-st-sect-30-16-11/" },
      { citation: "33 L.P.R.A. § 5354 (Código Penal art. 192, recibo, disposición y transportación de bienes objeto de delito)", jurisdiction: "PR", url: "https://www.lexjuris.com/LexLex/Leyes2012/CodigoPenal2012.pdf" }
    ],
    dataConfidence: "high",
    lastVerified: "2026-08",
    notes: "Uses the same $950 value line as California's other property crimes (wobbler above, misdemeanor at or below absent priors); a defendant cannot be convicted of both receiving stolen property and theft for the same property, and a victim can separately sue for triple damages. Fresh Tier 2 sourcing project (2026-08): all 10 anchor states (CA, NY, FL, VA, OH, IL, GA, NC, NJ, AZ) plus expansion to the remaining 41 jurisdictions is ongoing.New York calls this offense 'criminal possession of stolen property'; its base fifth-degree tier is value-independent, a straight Class A misdemeanor regardless of the property's worth. Florida's dedicated statute is built around trafficking in stolen property rather than passive receipt, which appears to fall back to the general theft statute instead. Virginia again uses its legal-fiction approach: receiving stolen property is deemed larceny outright, and prosecution can proceed even if the original thief was never convicted. Ohio removes a common defense entirely: it is not a defense that property wasn't actually stolen if it was explicitly represented to the defendant as stolen, meaning undercover sting property can still support a conviction. Illinois, like Ohio, has no standalone receiving-stolen-property statute; it is simply one of several listed ways to commit ordinary theft under the same general statute. Georgia builds an explicit good-faith carve-out directly into the offense definition: it's not a violation if the defendant's actual intent was to restore the property to its owner. North Carolina uses a single flat Class H felony regardless of the property's value, a notably simpler structure than the multi-tier value ladders most other states use. New Jersey's statute explicitly EXCLUDES motor vehicles from its own coverage, a genuine structural quirk not seen in any other state surveyed. Arizona, like Ohio and Illinois, has no standalone receiving-stolen-property statute; it is one of nine listed conduct paths within the same consolidated theft statute. Texas, like Ohio, Illinois, and Arizona, has no standalone receiving-stolen-property statute; it's one path within the same consolidated theft statute. Pennsylvania keeps this as its own separate statute with the same good-faith restore-to-owner carve-out found in several other states. Michigan uses the same combined dollar-and-prior-conviction cross-cutting grading as its own malicious destruction statute. Washington creates a rebuttable presumption of guilty knowledge from possessing bulk quantities of stolen access devices, pallets, or beverage crates. Massachusetts sets a distinctive $250 warrantless-arrest threshold separate from its $1,200 grading line. Tennessee's theft definition wasn't independently confirmed to explicitly list receiving stolen property as its own path; likely falls under the general control-without-consent language. Indiana folds this in through its definitions section, which explicitly includes 'possess' within 'exert control over property,' rather than a named receiving offense. Missouri explicitly names receiving stolen property as one of three listed ways to commit stealing directly in the statute's own text. Maryland explicitly lists knowingly possessing stolen property as one of the named ways to commit its consolidated theft offense. Wisconsin's theft statute wasn't independently confirmed to explicitly list receiving stolen property as its own named path; likely falls under the general unauthorized-control language. Colorado explicitly folds receiving stolen property directly into its consolidated theft statute's own text. Minnesota explicitly lists receiving stolen property as one of its 19 named theft conduct categories. South Carolina's middle value tier stays a misdemeanor even though it carries up to 3 years and a mandatory minimum $1,000 fine. Alabama treats possessing stolen property on two separate occasions within a year as prima facie evidence of the knowledge element. Louisiana adds a distinctive 72-hour self-reporting affirmative defense not framed this specifically in most other states surveyed. Kentucky grades this on the exact same value ladder and automatic-felony triggers as its sibling theft statute. Oregon folds this directly into its general theft framework, graded by the identical value ladder. Connecticut likewise folds this directly into its general larceny statute as one of its 18 named conduct categories. Utah protects compliant secondhand dealers and pawnbrokers from an automatic knowledge presumption if they followed recordkeeping requirements. Nevada treats mere possession of recently stolen property as prima facie evidence of knowledge, shifting a practical burden onto the defendant. Iowa folds this directly into its theft-definition statute as one of ten listed conduct categories. Arkansas allows an additional discretionary 5-year enhancement specifically for stolen nonferrous metal. Mississippi explicitly bars charging a defendant with both stealing and receiving the same stolen property. Kansas folds this directly into its general theft statute as one of five listed conduct types. Nebraska explicitly treats this as the same offense as theft by unlawful taking, not a separately titled crime. Idaho likewise folds this directly into its general theft-definition statute as one enumerated category. West Virginia explicitly prosecutes this as larceny itself, not a separately graded crime, even without the original thief being convicted. Hawaii likewise folds this directly into its general theft-definition statute as one named category. New Hampshire explicitly names this as one of the consolidated conduct types within its general theft statute. Maine keeps this as its own separately titled offense rather than folding it into the general theft definition. Montana explicitly folds this directly into its general theft statute as one of several listed conduct types. Rhode Island creates a genuine presumption of guilty knowledge from mere possession of stolen property alone. Delaware's receiving-stolen-property statute reaches felony status through either high value OR two prior convictions regardless of value. North Dakota folds receiving stolen property directly into its unified theft statute, but separately criminalizes organized trafficking in stolen goods as its own felony. Vermont's statute sets no independent penalty scale at all, tying the sentence entirely to the underlying theft's own value-based grading. DC's statute explicitly states it is no defense that the property was not actually stolen, so long as the defendant believed it was. Wyoming has no separate receiving-stolen-property statute, folding this conduct into the general theft law's own value-based grading instead. Alaska's 'theft by receiving' is likewise expressly consolidated with ordinary theft under the same value ladder rather than carrying its own separate penalty scale. New Mexico grades receiving stolen property on the same value ladder as theft and shoplifting, with any firearm under $2,500 carrying its own flat felony regardless of the general value tier. Puerto Rico uses a notably simple two-tier structure, a misdemeanor under $500 and a flat felony at or above that threshold.",
  },
  // ── Criminal Non-Support / Failure to Pay Child Support ───────────────────
  {
    chargePattern: /nonsupport|failure.to.(?:pay.)?(?:child.)?support|criminal.nonsupport/i,
    slug: "criminal-nonsupport",
    plainSummary: "Criminal non-support means you have a court-ordered obligation to pay child or spousal support and you have willfully failed to make those payments. The key word is 'willfully': the prosecutor must prove you had the ability to pay and chose not to, not just that you couldn't afford it. This is a criminal charge separate from the civil family court process.",
    keyTerms: [
      {
        term: "Willful Failure",
        plainMeaning: "Deliberately not paying when you have the ability to. Job loss or genuine financial hardship may be a defense if documented",
        example: "Being employed and choosing to spend income on other things while not paying court-ordered support"
      },
      {
        term: "Ability to Pay",
        plainMeaning: "The prosecution must show you had income or assets available to make at least some payment",
        example: "Working full-time and making zero support payments is strong evidence of willful failure"
      },
      {
        term: "Purging the Contempt",
        plainMeaning: "Making a significant payment or establishing a payment plan can sometimes stop or reduce prosecution",
        example: "Paying a large portion of the arrears before trial may result in the case being reduced or dismissed"
      }
    ],
    degreeContext: "Criminal non-support starts as a misdemeanor for smaller arrears or short periods. It becomes a felony when arrears exceed a threshold (often $5,000–$10,000) or when payments have been missed for more than one year. Federal charges apply when a parent crosses state lines to avoid payment. Civil remedies (wage garnishment, license suspension, tax refund seizure) typically run alongside the criminal process.",
    sources: [
      { citation: "Cal. Penal Code § 270", jurisdiction: "CA", url: "https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=PEN&sectionNum=270." },
      { citation: "N.Y. Penal Law § 260.05", jurisdiction: "NY", url: "https://www.nysenate.gov/legislation/laws/PEN/260.05" },
      { citation: "Fla. Stat. § 827.06", jurisdiction: "FL", url: "https://www.flsenate.gov/Laws/Statutes/2024/827.06" },
      { citation: "Va. Code Ann. § 20-61 (desertion or nonsupport)", jurisdiction: "VA", url: "https://law.lis.virginia.gov/vacode/20-61/" },
      { citation: "Ohio Rev. Code § 2919.21", jurisdiction: "OH", url: "https://codes.ohio.gov/ohio-revised-code/section-2919.21" },
      { citation: "750 ILCS 16/15 (Non-Support Punishment Act)", jurisdiction: "IL", url: "https://codes.findlaw.com/il/chapter-750-families/il-st-sect-750-16-15/" },
      { citation: "O.C.G.A. § 19-10-1 (criminal abandonment)", jurisdiction: "GA", url: "https://codes.findlaw.com/ga/title-19-domestic-relations/ga-code-sect-19-10-1/" },
      { citation: "N.C. Gen. Stat. § 14-322 (abandonment and nonsupport)", jurisdiction: "NC", url: "https://www.ncleg.gov/EnactedLegislation/Statutes/HTML/BySection/Chapter_14/GS_14-322.html" },
      { citation: "N.J.S.A. 2C:24-5", jurisdiction: "NJ", url: "https://codes.findlaw.com/nj/title-2c-the-new-jersey-code-of-criminal-justice/nj-st-sect-2c-24-5/" },
      { citation: "A.R.S. § 25-511", jurisdiction: "AZ", url: "https://codes.findlaw.com/az/title-25-marital-and-domestic-relations/az-rev-st-sect-25-511/" },
      { citation: "Tex. Penal Code § 25.05", jurisdiction: "TX", url: "https://codes.findlaw.com/tx/penal-code/penal-sect-25-05/" },
      { citation: "23 Pa.C.S. § 4354", jurisdiction: "PA", url: "https://law.onecle.com/pennsylvania/title-23/4354.html" },
      { citation: "MCL § 750.165 (court-order violation); § 750.167(1)(a) (general nonsupport)", jurisdiction: "MI", url: "https://law.onecle.com/michigan/chapter-750/750.165.html" },
      { citation: "RCW 26.20.035 (family nonsupport)", jurisdiction: "WA", url: "https://app.leg.wa.gov/rcw/default.aspx?cite=26.20.035" },
      { citation: "M.G.L. c. 273, § 1 (definition); § 15A (penalty)", jurisdiction: "MA", url: "https://malegislature.gov/Laws/GeneralLaws/PartIV/TitleI/Chapter273/Section1" },
      { citation: "Tenn. Code Ann. § 39-15-101", jurisdiction: "TN", url: "https://codes.findlaw.com/tn/title-39-criminal-offenses/tn-code-sect-39-15-101/" },
      { citation: "Ind. Code § 35-46-1-5", jurisdiction: "IN", url: "https://codes.findlaw.com/in/title-35-criminal-law-and-procedure/in-code-sect-35-46-1-5/" },
      { citation: "Mo. Rev. Stat. § 568.040", jurisdiction: "MO", url: "https://revisor.mo.gov/main/OneSection.aspx?section=568.040" },
      { citation: "Md. Code, Fam. Law § 10-203", jurisdiction: "MD", url: "https://mgaleg.maryland.gov/mgawebsite/Laws/StatuteText?article=gfl&section=10-203&enactments=false" },
      { citation: "Wis. Stat. § 948.22 (failure to support)", jurisdiction: "WI", url: "https://docs.legis.wisconsin.gov/document/statutes/948.22" },
      { citation: "C.R.S. § 14-6-101", jurisdiction: "CO", url: "https://codes.findlaw.com/co/title-14-domestic-matters/co-rev-st-sect-14-6-101/" },
      { citation: "Minn. Stat. § 609.375", jurisdiction: "MN", url: "https://www.revisor.mn.gov/statutes/cite/609.375" },
      { citation: "S.C. Code Ann. § 63-5-20", jurisdiction: "SC", url: "https://www.scstatehouse.gov/code/t63c005.php" },
      { citation: "Ala. Code § 13A-13-4", jurisdiction: "AL", url: "https://law.onecle.com/alabama/title-13a/13A-13-4.html" },
      { citation: "La. Rev. Stat. § 14:74 (criminal neglect of family)", jurisdiction: "LA", url: "https://codes.findlaw.com/la/revised-statutes/la-rev-stat-tit-14-sect-74/" },
      { citation: "Ky. Rev. Stat. Ann. § 530.050 (flagrant nonsupport)", jurisdiction: "KY", url: "https://codes.findlaw.com/ky/title-l-kentucky-penal-code/ky-rev-st-sect-530-050.html" },
      { citation: "Or. Rev. Stat. § 163.555", jurisdiction: "OR", url: "https://www.oregonlegislature.gov/bills_laws/ors/ors163.html" },
      { citation: "Conn. Gen. Stat. § 53-304", jurisdiction: "CT", url: "https://codes.findlaw.com/ct/title-53-crimes/ct-gen-st-sect-53-304.html" },
      { citation: "Utah Code Ann. § 76-7-201", jurisdiction: "UT", url: "https://codes.findlaw.com/ut/title-76-utah-criminal-code/ut-code-sect-76-7-201.html" },
      { citation: "Nev. Rev. Stat. § 201.020", jurisdiction: "NV", url: "https://www.leg.state.nv.us/nrs/NRS-201.html" },
      { citation: "Iowa Code § 726.5", jurisdiction: "IA", url: "https://www.legis.iowa.gov/docs/code/726.5.pdf" },
      { citation: "Ark. Code Ann. § 5-26-401", jurisdiction: "AR", url: "https://codes.findlaw.com/ar/title-5-criminal-offenses/ar-code-sect-5-26-401/" },
      { citation: "Miss. Code Ann. § 97-5-3", jurisdiction: "MS", url: "https://codes.findlaw.com/ms/title-97-crimes/ms-code-sect-97-5-3/" },
      { citation: "Kan. Stat. Ann. § 21-5606", jurisdiction: "KS", url: "https://www.ksrevisor.gov/statutes/chapters/ch21/021_056_0006.html" },
      { citation: "Neb. Rev. Stat. § 28-706", jurisdiction: "NE", url: "https://nebraskalegislature.gov/laws/statutes.php?statute=28-706" },
      { citation: "Idaho Code § 18-401", jurisdiction: "ID", url: "https://legislature.idaho.gov/statutesrules/idstat/Title18/T18CH4/SECT18-401/" },
      { citation: "W. Va. Code § 61-5-29", jurisdiction: "WV", url: "https://code.wvlegislature.gov/61-5-29/" },
      { citation: "Haw. Rev. Stat. § 709-903 (persistent nonsupport)", jurisdiction: "HI", url: "https://law.onecle.com/hawaii/title-37/709-903.html" },
      { citation: "N.H. Rev. Stat. Ann. § 639:4", jurisdiction: "NH", url: "https://gc.nh.gov/rsa/html/LXII/639/639-4.htm" },
      { citation: "17-A M.R.S. § 552", jurisdiction: "ME", url: "https://legislature.maine.gov/statutes/17-A/title17-Asec552.html" },
      { citation: "Mont. Code Ann. § 45-5-621", jurisdiction: "MT", url: "https://mca.legmt.gov/bills/mca/title_0450/chapter_0050/part_0060/section_0210/0450-0050-0060-0210.html" },
      { citation: "R.I. Gen. Laws § 11-2-1", jurisdiction: "RI", url: "http://webserver.rilegislature.gov/Statutes/TITLE11/11-2/11-2-1.HTM" },
      { citation: "No standalone criminal nonsupport statute; former 11 Del. C. §§ 521-524 repealed 1996", jurisdiction: "DE", url: "https://delcode.delaware.gov/title13/c005/sc03/index.html" },
      { citation: "N.D. Cent. Code § 12.1-37-01", jurisdiction: "ND", url: "https://www.ndlegis.gov/cencode/t12-1c37.pdf" },
      { citation: "15 V.S.A. § 202", jurisdiction: "VT", url: "https://codes.findlaw.com/vt/title-15-domestic-relations/vt-st-tit-15-sect-202/" },
      { citation: "D.C. Code § 46-225.02 (criminal contempt remedy)", jurisdiction: "DC", url: "https://code.dccouncil.gov/us/dc/council/code/sections/46-225.02" },
      { citation: "Wyo. Stat. § 20-3-101(b)", jurisdiction: "WY", url: "https://www.wyoleg.gov/statutes/compress/title20.pdf" },
      { citation: "Alaska Stat. § 11.51.120", jurisdiction: "AK", url: "https://law.onecle.com/alaska/title-11/11.51.120.html" },
      { citation: "N.M. Stat. Ann. § 30-6-2 (abandonment of dependent)", jurisdiction: "NM", url: "https://codes.findlaw.com/nm/chapter-30-criminal-offenses/nm-st-sect-30-6-2/" },
      { citation: "33 L.P.R.A. §§ 5177, 5185 (Código Penal arts. 117, 125, incumplimiento de la obligación alimentaria)", jurisdiction: "PR", url: "https://www.lexjuris.com/LexLex/Leyes2012/CodigoPenal2012.pdf" }
    ],
    dataConfidence: "high",
    lastVerified: "2026-08",
    notes: "Abandonment or desertion of the child is itself prima facie evidence of willfulness under California's nonsupport statute, and a first offense is a straight misdemeanor while a subsequent offense after a formal parentage adjudication can be charged as a low-level felony. Fresh Tier 2 sourcing project (2026-08): all 10 anchor states (CA, NY, FL, VA, OH, IL, GA, NC, NJ, AZ) plus expansion to the remaining 41 jurisdictions is ongoing.Covers two separate paths, a parent/guardian/custodian failing to support a child under 16 while financially able, and anyone bound by a court support order for a child under 18 who knowingly fails to pay. Florida's felony escalation is tied to a fourth or subsequent violation, or $5,000 or more owed for over a year, whichever comes first. Virginia's nonsupport statute lives in the Domestic Relations title rather than the criminal code, and requires the dependent to be in actual 'necessitous circumstances,' not just owed money. Ohio's felony escalation is tied to a distinctive time-based test, a prior conviction or 26 weeks of nonpayment within a 104-week window, rather than a flat dollar-arrears threshold. Illinois combines time AND dollar thresholds across a four-tier structure in its own dedicated Non-Support Punishment Act, and offers first-time offenders diversion to a state jobs program with the conviction expunged on completion. Georgia's felony escalation is tied specifically to leaving the state entirely, treating out-of-state flight as the key aggravating fact rather than the severity of the deprivation itself. North Carolina's parental-nonsupport path is explicitly a continuing offense with no statute of limitations running until the youngest child turns 18, but the offense stays misdemeanor-only with no felony tier at all. New Jersey's statute is unusually compact, a single flat fourth degree crime with no repeat-offense ladder or value-based escalation at all. Arizona's statute lives entirely in its domestic relations title, covers only child support (no spousal provision), and presumes minimum-wage earning capacity except for still-in-school teen parents. Texas is a flat state jail felony with no misdemeanor tier, and allows a conviction to rest on the uncorroborated testimony of a party to the offense. Pennsylvania has one of the lightest nonsupport penalties surveyed, only a summary offense at base, escalating to a misdemeanor solely for interstate evasion combined with a prior or 12+ months of arrears. Michigan runs a genuine two-track structure: informal nonsupport is a misdemeanor folded into the disorderly-persons statute, while violating an actual court support order is its own separate felony reaching 4 years. Washington, like Georgia and Pennsylvania, keeps this in its domestic relations title, and explicitly includes domestic partners alongside spouses. Massachusetts expressly bars courts from reducing current support owed while a nonsupport prosecution is pending. Tennessee's felony escalation triggers on either interstate evasion OR simply a prior nonsupport conviction followed by a new one, without requiring the person to have left the state. Indiana's statute is already a felony at the base tier with no misdemeanor tier, and includes a distinctive religious-treatment defense for spiritual healing through prayer. Missouri explicitly covers spousal nonsupport alongside parental nonsupport, and cuts off the inability-to-pay defense if the defendant purposely maintains that inability. Maryland pairs up to 3 years imprisonment with only a $100 fine cap, a notably mismatched penalty structure. Wisconsin explicitly covers GRANDCHILD support alongside spousal and child support, and grades entirely by a clean 120-consecutive-day time threshold rather than a dollar amount. Colorado's nonsupport statute is a single flat Class 5 felony with no misdemeanor tier or dollar-arrears threshold at all. Minnesota requires a prior attempt to serve a family-court contempt order before criminal prosecution can even begin, layering enforcement on top of an exhausted civil process. South Carolina's nonsupport offense stays a flat misdemeanor regardless of how long the nonpayment continues or how large the arrears grow. Alabama likewise stays a flat misdemeanor at any duration, and expressly extends to children born outside marriage once paternity is established. Louisiana stays a flat, notably light misdemeanor regardless of arrears, with a 30-day presumption-of-abandonment mechanism built in. Kentucky reaches felony status through any of three alternative triggers, a $2,500 arrearage, six months without payment, or destitute circumstances. Oregon starts at a genuinely severe base classification, Class C felony from the outset, unlike most states' misdemeanor base. Connecticut treats this primarily as a civil-enforcement matter, with wage withholding and contempt as the statute's main emphasis. Utah treats an offense committed while residing outside the state as independently felony-triggering, a distinctive out-of-state penalty. Nevada's felony threshold drops by half the arrearage amount, from $10,000 to $5,000, on a second violation. Iowa stays a flat class D felony with no misdemeanor tier, reached by either 1+ year of nonsupport or $5,000+ owed. Arkansas independently reaches felony status for merely leaving the state 30+ days while owing support, no arrears threshold required. Mississippi covers children up to age 21 rather than the more common 18-year cutoff used in most states surveyed. Kansas stays a flat severity level 10 felony, its lowest felony tier, with no misdemeanor path at all. Nebraska lets the defendant raise inability to pay as evidence negating intent, rather than requiring the state to prove ability to pay upfront. Idaho's base classification is a straight felony reaching up to 14 years, one of the harshest baseline treatments surveyed. West Virginia's felony threshold turns purely on a full 12 consecutive months of unpaid support, and covers only child support, not alimony. Hawaii requires repeated, willful failure, reflecting a stated preference for family court intervention over criminal prosecution. New Hampshire reaches felony status through any of three independent triggers, a full year of arrears, $10,000+ owed, or a prior conviction. Maine stays a single flat lowest-felony class with no misdemeanor tier, and probation may extend until the dependent turns 18. Montana stacks three independent escalation paths, standard, aggravated, and a further enhanced tier at 6+ months of arrears. Rhode Island frames the offense around risking public dependency rather than a fixed dollar or time threshold. Delaware repealed its criminal nonsupport statute in 1996 and now handles child support enforcement exclusively through civil contempt. North Dakota grades nonsupport entirely by the dollar amount unpaid, with an explicit affirmative defense for a disability that precludes gainful employment. Unlike several states surveyed that repealed criminal nonsupport entirely, Vermont keeps a live offense codified in its domestic relations title rather than the general criminal code. DC handles nonsupport as a criminal contempt remedy filed within the existing civil support case rather than a freestanding criminal statute. Wyoming's nonsupport statute escalates to a mandatory minimum term specifically on a repeat conviction or 60 or more days of unpaid court-ordered support. Alaska's version includes a religious-treatment exemption for recognized prayer practitioners and can trigger loss of recreational licenses as an added consequence. New Mexico's 'abandonment of dependent' has no misdemeanor base tier at all, a flat felony from the first violation. Puerto Rico splits nonsupport across two separately numbered articles by dependent type, child versus spouse or other family member, with neither carrying a felony tier.",
  },
  // ── Abuse of Family / Household Member ───────────────────────────────────
  {
    chargePattern: /abuse.of.(?:family|household)/i,
    slug: "abuse-of-family-member",
    plainSummary: "Abuse of a family or household member is a domestic violence charge that covers physical harm, threatening behavior, or emotional abuse directed at someone you live with or are related to. It is similar to domestic assault but may be broader in some states, covering not just physical contact but also harassment, threats, or intimidation within the household.",
    keyTerms: [
      {
        term: "Household Member",
        plainMeaning: "Anyone who lives with you: a roommate, family member, partner, or even a former cohabitant",
        example: "A college roommate, adult child living at home, or a former partner who moved out recently"
      },
      {
        term: "Physical Abuse",
        plainMeaning: "Any unwanted physical contact causing pain or injury",
        example: "Pushing, hitting, grabbing, or restraining a household member"
      },
      {
        term: "Emotional or Psychological Abuse",
        plainMeaning: "In states that include it, a pattern of behavior designed to control, isolate, or intimidate: threats, humiliation, or controlling finances",
        example: "Repeatedly threatening to harm the victim if they leave the relationship"
      }
    ],
    degreeContext: "Typically charged as a misdemeanor for first offenses without serious injury. Escalates to a felony with prior domestic violence history, use of a weapon, or serious bodily injury. Conviction carries loss of federal gun rights, mandatory no-contact orders, and required completion of a batterer's intervention program."
  },
  // ── Hit and Run ───────────────────────────────────────────────────────────
  {
    chargePattern: /hit.and.run/i,
    slug: "hit-and-run",
    plainSummary: "Hit and run means you were involved in a vehicle accident and left the scene without stopping to identify yourself, exchange information, or provide aid to anyone who was injured. The law requires all drivers in an accident to stop, even if you don't believe you caused it. Whether it is a misdemeanor or felony depends almost entirely on whether anyone was injured.",
    keyTerms: [
      {
        term: "Duty to Stop",
        plainMeaning: "Every driver involved in an accident must stop at or near the scene. This is a legal requirement in all states",
        example: "Clipping another car in a parking lot and driving away, even if the damage seems minor"
      },
      {
        term: "Duty to Render Aid",
        plainMeaning: "If someone is injured, you must provide reasonable help. Calling 911 satisfies this in most states",
        example: "Calling emergency services before leaving the scene shows an attempt to render aid"
      },
      {
        term: "Property Damage vs. Injury",
        plainMeaning: "Leaving after a property-damage-only accident is a misdemeanor in most states; leaving after an injury or death is a felony",
        example: "Hitting a parked car and driving away is very different legally from striking a pedestrian and fleeing"
      }
    ],
    degreeContext: "Hit and run involving only property damage is typically a misdemeanor with fines and possible license suspension. If a person was injured, it becomes a felony with 1–5 years in prison in most states. If the victim died, it can carry 5–15 years, comparable to vehicular manslaughter. Turning yourself in promptly is often a significant mitigating factor."
  },
  // ── Resisting Arrest / Obstruction of Justice ─────────────────────────────
  {
    chargePattern: /resisting.arrest|resisting.law.enforcement|resisting.officer|refusing.to.submit.to.arrest|evading.arrest|obstruction.of.(?:justice|officer)|resist.*delay.*obstruct|resist.*obstruct.*officer/i,
    slug: "resisting-arrest",
    plainSummary: "Resisting arrest means you physically struggled, fled, or otherwise actively prevented an officer from making a lawful arrest. Obstruction of justice means you interfered with a law enforcement investigation or court proceeding: giving false information, hiding evidence, or intimidating witnesses. The arrest or investigation does not have to have resulted in a conviction for these charges to stand.",
    keyTerms: [
      {
        term: "Lawful Arrest",
        plainMeaning: "The officer must have had a legal basis to make the arrest. Resisting an unlawful arrest may be a defense in some states, though it is risky to attempt",
        example: "An officer attempting to arrest you based on a valid warrant is making a lawful arrest"
      },
      {
        term: "Physical Resistance",
        plainMeaning: "Pulling away, running, pushing, or fighting the officer. Even minor physical resistance counts",
        example: "Pulling your arm away when an officer tries to handcuff you"
      },
      {
        term: "Obstruction",
        plainMeaning: "Any deliberate act that hinders a police investigation or court proceeding: false statements, destroying evidence, or threatening witnesses",
        example: "Telling police you don't know someone when you do, in order to shield them from investigation"
      }
    ],
    degreeContext: "Resisting arrest without violence is typically a misdemeanor (fines, up to one year in jail). Resisting with violence, meaning striking or injuring an officer, is a felony. Obstruction of justice is a misdemeanor for simple interference but can be a federal felony when it affects federal investigations, with sentences up to 5–20 years depending on the underlying case.",
    sources: [
      { citation: "Cal. Penal Code § 148(a)(1)", jurisdiction: "CA", url: "https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=PEN&sectionNum=148." },
      { citation: "N.Y. Penal Law § 205.30", jurisdiction: "NY", url: "https://www.nysenate.gov/legislation/laws/PEN/205.30" },
      { citation: "Fla. Stat. § 843.01 (resisting officer with violence)", jurisdiction: "FL", url: "https://www.flsenate.gov/Laws/Statutes/2024/843.01" },
      { citation: "Va. Code Ann. § 18.2-460", jurisdiction: "VA", url: "https://law.lis.virginia.gov/vacode/18.2-460/" },
      { citation: "Ohio Rev. Code § 2921.33", jurisdiction: "OH", url: "https://codes.ohio.gov/ohio-revised-code/section-2921.33" },
      { citation: "720 ILCS 5/31-1", jurisdiction: "IL", url: "https://codes.findlaw.com/il/chapter-720-criminal-offenses/il-st-sect-720-5-31-1/" },
      { citation: "O.C.G.A. § 16-10-24", jurisdiction: "GA", url: "https://codes.findlaw.com/ga/title-16-crimes-and-offenses/ga-code-sect-16-10-24/" },
      { citation: "N.C. Gen. Stat. § 14-223", jurisdiction: "NC", url: "https://www.ncleg.gov/EnactedLegislation/Statutes/HTML/BySection/Chapter_14/GS_14-223.html" },
      { citation: "N.J.S.A. 2C:29-2", jurisdiction: "NJ", url: "https://codes.findlaw.com/nj/title-2c-the-new-jersey-code-of-criminal-justice/nj-st-sect-2c-29-2/" },
      { citation: "A.R.S. § 13-2508", jurisdiction: "AZ", url: "https://codes.findlaw.com/az/title-13-criminal-code/az-rev-st-sect-13-2508/" },
      { citation: "Tex. Penal Code § 38.03", jurisdiction: "TX", url: "https://codes.findlaw.com/tx/penal-code/penal-sect-38-03/" },
      { citation: "18 Pa.C.S. § 5104", jurisdiction: "PA", url: "https://law.onecle.com/pennsylvania/title-18/5104.html" },
      { citation: "MCL § 750.81d", jurisdiction: "MI", url: "https://law.onecle.com/michigan/chapter-750/750.81d.html" },
      { citation: "RCW 9A.76.040", jurisdiction: "WA", url: "https://app.leg.wa.gov/rcw/default.aspx?cite=9A.76.040" },
      { citation: "M.G.L. c. 268, § 32B", jurisdiction: "MA", url: "https://malegislature.gov/Laws/GeneralLaws/PartIV/TitleI/Chapter268/Section32B" },
      { citation: "Tenn. Code Ann. § 39-16-602", jurisdiction: "TN", url: "https://codes.findlaw.com/tn/title-39-criminal-offenses/tn-code-sect-39-16-602/" },
      { citation: "Ind. Code § 35-44.1-3-1", jurisdiction: "IN", url: "https://codes.findlaw.com/in/title-35-criminal-law-and-procedure/in-code-sect-35-44-1-3-1/" },
      { citation: "Mo. Rev. Stat. § 575.150", jurisdiction: "MO", url: "https://revisor.mo.gov/main/OneSection.aspx?section=575.150" },
      { citation: "Md. Code, Crim. Law § 9-408", jurisdiction: "MD", url: "https://codes.findlaw.com/md/criminal-law/md-code-crim-law-sect-9-408/" },
      { citation: "Wis. Stat. § 946.41", jurisdiction: "WI", url: "https://docs.legis.wisconsin.gov/document/statutes/946.41" },
      { citation: "C.R.S. § 18-8-103", jurisdiction: "CO", url: "https://codes.findlaw.com/co/title-18-criminal-code/co-rev-st-sect-18-8-103/" },
      { citation: "Minn. Stat. § 609.50 (obstructing legal process)", jurisdiction: "MN", url: "https://www.revisor.mn.gov/statutes/cite/609.50" },
      { citation: "S.C. Code Ann. § 16-9-320", jurisdiction: "SC", url: "https://www.scstatehouse.gov/code/t16c009.php" },
      { citation: "Ala. Code § 13A-10-41", jurisdiction: "AL", url: "https://law.onecle.com/alabama/title-13a/13A-10-41.html" },
      { citation: "La. Rev. Stat. § 14:108", jurisdiction: "LA", url: "https://codes.findlaw.com/la/revised-statutes/la-rev-stat-tit-14-sect-108/" },
      { citation: "Ky. Rev. Stat. Ann. § 520.090", jurisdiction: "KY", url: "https://codes.findlaw.com/ky/title-l-kentucky-penal-code/ky-rev-st-sect-520-090.html" },
      { citation: "Or. Rev. Stat. § 162.315", jurisdiction: "OR", url: "https://www.oregonlegislature.gov/bills_laws/ors/ors162.html" },
      { citation: "Conn. Gen. Stat. § 53a-167a (interfering with an officer)", jurisdiction: "CT", url: "https://codes.findlaw.com/ct/title-53a-penal-code/ct-gen-st-sect-53a-167a.html" },
      { citation: "Utah Code Ann. § 76-8-305 (interference with a peace officer)", jurisdiction: "UT", url: "https://codes.findlaw.com/ut/title-76-utah-criminal-code/ut-code-sect-76-8-305.html" },
      { citation: "Nev. Rev. Stat. § 199.280", jurisdiction: "NV", url: "https://www.leg.state.nv.us/nrs/NRS-199.html" },
      { citation: "Iowa Code § 719.1 (interference with official acts)", jurisdiction: "IA", url: "https://www.legis.iowa.gov/docs/code/719.1.pdf" },
      { citation: "Ark. Code Ann. § 5-54-103", jurisdiction: "AR", url: "https://codes.findlaw.com/ar/title-5-criminal-offenses/ar-code-sect-5-54-103/" },
      { citation: "Miss. Code Ann. § 97-9-73", jurisdiction: "MS", url: "https://codes.findlaw.com/ms/title-97-crimes/ms-code-sect-97-9-73/" },
      { citation: "Kan. Stat. Ann. § 21-5904 (interference with law enforcement)", jurisdiction: "KS", url: "https://www.ksrevisor.gov/statutes/chapters/ch21/021_059_0004.html" },
      { citation: "Neb. Rev. Stat. § 28-906 (obstructing a peace officer)", jurisdiction: "NE", url: "https://nebraskalegislature.gov/laws/statutes.php?statute=28-906" },
      { citation: "Idaho Code § 18-705", jurisdiction: "ID", url: "https://legislature.idaho.gov/statutesrules/idstat/Title18/T18CH7/SECT18-705/" },
      { citation: "W. Va. Code § 61-5-17 (obstructing officer)", jurisdiction: "WV", url: "https://code.wvlegislature.gov/61-5-17/" },
      { citation: "Haw. Rev. Stat. § 710-1026", jurisdiction: "HI", url: "https://law.onecle.com/hawaii/title-37/710-1026.html" },
      { citation: "N.H. Rev. Stat. Ann. § 642:2", jurisdiction: "NH", url: "https://gc.nh.gov/rsa/html/LXII/642/642-2.htm" },
      { citation: "17-A M.R.S. § 751-B", jurisdiction: "ME", url: "https://legislature.maine.gov/statutes/17-A/title17-Asec751-B.html" },
      { citation: "Mont. Code Ann. § 45-7-301", jurisdiction: "MT", url: "https://mca.legmt.gov/bills/mca/title_0450/chapter_0070/part_0030/section_0010/0450-0070-0030-0010.html" },
      { citation: "R.I. Gen. Laws § 11-32-1 (obstructing an officer)", jurisdiction: "RI", url: "http://webserver.rilegislature.gov/Statutes/TITLE11/11-32/11-32-1.HTM" },
      { citation: "11 Del. C. § 1257", jurisdiction: "DE", url: "https://delcode.delaware.gov/title11/c005/sc06/index.html" },
      { citation: "N.D. Cent. Code § 12.1-08-02", jurisdiction: "ND", url: "https://www.ndlegis.gov/cencode/t12-1c08.pdf" },
      { citation: "13 V.S.A. § 3017", jurisdiction: "VT", url: "https://codes.findlaw.com/vt/title-13-crimes-and-criminal-procedure/vt-st-tit-13-sect-3017/" },
      { citation: "D.C. Code § 22-405", jurisdiction: "DC", url: "https://code.dccouncil.gov/us/dc/council/code/sections/22-405" },
      { citation: "Wyo. Stat. § 6-5-204", jurisdiction: "WY", url: "https://www.wyoleg.gov/statutes/compress/title06.pdf" },
      { citation: "Alaska Stat. § 11.56.700", jurisdiction: "AK", url: "https://law.onecle.com/alaska/title-11/11.56.700.html" },
      { citation: "N.M. Stat. Ann. § 30-22-1", jurisdiction: "NM", url: "https://codes.findlaw.com/nm/chapter-30-criminal-offenses/nm-st-sect-30-22-1/" },
      { citation: "33 L.P.R.A. § 5311 (Código Penal art. 246, resistencia u obstrucción a la autoridad pública)", jurisdiction: "PR", url: "https://www.lexjuris.com/LexLex/Leyes2012/CodigoPenal2012.pdf" }
    ],
    dataConfidence: "high",
    lastVerified: "2026-08",
    notes: "California's base resisting-arrest offense is a misdemeanor with its own built-in weapon-removal enhancements (non-firearm and firearm) layered on top, provable even for an unsuccessful attempt to take the officer's firearm. Fresh Tier 2 sourcing project (2026-08): all 10 anchor states (CA, NY, FL, VA, OH, IL, GA, NC, NJ, AZ) plus expansion to the remaining 41 jurisdictions is ongoing.A short single-element statute (intentionally preventing an authorized arrest) with no separate weapon-based felony enhancement built into the section itself, unlike some states' resisting-arrest laws. Florida's violent-resisting statute is a straight third degree felony, with a separate lower-level non-violent resisting statute (§ 843.02) for passive noncompliance. Virginia folds resisting arrest into a broader obstruction-of-justice statute alongside intimidation and false statements to police, all sharing the same Class 1 misdemeanor baseline unless force or a threat ties to a drug, weapons, or violent-felony case. Ohio scales cleanly by harm across three tiers, from reckless/forcible resistance up to felony treatment specifically for a deadly weapon used or merely brandished. Illinois's base misdemeanor carries an unusual mandatory floor, 48 consecutive hours of imprisonment or 100 hours of community service that probation cannot reduce below, and requires a genuine underlying offense to have justified the arrest in the first place. Georgia carries a separate, specifically named felony for throwing bodily fluids at an officer, distinct from its general violent-resistance repeat-offense ladder. North Carolina requires the resistance to be the explicit PROXIMATE cause of any resulting injury, a causation element built directly into the statute's text. New Jersey grades using flight to resist as its own distinct middle tier, separate from and less severe than actual force or violence. Arizona explicitly names and defines a 'passive resistance' category, a nonviolent act intended merely to delay an arrest, as its own lower misdemeanor tier. Texas requires actual use of force, not merely threatening it, and explicitly eliminates the unlawful-arrest defense directly in the statute's text. Pennsylvania's statute is unusually narrow and single-tiered, with no separate deadly-weapon felony enhancement written into this section at all. Michigan is a genuine outlier: this offense is a felony at every tier, with no misdemeanor base at all, unlike nearly every other state surveyed. Washington is the opposite extreme: a single flat misdemeanor with no deadly-weapon felony enhancement written into the statute at all. Massachusetts's unlawful-arrest defense carve-out is conditional rather than absolute: it only removes the defense if the officer also wasn't using excessive force. Tennessee is notably lenient at the top: even a deadly weapon only elevates this to a Class A misdemeanor, with no felony tier at all. Indiana has an elaborately tiered vehicle-based escalation ladder, up to a Level 2 felony for vehicle operation causing death to a firefighter or officer. Missouri grades primarily by the severity of the underlying arrest itself, a felony-charge arrest automatically makes resisting a felony regardless of the resistance conduct. Maryland classifies this as a misdemeanor yet allows up to 3 years, a felony-level sentence attached to a misdemeanor label, one of several Maryland statutes surveyed with this pattern. Wisconsin separately grades false information or planted evidence that actually leads to an innocent person's conviction as its own Class H felony, distinct from the injury-based tiers. Colorado's version is a single flat Class 2 misdemeanor with no felony escalation or weapon-based enhancement at all. Minnesota separately covers obstructing firefighters and emergency medical personnel, and even threatening tax or licensing officials, under the identical penalty structure. South Carolina treats an assault on the officer as a wholly separate felony offense, not merely an enhanced version of simple resistance. Alabama's version is a single flat misdemeanor with no force-based or risk-based tiers at all. Louisiana's statute is unusually detailed on what counts as obstruction, down to crossing a police cordon via drone. Kentucky's version is a single flat Class A misdemeanor with no weapon-based felony enhancement at all. Oregon expressly excludes passive resistance, merely going limp, from qualifying as resisting at all. Connecticut equally covers interfering with a firefighter and escalates to a felony if the interference causes death or serious injury. Utah expressly protects merely recording an officer's plain-view public duties from counting as interference. Nevada grades this entirely by weapon type, a firearm reaches a full category higher than any other dangerous weapon. Iowa runs a separately graded, one-tier-higher track specifically for resisting a correctional officer while already in custody. Arkansas explicitly splits active resistance from merely passive refusal to submit, at two different misdemeanor tiers. Mississippi's version is a single flat misdemeanor with no felony tier or weapon enhancement written into this section at all. Kansas grades fleeing while armed with a firearm at severity level 5, several tiers above unarmed fleeing. Nebraska extends coverage to obstructing a police animal, and courts require an affirmative act, mere verbal refusal doesn't qualify. Idaho folds knowingly giving a false report to police into the same statute at the identical penalty. West Virginia independently reaches a 1-5 year felony specifically for attempting to disarm a covered officer. Hawaii's statute expressly clarifies it's no defense that the underlying arrest itself was unlawful. New Hampshire expressly states verbal protestations alone never constitute resisting arrest. Maine grades by the specific method used, merely refusing to stop is a lighter class than using force or creating injury risk. Montana expressly states it's no defense that the underlying arrest itself was unlawful. Rhode Island has no statute specifically titled resisting arrest; this general obstruction provision also covers firefighters. Delaware's resisting statute splits sharply by force level: passive noncompliance stays misdemeanor, but force or violence reaches a class G felony. North Dakota grades resisting by the severity of the underlying arrest itself, resisting a felony arrest is a class C felony versus misdemeanor for lesser arrests. Vermont's resisting statute stays a single flat offense with no weapon- or injury-based tiers. DC folds resisting directly into its assault-on-an-officer statute and expressly bars claiming the officer's authority was reasonably in doubt as a defense. Wyoming stacks three distinct offenses on the same officer interaction rather than grading a single crime by severity, escalating from a misdemeanor to a felony for causing injury or disarming the officer. Alaska keeps this a single flat class A misdemeanor with no felony tier at all, the same no-felony-tier structure Tennessee uses. New Mexico's version separately criminalizes willfully refusing to stop a vehicle for a marked police unit, layered onto the more common resisting and evading paths. Puerto Rico's version is an unusually broad nine-path misdemeanor that also reaches refusing to help stop a crime or answer a fiscal authority's questions, not just resisting arrest itself.",
  },
  // ════════════════════════════════════════════════════════════════════════════
  // ⚠  PENDING ATTORNEY REVIEW: entries added 2026-08
  //
  // The 16 entries below were bulk-drafted from pattern jury instructions and
  // general legal knowledge by an AI assistant.  They have NOT been reviewed
  // by a licensed criminal defense attorney.  Until reviewed, advocates should
  // treat any explanation in this section as illustrative only, not as legal
  // advice.
  //
  // Review checklist: docs/attorney-review-charge-explanations.md
  // When an entry is approved, replace this section header comment on that
  // entry's block with:
  //   // Attorney-reviewed: <attorney name>, <YYYY-MM-DD>
  // ════════════════════════════════════════════════════════════════════════════

  // ── Perjury ───────────────────────────────────────────────────────────────
  // ⚠ PENDING ATTORNEY REVIEW (2026-08): see docs/attorney-review-charge-explanations.md
  {
    chargePattern: /perjury|false.swearing/i,
    slug: "perjury",
    plainSummary: "Perjury means you made a false statement under oath, such as in court testimony, a deposition, or on a sworn document, while knowing the statement was false. The lie must be material, meaning it had the potential to affect the outcome of the case. An honest mistake or a statement you believed to be true at the time is not perjury.",
    keyTerms: [
      {
        term: "Under Oath",
        plainMeaning: "You had formally sworn or affirmed to tell the truth: in a courtroom, a deposition, a grand jury, or on a sworn affidavit",
        example: "Testimony given after being sworn in by the court clerk, or a signed and notarized affidavit"
      },
      {
        term: "Materiality",
        plainMeaning: "The false statement must have been about something important to the case, not a minor or irrelevant detail",
        example: "Lying about where you were on the night of the crime is material; lying about what you had for breakfast is not"
      },
      {
        term: "Knowing Falsity",
        plainMeaning: "You knew the statement was false when you made it. Being wrong or misremembering is not perjury",
        example: "Testifying that you've never met someone when you clearly remember meeting them multiple times"
      }
    ],
    degreeContext: "Perjury is a felony in nearly all US jurisdictions, but not universally at every grade: New York grades perjury into three degrees, and its base offense (perjury in the third degree, any false statement under oath) is only a class A misdemeanor; the felony grades there require that the false statement was material and made in an official proceeding. Federal perjury carries up to 5 years in prison per count. State felony perjury typically carries 2–5 years (Virginia and North Carolina treat it as a felony that also disqualifies the person from ever testifying under oath or holding public office in some contexts). Multiple false statements in the same proceeding can be charged as separate counts. Prosecutors treat perjury seriously because it directly undermines the justice system, and judges have little tolerance for it at sentencing.",
    sources: [
      { citation: "Cal. Penal Code § 118", jurisdiction: "CA", url: "https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=PEN&sectionNum=118." },
      { citation: "N.Y. Penal Law §§ 210.05 (third degree, class A misdemeanor), 210.10, 210.15", jurisdiction: "NY", url: "https://www.nysenate.gov/legislation/laws/PEN/210.15" },
      { citation: "Fla. Stat. § 837.02", jurisdiction: "FL", url: "https://www.flsenate.gov/Laws/Statutes/2024/837.02" },
      { citation: "Va. Code Ann. § 18.2-434", jurisdiction: "VA", url: "https://law.lis.virginia.gov/vacode/18.2-434/" },
      { citation: "Ohio Rev. Code § 2921.11", jurisdiction: "OH", url: "https://codes.ohio.gov/ohio-revised-code/section-2921.11" },
      { citation: "720 ILCS 5/32-2", jurisdiction: "IL", url: "https://www.ilga.gov/legislation/ilcs/documents/072000050K32-2.htm" },
      { citation: "O.C.G.A. § 16-10-70", jurisdiction: "GA", url: "https://codes.findlaw.com/ga/title-16-crimes-and-offenses/ga-code-sect-16-10-70/" },
      { citation: "N.C. Gen. Stat. § 14-209", jurisdiction: "NC", url: "https://www.ncleg.gov/EnactedLegislation/Statutes/HTML/BySection/Chapter_14/GS_14-209.html" },
      { citation: "N.J.S.A. 2C:28-1", jurisdiction: "NJ", url: "https://codes.findlaw.com/nj/title-2c-the-new-jersey-code-of-criminal-justice/nj-st-sect-2c-28-1/" },
      { citation: "A.R.S. § 13-2702", jurisdiction: "AZ", url: "https://codes.findlaw.com/az/title-13-criminal-code/az-rev-st-sect-13-2702/" },
      { citation: "18 U.S.C. § 1621", jurisdiction: "federal", url: "https://uscode.house.gov/view.xhtml?req=granuleid:USC-prelim-title18-section1621&num=0&edition=prelim" }
    ],
    pendingAttorneyReview: true,
    dataConfidence: "medium",
    lastVerified: "2026-08",
    notes: "⚠ PENDING ATTORNEY REVIEW (added 2026-08): AI-drafted, now sourced against the 10 anchor-state perjury statutes plus 18 U.S.C. § 1621 (2026-08 sourcing pass). Not reviewed by a licensed criminal defense attorney. Corrections made during sourcing: the original claim that perjury is 'a felony in all US jurisdictions' was wrong: New York's base perjury offense (third degree, N.Y. Penal Law § 210.05) is a class A misdemeanor, with materiality in an official proceeding required to reach the felony grades; degreeContext was rewritten accordingly. Materiality is an element in most anchor states (CA § 118, FL § 837.02, OH § 2921.11, IL 720 ILCS 5/32-2, NJ 2C:28-1, AZ § 13-2702) but Virginia's § 18.2-434 and North Carolina's § 14-209 do not use a materiality element in the same way. Remaining risk areas for attorney review: (1) recantation defense availability varies by jurisdiction (NJ 2C:28-1(d) codifies one; most anchors do not); (2) two-witness/corroboration rule split; (3) subornation of perjury as a separate charge not discussed here; (4) federal sentence may stack per false statement, not per proceeding. See docs/attorney-review-charge-explanations.md.",
  },
  // ── Marijuana / Cannabis Possession ───────────────────────────────────────
  {
    chargePattern: /possession.of.(?:marijuana|cannabis|thc)|marijuana.possession|cannabis.possession|unlawful.possession.of.cannabis|possession.of.small.amount|possession.of.weed|marijuana.over.legal.limit|cannabis.over.legal/i,
    slug: "marijuana-possession",
    plainSummary: "Marijuana possession means you had cannabis, THC products, or related items and it was either illegal in that state, exceeded the legal personal-use limit, or you were in a prohibited location (like a school zone or a state that doesn't allow recreational use). Even in states that have legalized marijuana, possessing more than the legal personal limit or possessing it in certain places remains a crime. The prosecutor must prove you knowingly had the substance.",
    keyTerms: [
      {
        term: "Personal Use Limit",
        plainMeaning: "The maximum amount of marijuana a person may legally possess in states where it is legal: typically 1 to 2 ounces for adults",
        example: "Possessing 4 ounces in a state where the legal limit is 1 ounce is still a crime even though marijuana is legal there"
      },
      {
        term: "Over Legal Limit",
        plainMeaning: "Having marijuana in an amount that exceeds the legal personal allowance, often charged separately from full illegality",
        example: "Being caught with 3 ounces when your state's limit is 1 ounce"
      },
      {
        term: "THC",
        plainMeaning: "The active psychoactive compound in marijuana. Products containing THC, such as edibles, oils, wax, and concentrates, are subject to the same possession laws as raw cannabis",
        example: "A THC vape cartridge is treated as marijuana possession in most jurisdictions"
      }
    ],
    degreeContext: "Simple possession of a small amount (under 1 ounce in most states) is a misdemeanor or, in many legalization states, a civil infraction with a fine only. Possession of larger amounts or in a school zone is a more serious misdemeanor or felony. Amounts large enough to suggest distribution (often over 1 pound) shift the charge toward trafficking.",
    sources: [
      { citation: "Cal. Health & Safety Code § 11357", jurisdiction: "CA", url: "https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=HSC&sectionNum=11357." },
      { citation: "N.Y. Penal Law §§ 222.25, 222.30 (unlawful/criminal possession of cannabis over legal limits)", jurisdiction: "NY", url: "https://www.nysenate.gov/legislation/laws/PEN/222.25" },
      { citation: "Fla. Stat. § 893.13(6)(b)", jurisdiction: "FL", url: "https://www.flsenate.gov/Laws/Statutes/2024/893.13" },
      { citation: "Va. Code Ann. § 4.1-1105.1 (possession over legal limit); § 4.1-1100 (legal personal amount)", jurisdiction: "VA", url: "https://law.lis.virginia.gov/vacode/4.1-1105.1/" },
      { citation: "Ohio Rev. Code § 2925.11(C)(3); ch. 3780 (adult use)", jurisdiction: "OH", url: "https://codes.ohio.gov/ohio-revised-code/section-2925.11" },
      { citation: "410 ILCS 705/10-10 (legal possession limits); 720 ILCS 550/4 (Cannabis Control Act penalties)", jurisdiction: "IL", url: "https://www.ilga.gov/legislation/ilcs/documents/041007050K10-10.htm" },
      { citation: "O.C.G.A. § 16-13-30(j); § 16-13-2(b) (misdemeanor for ≤1 oz)", jurisdiction: "GA", url: "https://codes.findlaw.com/ga/title-16-crimes-and-offenses/ga-code-sect-16-13-30/" },
      { citation: "N.C. Gen. Stat. § 90-95(d)(4)", jurisdiction: "NC", url: "https://www.ncleg.gov/EnactedLegislation/Statutes/HTML/BySection/Chapter_90/GS_90-95.html" },
      { citation: "N.J.S.A. 2C:35-10c (possession over 6 oz); 24:6I-22 (legal personal possession)", jurisdiction: "NJ", url: "https://codes.findlaw.com/nj/title-2c-the-new-jersey-code-of-criminal-justice/nj-st-sect-2c-35-10/" },
      { citation: "A.R.S. § 36-2852 (legal limits, Prop 207); § 13-3405 (possession over limits)", jurisdiction: "AZ", url: "https://codes.findlaw.com/az/title-13-criminal-code/az-rev-st-sect-13-3405/" }
    ],
    pendingAttorneyReview: true,
    dataConfidence: "medium",
    lastVerified: "2026-08",
    notes: "⚠ PENDING ATTORNEY REVIEW (added 2026-08): AI-drafted, now sourced against the 10 anchor jurisdictions (2026-08 sourcing pass). Not reviewed by a licensed criminal defense attorney. The anchor states split cleanly: CA, NY, VA, OH, IL, NJ, and AZ have legalized adult recreational possession up to a limit (with over-limit possession remaining a violation, misdemeanor, or felony by amount), while FL, GA, and NC still criminalize simple possession: FL ≤20 g and GA ≤1 oz are misdemeanors, NC ≤0.5 oz is a fine-only class 3 misdemeanor. The 'typically 1 to 2 ounces' personal-use generalization matches CA (28.5 g), IL (30 g), VA (1 oz public), AZ (1 oz) but NY allows 3 oz and NJ 6 oz. Remaining risk areas: (1) limits change frequently as legalization laws evolve; (2) school-zone distance thresholds vary by state; (3) trafficking weight thresholds vary widely; (4) several anchors treat concentrates differently (AZ caps at 5 g, IL at 5 g, NY at 24 g). See docs/attorney-review-charge-explanations.md.",
  },
  // ── Rape ──────────────────────────────────────────────────────────────────
  {
    chargePattern: /rape(?!.*child\s+abuse)|rape.in.the.(?:first|second|third)|rape.of.a.child/i,
    slug: "rape",
    plainSummary: "Rape is the crime of non-consensual sexual penetration. It is the same conduct that many states now call 'sexual assault in the first degree,' but some states still use the term rape. The prosecution must prove penetration occurred and that the victim did not or could not consent. Rape of a child is a separate, more serious offense involving a victim under a specified age. These are serious felonies with lengthy mandatory sentences.",
    keyTerms: [
      {
        term: "Penetration",
        plainMeaning: "Any sexual penetration, however slight, of any body part or with any object. This is the act element that distinguishes rape from lesser sexual offenses",
        example: "Even minimal penetration satisfies this element. The act does not have to be completed"
      },
      {
        term: "Lack of Consent",
        plainMeaning: "The victim did not freely agree to the act, or was legally incapable of consenting due to age, intoxication, unconsciousness, or mental incapacity",
        example: "A person who is unconscious or heavily intoxicated cannot give legal consent regardless of what they may have said earlier"
      },
      {
        term: "Force or Coercion",
        plainMeaning: "In some definitions, the act must have been accomplished through physical force, threats, or taking advantage of the victim's incapacity",
        example: "Using physical restraint, threats of harm, or a position of authority to overcome the victim's resistance"
      }
    ],
    degreeContext: "Rape is universally a felony. First-degree or forcible rape (involving force, weapons, or serious injury) typically carries 10–25 years or life. Lower degrees cover non-forcible or incapacity-based conduct and carry shorter but still substantial sentences (3–15 years). Rape of a child carries the longest sentences; several states impose mandatory minimums of 10–25 years to life. Sex offender registration is generally required after conviction in every state, though the registration tier and duration vary.",
    sources: [
      { citation: "Cal. Penal Code § 261", jurisdiction: "CA", url: "https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=PEN&sectionNum=261." },
      { citation: "N.Y. Penal Law § 130.35 (rape, first degree)", jurisdiction: "NY", url: "https://www.nysenate.gov/legislation/laws/PEN/130.35" },
      { citation: "Fla. Stat. § 794.011 (sexual battery)", jurisdiction: "FL", url: "https://www.flsenate.gov/Laws/Statutes/2024/794.011" },
      { citation: "Va. Code Ann. § 18.2-61", jurisdiction: "VA", url: "https://law.lis.virginia.gov/vacode/18.2-61/" },
      { citation: "Ohio Rev. Code § 2907.02", jurisdiction: "OH", url: "https://codes.ohio.gov/ohio-revised-code/section-2907.02" },
      { citation: "720 ILCS 5/11-1.20 (criminal sexual assault); 5/11-1.30 (aggravated)", jurisdiction: "IL", url: "https://www.ilga.gov/legislation/ilcs/documents/072000050K11-1.20.htm" },
      { citation: "O.C.G.A. § 16-6-1", jurisdiction: "GA", url: "https://codes.findlaw.com/ga/title-16-crimes-and-offenses/ga-code-sect-16-6-1/" },
      { citation: "N.C. Gen. Stat. § 14-27.21 (first-degree forcible rape)", jurisdiction: "NC", url: "https://www.ncleg.gov/EnactedLegislation/Statutes/HTML/BySection/Chapter_14/GS_14-27.21.html" },
      { citation: "N.J.S.A. 2C:14-2 (sexual assault / aggravated sexual assault)", jurisdiction: "NJ", url: "https://codes.findlaw.com/nj/title-2c-the-new-jersey-code-of-criminal-justice/nj-st-sect-2c-14-2/" },
      { citation: "A.R.S. § 13-1406 (sexual assault)", jurisdiction: "AZ", url: "https://codes.findlaw.com/az/title-13-criminal-code/az-rev-st-sect-13-1406/" }
    ],
    pendingAttorneyReview: true,
    dataConfidence: "medium",
    lastVerified: "2026-08",
    notes: "⚠ PENDING ATTORNEY REVIEW (added 2026-08): AI-drafted, now sourced against the 10 anchor jurisdictions (2026-08 sourcing pass). Not reviewed by a licensed criminal defense attorney. This entry covers a serious and legally sensitive charge area. Terminology confirmed to vary across anchors exactly as the plainSummary warns: CA, NY, VA, OH, GA, and NC keep 'rape' as the statutory name; FL calls the same conduct 'sexual battery' (§ 794.011); IL uses 'criminal sexual assault' (720 ILCS 5/11-1.20); NJ uses 'sexual assault/aggravated sexual assault' (2C:14-2); AZ uses 'sexual assault' (§ 13-1406). The former claim that 'all convictions require sex offender registration' with mandatory 10–25-to-life for child rape everywhere was softened: registration is generally required in every anchor state but tiers/durations differ, and the mandatory-minimum figures match FL § 794.011(2) and NC § 14-27.23-.24-style child provisions but not every anchor. Remaining risk areas: (1) consent standard and force requirement vary significantly by state (NY moved to a lack-of-consent-centered structure); (2) statutory rape (age-based) is a distinct crime; this entry addresses forcible/incapacity rape; (3) mandatory minimums and registration change frequently. See docs/attorney-review-charge-explanations.md.",
  },
  // ── Forgery ───────────────────────────────────────────────────────────────
  {
    chargePattern: /forgery(?!.*check)|forging|uttering.(?:forged|false)/i,
    slug: "forgery",
    plainSummary: "Forgery means you made, altered, or used a false written document with the intent to defraud someone. This covers a wide range of documents: signatures, checks, contracts, IDs, prescriptions, wills, and official documents. The prosecutor must prove you knowingly created or used a fake or altered document, and that you intended to deceive.",
    keyTerms: [
      {
        term: "False Writing",
        plainMeaning: "Creating a document that falsely appears to be genuine, or altering a real document to say something it doesn't say",
        example: "Signing someone else's name on a check, or changing the amount on a check you received"
      },
      {
        term: "Intent to Defraud",
        plainMeaning: "You meant to use the document to trick someone into giving you money, property, or a benefit",
        example: "Creating a fake prescription to get medication, or altering a contract to change the payment terms in your favor"
      },
      {
        term: "Uttering",
        plainMeaning: "Passing or presenting a forged document to someone, even if you didn't create it yourself",
        example: "Handing a forged check to a bank teller to cash it, even if someone else forged the signature"
      }
    ],
    degreeContext: "Forgery is typically a felony when it involves financial instruments, official documents, or significant dollar amounts. Minor forgeries (fake IDs for alcohol, small-value document alterations) may be misdemeanors. Sentences range from 1–3 years for less serious forgery to 5–10 years for large-scale fraud involving forged documents.",
    sources: [
      { citation: "Cal. Penal Code § 470 (definition); § 473 (penalty)", jurisdiction: "CA", url: "https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=PEN&sectionNum=473." },
      { citation: "N.Y. Penal Law § 170.05", jurisdiction: "NY", url: "https://www.nysenate.gov/legislation/laws/PEN/170.05" },
      { citation: "Fla. Stat. § 831.01", jurisdiction: "FL", url: "https://www.flsenate.gov/Laws/Statutes/2024/831.01" },
      { citation: "Va. Code Ann. § 18.2-172", jurisdiction: "VA", url: "https://law.lis.virginia.gov/vacode/18.2-172/" },
      { citation: "Ohio Rev. Code § 2913.31", jurisdiction: "OH", url: "https://codes.ohio.gov/ohio-revised-code/section-2913.31" },
      { citation: "720 ILCS 5/17-3", jurisdiction: "IL", url: "https://codes.findlaw.com/il/chapter-720-criminal-offenses/il-st-sect-720-5-17-3/" },
      { citation: "O.C.G.A. § 16-9-1", jurisdiction: "GA", url: "https://codes.findlaw.com/ga/title-16-crimes-and-offenses/ga-code-sect-16-9-1/" },
      { citation: "N.C. Gen. Stat. § 14-119 (forgery of instruments)", jurisdiction: "NC", url: "https://www.ncleg.gov/EnactedLegislation/Statutes/HTML/BySection/Chapter_14/GS_14-119.html" },
      { citation: "N.J.S.A. 2C:21-1", jurisdiction: "NJ", url: "https://codes.findlaw.com/nj/title-2c-the-new-jersey-code-of-criminal-justice/nj-st-sect-2c-21-1/" },
      { citation: "A.R.S. § 13-2002", jurisdiction: "AZ", url: "https://codes.findlaw.com/az/title-13-criminal-code/az-rev-st-sect-13-2002/" },
      { citation: "Tex. Penal Code § 32.21", jurisdiction: "TX", url: "https://codes.findlaw.com/tx/penal-code/penal-sect-32-21/" },
      { citation: "18 Pa.C.S. § 4101", jurisdiction: "PA", url: "https://law.onecle.com/pennsylvania/title-18/4101.html" },
      { citation: "MCL § 750.248", jurisdiction: "MI", url: "https://law.onecle.com/michigan/chapter-750/750.248.html" },
      { citation: "RCW 9A.60.020", jurisdiction: "WA", url: "https://app.leg.wa.gov/rcw/default.aspx?cite=9A.60.020" },
      { citation: "M.G.L. c. 267, § 1", jurisdiction: "MA", url: "https://malegislature.gov/Laws/GeneralLaws/PartIV/TitleI/Chapter267/Section1" },
      { citation: "Tenn. Code Ann. § 39-14-114", jurisdiction: "TN", url: "https://codes.findlaw.com/tn/title-39-criminal-offenses/tn-code-sect-39-14-114/" },
      { citation: "Ind. Code § 35-43-5-2", jurisdiction: "IN", url: "https://codes.findlaw.com/in/title-35-criminal-law-and-procedure/in-code-sect-35-43-5-2/" },
      { citation: "Mo. Rev. Stat. § 570.090", jurisdiction: "MO", url: "https://revisor.mo.gov/main/OneSection.aspx?section=570.090" },
      { citation: "Md. Code, Crim. Law § 8-601", jurisdiction: "MD", url: "https://codes.findlaw.com/md/criminal-law/md-code-crim-law-sect-8-601/" },
      { citation: "Wis. Stat. § 943.38", jurisdiction: "WI", url: "https://docs.legis.wisconsin.gov/document/statutes/943.38" },
      { citation: "C.R.S. § 18-5-102", jurisdiction: "CO", url: "https://codes.findlaw.com/co/title-18-criminal-code/co-rev-st-sect-18-5-102/" },
      { citation: "Minn. Stat. § 609.631 (check forgery)", jurisdiction: "MN", url: "https://www.revisor.mn.gov/statutes/cite/609.631" },
      { citation: "S.C. Code Ann. § 16-13-10", jurisdiction: "SC", url: "https://www.scstatehouse.gov/code/t16c013.php" },
      { citation: "Ala. Code § 13A-9-3 (forgery, second degree)", jurisdiction: "AL", url: "https://law.onecle.com/alabama/title-13a/13A-9-3.html" },
      { citation: "La. Rev. Stat. § 14:72", jurisdiction: "LA", url: "https://codes.findlaw.com/la/revised-statutes/la-rev-stat-tit-14-sect-72/" },
      { citation: "Ky. Rev. Stat. Ann. § 516.060 (criminal possession of forged instrument, second degree)", jurisdiction: "KY", url: "https://codes.findlaw.com/ky/title-l-kentucky-penal-code/ky-rev-st-sect-516-060.html" },
      { citation: "Or. Rev. Stat. § 165.007 (forgery, second degree)", jurisdiction: "OR", url: "https://www.oregonlegislature.gov/bills_laws/ors/ors165.html" },
      { citation: "Conn. Gen. Stat. § 53a-139 (forgery, second degree)", jurisdiction: "CT", url: "https://codes.findlaw.com/ct/title-53a-penal-code/ct-gen-st-sect-53a-139.html" },
      { citation: "Utah Code Ann. § 76-6-501", jurisdiction: "UT", url: "https://codes.findlaw.com/ut/title-76-utah-criminal-code/ut-code-sect-76-6-501.html" },
      { citation: "Nev. Rev. Stat. § 205.090", jurisdiction: "NV", url: "https://www.leg.state.nv.us/nrs/NRS-205.html" },
      { citation: "Iowa Code § 715A.2", jurisdiction: "IA", url: "https://www.legis.iowa.gov/docs/code/715A.2.pdf" },
      { citation: "Ark. Code Ann. § 5-37-201", jurisdiction: "AR", url: "https://codes.findlaw.com/ar/title-5-criminal-offenses/ar-code-sect-5-37-201/" },
      { citation: "Miss. Code Ann. § 97-21-33", jurisdiction: "MS", url: "https://codes.findlaw.com/ms/title-97-crimes/ms-code-sect-97-21-33/" },
      { citation: "Kan. Stat. Ann. § 21-5823", jurisdiction: "KS", url: "https://www.ksrevisor.gov/statutes/chapters/ch21/021_058_0023.html" },
      { citation: "Neb. Rev. Stat. § 28-602 (forgery, first degree)", jurisdiction: "NE", url: "https://nebraskalegislature.gov/laws/statutes.php?statute=28-602" },
      { citation: "Idaho Code §§ 18-3601, 18-3604", jurisdiction: "ID", url: "https://legislature.idaho.gov/statutesrules/idstat/Title18/T18CH36/SECT18-3604/" },
      { citation: "W. Va. Code § 61-4-5", jurisdiction: "WV", url: "https://code.wvlegislature.gov/61-4-5/" },
      { citation: "Haw. Rev. Stat. § 708-852 (forgery, second degree)", jurisdiction: "HI", url: "https://law.onecle.com/hawaii/title-37/708-852.html" },
      { citation: "N.H. Rev. Stat. Ann. § 638:1", jurisdiction: "NH", url: "https://gc.nh.gov/rsa/html/LXII/638/638-1.htm" },
      { citation: "17-A M.R.S. § 703", jurisdiction: "ME", url: "https://legislature.maine.gov/statutes/17-A/title17-Asec703.html" },
      { citation: "Mont. Code Ann. § 45-6-325", jurisdiction: "MT", url: "https://mca.legmt.gov/bills/mca/title_0450/chapter_0060/part_0030/section_0250/0450-0060-0030-0250.html" },
      { citation: "R.I. Gen. Laws § 11-17-1", jurisdiction: "RI", url: "http://webserver.rilegislature.gov/Statutes/TITLE11/11-17/11-17-1.HTM" },
      { citation: "11 Del. C. § 861", jurisdiction: "DE", url: "https://codes.findlaw.com/de/title-11-crimes-and-criminal-procedure/de-code-sect-11-861/" },
      { citation: "N.D. Cent. Code § 12.1-24-01", jurisdiction: "ND", url: "https://www.ndlegis.gov/cencode/t12-1c24.pdf" },
      { citation: "13 V.S.A. § 1801", jurisdiction: "VT", url: "https://codes.findlaw.com/vt/title-13-crimes-and-criminal-procedure/vt-st-tit-13-sect-1801/" },
      { citation: "D.C. Code §§ 22-3241, 22-3242", jurisdiction: "DC", url: "https://code.dccouncil.gov/us/dc/council/code/sections/22-3242" },
      { citation: "Wyo. Stat. § 6-3-602", jurisdiction: "WY", url: "https://www.wyoleg.gov/statutes/compress/title06.pdf" },
      { citation: "Alaska Stat. § 11.46.500 (first degree)", jurisdiction: "AK", url: "https://law.onecle.com/alaska/title-11/11.46.500.html" },
      { citation: "N.M. Stat. Ann. § 30-16-10", jurisdiction: "NM", url: "https://codes.findlaw.com/nm/chapter-30-criminal-offenses/nm-st-sect-30-16-10/" },
      { citation: "33 L.P.R.A. § 5411 (Código Penal art. 211, falsificación de documentos)", jurisdiction: "PR", url: "https://www.lexjuris.com/LexLex/Leyes2012/CodigoPenal2012.pdf" }
    ],
    pendingAttorneyReview: true,
    dataConfidence: "high",
    lastVerified: "2026-08",
    notes: "⚠ PENDING ATTORNEY REVIEW (added 2026-08): This entry was AI-drafted and sourced against statutes but has not been reviewed by a licensed criminal defense attorney. See docs/attorney-review-charge-explanations.md. California treats forgery as a 'wobbler' (misdemeanor or felony at prosecutorial/court discretion), except Proposition 47 locked forgery of specified financial instruments valued at $950 or less into a straight misdemeanor absent disqualifying priors. Fresh Tier 2 sourcing project (2026-08): all 10 anchor states (CA, NY, FL, VA, OH, IL, GA, NC, NJ, AZ) plus expansion to the remaining 41 jurisdictions is ongoing.New York's base forgery tier is a straight Class A misdemeanor; higher degrees escalate specifically for particular instrument categories like government documents, money, or securities, not covered by this base citation. Florida's forgery statute enumerates a specific list of covered document types (deeds, wills, bonds, insurance policies) rather than using a general standard. Virginia uses a general 'any writing' standard instead of an enumerated document list, carving out only checks and public records, which are covered by separate statutes. Ohio runs a value-based felony ladder for general forgery but keeps forged ID cards on a separate flat-misdemeanor track with its own mandatory minimum fine on a repeat conviction. Illinois explicitly criminalizes unlawfully using someone else's digital or electronic signature within its base forgery statute, and grades a forged Universal Product Code label and a forged academic degree at their own distinct, notably lower tiers. Georgia splits forgery across two independent axes, uttered-vs-possessed for ordinary writings and a $1,500 value line specifically for checks, rather than one unified scale. North Carolina grades purely by QUANTITY of counterfeit instruments (one vs. five or more) rather than by dollar value at all. New Jersey grades almost entirely by document TYPE (government documents, checks, IDs) rather than value, and separately criminalizes possessing forgery-making equipment as its own offense. Arizona uses a flat Class 4 felony for essentially any forgery, with its one enhancement tied to an unrelated crime, using a forged instrument to acquire a smuggling 'drop house.' Texas layers two independent grading systems onto the same statute: document type for government/commercial instruments, and dollar value when forgery is used to obtain property or a service. Pennsylvania grades purely by document type with no dollar-value component to the grading at all, a cleaner single-axis structure. Michigan uses a single flat felony tier reaching up to 14 years, with no value-based or document-type tiering at all. Washington is similarly flat (Class C felony) but adds a distinctive identity-theft venue rule letting prosecution occur wherever the victim resides. Massachusetts uses a single flat felony tier up to 10 years for a broad enumerated document list, with no value-based tiering at all. Tennessee grades by the theft-value ladder but with a distinctive floor: forgery can never be graded lower than a Class E felony regardless of value. Indiana explicitly separates forgery (requiring fraud intent) from a distinct counterfeiting offense needing only knowing conduct. Missouri's single flat felony tier covers destroying documents and falsifying objects like receipts alongside ordinary alteration. Maryland grades creating a counterfeit document as a felony but merely possessing one with fraudulent intent as a misdemeanor, despite the misdemeanor carrying a longer maximum term. Wisconsin splits forgery by document TYPE rather than value, with a distinctly lower misdemeanor tier for false antiquity claims, altered ID documents, and false craftsman labels. Colorado presumes intent to defraud whenever a forged document is presented specifically to a peace officer. Minnesota's most directly applicable citation is a check-specific forgery statute graded on the same value ladder as general theft. South Carolina grades forgery by dollar amount, with a genuinely low felony floor: any forged instrument under $10,000 is already felony-level. Alabama grades forgery by the type of instrument rather than dollar value, with checks and commercial instruments always reaching felony status. Louisiana is not graded by dollar value at all; forging and merely possessing a forged writing share the identical single felony tier. Kentucky's citation is framed as possession of a forged instrument rather than the act of forging itself. Oregon's first-degree felony tier specifically includes 15 or more retail receipts or product code labels, a modern anti-fraud addition. Connecticut folds physician prescription fraud directly into its general forgery statute rather than a separate drug-fraud offense. Utah is not graded by dollar value at all, and rejects the defense that signing one's own real name defeats a forgery charge. Nevada likewise applies one flat felony class regardless of the instrument's value, despite listing a wide range of instrument types. Iowa grades by the instrument's institutional significance, government documents reach felony while private contracts stay misdemeanor. Arkansas uses the identical institutional-significance split, government instruments reach first degree, private ones second degree. Mississippi grades forgery on the exact same value ladder as its own grand larceny statute. Kansas grades entirely by repeat-offense count rather than value, with a third conviction barring probation until a mandatory minimum is served. Nebraska's first-degree tier is reserved specifically for government and corporate financial instruments, not graded by value. Idaho likewise isn't graded by value or instrument type, a single flat felony with an unusually wide 1-to-14-year range. West Virginia has a modern demand-draft provision closing a specific check-fraud loophole involving 'no signature required' account drafts. Hawaii extends coverage to fraudulently encoding a check's magnetic ink character recognition numbers. New Hampshire grades by instrument type, with fake insurance certificates carrying their own distinct misdemeanor tier. Maine separately criminalizes causing someone to sign a document through deception, a trick-based path distinct from altering. Montana jumps from a modest county-jail misdemeanor to a 20-year felony ceiling based on scheme involvement or value over $1,500. Rhode Island isn't graded by value at all, and reaches an unusually specific list including lottery and transportation tickets. Delaware grades forgery by the TYPE of instrument forged, government securities reach the top tier, rather than by dollar value. North Dakota layers instrument-type and dollar-value paths into one statute; government obligations are automatically class B felony regardless of value. Vermont's forgery statute is a single flat felony tier with no value-based or instrument-type grading at all. DC grades forgery in three tiers combining instrument type and dollar value, with government instruments and securities reaching the top tier regardless of value. Wyoming's forgery statute carries a single felony tier up to 10 years, with a narrow misdemeanor carve-out for only two specific low-stakes document types. Alaska reserves its first degree tier narrowly for government-issued money, securities, and postage, with lower-value instruments falling to a lesser degree. New Mexico grades by dollar value like theft, but automatically elevates any forged real-property or testamentary instrument to a felony regardless of value. Puerto Rico's forgery statute is a flat fixed 3-year term with no value-based grading at all, structurally simpler than the value- or instrument-type-graded statutes found in most states surveyed.",
  },
  // ── Failure to Appear ─────────────────────────────────────────────────────
  {
    chargePattern: /failure.to.appear|failure.to.report|bench.warrant.*failure/i,
    slug: "failure-to-appear",
    plainSummary: "Failure to appear means you missed a required court date without a legal excuse. This is a separate criminal charge on top of your underlying case, and it results in a bench warrant being issued for your arrest. The prosecutor must prove you had notice of the court date and willfully failed to appear. A genuine emergency or lack of notice may be a defense.",
    keyTerms: [
      {
        term: "Bench Warrant",
        plainMeaning: "A warrant issued directly by the judge authorizing police to arrest you and bring you before the court",
        example: "After you miss court, the judge signs a warrant. Any routine traffic stop can result in your immediate arrest"
      },
      {
        term: "Notice of Court Date",
        plainMeaning: "Proof that you knew about the hearing: given in person at a prior hearing, by mail, or through your attorney",
        example: "Signing paperwork at your last court date confirming you know the next date. That signature is evidence of notice"
      },
      {
        term: "Willfulness",
        plainMeaning: "You intentionally chose not to appear, not that you forgot or had an emergency beyond your control",
        example: "Being in the hospital on the day of the hearing, with medical records to prove it, may negate willfulness"
      }
    ],
    degreeContext: "Failure to appear on a misdemeanor is typically a misdemeanor itself, carrying fines and up to 6–12 months in jail. Failure to appear on a felony case is usually a separate felony, with 1–3 years additional. Beyond the criminal charge, the outstanding bench warrant follows you indefinitely. It can surface during any police contact, including traffic stops, years later.",
    sources: [
      { citation: "Cal. Penal Code § 1320.5 (felony); § 1320 (misdemeanor)", jurisdiction: "CA", url: "https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=PEN&sectionNum=1320.5." },
      { citation: "N.Y. Penal Law § 215.57 (1st degree); § 215.56 (2nd degree)", jurisdiction: "NY", url: "https://www.nysenate.gov/legislation/laws/PEN/215.57" },
      { citation: "Fla. Stat. § 843.15", jurisdiction: "FL", url: "https://www.flsenate.gov/Laws/Statutes/2024/843.15" },
      { citation: "Va. Code Ann. § 19.2-128", jurisdiction: "VA", url: "https://law.lis.virginia.gov/vacode/19.2-128/" },
      { citation: "Ohio Rev. Code § 2937.99", jurisdiction: "OH", url: "https://codes.ohio.gov/ohio-revised-code/section-2937.99" },
      { citation: "725 ILCS 5/110-3 (no standalone criminal offense)", jurisdiction: "IL", url: "https://codes.findlaw.com/il/chapter-725-criminal-procedure/il-st-sect-725-5-110-3/" },
      { citation: "O.C.G.A. § 16-10-51 (bail jumping)", jurisdiction: "GA", url: "https://codes.findlaw.com/ga/title-16-crimes-and-offenses/ga-code-sect-16-10-51/" },
      { citation: "N.C. Gen. Stat. § 15A-543", jurisdiction: "NC", url: "https://www.ncleg.gov/EnactedLegislation/Statutes/HTML/BySection/Chapter_15A/GS_15A-543.html" },
      { citation: "N.J.S.A. 2C:29-7", jurisdiction: "NJ", url: "https://codes.findlaw.com/nj/title-2c-the-new-jersey-code-of-criminal-justice/nj-st-sect-2c-29-7/" },
      { citation: "A.R.S. § 13-2507 (first degree, felony); § 13-2506 (second degree, misdemeanor)", jurisdiction: "AZ", url: "https://codes.findlaw.com/az/title-13-criminal-code/az-rev-st-sect-13-2507/" },
      { citation: "Tex. Penal Code § 38.10", jurisdiction: "TX", url: "https://codes.findlaw.com/tx/penal-code/penal-sect-38-10/" },
      { citation: "18 Pa.C.S. § 5124", jurisdiction: "PA", url: "https://law.onecle.com/pennsylvania/title-18/5124.html" },
      { citation: "MCL § 750.199a (absconding or forfeiting bond)", jurisdiction: "MI", url: "https://law.onecle.com/michigan/chapter-750/750.199a.html" },
      { citation: "RCW 9A.76.170 (bail jumping)", jurisdiction: "WA", url: "https://app.leg.wa.gov/rcw/default.aspx?cite=9A.76.170" },
      { citation: "M.G.L. c. 276, § 82A", jurisdiction: "MA", url: "https://malegislature.gov/Laws/GeneralLaws/PartIV/TitleII/Chapter276/Section82A" },
      { citation: "Tenn. Code Ann. § 39-16-609", jurisdiction: "TN", url: "https://codes.findlaw.com/tn/title-39-criminal-offenses/tn-code-sect-39-16-609/" },
      { citation: "Ind. Code § 35-44.1-2-9", jurisdiction: "IN", url: "https://codes.findlaw.com/in/title-35-criminal-law-and-procedure/in-code-sect-35-44-1-2-9/" },
      { citation: "Mo. Rev. Stat. § 544.665", jurisdiction: "MO", url: "https://revisor.mo.gov/main/OneSection.aspx?section=544.665" },
      { citation: "Md. Code, Crim. Law § 5-211 (failure to surrender on bail)", jurisdiction: "MD", url: "https://mgaleg.maryland.gov/mgawebsite/Laws/StatuteText?article=gcp&section=5-211&enactments=false" },
      { citation: "Wis. Stat. § 946.49 (bail jumping)", jurisdiction: "WI", url: "https://docs.legis.wisconsin.gov/document/statutes/946.49" },
      { citation: "C.R.S. § 18-8-212 (violation of bail bond conditions)", jurisdiction: "CO", url: "https://codes.findlaw.com/co/title-18-criminal-code/co-rev-st-sect-18-8-212/" },
      { citation: "Minn. Stat. § 609.49", jurisdiction: "MN", url: "https://www.revisor.mn.gov/statutes/cite/609.49" },
      { citation: "S.C. Code Ann. § 17-15-90", jurisdiction: "SC", url: "https://www.scstatehouse.gov/code/t17c015.php" },
      { citation: "Ala. Code §§ 13A-10-39, 13A-10-40 (bail jumping)", jurisdiction: "AL", url: "https://law.onecle.com/alabama/title-13a/13A-10-39.html" },
      { citation: "No standalone criminal failure-to-appear statute found; handled through bond forfeiture procedure", jurisdiction: "LA", url: "https://codes.findlaw.com/la/revised-statutes/la-rev-stat-tit-14-sect-110/" },
      { citation: "Ky. Rev. Stat. Ann. § 520.070 (bail jumping, first degree)", jurisdiction: "KY", url: "https://codes.findlaw.com/ky/title-l-kentucky-penal-code/ky-rev-st-sect-520-070.html" },
      { citation: "Or. Rev. Stat. §§ 162.195, 162.205", jurisdiction: "OR", url: "https://www.oregonlegislature.gov/bills_laws/ors/ors162.html" },
      { citation: "Conn. Gen. Stat. § 53a-172 (failure to appear, first degree)", jurisdiction: "CT", url: "https://codes.findlaw.com/ct/title-53a-penal-code/ct-gen-st-sect-53a-172.html" },
      { citation: "Utah Code Ann. § 76-8-312 (unlawful absence after pretrial release)", jurisdiction: "UT", url: "https://codes.findlaw.com/ut/title-76-utah-criminal-code/ut-code-sect-76-8-312.html" },
      { citation: "Nev. Rev. Stat. § 199.335", jurisdiction: "NV", url: "https://www.leg.state.nv.us/nrs/NRS-199.html" },
      { citation: "Iowa Code § 811.2(8)", jurisdiction: "IA", url: "https://www.legis.iowa.gov/docs/code/811.2.pdf" },
      { citation: "Ark. Code Ann. § 5-54-120", jurisdiction: "AR", url: "https://codes.findlaw.com/ar/title-5-criminal-offenses/ar-code-sect-5-54-120/" },
      { citation: "No standalone criminal failure-to-appear statute found; handled through bond forfeiture procedure", jurisdiction: "MS", url: "https://codes.findlaw.com/ms/title-99-criminal-procedure/ms-code-sect-99-5-25/" },
      { citation: "Kan. Stat. Ann. § 21-5915", jurisdiction: "KS", url: "https://www.ksrevisor.gov/statutes/chapters/ch21/021_059_0015.html" },
      { citation: "Neb. Rev. Stat. § 29-908", jurisdiction: "NE", url: "https://nebraskalegislature.gov/laws/statutes.php?statute=29-908" },
      { citation: "Idaho Code § 18-7401 (bail jumping)", jurisdiction: "ID", url: "https://legislature.idaho.gov/statutesrules/idstat/Title18/T18CH74/SECT18-7401/" },
      { citation: "No standalone criminal failure-to-appear statute found", jurisdiction: "WV", url: "https://code.wvlegislature.gov/62-1C-1/" },
      { citation: "Haw. Rev. Stat. § 710-1024 (bail jumping, first degree)", jurisdiction: "HI", url: "https://law.onecle.com/hawaii/title-37/710-1024.html" },
      { citation: "N.H. Rev. Stat. Ann. § 642:8 (bail jumping)", jurisdiction: "NH", url: "https://gc.nh.gov/rsa/html/LXII/642/642-8.htm" },
      { citation: "15 M.R.S. § 1092 (violation of condition of release)", jurisdiction: "ME", url: "https://legislature.maine.gov/statutes/15/title15sec1092.html" },
      { citation: "Mont. Code Ann. § 45-7-308 (bail-jumping)", jurisdiction: "MT", url: "https://mca.legmt.gov/bills/mca/title_0450/chapter_0070/part_0030/section_0080/0450-0070-0030-0080.html" },
      { citation: "No standalone criminal failure-to-appear statute found in Title 11", jurisdiction: "RI", url: "http://webserver.rilegislature.gov/Statutes/TITLE11/11-32/11-32-1.HTM" },
      { citation: "11 Del. C. § 1271 (criminal contempt)", jurisdiction: "DE", url: "https://delcode.delaware.gov/title11/c005/sc06/index.html" },
      { citation: "N.D. Cent. Code § 12.1-08-05", jurisdiction: "ND", url: "https://www.ndlegis.gov/cencode/t12-1c08.pdf" },
      { citation: "13 V.S.A. § 7575", jurisdiction: "VT", url: "https://codes.findlaw.com/vt/title-13-crimes-and-criminal-procedure/vt-st-tit-13-sect-7575/" },
      { citation: "D.C. Code § 23-1327", jurisdiction: "DC", url: "https://code.dccouncil.gov/us/dc/council/code/sections/23-1327" },
      { citation: "No standalone Wyoming statute identified", jurisdiction: "WY", url: "https://www.wyoleg.gov/statutes/compress/title07.pdf" },
      { citation: "Alaska Stat. § 11.56.730", jurisdiction: "AK", url: "https://law.onecle.com/alaska/title-11/11.56.730.html" },
      { citation: "N.M. Stat. Ann. § 31-3-9", jurisdiction: "NM", url: "https://codes.findlaw.com/nm/chapter-31-criminal-procedure/nm-st-sect-31-3-9/" },
      { citation: "34 L.P.R.A. § 1742 (Reglas de Procedimiento Criminal)", jurisdiction: "PR", url: "https://www.lexjuris.com/LexLex/Leyes2012/CodigoPenal2012.pdf" }
    ],
    pendingAttorneyReview: true,
    dataConfidence: "high",
    lastVerified: "2026-08",
    notes: "⚠ PENDING ATTORNEY REVIEW (added 2026-08): This entry was AI-drafted and sourced against statutes but has not been reviewed by a licensed criminal defense attorney. See docs/attorney-review-charge-explanations.md. California splits failure to appear by the underlying case: a felony case triggers § 1320.5 (up to 3 years, $10,000 fine), while a misdemeanor case or own-recognizance release falls under the separate misdemeanor statute, § 1320. Fresh Tier 2 sourcing project (2026-08): all 10 anchor states (CA, NY, FL, VA, OH, IL, GA, NC, NJ, AZ) plus expansion to the remaining 41 jurisdictions is ongoing.New York calls this offense 'bail jumping' and grades it by the underlying case's severity: first degree requires a Class A or B felony indictment and a failure to appear within 30 days of the required date, a Class D felony. Florida grades failure to appear purely by the underlying case type, felony versus misdemeanor, with no separate willfulness-mitigation framework spelled out in the statute. Virginia's statute explicitly requires courts to weigh mitigating circumstances like medical conditions and transportation issues, and states that an isolated prior nonappearance alone doesn't prove willfulness. Ohio grades purely by the underlying release type, felony versus misdemeanor, with most traffic misdemeanors carved out but DUI specifically kept in. Illinois is a genuine outlier: it has NO standalone criminal failure-to-appear offense at all, since the prior bail-jumping statute was left blank when the 2023 Pretrial Fairness Act abolished cash bail; non-appearance is now handled purely through a warrant or summons, not a separate charge. Georgia adds a distinctive third path: leaving the state to avoid appearing on any of 21 specifically enumerated misdemeanors is itself elevated to its own felony. North Carolina's felony tier extends beyond felony-charge releases to also cover release under a separate pretrial-conditions statute (G.S. 15A-536). New Jersey's top tier requires proof the defendant actually took flight or went into hiding, not just a willful no-show, a specific evasive-conduct element layered on top of willfulness. Arizona splits its misdemeanor tier further by HOW the appearance obligation arose, a mandatory court appearance is graded more seriously than a written promise or served notice. Texas grades entirely by the underlying charge type without requiring proof of flight or hiding for its felony tier, unlike New Jersey's and Pennsylvania's statutes. Pennsylvania requires the same flight-or-hiding element New Jersey's statute demands, and explicitly excludes obligations tied to probation or parole. Michigan makes any failure to appear on a felony-charge bond a straight felony with no misdemeanor tier at all, a notably harsh baseline. Washington grades this by four tiers that closely mirror the underlying charge's own classification, from Class A felony down to a flat misdemeanor. Massachusetts explicitly requires any sentence here to run consecutively to the sentence for the underlying offense. Tennessee is a genuine outlier: a single flat Class A misdemeanor regardless of the underlying charge's severity, with no felony tier at all. Indiana explicitly states the outcome of the original charge is irrelevant, a defendant can be convicted even if later acquitted of the underlying crime. Missouri grades in three tiers that closely mirror the underlying matter's own classification, down to a mere infraction for an underlying infraction. Maryland builds in a distinctive 30-day grace window: the crime isn't complete until the person fails to surrender within 30 days after bail is actually forfeited. Wisconsin has a genuinely distinctive third path: a witness required to post bail who fails to appear is its own separate Class I felony, independent of any underlying charge. Colorado attaches a genuinely severe mandatory minimum, 1 year for a felony case, consecutive to the underlying sentence, notably harsher than most other states. Minnesota grades felony-charge failure to appear as a proportional penalty, up to half the underlying crime's maximum sentence, with a 48-hour voluntary-surrender dismissal window. South Carolina's failure-to-appear statute lives in its bail-procedure title, with penalty scaled to the severity of the underlying charge. Alabama splits bail jumping into two degrees keyed entirely to whether the original charge was murder or a Class A/B felony. Louisiana appears to have no standalone criminal failure-to-appear offense, the same gap already found in Illinois in this project. Kentucky's first-degree tier applies specifically to a missed felony-charge appearance and builds in its own unavoidable-circumstances affirmative defense. Oregon splits by the severity of the underlying charge, misdemeanor-charge misses stay a misdemeanor, felony-charge misses reach felony. Connecticut separately treats a felony probationer skipping a violation hearing as equally serious as skipping the original trial. Utah grades entirely by the underlying charge's severity, felony, misdemeanor, or infraction. Nevada independently escalates even a misdemeanor charge to felony status if the person intentionally left the state. Iowa folds this penalty directly into its bail-conditions statute, graded purely by the original charge's classification. Arkansas mirrors the underlying charge's classification with unusual precision, down to matching misdemeanor sub-classes one notch up. Mississippi appears to have no standalone criminal failure-to-appear offense, the same pattern already found in Louisiana and Illinois in this project. Kansas builds a uniform 30-day grace window directly into the offense definition before the charge is even triggered. Nebraska builds a 3-day cure window directly into the offense definition before the charge is triggered. Idaho requires the defendant to have affirmatively fled or hidden to avoid apprehension before felony status applies. West Virginia appears to have no standalone criminal failure-to-appear offense, the same pattern already found in Louisiana, Mississippi, and Illinois. Hawaii's first-degree tier applies to any missed felony-charge appearance under one flat felony classification. New Hampshire mandates any sentence run consecutively to the underlying charge's own sentence, not concurrently. Maine establishes strict liability directly in the statute's text, the defendant's intent is irrelevant to guilt. Montana's statute doesn't apply to ordinary misdemeanor releases at all, unless a judge specifically released the person on recognizance. Rhode Island's general crimes title does not appear to contain a standalone failure-to-appear offense; likely handled via Title 12 or contempt. Delaware has no standalone bail-jumping statute; failure to appear is prosecuted as ordinary criminal contempt. North Dakota does have a standalone bail-jumping statute, grading by whether the underlying release was for a felony charge. Vermont does have a standalone bail-jumping statute, unlike several other states surveyed that rely only on general contempt authority. DC's failure-to-appear statute carries a full one-year mandatory minimum for a felony charge, and any sentence must run consecutively to whatever else is imposed. Wyoming has no separate failure-to-appear or bail-jumping offense; Title 6 contains no such provision and Title 7's bail chapter is purely procedural. Alaska covers criminal-negligence failure to appear with grading that tracks the underlying case's own felony or misdemeanor status. New Mexico covers willful failure to appear in a clean two-tier structure, a fourth degree felony for a felony-case release or a petty misdemeanor for a misdemeanor-case release. Puerto Rico likewise has no standalone failure-to-appear offense within its 309-article Código Penal, handling this instead through its Rules of Criminal Procedure's bail and release provisions.",
  },
  // ── Failure to Identify / Providing False Information ─────────────────────
  {
    chargePattern: /failure.to.identify|providing.false.information.to.police|false.information.to.*(?:police|officer)|fake.id|fraudulent.id|possession.of.fake|possession.of.fraudulent.id/i,
    slug: "failure-to-identify",
    plainSummary: "Failure to identify means you refused to give your name and basic identifying information to a police officer who lawfully stopped you and had a right to request it. Providing false information means you gave a false name, birthdate, or ID to an officer. Possession of a fake or fraudulent ID means you had a document falsely representing your identity or age. Note: the constitutional right to remain silent is different. Some states require you to state your name even if you can refuse to answer other questions.",
    keyTerms: [
      {
        term: "Lawful Stop or Detention",
        plainMeaning: "The officer must have had a legal basis to stop you, meaning reasonable suspicion of a crime, for identification to be required",
        example: "If police had no reason to stop you, your refusal to identify may be protected; if they had reasonable suspicion, you may be legally required to give your name"
      },
      {
        term: "Stop and Identify States",
        plainMeaning: "About half of US states have laws requiring you to provide your name when lawfully stopped. The other half cannot legally require it",
        example: "Texas and Nevada require identification when lawfully stopped. California and New York do NOT have stop-and-identify statutes; you generally cannot be required to give your name there (though giving false information when you do speak is still a crime)"
      },
      {
        term: "False Identification",
        plainMeaning: "Giving a fake name, someone else's name, or a false date of birth to an officer",
        example: "Giving a sibling's name and birthdate to an officer to hide an outstanding warrant"
      }
    ],
    degreeContext: "Failure to identify in a state that requires it is typically a misdemeanor with a small fine. Providing false information is a more serious misdemeanor or low-level felony depending on the circumstances. Possession of a fake ID is a misdemeanor in most states (often used by minors for alcohol) but rises to a felony when used for identity fraud or financial crimes.",
    sources: [
      { citation: "Cal. Penal Code § 148.9 (false identification to officer; CA has no general stop-and-identify statute)", jurisdiction: "CA", url: "https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=PEN&sectionNum=148.9." },
      { citation: "N.Y. Penal Law § 190.23 (false personation; NY has no general stop-and-identify statute)", jurisdiction: "NY", url: "https://www.nysenate.gov/legislation/laws/PEN/190.23" },
      { citation: "Fla. Stat. § 901.36 (false name to law enforcement)", jurisdiction: "FL", url: "https://www.flsenate.gov/Laws/Statutes/2024/901.36" },
      { citation: "Va. Code Ann. § 19.2-82.1 (false identity to law-enforcement officer)", jurisdiction: "VA", url: "https://law.lis.virginia.gov/vacode/19.2-82.1/" },
      { citation: "Ohio Rev. Code § 2921.29 (failure to disclose personal information, stop-and-identify)", jurisdiction: "OH", url: "https://codes.ohio.gov/ohio-revised-code/section-2921.29" },
      { citation: "720 ILCS 5/31-4.5 (obstructing identification)", jurisdiction: "IL", url: "https://www.ilga.gov/legislation/ilcs/documents/072000050K31-4.5.htm" },
      { citation: "O.C.G.A. § 16-10-25 (giving false name/date of birth to officer)", jurisdiction: "GA", url: "https://codes.findlaw.com/ga/title-16-crimes-and-offenses/ga-code-sect-16-10-25/" },
      { citation: "N.C. Gen. Stat. § 14-223 (resist, delay, obstruct; covers false identification per case law)", jurisdiction: "NC", url: "https://www.ncleg.gov/EnactedLegislation/Statutes/HTML/BySection/Chapter_14/GS_14-223.html" },
      { citation: "N.J.S.A. 2C:29-3(b) (hindering own apprehension, includes giving false information to police)", jurisdiction: "NJ", url: "https://codes.findlaw.com/nj/title-2c-the-new-jersey-code-of-criminal-justice/nj-st-sect-2c-29-3/" },
      { citation: "A.R.S. § 13-2412 (refusing to provide truthful name when lawfully detained)", jurisdiction: "AZ", url: "https://codes.findlaw.com/az/title-13-criminal-code/az-rev-st-sect-13-2412/" }
    ],
    pendingAttorneyReview: true,
    dataConfidence: "medium",
    lastVerified: "2026-08",
    notes: "⚠ PENDING ATTORNEY REVIEW (added 2026-08): AI-drafted, now sourced against the 10 anchor jurisdictions (2026-08 sourcing pass). Not reviewed by a licensed criminal defense attorney. Sourcing confirmed the entry's core stop-and-identify split for the anchors: OH (§ 2921.29) and AZ (§ 13-2412) are true stop-and-identify states requiring disclosure of name during a lawful detention; CA and NY are not: there, only affirmatively giving FALSE identifying information is criminal (CA Pen. § 148.9; NY Penal § 190.23). FL, VA, GA, IL, NJ, and NC likewise criminalize false identification rather than silence. Remaining risk areas: (1) stop-and-identify status changes with legislation; (2) Hiibel v. Sixth Judicial Dist. Court of Nevada, 542 U.S. 177 (2004) sets the constitutional frame; (3) false ID to an officer vs. possessing a fake ID are different offenses; fake-ID possession statutes are not separately cited here; (4) minor-with-fake-ID (alcohol) vs. fraud-use grading distinction still needs attorney confirmation. See docs/attorney-review-charge-explanations.md.",
  },
  // ── Indecent Exposure / Gross Sexual Imposition / Offensive Touching ───────
  {
    chargePattern: /indecent.exposure|public.urination|gross.sexual.imposition|indecent.assault|offensive.touching/i,
    slug: "indecent-exposure",
    plainSummary: "Indecent exposure means you exposed your genitals in a public place or in view of others who did not consent to seeing it. Gross sexual imposition and indecent assault cover unwanted sexual touching that falls short of penetration. Offensive touching is the lowest-level sexual contact offense: any unwanted contact of a sexual nature. These charges all require the prosecutor to prove the act was intentional and that others were present or the contact was non-consensual.",
    keyTerms: [
      {
        term: "Public Exposure",
        plainMeaning: "Exposing private body parts in a place where others can see, without a reasonable expectation of privacy",
        example: "Urinating against a building in public view, or deliberately exposing oneself to a passerby"
      },
      {
        term: "Sexual Touching",
        plainMeaning: "Contact with another person's intimate parts for sexual gratification, without their consent",
        example: "Grabbing, groping, or rubbing someone in a sexual way when they have not agreed to it"
      },
      {
        term: "Consent",
        plainMeaning: "The other person's clear, voluntary agreement to the contact. Absence of protest alone is not consent",
        example: "A person who is asleep, drugged, or frozen in fear has not consented even if they say nothing"
      }
    ],
    degreeContext: "Indecent exposure is typically a misdemeanor for a first offense, but becomes a felony for repeat offenders or if a child witnessed the act. Gross sexual imposition and indecent assault are usually felonies carrying 1–5 years. All sex-offense convictions, even misdemeanors involving exposure to a child, may require sex offender registration depending on the state.",
    sources: [
      { citation: "Cal. Penal Code § 314 (indecent exposure)", jurisdiction: "CA", url: "https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=PEN&sectionNum=314." },
      { citation: "N.Y. Penal Law § 245.01 (exposure of a person); § 130.52 (forcible touching)", jurisdiction: "NY", url: "https://www.nysenate.gov/legislation/laws/PEN/245.01" },
      { citation: "Fla. Stat. § 800.03 (exposure of sexual organs)", jurisdiction: "FL", url: "https://www.flsenate.gov/Laws/Statutes/2024/800.03" },
      { citation: "Va. Code Ann. § 18.2-387", jurisdiction: "VA", url: "https://law.lis.virginia.gov/vacode/18.2-387/" },
      { citation: "Ohio Rev. Code § 2907.09 (public indecency); § 2907.05 (gross sexual imposition)", jurisdiction: "OH", url: "https://codes.ohio.gov/ohio-revised-code/section-2907.09" },
      { citation: "720 ILCS 5/11-30 (public indecency)", jurisdiction: "IL", url: "https://www.ilga.gov/legislation/ilcs/documents/072000050K11-30.htm" },
      { citation: "O.C.G.A. § 16-6-8 (public indecency)", jurisdiction: "GA", url: "https://codes.findlaw.com/ga/title-16-crimes-and-offenses/ga-code-sect-16-6-8/" },
      { citation: "N.C. Gen. Stat. § 14-190.9 (indecent exposure)", jurisdiction: "NC", url: "https://www.ncleg.gov/EnactedLegislation/Statutes/HTML/BySection/Chapter_14/GS_14-190.9.html" },
      { citation: "N.J.S.A. 2C:14-4 (lewdness)", jurisdiction: "NJ", url: "https://codes.findlaw.com/nj/title-2c-the-new-jersey-code-of-criminal-justice/nj-st-sect-2c-14-4/" },
      { citation: "A.R.S. § 13-1402 (indecent exposure)", jurisdiction: "AZ", url: "https://codes.findlaw.com/az/title-13-criminal-code/az-rev-st-sect-13-1402/" }
    ],
    pendingAttorneyReview: true,
    dataConfidence: "medium",
    lastVerified: "2026-08",
    notes: "⚠ PENDING ATTORNEY REVIEW (added 2026-08): AI-drafted, now sourced against the 10 anchor jurisdictions (2026-08 sourcing pass). Not reviewed by a licensed criminal defense attorney. Sourcing confirmed the entry's general pattern in the anchors: base indecent exposure is a misdemeanor in all 10, escalating to a felony for repeat offenses (CA § 314 second offense; AZ § 13-1402 with priors) or when a child is present/targeted (FL, NC § 14-190.9(a1) felony when victim under 16; OH, GA, NJ 2C:14-4(b)). 'Gross sexual imposition' is Ohio-specific statutory terminology (§ 2907.05); other anchors call the equivalent conduct sexual battery, forcible touching (NY § 130.52), or criminal sexual contact. Remaining risk areas: (1) this entry still groups three distinct charges (exposure, sexual-contact offenses, offensive touching) with different elements; (2) registration triggers for misdemeanor exposure vary: e.g. CA § 314 requires registration on any conviction, most other anchors only for felony/child-related grades; (3) public urination is typically charged under disorderly-conduct or local ordinances and may not require registration. See docs/attorney-review-charge-explanations.md.",
  },
  // ── Reckless Driving / Reckless Conduct ───────────────────────────────────
  {
    chargePattern: /reckless.(?:driving|conduct|endangerment)|careless.driving.*criminal/i,
    slug: "reckless-driving",
    plainSummary: "Reckless driving or reckless conduct means you operated a vehicle (or acted in some other way) with a conscious disregard for the substantial risk of harm to other people or property. It is more serious than simple negligence: the prosecutor must show you knew your behavior was dangerous and chose to do it anyway. This is distinct from DUI (which requires impairment) and from vehicular homicide (which requires a death).",
    keyTerms: [
      {
        term: "Conscious Disregard",
        plainMeaning: "You were aware of the risk your actions created and chose to ignore it, not just a mistake in judgment",
        example: "Racing another vehicle through a crowded area at twice the speed limit, knowing cars and pedestrians were present"
      },
      {
        term: "Substantial Risk",
        plainMeaning: "A risk that is significant and unjustifiable given the circumstances. Not every risk is criminal",
        example: "Weaving between lanes at high speed on a busy freeway creates a substantial risk; speeding 10 mph over on an empty road does not"
      },
      {
        term: "Reckless Endangerment",
        plainMeaning: "A related charge focusing on the risk of harm created, even without an accident. You don't have to actually hurt someone",
        example: "Firing a gun in the air in a residential neighborhood: the risk to others makes it criminal even if no one is hit"
      }
    ],
    degreeContext: "Reckless driving is usually a misdemeanor (fines, license suspension, up to 90 days or one year in jail). If the reckless conduct causes injury, it escalates to a more serious misdemeanor or low-level felony. Reckless conduct causing serious injury or death becomes a felony: reckless endangerment carries 1-5 years, reckless homicide 2-10 years depending on the state.",
    sources: [
      { citation: "Cal. Veh. Code § 23103", jurisdiction: "CA", url: "https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=VEH&sectionNum=23103." },
      { citation: "N.Y. Veh. & Traf. Law § 1212", jurisdiction: "NY", url: "https://www.nysenate.gov/legislation/laws/VAT/1212" },
      { citation: "Fla. Stat. § 316.192", jurisdiction: "FL", url: "https://www.flsenate.gov/Laws/Statutes/2024/316.192" },
      { citation: "Va. Code Ann. §§ 46.2-852 to 46.2-865 (reckless driving)", jurisdiction: "VA", url: "https://law.lis.virginia.gov/vacode/46.2-852/" },
      { citation: "Ohio Rev. Code § 4511.20 (operation in willful or wanton disregard)", jurisdiction: "OH", url: "https://codes.ohio.gov/ohio-revised-code/section-4511.20" },
      { citation: "625 ILCS 5/11-503", jurisdiction: "IL", url: "https://www.ilga.gov/legislation/ilcs/documents/062500050K11-503.htm" },
      { citation: "O.C.G.A. § 40-6-390", jurisdiction: "GA", url: "https://codes.findlaw.com/ga/title-40-motor-vehicles-and-traffic/ga-code-sect-40-6-390/" },
      { citation: "N.C. Gen. Stat. § 20-140", jurisdiction: "NC", url: "https://www.ncleg.gov/EnactedLegislation/Statutes/HTML/BySection/Chapter_20/GS_20-140.html" },
      { citation: "N.J.S.A. 39:4-96", jurisdiction: "NJ", url: "https://codes.findlaw.com/nj/title-39-motor-vehicles-and-traffic-regulation/nj-st-sect-39-4-96/" },
      { citation: "A.R.S. § 28-693", jurisdiction: "AZ", url: "https://codes.findlaw.com/az/title-28-transportation/az-rev-st-sect-28-693/" }
    ],
    pendingAttorneyReview: true,
    dataConfidence: "medium",
    lastVerified: "2026-08",
    notes: "⚠ PENDING ATTORNEY REVIEW (added 2026-08): AI-drafted, now sourced against the 10 anchor jurisdictions' reckless driving statutes (2026-08 sourcing pass). Not reviewed by a licensed criminal defense attorney. All 10 anchors grade base reckless driving as a misdemeanor (or, in NJ, a motor-vehicle offense outside the criminal code carrying up to 60 days), consistent with degreeContext. Notable anchor variations: Virginia is unusually aggressive: reckless driving is a Class 1 misdemeanor (up to 12 months) and includes per-se speed triggers (85+ mph, or 20 over) under §§ 46.2-852 to -865; Ohio's § 4511.20 base offense is a minor misdemeanor (fine-only) escalating with priors, gentler than most anchors; IL escalates to a Class 4 felony when great bodily harm results (aggravated reckless driving); CA Veh. § 23103 escalates under § 23104-23105 when injury results. 'Reckless endangerment' as a general (non-vehicle) offense exists in NY (Penal Law §§ 120.20, 120.25) and AZ (§ 13-1201 endangerment) but several anchors (CA, VA, NC) have no general endangerment statute; the keyTerm describes it accurately as a 'related charge' that varies. Remaining risk areas: (1) reckless driving vs. reckless conduct/endangerment remain distinct offenses; (2) vehicular homicide is a separate charge with much higher sentences; (3) sentence ranges are generalizations. See docs/attorney-review-charge-explanations.md.",
  },
  // ── Public Intoxication / Minor in Possession / Open Container ────────────
  {
    chargePattern: /public.intoxication|public.drunkenness|intoxication.\(public\)|minor.in.possession.of.(?:alcohol|tobacco)|open.container|possession.of.alcohol.in|possession.of.alcohol.*(?:park|prohibited)/i,
    slug: "public-intoxication",
    plainSummary: "Public intoxication means you were visibly drunk or impaired in a public place to a degree that you were a danger to yourself or others, or were causing a disturbance. Minor in possession means a person under the legal drinking age (21 in all US states) had alcohol or, in some states, tobacco on their person. Open container violations involve having an open alcoholic beverage in a prohibited area, most commonly in a vehicle or public street.",
    keyTerms: [
      {
        term: "Public Place",
        plainMeaning: "Any area accessible to the general public: streets, parks, parking lots, storefronts",
        example: "Being drunk on your own private property is generally not public intoxication"
      },
      {
        term: "Danger to Self or Others",
        plainMeaning: "Most states require more than just being visibly drunk. You must be unsafe or disturbing others",
        example: "Staggering into traffic or picking fights with strangers reaches the threshold; sitting quietly on a park bench may not"
      },
      {
        term: "Minor in Possession",
        plainMeaning: "A person under 21 having alcohol. This applies even to a closed, unopened container",
        example: "A 19-year-old holding a sealed beer they didn't open can be cited for minor in possession"
      }
    ],
    degreeContext: "These are almost always misdemeanors or civil infractions, and in a number of states public intoxication is not a crime at all. New York, Illinois, New Jersey, and Arizona have no statewide public intoxication crime: those states treat intoxication as a public-health matter, and New Jersey and Arizona statutes affirmatively bar criminal punishment for it (police may still take an incapacitated person into protective custody). Where it remains criminal (California, Florida, Virginia, Ohio, Georgia, North Carolina), it is a low-level misdemeanor and often handled by brief detainment rather than prosecution. Fines are the most common outcome; jail time is rare for first offenses. Minor in possession often carries a fine, community service, and license suspension for young drivers. Open container violations are typically traffic infractions.",
    sources: [
      { citation: "Cal. Penal Code § 647(f)", jurisdiction: "CA", url: "https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=PEN&sectionNum=647." },
      { citation: "No criminal public intoxication offense; N.Y. Mental Hyg. Law § 22.09 (protective custody for incapacitated persons only)", jurisdiction: "NY", url: "https://www.nysenate.gov/legislation/laws/MHY/22.09" },
      { citation: "Fla. Stat. § 856.011", jurisdiction: "FL", url: "https://www.flsenate.gov/Laws/Statutes/2024/856.011" },
      { citation: "Va. Code Ann. § 18.2-388", jurisdiction: "VA", url: "https://law.lis.virginia.gov/vacode/18.2-388/" },
      { citation: "Ohio Rev. Code § 2917.11(B) (disorderly conduct while voluntarily intoxicated)", jurisdiction: "OH", url: "https://codes.ohio.gov/ohio-revised-code/section-2917.11" },
      { citation: "No statewide public intoxication offense; 720 ILCS 5/26-1 (disorderly conduct) is the closest general charge", jurisdiction: "IL", url: "https://www.ilga.gov/legislation/ilcs/documents/072000050K26-1.htm" },
      { citation: "O.C.G.A. § 16-11-41", jurisdiction: "GA", url: "https://codes.findlaw.com/ga/title-16-crimes-and-offenses/ga-code-sect-16-11-41/" },
      { citation: "N.C. Gen. Stat. § 14-444 (intoxicated and disruptive in public)", jurisdiction: "NC", url: "https://www.ncleg.gov/EnactedLegislation/Statutes/HTML/BySection/Chapter_14/GS_14-444.html" },
      { citation: "N.J.S.A. 26:2B-26 (intoxication itself may not be criminally punished)", jurisdiction: "NJ", url: "https://codes.findlaw.com/nj/title-26-health-and-vital-statistics/nj-st-sect-26-2b-26/" },
      { citation: "A.R.S. § 36-2031 (bars state/local criminal public-intoxication offenses)", jurisdiction: "AZ", url: "https://codes.findlaw.com/az/title-36-public-health-and-safety/az-rev-st-sect-36-2031/" }
    ],
    pendingAttorneyReview: true,
    dataConfidence: "medium",
    lastVerified: "2026-08",
    notes: "⚠ PENDING ATTORNEY REVIEW (added 2026-08): AI-drafted, now sourced against the 10 anchor jurisdictions (2026-08 sourcing pass). Not reviewed by a licensed criminal defense attorney. Major correction from sourcing: the anchors split 6/4: CA § 647(f), FL § 856.011, VA § 18.2-388, OH § 2917.11(B), GA § 16-11-41, and NC § 14-444 criminalize public intoxication (NC only when the person is also disruptive), while NY, IL, NJ, and AZ have NO statewide public intoxication crime; NJ (26:2B-26) and AZ (36-2031) affirmatively prohibit criminal punishment for intoxication, treating it as a health condition. degreeContext was rewritten to reflect this. The 'danger to self or others' keyTerm matches CA's standard (unable to exercise care for own safety / obstructing a public way) and NC's disruptive requirement, but FL, VA, GA, and OH criminalize public intoxication/disorderly-while-intoxicated on lower showings. Remaining risk areas: (1) minor-in-possession and open-container statutes are separate offense families not individually cited here; (2) 'use and lose' license-suspension laws for minors vary; (3) open container rules vary between the federal TEA-21 framework and state law. See docs/attorney-review-charge-explanations.md.",
  },
  // ── Loitering / Panhandling / Illegal Camping / Peace Disturbance ──────────
  {
    chargePattern: /loitering|panhandling|aggressive.solicitation|illegal.camping|sleeping.in.public|peace.disturbance|littering|illegal.dumping|illegal.discharge.of.fireworks|fishing.*without.*license|hunting.*without.*license/i,
    slug: "loitering",
    plainSummary: "These are low-level public order and quality-of-life offenses. Loitering means lingering in a public place without apparent purpose in a way that raises suspicion or disturbs others. Panhandling or aggressive solicitation covers begging for money, especially when done in a manner that intimidates. Illegal camping or sleeping in public covers staying overnight in prohibited public spaces. Peace disturbance is similar to disorderly conduct: acting in a way that disturbs neighborhood peace.",
    keyTerms: [
      {
        term: "Loitering",
        plainMeaning: "Remaining in a place without a clear lawful purpose, in a way that a reasonable person would find alarming or that the law specifically prohibits",
        example: "Standing outside a closed business for hours, refusing to move when asked by police"
      },
      {
        term: "Aggressive Solicitation",
        plainMeaning: "Asking for money in a way that involves following, blocking, threatening, or repeatedly approaching someone after being told no",
        example: "Following a person down the street while asking for money after they said no once"
      },
      {
        term: "Infraction vs. Misdemeanor",
        plainMeaning: "Most of these offenses are civil infractions (like a traffic ticket) rather than criminal charges. They result in fines, not jail time or a criminal record",
        example: "A littering ticket doesn't go on your criminal record the way a misdemeanor conviction would"
      }
    ],
    degreeContext: "Most of these are civil infractions or minor misdemeanors punishable by fines only. Repeat violations or conduct that escalates to harassment can become more serious charges. Several states have no general state loitering crime at all; loitering is instead prohibited by city or county ordinance, or only in specific contexts like loitering to buy drugs. Public-camping bans are again broadly enforceable after the U.S. Supreme Court's 2024 decision in City of Grants Pass v. Johnson, which held that enforcing them against people without shelter access does not violate the Eighth Amendment; some states and cities still limit enforcement as a matter of local policy.",
    sources: [
      { citation: "Cal. Penal Code § 647 (loitering-related subdivisions); § 602 et seq. (trespass/camping-adjacent)", jurisdiction: "CA", url: "https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=PEN&sectionNum=647." },
      { citation: "N.Y. Penal Law § 240.35 (loitering)", jurisdiction: "NY", url: "https://www.nysenate.gov/legislation/laws/PEN/240.35" },
      { citation: "Fla. Stat. § 856.021 (loitering or prowling)", jurisdiction: "FL", url: "https://www.flsenate.gov/Laws/Statutes/2024/856.021" },
      { citation: "No general state loitering crime; Va. Code Ann. § 15.2-926 authorizes local loitering ordinances", jurisdiction: "VA", url: "https://law.lis.virginia.gov/vacode/15.2-926/" },
      { citation: "No general state loitering crime; Ohio Rev. Code § 2917.11 (disorderly conduct) is the closest general charge", jurisdiction: "OH", url: "https://codes.ohio.gov/ohio-revised-code/section-2917.11" },
      { citation: "No general state loitering crime (Chicago's gang-loitering ordinance struck down, City of Chicago v. Morales, 527 U.S. 41 (1999)); 720 ILCS 5/26-1 (disorderly conduct) is the closest general charge", jurisdiction: "IL", url: "https://www.ilga.gov/legislation/ilcs/documents/072000050K26-1.htm" },
      { citation: "O.C.G.A. § 16-11-36 (loitering or prowling)", jurisdiction: "GA", url: "https://codes.findlaw.com/ga/title-16-crimes-and-offenses/ga-code-sect-16-11-36/" },
      { citation: "No general state loitering crime; local ordinances authorized under N.C. Gen. Stat. § 160A-174", jurisdiction: "NC", url: "https://www.ncleg.gov/EnactedLegislation/Statutes/HTML/BySection/Chapter_160A/GS_160A-174.html" },
      { citation: "N.J.S.A. 2C:33-2.1 (loitering to obtain or distribute CDS; NJ repealed its general loitering statute)", jurisdiction: "NJ", url: "https://codes.findlaw.com/nj/title-2c-the-new-jersey-code-of-criminal-justice/nj-st-sect-2c-33-2-1/" },
      { citation: "A.R.S. § 13-2905 (loitering)", jurisdiction: "AZ", url: "https://codes.findlaw.com/az/title-13-criminal-code/az-rev-st-sect-13-2905/" }
    ],
    pendingAttorneyReview: true,
    dataConfidence: "medium",
    lastVerified: "2026-08",
    notes: "⚠ PENDING ATTORNEY REVIEW (added 2026-08): AI-drafted, now sourced against the 10 anchor jurisdictions (2026-08 sourcing pass). Not reviewed by a licensed criminal defense attorney. Sourcing findings: only FL (§ 856.021), GA (§ 16-11-36), AZ (§ 13-2905), NY (§ 240.35, specific-context loitering), and CA (§ 647 subdivisions) retain state-level loitering crimes; VA, OH, IL, NC, and NJ have no general state loitering offense; it survives only as local ordinances or narrow purpose-specific statutes (NJ drug loitering, 2C:33-2.1). Vagueness case law (Papachristou v. Jacksonville (1972); City of Chicago v. Morales (1999)) invalidated broad loitering laws, which is why FL/GA-style statutes require alarming circumstances plus an opportunity to explain. Correction from sourcing: the old degreeContext said camping prosecutions decreased under rulings limiting enforcement when shelter is unavailable (Martin v. Boise line): that was superseded by City of Grants Pass v. Johnson, 603 U.S. 520 (2024), which permits enforcement of public-camping bans; text updated. Remaining risk areas: (1) this entry still groups many distinct offenses (panhandling, littering, fishing/hunting without a license are separately codified, mostly as infractions); (2) First Amendment limits on panhandling restrictions (Reed v. Town of Gilbert line) not discussed. See docs/attorney-review-charge-explanations.md.",
  },
  // ── Hate Crime Enhancement ────────────────────────────────────────────────
  {
    chargePattern: /hate.crime|federal.hate.crime|bias.motivated/i,
    slug: "hate-crime-enhancement",
    plainSummary: "A hate crime charge or enhancement means the underlying offense (assault, vandalism, harassment, etc.) was motivated by the victim's race, religion, national origin, sexual orientation, gender identity, or disability. The underlying crime is charged separately, and the hate crime adds an additional charge or increases the sentence. The prosecutor must prove the bias motivation: that the victim was targeted because of who they are.",
    keyTerms: [
      {
        term: "Bias Motivation",
        plainMeaning: "The crime was committed because of the victim's actual or perceived membership in a protected group, not just that you had bias, but that the bias caused you to commit the crime",
        example: "Spray-painting a racial slur on someone's car is vandalism made a hate crime by the bias motivation"
      },
      {
        term: "Enhancement vs. Separate Charge",
        plainMeaning: "In most states, hate crime adds years to the underlying offense's sentence. Federally, it's also a separate crime.",
        example: "Assault carrying 2 years becomes 4–6 years with a hate crime enhancement"
      },
      {
        term: "Protected Characteristics",
        plainMeaning: "The traits that trigger hate crime laws: race, color, religion, national origin, sexual orientation, gender identity, disability, and in some states others",
        example: "Attacking someone because they are Jewish, gay, disabled, or of a particular ethnicity qualifies"
      }
    ],
    degreeContext: "Hate crime enhancements typically increase the sentence by 50–100% over the base offense. Federal hate crime convictions (Matthew Shepard Act) carry up to 10 years in addition to the underlying crime, or life if the offense involved kidnapping, sexual assault, or resulted in death.",
    sources: [
      { citation: "Cal. Penal Code § 422.55 (definition); § 422.7 (enhancement)", jurisdiction: "CA", url: "https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=PEN&sectionNum=422.7." },
      { citation: "N.Y. Penal Law § 485.05 (definition); § 485.10 (enhancement)", jurisdiction: "NY", url: "https://www.nysenate.gov/legislation/laws/PEN/485.10" },
      { citation: "Fla. Stat. § 775.085", jurisdiction: "FL", url: "https://www.flsenate.gov/Laws/Statutes/2024/775.085" },
      { citation: "Va. Code Ann. § 18.2-57 (bias-motivated assault and battery)", jurisdiction: "VA", url: "https://law.lis.virginia.gov/vacode/18.2-57/" },
      { citation: "Ohio Rev. Code § 2927.12 (ethnic intimidation)", jurisdiction: "OH", url: "https://codes.ohio.gov/ohio-revised-code/section-2927.12" },
      { citation: "720 ILCS 5/12-7.1", jurisdiction: "IL", url: "https://codes.findlaw.com/il/chapter-720-criminal-offenses/il-st-sect-720-5-12-7-1/" },
      { citation: "O.C.G.A. § 17-10-17 (bias crime)", jurisdiction: "GA", url: "https://codes.findlaw.com/ga/title-17-criminal-procedure/ga-code-sect-17-10-17/" },
      { citation: "N.C. Gen. Stat. § 14-3(c)", jurisdiction: "NC", url: "https://www.ncleg.gov/EnactedLegislation/Statutes/HTML/BySection/Chapter_14/GS_14-3.html" },
      { citation: "N.J.S.A. 2C:16-1 (bias intimidation)", jurisdiction: "NJ", url: "https://codes.findlaw.com/nj/title-2c-the-new-jersey-code-of-criminal-justice/nj-st-sect-2c-16-1/" },
      { citation: "A.R.S. § 13-701(D)(15)", jurisdiction: "AZ", url: "https://codes.findlaw.com/az/title-13-criminal-code/az-rev-st-sect-13-701/" },
      { citation: "Tex. Penal Code § 12.47; Tex. Code Crim. Proc. Art. 42.014", jurisdiction: "TX", url: "https://codes.findlaw.com/tx/penal-code/penal-sect-12-47/" },
      { citation: "18 Pa.C.S. § 2710 (ethnic intimidation)", jurisdiction: "PA", url: "https://law.onecle.com/pennsylvania/title-18/2710.html" },
      { citation: "MCL § 750.147b (ethnic intimidation)", jurisdiction: "MI", url: "https://law.onecle.com/michigan/chapter-750/750.147b.html" },
      { citation: "RCW 9A.36.080 (malicious harassment)", jurisdiction: "WA", url: "https://app.leg.wa.gov/rcw/default.aspx?cite=9A.36.080" },
      { citation: "M.G.L. c. 265, § 39 (civil rights violation)", jurisdiction: "MA", url: "https://malegislature.gov/Laws/GeneralLaws/PartIV/TitleI/Chapter265/Section39" },
      { citation: "Tenn. Code Ann. § 39-17-309 (civil rights intimidation)", jurisdiction: "TN", url: "https://codes.findlaw.com/tn/title-39-criminal-offenses/tn-code-sect-39-17-309/" },
      { citation: "Ind. Code § 35-38-1-7.1(a)(12)", jurisdiction: "IN", url: "https://codes.findlaw.com/in/title-35-criminal-law-and-procedure/in-code-sect-35-38-1-7-1/" },
      { citation: "Mo. Rev. Stat. § 557.035", jurisdiction: "MO", url: "https://revisor.mo.gov/main/OneSection.aspx?section=557.035" },
      { citation: "Md. Code, Crim. Law § 10-304", jurisdiction: "MD", url: "https://mgaleg.maryland.gov/mgawebsite/Laws/StatuteText?article=gcr&section=10-304&enactments=false" },
      { citation: "Wis. Stat. § 939.645", jurisdiction: "WI", url: "https://docs.legis.wisconsin.gov/document/statutes/939.645" },
      { citation: "C.R.S. § 18-9-121 (bias-motivated crimes)", jurisdiction: "CO", url: "https://codes.findlaw.com/co/title-18-criminal-code/co-rev-st-sect-18-9-121/" },
      { citation: "Minn. Stat. §§ 609.2231, 609.595, 609.749 (embedded across individual offense statutes, no general hate-crime statute found)", jurisdiction: "MN", url: "https://www.revisor.mn.gov/statutes/cite/609.2231" },
      { citation: "No general hate-crime statute found", jurisdiction: "SC", url: "https://www.scstatehouse.gov/code/t16c017.php" },
      { citation: "Ala. Code § 13A-5-13", jurisdiction: "AL", url: "https://law.onecle.com/alabama/title-13a/13A-5-13.html" },
      { citation: "La. Rev. Stat. § 14:107.2", jurisdiction: "LA", url: "https://codes.findlaw.com/la/revised-statutes/la-rev-stat-tit-14-sect-107-2/" },
      { citation: "Ky. Rev. Stat. Ann. § 532.031", jurisdiction: "KY", url: "https://codes.findlaw.com/ky/title-l-kentucky-penal-code/ky-rev-st-sect-532-031.html" },
      { citation: "Or. Rev. Stat. §§ 166.155, 166.165 (bias crime)", jurisdiction: "OR", url: "https://www.oregonlegislature.gov/bills_laws/ors/ors166.html" },
      { citation: "Conn. Gen. Stat. § 53a-181j (intimidation based on bigotry or bias, first degree)", jurisdiction: "CT", url: "https://codes.findlaw.com/ct/title-53a-penal-code/ct-gen-st-sect-53a-181j.html" },
      { citation: "Utah Code Ann. § 76-3-203.14", jurisdiction: "UT", url: "https://codes.findlaw.com/ut/title-76-utah-criminal-code/ut-code-sect-76-3-203-14.html" },
      { citation: "Nev. Rev. Stat. § 193.1675", jurisdiction: "NV", url: "https://www.leg.state.nv.us/nrs/NRS-193.html" },
      { citation: "Iowa Code § 729A.2", jurisdiction: "IA", url: "https://www.legis.iowa.gov/docs/code/729A.2.pdf" },
      { citation: "No criminal sentencing enhancement found; Ark. Code Ann. § 16-123-106 provides a civil remedy only", jurisdiction: "AR", url: "https://codes.findlaw.com/ar/title-16-practice-procedure-and-courts/ar-code-sect-16-123-106/" },
      { citation: "Miss. Code Ann. § 99-19-301", jurisdiction: "MS", url: "https://codes.findlaw.com/ms/title-99-criminal-procedure/ms-code-sect-99-19-301/" },
      { citation: "Kan. Stat. Ann. § 21-6815(c)(2)(C)", jurisdiction: "KS", url: "https://www.ksrevisor.gov/statutes/chapters/ch21/021_068_0015.html" },
      { citation: "Neb. Rev. Stat. § 28-111", jurisdiction: "NE", url: "https://nebraskalegislature.gov/laws/statutes.php?statute=28-111" },
      { citation: "Idaho Code §§ 18-7902, 18-7903 (malicious harassment)", jurisdiction: "ID", url: "https://legislature.idaho.gov/statutesrules/idstat/Title18/T18CH79/SECT18-7903/" },
      { citation: "W. Va. Code § 61-6-21", jurisdiction: "WV", url: "https://code.wvlegislature.gov/61-6-21/" },
      { citation: "Haw. Rev. Stat. § 706-662(6)", jurisdiction: "HI", url: "https://law.onecle.com/hawaii/title-37/706-662.html" },
      { citation: "N.H. Rev. Stat. Ann. § 651:6, I(f)", jurisdiction: "NH", url: "https://gc.nh.gov/rsa/html/LXII/651/651-6.htm" },
      { citation: "17 M.R.S. §§ 2931, 2932 (civil rights violation)", jurisdiction: "ME", url: "https://legislature.maine.gov/statutes/17/title17sec2931.html" },
      { citation: "Mont. Code Ann. §§ 45-5-221, 45-5-222", jurisdiction: "MT", url: "https://mca.legmt.gov/bills/mca/title_0450/chapter_0050/part_0020/section_0210/0450-0050-0020-0210.html" },
      { citation: "R.I. Gen. Laws § 12-19-38", jurisdiction: "RI", url: "http://webserver.rilegislature.gov/Statutes/TITLE12/12-19/12-19-38.HTM" },
      { citation: "11 Del. C. § 1304", jurisdiction: "DE", url: "https://codes.findlaw.com/de/title-11-crimes-and-criminal-procedure/de-code-sect-11-1304/" },
      { citation: "No dedicated hate-crime sentencing enhancement statute found in Title 12.1", jurisdiction: "ND", url: "https://www.ndlegis.gov/cencode/t12-1c14.pdf" },
      { citation: "13 V.S.A. § 1455", jurisdiction: "VT", url: "https://codes.findlaw.com/vt/title-13-crimes-and-criminal-procedure/vt-st-tit-13-sect-1455/" },
      { citation: "D.C. Code §§ 22-3701, 22-3703", jurisdiction: "DC", url: "https://code.dccouncil.gov/us/dc/council/code/sections/22-3703" },
      { citation: "No hate crime or bias-motivated sentencing enhancement statute identified", jurisdiction: "WY", url: "https://www.wyoleg.gov/statutes/compress/title06.pdf" },
      { citation: "Alaska Stat. § 12.55.155(c)(22)", jurisdiction: "AK", url: "https://law.onecle.com/alaska/title-12/12.55.155.html" },
      { citation: "N.M. Stat. Ann. § 31-18B-3", jurisdiction: "NM", url: "https://codes.findlaw.com/nm/chapter-31-criminal-procedure/nm-st-sect-31-18b-3/" },
      { citation: "33 L.P.R.A. §§ 5136, 5137 (Código Penal arts. 66(q), 67)", jurisdiction: "PR", url: "https://www.lexjuris.com/LexLex/Leyes2012/CodigoPenal2012.pdf" }
    ],
    pendingAttorneyReview: true,
    dataConfidence: "high",
    lastVerified: "2026-08",
    notes: "⚠ PENDING ATTORNEY REVIEW (added 2026-08): This entry was AI-drafted and sourced against statutes but has not been reviewed by a licensed criminal defense attorney. See docs/attorney-review-charge-explanations.md. California's hate crime provision is a sentencing enhancement layered onto an underlying offense, not a standalone crime; § 422.7 elevates the offense specifically where actual or potential violence, property damage over $950, or a prior hate-crime conviction is present. Fresh Tier 2 sourcing project (2026-08): all 10 anchor states (CA, NY, FL, VA, OH, IL, GA, NC, NJ, AZ) plus expansion to the remaining 41 jurisdictions is ongoing.New York's hate crime enhancement bumps a misdemeanor or Class C/D/E felony up one full category, raises Class B felony minimums to 6-12 years and Class A-I minimums to 20+ years, and automatically reclassifies the offense as a violent felony if the underlying crime already qualifies as one. Florida uses a clean, continuous one-level reclassification ladder that applies at every severity tier, from misdemeanor up through a first degree felony becoming a life felony. Virginia has no general, standalone hate-crime statute at all; bias-motivated enhancement is instead built directly into individual offense statutes like assault and battery, making it narrower and offense-specific. Ohio's enhancement is genuinely narrow: it only reaches bias-motivated violations of four specifically named predicate statutes, and only covers race, color, religion, or national origin, notably omitting sexual orientation, gender, and disability. Illinois structures this as its own fixed, standalone offense with a flat penalty regardless of the underlying predicate's own severity, rather than bumping the predicate offense up one relative level the way California, New York, Florida, and Ohio all do. Georgia's enhancement is narrow for misdemeanors (only 5 specifically named designated misdemeanors qualify) but broad for felonies, adding a flat minimum 2 years to any felony regardless of type. North Carolina is a genuine outlier: its enhancement applies ONLY to misdemeanors and does not reach felonies under this subsection at all, the narrowest scope found among any anchor state surveyed. New Jersey's enhancement explicitly does NOT merge with the underlying offense, meaning a defendant faces separate additional sentencing exposure rather than a straight reclassification. Arizona is the most structurally different anchor state for this category: bias motivation is purely a sentencing aggravating factor, not a separate crime or a degree-bump at all. Texas's enhancement does NOT bump Class A misdemeanors up a category at all; it instead raises the minimum confinement to 180 days within the same grade, a distinct mechanism from the uniform one-degree bump most states use. Pennsylvania's 2002 expansion to disability, sexual orientation, and gender identity was struck down as unconstitutional in 2007, so the current statute reverts to its original 1982 categories: race, color, religion, and national origin only. Michigan structures this as its own standalone crime with a flat penalty, notably including GENDER in its protected list but omitting sexual orientation and disability. Washington has one of the broadest protected-category lists surveyed, and creates specific rebuttable presumptions of intent for acts like burning a cross or displaying Nazi symbols. Massachusetts bakes a mandatory $100 surcharge and completion of a diversity awareness program into every conviction, a rehabilitative component layered on the criminal sentence. Tennessee's approach is structurally distinct from every other state surveyed: it's built around intimidating someone from exercising a legal right, a rights-exercise-based model rather than an identity-based one. Indiana, like Arizona, treats bias motivation as a pure sentencing aggravating circumstance, with an unusually open-ended definition not limited to a fixed enumerated list at all. Missouri sets its own fixed classification tiers by underlying-offense type rather than bumping the offense up one relative degree, and requires the state to both plead and prove the motive. Maryland's protected-category list includes HOMELESS STATUS, a category few other states surveyed explicitly protect. Wisconsin uses a distinctive three-way mechanism: a Class A misdemeanor gets bumped to full felony status, while other misdemeanors and felonies each get a lesser, non-classification-changing enhancement. Colorado limits this to just three specific conduct types (injury, threat, property damage) with notably modest base penalties compared to most other states. Minnesota is a genuine outlier confirmed across THREE separate statutes: it has no single general hate-crime statute, embedding bias motivation into assault, criminal damage, and harassment separately. South Carolina appears to be a genuine outlier: direct searches of its two most likely chapters found no bias-motivated crime statute, consistent with its history as one of the last states without one. Alabama structures this as a pure sentencing enhancement with a minimum sentence tied to the underlying felony class, stacking on top of habitual-offender enhancements. Louisiana's enhancement runs as a flat add-on CONSECUTIVE to the underlying sentence rather than bumping the offense's own classification. Kentucky's version is a pure sentencing-discretion mechanism with no fixed added years or fine, only affecting probation and parole eligibility. Oregon's second-degree tier reaches property tampering causing substantial inconvenience as its own qualifying conduct, not just conduct against a person. Connecticut's first-degree tier requires actual physical injury and carries a non-reducible $3,000 fine component absent an on-record judicial explanation. Utah requires proof beyond a reasonable doubt that the protected attribute was the crime's actual cause, and applies a clean one-classification bump at every tier through third-degree felony. Nevada sets a demanding proof standard requiring the characteristic be the PRIMARY cause, and expressly states incidental comments alone can't justify the enhancement. Iowa's statute is a pure definitional section naming only four predicate offenses, each carrying its own separately codified penalty tier. Arkansas is a genuine outlier: the only confirmed bias-motivation statute found this pass is a civil cause of action, not a criminal enhancement. Mississippi's list omits sexual orientation and disability but extends the same enhancement to crimes targeting police, firefighters, and EMTs. Kansas embeds bias motivation as just one discretionary aggravating sentencing factor rather than a dedicated hate-crime statute. Nebraska's enhancement reaches across 21 enumerated predicate offenses, including graffiti and criminal mischief specifically. Idaho's protected-category list is notably narrow, omitting sexual orientation, gender, and disability entirely. West Virginia frames this as a standalone civil-rights-violation crime and separately criminalizes conspiring to teach violence-capable techniques. Hawaii's gender-identity definition is unusually detailed, and the mechanism is a discretionary extended sentencing term. New Hampshire requires the bias factor be proven to a jury beyond a reasonable doubt, with 21 days' written notice required before trial. Maine's more traditional bias-category statute was repealed in 2019; the only current provision found names no protected categories at all. Montana's protected-category list omits sexual orientation, disability, and gender, but specifically names cross-burning as defacement. Rhode Island's felony enhancement is explicitly capped at double the underlying crime's own penalty. Delaware's hate crime enhancement scales relative to the underlying offense's own grade, jumping a class for misdemeanors but doubling the minimum for major felonies instead of upgrading the class. North Dakota does not appear to have a dedicated hate-crime sentencing enhancement statute at all. Vermont's enhancement scales entirely by the underlying offense's own maximum penalty, and explicitly notes bias need not be the sole or predominant motive. DC's enhancement is a clean flat 1.5x multiplier on both the maximum fine and maximum prison term, and its protected-category list is one of the broadest surveyed. Wyoming has no bias-motivated sentencing enhancement of any kind after a full review of its criminal code, a genuine legislative absence. Alaska's version is a purely discretionary sentencing aggravator within the general sentencing framework rather than a separate statute. New Mexico's enhancement adds a capped 1 or 2 years to the underlying sentence depending on whether it is a first or repeat hate-motivated finding. Puerto Rico's version is a discretionary aggravating circumstance permitting up to a 25% increase to the underlying offense's own fixed sentence, a percentage-based design not seen in any other jurisdiction surveyed.",
  },
  // ── Murder in the Third Degree ────────────────────────────────────────────
  {
    chargePattern: /murder.in.the.third.degree|third.degree.murder|murder.*3rd.degree/i,
    slug: "murder-in-the-third-degree",
    plainSummary: "Third degree murder exists in only three states: Minnesota, Pennsylvania, and Florida. It covers killings that fall between second degree murder and manslaughter. The exact definition varies by state: in Minnesota, it requires a 'depraved mind,' meaning causing death through eminently dangerous conduct with extreme indifference to human life but without targeting a specific person (Minnesota also has a separate third-degree path for supplying drugs that cause a death). In Pennsylvania, third degree is simply any murder with malice that is not first or second degree. In Florida, third degree murder is an unintentional killing that happens during a felony NOT on the state's first-degree felony list.",
    keyTerms: [
      {
        term: "Depraved Mind",
        plainMeaning: "Acting with extreme recklessness so dangerous that it shows a complete disregard for human life, without the specific intent to kill any particular person",
        example: "Firing a gun into a crowd knowing it could kill someone, without aiming at anyone specifically"
      },
      {
        term: "Without Intent to Kill a Specific Person",
        plainMeaning: "The key distinction from second degree murder: the recklessness is so extreme it's murder, but there was no plan to kill the victim in particular",
        example: "Recklessly driving a car through a crowded space at very high speed resulting in a pedestrian's death"
      },
      {
        term: "Third-Degree Felony Murder (Florida)",
        plainMeaning: "In Florida, an unintentional killing during a felony that is NOT on the first-degree murder felony list is third degree murder. A drug-delivery death is not third degree in Florida; deaths from distributing listed drugs are first degree murder there",
        example: "A death that happens unintentionally during a felony like grand theft, which is not on Florida's first-degree felony-murder list"
      }
    ],
    degreeContext: "Third degree murder is a serious felony. In Minnesota, the maximum is 25 years. In Pennsylvania, it carries up to 40 years. In Florida, it is a second-degree felony punishable by up to 15 years. It is generally less severe than first or second degree murder but far more serious than manslaughter, and typically results in substantial prison time. No other state uses a third degree of murder; everywhere else the equivalent conduct is charged as second degree murder or manslaughter.",
    sources: [
      { citation: "Minn. Stat. § 609.195", jurisdiction: "MN", url: "https://www.revisor.mn.gov/statutes/cite/609.195" },
      { citation: "18 Pa.C.S. § 2502(c)", jurisdiction: "PA", url: "https://codes.findlaw.com/pa/title-18-pacsa-crimes-and-offenses/pa-csa-sect-18-2502/" },
      { citation: "Fla. Stat. § 782.04(4) (third degree felony murder); § 782.04(1)(a)3 (drug-distribution deaths are FIRST degree)", jurisdiction: "FL", url: "https://www.flsenate.gov/Laws/Statutes/2024/782.04" },
      { citation: "No third degree murder; degrees defined at Cal. Penal Code § 189", jurisdiction: "CA", url: "https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=PEN&sectionNum=189." },
      { citation: "No third degree murder; N.Y. Penal Law art. 125 defines two degrees", jurisdiction: "NY", url: "https://www.nysenate.gov/legislation/laws/PEN/125.25" },
      { citation: "No third degree murder; Va. Code Ann. §§ 18.2-31 to 18.2-33 define capital/first/second degree", jurisdiction: "VA", url: "https://law.lis.virginia.gov/vacode/18.2-32/" },
      { citation: "No degree-numbered murder; Ohio Rev. Code §§ 2903.01 (aggravated murder), 2903.02 (murder)", jurisdiction: "OH", url: "https://codes.ohio.gov/ohio-revised-code/section-2903.02" },
      { citation: "No third degree murder; 720 ILCS 5/9-1 to 5/9-3 (first/second degree murder, manslaughter)", jurisdiction: "IL", url: "https://www.ilga.gov/legislation/ilcs/documents/072000050K9-1.htm" },
      { citation: "No third degree murder; O.C.G.A. § 16-5-1 (murder and felony murder)", jurisdiction: "GA", url: "https://codes.findlaw.com/ga/title-16-crimes-and-offenses/ga-code-sect-16-5-1/" },
      { citation: "No third degree murder; N.C. Gen. Stat. § 14-17 (first and second degree)", jurisdiction: "NC", url: "https://www.ncleg.gov/EnactedLegislation/Statutes/HTML/BySection/Chapter_14/GS_14-17.html" },
      { citation: "No degrees of murder; N.J.S.A. 2C:11-3 (murder)", jurisdiction: "NJ", url: "https://codes.findlaw.com/nj/title-2c-the-new-jersey-code-of-criminal-justice/nj-st-sect-2c-11-3/" },
      { citation: "No third degree murder; A.R.S. §§ 13-1104 (second degree), 13-1105 (first degree)", jurisdiction: "AZ", url: "https://codes.findlaw.com/az/title-13-criminal-code/az-rev-st-sect-13-1105/" }
    ],
    pendingAttorneyReview: true,
    dataConfidence: "medium",
    lastVerified: "2026-08",
    notes: "⚠ PENDING ATTORNEY REVIEW (added 2026-08): AI-drafted, now sourced against the three third-degree states (MN, PA, FL) plus explicit 'no third degree' confirmations for all 10 anchor jurisdictions (2026-08 sourcing pass). Not reviewed by a licensed criminal defense attorney. Corrections made during sourcing: the original text claimed Florida's third degree murder 'includes deaths resulting from certain drug offenses' was wrong. Fla. Stat. § 782.04(1)(a)3 makes deaths from unlawful distribution of listed substances FIRST degree murder; § 782.04(4) third degree murder is an unintentional killing during a felony not on the first-degree enumerated list. The drug-death keyTerm was replaced. Minnesota's drug-death path (§ 609.195(b)) IS third degree there, now noted in plainSummary. Remaining risk areas: (1) MN's depraved-mind element was heavily litigated in State v. Noor and State v. Chauvin regarding whether it can apply to conduct directed at a single person; current MN case law should be attorney-checked; (2) PA third degree is defined by common-law malice, not a depraved-mind statute. See docs/attorney-review-charge-explanations.md.",
  },
  // ── Recidivist / Sentencing Enhancement ──────────────────────────────────
  {
    chargePattern: /prior.felony.*enhancement|recidivist|habitual.offender|three.strikes|repeat.offender.*enhancement|prior.conviction.*enhancement/i,
    slug: "recidivist-enhancement",
    plainSummary: "Recidivist or sentencing enhancement charges are not standalone crimes. They are legal findings that increase your sentence because of your prior criminal history. 'Three strikes' laws impose very long mandatory sentences (sometimes life) for a third serious felony conviction. Habitual offender statutes double or triple standard sentences. The enhancement is imposed at sentencing after conviction, not as a separate crime you are found guilty of at trial.",
    keyTerms: [
      {
        term: "Prior Conviction",
        plainMeaning: "A previous guilty verdict or guilty plea in any court, used as the basis for triggering enhanced sentences",
        example: "Two prior felony convictions for robbery trigger a 'three strikes' enhancement if you are convicted of a third qualifying felony"
      },
      {
        term: "Qualifying Offense",
        plainMeaning: "Not all prior convictions trigger enhancements. Most laws specify only certain serious or violent crimes count as 'strikes'",
        example: "A prior DUI typically doesn't count as a 'strike,' but a prior robbery or assault with a weapon usually does"
      },
      {
        term: "Mandatory Minimum",
        plainMeaning: "A sentence the judge must impose at a minimum and cannot go below. Enhancements often trigger mandatory minimums that remove judicial discretion",
        example: "A third-strike conviction may require a minimum of 25 years regardless of the circumstances of the current offense"
      }
    ],
    degreeContext: "Recidivist enhancements can dramatically increase sentences, from doubling the standard term to triggering mandatory life sentences under three-strikes laws. These are imposed at sentencing by the judge. Your attorney may challenge whether prior convictions qualify, whether they were constitutionally obtained, or whether the enhancement was properly noticed before trial.",
    sources: [
      { citation: "Cal. Penal Code § 667(b)–(i); § 1170.12 (Three Strikes)", jurisdiction: "CA", url: "https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=PEN&sectionNum=667." },
      { citation: "N.Y. Penal Law §§ 70.06 (second felony offender), 70.08 (persistent violent felony offender), 70.10 (persistent felony offender)", jurisdiction: "NY", url: "https://www.nysenate.gov/legislation/laws/PEN/70.06" },
      { citation: "Fla. Stat. § 775.084 (habitual felony offender / violent career criminal / prison releasee reoffender framework)", jurisdiction: "FL", url: "https://www.flsenate.gov/Laws/Statutes/2024/775.084" },
      { citation: "Va. Code Ann. § 19.2-297.1 (third violent felony conviction, life sentence)", jurisdiction: "VA", url: "https://law.lis.virginia.gov/vacode/19.2-297.1/" },
      { citation: "Ohio Rev. Code § 2929.14(B)(2) with § 2941.149 (repeat violent offender specification)", jurisdiction: "OH", url: "https://codes.ohio.gov/ohio-revised-code/section-2929.14" },
      { citation: "730 ILCS 5/5-4.5-95 (habitual criminal; Class X sentencing for repeat Class 1/2 felonies)", jurisdiction: "IL", url: "https://www.ilga.gov/legislation/ilcs/documents/073000050K5-4.5-95.htm" },
      { citation: "O.C.G.A. § 17-10-7 (recidivist sentencing; fourth felony serves maximum without parole)", jurisdiction: "GA", url: "https://codes.findlaw.com/ga/title-17-criminal-procedure/ga-code-sect-17-10-7/" },
      { citation: "N.C. Gen. Stat. § 14-7.1 et seq. (habitual felon); § 14-7.7 (violent habitual felon)", jurisdiction: "NC", url: "https://www.ncleg.gov/EnactedLegislation/Statutes/HTML/BySection/Chapter_14/GS_14-7.1.html" },
      { citation: "N.J.S.A. 2C:43-7.1 (persistent offenders, 'Three Strikes' life without parole)", jurisdiction: "NJ", url: "https://codes.findlaw.com/nj/title-2c-the-new-jersey-code-of-criminal-justice/nj-st-sect-2c-43-7-1/" },
      { citation: "A.R.S. § 13-703 (repetitive offenders)", jurisdiction: "AZ", url: "https://codes.findlaw.com/az/title-13-criminal-code/az-rev-st-sect-13-703/" }
    ],
    pendingAttorneyReview: true,
    dataConfidence: "medium",
    lastVerified: "2026-08",
    notes: "⚠ PENDING ATTORNEY REVIEW (added 2026-08): AI-drafted, now sourced against the 10 anchor jurisdictions' recidivist statutes (2026-08 sourcing pass). Not reviewed by a licensed criminal defense attorney. Sourcing confirmed the entry's structural claims across the anchors, with notable variation: CA's Three Strikes (Pen. §§ 667(b)–(i), 1170.12, as narrowed by Prop 36 (2012)) doubles second-strike terms and imposes 25-to-life for a third serious/violent strike; VA § 19.2-297.1 and NJ 2C:43-7.1 mandate life for a third violent felony; GA § 17-10-7 is unusually broad: a fourth felony of ANY kind means serving the maximum with no parole; NC uses a status-offense model (habitual felon is itself indicted as a status raising the felony class four levels); NY, FL, OH, IL, and AZ use graduated sentencing-range escalators rather than flat life terms. One nuance against the plainSummary's 'imposed at sentencing, not found at trial' generalization: in NC (and formerly under several habitual-criminal acts) the habitual-felon status is separately indicted and found by a jury, though prior convictions themselves remain a judge question under Almendarez-Torres. Remaining risk areas: (1) what counts as a 'strike' varies widely; (2) Apprendi/Almendarez-Torres challenge rights not discussed; (3) notice/indictment procedure varies significantly by state. See docs/attorney-review-charge-explanations.md.",
  },
  // ── Illegal Entry / Illegal Re-Entry (Federal Immigration) ────────────────
  {
    chargePattern: /illegal.(?:entry|re.?entry)|illegal.re.?entry.after.removal|federal.immigration|unlawful.entry.*federal/i,
    slug: "illegal-entry-reentry",
    plainSummary: "Illegal entry (8 U.S.C. § 1325) is a federal misdemeanor for entering the United States at a place or time not authorized by a border agent, or by fraud. Illegal re-entry (8 U.S.C. § 1326) is a federal felony for returning to the US after having been previously deported or removed. These are federal charges, handled in federal court, often by fast-track processes. They are separate from civil immigration proceedings.",
    keyTerms: [
      {
        term: "Entry Without Inspection",
        plainMeaning: "Crossing the border at a location that is not an official port of entry, or without being processed by a border agent",
        example: "Crossing the border between official checkpoints, or presenting false documents at a port of entry"
      },
      {
        term: "Removal / Deportation",
        plainMeaning: "A prior formal order requiring you to leave the United States, which is what makes a subsequent entry 'illegal re-entry' rather than just illegal entry",
        example: "Being formally deported by an immigration judge and then returning without permission"
      },
      {
        term: "Aggravated Felony Enhancement",
        plainMeaning: "If you have a prior conviction for an 'aggravated felony,' illegal re-entry carries a dramatically higher sentence",
        example: "Re-entering after deportation with a prior felony conviction on record increases the maximum sentence from 2 to 20 years"
      }
    ],
    degreeContext: "Illegal entry is a misdemeanor with up to 6 months for first offense, 2 years for subsequent. Illegal re-entry without a prior felony carries up to 2 years. With a prior deportation after a felony conviction, the maximum is 10 years. With a prior deportation after an 'aggravated felony,' the maximum is 20 years. These charges have significant consequences for any future immigration applications.",
    sources: [
      { citation: "8 U.S.C. § 1325 (improper entry by alien)", jurisdiction: "federal", url: "https://uscode.house.gov/view.xhtml?req=granuleid:USC-prelim-title8-section1325&num=0&edition=prelim" },
      { citation: "8 U.S.C. § 1326 (reentry of removed aliens; enhanced maxima in § 1326(b))", jurisdiction: "federal", url: "https://uscode.house.gov/view.xhtml?req=granuleid:USC-prelim-title8-section1326&num=0&edition=prelim" },
      { citation: "8 U.S.C. § 1101(a)(43) (aggravated felony definition)", jurisdiction: "federal", url: "https://uscode.house.gov/view.xhtml?req=granuleid:USC-prelim-title8-section1101&num=0&edition=prelim" },
      { citation: "U.S.S.G. § 2L1.2 (unlawfully entering or remaining, guideline offense levels)", jurisdiction: "federal", url: "https://www.ussc.gov/guidelines" }
    ],
    pendingAttorneyReview: true,
    dataConfidence: "medium",
    lastVerified: "2026-08",
    notes: "⚠ PENDING ATTORNEY REVIEW (added 2026-08): AI-drafted, now sourced against the governing federal statutes (2026-08 sourcing pass). Not reviewed by a licensed criminal defense attorney. These offenses are exclusively federal; states may not prosecute unlawful entry or presence as state crimes (Arizona v. United States, 567 U.S. 387 (2012) preempted Arizona's attempt), so the 10 anchor-state coverage used for other entries does not apply; federal citations are the complete source set. Sourcing confirmed the entry's sentence figures against the statute text: § 1325 first offense up to 6 months, subsequent up to 2 years; § 1326(a) base maximum 2 years; § 1326(b)(1) 10 years after removal following a felony (or three misdemeanors involving drugs/crimes against the person); § 1326(b)(2) 20 years after removal following an aggravated felony. Remaining risk areas: (1) real sentencing exposure turns on U.S.S.G. § 2L1.2's prior-history enhancements, not just statutory maxima; (2) 'fast-track' (early disposition) program availability varies by district and should be verified; (3) the parallel civil removal proceeding and its interaction with the criminal case is critical for advocates and not described here; (4) the aggravated-felony definition in § 1101(a)(43) is notoriously complex and heavily litigated. See docs/attorney-review-charge-explanations.md.",
  },
  // ── Juvenile Proceedings ──────────────────────────────────────────────────
  {
    chargePattern: /juvenile.delinquency|juvenile.transfer.to.adult|juvenile.firearm|transfer.*adult.court|waiver.hearing|federal.juvenile/i,
    slug: "juvenile-proceedings",
    plainSummary: "Juvenile charges are handled differently from adult criminal cases. A 'delinquency adjudication' is the juvenile equivalent of a guilty verdict: the judge finds the juvenile 'delinquent' rather than 'guilty.' Juvenile records are typically confidential and can often be sealed or expunged when the juvenile turns 18. A transfer or 'waiver' hearing determines whether a juvenile case should be moved to adult court, where sentences are much harsher.",
    keyTerms: [
      {
        term: "Delinquency Adjudication",
        plainMeaning: "The juvenile court's finding that the minor committed the act, not a criminal conviction, but can have similar consequences",
        example: "A 15-year-old found to have committed assault is 'adjudicated delinquent' rather than 'convicted'"
      },
      {
        term: "Transfer to Adult Court",
        plainMeaning: "A court proceeding where the judge decides whether the juvenile's case is serious enough or the juvenile is old enough to be tried as an adult",
        example: "A 17-year-old charged with a violent felony may be transferred if the juvenile system cannot provide adequate rehabilitation or public protection"
      },
      {
        term: "Disposition",
        plainMeaning: "The juvenile court's sentence: could include probation, counseling, community service, or placement in a juvenile facility",
        example: "A judge may order a juvenile to complete 100 hours of community service and attend counseling instead of detention"
      }
    ],
    degreeContext: "Juvenile adjudications generally cannot result in prison. The maximum is placement in a juvenile facility until age 18 or 21 depending on the state. If transferred to adult court, all adult sentencing ranges apply. Records can often be expunged at 18, but transfers to adult court and serious adjudications may not be eligible for expungement and can follow the person into adulthood.",
    sources: [
      { citation: "Cal. Welf. & Inst. Code § 602 (juvenile court jurisdiction); § 707 (transfer hearing)", jurisdiction: "CA", url: "https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=WIC&sectionNum=707." },
      { citation: "N.Y. Family Court Act art. 3 (juvenile delinquency; § 301.2 definitions); Raise the Age framework", jurisdiction: "NY", url: "https://www.nysenate.gov/legislation/laws/FCT/301.2" },
      { citation: "Fla. Stat. § 985.556 (waiver); § 985.557 (prosecutor direct file)", jurisdiction: "FL", url: "https://www.flsenate.gov/Laws/Statutes/2024/985.556" },
      { citation: "Va. Code Ann. § 16.1-269.1 (transfer to circuit court)", jurisdiction: "VA", url: "https://law.lis.virginia.gov/vacode/16.1-269.1/" },
      { citation: "Ohio Rev. Code §§ 2152.10, 2152.12 (mandatory and discretionary transfer)", jurisdiction: "OH", url: "https://codes.ohio.gov/ohio-revised-code/section-2152.12" },
      { citation: "705 ILCS 405/5-805 (transfer of jurisdiction); 405/5-120 (delinquency jurisdiction)", jurisdiction: "IL", url: "https://www.ilga.gov/legislation/ilcs/documents/070504050K5-805.htm" },
      { citation: "O.C.G.A. § 15-11-560 et seq. (superior court jurisdiction and transfer)", jurisdiction: "GA", url: "https://codes.findlaw.com/ga/title-15-courts/ga-code-sect-15-11-560/" },
      { citation: "N.C. Gen. Stat. § 7B-2200 (transfer of jurisdiction to superior court)", jurisdiction: "NC", url: "https://www.ncleg.gov/EnactedLegislation/Statutes/HTML/BySection/Chapter_7B/GS_7B-2200.html" },
      { citation: "N.J.S.A. 2A:4A-26.1 (waiver of jurisdiction to adult court)", jurisdiction: "NJ", url: "https://codes.findlaw.com/nj/title-2a-administration-of-civil-and-criminal-justice/nj-st-sect-2a-4a-26-1/" },
      { citation: "A.R.S. § 13-501 (juveniles prosecuted as adults); § 8-327 (transfer hearing)", jurisdiction: "AZ", url: "https://codes.findlaw.com/az/title-13-criminal-code/az-rev-st-sect-13-501/" }
    ],
    pendingAttorneyReview: true,
    dataConfidence: "medium",
    lastVerified: "2026-08",
    notes: "⚠ PENDING ATTORNEY REVIEW (added 2026-08): AI-drafted, now sourced against the 10 anchor jurisdictions' juvenile jurisdiction and transfer statutes (2026-08 sourcing pass). Not reviewed by a licensed criminal defense attorney. Sourcing confirmed the transfer-mechanism split across anchors: FL is the standout: prosecutors may 'direct file' many cases in adult court without any judicial hearing (§ 985.557); AZ similarly gives prosecutors charging discretion and mandates adult prosecution for some 15-17-year-old offenses (§ 13-501); CA moved the opposite direction: after Prop 57 (2016) only a judge may order transfer, prosecutors cannot direct file (Welf. & Inst. § 707); OH has both mandatory and discretionary judicial transfer (§ 2152.12); NY handles 16-17-year-olds through a Youth Part of adult court under Raise the Age rather than classic waiver. Juvenile jurisdiction age ceilings also vary (GA and TX-style age-16 cutoffs vs. 17 in most anchors), so the entry correctly avoids a universal rule. Remaining risk areas: (1) expungement/sealing eligibility is highly state-specific; (2) juvenile sex-offense adjudications can trigger registration; (3) direct-file vs. waiver distinction should be surfaced to advocates per-state via the jurisdiction overlay. See docs/attorney-review-charge-explanations.md.",
  },
  // ── Check Fraud / Bad Check ────────────────────────────────────────────────
  // The display text is jurisdiction-neutral. State-specific rules, including
  // California Penal Code §§ 476 and 476a, come from the jurisdiction overlay.
  {
    chargePattern: /check.{0,20}fraud|bad.{0,5}check|insufficient.{0,10}funds.{0,10}check|476a?(\b|$)|writing.{0,10}bad.{0,5}check|passing.{0,10}bad.{0,5}check|forged.{0,10}check/i,
    slug: "check-fraud",
    plainSummary: "Check fraud or a bad-check charge generally concerns using, creating, or passing a check with the knowledge and intent required by the applicable law. The account status, check amount, alleged purpose, and any required notice or repayment opportunity can affect the charge. The exact offense name, elements, grading, and defenses vary by jurisdiction; do not apply another state's check law to this case.",
    keyTerms: [
      {
        term: "Required Knowledge and Intent",
        plainMeaning: "The prosecution generally must prove the knowledge and intent specified by the applicable law, which may include knowing the check would not be honored and intending to obtain something of value",
        example: "The charging law may require proof that you knew the account lacked funds when you issued or passed the check"
      },
      {
        term: "Account or Check Status",
        plainMeaning: "The account may have lacked sufficient funds, been closed or nonexistent, or belonged to someone else, depending on the offense charged",
        example: "A statute may distinguish an ordinary insufficient-funds check from a check drawn on a closed account or bearing a forged signature"
      },
      {
        term: "Amount and Circumstances",
        plainMeaning: "The check amount, number of checks, prior record, victim, and surrounding facts may affect the charge level and available defenses",
        example: "The same conduct may be graded differently for a small first-time check than for multiple checks or a larger amount"
      },
      {
        term: "Creating, Issuing, or Passing",
        plainMeaning: "The charged conduct may include writing, signing, issuing, delivering, depositing, or passing a check, depending on the jurisdiction",
        example: "A statute may cover both the person who writes the check and someone who knowingly passes it to a business"
      },
      {
        term: "State-Specific Classification",
        plainMeaning: "Whether the charge is a misdemeanor, felony, or another offense and what penalties apply depend on the jurisdiction and facts",
        example: "Some states use amount-based thresholds, while others use a flat classification or a different fraud or larceny statute"
      }
    ],
    degreeContext: "Classification, penalties, notice or cure requirements, restitution rules, and diversion options vary widely by jurisdiction. Some states grade bad checks by amount; others use a flat misdemeanor, a fraud or larceny statute, or separate rules for forged and insufficient-funds checks. Confirm the exact statute and current consequences with a licensed attorney in the jurisdiction of the case.",
    sources: [
      { citation: "Cal. Penal Code § 476a (insufficient funds); § 476 (fictitious/forged checks)", jurisdiction: "CA", url: "https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=PEN&sectionNum=476a." },
      { citation: "N.Y. Penal Law § 190.05 (issuing a bad check)", jurisdiction: "NY", url: "https://www.nysenate.gov/legislation/laws/PEN/190.05" },
      { citation: "Fla. Stat. § 832.05 (worthless checks)", jurisdiction: "FL", url: "https://www.flsenate.gov/Laws/Statutes/2024/832.05" },
      { citation: "Va. Code Ann. § 18.2-181 (bad checks)", jurisdiction: "VA", url: "https://law.lis.virginia.gov/vacode/18.2-181/" },
      { citation: "Ohio Rev. Code § 2913.11 (passing bad checks)", jurisdiction: "OH", url: "https://codes.ohio.gov/ohio-revised-code/section-2913.11" },
      { citation: "720 ILCS 5/17-1(B) (deceptive practices, bad checks)", jurisdiction: "IL", url: "https://www.ilga.gov/legislation/ilcs/documents/072000050K17-1.htm" },
      { citation: "O.C.G.A. § 16-9-20 (deposit account fraud)", jurisdiction: "GA", url: "https://codes.findlaw.com/ga/title-16-crimes-and-offenses/ga-code-sect-16-9-20/" },
      { citation: "N.C. Gen. Stat. § 14-107 (worthless checks)", jurisdiction: "NC", url: "https://www.ncleg.gov/EnactedLegislation/Statutes/HTML/BySection/Chapter_14/GS_14-107.html" },
      { citation: "N.J.S.A. 2C:21-5 (bad checks)", jurisdiction: "NJ", url: "https://codes.findlaw.com/nj/title-2c-the-new-jersey-code-of-criminal-justice/nj-st-sect-2c-21-5/" },
      { citation: "A.R.S. § 13-1807 (issuing a bad check)", jurisdiction: "AZ", url: "https://codes.findlaw.com/az/title-13-criminal-code/az-rev-st-sect-13-1807/" }
    ],
    pendingAttorneyReview: true,
    dataConfidence: "medium",
    lastVerified: "2026-08",
    notes: "⚠ PENDING ATTORNEY REVIEW (added 2026-08): AI-drafted and sourced against the anchor jurisdictions' bad-check statutes (2026-08 sourcing pass). Not reviewed by a licensed criminal defense attorney. The shared summary is intentionally jurisdiction-neutral; selected-state detail comes from the jurisdiction overlay. Grading, notice/cure rules, restitution, and diversion differ substantially by state. California-specific §§ 476 and 476a rules, including the current treatment of amount thresholds and prior convictions, must be read only from the California overlay and current statute. See docs/attorney-review-charge-explanations.md.",
   },
   {
     chargePattern: /fare.evasion|evasion.of.payment|public.transit.fare/i,
     slug: "fare-evasion",
     plainSummary: "California Penal Code § 640(c) addresses avoiding payment of a public-transit fare in the circumstances covered by the statute. The exact conduct, location, and applicable subdivision matter.",
     keyTerms: [
       {
         term: "Required fare",
         plainMeaning: "The payment required to use the covered public transportation service.",
         example: "Entering or riding a transit system without paying the fare required for that service",
       },
       {
         term: "Statutory circumstance",
         plainMeaning: "The specific conduct and transit setting the prosecution must match to the charged subdivision.",
         example: "The charging document identifies the transit service and conduct alleged under § 640(c)",
       },
     ],
     degreeContext: "The classification and consequences depend on the exact statutory provision and facts. Check the charging document and current statute with a California criminal-defense attorney.",
     sources: [
       {
         citation: "Cal. Penal Code § 640(c)",
         jurisdiction: "CA",
         url: "https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=PEN&sectionNum=640.",
       },
     ],
     dataConfidence: "medium",
     lastVerified: "2026-08",
     pendingAttorneyReview: true,
     notes: "Sourced to the current California statute; not reviewed by a licensed criminal-defense attorney.",
   },
 ];

// A name pattern can match a different NY offense or degree. A legacy
// explanation is usable for a specific choice only when its existing NY
// references support that choice. Never manufacture a citation from the code.
export function matchesNewYorkReference(reference: string, verified: string): boolean {
  // A list of degrees or sections is not an exact explanation of any one.
  if (/\b(?:former|formerly|repealed|superseded|obsolete|expired|replaced|renumbered|prior|historical)\b/i.test(reference)) return false;
  if (!verified.includes(" § ") || /§§|,/.test(verified)) return false;
  if (reference === verified) return true;
  // Only a trailing descriptive label may follow a complete citation.
  // Preserve subdivision markers such as (ii), (b), (1), including spaced forms.
  if (!reference.startsWith(verified + ' (')) return false;
  const label = reference.slice(verified.length).match(/^ \(([^()§]+)\)$/)?.[1];
  if (!label || /^[ivxlcdm]+$/i.test(label)) return false;
  return /^[a-z]{2,}(?:,? [a-z]+)*$/i.test(label) || /^\d+(?:st|nd|rd|th) degree$/i.test(label);
}

export interface ChargeExplanationWithJurisdiction extends ChargeExplanation {
  jurisdictionDetail?: JurisdictionChargeDetail;
  /** True when a jurisdiction was selected but this charge has no verified
   * jurisdiction overlay. Generic guidance remains available, but callers
   * should show a coverage limitation instead of implying state-specific detail. */
  jurisdictionDetailMissing?: boolean;
  /** True when the returned translation is machine-assisted and not yet reviewed
   *  by a fluent-speaker legal professional. Callers may show a draft notice. */
  translationDraft?: boolean;
  /** Requested translation is unavailable; the returned legal content is English. */
  untranslated?: boolean;
  /** Translated base remains available; only this separate addition is English. */
  untranslatedSupplement?: {text: string; language: "en"};
}

/**
 * @param jurisdiction - Optional state name or postal code (e.g. "California" or "CA").
 *   When provided and a shared/charge-explanation-jurisdiction-overlay.ts entry exists for
 *   this charge + state, it's merged in as `jurisdictionDetail`. Falls back to the generic
 *   entry alone when no overlay entry exists yet (true for most states until later coverage
 *   passes fill them in). No regression, just no jurisdiction-specific detail.
 */
export function getChargeExplanation(
  chargeName: string,
  jurisdiction?: string,
  language?: string,
  canonicalChargeId?: string,
): ChargeExplanationWithJurisdiction | null {
  if (normalizeJurisdictionCode(jurisdiction ?? '') === 'az' &&
      (canonicalChargeId === 'az-aggravated-assault' || canonicalChargeId === 'az-assault-misdemeanor')) {
    const section = canonicalChargeId === 'az-aggravated-assault' ? '1204' : '1203';
    const lang = language?.startsWith('zh') ? 'zh' : language?.startsWith('es') ? 'es' : 'en';
    const citation = `A.R.S. § 13-${section}`;
    const url = `https://www.azleg.gov/ars/13/0${section}.htm`;
    const summary = arizonaAssault[canonicalChargeId][lang];
    return {
      canonicalChargeId, jurisdiction: 'AZ', chargePattern: /$^/, slug: canonicalChargeId,
      plainSummary: summary, keyTerms: [], degreeContext: arizonaAssaultPenalty[lang],
      sources: [{ citation, url, jurisdiction: 'AZ' }],
      jurisdictionDetail: { citation, keyRule: summary, penaltyClass: arizonaAssaultPenalty[lang],
        source: 'Arizona State Legislature', sourceUrl: url, dataConfidence: 'high', lastVerified: '2026-12' },
      jurisdictionDetailMissing: false, translationDraft: lang !== 'en', pendingAttorneyReview: true,
      dataConfidence: 'high', lastVerified: '2026-12',
    };
  }
  if (isHeldTexasBaseline({id:canonicalChargeId,name:chargeName},jurisdiction)) return null;
  if (canonicalChargeId && texasHeldDeliveryIds.has(canonicalChargeId)) return null;
  if (canonicalChargeId === texasHeldThreatId || canonicalChargeId === texasHeldOfficerId || texasHeldFraudIds.has(canonicalChargeId ?? "") || canonicalChargeId === texasHeldRoadId || canonicalChargeId === texasHeldCarryId || canonicalChargeId === texasHeldTheftId) return null;
  const reviewed = jurisdiction?.toUpperCase() === "TX"
    ? canonicalChargeId ? texasReviewedById.get(canonicalChargeId)
      : texasReviewedRecords.find(row => row.name.toLowerCase() === chargeName.trim().toLowerCase())
    : undefined;
  if (reviewed) {
    const penalty = reviewed.penalty;
    return {
      canonicalChargeId: reviewed.id, jurisdiction: "TX", chargePattern: /$^/, slug: reviewed.id,
      plainSummary: reviewed.conduct, keyTerms: [], degreeContext: penalty,
      sources: [
        ...reviewed.references.map(ref => ({ citation: texasReviewedCitation(ref), url: texasReviewedUrl(ref), jurisdiction: "TX" })),
        ...texasKidnappingCaseSources(reviewed.id),
        ...texasStashHouseCaseSources(reviewed.id),
        ...(reviewed.id === "tx-pc-38-04-vehicle" ? [{
          citation: "Fuller v. State, No. 03-18-00709-CR, pp. 7-10 (Tex. App. Austin, June 25, 2020), applying Adetomiwa v. State, 421 S.W.3d 922",
          url: "https://www.txcourts.gov/media/1448063/03-18-00709-cr-opinion.pdf", jurisdiction: "TX",
        }] : []),
      ],
      jurisdictionDetail: { citation: reviewed.citation, keyRule: reviewed.conduct,
        penaltyClass: penalty, source: "Texas Legislative Council TCSS", sourceUrl: texasReviewedUrl(reviewed.references[1]),
        dataConfidence: "high", lastVerified: "2026-11" },
      jurisdictionDetailMissing: false, translationDraft: false,
      untranslated: (language ?? "en").split("-")[0].toLowerCase() !== "en",
      dataConfidence: "high", lastVerified: "2026-11",
    };
  }
  // Exact California corrections must not fall through to a generic assault,
  // domestic-violence, or failure-to-identify explanation with different scope.
  if (canonicalChargeId && normalizeJurisdictionCode(jurisdiction ?? "") === "ca") {
    const addition = getCaliforniaAddition(canonicalChargeId);
    const supplement = getCaliforniaConductSupplement(canonicalChargeId);
    // No generic name match or fabricated translation for a new exact identity.
    // Until translations are reviewed, all locales explicitly use the English fallback.
    const correction = getCaliforniaBatchCorrection(canonicalChargeId) ?? (addition ? {
      summary: { en: addition.summary, es: addition.summary, zh: addition.summary },
      penalty: { en: addition.penalty, es: addition.penalty, zh: addition.penalty },
    } : undefined);
    const record = getCaliforniaCanonicalRecord(canonicalChargeId);
    if (correction && record) {
      const requested = (language ?? "en").split("-")[0].toLowerCase();
      const lang = requested === "es" || requested === "zh" ? requested : "en";
      return {
        canonicalChargeId, jurisdiction: "CA", chargePattern: /$^/,
        slug: canonicalChargeId, plainSummary: correction.summary[lang],
        keyTerms: [], degreeContext: correction.penalty[lang],
        sources: record.sources.filter(source => source.kind !== "jury-instruction").map(source => ({
          citation: source.citation, url: source.url, jurisdiction: "CA",
        })),
        jurisdictionDetail: {
          citation: record.citation, keyRule: correction.summary[lang],
          penaltyClass: correction.penalty[lang], source: "California Legislative Information",
          sourceUrl: record.sources[0].url, dataConfidence: "high", lastVerified: "2026-09",
        },
        jurisdictionDetailMissing: false, translationDraft: !addition && !("translationStatus" in correction && correction.translationStatus === "english_only_pending_translation") && lang !== "en",
        untranslated: (addition?.translationStatus === "english_only_pending_translation" || ("translationStatus" in correction && correction.translationStatus === "english_only_pending_translation")) && lang !== "en",
        untranslatedSupplement: lang !== "en" && supplement ? {text: supplement.summary, language: "en"} : undefined,
        dataConfidence: "high", lastVerified: "2026-09",
      };
    }
  }
  const exactSlug =
    jurisdiction?.toUpperCase().trim() === "CA" && canonicalChargeId
      ? getCaliforniaExplanationSlug(canonicalChargeId)
      : undefined;
  const exactCanonicalExplanation = canonicalChargeId
    ? chargeExplanations.find(explanation =>
      explanation.canonicalChargeId === canonicalChargeId &&
      (!jurisdiction || !explanation.jurisdiction ||
        normalizeJurisdictionCode(explanation.jurisdiction) ===
          normalizeJurisdictionCode(jurisdiction ?? "")))
    : undefined;
  const legacyCharge = canonicalChargeId && !exactCanonicalExplanation && !exactSlug
    ? getChargeById(canonicalChargeId)
    : undefined;
  if (canonicalChargeId && !exactCanonicalExplanation && !exactSlug &&
      (!legacyCharge ||
        /^(fl-fs-|oh-orc-)/.test(canonicalChargeId) ||
        (jurisdiction && normalizeJurisdictionCode(legacyCharge.jurisdiction) !==
          normalizeJurisdictionCode(jurisdiction)))) return null;
  const normalizedName = (legacyCharge?.name ?? chargeName).toLowerCase().trim();

  for (const explanation of chargeExplanations) {
    if (explanation.jurisdiction &&
        normalizeJurisdictionCode(explanation.jurisdiction) !==
          normalizeJurisdictionCode(jurisdiction ?? "")) continue;
    // California canonical records join by ID first.  The name regex remains
    // available for generic callers and for non-California legacy surfaces.
    if (exactSlug && explanation.slug !== exactSlug) continue;
    if (exactCanonicalExplanation && explanation !== exactCanonicalExplanation) continue;
    // Known legacy IDs retain their existing generic explanations, but can
    // never borrow an ID-bound source-first record with the same display name.
    if (canonicalChargeId && !exactCanonicalExplanation && explanation.canonicalChargeId) continue;
    if (exactSlug || exactCanonicalExplanation ||
        ((!canonicalChargeId || legacyCharge) && explanation.chargePattern.test(normalizedName))) {
      // Resolve jurisdiction overlay first
      let resolved: ChargeExplanationWithJurisdiction = explanation;
      if (jurisdiction) {
        const stateCode = normalizeJurisdictionCode(jurisdiction);
        const overlayKey = `${stateCode}-${explanation.slug}`;
        const jurisdictionDetail = CHARGE_EXPLANATION_JURISDICTION_OVERLAY[overlayKey];
        resolved = {
          ...explanation,
          ...(jurisdictionDetail ? { jurisdictionDetail } : {}),
          jurisdictionDetailMissing: !jurisdictionDetail,
        };
      }

      if (legacyCharge?.jurisdiction === "NY") {
        const verified = getVerifiedCitation(legacyCharge);
        if (!verified) return null;
        const detail = resolved.jurisdictionDetail;
        const nySources = (resolved.sources ?? []).filter(source => source.jurisdiction === "NY");
        if ((!detail && !nySources.length) ||
            (detail && !matchesNewYorkReference(detail.citation, verified)) ||
            nySources.some(source => !matchesNewYorkReference(source.citation, verified))) return null;
      }

       // Comparative state-law prose is useful on research surfaces, but it must
       // not enter case-specific guidance. The scoped view keeps the charge
       // explanation neutral and leaves selected-state law to the overlay above.
       const scopedContent = jurisdiction
         ? getScopedCaseGuidance(explanation.slug, language)
         : null;
       if (scopedContent) {
         resolved = {
           ...resolved,
           ...scopedContent,
         };
       }

       // Apply language translations when a non-English locale is requested
      const lang = (language ?? "en").split("-")[0].toLowerCase();
      if (lang === "es" || lang === "zh") {
        const translationEntry = CHARGE_EXPLANATION_TRANSLATIONS[explanation.slug];
        const locale = translationEntry?.[lang as "es" | "zh"];
        if (locale) {
          const translatedKeyTerms = resolved.keyTerms.map((term, i) => {
            const termTranslation = locale.keyTerms[i];
            if (!termTranslation) return term;
            return {
              ...term,
              plainMeaning: termTranslation.plainMeaning,
              ...(termTranslation.example !== undefined
                ? { example: termTranslation.example }
                : {}),
            };
          });
           const translated = {
            ...resolved,
            plainSummary: locale.plainSummary,
            keyTerms: translatedKeyTerms,
            ...(locale.degreeContext !== undefined
              ? { degreeContext: locale.degreeContext }
              : {}),
            // Surface draft flag so callers can show a pending-review notice
            translationDraft: explanation.canonicalChargeId && (OHIO_UNTRANSLATED_CORRECTION_IDS.has(explanation.canonicalChargeId) || OHIO_MAJOR_IDS.has(explanation.canonicalChargeId) || OHIO_RESIDUAL_IDS.has(explanation.canonicalChargeId) || (OHIO_THEFT_FRAUD_IDS.has(explanation.canonicalChargeId) || (OHIO_BENEFITS_FRAUD_IDS.has(explanation.canonicalChargeId) || (OHIO_JUSTICE_IDS.has(explanation.canonicalChargeId) || OHIO_CUSTODY_IDS.has(explanation.canonicalChargeId) || OHIO_PUBLIC_PEACE_IDS.has(explanation.canonicalChargeId) || OHIO_FAMILY_IDS.has(explanation.canonicalChargeId) || OHIO_PROTECTION_IDS.has(explanation.canonicalChargeId) || OHIO_PRIVACY_IDS.has(explanation.canonicalChargeId) || OHIO_PRIORITY_GAPS_IDS.has(explanation.canonicalChargeId) || OHIO_COMMERCIAL_SEX_IDS.has(explanation.canonicalChargeId) || OHIO_DRUG_CONDUCT_IDS.has(explanation.canonicalChargeId) || OHIO_DRUG_REMAINDER_IDS.has(explanation.canonicalChargeId) || OHIO_WEAPONS_LOCATION_IDS.has(explanation.canonicalChargeId) || OHIO_GAMBLING_IDS.has(explanation.canonicalChargeId) || OHIO_DRIVING_LICENSE_IDS.has(explanation.canonicalChargeId) || OHIO_CRASH_IDENTITY_IDS.has(explanation.canonicalChargeId) || OHIO_DANGEROUS_DRIVING_IDS.has(explanation.canonicalChargeId) || OHIO_TOOLS_TRANSACTIONS_IDS.has(explanation.canonicalChargeId) || OHIO_ANIMAL_PROTECTION_IDS.has(explanation.canonicalChargeId) || OHIO_CIVIL_RIGHTS_IDS.has(explanation.canonicalChargeId) || OHIO_LIQUOR_ID_IDS.has(explanation.canonicalChargeId) || OHIO_TRANSIT_VENUES_IDS.has(explanation.canonicalChargeId) || OHIO_ODOMETER_FRAUD_IDS.has(explanation.canonicalChargeId)))) || FLORIDA_PERSONS_IDS.has(explanation.canonicalChargeId)) ? false : locale.draft,
            untranslated: Boolean(explanation.canonicalChargeId && (OHIO_UNTRANSLATED_CORRECTION_IDS.has(explanation.canonicalChargeId) || OHIO_MAJOR_IDS.has(explanation.canonicalChargeId) || OHIO_RESIDUAL_IDS.has(explanation.canonicalChargeId) || (OHIO_THEFT_FRAUD_IDS.has(explanation.canonicalChargeId) || (OHIO_BENEFITS_FRAUD_IDS.has(explanation.canonicalChargeId) || (OHIO_JUSTICE_IDS.has(explanation.canonicalChargeId) || OHIO_CUSTODY_IDS.has(explanation.canonicalChargeId) || OHIO_PUBLIC_PEACE_IDS.has(explanation.canonicalChargeId) || OHIO_FAMILY_IDS.has(explanation.canonicalChargeId) || OHIO_PROTECTION_IDS.has(explanation.canonicalChargeId) || OHIO_PRIVACY_IDS.has(explanation.canonicalChargeId) || OHIO_PRIORITY_GAPS_IDS.has(explanation.canonicalChargeId) || OHIO_COMMERCIAL_SEX_IDS.has(explanation.canonicalChargeId) || OHIO_DRUG_CONDUCT_IDS.has(explanation.canonicalChargeId) || OHIO_DRUG_REMAINDER_IDS.has(explanation.canonicalChargeId) || OHIO_WEAPONS_LOCATION_IDS.has(explanation.canonicalChargeId) || OHIO_GAMBLING_IDS.has(explanation.canonicalChargeId) || OHIO_DRIVING_LICENSE_IDS.has(explanation.canonicalChargeId) || OHIO_CRASH_IDENTITY_IDS.has(explanation.canonicalChargeId) || OHIO_DANGEROUS_DRIVING_IDS.has(explanation.canonicalChargeId) || OHIO_TOOLS_TRANSACTIONS_IDS.has(explanation.canonicalChargeId) || OHIO_ANIMAL_PROTECTION_IDS.has(explanation.canonicalChargeId) || OHIO_CIVIL_RIGHTS_IDS.has(explanation.canonicalChargeId) || OHIO_LIQUOR_ID_IDS.has(explanation.canonicalChargeId) || OHIO_TRANSIT_VENUES_IDS.has(explanation.canonicalChargeId) || OHIO_ODOMETER_FRAUD_IDS.has(explanation.canonicalChargeId)))) || FLORIDA_PERSONS_IDS.has(explanation.canonicalChargeId))),
          };
           const localizedScopedContent = jurisdiction
             ? getScopedCaseGuidance(explanation.slug, lang)
             : null;
           return localizedScopedContent
             ? { ...translated, ...localizedScopedContent }
             : translated;
        }
      }

      return resolved;
    }
  }

  return null;
}


/** Never join an allegation to a different section by an English name pattern.
 * Preserve reviewed ID-bound explanations and neutral, scoped definitions. */
export function getGuidanceChargeExplanation(
  name: string, jurisdiction?: string, language?: string, id?: string,
): ChargeExplanationWithJurisdiction | null {
  if (!id) return null;
  const charge = getChargeById(id);
  if (!charge || !canOfferCharge(charge) ||
      normalizeJurisdictionCode(charge.jurisdiction) !== normalizeJurisdictionCode(jurisdiction ?? '')) return null;
  const result = getChargeExplanation(name, jurisdiction, language, id);
  if (!result || result.canonicalChargeId === charge.id) return result;
  const scoped = getScopedCaseGuidance(result.slug, language);
  const citation = getVerifiedCitation(charge);
  const detail = result.jurisdictionDetail;
  const matches = citation && detail && citation === detail.citation && !hasSentencingClaim(detail.keyRule);
  if (!scoped && !matches) return null;
  return {
    ...result,
    ...(scoped ?? { plainSummary: detail!.keyRule, keyTerms: [], degreeContext: '',
      untranslated: /^(?:es|zh)\b/i.test(language ?? ''), translationDraft: false }),
    sources: result.sources?.filter(source => source.citation === citation),
    jurisdictionDetail: matches ? { ...detail, penaltyClass: '' } : undefined,
    jurisdictionDetailMissing: !matches,
  };
}
