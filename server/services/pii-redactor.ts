/**
 * PII (Personally Identifiable Information) Redaction Service
 * 
 * Enhanced with NLP-based name detection using compromise.js for ML-powered
 * entity recognition. Detection runs locally. Redacted input can still be sent to the AI provider.
 * 
 * Scrubs sensitive information from user input before sending to Claude AI.
 * Uses category-aware placeholders to preserve narrative context while removing identifiers.
 * 
 * **Redacted Categories:**
 * - Email addresses, phone numbers (regex-based, reliable)
 * - SSN, credit cards, account numbers (regex-based, reliable)
 * - Physical addresses with street numbers (pattern-based)
 * - Government IDs (driver's licenses, passports)
 * - Birthdates in specific formats
 * - **Names**: NLP-detected person names + context-based patterns
 * - **Organizations**: Detected but preserved for legal context
 * 
 * Detection runs locally. Redacted text can be sent for AI processing.
 * Context and identifiers can remain, especially in unstructured text.
 */

import { Redactor } from '@redactpii/node';
import nlp from 'compromise';
import { errLog } from '../utils/dev-logger';

/**
 * Redaction statistics for observability
 */
export interface RedactionStats {
  name: number;
  email: number;
  phone: number;
  ssn: number;
  creditCard: number;
  address: number;
  dob: number;
  total: number;
}

/**
 * Case details structure (mirrors claude-guidance.ts)
 */
interface CaseDetails {
  jurisdiction: string;
  charges: string | string[];
  caseStage: string;
  /** Set by route handler when caseStage arrived blank; preserved so buildUserPrompt
   *  can inject the unknown-stage deadlines override for Claude. Not PII — pass through. */
  caseStageWasBlank?: boolean;
  custodyStatus: string;
  hasAttorney?: boolean | null;
  arrestDate?: string;
  arrestLocation?: string;
  incidentDescription?: string;
  policeStatement?: string;
  witnessesPresent?: boolean;
  evidenceNotes?: string;
  priorConvictions?: boolean | null;
  employmentStatus?: string;
  familySituation?: string;
  selectedConcerns?: string[];
  language?: string;
  // Background / collateral risk flags (new fields — all non-PII, pass through unchanged)
  chargesUnknown?: boolean;
  supervisionStatus?: string;
  citizenshipStatus?: string;
  hasMinorChildren?: boolean | null;
  hasProfessionalLicense?: boolean | null;
  hasHousingAssistance?: boolean | null;
  schoolZoneStatus?: 'yes' | 'no' | 'unsure';
  civilUrgency?: Record<string, 'none' | 'active' | 'emergency'>;
  [key: string]: unknown;
}

/**
 * Redaction result with scrubbed case details and statistics
 */
export interface RedactionResult {
  redactedDetails: CaseDetails;
  stats: RedactionStats;
}

// Configure PII redactor with all detection rules enabled
const redactor = new Redactor({
  rules: {
    EMAIL: true,
    SSN: true,
    PHONE: true,
    CREDIT_CARD: true,
  },
  
  customReplacements: {
    EMAIL: '[REDACTED_EMAIL]',
    SSN: '[REDACTED_SSN]',
    PHONE: '[REDACTED_PHONE]',
    CREDIT_CARD: '[REDACTED_CARD]',
  }
});

/**
 * Legal/institutional terms that should NOT be redacted even if they look like names
 */
const PROTECTED_TERMS = new Set([
  // Government entities
  'state of', 'county of', 'city of', 'united states', 'commonwealth of',
  // Legal roles (generic)
  'attorney general', 'district attorney', 'public defender', 'state attorney',
  'chief justice', 'chief judge', 'solicitor general',
  // Institutions
  'police department', 'sheriff office', 'court of appeals', 'supreme court',
  'department of', 'office of', 'bureau of', 'division of',
  // Common legal phrases
  'in re', 'ex parte', 'pro se', 'habeas corpus',
]);

/**
 * Check if a name match is likely a protected institutional term
 */
function isProtectedTerm(text: string, matchStart: number, matchEnd: number): boolean {
  // Get surrounding context (50 chars before and after)
  const contextStart = Math.max(0, matchStart - 50);
  const contextEnd = Math.min(text.length, matchEnd + 50);
  const context = text.slice(contextStart, contextEnd).toLowerCase();
  
  // Check if any protected term is in the context around this match
  for (const term of Array.from(PROTECTED_TERMS)) {
    if (context.includes(term)) {
      // Check if the match is part of this protected phrase
      const matchText = text.slice(matchStart, matchEnd).toLowerCase();
      if (context.indexOf(matchText) >= context.indexOf(term) && 
          context.indexOf(matchText) <= context.indexOf(term) + term.length + 20) {
        return true;
      }
    }
  }
  
  return false;
}

/**
 * NLP-based name detection using compromise.js
 * Detects person names in free-form text without relying solely on patterns
 */
function detectNamesWithNLP(text: string): Array<{ text: string; start: number; end: number }> {
  const names: Array<{ text: string; start: number; end: number }> = [];
  
  try {
    const doc = nlp(text);
    
    // Get all person names detected by NLP
    const people = doc.people();
    
    people.forEach((person: any) => {
      const personText = person.text();
      if (personText && personText.length >= 2) {
        // Find all occurrences of this name in the original text
        let searchStart = 0;
        while (true) {
          const index = text.indexOf(personText, searchStart);
          if (index === -1) break;
          
          // Only add if not a protected term
          if (!isProtectedTerm(text, index, index + personText.length)) {
            names.push({
              text: personText,
              start: index,
              end: index + personText.length
            });
          }
          
          searchStart = index + 1;
        }
      }
    });
    
    // Also detect possessive names (e.g., "John's car")
    const possessives = doc.match('#Person+').forEach((match: any) => {
      const matchText = match.text();
      if (matchText && matchText.length >= 2) {
        let searchStart = 0;
        while (true) {
          const index = text.indexOf(matchText, searchStart);
          if (index === -1) break;
          
          if (!isProtectedTerm(text, index, index + matchText.length)) {
            // Check for duplicates
            const isDuplicate = names.some(n => 
              n.start === index && n.end === index + matchText.length
            );
            if (!isDuplicate) {
              names.push({
                text: matchText,
                start: index,
                end: index + matchText.length
              });
            }
          }
          
          searchStart = index + 1;
        }
      }
    });
    
  } catch (error) {
    errLog('[PII Redactor] NLP name detection error', error);
  }
  
  // Sort by position (reverse order for safe replacement)
  return names.sort((a, b) => b.start - a.start);
}

/**
 * Additional patterns for PII not covered by @redactpii/node
 */
const ADDITIONAL_PII_PATTERNS = {
  ADDRESS: /\b\d{1,5}\s+[A-Za-z0-9\s,.-]+(?:Street|St|Avenue|Ave|Road|Rd|Boulevard|Blvd|Lane|Ln|Drive|Dr|Court|Ct|Circle|Cir|Way|Place|Pl|Parkway|Pkwy|Apartment|Apt|Suite|Ste|Unit|#)\b(?:\s*(?:Apt|Apartment|Suite|Ste|Unit|#)?\s*[A-Za-z0-9-]*)?/gi,
  
  DRIVERS_LICENSE: /\b(?:DL|ID|LIC|LICENSE)\b\s*[:#-]?\s*(?=[A-Z0-9]*\d)[A-Z0-9]{5,15}\b/gi,
  
  PASSPORT: /\b(?:PASSPORT|PP)[:\s#-]?[A-Z0-9]{6,12}\b/gi,
  
  ACCOUNT_NUMBER: /\b(?:ACCOUNT|ACCT|ACC)[:\s#-]?[0-9]{6,17}\b/gi,
  
  DOB: /\b(?:DOB|BIRTH|BORN)[:\s]*(?:\d{1,2}[/-]\d{1,2}[/-]\d{2,4}|(?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*\s+\d{1,2},?\s+\d{4})\b/gi,
  
  // Context-based name detection (fallback for explicit patterns)
  NAME_WITH_STRONG_CONTEXT: /\b(?:my\s+name\s+(?:is|was)|I\s+(?:am|was)|I'm\s+|called\s+|named\s+|(?:Officer|Detective|Sergeant|Lieutenant|Captain|Chief|Judge|Mr\.|Mrs\.|Ms\.|Dr\.|Prof\.|Professor)\s+)((?:[A-Za-z'-]+|[A-Z]\.?)(?:\s+(?:[A-Za-z'-]+|[A-Z]\.?))*(?:\s+(?:Jr\.|Sr\.|III|IV|V|Esq\.))?)/gi,
  
  INSTITUTIONAL_TITLES: /\b(?:Attorney\s+General|Chief\s+Justice|Chief\s+Judge|District\s+Attorney|Public\s+Defender|State\s+Attorney|Solicitor\s+General|State\s+of\s+[A-Z][a-z]+|(?:City|County|State)\s+(?:Attorney'?s?|Prosecutor'?s?)\s+Office|Office\s+of\s+the\s+[A-Z][a-z]+|Department\s+of\s+[A-Z][a-z]+)\b/gi,
};

// OCR can insert spaces within labels and blank lines between form fields.
// Match labelled spans only; never normalize whitespace across a document.
const NAME_HORIZONTAL_SPACE = String.raw`[^\S\r\n\u2028\u2029]*`;
const NAME_LINE_BREAK = String.raw`(?:\r\n|\r(?!\n)|[\n\u2028\u2029])`;
const CHINESE_NAME_LABEL = `(?:姓${NAME_HORIZONTAL_SPACE}名|名${NAME_HORIZONTAL_SPACE}字|我${NAME_HORIZONTAL_SPACE}叫)`;
const CHINESE_BIRTH_DATE_LABEL = `出${NAME_HORIZONTAL_SPACE}生${NAME_HORIZONTAL_SPACE}日${NAME_HORIZONTAL_SPACE}期`;
const CHINESE_NAME_VALUE = String.raw`\p{Script=Han}(?:${NAME_HORIZONTAL_SPACE}[\p{Script=Han}·]){1,7}`;
const CHINESE_NAME_CONNECTOR = `(?:是${NAME_HORIZONTAL_SPACE}(?:${NAME_LINE_BREAK}${NAME_HORIZONTAL_SPACE})?|(?:${NAME_LINE_BREAK}${NAME_HORIZONTAL_SPACE})?(?:是${NAME_HORIZONTAL_SPACE})?)`;
const CHINESE_LABELLED_NAME = new RegExp(
  `(${CHINESE_NAME_LABEL}${NAME_HORIZONTAL_SPACE}[:：]?${NAME_HORIZONTAL_SPACE}${CHINESE_NAME_CONNECTOR})${CHINESE_NAME_VALUE}`,
  'gu',
);
// Across blank lines, require the next nonempty line to be a complete name field.
// A different field (e.g. 法律引用:...) or longer narrative cannot match a name prefix.
const CHINESE_MULTILINE_NAME = new RegExp(
  `(${CHINESE_NAME_LABEL}${NAME_HORIZONTAL_SPACE}[:：]?${NAME_HORIZONTAL_SPACE}(?:是${NAME_HORIZONTAL_SPACE})?` +
  `${NAME_LINE_BREAK}(?:${NAME_HORIZONTAL_SPACE}${NAME_LINE_BREAK})*${NAME_HORIZONTAL_SPACE}(?:是${NAME_HORIZONTAL_SPACE})?)` +
  `${CHINESE_NAME_VALUE}(?=${NAME_HORIZONTAL_SPACE}(?:[，,。.;；]|${NAME_LINE_BREAK}|$|${CHINESE_BIRTH_DATE_LABEL}))`,
  'gu',
);
const LABELLED_BIRTH_DATE = new RegExp(
  `((?:fecha de nacimiento|${CHINESE_BIRTH_DATE_LABEL})\\s*[:：]?\\s*)` +
  // Date-only glyphs include brackets observed in OCR; never consume the next field.
  String.raw`[0-9０-９][0-9０-９年月日/ .\-\[\]【】()（）]{5,39}`,
  'giu',
);

// Chinese prose has no reliable word separators. Require both a plausible
// surname and a person-specific context. A surname alone is too ambiguous.
// Keep OCR spacing local to the match and never span separate form lines.
const hanGap = String.raw`[ \t\u00a0\u3000]{0,4}`;
// Include the top 100 from Taiwan's 2018 household registration statistics,
// plus mainland and diaspora variants. Spelling is a cue, never proof of a name.
// https://www.ris.gov.tw/documents/data/5/2/107namestat.pdf
// Compound surname examples from the 2021 national name report:
// https://gat.hunan.gov.cn/gat/jwgk/jwzx/gabyw/202201/t20220126_22471460.html
const frequent = '陳林黃張李王吳劉蔡楊許鄭謝洪郭邱曾廖賴徐周葉蘇莊呂江何蕭羅高潘簡朱鍾游彭詹胡施沈' +
  '余盧梁趙顏柯翁魏孫戴范方宋鄧杜傅侯曹薛丁卓阮馬董温唐藍石蔣古紀姚連馮歐程湯黄田康' +
  '姜白汪鄒尤巫钟黎涂龔嚴韓袁金童陸夏柳凃邵';
const surnames = frequent + '陈黄张吴刘杨许郑谢赖叶苏庄吕萧罗简钟鐘卢赵颜孙邓马溫蓝蒋纪连冯欧汤邹龚严韩陆' +
  '肖于任崔谭譚範贾賈韦韋熊孟秦阎閻尹段雷史龙龍陶贺賀顾顧毛郝万萬钱錢葛邢安易常鲁魯莫孔向齐齊梅艾邝鄺' +
  '关關武乔喬文聂聶包甘祝季伍麦麥区區甄霍岳';
const compoundSurnames = ['欧阳', '歐陽', '司马', '司馬', '上官', '诸葛', '諸葛', '夏侯', '慕容',
  '司徒', '东方', '東方', '皇甫', '公孙', '公孫', '令狐', '尉迟', '尉遲', '申屠', '端木'];
const spacedWords = (words: string[]) => '(?:' + words.map(word => [...word].join(hanGap)).join('|') + ')';
const familyName = `(?:${spacedWords(compoundSurnames)}|[${surnames}])`;
// Stop before a complete predicate (王芳都出庭, 王芳说). Never treat
// 才 as a boundary on its own, so 张国才说 and 王才一起 keep the full name masked.
const given = String.raw`(?![他她你我您未没沒不否勿已还還仍也曾将將要])\p{Script=Han}`;
// 能 can end a given name or introduce a verb. Prefer an identified
// two-character given name before interpreting a suffix as a modal.
const knownGiven = spacedWords(['志能', '建能', '家能']);
const fullName = `${familyName}${hanGap}(?:${knownGiven}|${given}(?:${hanGap}${given})??)`;
const personCue = spacedWords([
  '后来', '後來', '随后', '隨後', '之后', '之後', '我和', '我与', '我與', '我跟', '我叫', '他叫', '她叫', '名叫', '陪同', '联系了', '聯繫了', '见到了', '見到了',
  '律师', '律師', '证人', '證人', '被告人', '被告', '原告', '当事人', '當事人', '申请人', '申請人', '受害人', '嫌疑人',
]);
const modifier = spacedWords([
  '从未', '從未', '按时', '按時', '准时', '準時', '都', '并没有', '並沒有', '没有', '沒有', '并未', '並未', '不能', '未能', '未曾', '不会', '不會',
  '已经', '已經', '昨天', '今天', '明天', '当天', '當天', '当时', '當時', '曾经', '曾經',
  '没', '沒', '未', '不', '已', '将', '將', '要', '应', '應', '能', '会', '會', '也', '曾', '仍', '在', '还', '還',
]);
const action = spacedWords([
  '吃饭', '吃飯', '认为', '認為', '指出', '告诉', '告訴', '对我说', '對我說', '被判', '看到了', '看到', '看见', '看見', '还没有', '還沒有', '还没', '還沒', '见面', '見面', '一起', '一同', '表示', '告诉我', '告訴我', '说', '說', '作证', '作證', '出庭', '到庭',
  '被捕', '被拘留', '被逮捕', '签字', '簽字', '去了法院', '去过法院', '去過法院', '去法院',
  '去开庭', '去開庭', '在法院', '在法庭', '在场', '在場', '和我', '与我', '與我', '是我的',
]);
const personAction = `(?:${modifier}${hanGap}){0,2}${action}`;
// A conjunction is a name boundary only before another plausible name.
const nextName = `[和与與]${hanGap}${fullName}(?=${hanGap}${personAction})`;
const punctuation = '[，。；：！？、,.;:!?]';
const opening = String.raw`[“‘「『《【（"'(\[]`;
const closing = String.raw`[”’」』》】）"')\]]`;
// Match a known predicate first, leaving its modifiers in the sentence.
// A role or self-introduction can also introduce a full name before an
// unfamiliar verb. Sequence words and punctuation alone cannot do that.
const strongCue = spacedWords([
  '我和','我与','我與','我跟','我叫','他叫','她叫','名叫','证人','證人','被告人',
  '原告','当事人','當事人','申请人','申請人','受害人','嫌疑人',
]);
const boundary = `(?:${personAction}|${nextName}|${punctuation}|${closing}|$)`;
const afterCue = new RegExp(
  `(${personCue}${hanGap}(?:[:：]${hanGap})?(?:${opening}${hanGap})?)(${fullName})(?=${hanGap}${boundary})`, 'gmu',
);
const knownEnding = new RegExp(`${knownGiven}$`, 'u');
const uncertainBoundary = new RegExp(`${hanGap}[无無非应應在会會能]${hanGap}$`, 'u');
const fullAfterStrongCue = new RegExp(
  `(${strongCue}${hanGap}(?:[:：]${hanGap})?)(${familyName}${hanGap}${given}${hanGap}${given})(?=\\p{Script=Han})`, 'gu',
);
// A bare bracket or list entry is weak evidence. Only allow a restricted
// three-character form. A second name in an established list can be shorter.
const weakFamily = '王李张張刘劉陈陳杨楊黄黃赵趙吴吳周徐孙孫马馬朱胡郭林罗羅郑鄭梁谢謝宋唐许許韩韓冯馮萧蕭潘';
const weakName = `[${weakFamily}]${hanGap}${given}${hanGap}(?!${modifier})${given}`;
const punctuatedName = new RegExp(
  `((?:${opening}|、)${hanGap})(${weakName})(?=${hanGap}${boundary})`, 'gmu',
);
const actingSubject = new RegExp(
  `((?:^|[，。；：！？,.;:!?])${hanGap})(${fullName})(?=${hanGap}(?:${personAction}|${nextName}))`, 'gmu',
);
const listMember = new RegExp(
  String.raw`(、${hanGap})(${fullName})(?=${hanGap}${boundary})`, 'gmu',
);

const joinedSubject = new RegExp(
  String.raw`(\[REDACTED_NAME\]${hanGap}[和与與]${hanGap})(${fullName})(?=${hanGap}${personAction})`, 'gu',
);
const timeExpression = /^(?:于|於)?(?:[一二两兩三四五六七八九十廿卅零〇]+[日月号號年时時点點]|当天|當天|该日|該日|月底|月初|年初|年底|当月|當月|上午|下午|晚上|早上|凌晨|中午|当晚|當晚|同日|白天|马上|馬上|当日|當日|今[日天]|明[日天]|昨[日天]|本月|次日|当庭|當庭|[本上下这這]?[周週][一二三四五六日天末]?|星期[一二三四五六日天])$/u;
const ordinaryExpression = /^(?:万一|萬一|向我|向我说|向我說|向我说明|方面|于是|於是|安排|常常|高法|江苏|江蘇|何时|何時|何人|高院|高法院|高等|陈述|陳述|曾经|曾經|曾于|曾於|曾多次|向法院|向法庭)$/u;
function maskChineseName(match: string, before: string, name: string) {
  const compact = name.replace(/\s/gu, '');
  if (/^(?:于|於)(?:[一二两兩三四五六七八九十廿卅零〇]|[今明昨当當該该本次上下]?[日天月年周週]|星期)/u.test(compact)) return match;
  if (/^(?:高院|高法|方面|于是|於是|安排|常常|江苏|江蘇|曾[被经經说說向在于於拒表做去到看出]|向[法警检檢]|文件|武器|金额|金額|武汉|武漢|安徽|陈述|陳述|万一|萬一|何时|何時|律师|律師|法庭|法院)/u.test(compact)) return match;
  if (timeExpression.test(compact) || ordinaryExpression.test(compact)) return match;
  if (/(?:律师|律師|法官|警官|检方|檢方|警方|法院|法庭)$/u.test(compact)) return match;
  return before + '[REDACTED_NAME]';
}

/**
 * Redact text using NLP-based detection, @redactpii/node, and custom patterns
 */
export function redactText(text: string | undefined): string {
  if (!text) return '';
  
  // Explicit labels cover identifiers that English NLP cannot reliably recognize.
  // Keep court dates and citations intact; birth dates require a birth-date label.
  // Chinese OCR can space the label, connector and individual name characters.
  // Match only the labelled name span; never remove spaces from the whole document.
  // Remove labelled birth dates first; a nearby name match must not hide their label.
  let lastNameEnd = -1;
  text = text
    .replace(LABELLED_BIRTH_DATE, '$1[REDACTED_DOB]')
    .replace(afterCue, maskChineseName)
    .replace(fullAfterStrongCue, (match, before, name) => {
      // Never extend a rejected two-character phrase over the start of
      // a known predicate or consume a temporal or negative modifier.
      // Without a recognized predicate, these common prepositions and
      // adverbs are too ambiguous to treat as evidence of a surname.
      if (/^[于於向曾常]/u.test(name)) return match;
      if (uncertainBoundary.test(name) && !knownEnding.test(name)) return match;
      return maskChineseName(match, before, name);
    })
    .replace(actingSubject, maskChineseName)
    .replace(listMember, (match, before, name, offset, input) => {
      // Only continue a recognized person list across adjacent entries.
      const prior = input.slice(Math.max(0, offset - 24), offset).trimEnd();
      if (!prior.endsWith('[REDACTED_NAME]') && offset !== lastNameEnd) return match;
      const masked = maskChineseName(match, before, name);
      if (masked !== match) lastNameEnd = offset + match.length;
      return masked;
    })
    .replace(punctuatedName, maskChineseName)
    .replace(joinedSubject, maskChineseName)
    .replace(CHINESE_MULTILINE_NAME, '$1[REDACTED_NAME]')
    .replace(/(\b(?:my name is|client name|full name|me llamo|mi nombre es|nombre completo)\s*:?\s+)([\p{L}][\p{L}'’-]*(?:[ \t]+[\p{L}][\p{L}'’-]*){0,3})(?=[.,;\n]|$)/giu, '$1[REDACTED_NAME]')
    .replace(/(^[ \t]*(?:name|nombre)\s*:[ \t]*)([\p{L}][\p{L}'’-]*(?:[ \t]+[\p{L}][\p{L}'’-]*){0,3})(?=[.,;\n]|$)/gimu, '$1[REDACTED_NAME]')
    .replace(CHINESE_LABELLED_NAME, '$1[REDACTED_NAME]');

  // First pass: Use @redactpii/node for standard PII (email, SSN, phone, credit card)
  let redacted = redactor.redact(text);
  
  // Second pass: NLP-based name detection
  const nlpNames = detectNamesWithNLP(redacted);
  for (const name of nlpNames) {
    // Replace from end to start to preserve positions
    redacted = redacted.slice(0, name.start) + '[REDACTED_NAME]' + redacted.slice(name.end);
  }
  
  // Third pass: Apply additional custom patterns
  
  // Protect institutional titles from redaction
  const institutionalTitlePlaceholders = new Map<string, string>();
  let placeholderIndex = 0;
  redacted = redacted.replace(ADDITIONAL_PII_PATTERNS.INSTITUTIONAL_TITLES, (match) => {
    const placeholder = `__INSTITUTIONAL_TITLE_${placeholderIndex++}__`;
    institutionalTitlePlaceholders.set(placeholder, match);
    return placeholder;
  });
  
  // Apply context-based name redaction (fallback for patterns NLP might miss)
  redacted = redacted.replace(ADDITIONAL_PII_PATTERNS.NAME_WITH_STRONG_CONTEXT, (match, name) => {
    return match.replace(name, '[REDACTED_NAME]');
  });
  
  redacted = redacted.replace(ADDITIONAL_PII_PATTERNS.ADDRESS, '[REDACTED_ADDRESS]');
  redacted = redacted.replace(ADDITIONAL_PII_PATTERNS.DRIVERS_LICENSE, '[REDACTED_ID]');
  redacted = redacted.replace(ADDITIONAL_PII_PATTERNS.PASSPORT, '[REDACTED_PASSPORT]');
  redacted = redacted.replace(ADDITIONAL_PII_PATTERNS.ACCOUNT_NUMBER, '[REDACTED_ACCOUNT]');
  redacted = redacted.replace(ADDITIONAL_PII_PATTERNS.DOB, '[REDACTED_DOB]');
  
  redacted = redacted.replace(/(\b(?:ZIP(?: code)?|postal code|código postal)\s*:?\s*)\d{5}(?:-\d{4})?\b/gi, '$1[REDACTED_ZIP]');

  // Restore institutional titles
  institutionalTitlePlaceholders.forEach((original, placeholder) => {
    redacted = redacted.replace(placeholder, original);
  });
  
  return redacted;
}

/**
 * Count redactions in text for observability
 */
function countRedactions(original: string, redacted: string): Partial<RedactionStats> {
  const stats: Partial<RedactionStats> = {
    name: 0,
    email: 0,
    phone: 0,
    ssn: 0,
    creditCard: 0,
    address: 0,
    dob: 0,
  };
  
  stats.email = (redacted.match(/\[REDACTED_EMAIL\]/g) || []).length;
  stats.phone = (redacted.match(/\[REDACTED_PHONE\]/g) || []).length;
  stats.ssn = (redacted.match(/\[REDACTED_SSN\]/g) || []).length;
  stats.creditCard = (redacted.match(/\[REDACTED_CARD\]/g) || []).length;
  stats.address = (redacted.match(/\[REDACTED_ADDRESS\]/g) || []).length;
  stats.dob = (redacted.match(/\[REDACTED_DOB\]/g) || []).length;
  stats.name = (redacted.match(/\[REDACTED_NAME\]/g) || []).length;
  
  return stats;
}

/**
 * Redact all PII from case details before sending to Claude AI
 * 
 * @param caseDetails - User-provided case information
 * @returns Redacted case details and redaction statistics
 */
export function redactCaseDetails(caseDetails: CaseDetails): RedactionResult {
  const allStats: Partial<RedactionStats> = {
    name: 0,
    email: 0,
    phone: 0,
    ssn: 0,
    creditCard: 0,
    address: 0,
    dob: 0,
  };
  
  const redactField = (text: string | undefined | null): string => {
    // Guard: only redact actual string values — booleans, null, undefined pass through as ''
    if (text === null || text === undefined) return '';
    if (typeof text !== 'string') return '';
    if (!text) return '';
    const original = text;
    const redacted = redactText(text);
    const stats = countRedactions(original, redacted);
    
    Object.keys(stats).forEach(key => {
      const k = key as keyof RedactionStats;
      if (typeof allStats[k] === 'number' && typeof stats[k] === 'number') {
        (allStats[k] as number) += stats[k] as number;
      }
    });
    
    return redacted;
  };
  
  const redactedDetails: CaseDetails = {
    // Non-PII structural fields — always pass through unchanged
    jurisdiction: caseDetails.jurisdiction,
    caseStage: caseDetails.caseStage,
    // Preserve the blank-stage flag so buildUserPrompt can inject the
    // unknown-stage deadlines override even after redaction rebuilds this object.
    caseStageWasBlank: caseDetails.caseStageWasBlank,
    custodyStatus: caseDetails.custodyStatus,
    hasAttorney: caseDetails.hasAttorney,
    witnessesPresent: caseDetails.witnessesPresent,
    charges: caseDetails.charges,
    language: caseDetails.language,
    selectedConcerns: caseDetails.selectedConcerns, // category IDs, not PII

    // Background / collateral risk flags — enums and booleans, not PII
    chargesUnknown: caseDetails.chargesUnknown,
    supervisionStatus: caseDetails.supervisionStatus,
    priorConvictions: caseDetails.priorConvictions,
    citizenshipStatus: caseDetails.citizenshipStatus,
    hasMinorChildren: caseDetails.hasMinorChildren,
    hasProfessionalLicense: caseDetails.hasProfessionalLicense,
    hasHousingAssistance: caseDetails.hasHousingAssistance,
    schoolZoneStatus: caseDetails.schoolZoneStatus,
    civilUrgency: caseDetails.civilUrgency,

    // Free-text fields — redact PII before sending to Claude
    arrestDate: redactField(caseDetails.arrestDate),
    arrestLocation: redactField(caseDetails.arrestLocation),
    incidentDescription: redactField(caseDetails.incidentDescription),
    policeStatement: redactField(caseDetails.policeStatement),
    evidenceNotes: redactField(caseDetails.evidenceNotes),
    employmentStatus: redactField(caseDetails.employmentStatus),
    familySituation: redactField(caseDetails.familySituation),
  };
  
  const total = Object.values(allStats).reduce((sum, count) => sum + (count || 0), 0);
  
  const stats: RedactionStats = {
    name: allStats.name || 0,
    email: allStats.email || 0,
    phone: allStats.phone || 0,
    ssn: allStats.ssn || 0,
    creditCard: allStats.creditCard || 0,
    address: allStats.address || 0,
    dob: allStats.dob || 0,
    total,
  };
  
  return {
    redactedDetails,
    stats,
  };
}

/**
 * Check if PII redaction is enabled
 *
 * SECURITY: PII redaction is now MANDATORY and cannot be disabled.
 * The filter runs before AI processing, but detection is best effort.
 *
 * Previously this could be disabled via DISABLE_PII_REDACTION env var,
 * but that option has been removed to prevent accidental exposure of
 * personally identifiable information.
 */
export function isPIIRedactionEnabled(): boolean {
  // SECURITY: Always enabled - cannot be disabled
  // Removed: process.env.DISABLE_PII_REDACTION check
  return true;
}

/**
 * Utility to check if text contains potential PII
 * Now includes NLP-based name detection
 */
export function hasPII(text: string): boolean {
  if (!text) return false;
  
  // Check using @redactpii/node
  const hasBasicPII = redactor.hasPII(text);
  if (hasBasicPII) return true;
  
  // Check for NLP-detected names
  const nlpNames = detectNamesWithNLP(text);
  if (nlpNames.length > 0) return true;
  
  // Check additional patterns
  const patterns = {
    ADDRESS: new RegExp(ADDITIONAL_PII_PATTERNS.ADDRESS.source, 'gi'),
    DRIVERS_LICENSE: new RegExp(ADDITIONAL_PII_PATTERNS.DRIVERS_LICENSE.source, 'gi'),
    PASSPORT: new RegExp(ADDITIONAL_PII_PATTERNS.PASSPORT.source, 'gi'),
    ACCOUNT_NUMBER: new RegExp(ADDITIONAL_PII_PATTERNS.ACCOUNT_NUMBER.source, 'gi'),
    DOB: new RegExp(ADDITIONAL_PII_PATTERNS.DOB.source, 'gi'),
    NAME_WITH_STRONG_CONTEXT: new RegExp(ADDITIONAL_PII_PATTERNS.NAME_WITH_STRONG_CONTEXT.source, 'gi'),
  };
  
  for (const pattern of Object.values(patterns)) {
    if (pattern.test(text)) return true;
  }
  
  return false;
}

/**
 * Test function for development - shows what would be redacted
 */
export function testRedaction(text: string): { original: string; redacted: string; names: string[] } {
  const nlpNames = detectNamesWithNLP(text);
  const redacted = redactText(text);
  
  return {
    original: text,
    redacted,
    names: nlpNames.map(n => n.text),
  };
}
