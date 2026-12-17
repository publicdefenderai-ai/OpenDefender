// Defense in depth for unstructured provider text. Source-backed fields are
// inserted separately, after filtering. Do not apply these to statutes or
// reviewed catalog text (e.g. amounts defining a theft allegation).
const duration = /(?:\d+(?:[.,]\d+)?|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|thirteen|fourteen|fifteen|sixteen|seventeen|eighteen|nineteen|twenty|thirty|forty|fifty|sixty|ninety|hundred|un[oa]?|dos|tres|cuatro|cinco|seis|siete|ocho|nueve|diez|quince|veinte|treinta|sesenta|noventa|[零一二三四五六七八九十百千万两]+)[\s–-]*(?:(?:business|calendar|court|judicial)\s+)?(?:hours?|hrs?|days?|weeks?|months?|years?|yrs?|horas?|días?|semanas?|mes(?:es)?|años?)\b|[0-9零一二三四五六七八九十百千万两]+(?:个)?(?:小时|工作日|日内|天|周|月|年)/iu;
const punishment = /sentenc|penalt|punish|pris[oó]|jail|imprison|custodial term|incarcerat|probation|behind bars|maximum|minimum|faces?\b|carries|punishable|up to|condena|pena\b|prisi[oó]n|cárcel|reclusión|máxim|hasta|libertad condicional|监禁|徒刑|刑期|量刑|最高|最低|缓刑|可判|判处|坐牢/i;
const monetary = /(?:[$€£¥]\s*\d|\d[\d.,]*\s*(?:dollars?|USD|dólares|美元|元)|\d[\d.,]*|hundred|thousand|mil\b|[一二三四五六七八九十百千万])/i;
const procedural = /deadline|arraign|appearance|hearings?|court|filing|filed?|trial|disclos|discover|notice|appeal|bail|arrest|custody|release|detain|deadline|report(?:ing)?|indict|motion|plazo|audiencia|comparec|lectura de cargos|juicio|apelaci|detenci|arresto|tribunal|出庭|提审|听证|期限|审判|羁押|拘留|法院|保释|逮捕|开庭|报到|上诉/i;

export function hasSentencingClaim(text: string) {
  return (duration.test(text) && punishment.test(text)) ||
    /(?:penalt|sentenc|punish|multa|pena |罚款|刑罚).{0,50}(?:[$€£¥]\s*\d|\d+\s*(?:dollars?|USD|dólares|美元))/i.test(text) ||
    (/(?:\bfines?\b|monetary penalt|multas?|罚款|罚金)/i.test(text) && monetary.test(text)) ||
    /life (?:in prison|imprisonment|sentence)|death penalty|cadena perpetua|无期徒刑|死刑/i.test(text);
}

export function hasProceduralClock(text: string, timingField = false) {
  const clock = duration.test(text) || /\b(?:tomorrow|mañana)\b|明天|\b\d{4}-\d{2}-\d{2}\b|\b\d{1,2}\/\d{1,2}\/\d{2,4}\b/i.test(text);
  return clock && (timingField || procedural.test(text));
}

// A heading sourced from the catalog is separate from provider prose.
// Never use a maximum/counting tier to disambiguate alternatives or to
// assign a grade to one of several selected charges.
type GradedCharge = { category: string; categories?: readonly string[] };
export function soleGuidanceGrade(charges: readonly GradedCharge[]) {
  if (charges.length !== 1) return undefined;
  const { categories, category } = charges[0];
  return categories?.length ? (categories.length === 1 ? categories[0] : undefined) : category;
}

const gradeNames = [
  ['felony', /\bfelon(?:y|ies)\b|\bdelitos? (?:graves?|mayores?)\b|\bdelito mayor\b|重罪/iu],
  ['misdemeanor', /\bmisdemeanou?rs?\b|\bdelitos? (?:menor(?:es)?|leves?)\b|轻罪|輕罪/iu],
  ['infraction', /\binfractions?\b|\binfracci[oó]n(?:es)?\b|违章|违规|違規/iu],
] as const;

export function hasUnsupportedGrade(text: string, confirmed?: string) {
  const clean = text.normalize('NFKC').replace(/[*_`\u200b-\u200d]/gu, '').replace(/\s+/gu, ' ');
  return gradeNames.some(([grade, pattern]) => grade !== confirmed && pattern.test(clean));
}
