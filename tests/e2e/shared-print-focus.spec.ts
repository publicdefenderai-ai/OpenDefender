import { test, expect } from '@playwright/test';

const pages = [
  ['/mission-statement', '.mission-page'],
  ['/privacy-policy', '.policy-document'],
  ['/disclaimers', '.policy-document'],
  ['/legal-glossary', '.glossary-reader'],
  ['/document-library', '.library-reader'],
  ['/recap-extensions', '.recap-page'],
  ['/support/reentry', '.reentry-page'],
] as const;

for (const language of ['en', 'es', 'zh']) for (const theme of ['light', 'dark']) {
  test(`Shared reading pages retain print content and keyboard focus: ${language}/${theme}`, async ({ page }, info) => {
    test.setTimeout(120_000);
    await page.addInitScript(({ language, theme }) => {
      localStorage.setItem('i18nextLng', language);
      localStorage.setItem('public-defender-theme', theme);
    }, { language, theme });
    await page.emulateMedia({ reducedMotion: 'reduce' });
    for (const [route, selector] of pages) {
      await page.goto(route);
      const root = page.locator(selector);
      const heading = root.locator('h1');
      await expect(heading).toBeVisible();
      await expect(heading).toHaveCSS('color', theme === 'dark' ? 'rgb(250, 243, 236)' : 'rgb(48, 35, 51)');
      const title = await heading.innerText();
      const link = root.locator('a[href]').filter({ visible: true }).first();
      await expect(link).toBeVisible();
      // Reach the link with a real Tab transition, rather than a mouse click.
      await link.focus(); await page.keyboard.press('Shift+Tab'); await page.keyboard.press('Tab');
      await expect(link).toBeFocused();
      expect(await link.evaluate(el => el.matches(':focus-visible'))).toBe(true);
      const focus = await link.evaluate(el => {
        const s = getComputedStyle(el);
        return { style: s.outlineStyle, width: parseFloat(s.outlineWidth), color: s.outlineColor };
      });
      expect(focus.style, `${route}: visible keyboard outline`).toBe('solid');
      expect(focus.width).toBeGreaterThanOrEqual(2);
      expect(focus.color).not.toBe('rgba(0, 0, 0, 0)');
      if (route === '/mission-statement' && language === 'en') await page.screenshot({ path: info.outputPath(`keyboard-focus-${theme}.png`) });
      await page.setViewportSize({ width: 320, height: 844 });
      await link.focus(); await page.keyboard.press('Shift+Tab'); await page.keyboard.press('Tab');
      await expect(link).toBeFocused();
      expect(await link.evaluate(el => getComputedStyle(el).outlineStyle)).toBe('solid');
      const bounds = await link.boundingBox();
      expect(bounds!.x).toBeGreaterThanOrEqual(0);
      expect(bounds!.x + bounds!.width).toBeLessThanOrEqual(321);
      await page.setViewportSize({ width: 1280, height: 900 });
      if (route === '/legal-glossary' || route === '/document-library') await root.locator('details').first().locator('summary').click();
      const screenColor = await heading.evaluate(el => getComputedStyle(el).color);
      await page.emulateMedia({ media: 'print' });
      await expect(heading).toHaveCSS('color', 'rgb(0, 0, 0)');
      await expect(heading).toBeVisible();
      await expect(heading).toHaveText(title, { useInnerText: true });
      await expect(page.locator('.design-header')).toBeHidden();
      await expect(page.locator('.design-footer')).toBeHidden();
      await expect(page.locator('.editorial-mobile-nav')).toBeHidden();
      expect(await link.evaluate(el => getComputedStyle(el).outlineStyle)).toBe('none');
      const contrast = await root.locator('h1,h2,p,li').evaluateAll(elements => {
        const luminance = (color: string) => {
          const channels = color.match(/[\d.]+/g)!.slice(0, 3).map(Number).map(v => {
            const x = v / 255; return x <= .04045 ? x / 12.92 : ((x + .055) / 1.055) ** 2.4;
          });
          return .2126 * channels[0] + .7152 * channels[1] + .0722 * channels[2];
        };
        return elements.filter(el => el.checkVisibility() && el.textContent?.trim()).map(el => ({
          text: el.textContent!.slice(0, 65), ratio: 1.05 / (luminance(getComputedStyle(el).color) + .05),
        })).filter(result => result.ratio < 4.5);
      });
      expect(contrast, `${route}: readable text on white paper`).toEqual([]);
      if (route === '/recap-extensions') {
        await expect(root.locator('a[href="https://free.law/recap/"]')).toBeVisible();
        if (language === 'en' && theme === 'dark') await page.pdf({ path: info.outputPath('recap-print.pdf'), format: 'A4', margin: { top: '12mm', bottom: '12mm', left: '12mm', right: '12mm' }, printBackground: true });
      }
      if (route === '/privacy-policy' && language === 'es' && theme === 'dark') await page.pdf({ path: info.outputPath('privacy-print.pdf'), format: 'A4', margin: { top: '12mm', bottom: '12mm', left: '12mm', right: '12mm' }, printBackground: true });
      await page.emulateMedia({ media: 'screen' });
      await expect(page.locator('html')).toHaveClass(new RegExp(`\\b${theme}\\b`));
      await expect(heading).toHaveCSS('color', screenColor);
    }
  });
}
