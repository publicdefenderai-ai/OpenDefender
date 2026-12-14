import { isHeldNewYorkPlaceholder } from './new-york-placeholder-hold';
import { needsTexasChargeReselection } from "./texas-reviewed";
import { isReviewedOhioChargeId } from "./ohio-reviewed-identity";
import {
  criminalCharges,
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
  if (isHeldNewYorkPlaceholder(classification, jurisdiction)) return undefined;
  const isNewYork = ["NY", "NEW YORK"].includes(jurisdiction?.trim().toUpperCase() ?? "");
  // A conflicting state and ID must not enter another state's fallback.
  if (classification.id && jurisdiction?.trim() && isNewYork !== classification.id.startsWith("ny-")) return undefined;
  const isCalifornia = jurisdiction?.toUpperCase() === "CA" || classification.id?.startsWith("ca-");

  // A code alone may match several statutory branches. Saved Ohio cases
  // require the exact reviewed ID before showing an explanation.
  if (["OH", "OHIO"].includes(jurisdiction?.toUpperCase() ?? "") || classification.id?.startsWith("oh-")) {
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
  if (["TX", "TEXAS"].includes(jurisdiction?.toUpperCase() ?? "") && /^(?:16\.01|20\.(?:02|03|04|05|06|07)|29\.04|49\.(?:02|04|045|07|08|09)|21\.(?:11|07|08)|22\.(?:01|011|012|02|021|04|041|05|07|11)|46\.(?:02|04|041|10)|25\.(?:07|071|072|11)|32\.(?:21|22|23|24|315|31|32|33|34|35|41|42|43|44|45|46|47|48|49|50|51|52|53|54|55|56|57)|15\.(?:01|02|03|031|032)|19\.(?:04|05)|521\.457|504\.945|545\.(?:420|421)|550\.(?:021|022|024|025)|43\.(?:02|021|03|032|04)|33\.07|42\.(?:01|03|12|062|06|0601|07|072|09|091|092)|36\.06|37\.(?:02|03|08|081|082|09|10|101|11|12|13|14)|38\.(?:02|03|04|05|06|07|09|10|11|112|113|114|115|14|15)|28\.(?:02|03|04|07|08|09)|30\.(?:02|03|04|05)|31\.(?:03|04|07|11|15|16|20)|483\.041|485\.(?:031|033)|481\.(?:133|115|1161?|117|121))(?:$|\()/.test(classification.code)) return undefined;

  if (isNewYork) {
    // A code shared by multiple records cannot identify a saved choice.
    const matches = criminalCharges.filter(charge =>
      charge.jurisdiction === "NY" && charge.code === classification.code
    );
    return matches.length === 1 ? getChargeById(matches[0].id) : undefined;
  }

  // A missing jurisdiction cannot disambiguate NY branches or a code
  // shared across states. Count held records too, before any filtering.
  if (!jurisdiction?.trim()) {
    const matches = criminalCharges.filter(charge => charge.code === classification.code);
    if (matches.some(charge => charge.jurisdiction === "NY")) {
      return matches.length === 1 ? getChargeById(matches[0].id) : undefined;
    }
  }
  const legacyCharge = criminalCharges.find((charge) => charge.code === classification.code);
  if (!legacyCharge || legacyCharge.jurisdiction === "OH") return undefined;

  const resolved = getChargeById(legacyCharge.id);
  if (legacyCharge.jurisdiction === "NY") return undefined;
  if (isCalifornia || legacyCharge.id.startsWith("ca-")) {
    return resolved && isCaliforniaSelectableId(legacyCharge.id) ? resolved : undefined;
  }
  return resolved ?? legacyCharge;
}