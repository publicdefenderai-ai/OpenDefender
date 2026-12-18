import { expect, test, type Page } from '@playwright/test';
import { PDFParse } from 'pdf-parse';

// Test-only generated content. Production questions, generators and eligibility are not bypassed.
const guidance = {
  overview: 'Design fixture: a complete roadmap for testing presentation.',
  caseData: { jurisdiction: 'OR', caseStage: 'pretrial', custodyStatus: 'released', hasAttorney: false, charges: '' },
  generatedAt: '2026-10-27T12:00:00Z',
  immediateActions: [{ action: 'Fixture practical step', urgency: 'high', treatment: 'practical' }, ...['urgent', 'high', 'medium', 'low'].map(urgency => ({ action: `Fixture legal information ${urgency}`, urgency, treatment: 'legal-information' }))],
  criticalAlerts: ['Fixture critical warning'], warnings: ['Fixture caution'],
  rights: ['Fixture rights reminder'],
  resources: [{ type: 'Fixture resource', description: 'Fixture resource description', contact: 'https://example.org' }],
  timeline: [{ stage: 'Fixture stage', description: 'Fixture stage description', timeframe: 'Varies', completed: false, isEstimate: true }],
  deadlines: [{ event: 'Fixture deadline', timeframe: 'Confirm locally', description: 'Fixture deadline details', priority: 'high', isEstimate: true }],
  uncertainties: [{ area: 'Fixture uncertainty', note: 'Fixture uncertainty details' }],
  evidenceToGather: ['Fixture document'], courtPreparation: ['Fixture preparation'], avoidActions: ['Fixture avoid action'], nextSteps: ['Fixture next step'],
};
async function setup(page: Page, language = 'en', theme = 'light') {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.addInitScript(({ language, theme }) => {
    localStorage.setItem('i18nextLng', language);
    localStorage.setItem('public-defender-theme', theme);
  }, { language, theme });
  await page.route('**/api/ai/status', route => route.fulfill({ json: { available: true } }));
  await page.route('**/api/captcha/config', route => route.fulfill({ json: { required: false } }));
  await page.route('**/api/legal-guidance/design-results', route => route.fulfill({ json: { success: true, guidance } }));
}
async function settlePage(page: Page) {
  await expect.poll(() => page.locator('main').last().evaluate(node => {
    for (let parent: Element | null = node; parent; parent = parent.parentElement) {
      if (Number(getComputedStyle(parent).opacity) < 1) return false;
    }
    return true;
  })).toBe(true);
}
async function checkBounds(page: Page, selector: string) {
  const clipped = await page.locator(selector).evaluateAll(nodes => nodes.filter(n => {
    const r = n.getBoundingClientRect();
    return r.width > 0 && (r.left < -1 || r.right > innerWidth + 1);
  }).map(n => n.textContent?.slice(0, 100)));
  expect(clipped).toEqual([]);
}
for (const language of ['en', 'es', 'zh']) for (const theme of ['light', 'dark']) {
  test(`results navigation, content and printing at 320px: ${language}/${theme}`, async ({ page }, testInfo) => {
    await setup(page, language, theme);
    await page.setViewportSize({ width: 320, height: 844 });
    await page.goto('/case-guidance?session=design-results');
    const dashboard = page.getByTestId('guidance-dashboard');
    await expect(dashboard).toBeVisible();
    await expect(page.locator('html')).toHaveClass(new RegExp(`\\b${theme}\\b`));
    await expect(dashboard).not.toContainText('design.guidance');
    const urgencyLabels = { en: ['Urgent', 'High priority', 'Medium priority', 'Low priority'], es: ['Urgente', 'Prioridad alta', 'Prioridad media', 'Prioridad baja'], zh: ['紧急', '高优先级', '中优先级', '低优先级'] };
    for (const [index, label] of urgencyLabels[language as keyof typeof urgencyLabels].entries()) await expect(page.getByTestId(`badge-legal-information-${index}`)).toHaveText(label);
    const titles = { en: 'Case Roadmap: OR', es: 'Hoja de ruta del caso: OR', zh: '案件路线图：OR' };
    await expect(dashboard.getByRole('heading', { level: 1 })).toHaveText(titles[language as keyof typeof titles]);
    const notice = page.getByTestId('guidance-privacy-notice');
    await expect(notice).toHaveAttribute('role', 'note');
    await expect(notice).toHaveCSS('border-left-width', '4px');
    await expect(notice).not.toHaveCSS('background-color', 'rgba(0, 0, 0, 0)');
    await expect(page.getByTestId('guidance-privilege-warning')).toHaveCSS('font-size', '14px');
    await expect(page.getByTestId('guidance-privilege-warning')).toHaveCSS('font-weight', '600');
    expect(await dashboard.locator('[class*="uppercase"]').count()).toBe(0);

    await expect(page.getByTestId('critical-alert-0')).toHaveText('Fixture critical warning');
    await expect(page.getByTestId('text-guidance-overview')).toHaveText(guidance.overview);
    const destinations = ['guidance-overview', 'practical-action-plan', 'guidance-timeline', 'guidance-rights', 'guidance-resources'];
    const links = page.locator('.guidance-section-nav button');
    await expect(links).toHaveCount(destinations.length);
    for (let i = 0; i < destinations.length; i++) {
      await links.nth(i).click();
      await expect(page.locator(`#${destinations[i]}`)).toBeFocused();
    }
    const checkbox = page.getByTestId('checkbox-practical-action-0');
    await checkbox.click();
    await expect(checkbox).toHaveAttribute('data-state', 'checked');
    await checkBounds(page, '.guidance-results :is(button,p,h1,h2,h3,nav,[role=checkbox])');
    await expect(dashboard).toContainText('Fixture uncertainty details');
    await page.getByTestId('collapsible-uncertainties').click();
    await expect(dashboard).not.toContainText('Fixture uncertainty details');
    if (language === 'en') await notice.screenshot({ path: testInfo.outputPath(`privilege-notice-${theme}.png`) });
    await page.evaluate(() => scrollTo(0, 0));
    await settlePage(page);
    if (language === 'en') await page.screenshot({ path: testInfo.outputPath(`case-results-${theme}-mobile.png`) });
    await page.emulateMedia({ media: 'print' });
    await expect(dashboard).toBeHidden();
    const plan = page.getByTestId('print-guidance-plan');
    await expect(plan).toBeVisible();
    for (const text of [guidance.overview, 'Fixture critical warning', 'Fixture rights reminder', 'Fixture resource description', 'Fixture uncertainty details']) await expect(plan).toContainText(text);
  });
}
for (const language of ['en', 'es', 'zh']) test(`desktop export retains confirmation and readable PDF priority markers: ${language}`, async ({ page }, testInfo) => {
  await setup(page, language);
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto('/case-guidance?session=design-results');
  await expect(page.getByTestId('guidance-dashboard')).toBeVisible();
  await settlePage(page);
  await page.screenshot({ path: testInfo.outputPath('case-results-desktop.png') });
  await page.getByTestId('button-export-pdf').click();
  await expect(page.getByRole('alertdialog')).toBeVisible();
  const downloadPromise = page.waitForEvent('download');
  await page.getByTestId('button-confirm-export').click();
  const download = await downloadPromise;
  expect(download.suggestedFilename()).toMatch(/\.pdf$/);
  const stream = await download.createReadStream();
  const chunks: Buffer[] = [];
  for await (const chunk of stream!) chunks.push(Buffer.from(chunk));
  const bytes = Buffer.concat(chunks);
  expect(bytes.subarray(0, 5).toString()).toBe('%PDF-');
  await download.saveAs(testInfo.outputPath('export.pdf'));
  const parser = new PDFParse({ data: new Uint8Array(bytes) });
  try {
    const text = (await parser.getText()).text.replace(/\s+/g, ' ');
    const priorities = language === 'zh' ? ['紧急', '高优先级', '中优先级', '低优先级'] : language === 'es' ? ['URGENTE', 'ALTA', 'MEDIA', 'BAJA'] : ['URGENT', 'HIGH', 'MEDIUM', 'LOW'];
    for (const urgency of priorities) expect(text).toContain(`> ${urgency}`);
    if (language === 'zh') {
      for (const fragment of ['您的案件路线图', '生成日期', '您的案件信息', '审前程序', '保释获释', '估算时间范围说明', '尚不确定的事项', '法律资源与联系方式', '第 1 页，共']) expect(text).toContain(fragment);
      for (const stale of ['Your Case Roadmap', 'Your Case Information', 'Areas of Uncertainty', '> MEDIUM', 'Page 1 of']) expect(text).not.toContain(stale);
    }
    expect(text).not.toContain('%¸');
    expect(text).toContain(guidance.overview);
  } finally {
    await parser.destroy();
  }
});
test('Chinese PDF translates document and collateral labels without rewriting supplied case content', async ({ page }, testInfo) => {
  await setup(page, 'zh');
  await page.route('**/api/legal-guidance/design-results', route => route.fulfill({ json: { success: true, guidance: {
    ...guidance,
    caseData: { ...guidance.caseData, caseStage: 'arrest', custodyStatus: 'bail', hasAttorney: null },
    chargeClassifications: [{ id: 'or-driving-while-suspended-misdemeanor', name: 'Driving While Suspended or Revoked', classification: 'misdemeanor', code: '811.182' }],
    collateralConsequences: [{ category: 'housing', consequence: 'Saved housing qualification', timing: 'Only if the stated condition applies', actionNote: 'Saved discussion topic' }],
    mockQA: [{ question: 'Saved practice question', suggestedResponse: 'Saved response', explanation: 'Saved qualification' }],
  } } }));
  await page.goto('/case-guidance?session=design-results');
  await page.getByTestId('button-export-pdf').click();
  const pending = page.waitForEvent('download');
  await page.getByTestId('button-confirm-export').click();
  const download = await pending;
  const path = testInfo.outputPath('chinese-complete.pdf');
  await download.saveAs(path);
  const { readFile } = await import('node:fs/promises');
  const parser = new PDFParse({ data: new Uint8Array(await readFile(path)) });
  try {
    const text = (await parser.getText()).text.replace(/\s+/g, ' ');
    for (const fragment of ['缴纳保释金后获释', '未提供', '轻罪', '您可能收到的文件', '文件', '用途', '刑罚之外：其他可能受到影响的事项', '住房', '领域', '后果', '何时', '可采取的行动', '案件练习问题', '参考回答', '传票/罚单', '逮捕令', '财物收据', '入监文件', '米兰达权利告知书', '提审通知', 'Saved housing qualification', 'Only if the stated condition applies', 'Saved discussion topic', 'Saved practice question', 'Saved response', 'Saved qualification', 'Driving While Suspended or Revoked']) expect(text).toContain(fragment);
    for (const stale of ['Beyond the Sentence', 'Documents you may receive', 'Suggested Response', 'MISDEMEANOR', 'Not specified']) expect(text).not.toContain(stale);
  } finally {
    await parser.destroy();
  }
});

test('expired session remains recoverable', async ({ page }, testInfo) => {
  await setup(page);
  await page.route('**/api/legal-guidance/expired', route => route.fulfill({ status: 403, json: { code: 'SESSION_EXPIRED', error: 'Session expired' } }));
  await page.goto('/case-guidance?session=expired');
  await expect(page.getByRole('heading', { name: 'Your session has expired' })).toBeVisible();
  await page.getByRole('button', { name: 'Start a new screener' }).click();
  await expect(page.getByTestId('qa-step-label')).toContainText('Step 1');
});
for (const language of ['en', 'es', 'zh']) for (const theme of ['light', 'dark']) {
  test(`recovery and loading controls at 320px: ${language}/${theme}`, async ({ page }, testInfo) => {
    await setup(page, language, theme);
    await page.setViewportSize({ width: 320, height: 844 });
    await page.addInitScript(() => sessionStorage.setItem('open-defender:case-guidance-recovery', JSON.stringify({
    expiresAt: Date.now() + 6 * 60 * 60 * 1000,
      pendingGuidanceData: { jurisdiction: 'OR', charges: [], chargesUnknown: true, caseStage: 'pretrial', custodyStatus: 'released', hasAttorney: false, guidanceMode: 'ai' },
      guidanceTimedOut: true, guidanceRecoveryError: false, guidanceRecoveryOffline: false, reviewingTimedOutAnswers: false,
    })));
    let releaseRequest: (() => void) | undefined;
    await page.route('**/api/legal-guidance/stream', async route => {
      await new Promise<void>(resolve => { releaseRequest = resolve; });
      await route.abort().catch(() => {});
    });
    await page.goto('/case-guidance');
    await expect(page.getByTestId('guidance-recovery-notice')).toBeVisible();
    for (const id of ['button-retry-ai-guidance', 'button-use-rules-guidance', 'button-review-guidance-answers']) await expect(page.getByTestId(id)).toBeVisible();
    await checkBounds(page, '.case-state-workspace :is(button,p,h1,[role=alert])');
    await settlePage(page);
    const symbol = await page.locator('.case-recovery-notice > svg').boundingBox();
    const title = await page.locator('.case-recovery-notice h1').boundingBox();
    expect(symbol!.y + symbol!.height).toBeLessThanOrEqual(title!.y);
    if (language === 'en') await page.screenshot({ path: testInfo.outputPath(`case-recovery-${theme}-mobile.png`) });
    await page.getByTestId('button-retry-ai-guidance').click();
    await expect(page.getByTestId('guidance-loading')).toBeVisible();
    await expect(page.getByRole('status').filter({ hasText: /./ }).first()).toBeVisible();
    await expect(page.locator('.case-loading-ring')).toHaveCSS('animation-name', 'none');
    await checkBounds(page, '.case-state-workspace :is(button,p,h1,[role=progressbar])');
    await page.getByTestId('button-cancel-guidance-request').click();
    await expect(page.getByTestId('guidance-loading')).toBeHidden();
    releaseRequest?.();
  });
}

for (const [language, title] of Object.entries({ en: 'Guidance: Example charge in OR', es: 'Orientación: Example charge en OR', zh: '案件指引：Example charge（OR）' })) {
  test(`charge-specific heading uses the selected language: ${language}`, async ({ page }) => {
    await setup(page, language);
    await page.route('**/api/legal-guidance/design-results', route => route.fulfill({ json: { success: true, guidance: { ...guidance, chargeClassifications: [{ name: 'Example charge', classification: 'Example', code: '' }] } } }));
    await page.goto('/case-guidance?session=design-results');
    await expect(page.getByTestId('guidance-dashboard').getByRole('heading', { level: 1 })).toHaveText(title);
  });
}

for (const hasAttorney of [true, false, null]) {
  test(`reader preserves qualifications across web, printed pages and downloaded PDF (counsel: ${hasAttorney})`, async ({ page }, testInfo) => {
    const { PDFParse } = await import('pdf-parse');
    const known = hasAttorney !== null;
    const charge = { id: 'ca-petty-theft', code: '484', name: 'Petty Theft', classification: 'misdemeanor' };
    const plan = {
      ...guidance,
      caseData: { jurisdiction: 'CA', caseStage: known ? 'arrest' : 'unsure', custodyStatus: known ? 'released' : 'unsure', hasAttorney },
      chargeClassifications: known ? [charge] : [],
      mockQA: [{ question: 'Practice question fixture', suggestedResponse: 'Nested answer fixture', explanation: 'Attached qualification fixture' }],
      collateralConsequences: [{ category: 'housing', consequence: 'Housing possibility fixture', timing: 'Only if condition applies', actionNote: 'Housing detail fixture' }],
    };
    await setup(page);
    await page.route('**/api/criminal-charges?**', route => route.fulfill({ json: {
      success: true, charges: [charge], count: 1, totalAvailable: 1,
      pagination: { offset: 0, limit: 500, totalMatches: 1, snapshot: 'a'.repeat(64), nextOffset: null },
    } }));
    await page.route('**/api/legal-guidance/design-results', route => route.fulfill({ json: { success: true, guidance: plan } }));
    await page.goto('/case-guidance?session=design-results');
    const screen = page.getByTestId('guidance-dashboard');
    const counsel = hasAttorney === null ? 'If you have a lawyer' : hasAttorney ? 'Your lawyer can go over' : 'Before court, you can ask';
    const fragments = [plan.overview, ...plan.criticalAlerts, plan.deadlines[0].description, ...plan.avoidActions,
      ...plan.courtPreparation, ...plan.evidenceToGather, ...plan.rights, ...plan.warnings, ...plan.nextSteps,
      plan.uncertainties[0].note, ...Object.values(plan.mockQA[0]), plan.collateralConsequences[0].timing,
      plan.collateralConsequences[0].actionNote, plan.resources[0].description, 'No confirmed hearing date', counsel];
    if (known) fragments.push('Theft by trick', 'repeat-theft', 'Which release conditions apply', 'Which statute and classification');
    await expect(screen.getByRole('heading', { name: 'Prepare for Court', exact: true })).toBeVisible();
    if (!known) {
      await expect(screen.getByText('Current', { exact: true })).toHaveCount(0);
      await expect(screen.getByText('Documents you may receive', { exact: true })).toHaveCount(0);
    }
    await screen.getByTestId('button-toggle-dynamic-response-0').click();
    for (const fragment of fragments) await expect(screen).toContainText(fragment);
    await screen.getByTestId('button-toggle-dynamic-response-0').click();
    await screen.getByTestId('collapsible-uncertainties').click();

    async function verifyDocument(bytes: Buffer, downloaded = false) {
      const parser = new PDFParse({ data: new Uint8Array(bytes) });
      try {
        const document = (await parser.getText()).text.replace(/\s+/g, ' ');
        for (const fragment of fragments) expect(document).toContain(fragment);
        if (downloaded) {
          for (const urgency of ["URGENT", "HIGH", "MEDIUM", "LOW"]) expect(document).toContain(`> ${urgency}`);
          expect(document).not.toContain("%¸");
        }
      } finally {
        await parser.destroy();
      }
    }

    await page.emulateMedia({ media: 'print' });
    await expect(screen).toBeHidden();
    await verifyDocument(await page.pdf({ path: testInfo.outputPath('browser-print.pdf'), format: 'Letter' }));
    await page.emulateMedia({ media: 'screen' });
    await page.getByTestId('button-export-pdf').click();
    const pending = page.waitForEvent('download');
    await page.getByTestId('button-confirm-export').click();
    const download = await pending;
    const path = testInfo.outputPath('export.pdf');
    await download.saveAs(path);
    const { readFile } = await import('node:fs/promises');
    await verifyDocument(await readFile(path), true);
  });
}

for (const scenario of ['legacy', 'code-only', 'saved-text-only', 'mixed', 'saved-case-only', 'missing-classification', 'extra-typed-charge', 'conflicting-selections', 'withheld', 'offline', 'partial', 'current'] as const) {
  test(`Ohio saved roadmap print boundary: ${scenario}`, async ({ page }) => {
    await setup(page);
    const reviewed = 'oh-orc-2903-01-aggravated-murder';
    const legacy = 'oh-robbery-in-the-first-degree';
    const ids = scenario === 'saved-text-only' || scenario === 'saved-case-only' ? [] : scenario === 'mixed' ? [reviewed, legacy]
      : [scenario === 'legacy' ? legacy : scenario === 'code-only' ? undefined : reviewed];
    const overview = 'Historical penalty and citation from a saved session.';
    await page.route('**/api/legal-guidance/design-results', route => route.fulfill({ json: {
      success: true,
      case: ['saved-case-only', 'missing-classification', 'extra-typed-charge', 'conflicting-selections'].includes(scenario)
        ? { jurisdiction: 'Ohio', charges: scenario === 'saved-case-only' ? ['Former Ohio charge'] : scenario === 'conflicting-selections' ? [reviewed] : [reviewed, scenario === 'extra-typed-charge' ? 'Unknown historical charge' : legacy] } : undefined,
      guidance: { ...guidance, overview, caseData: { ...guidance.caseData, jurisdiction: scenario === 'saved-case-only' ? '' : 'Ohio', charges: scenario === 'saved-text-only' || scenario === 'conflicting-selections' ? 'Former Ohio charge' : '' },
        chargeClassifications: ids.map(id => ({ id, name: 'Saved charge', code: '2911.01', classification: 'felony' })) },
    } }));
    let available = ['current', 'mixed', 'missing-classification', 'extra-typed-charge', 'conflicting-selections'].includes(scenario);
    await page.route('**/api/criminal-charges?**', route => {
      if (scenario === 'offline') return route.abort();
      if (scenario === 'partial') return route.fulfill({ json: { success: true, charges: [{ id: reviewed }], count: 1, totalAvailable: 2 } });
      const charges = available ? [{ id: reviewed }] : [];
      return route.fulfill({ json: { success: true, count: charges.length, charges, totalAvailable: charges.length,
        pagination: { offset: 0, limit: 500, totalMatches: charges.length, nextOffset: null, snapshot: 'a'.repeat(64) } } });
    });
    await page.goto('/case-guidance?session=design-results');
    const print = page.getByTestId('button-print-guidance');
    await expect(print).toBeVisible();
    const screen = page.getByTestId('guidance-dashboard');
    if (scenario === 'current') {
      await expect(screen).toContainText(overview);
    } else {
      await expect(screen.getByRole('status')).toContainText('Charge selection needs to be confirmed');
      for (const historical of [overview, 'Saved charge', 'Former Ohio charge', '2911.01', 'Fixture practical step']) {
        await expect(screen).not.toContainText(historical);
      }
      await expect(page.getByRole('link', { name: 'Find a lawyer or resources' })).toBeVisible();
    }
    const plan = page.getByTestId('print-guidance-plan');
    await page.emulateMedia({ media: 'print' });
    await expect(plan).toBeVisible();
    await expect(plan).toContainText('Charge selection needs to be confirmed');
    await expect(page.locator('body')).not.toContainText(overview, { useInnerText: true });
    if (scenario === 'legacy') {
      const pdf = new PDFParse({ data: new Uint8Array(await page.pdf()) });
      try {
        const { text } = await pdf.getText();
        expect(text).toContain('Charge selection needs to be confirmed');
        expect(text).not.toContain(overview);
        expect(text).not.toContain('Saved charge');
      } finally {
        await pdf.destroy();
      }
    }
    await page.emulateMedia({ media: 'screen' });
    // Inspect exactly what the app hands to the browser at window.print().
    await page.evaluate(() => {
      window.print = () => { document.body.dataset.printedPlan =
        document.querySelector('[data-testid="print-guidance-plan"]')?.textContent ?? ''; };
    });
    if (scenario === 'current') {
      await print.click();
      await expect(page.locator('body')).toHaveAttribute('data-printed-plan', new RegExp(overview));
      await expect(plan).not.toContainText(overview);
      available = false;
    }
    const warning = page.waitForEvent('dialog').then(async dialog => {
      const message = dialog.message();
      await dialog.dismiss();
      return message;
    });
    await print.click();
    expect(await warning).toContain('Charge selection needs to be confirmed');
    await expect(screen.getByRole('status')).toContainText('Charge selection needs to be confirmed');
    await expect(screen).not.toContainText(overview);
    if (scenario !== 'current') await expect(page.locator('body')).not.toHaveAttribute('data-printed-plan', /.*/);
    await page.emulateMedia({ media: 'print' });
    await expect(plan).toContainText('Charge selection needs to be confirmed');
    await expect(plan).not.toContainText(overview);
  });
}

test('Ohio roadmap without selected charges supports browser print, roadmap print and PDF export', async ({ page }) => {
  await setup(page);
  await page.route('**/api/legal-guidance/design-results', route => route.fulfill({ json: {
    success: true, guidance: { ...guidance, chargeClassifications: [], caseData: { ...guidance.caseData, jurisdiction: 'OH' } },
  } }));
  await page.route('**/api/criminal-charges?**', route => route.abort());
  await page.goto('/case-guidance?session=design-results');
  await expect(page.getByTestId('guidance-dashboard')).toContainText(guidance.overview);
  const plan = page.getByTestId('print-guidance-plan');
  await page.emulateMedia({ media: 'print' });
  await expect(plan).toBeVisible();
  await expect(plan).toContainText(guidance.overview);
  await page.emulateMedia({ media: 'screen' });
  await page.evaluate(() => {
    window.print = () => { document.body.dataset.printedPlan =
      document.querySelector('[data-testid="print-guidance-plan"]')?.textContent ?? ''; };
  });
  await page.getByTestId('button-print-guidance').click();
  await expect(page.locator('body')).toHaveAttribute('data-printed-plan', /a complete roadmap/);
  await page.getByTestId('button-export-pdf').click();
  const download = page.waitForEvent('download');
  await page.getByTestId('button-confirm-export').click();
  expect(await (await download).failure()).toBeNull();
});

for (const [language, printLabel] of Object.entries({ en: 'Print', es: 'Imprimir', zh: '打印' })) {
  test(`withheld Ohio roadmap labels the Print button in ${language}`, async ({ page }) => {
    await setup(page, language);
    await page.route('**/api/legal-guidance/design-results', route => route.fulfill({ json: {
      success: true, guidance: { ...guidance, caseData: { ...guidance.caseData, jurisdiction: 'OH', charges: 'Former Ohio charge' } },
    } }));
    await page.route('**/api/criminal-charges?**', route => route.abort());
    await page.goto('/case-guidance?session=design-results');
    const button = page.getByTestId('button-print-guidance');
    await expect(button).toHaveText(printLabel);
    await expect(button).toHaveAccessibleName(printLabel);
  });
}

test('Ohio restore withholds the saved narrative during verification and restores it after a successful retry', async ({ page }) => {
  await setup(page, 'es');
  const id = 'oh-orc-2903-01-aggravated-murder';
  await page.route('**/api/legal-guidance/design-results', route => route.fulfill({ json: {
    success: true, guidance: { ...guidance, caseData: { ...guidance.caseData, jurisdiction: 'OH' },
      chargeClassifications: [{ id, name: 'Historical charge', classification: 'felony' }] },
  } }));
  let releaseCheck!: () => void;
  const delay = new Promise<void>(resolve => { releaseCheck = resolve; });
  let available = false;
  await page.route('**/api/criminal-charges?**', async route => {
    await delay;
    const charges = available ? [{ id }] : [];
    await route.fulfill({ json: { success: true, charges, count: charges.length, totalAvailable: charges.length,
      pagination: { offset: 0, limit: 500, totalMatches: charges.length, nextOffset: null, snapshot: 'a'.repeat(64) } } });
  });
  await page.goto('/case-guidance?session=design-results');
  const screen = page.getByTestId('guidance-dashboard');
  await expect(screen.getByRole('status')).toBeVisible();
  await expect(screen).not.toContainText(guidance.overview);
  releaseCheck();
  await expect(screen.getByRole('status')).toContainText('Se necesita confirmar la selección del cargo');
  available = true;
  await screen.getByRole('button', { name: 'Volver a comprobar los cargos de Ohio' }).click();
  await expect(screen).toContainText(guidance.overview);
});

for (const [scenario, caseUsesId, suffix] of [
  ['saved ID and plan name', true, ''],
  ['saved name and plan ID', false, ''],
  ['unverified name after OVI', true, ', Unverified historical charge'],
  ['partial OVI name', true, 'partial'],
] as const) {
  test(`Ohio restore matches whole comma-containing charge names: ${scenario}`, async ({ page }) => {
    await setup(page);
    const id = "oh-orc-4511-19-operating-a-vehicle-under-the-influence-of-alcohol-a-drug-of-abuse-or-a-combination-of-them";
    const name = "Operating a vehicle under the influence of alcohol, a drug of abuse, or a combination of them";
    const planChoice = suffix === 'partial' ? name.split(',')[0] : (caseUsesId ? name : id) + suffix;
    await page.route('**/api/legal-guidance/design-results', route => route.fulfill({ json: {
      success: true, case: { jurisdiction: 'Ohio', charges: [caseUsesId ? id : name] },
      guidance: { ...guidance, caseData: { ...guidance.caseData, jurisdiction: 'Ohio', charges: planChoice },
        chargeClassifications: [{ id, name, classification: 'misdemeanor' }] },
    } }));
    await page.route('**/api/criminal-charges?**', route => route.fulfill({ json: {
      success: true, count: 1, charges: [{ id }], totalAvailable: 1,
      pagination: { offset: 0, limit: 500, totalMatches: 1, nextOffset: null, snapshot: 'a'.repeat(64) },
    } }));
    await page.goto('/case-guidance?session=design-results');
    const dashboard = page.getByTestId('guidance-dashboard');
    if (suffix) {
      await expect(dashboard.getByRole('status')).toContainText('Charge selection needs to be confirmed');
      await expect(dashboard).not.toContainText(guidance.overview);
    } else {
      await expect(dashboard).toContainText(guidance.overview);
      await expect(dashboard.getByTestId('button-export-pdf')).toBeVisible();
    }
  });
}

// Exercise generated process copy rather than a fixture that mirrors its wording.
test('generated counsel and bail information preserves qualifications on screen and print', async ({ page }) => {
  const { execFileSync } = await import('node:child_process');
  const caseData = { jurisdiction: 'OR', charges: '', caseStage: 'arraignment', custodyStatus: 'in_custody', hasAttorney: false };
  // Use the project's TS loader for the engine's retained JSON dependencies.
  const generated = JSON.parse(execFileSync(process.execPath, ['--import', 'tsx', '--input-type=module', '-e',
    `import { generateEnhancedGuidance } from './server/services/guidance-engine.ts'; console.log(JSON.stringify(generateEnhancedGuidance(${JSON.stringify(caseData)})));`,
  ], { encoding: 'utf8' }));
  const plan = { ...generated, caseData, generatedAt: new Date().toISOString() };
  await setup(page);
  await page.route('**/api/legal-guidance/design-results', route => route.fulfill({ json: { success: true, guidance: plan } }));
  await page.goto('/case-guidance?session=design-results');
  const screen = page.getByTestId('guidance-dashboard');
  await expect(screen).toBeVisible();
  const bail = generated.immediateActions.find((item: { action: string }) => item.action.includes('through the court process'))!.action;
  const counsel = generated.immediateActions.find((item: { action: string }) => item.action.startsWith('Court-appointed counsel may'))!.action;
  await expect(screen).toContainText(bail);
  await expect(screen).toContainText(counsel);
  await expect(screen).not.toContainText('Talk to the judge about bail');
  await expect(screen).not.toContainText('the court will appoint a public defender');
  await page.emulateMedia({ media: 'print' });
  const printable = page.getByTestId('print-guidance-plan');
  await expect(printable).toBeVisible();
  await expect(printable).toContainText(bail);
  await expect(printable).toContainText(counsel);
  await expect(printable).toContainText('not determined by this roadmap');
});

for (const language of ['en','es','zh']) for (const representation of ['id','code-only']) {
  test(`New York placeholder roadmap ${representation} is withheld on screen and print in ${language}`, async ({page}) => {
    await setup(page,language);
    await page.route('**/api/legal-guidance/design-results',route=>route.fulfill({json:{success:true,guidance:{...guidance,
      overview:'HISTORICAL_UNSAFE_PENALTY',rights:['HISTORICAL_UNSAFE_RIGHTS'],
      caseData:{...guidance.caseData,jurisdiction:'New York',charges:representation==='id'?'ny-conspiracy':'NY money laundering statute'},
      chargeClassifications:representation==='id'?[{id:'ny-conspiracy',name:'HISTORICAL_UNSAFE_NAME',code:'MPC § 5.03 / NY conspiracy statute',classification:'felony'}]:[],
    }}}));
    // Even stale/misconfigured API responses must not override the exact hold.
    await page.route('**/api/criminal-charges?**',route=>route.fulfill({json:{success:true,charges:[{id:'ny-conspiracy'}],count:1,totalAvailable:1}}));
    await page.addInitScript(()=>{(window as any).__printed=false;window.print=()=>{(window as any).__printed=true;};});
    await page.goto('/case-guidance?session=design-results');
    await expect(page.getByTestId('guidance-dashboard').getByRole('status')).toBeVisible();
    for(const text of ['HISTORICAL_UNSAFE_PENALTY','HISTORICAL_UNSAFE_RIGHTS','HISTORICAL_UNSAFE_NAME'])await expect(page.getByText(text,{exact:false})).toHaveCount(0);
    await expect(page.getByTestId('button-export-pdf')).toHaveCount(0);
    const printLabels={en:'Print',es:'Imprimir',zh:'打印'};
    await expect(page.getByTestId('button-print-guidance')).toHaveText(printLabels[language as keyof typeof printLabels]);
    await expect(page.getByTestId('button-print-guidance')).toHaveAccessibleName(printLabels[language as keyof typeof printLabels]);
    const dialog=page.waitForEvent('dialog').then(async d=>{expect(d.message()).not.toContain('legalGuidance');await d.dismiss();});
    await page.getByTestId('button-print-guidance').click();await dialog;expect(await page.evaluate(()=>(window as any).__printed)).toBe(false);
    await page.emulateMedia({media:'print'});const printed=page.getByTestId('print-guidance-plan');await expect(printed).toBeVisible();await expect(printed).not.toContainText('HISTORICAL_UNSAFE');
  });
}
test('New York charge-free roadmap remains usable and exportable with catalog offline',async({page})=>{
  await setup(page);await page.route('**/api/legal-guidance/design-results',route=>route.fulfill({json:{success:true,guidance:{...guidance,caseData:{...guidance.caseData,jurisdiction:'NY',charges:''},chargeClassifications:[]}}}));
  await page.route('**/api/criminal-charges?**',route=>route.abort());await page.goto('/case-guidance?session=design-results');await expect(page.getByTestId('guidance-dashboard')).toContainText(guidance.overview);
  await page.emulateMedia({media:'print'});await expect(page.getByTestId('print-guidance-plan')).toContainText(guidance.overview);await page.emulateMedia({media:'screen'});
  await page.getByTestId('button-export-pdf').click();const download=page.waitForEvent('download');await page.getByTestId('button-confirm-export').click();expect(await (await download).failure()).toBeNull();
});

test('ambiguous Hawaii code shows a reselection prompt in the dashboard and print view', async ({page}) => {
  await setup(page);
  await page.route('**/api/legal-guidance/design-results', route => route.fulfill({json:{success:true,guidance:{
    ...guidance, caseData:{...guidance.caseData, jurisdiction:'Hawaii', charges:'Saved charge'},
    chargeClassifications:[{name:'Saved charge',code:'707-701',classification:'felony',verifiedCitation:'STALE_REFERENCE'}],
  }}}));
  await page.goto('/case-guidance?session=design-results');
  await expect(page.getByTestId('charge-reselection-warning-0')).toContainText('Charge selection needs to be confirmed.');
  await page.emulateMedia({media:'print'});
  await expect(page.getByTestId('print-guidance-plan')).toContainText('Charge selection needs to be confirmed.');
  await expect(page.getByTestId('print-guidance-plan')).not.toContainText('STALE_REFERENCE');
});

for (const jurisdiction of ['NY', 'New York']) {
  test(`New York unresolved saved selection prompts on screen and print for ${jurisdiction}`, async ({page}) => {
    await setup(page);
    await page.route('**/api/legal-guidance/design-results', route => route.fulfill({json:{success:true,guidance:{
      ...guidance, overview:'HISTORICAL_UNSAFE', caseData:{...guidance.caseData,jurisdiction,charges:'ny-minor-in-possession'},
      chargeClassifications:[{id:'ny-minor-in-possession', name:'Saved charge', code:'legacy',
        classification:'misdemeanor', verifiedCitation:'STALE_REFERENCE'}],
    }}}));
    await page.route('**/api/criminal-charges?**', route => route.fulfill({json:{
      success:true, charges:[{id:'ny-minor-in-possession'}], count:1, totalAvailable:1,
    }}));
    await page.goto('/case-guidance?session=design-results');
    const notice = 'Charge selection needs to be confirmed.';
    await expect(page.getByTestId('guidance-dashboard').getByRole('status')).toContainText(notice);
    await expect(page.getByText('HISTORICAL_UNSAFE')).toHaveCount(0);
    await expect(page.getByTestId('button-export-pdf')).toHaveCount(0);
    await page.emulateMedia({media:'print'});
    await expect(page.getByTestId('print-guidance-plan')).toContainText(notice);
    await expect(page.getByTestId('print-guidance-plan')).not.toContainText('STALE_REFERENCE');
    await page.emulateMedia({media:'screen'});
    await page.getByTestId('guidance-dashboard').getByRole('button',{name:'Close',exact:true}).click();
    await expect(page.getByRole('dialog')).toHaveCount(0);
    await expect(page.getByTestId('guidance-dashboard')).toHaveCount(0);
  });
}

test('New York unrelated saved charge keeps its roadmap',async({page})=>{
  await setup(page);await page.route('**/api/legal-guidance/design-results',route=>route.fulfill({json:{success:true,guidance:{...guidance,caseData:{...guidance.caseData,jurisdiction:'NY',charges:'ny-petit-larceny'},chargeClassifications:[{id:'ny-petit-larceny',name:'Petit larceny',code:'155.25',classification:'misdemeanor'}]}}}));
  await page.route('**/api/criminal-charges?**',route=>route.fulfill({json:{success:true,charges:[{id:'ny-petit-larceny'}],count:1,totalAvailable:1,pagination:{offset:0,limit:500,totalMatches:1,snapshot:'a'.repeat(64),nextOffset:null}}}));await page.goto('/case-guidance?session=design-results');await expect(page.getByTestId('guidance-dashboard')).toContainText(guidance.overview);await expect(page.getByTestId('button-export-pdf')).toBeVisible();
});

for (const language of ['en','es','zh']) for (const representation of ['id','code-only']) {
  test(`Texas placeholder roadmap ${representation} is withheld on screen and print in ${language}`, async ({page}) => {
    await setup(page,language);
    await page.route('**/api/legal-guidance/design-results',route=>route.fulfill({json:{success:true,guidance:{...guidance,
      overview:'HISTORICAL_UNSAFE_PENALTY',rights:['HISTORICAL_UNSAFE_RIGHTS'],
      caseData:{...guidance.caseData,jurisdiction:'Texas',charges:representation==='id'?'tx-conspiracy':'TX money laundering statute'},
      chargeClassifications:representation==='id'?[{id:'tx-conspiracy',name:'HISTORICAL_UNSAFE_NAME',code:'MPC § 5.03 / TX conspiracy statute',classification:'felony'}]:[],
    }}}));
    // Even stale/misconfigured API responses must not override the exact hold.
    await page.route('**/api/criminal-charges?**',route=>route.fulfill({json:{success:true,charges:[{id:'tx-conspiracy'}],count:1,totalAvailable:1}}));
    await page.addInitScript(()=>{(window as any).__printed=false;window.print=()=>{(window as any).__printed=true;};});
    await page.goto('/case-guidance?session=design-results');
    await expect(page.getByTestId('guidance-dashboard').getByRole('status')).toBeVisible();
    for(const text of ['HISTORICAL_UNSAFE_PENALTY','HISTORICAL_UNSAFE_RIGHTS','HISTORICAL_UNSAFE_NAME'])await expect(page.getByText(text,{exact:false})).toHaveCount(0);
    await expect(page.getByTestId('button-export-pdf')).toHaveCount(0);
    const printLabels={en:'Print',es:'Imprimir',zh:'打印'};
    await expect(page.getByTestId('button-print-guidance')).toHaveText(printLabels[language as keyof typeof printLabels]);
    await expect(page.getByTestId('button-print-guidance')).toHaveAccessibleName(printLabels[language as keyof typeof printLabels]);
    const dialog=page.waitForEvent('dialog').then(async d=>{expect(d.message()).not.toContain('legalGuidance');await d.dismiss();});
    await page.getByTestId('button-print-guidance').click();await dialog;expect(await page.evaluate(()=>(window as any).__printed)).toBe(false);
    await page.emulateMedia({media:'print'});const printed=page.getByTestId('print-guidance-plan');await expect(printed).toBeVisible();await expect(printed).not.toContainText('HISTORICAL_UNSAFE');
  });
}
test('Texas charge-free roadmap remains usable and exportable with catalog offline',async({page})=>{
  await setup(page);await page.route('**/api/legal-guidance/design-results',route=>route.fulfill({json:{success:true,guidance:{...guidance,caseData:{...guidance.caseData,jurisdiction:'Texas',charges:''},chargeClassifications:[]}}}));
  await page.route('**/api/criminal-charges?**',route=>route.abort());await page.goto('/case-guidance?session=design-results');await expect(page.getByTestId('guidance-dashboard')).toContainText(guidance.overview);
  await page.emulateMedia({media:'print'});await expect(page.getByTestId('print-guidance-plan')).toContainText(guidance.overview);await page.emulateMedia({media:'screen'});
  await page.getByTestId('button-export-pdf').click();const download=page.waitForEvent('download');await page.getByTestId('button-confirm-export').click();expect(await (await download).failure()).toBeNull();
});

test('Texas unrelated saved charge keeps its roadmap',async({page})=>{
  await setup(page);await page.route('**/api/legal-guidance/design-results',route=>route.fulfill({json:{success:true,guidance:{...guidance,caseData:{...guidance.caseData,jurisdiction:'Texas',charges:'tx-dui-first-offense'},chargeClassifications:[{id:'tx-dui-first-offense',name:'Driving While Intoxicated',code:'49.04(b)',classification:'misdemeanor'}]}}}));
  await page.route('**/api/criminal-charges?**',route=>route.fulfill({json:{success:true,charges:[{id:'tx-dui-first-offense'}],count:1,totalAvailable:1,pagination:{offset:0,limit:500,totalMatches:1,snapshot:'a'.repeat(64),nextOffset:null}}}));await page.goto('/case-guidance?session=design-results');await expect(page.getByTestId('guidance-dashboard')).toContainText(guidance.overview);await expect(page.getByTestId('button-export-pdf')).toBeVisible();
});

for (const locale of ['en','es','zh'] as const) {
  for (const [state, id] of [['N.Y.', 'ny-minor-in-possession'], ['AZ', 'az-assault-in-the-first-degree'], ['WA', 'wa-grand-theft-in-the-first-degree']]) {
  test(`${state} held case-only selection survives an enrichment refresh in ${locale}`, async ({page})=>{
    await setup(page,locale);
    let calls=0;
    await page.route('**/api/legal-guidance/design-results', route=>{
      const first=++calls===1;
      return route.fulfill({json:{success:true,
        ...(first ? {case:{jurisdiction:state, charges:state === 'N.Y.' ? ['ny-petit-larceny',id] : [id]}} : {}),
        guidance:{...guidance,overview:'HISTORICAL_UNSAFE',chargeClassifications:[],
          caseData:{...guidance.caseData,jurisdiction:'',charges:''},
          validation:{sourceEnrichment:{status:first?'pending':'complete'}}},
      }});
    });
    await page.goto('/case-guidance?session=design-results');
    const status=page.getByTestId('guidance-dashboard').getByRole('status');
    await expect(status).toBeVisible();
    await expect.poll(()=>calls).toBeGreaterThan(1);
    await expect(status).toBeVisible();
    await expect(page.getByText('HISTORICAL_UNSAFE')).toHaveCount(0);
    await expect(page.getByTestId('button-export-pdf')).toHaveCount(0);
    const notice=await status.innerText();
    await page.emulateMedia({media:'print'});
    await expect(page.getByTestId('print-guidance-plan')).toHaveText(notice);
  });
  }
}

test('release and supervision details survive narrow web, browser print and downloaded PDF', async ({page}, testInfo) => {
  await setup(page);
  const detail = 'Separate reporting terms may apply.';
  const question = 'How could a contact restriction affect shared housing?';
  const preparation = 'Bring the release order to discuss conflicting terms.';
  const date = 'Generally within 20 days of the initial appearance';
  const plan = {
    ...guidance,
    validation: {confidenceScore: 1, checksPassed: 1, checksPerformed: 1, issues: [], isValid: true},
    caseData: { ...guidance.caseData, jurisdiction: 'AZ', charges: 'az-aggravated-assault',
      custodyStatus: 'ownRecognizance', caseStage: 'arrest', selectedConcerns: ['housing'] },
    chargeClassifications: [{ id: 'az-aggravated-assault', name: 'Aggravated Assault', classification: 'felony', code: 'A.R.S. § 13-1204', verifiedCitation: 'A.R.S. § 13-1204' }],
    overview: 'Release and existing probation can involve different conditions.',
    immediateActions: [{ action: detail, urgency: 'high' }], warnings: [detail], nextSteps: [detail],
    timeline: [{ stage: 'Release', completed: true, timeframe: 'Completed', description: 'After arrest' }],
    deadlines: [{ event: 'Preliminary hearing', timeframe: date, description: 'For a felony complaint only. Exceptions apply.', priority: 'important' }],
    avoidActions: [question], courtPreparation: [preparation], evidenceToGather: ['How can counsel check for records?'],
    collateralConsequences: [{category: 'supervision_revocation', consequence: 'A separate proceeding is possible.',
      timing: 'Depends on existing supervision terms', actionNote: 'Which terms are in effect?'}],
    resources: [{type: 'legal_aid', description: 'Local assistance', contact: 'https://example.org', website: 'https://example.org'}],
  };
  await page.route('**/api/legal-guidance/design-results', route => route.fulfill({ json: {success: true, guidance: plan} }));
  await page.setViewportSize({width: 320, height: 800});
  await page.goto('/case-guidance?session=design-results');
  const dashboard = page.getByTestId('guidance-dashboard');
  await expect(dashboard).toBeVisible();
  await settlePage(page);
  await expect(page.getByTestId('text-validation-reassurance')).toContainText('Automated checks');
  await expect(page.getByTestId('btn-show-verification-details')).toHaveCount(0);
  const check = (source: string) => {
    const text = source.replace(/\s+/g, ' ');
    expect(text.split(detail)).toHaveLength(2);
    expect(text).not.toMatch(/supervision_revocation|legal_aid|20 years|Completed\), completed/i);
    for (const required of [plan.overview, date, question, preparation, 'Aggravated assault requires', 'A separate proceeding is possible.', 'Local assistance']) expect(text).toContain(required);
    expect(text.indexOf(date)).toBeLessThan(text.indexOf(question));
    expect(text.indexOf(question)).toBeLessThan(text.indexOf(preparation));
    expect(text.match(/Understanding Your Charges/g)).toHaveLength(1);
  };
  check(await dashboard.innerText());
  await checkBounds(page, '.guidance-results :is(p,h1,h2,h3,h4,li,[data-testid=deadline-0])');
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
  await page.setViewportSize({width: 1280,height: 960});
  await page.emulateMedia({media: 'print'});
  const print = page.getByTestId('print-guidance-plan');
  await expect(print).toBeVisible();
  check(await print.innerText());
  const printed = await page.pdf({format: 'Letter', landscape: true, path: testInfo.outputPath('landscape.pdf')});
  await page.emulateMedia({media: 'screen'});
  await page.getByTestId('button-export-pdf').click();
  const pending = page.waitForEvent('download');
  await page.getByTestId('button-confirm-export').click();
  const download = await pending;
  const path = testInfo.outputPath('downloaded.pdf');
  await download.saveAs(path);
  const { readFile } = await import('node:fs/promises');
  for (const bytes of [printed, await readFile(path)]) {
    const parser = new PDFParse({data: new Uint8Array(bytes)});
    try { check((await parser.getText()).text); } finally { await parser.destroy(); }
  }
});

test('Arizona assault choices offer the corresponding legislative text without the retired instruction', async ({ page }) => {
  await setup(page);
  await page.goto('/case-guidance');
  await page.getByTestId('button-start-guidance').click();
  await page.getByTestId('button-choose-rules').click();
  await page.getByTestId('select-jurisdiction').click();
  await page.getByRole('option', { name: 'Arizona', exact: true }).click();
  await page.getByTestId('button-next-jurisdiction').click();
  for (const [id, section] of [['az-aggravated-assault', '01204'], ['az-assault-misdemeanor', '01203']]) {
    await page.locator('#charge-search').fill('assault');
    await page.getByTestId('checkbox-charge-' + id).locator('..').click();
    const link = page.getByTestId('link-statute-' + id);
    await expect(link).toBeVisible();
    await expect(link).toHaveAttribute('href', 'https://www.azleg.gov/ars/13/' + section + '.htm');
    await expect(page.locator('.case-intake')).not.toContainText('RAJI Criminal §13-1203');
    await expect(page.getByTestId('checkbox-charge-az-assault-in-the-first-degree')).toHaveCount(0);
  }
});

for (const language of ['en', 'es', 'zh']) {
  test('a stale mixed selection never exposes the saved narrative or export controls in ' + language, async ({ page }) => {
    await setup(page, language);
    const ids = ['fl-fs-784-011-assault', 'fl-retired'];
    const plan = { ...guidance, caseData: { ...guidance.caseData, jurisdiction: 'Florida', charges: ids.join(', ') },
      chargeClassifications: ids.map(id => ({ id, name: id, classification: 'misdemeanor' })) };
    await page.route('**/api/legal-guidance/design-results', route => route.fulfill({ json: { success: true, guidance: plan } }));
    await page.route('**/api/criminal-charges?**', route => route.fulfill({ json: {
      success: true, charges: [{ id: ids[0] }], count: 1, totalAvailable: 1,
      pagination: { offset: 0, limit: 500, totalMatches: 1, snapshot: 'a'.repeat(64), nextOffset: null },
    } }));
    await page.goto('/case-guidance?session=design-results');
    const message = language === 'es' ? 'No se pudieron confirmar' : language === 'zh' ? '无法在当前列表' : 'Charge selection needs';
    await expect(page.getByTestId('charge-reselection-warning-0')).toContainText(message);
    await expect(page.getByTestId('button-export-pdf')).toHaveCount(0);
    await expect(page.getByText(guidance.overview)).toHaveCount(0);
    await page.emulateMedia({ media: 'print' });
    await expect(page.getByText(guidance.overview)).toHaveCount(0);
    await expect(page.getByTestId('print-guidance-plan')).toHaveCount(0);
  });
}

test('the verified Florida citation is visible without opening the statute reader', async ({ page }) => {
  await setup(page);
  const charge = { id: 'fl-fs-784-011-assault', name: 'Assault', classification: 'misdemeanor' };
  await page.route('**/api/criminal-charges?**', route => route.fulfill({ json: {
    success: true, charges: [charge], count: 1, totalAvailable: 1,
    pagination: { offset: 0, limit: 500, totalMatches: 1, snapshot: 'a'.repeat(64), nextOffset: null },
  } }));
  await page.route('**/api/legal-guidance/design-results', route => route.fulfill({ json: { success: true, guidance: {
    ...guidance, caseData: { ...guidance.caseData, jurisdiction: 'FL', charges: charge.id }, chargeClassifications: [charge],
  } } }));
  await page.goto('/case-guidance?session=design-results');
  await expect(page.getByTestId('charge-citation-0')).toBeVisible();
  await expect(page.getByTestId('charge-citation-0')).toContainText('784.011');
});

test('current dual selection stays mounted on focus failure and hides after a verified removal',async ({page})=>{
  await setup(page, 'zh');
  const charges = ['ca-petty-theft','ca-dui-23152-a'].map((id,i)=>({id,name:i?'Second charge':'First charge',classification:'misdemeanor'}));
  const plan={...guidance, caseData:{...guidance.caseData,jurisdiction:'CA',charges:charges.map(c=>c.id).join(', ')}, chargeClassifications:charges};
  await page.route('**/api/legal-guidance/design-results', route=> route.fulfill({json:{success:true,guidance:plan}}));
  let mode = 'ready';
  await page.route('**/api/criminal-charges?**',route=>{
    if(mode==='error') return route.fulfill({status:503,json:{success:false}});
    const list = mode==='ready'?charges:charges.slice(0,1);
    return route.fulfill({json:{success:true,charges:list,count:list.length,totalAvailable:list.length,
      pagination:{offset:0,limit:500,totalMatches:list.length,nextOffset:null,snapshot:'a'.repeat(64)}}});
  });
  await page.goto('/case-guidance?session=design-results');
  const title=page.getByTestId('guidance-dashboard').locator('h1');
  await expect(title).toContainText('Petty Theft、Driving Under the Influence of Alcohol');
  await expect(page.locator('#trusted-resources-heading')).toContainText('可靠');
  await title.evaluate(e=>e.setAttribute('data-mounted','yes'));
  for (mode of ['error','removed']){
    const response=page.waitForResponse(r=>r.url().includes('/api/criminal-charges?'));
    await page.evaluate(()=>window.dispatchEvent(new Event('visibilitychange')));
    await response;
    if (mode==='error') await expect(title).toHaveAttribute('data-mounted','yes');
  }
  await expect(page.getByTestId('charge-reselection-warning-0')).toBeVisible();
  await expect(title).not.toContainText('First charge');
});
