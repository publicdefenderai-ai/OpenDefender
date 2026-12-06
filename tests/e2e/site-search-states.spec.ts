import { test, expect } from '@playwright/test';
import { readFileSync } from 'node:fs';
import type { SearchResponse, SearchResult, SearchContentType } from '../../shared/search-types';

const types: SearchContentType[] = ['rights_info', 'legal_resource', 'expungement', 'diversion_program', 'glossary', 'court', 'mock_qa', 'charge'];
function result(id: string, type: SearchContentType = 'legal_resource'): SearchResult {
  return { document: { id, type, title: id, content: id, tags: [], aliases: [], url: '/directory' }, score: 10, highlights: [{ field: 'content', snippet: 'Find support and information.' }], matchedTerms: [] };
}
function response(query: string, results: SearchResult[] = [], suggestions: string[] = []): SearchResponse {
  return { query, results, totalCount: results.length, groupedResults: Object.fromEntries(types.map(type => [type, results.filter(r => r.document.type === type)])) as SearchResponse['groupedResults'], suggestions, searchTimeMs: 1 };
}
const copy = {
  en: { error: 'Search is unavailable right now.', retry: 'Try again', empty: 'No results found', hint: 'Type at least 2 characters to search', clear: 'Clear search', loading: 'Searching...' },
  es: { error: 'La búsqueda no está disponible en este momento.', retry: 'Intentar de nuevo', empty: 'No se encontraron resultados', hint: 'Escriba al menos 2 caracteres para buscar', clear: 'Borrar búsqueda', loading: 'Buscando...' },
  zh: { error: '搜索暂时不可用。', retry: '重试', empty: '未找到', hint: '输入至少2个字符进行搜索', clear: '清除搜索', loading: '搜索中...' },
};

for (const language of ['en', 'es', 'zh'] as const) for (const theme of ['light', 'dark']) {
  test(`Search distinguishes failure, retry, empty and success: ${language}/${theme}`, async ({ page }, info) => {
    await page.addInitScript(({ language, theme }) => {
      localStorage.setItem('i18nextLng', language);
      localStorage.setItem('public-defender-theme', theme);
    }, { language, theme });
    let attempts = 0;
    let releaseRetry!: () => void;
    const retryGate = new Promise<void>(resolve => { releaseRetry = resolve; });
    await page.route('**/api/site-search?*', async route => {
      const query = new URL(route.request().url()).searchParams.get('q')!;
      attempts++;
      if (attempts === 1) return route.fulfill({ status: 503, json: { message: 'Unavailable' } });
      if (attempts === 2) await retryGate;
      return route.fulfill({ json: response(query, query === 'housing' ? [result('Housing support')] : [], ['housing']) });
    });
    await page.goto('/');
    await expect(page.getByRole('button', { name: /^(Search site|Buscar en el sitio|搜索网站)$/ })).toBeVisible();
    await page.getByRole('button', { name: /^(Search site|Buscar en el sitio|搜索网站)$/ }).click();
    const dialog = page.getByRole('dialog');
    const input = dialog.getByRole('combobox');
    const text = copy[language];
    await expect(dialog.getByText(text.hint)).toBeVisible();
    await input.fill('a');
    await expect(dialog.getByText(text.hint)).toBeVisible();
    expect(attempts).toBe(0);
    await input.fill('missing');
    await expect(dialog.getByRole('alert')).toHaveText(text.error);
    await expect(dialog.getByText(text.empty, { exact: false })).toHaveCount(0);
    await expect(dialog.getByRole('listbox')).toHaveCount(0);
    for (const width of [1280, 320]) {
      await page.setViewportSize({ width, height: 844 });
      const box = await dialog.boundingBox();
      expect(box!.x).toBeGreaterThanOrEqual(-1);
      expect(box!.x + box!.width).toBeLessThanOrEqual(width + 1);
      expect(await dialog.evaluate(el => el.scrollWidth <= el.clientWidth + 1)).toBe(true);
    }
    await page.screenshot({ path: info.outputPath('error-mobile.png') });
    const retry = dialog.getByRole('button', { name: text.retry, exact: true });
    await retry.focus();
    await retry.press('Enter');
    await expect(dialog.getByRole('status')).toHaveText(text.loading);
    await expect(dialog.getByRole('alert')).toHaveCount(0);
    releaseRetry();
    await expect(dialog.getByRole('status')).toContainText(text.empty);
    await expect(input).toHaveValue('missing');
    expect(attempts).toBe(2);
    await dialog.getByRole('button', { name: 'housing', exact: true }).click();
    await expect(dialog.getByRole('option')).toHaveText(/Housing support/);
    await expect(dialog.getByRole('status')).toHaveCount(0);
    await input.press('ArrowDown');
    await expect(input).toHaveAttribute('aria-activedescendant', 'search-result-0');
    await input.fill('');
    await expect(dialog.getByRole('option')).toHaveCount(0);
    await expect(input).not.toHaveAttribute('aria-activedescendant');
    await expect(dialog.getByText(text.hint)).toBeVisible();
    await input.fill('housing');
    await expect(dialog.getByRole('option')).toBeVisible();
    await dialog.getByRole('button', { name: text.clear }).click();
    await expect(input).toBeFocused();
    await expect(input).toHaveValue('');
    await input.fill('housing');
    await expect(dialog.getByRole('option')).toBeVisible();
    await input.press('ArrowDown');
    await input.press('Enter');
    await expect(page).toHaveURL(/\/directory$/);
    await expect(dialog).toHaveCount(0);
  });
}

for (const failure of ['network', 'invalid-json', 'invalid-shape']) {
  test(`Search recovers from ${failure} without a false empty result`, async ({ page }) => {
    await page.route('**/api/site-search?*', async route => {
      if (failure === 'network') return route.abort();
      return route.fulfill({ contentType: 'application/json', body: failure === 'invalid-json' ? '<html>Unavailable</html>' : '{}' });
    });
    await page.goto('/'); await expect(page.getByRole('button', { name: /^(Search site|Buscar en el sitio|搜索网站)$/ })).toBeVisible();
    await page.getByRole('button', { name: /^(Search site|Buscar en el sitio|搜索网站)$/ }).click();
    const dialog = page.getByRole('dialog');
    await dialog.getByRole('combobox').fill('housing');
    await expect(dialog.getByRole('alert')).toHaveText(copy.en.error);
    await expect(dialog.getByText(/No results found/)).toHaveCount(0);
    await dialog.getByRole('button', { name: copy.en.clear }).click();
    await expect(dialog.getByRole('alert')).toHaveCount(0);
    await expect(dialog.getByText(copy.en.hint)).toBeVisible();
  });
}

test('Changing a query during a request cannot show or activate stale results', async ({ page }) => {
  let release!: () => void;
  const gate = new Promise<void>(resolve => { release = resolve; });
  let started!: () => void;
  const pending = new Promise<void>(resolve => { started = resolve; });
  await page.route('**/api/site-search?*', async route => {
    const q = new URL(route.request().url()).searchParams.get('q')!;
    if (q === 'old') { started(); await gate; }
    await route.fulfill({ json: response(q, [result(q)]) });
  });
  await page.goto('/'); await expect(page.getByRole('button', { name: /^(Search site|Buscar en el sitio|搜索网站)$/ })).toBeVisible();
    await page.getByRole('button', { name: /^(Search site|Buscar en el sitio|搜索网站)$/ }).click();
  const dialog = page.getByRole('dialog'); const input = dialog.getByRole('combobox');
  await input.fill('old'); await pending;
  await input.fill('new');
  await expect(dialog.getByRole('option')).toContainText('new');
  release();
  await expect(dialog.getByRole('option')).toHaveCount(1);
  await expect(dialog.getByRole('option')).toContainText('new');
  await input.fill('a');
  await expect(dialog.getByRole('listbox')).toHaveCount(0);
  await input.press('ArrowDown'); await input.press('Enter');
  await expect(page).not.toHaveURL(/\/directory$/);
});

test('Filters keep best matches reachable and reset for a new query', async ({ page }) => {
  await page.route('**/api/site-search?*', route => route.fulfill({ json: response('help', [result('Rights result', 'rights_info'), result('Records result', 'expungement'), result('Resource result')]) }));
  await page.goto('/'); await expect(page.getByRole('button', { name: /^(Search site|Buscar en el sitio|搜索网站)$/ })).toBeVisible();
    await page.getByRole('button', { name: /^(Search site|Buscar en el sitio|搜索网站)$/ }).click();
  const dialog = page.getByRole('dialog'); const input = dialog.getByRole('combobox');
  await input.fill('help');
  await expect(dialog.getByRole('option')).toHaveCount(3);
  await dialog.getByRole('button', { name: 'Records', exact: true }).click();
  await expect(dialog.getByRole('option')).toHaveCount(1);
  await expect(dialog.getByRole('option')).toContainText('Records result');
  await input.press('ArrowDown');
  await expect(input).toHaveAttribute('aria-activedescendant', 'search-result-0');
  await input.fill('other');
  await expect(dialog.getByRole('option')).toHaveCount(3);
  await expect(dialog.getByRole('button', { name: 'Show all' })).toHaveCount(0);
});

for (const theme of ['light', 'dark']) {
  test(`Shared colors resolve in ${theme} mode`, async ({ page }) => {
    await page.addInitScript(theme => localStorage.setItem('public-defender-theme', theme), theme);
    await page.goto('/');
    await expect(page.getByRole('button', { name: 'Search site' })).toBeVisible();
    const iconColors = [...readFileSync('client/src/components/ui/empty-state.tsx', 'utf8').matchAll(/color: "([^"]+)"/g)].map(match => match[1]);
    const colors = await page.evaluate(iconColors => {
      const host = document.createElement('div');
      host.style.color = 'rgb(1, 2, 3)';
      document.body.append(host);
      const probe = (className: string) => {
        const el = document.createElement('div'); el.className = className;
        el.textContent = 'Color probe'; host.append(el); return el;
      };
      const skeleton = probe('skeleton-shimmer');
      const empty = probe('empty-state-icon');
      const icons = iconColors.map(color => { const el = probe(''); el.style.color = color; return getComputedStyle(el).color; });
      const outline = probe('shadow-[0_0_0_1px_var(--border)]');
      const values = {
        skeleton: getComputedStyle(skeleton).backgroundColor,
        shimmer: getComputedStyle(skeleton, '::after').backgroundImage,
        empty: getComputedStyle(empty).color,
        icons,
        outline: getComputedStyle(outline).boxShadow,
      };
      host.remove(); return values;
    }, iconColors);
    expect(colors.skeleton).toBe(theme === 'dark' ? 'rgb(48, 40, 50)' : 'rgb(238, 230, 224)');
    expect(colors.shimmer).toContain('linear-gradient');
    expect(colors.empty).not.toBe('rgb(1, 2, 3)');
    expect(colors.icons).toHaveLength(8);
    for (const color of colors.icons) expect(color).not.toBe('rgb(1, 2, 3)');
    expect(colors.outline).not.toBe('none');
  });
}
