// Defense in depth for unstructured provider text. Source-backed fields are
// inserted separately, after filtering. Do not apply these to statutes or
// reviewed catalog text (e.g. amounts defining a theft allegation).
const duration = /\b(?:a|half a|half an|an)\s{1,12}(?:hour|day|week|month|year)\b|半(?:年|个月|天)|(?:\d{1,12}(?:[.,]\d{1,4})?|medio|media|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|thirteen|fourteen|fifteen|sixteen|seventeen|eighteen|nineteen|twenty|thirty|forty|fifty|sixty|ninety|hundred|un[oa]?|dos|tres|cuatro|cinco|seis|siete|ocho|nueve|diez|quince|veinte|treinta|sesenta|noventa|[零一二三四五六七八九十百千万两]{1,12})[\s–-]{0,12}(?:(?:business|calendar|court|judicial)\s{1,12})?(?:hours?|hrs?|days?|weeks?|months?|years?|yrs?|horas?|días?|semanas?|mes(?:es)?|años?)\b|[0-9零一二三四五六七八九十百千万两]{1,12}(?:个)?(?:小时|工作日|日内|天|周|月|年)/iu;
const punishment = /sentenc|penalt|punish|pris[oó]|jail|imprison|custodial term|incarcerat|probation|behind bars|faces?\b|carries|punishable|condena|pena\b|prisi[oó]n|cárcel|reclusión|libertad condicional|监禁|徒刑|刑期|量刑|最高|最低|缓刑|可判|判处|坐牢/i;
// A nearby telephone number, age or ordinary Chinese numeral is not an amount.
const money = /[$€£¥]\s{0,12}\d|\d[\d.,]{0,22}\s{0,12}(?:dollars?|USD|dólares|美元|元)|[零一二三四五六七八九十百千万两]{1,12}(?:美元|元)|\b(?:hundred|thousand|mil|[a-záéíóú]+cientos) (?:dollars?|dólares)\b/iu;
const fineAmount = /\b(?:fines?|monetary penalty|multa[s]?)\s{0,12}(?:(?:of|up to|is|de|hasta|por|es de|de hasta)\s{1,12})?[:=]?\s{0,12}\d|\b\d[\d.,]{0,22}\s{1,12}(?:fine|de multa)\b|(?:罚款|罚金)(?:金额|最高|为|可达|达|至|是|人民币|约|上限为|[:：\s]){0,12}(?:\d|[零一二三四五六七八九十两]+[百千万])/iu;
const procedural = /deadline|arraign|appearance|hearings?|court|filing|filed?|trial|disclos|discover|notice|appeal|bail|arrest|custody|release|detain|deadline|report(?:ing)?|indict|motion|plazo|audiencia|comparec|lectura de cargos|juicio|apelaci|detenci|arresto|tribunal|出庭|提审|听证|期限|审判|羁押|拘留|法院|保释|逮捕|开庭|报到|上诉/i;

export function hasSentencingClaim(text: string) {
  for (const match of text.matchAll(new RegExp(duration.source, 'giu'))) {
    const left = text.slice(Math.max(0, match.index! - 48), match.index);
    const right = text.slice(match.index! + match[0].length,match.index! + match[0].length + 40);
    if (/^\s*(?:old\b|of age\b|de edad\b|岁)/iu.test(right) || /\b(?:under|age|aged|younger than|menor de)\s*$/iu.test(left)) continue;
    if (punishment.test(left) || /^(?:\s*(?:in|of|de|en|刑|的)\s*)?(?:\s*(?:prison|jail|custody|incarceration|imprisonment|probation|sentence|prisión|cárcel|reclusión|libertad condicional|监禁|徒刑|刑期|缓刑))/iu.test(right)) return true;
  }
  return /\b(?:cien|ciento|quinientos|[a-záéíóú]{2,12}cientos)\s+dólares\b/iu.test(text) ||
    /\bmil\s+(?:(?:cien|[a-záéíóú]{2,12}cientos|quinientos)\s+)?dólares\b/iu.test(text) ||
    fineAmount.test(text) ||
    /(?:penalt|sentenc|punish|multa|pena |罚款|刑罚).{0,50}(?:[$€£¥]\s{0,12}\d|\d+\s{0,12}(?:dollars?|USD|dólares|美元))/i.test(text) ||
    (/(?:\bfines?\b|monetary penalt|multas?|罚款|罚金)/i.test(text) && money.test(text)) ||
    /life (?:in prison|imprisonment|sentence)|death penalty|cadena perpetua|无期徒刑|死刑/i.test(text);
}

export function hasProceduralClock(text: string, timingField = false) {
  const dated = /\b(?:tomorrow|mañana)\b|明天|\b\d{4}-\d{2}-\d{2}\b|\b\d{1,2}\/\d{1,2}\/\d{2,4}\b/i.test(text);
  if (timingField) return dated || duration.test(text);
  const context = procedural.test(text);
  if (dated && context) return true;
  // Require timing language local to this duration, not merely a reference
  // to court somewhere in a sentence about age or documentary history.
  for (const match of text.matchAll(new RegExp(duration.source, 'giu'))) {
    const left = text.slice(Math.max(0,match.index! - 96), match.index).trimEnd();
    const end = match.index! + match[0].length;
    const right = text.slice(end, end + 96).trimStart();
    if (/^(?:of (?:steady |continuous |prior )?(?:work|employment|job|experience)|de (?:empleo|trabajo|experiencia)|hace\b|前(?:被|曾|已|在|发生))|^ago\b/iu.test(right) || /\bhace$/iu.test(left)) continue;
    if (/\b(?:un plazo de|dentro de (?:los|las)|allow|within)$/iu.test(left) ||
        /^(?:later\b|out\b|(?:appeal|filing|notice|response) (?:window|period|deadline)|之?内)/iu.test(right)) return true;
    if (!context) continue;
    if (/^(?:old\b|of age\b|of (?:pay|bank|wage)|de (?:edad|recibos|nómina)|ago\b|a day\b)/i.test(right)) continue;
    if (/(?:\b(?:within|in|after|before|by|due|lasts?|takes?|have|has|deadline|plazo|en|dentro de|antes de|después de|tiene|hay)|(?:必须|应|在|限))[:\s]*$/iu.test(left) ||
        /^(?:[-– ]?(?:deadline|window|limit|notice|rule|period|plazo)|after\b|before\b|from\b|内|后|前|之内)/iu.test(right) ||
        match[0].endsWith('日内')) return true;
  }
  return false;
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

// An offense classification needs an assertion. Generic discussion of other
// cases, release violations and counsel experience is not a filing decision.
const assertedGrades = [
  ['felony', 'felony', 'delito (?:grave|mayor)', '重罪'],
  ['misdemeanor', 'misdemeanou?r', 'delito (?:menor|leve)', '[轻輕]罪'],
  ['infraction', 'infraction', 'infracci[oó]n(?! de )', '违章|违规|違規'],
].map(([grade,en,es,zh]) => ({
  grade,
  assertion: new RegExp([
    '(?:^|\\b(?:is|are|as|faces?|facing|charged with|convicted of|carry|carries|constitutes|for))\\s*(?:always |only |usually |a |an |the ){0,3}'+en+'\\b',
    '\\b'+en+' (?:charge|classification|offen[cs]e|conviction|case)\\b',
    '(?:^|\\b(?:es|son|como|por|se trata de|constituye))\\s*(?:siempre |un |una |el |la ){0,3}'+es+'\\b',
    '(?:^|属于|属於|構成|构成|判为|指控|认定为|以|是|为|按)(?:一项|一種|一种|一个)?(?:'+zh+')(?!责|責)',
    '(?:'+zh+')指控',
  ].join('|'), 'iu'),
}));

export function hasUnsupportedGrade(text: string, confirmed?: string) {
  const clean = text.normalize('NFKC').replace(/[*_~\u200b-\u200d]/gu, '').replace(/\s+/gu, ' ').trim();
  return assertedGrades.some(({grade, assertion}) => grade !== confirmed && assertion.test(clean));
}
