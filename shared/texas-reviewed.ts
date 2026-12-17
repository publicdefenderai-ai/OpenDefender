import specialTheft from "./texas-special-theft.json";
import cargoPetroleum from "./texas-cargo-petroleum.json";
import convertersMetals from "./texas-converters-metals.json";
import realtyTheft from "./texas-realty-theft.json";
import mischiefSpecial from "./texas-mischief-special.json";
import mischiefServices from "./texas-mischief-services.json";
import mischiefResidual from "./texas-mischief-residual.json";
import mischiefWeapons from "./texas-mischief-weapons.json";
import licensedTrespass from "./texas-licensed-trespass.json";
import familyPlacement from "./texas-family-placement.json";
import familyRelationships from "./texas-family-relationships.json";
import familyDuty from "./texas-family-duty.json";
import fraudRecruitment from "./texas-fraud-recruitment.json";
import publicDanger from "./texas-public-danger.json";
import stashHouse from "./texas-stash-house.json";
import smuggling from "./texas-smuggling.json";
import kidnapping from "./texas-kidnapping.json";
import perjury from "./texas-perjury.json";
import publicIdentity from "./texas-public-identity.json";
import minorSolicitation from "./texas-minor-solicitation.json";
import preparatoryOffenses from "./texas-preparatory-offenses.json";
import homicideReplacements from "./texas-homicide-replacements.json";
import { isHeldTexasBaseline } from "./texas-baseline-hold";
import credentialFraud from "./texas-credential-fraud.json";
import counterfeitObjects from "./texas-counterfeit-objects.json";
import fraudInstruments from "./texas-fraud-instruments.json";
import creditContests from "./texas-credit-contests.json";
import securedTransactions from "./texas-secured-transactions.json";
import checksBusiness from "./texas-checks-business.json";
import fiduciaryProperty from "./texas-fiduciary-property.json";
import mediaPhishing from "./texas-media-phishing.json";
import { texasIncorporatedCitation } from "./texas-incorporated-sources";
import realProperty from "./texas-real-property.json";
import giftCard from "./texas-gift-card.json";
import documentWriting from "./texas-document-writing.json";
import vulnerableFinancial from "./texas-vulnerable-financial.json";
import mailKey from "./texas-mail-key.json";
import { texasEnactmentReader, type TexasEnactmentIdentity } from "./texas-enactment-identity";
import commitmentCustody from "./texas-commitment-custody.json";
import escapeCustody from "./texas-escape-custody.json";
import organizedRetail from "./texas-organized-retail.json";
import theftInstruments from "./texas-theft-instruments.json";
import railroadInterference from "./texas-railroad-interference.json";
import propertyInterference from "./texas-property-interference.json";
import arsonDamage from "./texas-arson-damage.json";
import drugTestInhalants from "./texas-drug-test-inhalants.json";
import orderFollowups from "./texas-protective-order-followups.json";
import mailIdentity from "./texas-mail-identity.json";
import supervisionObstruction from "./texas-supervision-obstruction.json";
import roadwayDuties from "./texas-roadway-duties.json";
import serviceForgery from "./texas-service-forgery.json";
import disorderlyClassC from "./texas-disorderly-class-c.json";
import deadlyFluid from "./texas-deadly-fluid.json";
import recordsBail from "./texas-records-bail.json";
import publicPeace from "./texas-public-peace.json";
import commerce from "./texas-sexual-commerce.json";
import indecentContact from "./texas-indecent-contact.json";
import protectiveFirearms from "./texas-protective-firearms.json";
import animals from "./texas-animal-cruelty.json";
import communications from "./texas-communications-stalking.json";
import childSexual from "./texas-child-sexual-offenses.json";
import intoxicationHarm from "./texas-intoxication-harm.json";
import prohibited from "./texas-prohibited-possession.json";
import threats from "./texas-threats-alerts.json";
import robbery from "./texas-robbery-restraint.json";
import protectedAssault from "./texas-protected-assault.json";
import fraud from "./texas-card-identity-fraud.json";
import road from "./texas-road-safety.json";
import justice from "./texas-justice-process.json";
import family from "./texas-family-safety.json";
import delivery from "./texas-ranked-delivery.json";
import weights from "./texas-possession-weights.json";
import burglary from "./texas-ranked-burglary.json";
import loss from "./texas-property-loss.json";
import carry from "./texas-carry-branches.json";
import closeout from "./texas-priority-closeout.json";
import arrest from "./texas-ranked-arrest.json";
import propertyAccess from "./texas-property-access.json";
import theft from "./texas-ranked-theft.json";
import possession from "./texas-ranked-possession.json";
import additions from "./texas-assault-public-intoxication.json";
import { texasDwiConduct, texasDwiQualifications, texasDwiRecords } from "./texas-dwi";
export { texasDwiUrl as texasReviewedUrl } from "./texas-dwi";

const labels: Record<string, string> = { LA: "Lab.", PR: "Prop.", ES: "Est.", ED: "Educ.", BC: "Bus. & Com.", LG: "Loc. Gov’t", PW: "Parks & Wild.", CP: "Civ. Prac. & Rem.", TX: "Tax", FI: "Fin.", WA: "Water", UT: "Util.", OC: "Occ.", GV: "Gov’t", IN: "Ins.", HS: "Health & Safety", HR: "Hum. Res.", PE: "Penal", TN: "Transp.", FA: "Fam.", AL: "Alco. Bev." };

export function texasReviewedCitation(ref: { code: string; section: string; subdivision?: string | null; enactment?: TexasEnactmentIdentity }) {
  const incorporated = texasIncorporatedCitation(ref);
  if (incorporated) return `${incorporated}${ref.subdivision ?? ""}`;
  const reader = texasEnactmentReader(ref);
  if (reader) return `${reader.label}; subdivision ${ref.subdivision ?? "whole section"}`;
  if (ref.code === "CR") return `Tex. Code Crim. Proc. art. ${ref.section}${ref.subdivision ?? ""}`;
  if (!labels[ref.code]) throw new Error(`Unsupported reviewed Texas code ${ref.code}`);
  return `Tex. ${labels[ref.code]} Code § ${ref.section}${ref.subdivision ?? ""}`;
}

export const texasReviewedRecords = [
  ...specialTheft,
  ...cargoPetroleum,
  ...convertersMetals,
  ...realtyTheft,
  ...mischiefSpecial,
  ...mischiefServices,
  ...mischiefResidual,
  ...mischiefWeapons,
  ...licensedTrespass,
  ...familyPlacement,
  ...familyRelationships,
  ...familyDuty,
  ...fraudRecruitment,
  ...publicDanger,
  ...stashHouse,
  ...smuggling,
  ...kidnapping,
  ...perjury,
  ...publicIdentity,
  ...preparatoryOffenses,
  ...minorSolicitation,
  ...homicideReplacements,
  ...credentialFraud,
  ...counterfeitObjects,
  ...fraudInstruments,
  ...creditContests,
  ...securedTransactions,
  ...checksBusiness,
  ...fiduciaryProperty,
  ...mediaPhishing,
  ...realProperty,
  ...giftCard,
  ...documentWriting,
  ...vulnerableFinancial,
  ...mailKey,
  ...theftInstruments,
  ...organizedRetail,
  ...escapeCustody,
  ...commitmentCustody,
  ...railroadInterference,
  ...propertyInterference,
  ...arsonDamage,
  ...drugTestInhalants,
  ...orderFollowups,
  ...mailIdentity,
  ...supervisionObstruction,
  ...roadwayDuties,
  ...serviceForgery,
  ...disorderlyClassC,
  ...deadlyFluid,
  ...recordsBail,
  ...publicPeace,
  ...texasDwiRecords.map(row => ({
    ...row, officialTitle: "DRIVING WHILE INTOXICATED.", category: "misdemeanor",
    citation: texasReviewedCitation(row.references[1]), conduct: texasDwiConduct,
    penalty: `${row.summary} ${texasDwiQualifications}`,
  })),
  ...additions,
  ...possession,
  ...theft,
  ...propertyAccess,
  ...arrest,
  ...closeout,
  ...carry,
  ...loss,
  ...burglary,
  ...weights,
  ...delivery,
  ...family,
  ...justice,
  ...road,
  ...fraud,
  ...protectedAssault,
  ...robbery,
  ...threats,
  ...prohibited,
  ...intoxicationHarm,
  ...childSexual,
  ...communications,
  ...animals,
  ...indecentContact,
  ...commerce,
  ...protectiveFirearms,
];
export const texasReviewedById = new Map(texasReviewedRecords.map(row => [row.id, row]));

// The historical amount-only identity spans several grades and cannot resolve a saved charge.
export const texasHeldTheftId = "tx-theft-under-2500";

export function isTexasHeldTheftSelection(charge: { id?: string; name: string; code?: string }, jurisdiction?: string) {
  return charge.id === texasHeldTheftId ||
    (!charge.id && /^(TX|Texas)$/i.test(jurisdiction ?? "") &&
      (charge.name.trim().toLowerCase() === "theft (under $2,500)" ||
       /^(?:(?:tex\.\s*)?penal code\s*)?(?:§\s*)?31\.03\.?$/i.test(charge.code?.trim() ?? "")));
}

// The legacy section-wide weapons identity does not distinguish conduct, age or grading.
export const texasHeldCarryId = "tx-unlawful-carrying-of-weapon";
export function isTexasHeldCarrySelection(charge: { id?: string; name: string; code?: string }, jurisdiction?: string) {
  return charge.id === texasHeldCarryId || (!charge.id && /^(TX|Texas)$/i.test(jurisdiction ?? "") &&
    (/^unlawful carrying (?:of (?:a )?)?weapons?$/i.test(charge.name.trim()) ||
      /^(?:(?:tex\.\s*)?penal code\s*)?(?:§\s*)?46\.02(?:\(b\))?\.?$/i.test(charge.code?.trim() ?? "")));
}
export const texasHeldDeliveryIds = new Set([
  "tx-possession-with-intent-to-distribute", "tx-distribution-of-controlled-substance",
  "tx-manufacturing-controlled-substance", "tx-drug-trafficking",
]);

export function isTexasAmbiguousDelivery(charge: { id?: string; name: string; code?: string }, jurisdiction?: string) {
  if (charge.id) return texasHeldDeliveryIds.has(charge.id);
  return /^(TX|Texas)$/i.test(jurisdiction ?? "") &&
    (/^(?:(?:Tex\.\s*)?Health\s*&\s*Safety Code\s*)?(?:§\s*)?481\.(?:1123?|113)(?:$|\()/.test(charge.code?.trim() ?? "") ||
     /^(?:Possession with Intent to Distribute|Distribution of Controlled Substance|Manufacturing Controlled Substance|Drug Trafficking)$/i.test(charge.name.trim()));
}

type TexasSavedSelection = { id?: string; name: string; code?: string; classification?: string };

// The old vehicle identity assigned a felony even when the ordinary Class A branch applied.
export function isTexasAmbiguousVehicleBurglary(charge: TexasSavedSelection, jurisdiction?: string) {
  if (charge.id) return charge.id === "tx-auto-burglary" && charge.classification?.toLowerCase() === "felony";
  return /^(TX|Texas)$/i.test(jurisdiction ?? "") &&
    /^(?:(?:tex\.\s*)?penal code\s*)?(?:§\s*)?30\.04\.?$/i.test(charge.code?.trim() ?? "");
}

export const texasHeldRoadId = "tx-hit-and-run";
export function isTexasAmbiguousCollision(charge: TexasSavedSelection, jurisdiction?: string) {
  if (charge.id) return charge.id === texasHeldRoadId;
  return /^(TX|Texas)$/i.test(jurisdiction ?? "") &&
    (/^(?:(?:Tex\.\s*)?(?:Transp\.|Transportation) Code\s*)?(?:§\s*)?550\.(?:021|022|024)(?:$|\()/.test(charge.code?.trim() ?? "") || /^hit(?:-| )and(?:-| )run$/i.test(charge.name.trim()));
}

export const texasHeldFraudIds = new Set(["tx-identity-theft", "tx-credit-card-fraud", "tx-forgery", "tx-check-fraud"]);
export function isTexasAmbiguousFraud(charge: TexasSavedSelection, jurisdiction?: string) {
  if (charge.id) return texasHeldFraudIds.has(charge.id);
  return /^(TX|Texas)$/i.test(jurisdiction ?? "") &&
    (/^(?:(?:Tex\.\s*)?Penal Code\s*)?(?:§\s*)?32\.(?:21|315|31|41|51)(?:$|\()/.test(charge.code?.trim() ?? "") || /^(?:forgery|identity theft|credit card fraud|check fraud)$/i.test(charge.name.trim()));
}

export const texasHeldOfficerId = "tx-assault-on-peace-officer";
export function isTexasAmbiguousOfficerAssault(charge: TexasSavedSelection, jurisdiction?: string) {
  if (charge.id) return charge.id === texasHeldOfficerId;
  return /^(TX|Texas)$/i.test(jurisdiction ?? "") &&
    (/^(?:(?:Tex\.\s*)?Penal Code\s*)?(?:§\s*)?22\.01\(b(?:-2)?\)(?:$|\(1\))/.test(charge.code?.trim() ?? "") || /^assault (?:on|of) (?:a )?peace officer$/i.test(charge.name.trim()));
}

export const texasHeldThreatId = "tx-terroristic-threat";
export function isTexasAmbiguousThreat(charge: TexasSavedSelection, jurisdiction?: string) {
  if (charge.id) return charge.id === texasHeldThreatId;
  return /^(TX|Texas)$/i.test(jurisdiction ?? "") &&
    (/^(?:(?:Tex\.\s*)?Penal Code\s*)?(?:§\s*)?22\.07(?:$|\()/.test(charge.code?.trim() ?? "") || /^terroristic threat$/i.test(charge.name.trim()));
}

export const texasHeldDisorderlyId = "tx-disorderly-conduct";
export function isTexasAmbiguousDisorderly(charge: TexasSavedSelection, jurisdiction?: string) {
  if (charge.id) return charge.id === texasHeldDisorderlyId;
  return /^(TX|Texas)$/i.test(jurisdiction ?? "") &&
    (/^(?:(?:Tex\.\s*)?Penal Code\s*)?(?:§\s*)?42\.01(?:$|\()/.test(charge.code?.trim() ?? "") || /^disorderly conduct$/i.test(charge.name.trim()));
}

export const texasHeldHinderingId = "tx-accessory-after-the-fact";
export function isTexasAmbiguousHindering(charge: TexasSavedSelection, jurisdiction?: string) {
  if (charge.id) return charge.id === texasHeldHinderingId;
  return /^(TX|Texas)$/i.test(jurisdiction ?? "") &&
    (/^(?:(?:Tex\.\s*)?Penal Code\s*)?(?:§\s*)?38\.05(?:$|\()/.test(charge.code?.trim() ?? "") || /^(?:accessory after the fact|hindering apprehension(?: or prosecution)?)$/i.test(charge.name.trim()));
}

export function needsTexasChargeReselection(charge: TexasSavedSelection, jurisdiction?: string) {
  return isHeldTexasBaseline(charge, jurisdiction) || isTexasAmbiguousHindering(charge, jurisdiction) || isTexasAmbiguousDisorderly(charge, jurisdiction) || isTexasAmbiguousThreat(charge, jurisdiction) || isTexasAmbiguousOfficerAssault(charge, jurisdiction) || isTexasAmbiguousFraud(charge, jurisdiction) || isTexasAmbiguousCollision(charge, jurisdiction) || isTexasAmbiguousDelivery(charge, jurisdiction) || isTexasHeldTheftSelection(charge, jurisdiction) || isTexasHeldCarrySelection(charge, jurisdiction) ||
    isTexasAmbiguousVehicleBurglary(charge, jurisdiction);
}
