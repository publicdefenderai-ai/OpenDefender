import { test, expect } from '@playwright/test';
import published from '../fixtures/recap-extensions-published';
import { recapDesignCopy } from '../../client/src/locales/recap-design';
const browsers = [
 ['google-chrome','Google Chrome','https://chrome.google.com/webstore/detail/recap/oiillickanjlaeghobeeknbddaonmjnc'],
 ['microsoft-edge','Microsoft Edge','https://chrome.google.com/webstore/detail/recap/oiillickanjlaeghobeeknbddaonmjnc'],
 ['firefox','Firefox','https://addons.mozilla.org/en-US/firefox/addon/recap-195534/'],
 ['safari','Safari','https://apps.apple.com/us/app/recap/id1600281788'],
] as const;
function strings(value: unknown): string[] {
 return typeof value==='string' ? [value] : Object.values(value as object).flatMap(strings);
}
for(const language of ['en','es','zh'] as const) for(const theme of ['light','dark']) {
 test(`RECAP preserves all published content and links: ${language}/${theme}`,async({page},info)=>{
  await page.addInitScript(({language,theme})=>{localStorage.setItem('i18nextLng',language);localStorage.setItem('public-defender-theme',theme);},{language,theme});
  await page.emulateMedia({reducedMotion:'reduce'});
  await page.setViewportSize({width:1280,height:950});
  await page.goto('/recap-extensions');
  const root=page.locator('.recap-page'); const copy=published[language]; const notice=root.locator('details');
  await expect(page.locator('main')).toHaveCount(1);
  await expect(root.locator('h1')).toHaveText(copy.hero.title);
  await expect(notice).toHaveAttribute('open','');
  for(const text of strings(copy).filter(s=>!s.includes('{{browser}}'))) await expect(root).toContainText(text);
  await expect(root.locator('.recap-process li')).toHaveCount(4);
  for(const [i,key] of ['step1','step2','step3','step4'].entries()) await expect(root.locator('.recap-process li').nth(i)).toHaveText((copy.howItWorks as any)[key]);
  await expect(notice.locator('li')).toHaveCount(4);
  await expect(root.locator('.recap-benefits h3')).toHaveCount(4);
  await expect(root.locator('a')).toHaveCount(8);
  for(const [id,name,url] of browsers) {
    const link=page.getByTestId(`button-install-${id}`);
    await expect(link).toHaveAttribute('href',url);
    await expect(link).toHaveAccessibleName(`${copy.install.installFor.replace('{{browser}}',name)} (${recapDesignCopy[language].newTab})`);
  }
  const resources=['https://free.law/recap/','https://www.courtlistener.com/recap/','https://free.law/about/','/court-records'];
  for(const href of resources) await expect(root.locator(`a[href="${href}"]`)).toBeVisible();
  for(const link of await root.locator('a[target="_blank"]').all()) {
    await expect(link).toHaveAttribute('rel','noopener noreferrer');
    await expect(link).toHaveAccessibleName(new RegExp(recapDesignCopy[language].newTab));
  }
  // Disclaimer remains before the install choices in reading order.
  expect(await root.evaluate(el=>!!(el.querySelector('details')!.compareDocumentPosition(el.querySelector('.recap-install')!) & Node.DOCUMENT_POSITION_FOLLOWING))).toBe(true);
  const summary=notice.locator('summary');
  await summary.focus();await page.keyboard.press('Enter');await expect(notice).not.toHaveAttribute('open','');await expect(summary).toBeFocused();
  await page.evaluate(()=>{window.dispatchEvent(new Event('beforeprint'));window.dispatchEvent(new Event('beforeprint'));});
  await expect(notice).toHaveAttribute('open','');
  await page.evaluate(()=>window.dispatchEvent(new Event('afterprint')));await expect(notice).not.toHaveAttribute('open','');
  await page.keyboard.press('Space');await expect(notice).toHaveAttribute('open','');
  await page.evaluate(()=>{window.dispatchEvent(new Event('beforeprint'));window.dispatchEvent(new Event('afterprint'));});
  await expect(notice).toHaveAttribute('open','');
  for(const width of [1280,375,320]) {
    await page.setViewportSize({width,height:950});
    expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
    for(const step of await root.locator('.recap-process li').all()) expect(await step.evaluate(el=>el.scrollWidth<=el.clientWidth)).toBe(true);
    expect(await root.evaluate(el=>[...el.querySelectorAll('h1,h2,h3,p,li,summary,a')].filter(e=>{const r=e.getBoundingClientRect();return r.width>0&&(r.left< -1||r.right>innerWidth+1)}).map(e=>e.textContent))).toEqual([]);
    for(const link of await root.locator('.recap-browser a').all()) {const box=await link.boundingBox();expect(box!.height).toBeGreaterThanOrEqual(44);expect(box!.width).toBeGreaterThanOrEqual(44);}
    await page.evaluate(()=>scrollTo(0,0)); await page.screenshot({path:info.outputPath(`recap-${width}.png`),fullPage:true});
  }
  await page.emulateMedia({media:'print'});await expect(root.locator('.recap-notice')).toContainText(copy.disclaimer.text);
 });
}
