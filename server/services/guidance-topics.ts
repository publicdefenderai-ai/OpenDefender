import { chargeCategories, getChargeById, type CriminalCharge } from '@shared/criminal-charges';
import { normalizeJurisdictionCode } from '@shared/guidance-jurisdiction';
import { canOfferCharge } from '@shared/guidance-fact-policy';

// Only exact legacy inputs are accepted. Never search prose, names or ID
// fragments for terms like "possession", "armed" or "weapon".
export const legacyTopicLabels = {
  dui: ['dui', 'dui arrest', 'driving under the influence', 'dwi'],
  drug: ['drug possession', 'possession of a controlled substance'],
  weapons: ['unlawful firearm possession', 'armed robbery', 'carrying a concealed weapon', 'carrying a concealed gun', 'possession of a firearm'],
  theft: ['grand theft auto', 'theft', 'grand theft', 'petty theft', 'shoplifting'],
  domestic: ['spousal assault', 'domestic violence'],
  assault: ['assault', 'battery', 'simple assault', 'assault and battery'],
  fraud: ['embezzlement', 'fraud', 'wire fraud', 'mail fraud'],
  burglary: ['breaking and entering', 'burglary', 'residential burglary'],
  traffic: ['reckless driving', 'speeding'],
};
type Topic = keyof typeof legacyTopicLabels;
const aliases = new Map(Object.entries(legacyTopicLabels).flatMap(([topic, labels]) =>
  labels.map(label => [label, topic as Topic] as const)));

const familyIds: Partial<Record<Topic, Set<string>>> = {
  drug: new Set([...chargeCategories['Drug Offenses'], ...chargeCategories['Drug Crimes']]),
  weapons: new Set(chargeCategories['Weapons Crimes']),
  burglary: new Set(chargeCategories['Burglary Crimes']),
  fraud: new Set(chargeCategories['Fraud Crimes']),
  theft: new Set(chargeCategories['Theft Crimes']),
};

// Stable catalog subfamilies not uniformly indexed by the navigation groups.
// Anchor both ends of shared suffixes. A new statute does not inherit a topic
// merely because its label compares it to an offense in that family.
const exactIds: Record<Topic, readonly string[]> = {
  weapons: [
    'ca-grand-theft-firearm-487-d2', 'ca-assault-with-deadly-weapon',
    'fl-fs-812-13-2-b-robbery', 'fl-fs-812-131-2-a-robbery',
    'fl-fs-812-135-2-a-robbery', 'fl-fs-812-135-2-b-robbery',
    'fl-fs-812-014-2-c-5-theft', 'fl-fs-812-014-2-g-theft',
    'fl-fs-790-23-felons-and-delinquents-possession-of-firearms-ammunition-or-electric-weapons-or-devices-unlawful',
    'fl-fs-790-221-possession-of-short-barreled-rifle-short-barreled-shotgun-or-machine-gun-penalty',
  ],
  drug: ['ca-hsc-11377-a'],
  assault: ['fl-fs-784-011-assault', 'fl-fs-784-03-battery', 'az-assault-misdemeanor'],
  theft: ['ca-petty-theft'],
  dui: ['ca-dui-23152-a', 'ca-dui-23152-b', 'fl-fs-316-193-1-driving-under-the-influence'],
  domestic: [], fraud: [], burglary: [], traffic: [],
};
const overrides = new Map(Object.entries(exactIds).flatMap(([topic, ids]) =>
  ids.map(id => [id, topic as Topic] as const)));

export function chargeTopic(charge: Pick<CriminalCharge, 'id' | 'jurisdiction' | 'code'>): Topic | 'default' {
  const { id, jurisdiction, code } = charge;
  const explicit = overrides.get(id);
  if (explicit) return explicit;
  if (jurisdiction === 'FL' && id.startsWith('fl-fs-')) {
    if (/^893\.(?:13|135|147)\(/.test(code)) return 'drug';
    if (/^812\.014\(/.test(code)) return 'theft';
    if (/^316\.193\(/.test(code)) return 'dui';
    if (/^784\.(?:011|021|03|041|045|08)\(/.test(code)) return 'assault';
  }
  if (/^[a-z]{2}-domestic-violence(?:-assault)?$/.test(id)) return 'domestic';
  if (/^[a-z]{2}-(?:dui|dwi)(?:-first-offense|-second-offense|-third-offense|-manslaughter)?$/.test(id)) return 'dui';
  if (/^[a-z]{2}-(?:reckless-driving|hit-and-run|driving-without-license|speeding)$/.test(id)) return 'traffic';
  if (/^[a-z]{2}-(?:assault-with-deadly-weapon|felon-in-possession-of-firearm)$/.test(id)) return 'weapons';
  if (/^[a-z]{2}-(?:aggravated-assault|simple-assault|assault-on-peace-officer|assault-in-the-(?:first|second|third)-degree|battery)$/.test(id)) return 'assault';
  for (const [topic, ids] of Object.entries(familyIds)) {
    if (ids.has(id)) return topic as Topic;
  }
  return 'default';
}

export function selectedTopics(ids: readonly string[], jurisdiction: string) {
  const state = normalizeJurisdictionCode(jurisdiction);
  return new Set(ids.map(id => {
    if (typeof id !== 'string') return 'default';
    const charge = getChargeById(id);
    if (!charge) return aliases.get(id.toLowerCase().trim()) ?? 'default';
    if (!canOfferCharge(charge) || normalizeJurisdictionCode(charge.jurisdiction) !== state) return 'default';
    return chargeTopic(charge);
  }));
}

// Restrict unsupported case allegations, without suppressing general rights,
// questions about a court order, or an unrelated health resource.
const drugClaim = /\b(?:federal drug convictions?|drug (?:offenses?|convictions?) (?:can|may|will)|in drug cases|drug court eligibility)\b|condenas? (?:federales? )?por drogas|毒品犯罪定罪|\b(?:your|this|the) (?:alleged )?(?:drug (?:case|charges?|offen[cs]e)|(?:charge|case|offen[cs]e) (?:involves|alleges|concerns) (?:illegal )?(?:drugs?|controlled substances?))\b|\b(?:you (?:possessed|sold|distributed)|charged with (?:possessing|selling)) (?:illegal )?drugs?\b|(?:cargo|acusación|caso) (?:implica |involucra |por |de )(?:tráfico de |posesión de )?drogas|(?:指控|案件).{0,8}(?:毒品|受控物质)|您.{0,4}(?:持有|贩卖)毒品/iu;
const weaponClaim = /\b(?:firearm permits and licenses|in weapons cases)\b|\b(?:you|the accused|the defendant) (?:allegedly )?(?:were armed|carried|used|possessed|had|fired|brandished) (?:a |an |the )?(?:deadly |loaded )?(?:weapon|firearm|gun)\b|\b(?:your|this|the) (?:firearm|weapons?|gun) (?:case|charges?|offen[cs]e)\b|(?:portaba|llevaba|usó|utilizó|poseía) (?:un |una |el )?arma|(?:携带|使用|持有).{0,4}(?:枪支|枪械|武器)/iu;
// The old and current questionnaire values describe present custody only.
const unsupportedHistory = /\b(?:you (?:have (?:not )?been|were(?: not)?|were never|have never been) arrested|you (?:have been|were) released|since your release|you are (?:currently )?in (?:custody|jail))\b|(?:usted )?(?:fue|ha sido|no ha sido) (?:arrestad[oa]|detenid[oa]|puest[oa] en libertad)|您(?:已获释|已被捕|曾被捕|尚未被捕|没有被捕|未被逮捕|目前被拘留)/iu;
const aidLoss = /\b(?:automatically (?:lose|end|loses|ends)|disqualifies you from|ineligible for) (?:eligibility for )?(?:federal )?student aid\b|pierde automáticamente (?:la )?ayuda (?:federal )?estudiantil|自动失去联邦学生资助/iu;
export function unsupportedTopic(text: string, topics: ReturnType<typeof selectedTopics>, custody?: string) {
  text = text.replace(/[*_]/g, '');
  if (['notArrested', 'notInCustody', 'no'].includes(custody ?? '') && unsupportedHistory.test(text)) return true;
  if (aidLoss.test(text) && !/does not automatically|no pierde automáticamente|不会自动/iu.test(text)) return true;
  return (!topics.has('drug') && drugClaim.test(text)) || (!topics.has('weapons') && weaponClaim.test(text));
}
