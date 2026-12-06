import { test, expect } from '@playwright/test';

const labels = {
  en: { searchButton: 'Search site', searchTitle: 'Search this site', helpTitle: 'Keyboard Shortcuts', helpAction: 'Show keyboard shortcuts' },
  es: { searchButton: 'Buscar en el sitio', searchTitle: 'Buscar en el sitio', helpTitle: 'Atajos de teclado', helpAction: 'Mostrar atajos de teclado' },
  zh: { searchButton: '搜索网站', searchTitle: '搜索网站', helpTitle: '键盘快捷键', helpAction: '显示键盘快捷键' },
};

for (const language of ['en', 'es', 'zh'] as const) for (const theme of ['light', 'dark']) {
  test(`Search and help have independent shortcuts: ${language}/${theme}`, async ({ page }, info) => {
    await page.addInitScript(({ language, theme }) => {
      localStorage.setItem('i18nextLng', language);
      localStorage.setItem('public-defender-theme', theme);
    }, { language, theme });
    const copy = labels[language];
    await page.goto('/');
    // Count hidden-under-another-modal dialogs too: the mobile menu can
    // mount a second search button, but shortcuts must open only one dialog.
    const allDialogs = page.locator('[role="dialog"]');
    for (const width of [1280, 320]) {
      await page.setViewportSize({ width, height: 844 });
      const search = page.getByRole('button', { name: copy.searchButton, exact: true });
      const origin = width === 320 ? page.getByTestId('button-menu') : search;
      await expect(origin).toBeVisible();
      if (width === 1280) await expect(search).toHaveAttribute('aria-keyshortcuts', 'Control+k Meta+k');
      for (const key of ['Control+k', 'Meta+k']) {
        await origin.focus();
        await page.keyboard.press(key);
        await expect(allDialogs).toHaveCount(1);
        const dialog = page.getByRole('dialog', { name: copy.searchTitle, exact: true });
        await expect(dialog).toBeVisible();
        await expect(dialog.getByRole('combobox'), `${width}px ${key}: search input focus`).toBeFocused();
        // Repeated activation and help while typing must not stack dialogs.
        await page.keyboard.press(key);
        await dialog.getByRole('combobox').press('?');
        await expect(allDialogs).toHaveCount(1);
        await expect(page.getByTestId('dialog-keyboard-shortcuts')).toHaveCount(0);
        await page.keyboard.press('Escape');
        await expect(allDialogs).toHaveCount(0);
        await expect(origin).toBeFocused();
      }
      await page.keyboard.press('?');
      const help = page.getByRole('dialog', { name: copy.helpTitle, exact: true });
      await expect(help).toBeVisible();
      await expect(allDialogs).toHaveCount(1);
      await expect(help.getByTestId('shortcut-0')).toContainText(copy.searchTitle);
      await expect(help.getByTestId('shortcut-0')).toContainText('Ctrl+K / ⌘+K');
      await expect(help.getByTestId('shortcut-1')).toContainText(copy.helpAction);
      await expect(help.getByTestId('shortcut-1').locator('kbd')).toHaveText('?');
      await page.keyboard.press('Control+k');
      await page.keyboard.press('Meta+k');
      await expect(allDialogs).toHaveCount(1);
      await expect(help).toBeVisible();
      expect(await help.evaluate(el => el.scrollWidth <= el.clientWidth + 1)).toBe(true);
      if (width === 320) await page.screenshot({ path: info.outputPath('help-mobile.png'), animations: 'disabled' });
      await page.keyboard.press('Escape');
      await expect(allDialogs).toHaveCount(0);
      await expect(origin).toBeFocused();
      // Also cover shortcuts while both responsive search buttons are mounted.
      if (width === 320) {
        await origin.click();
        await search.focus();
        await page.keyboard.press('Control+k');
        await expect(allDialogs).toHaveCount(1);
        await expect(page.getByRole('dialog', { name: copy.searchTitle, exact: true })).toBeVisible();
        await page.keyboard.press('Escape');
        await expect(search).toBeFocused();
      }
      // Ordinary pointer activation is preserved after keyboard interactions.
      await search.click();
      await expect(page.getByRole('dialog', { name: copy.searchTitle, exact: true })).toBeVisible();
      await expect(allDialogs).toHaveCount(1);
      await page.keyboard.press('Escape');
      await expect(allDialogs).toHaveCount(0);
      await expect(search).toBeFocused();
    }
  });
}

test('Search shortcuts ignore composition, key-repeat and unrelated modified keys', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('button', { name: 'Search site' })).toBeVisible();
  await page.evaluate(() => {
    for (const flags of [{ isComposing: true }, { repeat: true }, { altKey: true }, { shiftKey: true }]) {
      window.dispatchEvent(new KeyboardEvent('keydown', { key: 'k', ctrlKey: true, bubbles: true, cancelable: true, ...flags }));
    }
  });
  await expect(page.locator('[role="dialog"]')).toHaveCount(0);
  await page.getByRole('button', { name: 'Search site' }).focus();
  await page.keyboard.press('Control+k');
  await expect(page.locator('[role="dialog"]')).toHaveCount(1);
});

test('Typing a question mark in a page field does not open help', async ({ page }) => {
  await page.goto('/legal-glossary');
  const field = page.getByRole('searchbox');
  await expect(field).toBeVisible();
  await field.fill('?');
  await field.press('?');
  await expect(page.locator('[role="dialog"]')).toHaveCount(0);
  // Explicit search activation works even when a page input has focus.
  await field.press('Control+k');
  await expect(page.getByRole('dialog', { name: 'Search this site' })).toBeVisible();
  await expect(page.locator('[role="dialog"]')).toHaveCount(1);
  await page.keyboard.press('Escape');
  await expect(field).toBeFocused();
});
