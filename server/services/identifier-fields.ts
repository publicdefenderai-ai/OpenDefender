/**
 * Mask explicit fields before generic phone matching and English name detection
 * can split their values. Restrict spacing to the field, including OCR spaces.
 * Leave unlabelled case numbers, statute numbers and hearing dates alone.
 */
const gap = String.raw`[ \t\u00a0\u3000]{0,8}`;
const separator = String.raw`[ \t\u3000:：#№\-]{0,8}(?:\r?\n[ \t]{0,8})?`;
const numberLabel = String.raw`(?:number|no\.?|n[uú]mero|n[.º°]+|n[uú]m\.?|号${gap}码?|編號|编号)`;
const idPrefix = String.raw`(?:[ \t\u3000]{0,6}${numberLabel})?(?:[ #\t]{1,5}(?:is|es))?${separator}`;
const aDigits = String.raw`[0-9０-９](?:[ \t\u00a0\u3000‐‑–－-]{0,3}[0-9０-９]){6,8}(?![0-9０-９])`;
const registration = new RegExp(
  String.raw`((?:\b(?:alien registration|USCIS|A[- ]?(?:number|no\.?)|n[uú]mero (?:de registro de extranjero|A))|外国人登[记記]|外侨登记)${idPrefix})` +
  String.raw`(?:[AＡ][ #‐‑–－-]{0,4})?${aDigits}`, 'giu',
);
const standaloneANumber = new RegExp(
  String.raw`(?<![a-z0-9])(?:A|Ａ)[ \t:#：‐‑–－-]{0,5}${aDigits}(?![a-z0-9])`, 'giu',
);

// Require a digit. Permit punctuation within the number and OCR-separated
// digits, without taking trailing prose or a following field as part of it.
const idValue = String.raw`(?=[a-zＡ-Ｚ]{0,5}[‐‑–－-]?[0-9０-９]|[a-zＡ-Ｚ][ \t]{1,3}[0-9０-９])[a-zＡ-Ｚ０-９0-9](?:[‐‑–－-]?[a-zＡ-Ｚ０-９0-9]|[ \t\u3000]{1,3}[0-9０-９]){4,22}(?![a-z0-9])`;
function documentId(label: string) {
  return new RegExp('(' + label + idPrefix + ')' + idValue, 'giu');
}
const passport = documentId(String.raw`(?:\b(?:passport|pasaporte|PP)\b|护${gap}照)`);
const license = documentId(String.raw`(?:\b(?:driver(?:['’]?s)?[ \t]+licen[cs]e|d\/?l|id|lic\.?|licen[cs]e|licencia(?: de (?:conducir|manejo))?|permiso de conducir)\b|驾${gap}驶${gap}证|驾照|身份证)`);

// Stop at the end of the address, next field or law citation. Keep a comma
// within a postal address (unit, locality), but not a new labelled field.
const addressField = /((?:\b(?:direcci[oó]n(?: postal)?|domicilio(?: actual)?|home address|street address|mailing address|address)\b|住[ \t]*址|地[ \t]*址|住在)[ \t]*(?:[:：][ \t]*(?:\r?\n[ \t]*)?|(?:es|is)[ \t]+))([^;\r\n。；:：!?]{2,160}?)(?=[。;；!?\r\n]|(?<!\bAv|\bCol|\bApt|\bAvda)\.(?![ \t]*(?:apt|suite|unit|piso|#|\d))|[,，][ \t]*(?:[\p{L} ]{1,22}[:：]|开庭|听证|hearing|audiencia)|§|\d{1,3} U\.S\.C\.|$)/giu;
const spanishStreet = /(?:\b\d{1,6}[ \t]+)?\b(?:calle|avenida|carretera|camino|paseo|bulevar|avda\.|av\.)(?:[ \t]+[\p{L}'’-]+){1,8}(?:[ \t,]+(?:n[º°.]?|#)?[ \t]*\d{1,6}[a-z]?)?(?:[ \t,]+(?:piso|apto\.?|apartamento|unidad)[ \t]*[\w-]+)?/giu;
const chineseStreet = /(?:[\p{Script=Han}][ \t\u3000]{0,3}){1,32}(?:路|街|巷|道|弄|村)[ \t\u3000]*[0-9０-９一二三四五六七八九十百〇零 -]{1,12}号(?:[ \t\u3000]*[0-9０-９A-Z-]{1,8}[ \t\u3000]*(?:楼|栋|座|单元|室)){0,5}/gu;

const personalLabel = /((?:\b(?:name|nombre)(?:[ \t]+(?:completo|del cliente|del acusado|del solicitante))?|\b(?:client|defendant|respondent|petitioner|witness|applicant|acusado|cliente|solicitante|testigo)(?:[ \t]+name)?)[ \t]*[:：][ \t]*(?:\r?\n[ \t]*)?)(\p{L}[\p{L}’'-]*(?:[ \t]+(?:\p{L}\.|\p{L}[\p{L}’'-]*)){0,7})/giu;
const introduction = /(\b(?:me llamo|mi nombre es|my name is|named)[ \t]+)(\p{L}[\p{L}’'-]*(?:[ \t]+(?:(?:de|del|la|los|las|van|von)[ \t]+)?\p{L}[\p{L}’'-]*){0,6})/giu;

export function redactIdentifierFields(text: string): string {
  return text
    .replace(registration, '$1[REDACTED_ID]')
    .replace(passport, '$1[REDACTED_PASSPORT]')
    .replace(license, '$1[REDACTED_ID]')
    .replace(standaloneANumber, '[REDACTED_ID]')
    .replace(addressField, (all, label, value) => {
      if (!/[0-9０-９]|路|街|巷|村|号|\b(?:calle|avenida)\b/iu.test(value)) return all;
      return label + '[REDACTED_ADDRESS]';
    })
    .replace(spanishStreet, (value) => /\d/.test(value) ? '[REDACTED_ADDRESS]' : value)
    .replace(chineseStreet, '[REDACTED_ADDRESS]')
    .replace(/((?:被告人?|申请人|当事人|证人)[ \t]*[:：][ \t]*)([\p{Script=Han}·](?:[ \t]*[\p{Script=Han}·]){1,11})/gu, '$1[REDACTED_NAME]')
    .replace(personalLabel, (all, label, value, offset, input) => {
      // "Charge name" and similar non-person fields are not names.
      if (/^(name|nombre)[ \t]*[:：]/i.test(label) && /[\p{L}][ \t]+$/u.test(input.slice(Math.max(0, offset - 32), offset))
          && !/\b(?:full|first|last|legal|given|family|middle)[ \t]+$/i.test(input.slice(Math.max(0, offset - 32), offset))) return all;
      return label + '[REDACTED_NAME]';
    })
    .replace(introduction, (_, label, value) => {
      const end = value.search(/[ \t]+(?:and|is|was|has|lives|y|vive|vivo|tiene|está|con|en)\b/iu);
      return label + '[REDACTED_NAME]' + (end < 0 ? '' : value.slice(end));
    });
}

// Match a known name even when an editor changed its case or spacing. Keep
// the original form intact for the local document, outside the AI prompt.
export function maskKnownNames(text: string, names: (string | undefined)[]): string {
  text = text.normalize('NFC');
  for (const name of names) {
    const value = name?.trim().normalize('NFC');
    if (!value || value.length < 2) continue;
    const literal = value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/\s+/g, '\\s+');
    const pattern = /\p{Script=Han}/u.test(value) ? literal : '(?<![\\p{L}\\p{N}])' + literal + '(?![\\p{L}\\p{N}])';
    text = text.replace(new RegExp(pattern, 'giu'), '[REDACTED_NAME]');
  }
  return text;
}
