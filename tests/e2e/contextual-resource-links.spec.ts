import { test, expect } from '@playwright/test';
import { CONTEXTUAL_RESOURCE_LINKS as links } from '../../client/src/lib/contextual-resource-links';
import { contextualResourcesCopy } from '../../client/src/locales/contextual-resources-design';

const routes = [
  ['/immigration-guidance/raids-toolkit', 'redCards'],
  ['/immigration-guidance/know-your-rights', 'redCards'],
  ['/immigration-guidance/find-attorney', 'immigrationDirectory'],
  ['/immigration-guidance/after-deportation', 'immigrationDirectory'],
  ['/support/reentry', 'restoration'],
  ['/record-expungement', 'restoration'],
  ['/support/reputation/eligibility', 'restoration'],
] as const;
for (const language of ['en','es','zh'] as const) for (const theme of ['light','dark']) {
  test(`contextual publisher links and language labels: ${language}/${theme}`, async ({ page }, info) => {
    await page.addInitScript(({language,theme}) => {
      localStorage.setItem('i18nextLng',language);
      localStorage.setItem('public-defender-theme',theme);
    }, {language,theme});
    await page.emulateMedia({ reducedMotion:'reduce' });
    for (const [route,resource] of routes) {
      await page.goto(route);
      const block=page.getByTestId(`resource-${resource}`);
      await expect(block).toHaveCount(1);
      await expect(block).toBeVisible();
      await expect(block).toHaveAttribute('lang',language);
      const destination=block.locator(`a[href="${links[resource]}"]`);
      await expect(destination).toHaveCount(1);
      await expect(destination).toHaveAttribute('target','_blank');
      await expect(destination).toHaveAttribute('rel','noopener noreferrer');
      await expect(destination).toHaveAccessibleName(new RegExp(contextualResourcesCopy[language].newTab));
      await destination.focus(); await expect(destination).toBeFocused();
      if(resource==='redCards') {
        await expect(block.getByTestId('link-ilrc-pdf')).toHaveAttribute('href',links.redCardPdf[language]);
        await expect(block).toContainText(contextualResourcesCopy[language].pdf);
        if(route.endsWith('know-your-rights')) await expect(block).toContainText(contextualResourcesCopy[language].adaptation);
      }
      for(const width of [1280,320]) {
        await page.setViewportSize({width,height:900});
        const overflow=await block.locator('a,p,span').evaluateAll(nodes=>nodes.filter(n=>{const r=n.getBoundingClientRect();return r.width && (r.left < -1 || r.right>innerWidth+1);}).map(n=>n.textContent));
        expect(overflow).toEqual([]);
      }
      await block.screenshot({path:info.outputPath(`${resource}-${route.split('/').at(-1)}.png`)});
      if (route.endsWith('raids-toolkit')) {
        const adapted = page.getByTestId('link-opendefender-adapted-cards');
        await expect(adapted).toHaveText(contextualResourcesCopy[language].adaptedCards);
        await expect(adapted).toHaveAttribute('lang', language);
        await expect(adapted).toHaveAttribute('href', '/immigration-guidance/know-your-rights#rights-cards');
        await expect(adapted).not.toHaveAttribute('target', '_blank');
        for (const width of [1280, 320]) {
          await page.setViewportSize({ width, height: 900 });
          const bounds = (await adapted.boundingBox())!;
          expect(bounds.x).toBeGreaterThanOrEqual(0);
          expect(bounds.x + bounds.width).toBeLessThanOrEqual(width);
          expect(bounds.height).toBeGreaterThanOrEqual(44);
        }
        await adapted.focus();
        await page.keyboard.press('Enter');
        await expect(page).toHaveURL(/\/immigration-guidance\/know-your-rights#rights-cards$/);
        await expect(page.locator('#rights-cards')).toBeInViewport();
        await expect(page.getByTestId('resource-redCards')).toContainText(contextualResourcesCopy[language].adaptation);
      }
    }
    // No real provider request: verify keyboard navigation opens the intended publisher URL.
    await page.route('https://ccresourcecenter.org/**',route=>route.fulfill({body:'Publisher destination',contentType:'text/html'}));
    const popup=page.waitForEvent('popup');
    await page.getByTestId('resource-restoration').locator('a').focus();
    await page.keyboard.press('Enter');
    const opened=await popup;await opened.waitForLoadState();expect(opened.url()).toBe(links.restoration);await opened.close();
  });
}
