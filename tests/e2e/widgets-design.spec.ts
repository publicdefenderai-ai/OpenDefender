import { test, expect, type Page } from '@playwright/test';
import published from '../fixtures/widgets-published';
import { widgetsDesignCopy } from '../../client/src/locales/widgets-design';

async function setup(page: Page, language = 'en', theme = 'light') {
  await page.addInitScript(({language,theme}) => {
    localStorage.setItem('i18nextLng',language); localStorage.setItem('public-defender-theme',theme);
    Object.defineProperty(navigator,'clipboard',{ configurable:true, value:{writeText:async(text:string)=>{(window as any).__copied=text;}} });
  },{language,theme});
  await page.emulateMedia({reducedMotion:'reduce'});
  await page.route('**/api/v1/glossary?*',route=>route.fulfill({json:{data:Array.from({length:7},(_,i)=>({id:String(i),term:`Fictional term ${i}`,definition:`Definition ${i}`,aliases:[]}))}}));
  await page.route('**/api/v1/search?*',route=>route.fulfill({json:{results:[{document:{id:'fixture',type:'resource',title:'Fictional result',url:'/rights-info'},highlights:[],score:1}]}}));
  await page.goto('/widgets');
}
async function choose(page:Page,id:string,option:string) {
  await page.locator(`#${id}`).click(); await page.getByRole('option',{name:option,exact:true}).click();
}
const labels={search:'Search',rights:'Rights Card',glossary:'Glossary'};
for(const language of ['en','es','zh'] as const) for(const theme of ['light','dark']) {
 test(`Widgets preserve controls and published information: ${language}/${theme}`,async({page},info)=>{
  await setup(page,language,theme);
  const root=page.locator('.widgets-page');
  await expect(root).toHaveAttribute('lang','en');
  await expect(root.locator('.widgets-related a')).toHaveCount(3);
  for(const href of ['/api-docs','/tech-docs','https://github.com/publicdefenderai-ai/OpenDefender']) await expect(root.locator(`.widgets-related a[href="${href}"]`)).toBeVisible();
  await expect(root.locator('h1')).toHaveText(`${widgetsDesignCopy[language].title} ${widgetsDesignCopy[language].accent}`);
  if(language!=='en') await expect(root).toContainText(widgetsDesignCopy[language].englishNotice);
  // Only the three introductory strings and the iframe compatibility promise are replaced.
  for(const text of published.common.slice(3)) await expect(root).toContainText(text.replace('All widgets use iframe embedding, which works on any website without JavaScript compatibility issues.','All widgets use iframe embedding. Your website must allow iframe embeds and access to the widget URL.'));
  for(const kind of ['search','rights','glossary'] as const) {
    await page.getByRole('tab',{name:labels[kind],exact:true}).click();
    const panel=page.getByRole('tabpanel');
    let rendered=await panel.innerText();
    for(const control of await panel.getByRole('combobox').all()) {
      await control.click(); rendered+=' '+await page.getByRole('listbox').innerText(); await page.keyboard.press('Escape');
      await expect(control).toBeFocused();
    }
    for(const text of published[kind]) expect(rendered.replace(/\s+/g,' ')).toContain(text);
    for(const width of [1280,375,320]) {
      await page.setViewportSize({width,height:950});
      expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
      const clipped=await root.evaluate(el=>[...el.querySelectorAll('h1,h2,h3,p,label,button,pre,a,input')].filter(e=>{const r=e.getBoundingClientRect();return r.width>0&&(r.left < -1 || r.right > innerWidth+1)}).map(e=>e.textContent));
      expect(clipped).toEqual([]);
      await page.screenshot({path:info.outputPath(`${kind}-${width}.png`),fullPage:true});
    }
  }
 });
}
test('Every widget setting reaches its own embed code and preview',async({page})=>{
 test.setTimeout(120000);
 await setup(page);
 const code=page.locator('.widgets-code-text');
 for(const kind of ['search','rights','glossary'] as const) {
  await page.getByRole('tab',{name:labels[kind],exact:true}).click();
  for(const theme of ['light','dark']) for(const lang of ['en','es']) {
   await choose(page,`${kind}-theme`,theme==='light'?'Light':'Dark');
   await choose(page,`${kind}-language`,lang==='en'?'English':'Spanish');
   for(const variant of kind==='rights'?['full','compact','mini']:kind==='search'?['false','true']:['default']) {
    if(kind==='rights') await choose(page,'rights-variant',variant==='mini'?'Mini (Button)':variant==='full'?'Full':'Compact');
    if(kind==='search') {
     const toggle=page.getByRole('switch'); if(await toggle.getAttribute('aria-checked')!==variant) await toggle.click();
    }
    const snippet=await code.innerText();
    const src=snippet.match(/src="([^"]+)"/)![1]; const url=new URL(src);
    expect(url.origin).toBe(new URL(page.url()).origin); expect(url.pathname).toBe(`/embed/${kind}`);
    expect(url.searchParams.get('theme')).toBe(theme);expect(url.searchParams.get('lang')).toBe(lang);
    expect(snippet).toContain(`width="${kind==='search'?400:420}"`);
    expect(snippet).toContain(`height="${kind==='search'?300:kind==='rights'?({full:450,compact:250,mini:60} as any)[variant]:450}"`);
    if(kind==='rights')expect(url.searchParams.get('variant')).toBe(variant);
    if(kind==='search')expect(url.searchParams.get('compact')).toBe(variant);
    const preview=page.locator('.widgets-panel').nth(1);
    await expect(preview.locator(`[lang="${lang}"]`)).toBeVisible();
    if(!(kind==='rights'&&variant==='mini')) await expect(preview.locator('.pdai-widget')).toHaveClass(theme==='dark'?/bg-gray-900/:/bg-white/);
    await page.getByRole('button',{name:'Copy',exact:true}).click();
    expect(await page.evaluate(()=>(window as any).__copied)).toBe(snippet);
    await expect(page.getByRole('status')).toHaveText('Embed code copied.');
   }
  }
 }
 // Independent selections survive switching builders; native tab keyboard behavior remains.
 await page.getByRole('tab',{name:'Search',exact:true}).focus(); await page.keyboard.press('Enter');
 await expect(page.locator('#search-theme')).toHaveText('Dark'); await expect(page.getByRole('switch')).toHaveAttribute('aria-checked','true');
 await page.keyboard.press('ArrowRight'); await expect(page.getByRole('tab',{name:'Rights Card'})).toBeFocused();
 await page.keyboard.press('Enter'); await expect(page.locator('#rights-variant')).toHaveText('Mini (Button)');
});
test('Live preview search, glossary expansion and copy failure remain usable',async({page})=>{
 await setup(page);
 const preview=()=>page.locator('.widgets-panel').nth(1);
 await preview().getByRole('textbox').fill('rights');
 await expect(preview().getByRole('link',{name:'Fictional result'})).toHaveAttribute('href',/\/rights-info$/);
 await page.getByRole('tab',{name:'Glossary',exact:true}).click();
 await preview().getByRole('button',{name:'Fictional term 0'}).click(); await expect(preview()).toContainText('Definition 0');
 await preview().getByRole('button',{name:'Show 2 more...'}).click(); await expect(preview()).toContainText('Fictional term 6');
 await preview().getByRole('textbox').fill('term 6'); await expect(preview().getByRole('button',{name:'Fictional term 0'})).toHaveCount(0);
 await page.evaluate(()=>Object.defineProperty(navigator,'clipboard',{value:{writeText:async()=>{throw new Error('denied')}}}));
 await page.getByRole('button',{name:'Copy',exact:true}).click(); await expect(page.getByRole('status')).toContainText('Select the embed code below');
 await page.locator('.widgets-code-text').focus(); await expect(page.locator('.widgets-code-text')).toBeFocused();
});
