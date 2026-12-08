import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { getPageTitle, pageTitles, titleAliases } from '../client/src/locales/page-titles';

describe('page titles', () => {
  it('covers every static route, including redirects, without stale entries', () => {
    const app = readFileSync(new URL('../client/src/App.tsx', import.meta.url), 'utf8');
    const routes = [...new Set([...app.matchAll(/<Route path="([^"]+)"/g)].map(match => match[1]))].filter(path => !path.includes(':'));
    expect([...Object.keys(pageTitles), ...Object.keys(titleAliases)].sort()).toEqual(routes.sort());
    for (const target of Object.values(titleAliases)) expect(pageTitles[target]).toBeDefined();
  });
  it('provides a nonempty fixed label in each language for every page', () => {
    for (const labels of Object.values(pageTitles)) {
      expect(labels).toHaveLength(3);
      for (const label of labels) {
        expect(label.trim().length).toBeGreaterThan(0);
        expect(label).not.toMatch(/{{|https?:|<|>/);
      }
    }
  });
  it('supports regional language codes and a safe language fallback', () => {
    expect(getPageTitle('/statutes', 'es-MX')).toBe('Leyes | OpenDefender');
    expect(getPageTitle('/statutes', 'zh-CN')).toBe('法规 | OpenDefender');
    expect(getPageTitle('/statutes', 'fr')).toBe('Statutes | OpenDefender');
  });
  it('never puts URL details, IDs or unknown paths in a title', () => {
    for (const language of ['en', 'es', 'zh']) {
      for (const route of Object.keys(pageTitles)) {
        expect(getPageTitle(`${route}?name=PRIVATE_CASE#PRIVATE_NOTE`, language)).toBe(getPageTitle(route, language));
      }
      for (const path of ['/PRIVATE_CASE', '/attorney/documents/PRIVATE_CASE', '/attorney/playbooks/PRIVATE_CASE']) {
        expect(getPageTitle(path, language)).not.toContain('PRIVATE_CASE');
      }
    }
    expect(getPageTitle('/attorney/documents/123', 'en')).toBe('Document builder | OpenDefender');
    expect(getPageTitle('/attorney/playbooks/123', 'en')).toBe('Attorney playbook | OpenDefender');
    expect(getPageTitle('/not-a-page', 'en')).toBe('Page not found | OpenDefender');
  });
  it('matches router capitalization and one optional trailing slash without exposing URL details', () => {
    for (const route of [...Object.keys(pageTitles), ...Object.keys(titleAliases)]) {
      for (const language of ['en', 'es', 'zh']) {
        const expected = getPageTitle(route, language);
        const trailing = route === '/' ? route : `${route}/`;
        expect(getPageTitle(route.toUpperCase(), language)).toBe(expected);
        expect(getPageTitle(trailing, language)).toBe(expected);
        expect(getPageTitle(`${trailing.toUpperCase()}?name=PRIVATE_CASE#PRIVATE_NOTE`, language)).toBe(expected);
      }
    }
    expect(getPageTitle('/STATUTES/', 'en')).toBe('Statutes | OpenDefender');
    expect(getPageTitle('/ATTORNEY/DOCUMENTS/PRIVATE_ID/', 'en')).toBe('Document builder | OpenDefender');
    expect(getPageTitle('/ATTORNEY/PLAYBOOKS/PRIVATE_ID/', 'es')).toBe('Guía para abogados | OpenDefender');
    expect(getPageTitle('/STATUTES//', 'en')).toBe('Page not found | OpenDefender');
  });
  it('uses destination names for legacy links', () => {
    for (const [alias, destination] of Object.entries(titleAliases)) for (const language of ['en', 'es', 'zh']) {
      expect(getPageTitle(alias, language)).toBe(getPageTitle(destination, language));
    }
  });
});
