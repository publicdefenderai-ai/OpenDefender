import { expect, test } from '@playwright/test';
import { getPageTitle } from '../../client/src/locales/page-titles';

for (const language of ['en', 'es', 'zh']) {
  test(`Public page titles follow navigation and history: ${language}`, async ({ page }) => {
    await page.addInitScript(lang => localStorage.setItem('i18nextLng', lang), language);
    await page.goto('/directory');
    await expect(page).toHaveTitle(getPageTitle('/directory', language));
    await page.locator('a.directory-resource[href="/case-guidance"]').first().click();
    await expect(page).toHaveURL(/\/case-guidance$/);
    await expect(page).toHaveTitle(getPageTitle('/case-guidance', language));
    await page.goBack();
    await expect(page).toHaveTitle(getPageTitle('/directory', language));
    await page.goForward();
    await expect(page).toHaveTitle(getPageTitle('/case-guidance', language));
    for (const route of ['/', '/first-24-hours', '/friends-family', '/immigration-guidance', '/support/family-care', '/court-records', '/statutes', '/document-summarizer', '/for-advocates/mitigation-builder']) {
      await page.goto(route);
      await expect(page).toHaveTitle(getPageTitle(route, language));
    }
    await page.goto('/court-records?name=PRIVATE_CASE#PRIVATE_NOTE');
    await page.getByTestId('input-case-name').fill('PRIVATE_INPUT');
    await expect(page).toHaveTitle(getPageTitle('/court-records', language));
    await page.emulateMedia({ media: 'print' });
    await expect(page).toHaveTitle(getPageTitle('/court-records', language));
    await page.emulateMedia({ media: 'screen' });
    await page.goto('/terms');
    await expect(page).toHaveURL(/\/disclaimers$/);
    await expect(page).toHaveTitle(getPageTitle('/disclaimers', language));
    await page.goto('/PRIVATE_UNKNOWN');
    await expect(page.locator('#missing-page-title')).toBeVisible();
    await expect(page).toHaveTitle(getPageTitle('/not-found', language));
  });
}

for (const width of [1280, 320]) {
  test(`Changing language updates the current title without navigation at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/friends-family');
    if (width === 320) await page.getByTestId('button-menu').click();
    const selector = page.getByTestId(`select-language-${width === 320 ? 'mobile' : 'desktop'}`);
    for (const [language, expected] of [
      ['es', 'Familiares y amigos | OpenDefender'],
      ['zh', '家人和朋友 | OpenDefender'],
      ['en', 'Family and friends | OpenDefender'],
    ]) {
      await selector.selectOption(language);
      await expect(page).toHaveTitle(expected);
      await expect(page).toHaveURL(/\/friends-family$/);
    }
  });
}

test('valid mixed-case and trailing-slash URLs keep their localized page titles', async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('i18nextLng', 'es'));
  for (const path of ['/statutes/', '/STATUTES', '/StAtUtEs/?name=PRIVATE_CASE#PRIVATE_NOTE']) {
    await page.goto(path);
    await expect(page).toHaveTitle('Leyes | OpenDefender');
    await expect(page.locator('#missing-page-title')).toHaveCount(0);
  }
});
