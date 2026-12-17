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
