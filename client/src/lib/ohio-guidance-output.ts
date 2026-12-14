import type { GuidanceViewModel } from "@shared/guidance-view-model";
import { requiresOhioChargeConfirmation, ohioChargesAreCurrent } from "@shared/ohio-guidance-output";
import { fetchChargeCatalog } from "./charge-catalog";

export * from "@shared/ohio-guidance-output";
type SavedPlan = Pick<GuidanceViewModel, "caseData" | "chargeClassifications">;

export async function canOutputOhioPlan(plan: SavedPlan) {
  if (!requiresOhioChargeConfirmation(plan)) return true;
  const catalog = await fetchChargeCatalog({ jurisdiction: "OH" }).catch(() => null);
  return !!catalog && ohioChargesAreCurrent(plan, new Set(catalog.charges.map(charge => charge.id)));
}
