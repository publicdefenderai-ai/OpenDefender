import { test, expect } from '@playwright/test';
import { letterTypes, buildLetter } from '../../shared/neutral-letter-templates';
for (const language of ['en', 'es', 'zh'] as const) for (const theme of ['light', 'dark']) {
  test(`local letters preserve privacy and fit mobile: ${language}/${theme}`, async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 800 });
    await page.addInitScript(({ language, theme }) => {
      localStorage.setItem('i18nextLng', language);
      localStorage.setItem('public-defender-theme', theme);
      Object.defineProperty(navigator, 'clipboard', { value: { writeText: async (value: string) => { (window as any).copiedLetter = value; } } });
    }, { language, theme });
    await page.emulateMedia({ reducedMotion: 'reduce' });
    const submissions: string[] = [];
    page.on('request', request => { if (request.method() === 'POST') submissions.push(request.url()); });
    await page.goto('/letter-generator');
    for (const letterType of letterTypes) {
      await page.getByTestId(`letter-type-${letterType}`).click();
      await expect(page.getByTestId('letter-generate')).toBeDisabled();
      await expect(page.locator('.letter-intake input,.letter-intake textarea')).toHaveCount(0);
      await page.locator('#letter-response').selectOption('written');
      await page.getByTestId('letter-generate').click();
      const expected = buildLetter({ letterType, language, answers: { response: 'written' } });
      await expect(page.getByTestId('letter-draft')).toHaveText(expected.letter);
      await page.getByTestId('letter-copy').click();
      expect(await page.evaluate(() => (window as any).copiedLetter)).toContain(expected.letter);
      const clipped = await page.locator('.letter-workspace').evaluate(root => [...root.querySelectorAll('button,p,h2,select,pre')].filter(el => { const r = el.getBoundingClientRect(); return r.width > 0 && (r.left < -1 || r.right > innerWidth + 1); }).map(el => el.textContent));
      expect(clipped).toEqual([]);
      if (letterType === letterTypes[0]) {
        const popupPromise = page.waitForEvent('popup');
        await page.getByTestId('letter-print').click();
        const popup = await popupPromise;
        await expect(popup.locator('body')).toContainText(expected.letter);
        await expect(popup.locator('body')).toContainText(expected.tips[0]);
        await popup.close();
      }
      await page.getByTestId('letter-reset').click();
    }
    expect(submissions).toEqual([]);
  });
}
