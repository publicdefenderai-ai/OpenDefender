import { test, expect } from '@playwright/test';
import { stateResourcesCopy } from '../../client/src/locales/state-resources-design';
import { contextualResourcesCopy } from '../../client/src/locales/contextual-resources-design';
import { STATE_RESOURCE_LINKS as links } from '../../client/src/lib/state-resource-links';

for (const language of ['en', 'es', 'zh'] as const) for (const theme of ['light', 'dark']) {
  test(`State resources and court language assistance: ${language}/${theme}`, async ({ page }, info) => {
    const copy = stateResourcesCopy[language];
    await page.addInitScript(({ language, theme }) => {
      localStorage.setItem('i18nextLng', language);
      localStorage.setItem('public-defender-theme', theme);
    }, { language, theme });
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/support/reentry');
    const stateResources = page.getByTestId('state-reentry-resources');
    await expect(stateResources.getByRole('heading', { name: copy.states })).toBeVisible();
    await expect(page.getByRole('heading', { name: copy.national })).toBeVisible();
    await expect(stateResources.locator('a')).toHaveAttribute('href', links.maReentry);
    await expect(stateResources).toContainText(copy.reentryDescription);
    await expect(page.locator('a[href="https://www.211.org/"]')).toBeVisible();

    await page.goto('/directory');
    const query = page.getByRole('searchbox');
    await query.fill(copy.reentry);
    await expect(page.locator('.directory-group')).toHaveCount(1);
    await expect(page.locator('.directory-group h2')).toContainText(copy.states);
    await expect(page.locator('.directory-resource')).toHaveAttribute('href', links.maReentry);
    await query.fill(copy.languageTitle);
    const internal = page.locator('.directory-resource');
    await expect(internal).toHaveAttribute('href', '/support/court-logistics#language-assistance');
    await internal.focus(); await page.keyboard.press('Enter');
    const assistance = page.getByTestId('language-assistance');
    await expect(assistance).toBeInViewport();
    await expect(assistance).toHaveAttribute('lang', language);
    for (const title of [copy.prepareTitle, copy.stateTitle, copy.federalTitle, copy.immigrationTitle, copy.disabilityTitle, copy.states]) {
      await expect(assistance.getByRole('heading', { name: title, exact: true })).toBeVisible();
    }
    for (const text of [...copy.prepare, copy.contact, copy.distinction, copy.interpreterDescription]) await expect(assistance).toContainText(text);
    for (const key of ['stateLanguage', 'federalLanguage', 'immigrationLanguage', 'maLanguage', 'maInterpreterInterview', 'maAccessibility'] as const) {
      const link = assistance.locator(`a[href="${links[key]}"]`);
      await expect(link).toHaveAttribute('target', '_blank');
      await expect(link).toHaveAttribute('rel', 'noopener noreferrer');
      await expect(link).toHaveAccessibleName(new RegExp(contextualResourcesCopy[language].newTab));
    }
    // New resource panels remain readable at both widths and on paper.
    for (const width of [1280, 320]) {
      await page.setViewportSize({ width, height: 900 });
      expect(await assistance.locator('h2,h3,h4,p,li,a').evaluateAll(nodes => nodes.filter(n => {
        const r = n.getBoundingClientRect(); return r.width && (r.left < -1 || r.right > innerWidth + 1);
      }).map(n => n.textContent))).toEqual([]);
    }
    await assistance.screenshot({ path: info.outputPath('language-assistance.png') });
    await page.emulateMedia({ media: 'print' });
    await expect(assistance).toBeVisible();
    await expect(assistance.locator(`a[href="${links.maInterpreterInterview}"]`)).toBeVisible();
    await page.emulateMedia({ media: 'screen' });
    // External navigation is mocked: never submit user details to providers.
    await page.context().route('https://courtformsonline.org/**', route => route.fulfill({ body: 'External resource', contentType: 'text/html' }));
    const popupPromise = page.waitForEvent('popup');
    await assistance.locator(`a[href="${links.maInterpreterInterview}"]`).focus();
    await page.keyboard.press('Enter');
    const popup = await popupPromise; await popup.waitForLoadState();
    expect(popup.url()).toBe(links.maInterpreterInterview);
    await expect(popup.getByText('External resource', { exact: true })).toBeVisible();
    await popup.close();

    await page.goto('/support/court-logistics/court-date-guide');
    await page.getByTestId('language-assistance-link').getByRole('link').click();
    await expect(page).toHaveURL(/court-logistics#language-assistance$/);
    await expect(assistance).toBeInViewport();

    await page.goto('/support/finances#court-fees');
    await expect(page.getByTestId('ma-waiver-resources')).toHaveCount(0);
    for (const state of ['Massachusetts', 'Texas', 'Massachusetts']) {
      await page.getByRole('combobox').click();
      await page.getByRole('option', { name: state, exact: true }).click();
      const waiver = page.getByTestId('ma-waiver-resources');
      if (state === 'Texas') { await expect(waiver).toHaveCount(0); continue; }
      await expect(waiver).toBeVisible();
      await expect(waiver).toHaveAttribute('lang', language);
      await expect(waiver).toContainText(copy.waiverDescription);
      await expect(waiver).toContainText(copy.waiverNote);
      await expect(waiver.locator('a').nth(0)).toHaveAttribute('href', links.maWaiver);
      await expect(waiver.locator('a').nth(1)).toHaveAttribute('href', links.maWaiverInterview);
      await expect(page.locator('.finances-state')).not.toContainText('MPC 301');
      await expect(page.locator('.finances-state')).toContainText('necessities');
    }
    for (const width of [1280, 320]) {
      await page.setViewportSize({ width, height: 900 });
      expect(await page.getByTestId('ma-waiver-resources').locator('h5,p,a').evaluateAll(nodes => nodes.filter(n => {
        const r=n.getBoundingClientRect(); return r.width && (r.left < -1 || r.right > innerWidth+1);
      }).map(n => n.textContent))).toEqual([]);
    }
    await page.getByTestId('ma-waiver-resources').screenshot({ path: info.outputPath('ma-waiver.png') });
  });
}
