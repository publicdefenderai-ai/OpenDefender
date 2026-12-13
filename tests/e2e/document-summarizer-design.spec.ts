import { test, expect, type Page } from '@playwright/test';

async function setup(page: Page, language = 'en', theme = 'light') {
  await page.addInitScript(({ language, theme }) => {
    localStorage.setItem('i18nextLng', language);
    localStorage.setItem('public-defender-theme', theme);
  }, { language, theme });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.route('**/api/ai/status', route => route.fulfill({ json: { available: true } }));
  await page.route('**/api/captcha/config', route => route.fulfill({ json: { required: false } }));
}
for (const language of ['en', 'es', 'zh']) for (const theme of ['light', 'dark']) {
  test(`summary consent and upload fit 320px: ${language}/${theme}`, async ({ page }, testInfo) => {
    await setup(page, language, theme);
    await page.setViewportSize({ width: 320, height: 800 });
    await page.goto('/document-summarizer');
    await expect(page.locator('html')).toHaveAttribute('lang', language);
    await expect(page.locator('html')).toHaveClass(theme === 'dark' ? /dark/ : /light/);
    await expect(page.locator('main h1')).toBeVisible();
    await expect(page.locator('.document-tool-advisory')).toBeVisible();
    const colors = await page.evaluate(() => {
      const probe = document.createElement('span');
      probe.style.transition = 'none';
      document.body.append(probe);
      const result: Record<string, string> = {};
      for (const token of ['primary', 'ring', 'border']) {
        probe.style.color = `var(--${token})`;
        result[token] = getComputedStyle(probe).color;
      }
      probe.remove();
      return result;
    });
    await expect(page.locator('.document-tool-advisory')).toHaveCSS('border-left-width', '3px');
    await expect(page.locator('.document-tool-advisory')).toHaveCSS('border-left-color', colors.primary);
    await expect(page.locator('.document-tool-label')).toHaveCSS('color', colors.primary);
    await expect(page.locator('.document-tool-related')).toHaveCSS('border-top-width', '1px');
    await expect(page.locator('.document-tool-related')).toHaveCSS('border-top-color', colors.border);
    await expect(page.locator('.document-tool-related a').first()).toHaveCSS('color', colors.primary);
    await expect(page.getByTestId('summary-consent-continue')).toBeDisabled();
    await expect(page.locator('input[type=file]')).toHaveCount(0);
    await page.screenshot({ path: testInfo.outputPath('consent-mobile.png'), fullPage: true });
    await page.getByRole('checkbox').check();
    await page.getByTestId('summary-consent-continue').click();
    await page.getByTestId('summary-document-type').click();
    await page.getByRole('option').nth(3).click();
    await expect(page.getByRole('checkbox')).toHaveCount(0);
    await expect(page.getByTestId('summary-submit')).toBeDisabled();
    await expect(page.getByTestId('summary-image-text-note')).toBeVisible();
    const input = page.locator('input[type=file]');
    await expect(input).toHaveAttribute('accept', '.pdf,.docx,.txt,.png,.jpg,.jpeg,.webp');
    // Wait for the category menu to restore focus before moving it to the file field.
    await expect(page.getByTestId('summary-document-type')).toBeFocused();
    await input.focus();
    await expect(input).toBeFocused();
    await expect(page.locator('.summary-upload')).toHaveCSS('outline-width', '2px');
    await expect(page.locator('.summary-upload')).toHaveCSS('outline-style', 'solid');
    await expect(page.locator('.summary-upload')).toHaveCSS('outline-color', colors.ring);
    await input.setInputFiles({ name: 'fictional-meeting.txt', mimeType: 'text/plain', buffer: Buffer.from('Fictional meeting note for a design test.') });
    await expect(page.getByRole('checkbox')).not.toBeChecked();
    await expect(page.getByTestId('summary-submit')).toBeDisabled();
    await page.getByRole('checkbox').check();
    await expect(page.getByTestId('summary-submit')).toBeEnabled();
    await expect(page.locator('.summary-upload')).toContainText('fictional-meeting.txt');
    await expect(page.locator('.document-tool-related a')).toHaveCount(3);
    await expect(page.locator('.document-tool-related a').nth(2)).toHaveAttribute('href', '/directory');
    const clipped = await page.locator('.document-tool-page').evaluate(root => [...root.querySelectorAll('h1,p,label,button,a')].filter(el => {
      const r = el.getBoundingClientRect();
      return r.width > 0 && (r.left < -1 || r.right > innerWidth + 1);
    }).map(el => el.textContent));
    expect(clipped).toEqual([]);
    await page.screenshot({ path: testInfo.outputPath('upload-mobile.png'), fullPage: true });
    await page.getByTestId('summary-reset').click();
    await expect(page.getByTestId('summary-consent-continue')).toBeDisabled();
  });
}

test('summary keeps upload, result warnings and download without free-form questions', async ({ page }, testInfo) => {
  await setup(page);
  let uploadBody = '';
  await page.route('**/api/document-summary/summarize', route => {
    uploadBody = route.request().postData() || '';
    return route.fulfill({ json: { success: true, summary: {
      summary: 'A fictional meeting is scheduled.', keyPoints: ['Bring the original notice.'],
      importantDates: [{ date: '2030-01-10', description: 'Fictional test deadline', isDeadline: true }],
      legalTermsExplained: [{ term: 'Notice', explanation: 'Written information.' }],
      potentialConcerns: ['Confirm the address.'], recommendedActions: ['Review the original.'],
      documentType: 'general', pageCount: 1,
      usageMetrics: { inputTokens: 1, outputTokens: 1, estimatedCost: 0 },
    } } });
  });
  await page.goto('/document-summarizer');
  await page.getByRole('checkbox').check();
  await page.getByTestId('summary-consent-continue').click();
    await page.getByTestId('summary-document-type').click();
    await page.getByRole('option').nth(3).click();
    await expect(page.getByRole('checkbox')).toHaveCount(0);
  await page.locator('input[type=file]').setInputFiles({ name: 'fictional-meeting.txt', mimeType: 'text/plain', buffer: Buffer.from('Fictional meeting note.') });
  await expect(page.getByRole('checkbox')).not.toBeChecked();
  await expect(page.getByTestId('summary-submit')).toBeDisabled();
  await page.getByRole('checkbox').check();
  await page.getByTestId('summary-submit').click();
  await expect(page.getByText('A fictional meeting is scheduled.')).toBeVisible();
  for (const field of ['document', 'consentGiven', 'language', 'summaryType', 'permittedDocumentConfirmed']) expect(uploadBody).toContain(`name="${field}"`);
  expect(uploadBody).toContain('Fictional meeting note.');
  await expect(page.getByText('Fictional test deadline')).toBeVisible();
  await expect(page.getByText('Confirm the address.')).toBeVisible();
  await expect(page.getByText('Disclaimer', { exact: true })).toBeVisible();
  await expect(page.locator('.document-summarizer input[type=text], .document-summarizer textarea')).toHaveCount(0);
  const download = page.waitForEvent('download');
  await page.getByRole('button', { name: 'Download Summary', exact: true }).click();
  expect((await download).suggestedFilename()).toMatch(/^document-summary-.*\.txt$/);
  await page.screenshot({ path: testInfo.outputPath('summary-desktop.png'), fullPage: true });
  await page.getByTestId('button-theme').click();
  await expect(page.locator('html')).toHaveClass(/dark/);
  await page.screenshot({ path: testInfo.outputPath('summary-desktop-dark.png'), fullPage: true });
  await page.setViewportSize({ width: 320, height: 800 });
  const clipped = await page.locator('.document-summarizer').evaluate(root => [...root.querySelectorAll('p,button,input,h3')].filter(el => {
    const r = el.getBoundingClientRect();
    return r.width > 0 && (r.left < -1 || r.right > innerWidth + 1);
  }).map(el => el.textContent));
  expect(clipped).toEqual([]);
  await page.screenshot({ path: testInfo.outputPath('summary-mobile-dark.png'), fullPage: true });
});


test('image upload accepts WebP and rejects files above their format limits', async ({ page }) => {
  await setup(page);
  await page.goto('/document-summarizer');
  await page.getByRole('checkbox').check();
  await page.getByTestId('summary-consent-continue').click();
  await page.getByTestId('summary-document-type').click();
  await page.getByRole('option').first().click();
  await expect(page.getByRole('checkbox')).toHaveCount(0);
  const input = page.locator('input[type=file]');
  await input.setInputFiles({ name: 'oversized.png', mimeType: 'image/png', buffer: Buffer.alloc(5 * 1024 * 1024 + 1) });
  await expect(page.getByRole('alert')).toContainText('Maximum size is 5MB');
  await expect(page.getByTestId('summary-submit')).toBeDisabled();
  await input.setInputFiles({ name: 'oversized.txt', mimeType: 'text/plain', buffer: Buffer.alloc(1024 * 1024 + 1) });
  await expect(page.getByRole('alert')).toContainText('Maximum size is 1MB');
  await input.setInputFiles({ name: 'fictional.webp', mimeType: 'image/webp', buffer: Buffer.from('synthetic upload-selection fixture') });
  await expect(page.getByRole('checkbox')).not.toBeChecked();
  await expect(page.getByTestId('summary-submit')).toBeDisabled();
  await page.getByRole('checkbox').check();
  await expect(page.getByTestId('summary-submit')).toBeEnabled();
  await expect(page.locator('.summary-upload')).toContainText('fictional.webp');
});

test('file-first selection survives category changes and replacement always requires confirmation', async ({ page }) => {
  await setup(page);
  await page.goto('/document-summarizer');
  await page.getByRole('checkbox').check();
  await page.getByTestId('summary-consent-continue').click();
  const input = page.locator('input[type=file]');
  const box = page.getByRole('checkbox');
  const submit = page.getByTestId('summary-submit');
  const zone = page.locator('.summary-upload');
  const file = { name: 'first.txt', mimeType: 'text/plain', buffer: Buffer.from('Synthetic') };
  await input.setInputFiles(file);
  await expect(box).toHaveCount(0);
  for (const index of [0, 1]) {
    await page.getByTestId('summary-document-type').click();
    await page.getByRole('option').nth(index).click();
    await expect(zone).toContainText(file.name);
    await expect(submit).toBeDisabled();
    await box.check();
    await expect(submit).toBeEnabled();
  }
  await input.setInputFiles({ ...file, name: 'second.txt' });
  await expect(zone).toContainText('second.txt');
  await expect(submit).toBeDisabled();
  await box.check();
  const dataTransfer = await page.evaluateHandle(() => {
    const data = new DataTransfer();
    data.items.add(new File(['Synthetic'], 'third.txt', { type: 'text/plain' }));
    return data;
  });
  await zone.dispatchEvent('drop', { dataTransfer });
  await expect(zone).toContainText('third.txt');
  await expect(box).not.toBeChecked();
  await expect(submit).toBeDisabled();
});
