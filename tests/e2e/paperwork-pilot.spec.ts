import { expect, test } from '@playwright/test';
import { PDFParse } from 'pdf-parse';
import { readFile } from 'node:fs/promises';

async function extract(bytes: Buffer) {
  const reader = new PDFParse({ data: new Uint8Array(bytes) });
  try { return (await reader.getText()).text.normalize('NFKC').replace(/\s/g, ''); }
  finally { await reader.destroy(); }
}

// Synthetic local release server only. No model, credentials or real documents.
for (const lang of ['en', 'es', 'zh'] as const) for (const state of ['NY', 'TX'] as const) {
  test(state + ' paperwork through intake, saved, print and PDF in ' + lang, async ({ page, baseURL }, info) => {
    test.skip(!baseURL || !['127.0.0.1', 'localhost'].includes(new URL(baseURL).hostname));
    const ny = state === 'NY';
    const code = ny ? '120.10' : '28.03(a)(1)';
    const ref = state + '-' + code;
    const markers = {
      en: ['still unconfirmed', ny ? 'four alternatives' : 'does not establish the grade', ny ? 'each count' : 'loss amount'],
      es: ['por confirmar', ny ? 'cuatro formas' : 'no determina la clasificación', ny ? 'cada cargo' : 'monto de pérdida'],
      zh: ['仍待确认', ny ? '四款' : '无法确定指控的等级', ny ? '每项指控' : '损失金额'],
    }[lang];
    const check = (text: string) => {
      const compact = text.normalize('NFKC').replace(/\s/g, '');
      for (const phrase of [code, ...markers]) expect(compact.includes(phrase.replace(/\s/g, '')), phrase).toBeTruthy();
      expect(compact).not.toMatch(/20yearsimprisonment|placeofworship|28\.03\(f\)|�/i);
    };
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.addInitScript(l => localStorage.setItem('i18nextLng', l), lang);
    const urls: string[] = [];
    await page.route('**/*', route => {
      const req = route.request();
      urls.push(req.url() + (req.postData() ?? ''));
      if (new URL(req.url()).origin !== new URL(baseURL!).origin) return route.abort();
      return route.continue({ headers: { ...req.headers(), 'x-forwarded-proto': 'https' } });
    });
    await page.route('**/api/captcha/config', r => r.fulfill({ json: { required: false } }));
    await page.route('**/api/ai/status', r => r.fulfill({ json: { available: true } }));
    const tid = (id: string) => page.getByTestId(id);
    const click = (id: string) => tid(id).click();
    await page.goto(ny ? '/case-guidance' : '/chat?flow=case-roadmap');
    if (ny) await click('button-start-guidance');
    await click(lang === 'en' ? 'button-choose-ai' : 'button-choose-rules');
    await click('select-jurisdiction');
    await page.getByRole('option', { name: ny ? /New York|Nueva York|纽约/ : /Texas|得州|德州/ }).click();
    await click('button-next-jurisdiction');
    const search = page.locator('#charge-search');
    await search.fill('syntheticPrivacyCanary');
    await page.waitForTimeout(400);
    await search.fill(ny ? 'first degree assault' : 'criminal mischief');
    await expect(tid('paperwork-section')).toBeVisible();
    await search.fill(ny ? 'NY PL § 120.10' : 'TX Penal Code § 28.03(a)(1)');
    await expect(tid('paperwork-section')).toHaveValue(ref);
    await expect(page.locator('[data-testid^="checkbox-charge-tx-pc-28-03-"]')).toHaveCount(0);
    if (!ny && lang === 'en') {
      const compare = page.getByRole('button', { name: 'Compare specific entries' });
      await compare.click();
      const worship = tid('checkbox-charge-tx-pc-28-03-worship-damage');
      await expect(worship).toHaveAccessibleName(/place of worship.*28\.03\(f\)/i);
      await expect(worship).not.toBeChecked();
      await expect(tid('checkbox-charge-tx-pc-28-03-atm-tamper')).toHaveCount(0);
      await expect(worship.locator('..').getByRole('link').first()).toHaveAccessibleName(/28\.03/);
      await page.getByRole('button', { name: 'Hide specific entries' }).click();
    }
    await page.setViewportSize({ width: 320, height: 720 });
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
    await tid('paperwork-section').focus();
    await page.keyboard.press('Tab');
    await expect(tid('use-paperwork')).toBeFocused();
    await page.screenshot({path: info.outputPath('picker.png')});
    await page.keyboard.press('Enter');
    await expect(page.locator('#reference-selection')).toBeFocused();
    await click('button-next-case-details');
    for (const [field, index] of [['case-stage',0],['custody-status',1],['has-attorney',1]] as const) {
      await click('select-' + field);
      await page.getByRole('option').nth(index).click();
    }
    await click('button-continue-status');
    await click('button-continue-background');
    await page.locator('.case-intake .case-continue').click();
    if (!ny) await expect(page.locator('.intake-transcript')).toContainText(code);
    const response = page.waitForResponse(r => r.url().endsWith('/api/legal-guidance/rules'));
    await click('button-generate-guidance');
    const result = await response;
    expect(result.status()).toBe(200);
    expect(result.request().postDataJSON()).toMatchObject({ charges: [], chargesUnknown: true, paperworkReference: ref });
    const {guidance,sessionId} = await result.json();
    expect(guidance.generatedBy).toBe('rule-based');
    expect(guidance.caseData.paperworkReference).toBe(ref);
    expect(guidance.chargeClassifications).toEqual([]);
    expect(urls.join(' ')).not.toContain('syntheticPrivacyCanary');
    const summary = tid('paperwork-summary');
    await expect(summary).toBeVisible();
    check(await summary.innerText());
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
    await page.setViewportSize({ width: 1280, height: 850 });
    await page.emulateMedia({ media: 'print' });
    await expect(tid('print-guidance-plan')).toBeVisible();
    await page.evaluate(() => document.fonts.ready);
    check(await extract(await page.pdf({ format: 'Letter', path: info.outputPath('print.pdf') })));
    await page.emulateMedia({ media: 'screen' });
    await page.goto('/case-guidance?session=' + sessionId);
    await expect(summary).toBeVisible();
    check(await summary.innerText());
    await expect(tid('badge-guidance-mode')).toHaveText(/Rules-based|basada en reglas|规则引擎/);
    await click('button-export-pdf');
    const download = page.waitForEvent('download');
    await click('button-confirm-export');
    await (await download).saveAs(info.outputPath('export.pdf'));
    check(await extract(await readFile(info.outputPath('export.pdf'))));
  });
}
