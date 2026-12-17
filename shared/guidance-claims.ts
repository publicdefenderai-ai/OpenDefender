// Defense in depth for unstructured provider text. Source-backed fields are
// inserted separately, after filtering. Do not apply these to statutes or
// reviewed catalog text (e.g. amounts defining a theft allegation).
const duration = /\b(?:a|half a|half an|an)\s+(?:hour|day|week|month|year)\b|半(?:年|个月|天)|(?:\d+(?:[.,]\d+)?|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|thirteen|fourteen|fifteen|sixteen|seventeen|eighteen|nineteen|twenty|thirty|forty|fifty|sixty|ninety|hundred|un[oa]?|dos|tres|cuatro|cinco|seis|siete|ocho|nueve|diez|quince|veinte|treinta|sesenta|noventa|[零一二三四五六七八九十百千万两]+)[\s–-]*(?:(?:business|calendar|court|judicial)\s+)?(?:hours?|hrs?|days?|weeks?|months?|years?|yrs?|horas?|días?|semanas?|mes(?:es)?|años?)\b|[0-9零一二三四五六七八九十百千万两]+(?:个)?(?:小时|工作日|日内|天|周|月|年)/iu;
const punishment = /sentenc|penalt|punish|pris[oó]|jail|imprison|custodial term|incarcerat|probation|behind bars|maximum|minimum|faces?\b|carries|punishable|up to|condena|pena\b|prisi[oó]n|cárcel|reclusión|máxim|hasta|libertad condicional|监禁|徒刑|刑期|量刑|最高|最低|缓刑|可判|判处|坐牢/i;
// A nearby telephone number, age or ordinary Chinese numeral is not an amount.
const money = /[$€£¥]\s*\d|\d[\d.,]*\s*(?:dollars?|USD|dólares|美元|元)|[零一二三四五六七八九十百千万两]+(?:美元|元)|\b(?:hundred|thousand|mil) (?:dollars?|dólares)\b/iu;
const fineAmount = /\b(?:fines?|monetary penalty|multa[s]?)\s*(?:(?:of|up to|is|de|hasta|por|es de|de hasta)\s+)?[:=]?\s*\d|\b\d[\d.,]*\s+(?:fine|de multa)\b|(?:罚款|罚金)(?:金额|最高|为|可达|达|至|是|人民币|约|上限为|[:：\s])*(?:\d|[零一二三四五六七八九十两]+[百千万])/iu;
const procedural = /deadline|arraign|appearance|hearings?|court|filing|filed?|trial|disclos|discover|notice|appeal|bail|arrest|custody|release|detain|deadline|report(?:ing)?|indict|motion|plazo|audiencia|comparec|lectura de cargos|juicio|apelaci|detenci|arresto|tribunal|出庭|提审|听证|期限|审判|羁押|拘留|法院|保释|逮捕|开庭|报到|上诉/i;

export function hasSentencingClaim(text: string) {
  return fineAmount.test(text) || (duration.test(text) && punishment.test(text)) ||
    /(?:penalt|sentenc|punish|multa|pena |罚款|刑罚).{0,50}(?:[$€£¥]\s*\d|\d+\s*(?:dollars?|USD|dólares|美元))/i.test(text) ||
    (/(?:\bfines?\b|monetary penalt|multas?|罚款|罚金)/i.test(text) && money.test(text)) ||
    /life (?:in prison|imprisonment|sentence)|death penalty|cadena perpetua|无期徒刑|死刑/i.test(text);
}

export function hasProceduralClock(text: string, timingField = false) {
  const dated = /\b(?:tomorrow|mañana)\b|明天|\b\d{4}-\d{2}-\d{2}\b|\b\d{1,2}\/\d{1,2}\/\d{2,4}\b/i.test(text);
  if (timingField) return dated || duration.test(text);
  if (!procedural.test(text)) return false;
  if (dated) return true;
  // Require timing language local to this duration, not merely a reference
  // to court somewhere in a sentence about age or documentary history.
  for (const match of text.matchAll(new RegExp(duration.source, 'giu'))) {
    const left = text.slice(0, match.index).trimEnd();
    const right = text.slice(match.index! + match[0].length).trimStart();
    if (/^(?:old\b|of age\b|of (?:pay|bank|wage)|de (?:edad|recibos|nómina)|ago\b|a day\b)/i.test(right)) continue;
    if (/(?:\b(?:within|in|after|before|by|due|lasts?|takes?|have|has|deadline|plazo|en|dentro de|antes de|después de|tiene|hay)|(?:必须|应|在|限))[:\s]*$/iu.test(left) ||
        /^(?:[-– ]?(?:deadline|window|limit|notice|rule|period|plazo)|after\b|before\b|from\b|内|后|前|之内)/iu.test(right) ||
        match[0].endsWith('日内')) return true;
  }
  return false;
}

// Housing program names are not legal citations.
export function withoutHousingProgram(text: string) {
  return text.replace(/\bsection\s+8(?=[ -]+(?:housing|rental|voucher|assistance|rent)\b)|\b(?:vivienda|vales?|programa|alquiler) (?:de (?:la )?)?(?:sección|section) 8\b|第8节住房/giu, '');
}
