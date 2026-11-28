import {test,expect,type Page} from '@playwright/test';
import published from '../fixtures/attorney-playbooks-published';
import {attorneyPlaybooksDesign as copy} from '../../client/src/locales/attorney-playbooks-design';
async function access(page:Page,enabled=true,verified=true,ttl=3600_000){
 await page.route('**/api/attorney/config',r=>r.fulfill({json:{success:true,enabled}}));
 await page.route('**/api/attorney/session',r=>r.fulfill({json:{success:true,isVerified:verified,expiresAt:new Date(Date.now()+ttl).toISOString(),timeRemaining:ttl/1000}}));
}
for(const language of ['en','es','zh'] as const)for(const theme of ['light','dark'])test(`playbooks ${language}/${theme}`,async({page},info)=>{
 await page.addInitScript(({language,theme})=>{localStorage.setItem('i18nextLng',language);localStorage.setItem('public-defender-theme',theme);},{language,theme});
 await access(page);let deletes=0;const requests:string[]=[];
 await page.route('**/api/attorney/playbooks?*',r=>{const category=new URL(r.request().url()).searchParams.get('category')!;requests.push(category);return r.fulfill({json:{success:true,playbooks:published.rows.filter(p=>p.category===category)}});});
 await page.goto('/attorney/playbooks');const root=page.locator('.playbook-catalog');await expect(root).toBeVisible();
 await expect(page.locator('main')).toHaveCount(1);await expect(root).toContainText(copy[language].session);await expect(root).toContainText(copy[language].estimates);
 if(language!=='en')await expect(root).toContainText(copy[language].english);
 for(const [index,category] of (['criminal','immigration'] as const).entries()){
  await root.getByRole('tab').nth(index).focus();await page.keyboard.press('Enter');
  const panel=root.getByRole('tabpanel');const rows=published.rows.filter(p=>p.category===category);
  await expect(panel.locator('.playbook-catalog-row')).toHaveCount(rows.length);
  for(const row of rows){
   const link=panel.locator(`a[href="/attorney/playbooks/${row.id}"]`);await expect(link).toBeVisible();await expect(link).toHaveAttribute('lang','en');
   await expect(link).toContainText(row.name);await expect(link).toContainText(row.tagline);if(row.typicalTimeline)await expect(link).toContainText(row.typicalTimeline);
   await expect(link).toContainText(row.difficultyLevel[0].toUpperCase()+row.difficultyLevel.slice(1));
  }
  for(const phase of published.phases[category]){
   const group=panel.locator('section').filter({has:page.getByRole('heading',{name:phase.label,exact:true})});
   await expect(group).toContainText(phase.description);
   expect(await group.locator('.playbook-catalog-row').evaluateAll(ns=>ns.map(n=>n.getAttribute('href')!.split('/').pop()))).toEqual(phase.ids.filter(id=>rows.some(p=>p.id===id)));
  }
  const nav=panel.getByRole('navigation');const jump=nav.getByRole('link').last();await jump.focus();await page.keyboard.press('Enter');
  const id=(await jump.getAttribute('href'))!;await expect(page.locator(id)).toBeFocused();
  for(const width of [1280,320]){
   await page.setViewportSize({width,height:900});
   expect(await root.locator('*').evaluateAll(ns=>ns.filter(n=>{const r=n.getBoundingClientRect();return r.width>0&&(r.left< -1||r.right>innerWidth+1);}).map(n=>n.tagName))).toEqual([]);
   await info.attach(`${category}-${language}-${theme}-${width}`,{body:await page.screenshot({fullPage:true}),contentType:'image/png'});
  }
  await page.emulateMedia({media:'print'});for(const row of rows)await expect(panel.getByRole('heading',{name:row.name,exact:true})).toBeVisible();await page.emulateMedia({media:'screen'});
 }
 expect(requests).toEqual(['criminal','immigration']);
 await page.route('**/api/attorney/session',r=>{if(r.request().method()==='DELETE')deletes++;return r.fulfill({json:{success:true,isVerified:false}});});
 await root.locator('.playbook-catalog-session button').click();await expect(page).toHaveURL(/\/attorney$/);await expect(page.getByRole('checkbox')).toHaveCount(3);expect(deletes).toBe(1);
});
test('ungrouped playbooks remain visible and navigate to their own detail',async({page})=>{
 await access(page);const extra={...published.rows[0],id:'new-playbook',name:'Additional case guide'};
 await page.route('**/api/attorney/playbooks?*',r=>r.fulfill({json:{success:true,playbooks:[...published.rows.filter(p=>p.category==='criminal'),extra]}}));
 await page.goto('/attorney/playbooks');const group=page.locator('.playbook-catalog-group').filter({has:page.getByRole('heading',{name:'Other playbooks'})});
 const link=group.getByRole('link');await expect(link).toContainText(extra.name);await link.focus();await page.keyboard.press('Enter');await expect(page).toHaveURL(/\/attorney\/playbooks\/new-playbook$/);
});
for(const language of ['en','es','zh'] as const)test(`loading, error, retry and empty ${language}`,async({page})=>{
 await page.addInitScript(l=>localStorage.setItem('i18nextLng',l),language);await access(page);
 let release!:()=>void;const ready=new Promise<void>(r=>release=r);let calls=0;
 await page.route('**/api/attorney/playbooks?*',async r=>{calls++;if(calls===1){await ready;await r.fulfill({status:503,json:{success:false,error:'Internal provider details'}});}else await r.fulfill({json:{success:true,playbooks:[]}});});
 await page.goto('/attorney/playbooks');await expect(page.locator('.playbook-catalog [role=status]')).toHaveText(copy[language].loading);release();
 const error=page.locator('.playbook-catalog [role=alert]');await expect(error).toContainText(copy[language].error);await expect(error).not.toContainText('Internal provider details');
 await error.getByRole('button',{name:copy[language].retry}).click();await expect(page.locator('.playbook-catalog [role=status]')).toHaveText(copy[language].empty);expect(calls).toBe(2);await expect(error).toHaveCount(0);
});
for(const enabled of [true,false])test(`playbook gate enabled=${enabled}`,async({page})=>{await access(page,enabled,false);await page.goto('/attorney/playbooks');await expect(page).toHaveURL(enabled?/\/attorney\/verify$/:/\/directory$/);await expect(page.locator('.playbook-catalog')).toHaveCount(0);});
