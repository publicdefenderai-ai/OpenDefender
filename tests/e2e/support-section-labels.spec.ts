import { expect, test } from '@playwright/test';

// These are the six routes that render ResourcePageTemplate, not just its types.
const pages = ['court-logistics', 'family-care', 'mental-health', 'personal-health', 'reentry', 'reputation'];
for (const language of ['en', 'es', 'zh']) for (const theme of ['light', 'dark']) {
  test(`Shared support section labels fit: ${language}/${theme}`, async ({ page }, info) => {
    await page.addInitScript(({ language, theme }) => {
      localStorage.setItem('i18nextLng', language);
      localStorage.setItem('public-defender-theme', theme);
    }, { language, theme });
    await page.emulateMedia({ reducedMotion: 'reduce' });
    for (const route of pages) {
      await page.goto(`/support/${route}`);
      const labels = page.locator('.editorial-section-heading > span');
      await expect(labels.first()).toBeAttached();
      const text = await labels.allTextContents();
      expect(text.length).toBeGreaterThan(0);
      for (const width of [1280, 375, 320]) {
        await page.setViewportSize({ width, height: 900 });
        await expect(labels).toHaveText(text);
        const overflow = await labels.evaluateAll(nodes => nodes.flatMap(node => {
          const box = node.getBoundingClientRect();
          const parent = node.parentElement!.getBoundingClientRect();
          const style = getComputedStyle(node);
          const crowdedLines = parseFloat(style.lineHeight) < parseFloat(style.fontSize);
          const textRange = document.createRange();
          textRange.selectNodeContents(node);
          const textOutside = [...textRange.getClientRects()].some(rect => rect.left < box.left - 1 || rect.right > box.right + 1);
          return box.left < -1 || box.right > innerWidth + 1 || box.left < parent.left - 1 || box.right > parent.right + 1 || textOutside || crowdedLines
            ? [node.textContent] : [];
        }));
        expect(overflow, `${route} at ${width}px`).toEqual([]);
      }
      if (route === 'court-logistics') {
        const faq = page.locator('#section-faq .editorial-section-heading');
        await faq.scrollIntoViewIfNeeded();
        await expect(faq).toBeVisible();
        await faq.screenshot({ path: info.outputPath(`court-faq-${language}-${theme}.png`), animations: 'disabled' });
      }
    }
  });
}
