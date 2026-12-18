import type { GuidanceViewModel } from './guidance-view-model';

type SavedPlan = Pick<GuidanceViewModel, 'caseData' | 'chargeClassifications'>;

export function selectionMatches(plan: SavedPlan) {
  // When the saved selection is present, every entry must be accounted for by a verified classification.
  const selected = plan.caseData.charges.trim();
  if (!selected) return true;
  // Old sessions serialize IDs and display names in a comma-separated string.
  // A comma is a separator only after an entire verified ID or name matches.
  const choices = new Set(plan.chargeClassifications.flatMap(charge => [charge.id, charge.name]));
  const starts = new Set([0]);
  for (const start of starts) {
    for (const choice of choices) {
      if (!choice || !selected.startsWith(choice, start)) continue;
      let end = start + choice.length;
      while (end < selected.length && /\s/.test(selected[end])) end++;
      if (end === selected.length) return true;
      if (selected[end] !== ",") continue;
      let next = end + 1;
      while (next < selected.length && /\s/.test(selected[next])) next++;
      if (next < selected.length) starts.add(next);
    }
  }
  return false;
}
