import { readFileSync } from 'node:fs';
import { expect, it } from 'vitest';
import en from '../client/src/locales/en';
import es from '../client/src/locales/es';
import zh from '../client/src/locales/zh';
import { privacySupplementCopy } from '../client/src/pages/privacy-supplement-copy';

for (const [language, locale] of Object.entries({ en, es, zh })) {
  it(`keeps both session deletion messages free of retired cache claims in ${language}`, () => {
    for (const text of [locale.translation.case.clearSession.message, locale.translation.legalGuidance.qaFlow.clearSession.description]) {
      expect(text.trim()).not.toBe('');
      expect(text).not.toMatch(/cach[eé]|缓存/iu);
    }
  });

  it(`omits the guidance cache from retention disclosures in ${language}`, () => {
    for (const copy of [locale.translation.privacyPolicy, locale.translation.disclaimers, privacySupplementCopy[language as keyof typeof privacySupplementCopy]]) {
      expect(JSON.stringify(copy)).not.toMatch(/cach[eé]|缓存/iu);
    }
  });
}

it('keeps developer copy free of response and session cache claims', () => {
  // Ordinance lookup results and provider prompt caching have separate lifecycles.
  for (const file of ['client/src/pages/tech-docs.tsx', 'tests/fixtures/developer-published.ts']) {
    const text = readFileSync(file, 'utf8');
    expect(text.match(/\b(?:guidance|roadmap|session|AI)\b[^.!?\n"]*\bcache(?:d|s)?\b/i)).toBeNull();
  }
});

it('documents the distinction between response and provider prompt caching', () => {
  const lifecycle = readFileSync('docs/security/private-data-lifecycle.md', 'utf8');
  expect(lifecycle).toContain('no separate response cache');
  expect(lifecycle).not.toMatch(/guidance cache|15[- ]minute/i);
});

for (const [lang, locale] of Object.entries({ en, es, zh })) {
  it('distinguishes local recovery, deletion coordination and external retention in ' + lang, () => {
    const policy = locale.translation.privacyPolicy;
    expect(policy.technical.sessions.description).toMatch(/temporarily save|guardar temporalmente|暂存/);
    for (const copy of [policy, locale.translation.disclaimers]) {
      expect(JSON.stringify(copy)).toMatch(/audit and security metadata|auditoría y seguridad|审计和安全/);
    }
    expect(policy.technical.sessions.description).toMatch(/beyond six hours|más de seis horas|暂停/);
    expect(JSON.stringify(policy)).toMatch(/shared database|base de datos compartida|共享数据库/);
    expect(JSON.stringify(locale.translation.disclaimers)).toMatch(/shared database|base de datos compartida|共享数据库/);
    expect(privacySupplementCopy[lang as keyof typeof privacySupplementCopy].government.body)
      .not.toMatch(/cannot be recovered|no podemos recuperar|无法由我们恢复/i);
    expect(JSON.stringify(locale.translation.legalGuidance)).toMatch(/exceptions|excepciones|法律要求/);
  });
}

for (const [lang, locale] of Object.entries({ en, es, zh })) {
  it('limits privacy assurances to the relevant data and tools in ' + lang, () => {
    const { privacyPolicy, disclaimers } = locale.translation;
    const { anonymizedData } = privacyPolicy.principles;
    expect(anonymizedData.title).toMatch(/aggregate|agregada|汇总/i);
    expect(JSON.stringify(anonymizedData)).not.toMatch(/anonym|anonimiz|匿名/i);
    const logs = privacyPolicy.technical.logs.description;
    expect(logs).toContain('IP');
    expect(logs).toMatch(/session identifiers|identificadores de sesión|会话标识符/);
    expect(logs).not.toMatch(/not used to identify|no se utilizan para identificar|不会用于识别/i);
    const sourceNotice = locale.translation.home.dataSources.transparency.items.ai.evidence;
    for (const text of [privacyPolicy.caseData.piiRedaction.description, disclaimers.aiDisclosure.p6_pre, sourceNotice]) {
      expect(text).toMatch(/names|nombres|姓名/i);
      if (lang === 'zh') expect(text).toMatch(/AI 处理前.*遮盖/);
      expect(text).toMatch(/case numbers|números de caso|案号/);
      expect(text).toMatch(/may remain|pueden quedar|可能保留/i);
    }
    expect(anonymizedData.description).toMatch(/may use aggregate|Podemos usar información de uso agregada|可能会使用汇总/);
    expect(anonymizedData.description).not.toMatch(/across visits|distintas visitas|多次访问/);
    const tools = disclaimers.screeningTools;
    if (lang !== 'en') {
      expect(tools.p1).toContain(locale.translation.screener.title);
      expect(tools.p2).toContain(locale.translation.home.doors.door2.link3);
      expect(tools.p3).toContain(locale.translation.howTo.sections.attorneyTools.intakeChecklist.title);
    }
    expect([tools.p1,tools.p2,tools.p3].join(' ')).not.toMatch(/no server calls|no realiza llamadas|不.*服务器/);
    expect(tools.browserRequests).toMatch(/ordinary requests|solicitudes habituales|常规网站请求/);
    expect(tools.browserRequests).toMatch(/do not send your answers|no envían sus respuestas|不会将您的回答/);
    expect(disclaimers.publicApi.item1).toMatch(/search terms|términos de búsqueda|搜索词/);
  });
}

for (const [lang, locale] of Object.entries({ en, es, zh })) {
  it('separates chat transcript, structured answers, local checklists and service interruptions in ' + lang, () => {
    const {privacyPolicy: policy, disclaimers} = locale.translation;
    const inventory = privacySupplementCopy[lang as keyof typeof privacySupplementCopy].inventory;
    expect(inventory.rows[0][1]).toMatch(/citizenship|ciudadanía|公民身份/);
    expect(policy.caseData.memoryOnly.description).toMatch(/does not include the chat transcript|No se incluye la transcripción del chat|不包括聊天记录/);
    expect(policy.technical.sessions.checklists).toMatch(/immigration checklist|listas de inmigración|移民事务清单/);
    expect(policy.technical.sessions.checklists).toMatch(/clear site data|borre los datos|清除此网站的数据/);
    for (const copy of [policy.caseData.autoDelete.description, disclaimers.aiDisclosure.p4]) {
      expect(copy).toMatch(/prolonged database outage|interrupción prolongada|数据库长时间中断/);
    }
  });
}
