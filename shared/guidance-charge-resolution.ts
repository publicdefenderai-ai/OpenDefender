import { canOfferCharge } from './guidance-fact-policy';
import { retiredArizonaAssault } from './arizona-assault';
import { normalizeJurisdictionCode } from "./guidance-jurisdiction";
import { isHeldNewYorkPlaceholder } from './new-york-placeholder-hold';
import { needsTexasChargeReselection } from "./texas-reviewed";
import { isReviewedOhioChargeId } from "./ohio-reviewed-identity";
import {
  criminalCharges,
  getVerifiedCitation,
  getChargeById,
  type CriminalCharge,
} from "./criminal-charges";
import { isCaliforniaSelectableId } from "./california-authority";

export type GuidanceChargeClassification = {
  id?: string;
  name: string;
  classification: string;
  categories?: CriminalCharge["categories"];
  code: string;
};

/**
 * Resolve guidance classifications through the canonical charge boundary.
 * Older saved guidance may have no ID, so its legacy code fallback is
 * normalized through getChargeById before it reaches the dashboard.
 */
export function resolveGuidanceCharge(
  classification: GuidanceChargeClassification,
  jurisdiction?: string,
): CriminalCharge | undefined {
  jurisdiction = jurisdiction?.trim();
  if (retiredArizonaAssault.has(classification.id ?? '')) return undefined;
  if (isHeldNewYorkPlaceholder(classification, jurisdiction)) return undefined;
  const state = normalizeJurisdictionCode(jurisdiction ?? "");
  const isNewYork = state === "ny";
  // A conflicting state and ID must not enter another state's fallback.
  if (classification.id && state) {
    const record = getChargeById(classification.id);
    if (record && (!canOfferCharge(record) || normalizeJurisdictionCode(record.jurisdiction) !== state)) return undefined;
  }
  if (classification.id && jurisdiction && isNewYork !== classification.id.startsWith("ny-")) return undefined;
  const isCalifornia = state === "ca" || classification.id?.startsWith("ca-");

  // A code alone may match several statutory branches. Saved Ohio cases
  // require the exact reviewed ID before showing an explanation.
  if (state === "oh" || classification.id?.startsWith("oh-")) {
    return classification.id && isReviewedOhioChargeId(classification.id)
      ? getChargeById(classification.id) : undefined;
  }

  if (needsTexasChargeReselection(classification, jurisdiction)) return undefined;
  if (classification.id) {
    const resolved = getChargeById(classification.id);
    if (isNewYork) return resolved?.jurisdiction === "NY" ? resolved : undefined;
    if (classification.id.startsWith("ny-")) return resolved;
    if (isCalifornia) {
      return resolved && isCaliforniaSelectableId(classification.id) ? resolved : undefined;
    }
    return resolved ?? criminalCharges.find((charge) => charge.id === classification.id);
  }

  // Older ID-less Texas answers can describe different branches under the same section.
  // Keep the ID requirement even for a currently unique §25.02 subdivision.
  // H.B. 2385 changed which subdivision carries the higher grade. A legacy
  // code alone cannot identify the reviewed version or its effective date.
  if (["TX", "TEXAS"].includes(jurisdiction?.toUpperCase() ?? "") && /^(?:16\.01|20\.(?:02|03|04|05|06|07)|29\.04|49\.(?:02|04|045|07|08|09)|21\.(?:11|07|08)|22\.(?:01|011|012|02|021|04|041|05|07|08|09|10|11)|46\.(?:02|04|041|10)|25\.(?:01|02|03|031|04|05|06|07|071|072|08|081|09|10|11)|32\.(?:21|22|23|24|315|31|32|33|34|35|41|42|43|44|441|45|46|47|48|49|50|51|52|53|54|55|56|57|60|61)|15\.(?:01|02|03|031|032)|19\.(?:04|05)|521\.457|504\.945|545\.(?:420|421)|550\.(?:021|022|024|025)|43\.(?:02|021|03|032|04)|33\.07|42\.(?:01|03|12|062|06|0601|07|072|09|091|092)|36\.06|37\.(?:02|03|08|081|082|09|10|101|11|12|13|14)|38\.(?:02|03|04|05|06|07|09|10|11|112|113|114|115|14|15)|28\.(?:02|03|04|07|08|09)|30\.(?:02|03|04|05|06|07)|31\.(?:03|04|05|07|11|12|13|14|15|16|17|18|19|20|21|22|23)|483\.041|485\.(?:031|033)|481\.(?:133|115|1161?|117|121))(?:$|\()/.test(classification.code)) return undefined;

  // Count held records before filtering. Neither a different state's code
  // nor the first of several branches identifies the saved choice.
  if (!classification.code?.trim()) return undefined;
  const matches = criminalCharges.filter(charge =>
    charge.code === classification.code && (!state || charge.jurisdiction.toLowerCase() === state)
  );
  if (matches.length !== 1 || !canOfferCharge(matches[0]) || matches[0].jurisdiction === "OH") return undefined;
  // Without a saved state, even a single catalog match may be one of
  // several Texas grading branches. Apply the same section guard.
  if (!state && matches[0].jurisdiction === "TX") return resolveGuidanceCharge(classification, "TX");
  return getChargeById(matches[0].id);
}

/** Rebuild the reader label from the same resolved identity as the citation.
 * Saved names and maximum counting tiers cannot override current alternatives. */
export function guidanceChargeLabel(saved: GuidanceChargeClassification, row?: CriminalCharge) {
  return {
    name: row?.name ?? saved.name,
    grades: row ? (row.categories?.length ? row.categories : [row.category])
      : [],
  };
}

// A full legacy citation can be displayed outside NY without using it to
// infer a current charge identity or a filing grade.
export function guidanceExportCitation(saved: GuidanceChargeClassification & {verifiedCitation?:string|null},
    current: CriminalCharge | undefined, isNewYork: boolean) {
  if (isNewYork || saved.id) return current ? getVerifiedCitation(current) : null;
  const savedFullCitation = saved.verifiedCitation === saved.code && saved.code?.includes('§');
  if (!current && saved.code && !savedFullCitation) return null;
  return saved.verifiedCitation ?? (current ? getVerifiedCitation(current) : null);
}

export function guidanceGradeText(grades: string[], language: string) {
  const labels: Record<string, string> = language.startsWith('zh')
    ? { felony: '重罪', misdemeanor: '轻罪', infraction: '违章', violation: '违法行为' }
    : language.startsWith('es')
      ? { felony: 'Delito Grave', misdemeanor: 'Delito Menor', infraction: 'Infracción', violation: 'Infracción' }
      : { felony: 'Felony', misdemeanor: 'Misdemeanor', infraction: 'Infraction', violation: 'Violation' };
  return grades.map(grade => labels[grade] ?? grade).join(' / ');
}
