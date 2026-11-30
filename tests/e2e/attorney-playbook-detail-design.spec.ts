import { test, expect, type Page } from '@playwright/test';
import published from '../fixtures/attorney-playbook-detail-published';
import { attorneyPlaybookDetailDesign as copy } from '../../client/src/locales/attorney-playbook-detail-design';
async function access(page: Page, enabled = true, verified = true) {
  await page.route('**/api/attorney/config', r => r.fulfill({json:{success:true,enabled}}));
  await page.route('**/api/attorney/session', r => r.fulfill({json:{success:true,isVerified:verified,expiresAt:new Date(Date.now()+3600000).toISOString(),timeRemaining:3600}}));
}
for (const language of ['en','es','zh'] as const) for (const theme of ['light','dark']) test(`detail preservation ${language}/${theme}`, async ({page}, info) => {
  await page.addInitScript(({language,theme}) => {localStorage.setItem('i18nextLng',language);localStorage.setItem('public-defender-theme',theme);},{language,theme});
  await access(page);
  for (const book of published) {
    await page.route(`**/api/attorney/playbooks/${book.id}`, r => r.fulfill({json:{success:true,playbook:book}}));
    await page.goto(`/attorney/playbooks/${book.id}`);
    const root = page.locator('.playbook-detail');
    await expect(root.getByRole('heading',{level:1})).toHaveText(book.name);
    await expect(page.locator('main')).toHaveCount(1);
    for(const text of [book.tagline,book.overview,book.typicalTimeline,...book.tags,...book.keyConsiderations]) await expect(root).toContainText(text);
    await expect(root.locator('details[open]')).toHaveCount(1);
    await expect(root.locator('.playbook-detail-meta')).toContainText(copy[language][book.difficultyLevel]);
    for (const [index, stage] of book.stages.entries()) await expect(root.getByRole('heading',{level:2,name:`${index + 1}. ${stage.name}`,exact:true})).toBeVisible();
    for (const [index, stage] of book.stages.entries()) {
      const section = root.locator('.playbook-detail-stage').nth(index);
      await expect(section.getByRole('heading',{level:2})).toHaveText(`${index + 1}. ${stage.name}`);
      await expect(section.locator('summary h2')).toHaveCount(0);
      const jump = root.getByRole('navigation').getByRole('link',{name:stage.name,exact:true});
      await jump.focus(); await page.keyboard.press('Enter');
      await expect(section.locator('summary')).toBeFocused();
      await expect(section.locator('details')).toHaveAttribute('open','');
      for(const text of [stage.name,stage.timeline,stage.description,...stage.pitfalls,...(stage.clientGuidance?[stage.clientGuidance]:[])]) await expect(section).toContainText(text);
      for(const action of stage.keyActions) {
        const row=section.locator('.playbook-detail-actions li').filter({hasText:action.text});
        await expect(row.locator('.playbook-detail-priority')).toHaveText(action.priority === 'standard' ? '' : copy[language][action.priority]);
        if('deadline' in action) await expect(row).toContainText(action.deadline!);
      }
      for(const template of stage.relevantTemplates) {
        await expect(section.getByRole('link',{name:template.name,exact:true})).toHaveAttribute('href',`/attorney/documents/${template.templateId}`);
        await expect(section).toContainText(template.relevance);
      }
      if('jurisdictionVariations' in stage) for(const item of stage.jurisdictionVariations || []) {
        await expect(section).toContainText(item.states.join(', ')); await expect(section).toContainText(item.note);
      }
    }
    for(const note of book.jurisdictionNotes) {
      await expect(root).toContainText(note.topic);
      for(const item of note.variations) {await expect(root).toContainText(item.states.join(', '));await expect(root).toContainText(item.note);}
    }
    await expect(root.getByRole('heading',{level:1})).toHaveAttribute('lang','en');
    // Printing expands everything and restores the reader's exact previous selection.
    await root.locator('details summary').first().click();
    const before=await root.locator('details').evaluateAll(ns=>ns.map(n=>(n as HTMLDetailsElement).open));
    await page.evaluate(()=>window.dispatchEvent(new Event('beforeprint')));
    await page.emulateMedia({media:'print'});
    await expect(root.getByRole('heading',{level:1})).toBeVisible();
    await expect(root.getByText(book.overview,{exact:true})).toBeVisible();
    await expect(root.locator('details[open]')).toHaveCount(book.stages.length);
    for(const stage of book.stages) await expect(root.getByText(stage.description,{exact:true})).toBeVisible();
    await page.emulateMedia({media:'screen'});
    await page.evaluate(()=>window.dispatchEvent(new Event('afterprint')));
    expect(await root.locator('details').evaluateAll(ns=>ns.map(n=>(n as HTMLDetailsElement).open))).toEqual(before);
    for(const width of [1280,320]) {
      await page.setViewportSize({width,height:900});
      expect(await root.locator('*').evaluateAll(ns=>ns.filter(n=>{const r=n.getBoundingClientRect();return r.width>0&&(r.left< -1||r.right>innerWidth+1)}).map(n=>n.tagName))).toEqual([]);
      await info.attach(`${book.id}-${language}-${theme}-${width}`,{body:await page.screenshot({fullPage:true}),contentType:'image/png'});
    }
  }
  let deletes=0;
  await page.route('**/api/attorney/session',r=>{if(r.request().method()==='DELETE')deletes++;return r.fulfill({json:{success:true,isVerified:false}})});
  await page.getByRole('button',{name:copy[language].end,exact:true}).click();await expect(page).toHaveURL(/\/attorney$/);expect(deletes).toBe(1);
});
for(const language of ['en','es','zh'] as const) test(`detail loading and recovery ${language}`,async({page})=>{
  await page.addInitScript(l=>localStorage.setItem('i18nextLng',l),language);await access(page);
  let release!:()=>void;const pending=new Promise<void>(r=>release=r);let calls=0;
  await page.route('**/api/attorney/playbooks/arraignment',async r=>{calls++;if(calls===1){await pending;await r.fulfill({status:404,json:{success:false,error:'Internal details'}})}else await r.fulfill({json:{success:true,playbook:published[0]}})});
  await page.goto('/attorney/playbooks/arraignment');await expect(page.locator('.playbook-detail [role=status]')).toHaveText(copy[language].loading);release();
  await expect(page.locator('.playbook-detail [role=alert]')).toHaveText(copy[language].error);
  await page.getByRole('button',{name:copy[language].retry}).click();await expect(page.locator('.playbook-detail h1')).toHaveText(published[0].name);expect(calls).toBe(2);
});
for(const enabled of [true,false])test(`detail gate ${enabled}`,async({page})=>{await access(page,enabled,false);await page.goto('/attorney/playbooks/arraignment');await expect(page).toHaveURL(enabled?/\/attorney\/verify$/:/\/directory$/);await expect(page.locator('.playbook-detail')).toHaveCount(0)});
