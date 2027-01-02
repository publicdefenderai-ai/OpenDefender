// A follow-up is meaningful only while its parent concern remains selected.
// Legacy requests may have no selection field at all.
export function currentUrgency<T>(levels: Record<string, T>, concerns: readonly string[]) {
  const selected = new Set(concerns);
  return Object.fromEntries(Object.entries(levels).filter(([key]) =>
    key === 'dependents'
      ? selected.has('familyCare') || selected.has('childcare')
      : selected.has(key) && ['housing', 'employment', 'immigration'].includes(key)
  ));
}
