// Housing program names are not legal citations.
export function withoutHousingProgram(text: string) {
  return text.replace(/\bsection\s+8(?=[ -]+(?:benefits?|housing|rental|vouchers?|assistance|rent)\b)|\bsection\s+504(?=[ -]+(?:plans?|accommodations?)\b)|\b(?:vivienda|vales?|programa|alquiler|beneficios?) (?:de (?:la )?)?(?:sección|section) 8\b|第8节住房/giu, '');
}

// A verified parent is a navigation target. It cannot authenticate a child
// subsection or turn an unreviewed sibling into an exact citation.
export function referenceMatch(reference: string, stored: string, allowShort: boolean) {
  const key = (s:string) => s.toLowerCase().replace(/\bcalifornia\b/g,'cal')
    .replace(/\bflorida\b/g,'fla').replace(/\btexas\b/g,'tex').replace(/\bnew york\b/g,'ny')
    .replace(/\b(section|sección)\b/g,'§').replace(/§+/g,'§')
    .replace(/\.(?!\d)|\s+/g,'').replace(/^(\d+usc)§?/,'$1§');
  const requested=key(reference), known=key(stored);
  if (!requested || !known) return 'none';
  const short = requested.startsWith('§');
  if (short && (!allowShort || /usc§?\d/.test(known))) return 'none';
  const local = allowShort && requested.startsWith('penalcode') && known.startsWith('calpenalcode');
  const target = local ? known.slice(3) : short && known.includes('§') ? known.slice(known.indexOf('§')) : known;
  if (target===requested) return 'exact';
  if (target.startsWith(requested+'(')) return 'parent';
  if (requested.startsWith(target+'(')) return 'child';
  return 'none';
}
