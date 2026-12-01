import {test,expect,type Page} from '@playwright/test';
import {published} from '../fixtures/attorney-wizard-published';
import {attorneyWizardDesign as copy} from '../../client/src/locales/attorney-wizard-design';
import type {TemplateSection} from '../../shared/templates/schema';
test.use({timezoneId:'America/Los_Angeles'});
async function setup(page:Page, enabled=true, verified=true) {
 await page.route('**/api/attorney/config',r=>r.fulfill({json:{success:true,enabled}}));
 await page.route('**/api/attorney/session',r=>r.fulfill({json:{success:true,isVerified:verified,expiresAt:new Date(Date.now()+3600000).toISOString(),timeRemaining:3600}}));
 await page.route('**/api/captcha/config',r=>r.fulfill({json:{required:false,siteKey:null}}));
 await page.route('**/api/ai/status',r=>r.fulfill({json:{available:true}}));
 for(const template of published)await page.route(`**/api/attorney/templates/${template.id}`,r=>r.fulfill({json:{success:true,template}}));
}
async function bounds(page:Page) {
 expect(await page.locator('.attorney-wizard-page *').evaluateAll(ns=>ns.filter(n=>{const r=n.getBoundingClientRect();return !n.closest('[role=progressbar]')&&r.width>0&&(r.left< -1||r.right>innerWidth+1)}).map(n=>n.tagName))).toEqual([]);
}
async function fillSection(page:Page,section:TemplateSection,values:Record<string,string>) {
 const panel=page.locator('.attorney-wizard-step');await expect(panel.getByRole('heading',{name:section.name,exact:true})).toBeVisible();
 if(section.helpText)await expect(panel).toContainText(section.helpText);
 for(const input of section.inputs||[]) {
   const label=panel.locator('label').filter({hasText:input.label}).first();await expect(label).toBeVisible();
   const id=await label.getAttribute('for');const field=page.locator(`[id="${id}"]`);
   if(input.helpText){await panel.getByRole('button',{name:`Help: ${input.label}`,exact:true}).focus();await expect(page.getByRole('tooltip').filter({hasText:input.helpText})).toContainText(input.helpText);await page.keyboard.press('Escape');}
   if(input.type==='select') {
     await field.click();for(const option of input.validation?.options||[])await expect(page.getByRole('option',{name:option.label,exact:true})).toBeVisible();
     const option=input.validation!.options![0];await page.getByRole('option',{name:option.label,exact:true}).click();values[input.id]=option.value;
   } else if(input.type==='checkbox') {await field.click();values[input.id]='true';}
   else {const value=input.type==='date'?'2026-12-15':input.type==='number'?'2':input.type==='a-number'?'123-456-789':'Fictional test information for a sample draft. '.repeat(3).slice(0,input.validation?.maxLength||160);await field.fill(value);values[input.id]=value;}
 }
 await bounds(page);
}
for(const language of ['en','es','zh'] as const)for(const theme of ['light','dark'])test(`wizard full flows ${language}/${theme}`,async({page},info)=>{
 await page.addInitScript(({language,theme})=>{localStorage.setItem('i18nextLng',language);localStorage.setItem('public-defender-theme',theme)},{language,theme});
 await setup(page);const requests:any[]=[];let exports=0;
 await page.route('**/api/attorney/documents/generate',r=>{requests.push(r.request().postDataJSON());if(requests.length===1)return r.fulfill({status:503,json:{success:false,error:'Fictional generation failure'}});const template=published.find(t=>t.id===requests.at(-1).templateId)!;return r.fulfill({json:{success:true,document:{documentId:'fictional-draft',templateId:template.id,templateName:template.name,sections:[{id:'caption',name:'Caption',content:''},{id:'sample',name:'Sample section',content:'Fictional generated draft for layout testing. <script>not executable</script>'}],generatedAt:'2026-11-30',expiresAt:'2026-12-01'}}})});
 await page.route('**/api/attorney/documents/export',r=>{exports++;expect(r.request().postDataJSON()).toEqual({documentId:'fictional-draft',formData:requests.at(-1).formData});return r.fulfill({contentType:'application/vnd.openxmlformats-officedocument.wordprocessingml.document',headers:{'Content-Disposition':'attachment; filename="fictional.docx"'},body:'Fictional test download'})});
 for(const [bookIndex,template] of published.entries()) {
  await page.setViewportSize({width:1280,height:900});await page.goto(`/attorney/documents/${template.id}`);
  const root=page.locator('.attorney-wizard-page');await expect(root.locator('h1')).toHaveText(template.name);await expect(root).toContainText(template.description);await expect(root.locator('.attorney-wizard-flow')).toHaveAttribute('lang','en');await expect(page.locator('main')).toHaveCount(1);
  if(language!=='en')await expect(root).toContainText(copy[language].english);
  await expect(root.locator('[aria-current=step]')).toHaveText(bookIndex===0?'Filing Context':'Filing Court');
  await bounds(page);await info.attach(`${template.id}-${language}-${theme}-desktop`,{body:await page.screenshot({fullPage:true}),contentType:'image/png'});
  await page.setViewportSize({width:320,height:900});await bounds(page);await info.attach(`${template.id}-${language}-${theme}-mobile`,{body:await page.screenshot({fullPage:true}),contentType:'image/png'});
  await root.getByRole('button',{name:'Continue',exact:true}).click();
  await expect(root.locator('.attorney-wizard-step')).toBeFocused();const values:Record<string,string>={};
  for(const [index,section] of template.baseSections.entries()) {
   await fillSection(page,section,values);
   if(index===0) {await root.getByRole('button',{name:'Back',exact:true}).click();await root.getByRole('button',{name:'Continue',exact:true}).click();const first=section.inputs![0];const id=await root.locator('label').filter({hasText:first.label}).first().getAttribute('for');if(first.type === "select") await expect(page.locator(`[id="${id}"]`)).toContainText(first.validation!.options![0].label); else await expect(page.locator(`[id="${id}"]`)).toHaveValue(values[first.id]);}
   await root.getByRole('button',{name:bookIndex===1&&index===template.baseSections.length-1?'Generate Draft':'Continue',exact:true}).click();
  }
  if(bookIndex===0){await expect(root.getByRole('heading',{name:'Pre-Filing Verification',exact:true})).toBeVisible();const generate=root.getByRole('button',{name:'Generate Draft',exact:true});await expect(generate).toBeDisabled();await expect(root.getByRole('checkbox')).toHaveCount(6);for(const checkbox of await root.getByRole('checkbox').all())await checkbox.check();await generate.click();}
  if(bookIndex===0){await expect(root).toContainText('Fictional generation failure');await root.getByRole('button',{name:'Try Again',exact:true}).click();}
  await expect(root.getByRole('button',{name:'Download DOCX',exact:true})).toBeVisible();
  expect(requests.at(-1)).toEqual({templateId:template.id,jurisdiction:bookIndex===0?'generic':'EOIR',...(bookIndex===1?{courtType:'immigration'}:{}),formData:values,captchaToken:'not-required'});
  if(bookIndex===0)await expect(root.locator('.attorney-draft-paper')).toContainText('Tuesday, December 15, 2026');
  await bounds(page);await info.attach(`${template.id}-${language}-${theme}-preview`,{body:await page.screenshot({fullPage:true}),contentType:'image/png'});
  await expect(root.locator('.attorney-draft-paper')).toContainText('<script>not executable</script>');await expect(root.locator('.attorney-draft-paper script')).toHaveCount(0);
  await root.getByRole('button',{name:'Download DOCX',exact:true}).click();const dialog=page.getByRole('dialog');await expect(dialog).toContainText('Review before downloading');expect(exports).toBe(bookIndex);await dialog.getByRole('button',{name:'Keep reviewing'}).click();
  await root.getByRole('button',{name:'Download DOCX',exact:true}).click();const download=page.waitForEvent('download');await dialog.getByRole('button',{name:"I've reviewed this draft — Download"}).click();expect((await download).suggestedFilename()).toBe('fictional.docx');expect(exports).toBe(bookIndex+1);
  await page.setViewportSize({width:1280,height:900});await page.evaluate(()=>{(window as any).printCalls=0;window.print=()=>{(window as any).printCalls++;(window as any).dialogAtPrint=!!document.querySelector('[role="dialog"]')}});
  await root.getByRole('button',{name:'Print / Save PDF'}).click();expect(await page.evaluate(()=>(window as any).printCalls)).toBe(0);await dialog.getByRole('button',{name:"I've reviewed this draft — Download"}).click();expect(await page.evaluate(()=>(window as any).printCalls)).toBe(1);expect(await page.evaluate(()=>(window as any).dialogAtPrint)).toBe(false);
  await page.emulateMedia({media:'print'});if(language==='en'&&theme==='light'&&bookIndex===0)await page.pdf({path:info.outputPath('wizard-print.pdf'),format:'A4'});await expect(root.locator('.attorney-draft-paper')).toBeVisible();await expect(root.locator('.attorney-wizard-outline')).not.toBeVisible();await expect(root.locator('.attorney-draft-toolbar')).not.toBeVisible();await page.emulateMedia({media:'screen'});
 }
 expect(requests).toHaveLength(3);expect(requests[0]).toEqual(requests[1]);
});
for(const enabled of [true,false])test(`wizard gate ${enabled}`,async({page})=>{await setup(page,enabled,false);await page.goto('/attorney/documents/motion-to-continue');await expect(page).toHaveURL(enabled?/\/attorney\/verify$/:/\/directory$/)});
test('template load failure is localized and retryable',async({page})=>{
 await page.addInitScript(()=>localStorage.setItem('i18nextLng','es'));await setup(page);let calls=0;
 await page.route('**/api/attorney/templates/motion-to-continue',r=>++calls===1?r.fulfill({status:503,json:{error:'Internal details'}}):r.fulfill({json:{success:true,template:published[0]}}));
 await page.goto('/attorney/documents/motion-to-continue');await expect(page.getByRole('alert')).toContainText(copy.es.error);await page.getByRole('button',{name:copy.es.retry}).click();await expect(page.locator('.attorney-wizard-page h1')).toHaveText(published[0].name);
});
test('AI availability disables progression',async({page})=>{
 await setup(page);await page.route('**/api/ai/status',r=>r.fulfill({json:{available:false,reason:'Fictional maintenance notice'}}));await page.goto('/attorney/documents/motion-to-continue');await expect(page.locator('.attorney-wizard-flow')).toContainText('Fictional maintenance notice');await expect(page.getByRole('button',{name:'Continue',exact:true})).toBeDisabled();
});
test('California state and federal context and statute lookup remain available',async({page})=>{
 await setup(page);await page.goto('/attorney/documents/motion-to-continue');const root=page.locator('.attorney-wizard-page');
 await root.getByRole('combobox').click();await page.getByRole('option',{name:'California',exact:true}).click();
 await expect(root.getByRole('button',{name:'State Court',exact:true})).toBeVisible();
 await root.getByRole('combobox').nth(1).click();await page.getByRole('option',{name:'Los Angeles',exact:true}).click();
 await root.getByRole('button',{name:'Federal Court',exact:true}).focus();await page.keyboard.press('Enter');await expect(root.getByRole('button',{name:'Federal Court',exact:true})).toHaveAttribute('aria-pressed','true');await expect(root).toContainText('District');
 await root.getByRole('button',{name:'Continue',exact:true}).click();await expect(root.locator('input').first()).toHaveAttribute('placeholder',/United States District Court/);
 await root.getByRole('button',{name:'Statute Reference Tool'}).click();
 await page.route('**/api/openlaws/citation/**',r=>r.fulfill({json:{success:true,statute:{title:'Fictional statute response',citation:'18 USC § 1001',content:'Fictional statute text',jurisdiction:'US',section:'1001',url:'https://example.org/statute'}}}));
 await root.getByRole('textbox',{name:'Statute citation'}).fill('18 USC § 1001');await root.getByRole('button',{name:'Verify',exact:true}).click();await expect(root).toContainText('Fictional statute text');await expect(root.getByRole('link',{name:'View on OpenLaws'})).toHaveAttribute('href','https://example.org/statute');
});
test('required CAPTCHA still blocks the final form transition',async({page})=>{
 await setup(page);await page.route('**/api/captcha/config',r=>r.fulfill({json:{required:true,siteKey:'fictional-site-key'}}));await page.route('https://challenges.cloudflare.com/**',r=>r.fulfill({contentType:'text/javascript',body:''}));
 let generated=0;await page.route('**/api/attorney/documents/generate',r=>{generated++;return r.fulfill({json:{success:false}})});
 await page.goto('/attorney/documents/motion-to-continue');const root=page.locator('.attorney-wizard-page');await root.getByRole('button',{name:'Continue',exact:true}).click();
 for(const [index,section] of published[0].baseSections.entries()){await fillSection(page,section,{});if(index<published[0].baseSections.length-1)await root.getByRole('button',{name:'Continue',exact:true}).click();}
 await expect(root.getByRole('button',{name:'Continue',exact:true})).toBeDisabled();expect(generated).toBe(0);
});
