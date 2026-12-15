import familyPlacement from "../../scripts/data-review/output/texas-family-placement-evidence.json";
import familyRelationships from "../../scripts/data-review/output/texas-family-relationships-evidence.json";
import familyDuty from "../../scripts/data-review/output/texas-family-duty-evidence.json";
import fraudRecruitment from "../../scripts/data-review/output/texas-fraud-recruitment-evidence.json";
import publicDanger from "../../scripts/data-review/output/texas-public-danger-evidence.json";
import stashHouse from "../../scripts/data-review/output/texas-stash-house-evidence.json";
import smuggling from "../../scripts/data-review/output/texas-smuggling-evidence.json";
import kidnapping from "../../scripts/data-review/output/texas-kidnapping-evidence.json";
import perjury from "../../scripts/data-review/output/texas-perjury-evidence.json";
import publicIdentity from "../../scripts/data-review/output/texas-public-identity-evidence.json";
import minorSolicitation from "../../scripts/data-review/output/texas-minor-solicitation-evidence.json";
import preparatoryOffenses from "../../scripts/data-review/output/texas-preparatory-offenses-evidence.json";
import homicideReplacements from "../../scripts/data-review/output/texas-homicide-replacements-evidence.json";
import credentialFraud from "../../scripts/data-review/output/texas-credential-fraud-evidence.json";
import counterfeitObjects from "../../scripts/data-review/output/texas-counterfeit-objects-evidence.json";
import fraudInstruments from "../../scripts/data-review/output/texas-fraud-instruments-evidence.json";
import creditContests from "../../scripts/data-review/output/texas-credit-contests-evidence.json";
import securedTransactions from "../../scripts/data-review/output/texas-secured-transactions-evidence.json";
import checksBusiness from "../../scripts/data-review/output/texas-checks-business-evidence.json";
import fiduciaryProperty from "../../scripts/data-review/output/texas-fiduciary-property-evidence.json";
import mediaPhishing from "../../scripts/data-review/output/texas-media-phishing-evidence.json";
import realProperty from "../../scripts/data-review/output/texas-real-property-evidence.json";
import giftCard from "../../scripts/data-review/output/texas-gift-card-evidence.json";
import documentWriting from "../../scripts/data-review/output/texas-document-writing-evidence.json";
import vulnerableFinancial from "../../scripts/data-review/output/texas-vulnerable-financial-evidence.json";
import commitmentCustody from "../../scripts/data-review/output/texas-commitment-custody-evidence.json";
import escapeCustody from "../../scripts/data-review/output/texas-escape-custody-evidence.json";
import organizedRetail from "../../scripts/data-review/output/texas-organized-retail-evidence.json";
import theftInstruments from "../../scripts/data-review/output/texas-theft-instruments-evidence.json";
import railroadInterference from "../../scripts/data-review/output/texas-railroad-interference-evidence.json";
import propertyInterference from "../../scripts/data-review/output/texas-property-interference-evidence.json";
import arsonDamage from "../../scripts/data-review/output/texas-arson-damage-evidence.json";
import drugTestInhalants from "../../scripts/data-review/output/texas-drug-test-inhalants-evidence.json";
import orderFollowups from "../../scripts/data-review/output/texas-protective-order-followups-evidence.json";
import mailIdentity from "../../scripts/data-review/output/texas-mail-identity-evidence.json";
import supervisionObstruction from "../../scripts/data-review/output/texas-supervision-obstruction-evidence.json";
import roadwayDuties from "../../scripts/data-review/output/texas-roadway-duties-evidence.json";
import serviceForgery from "../../scripts/data-review/output/texas-service-forgery-evidence.json";
import disorderlyClassC from "../../scripts/data-review/output/texas-disorderly-class-c-evidence.json";
import deadlyFluid from "../../scripts/data-review/output/texas-deadly-fluid-evidence.json";
import recordsBail from "../../scripts/data-review/output/texas-records-bail-evidence.json";
import publicPeace from "../../scripts/data-review/output/texas-public-peace-evidence.json";
import commerce from "../../scripts/data-review/output/texas-sexual-commerce-evidence.json";
import indecentContact from "../../scripts/data-review/output/texas-indecent-contact-evidence.json";
import protectiveFirearms from "../../scripts/data-review/output/texas-protective-firearms-evidence.json";
import animals from "../../scripts/data-review/output/texas-animal-cruelty-evidence.json";
import communications from "../../scripts/data-review/output/texas-communications-evidence.json";
import childSexual from "../../scripts/data-review/output/texas-child-sexual-evidence.json";
import intoxicationHarm from "../../scripts/data-review/output/texas-intoxication-harm-evidence.json";
import prohibited from "../../scripts/data-review/output/texas-prohibited-possession-evidence.json";
import threats from "../../scripts/data-review/output/texas-threats-alerts-evidence.json";
import robbery from "../../scripts/data-review/output/texas-robbery-restraint-evidence.json";
import protectedAssault from "../../scripts/data-review/output/texas-protected-assault-evidence.json";
import fraud from "../../scripts/data-review/output/texas-card-identity-fraud-evidence.json";
import road from "../../scripts/data-review/output/texas-road-safety-evidence.json";
import justice from "../../scripts/data-review/output/texas-justice-process-evidence.json";
import family from "../../scripts/data-review/output/texas-family-safety-evidence.json";
import delivery from "../../scripts/data-review/output/texas-ranked-delivery-evidence.json";
import weights from "../../scripts/data-review/output/texas-possession-weights-evidence.json";
import burglary from "../../scripts/data-review/output/texas-ranked-burglary-evidence.json";
import loss from "../../scripts/data-review/output/texas-property-loss-evidence.json";
import carry from "../../scripts/data-review/output/texas-carry-branches-evidence.json";
import closeout from "../../scripts/data-review/output/texas-priority-closeout-evidence.json";
import arrest from "../../scripts/data-review/output/texas-ranked-arrest-evidence.json";
import propertyAccess from "../../scripts/data-review/output/texas-property-access-evidence.json";
import theft from "../../scripts/data-review/output/texas-ranked-theft-evidence.json";
import possession from "../../scripts/data-review/output/texas-ranked-possession-evidence.json";
import evidence from "../../scripts/data-review/output/texas-assault-public-intoxication-evidence.json";
import { texasDwiHashes } from "@shared/texas-dwi";
import { TEXAS_DWI_SNAPSHOT_HASHES } from "./texas-dwi-snapshot-hashes";

export const texasReviewedTextHashes: Readonly<Record<string, string>> = {
  "PE:32.56:enactment:2025-89-rs-ch814-sb1281-s3": "4133b92730e6ca5800b46638abbb2a56d134fce0bce28a9de23fc2a952f2f554",
  ...texasDwiHashes, ...Object.fromEntries(Object.entries({ ...evidence, ...possession, ...theft, ...propertyAccess, ...arrest, ...closeout, ...carry, ...loss, ...burglary, ...weights, ...delivery, ...family, ...justice, ...road, ...fraud, ...protectedAssault, ...robbery, ...threats, ...prohibited, ...intoxicationHarm, ...childSexual, ...communications, ...animals, ...protectiveFirearms, ...indecentContact, ...commerce, ...publicPeace, ...recordsBail, ...deadlyFluid, ...disorderlyClassC, ...serviceForgery, ...roadwayDuties, ...supervisionObstruction, ...mailIdentity, ...orderFollowups, ...drugTestInhalants, ...arsonDamage, ...propertyInterference, ...railroadInterference, ...theftInstruments, ...organizedRetail, ...escapeCustody, ...commitmentCustody, ...vulnerableFinancial, ...documentWriting, ...giftCard, ...realProperty, ...mediaPhishing, ...fiduciaryProperty, ...checksBusiness, ...securedTransactions, ...creditContests, ...fraudInstruments, ...counterfeitObjects, ...credentialFraud, ...homicideReplacements, ...preparatoryOffenses, ...minorSolicitation, ...publicIdentity, ...perjury, ...kidnapping, ...smuggling, ...stashHouse, ...publicDanger, ...fraudRecruitment, ...familyDuty, ...familyRelationships, ...familyPlacement }).map(([key, doc]) => [key, doc.textSha256])),
};
export const texasReviewedSnapshotHashes: Readonly<Record<string, string>> = {
  "tx:PE:32.56:enactment:2025-89-rs-ch814-sb1281-s3": "d6e05cfdca387229d80ea2fa4a78778874020ec91e30be4705689cc36470d9be",
  ...TEXAS_DWI_SNAPSHOT_HASHES, ...Object.fromEntries(Object.entries({ ...evidence, ...possession, ...theft, ...propertyAccess, ...arrest, ...closeout, ...carry, ...loss, ...burglary, ...weights, ...delivery, ...family, ...justice, ...road, ...fraud, ...protectedAssault, ...robbery, ...threats, ...prohibited, ...intoxicationHarm, ...childSexual, ...communications, ...animals, ...protectiveFirearms, ...indecentContact, ...commerce, ...publicPeace, ...recordsBail, ...deadlyFluid, ...disorderlyClassC, ...serviceForgery, ...roadwayDuties, ...supervisionObstruction, ...mailIdentity, ...orderFollowups, ...drugTestInhalants, ...arsonDamage, ...propertyInterference, ...railroadInterference, ...theftInstruments, ...organizedRetail, ...escapeCustody, ...commitmentCustody, ...vulnerableFinancial, ...documentWriting, ...giftCard, ...realProperty, ...mediaPhishing, ...fiduciaryProperty, ...checksBusiness, ...securedTransactions, ...creditContests, ...fraudInstruments, ...counterfeitObjects, ...credentialFraud, ...homicideReplacements, ...preparatoryOffenses, ...minorSolicitation, ...publicIdentity, ...perjury, ...kidnapping, ...smuggling, ...stashHouse, ...publicDanger, ...fraudRecruitment, ...familyDuty, ...familyRelationships, ...familyPlacement }).map(([key, doc]) => [/^USC(?:10|36|38|47):/.test(key) ? `tx:incorporated:${key}` : `tx:${key}`, doc.snapshotHash])),
};
