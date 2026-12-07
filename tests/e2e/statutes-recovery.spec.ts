import { test, expect } from '@playwright/test';
const copy = {
  en: { empty: 'No statutes were returned.', clear: 'Clear search' },
  es: { empty: 'No se devolvieron estatutos.', clear: 'Borrar búsqueda' },
  zh: { empty: '未返回任何法规。', clear: '清除搜索' },
};
const law = { title: 'Fixture statute', citation: '18 USC 1343', summary: 'Preserved summary', penalties: 'Preserved penalty' };
const live = { success: true, statute: { title: 'Fixture full text', citation: '18 USC 1343', content: 'Distinct provider text', jurisdiction: 'US' } };

for (const language of ['en', 'es', 'zh'] as const) for (const theme of ['light', 'dark']) {
  test(`Statute collection recovery and empty results: ${language}/${theme}`, async ({ page }, info) => {
    await page.addInitScript(({language, theme}) => {
      localStorage.setItem('i18nextLng', language); localStorage.setItem('public-defender-theme', theme);
    }, {language, theme});
    const requests: string[] = [];
    let failed = true;
    await page.route('**/api/statutes/**', route => {
      const url = new URL(route.request().url()); requests.push(url.pathname + url.search);
      if (failed) return route.fulfill({ status: 503, json: { success: false, error: 'Internal provider diagnostic must not be displayed' } });
      return route.fulfill({ json: { success: true, statutes: url.searchParams.get('q') === 'missing' ? [] : [law] } });
    });
    await page.goto('/statutes');
    const error = page.getByTestId('statute-response-error');
    await expect(error).toBeVisible();
    await expect(page.getByTestId('statutes-empty')).toHaveCount(0);
    await expect(error).not.toContainText('Internal provider');
    for (const width of [1280, 320]) {
      await page.setViewportSize({ width, height: 844 });
      const ratio = await error.evaluate(el => {
        const style = getComputedStyle(el);
        const luminance = (color: string) => {
          const rgb = color.match(/[\d.]+/g)!.slice(0, 3).map(Number).map(v => { v /= 255; return v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; });
          return rgb[0] * .2126 + rgb[1] * .7152 + rgb[2] * .0722;
        };
        const fg = luminance(style.color), bg = luminance(style.backgroundColor);
        return (Math.max(fg, bg) + .05) / (Math.min(fg, bg) + .05);
      });
      expect(ratio).toBeGreaterThanOrEqual(4.5);
      expect(await page.locator('.statutes-width').last().evaluate(el => el.scrollWidth <= el.clientWidth + 1)).toBe(true);
    }
    await error.scrollIntoViewIfNeeded();
    await page.screenshot({ path: info.outputPath('error-mobile.png'), animations: 'disabled' });
    failed = false;
    await page.getByTestId('button-retry-federal-statutes').click();
    await expect(page.getByTestId('card-statute-18-usc-1343')).toBeVisible();
    expect(requests).toEqual(['/api/statutes/federal', '/api/statutes/federal']);
    const query = page.getByTestId('input-search-statutes');
    await query.fill('missing'); await query.press('Enter');
    await expect(page.getByTestId('statutes-empty')).toContainText(copy[language].empty);
    await expect(error).toHaveCount(0);
    await page.getByRole('button', { name: copy[language].clear, exact: true }).click();
    await expect(query).toHaveValue(''); await expect(query).toBeFocused();
    await expect(page.getByTestId('card-statute-18-usc-1343')).toBeVisible();
    failed = true;
    await page.getByTestId('tab-state').click();
    await page.getByTestId('select-state').click();
    await page.getByRole('option', { name: 'California', exact: true }).click();
    await expect(error).toBeVisible();
    failed = false;
    await page.getByTestId('button-retry-state-statutes').click();
    await expect(page.getByTestId('select-state')).toHaveText('California');
    await expect(page.getByTestId('card-statute-18-usc-1343')).toBeVisible();
    expect(requests.filter(r => r === '/api/statutes/CA')).toHaveLength(2);
    failed = true;
    await query.fill('retry-term'); await query.press('Enter');
    await expect(error).toBeVisible();
    failed = false;
    await query.press('Enter');
    await expect(page.getByTestId('card-statute-18-usc-1343')).toBeVisible();
    await expect(query).toHaveValue('retry-term');
    expect(requests.filter(r => r === '/api/statutes/CA?q=retry-term')).toHaveLength(2);
  });
}

for (const language of ['en', 'es', 'zh']) {
  test(`The same failed live citation and reader can be retried: ${language}`, async ({ page }) => {
    await page.addInitScript(lang => localStorage.setItem('i18nextLng', lang), language);
    await page.route('**/api/statutes/federal**', route => route.fulfill({ json: {success: true, statutes: [law]} }));
    let attempts = 0;
    let release!: () => void;
    const gate = new Promise<void>(resolve => { release = resolve; });
    await page.route('**/api/openlaws/citation/**', async route => {
      attempts++;
      if (attempts === 1 || attempts === 3) return route.fulfill({status: 503, json: {success: false, error: 'Unavailable'}});
      if (attempts === 2) await gate;
      const citation = decodeURIComponent(new URL(route.request().url()).pathname.split('/').pop()!);
      return route.fulfill({json: {...live, statute: {...live.statute, citation}}});
    });
    await page.goto('/statutes');
    const card = page.getByTestId('card-statute-18-usc-1343');
    await card.getByRole('button').click();
    await expect(card.getByRole('alert')).toBeVisible();
    await expect(card).toContainText('Preserved penalty');
    await card.getByRole('alert').getByRole('button').click();
    await expect(card.getByTestId('statute-card-loading-status')).toBeVisible();
    await expect(card.getByRole('alert')).toHaveCount(0);
    release();
    await expect(card).toContainText('Distinct provider text');
    await page.getByTestId('tab-lookup').click();
    const input = page.getByTestId('input-citation-lookup');
    await input.fill('18 USC 1001'); await input.press('Enter');
    await expect(page.getByRole('tabpanel').getByRole('alert')).toBeVisible();
    await expect(input).toHaveValue('18 USC 1001');
    await page.getByTestId('button-citation-lookup').click();
    await expect(page.getByTestId('card-citation-result')).toContainText('Distinct provider text');
    expect(attempts).toBe(4);
  });
}

for (const payload of [{ success: false }, {}, {success: true, statutes: null}, {success: true, statutes: [null]}]) {
  test(`Malformed collection is an error, not empty: ${JSON.stringify(payload)}`, async ({ page }) => {
    await page.route('**/api/statutes/federal**', route => route.fulfill({json: payload}));
    await page.goto('/statutes');
    await expect(page.getByTestId('statute-response-error')).toBeVisible();
    await expect(page.getByTestId('statutes-empty')).toHaveCount(0);
  });
}
