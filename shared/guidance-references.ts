// Housing program names are not legal citations.
export function withoutHousingProgram(text: string) {
  return text.replace(/\bsection\s+8(?=[ -]+(?:housing|rental|voucher|assistance|rent)\b)|\b(?:vivienda|vales?|programa|alquiler) (?:de (?:la )?)?(?:sección|section) 8\b|第8节住房/giu, '');
}
