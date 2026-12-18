import { expect, test, type Page } from '@playwright/test';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';

const chargeId = 'ny-possession-of-controlled-substance';
const charge = JSON.parse(execFileSync(process.execPath, ['--import', 'tsx', '--input-type=module', '-e',
  'import {getChargeById} from "./shared/criminal-charges.ts"; console.log(JSON.stringify(getChargeById(process.argv[1])))', chargeId], { encoding: 'utf8' }));
const guidance = { overview: 'Chat intake parity fixture.', criticalAlerts: [], immediateActions: [], nextSteps: [], deadlines: [], rights: [], resources: [], warnings: [], evidenceToGather: [], courtPreparation: [], avoidActions: [], timeline: [] };
const result = { success: true, sessionId: 'chat-parity-result', guidance };

async function setup(page: Page) {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.route('**/api/ai/status', route => route.fulfill({ json: { available: true } }));
  await page.route('**/api/captcha/config', route => route.fulfill({ json: { required: false } }));
  await page.route('**/api/criminal-charges?**', route => route.fulfill({ json: {
    success: true, charges: [charge], count: 1, totalAvailable: 1,
    pagination: { offset: 0, limit: 500, totalMatches: 1, nextOffset: null, snapshot: createHash('sha256').update(JSON.stringify([charge])).digest('hex') },
  } }));
}
async function choose(page: Page, id: string, name: string | RegExp) {
  await page.getByTestId(id).click();
  await page.getByRole('option', { name, exact: typeof name === 'string' }).click();
}
async function intake(page: Page, mode: string, known: boolean) {
  await page.getByTestId(`button-choose-${mode}`).click();
  await choose(page, 'select-jurisdiction', known ? 'New York' : 'Puerto Rico');
  if (!known) await expect(page.getByText('Limited coverage for U.S. territories')).toBeVisible();
  await page.getByTestId('button-next-jurisdiction').click();
  if (known) {
    await page.getByTestId(`checkbox-charge-${chargeId}`).locator('..').click();
  } else await page.locator('#charges-unknown').click();
  await page.getByTestId('button-next-case-details').click();
  await choose(page, 'select-case-stage', /Pre-trial/i);
  await choose(page, 'select-custody-status', /not in custody/i);
  await choose(page, 'select-has-attorney', 'No');
  await page.getByTestId('button-continue-status').click();
  if (known) {
    await choose(page, 'select-school-zone-status', /Yes/);
    await choose(page, 'select-supervision-status', 'Yes, probation');
    await choose(page, 'select-prior-convictions', 'Yes');
    await choose(page, 'select-citizenship-status', /Non-citizen/);
    for (const id of ['select-minor-children', 'select-professional-license', 'select-housing-assistance']) await choose(page, id, 'Yes');
  } else {
    await expect(page.getByTestId('select-school-zone-status')).toHaveCount(0);
    await choose(page, 'select-prior-convictions', /not sure/i);
  }
  await page.getByTestId('button-continue-background').click();
  if (known) {
    await page.getByTestId('button-select-concerns').click();
    await page.getByTestId('concern-option-housing').click();
    await page.getByTestId('concern-option-immigration').click();
    await page.getByTestId('button-select-concerns').click();
  }
  await page.locator('.case-intake .case-continue').click();
  if (known) {
    await expect(page.getByTestId('button-generate-guidance')).toBeDisabled();
    await page.getByTestId('urgency-housing-active').click();
    await page.getByTestId('urgency-immigration-emergency').click();
  }
  await expect(page.getByTestId('button-generate-guidance')).toBeEnabled();
}
for (const mode of ['ai', 'rules']) for (const known of [true, false]) {
  test(`identical submitted answers: ${mode}/${known ? 'NY charge and background' : 'unknown charges and territory'}`, async ({ page }, testInfo) => {
    await setup(page);
    const payloads: unknown[] = [];
    let wrongEndpoint = 0;
    await page.route('**/api/legal-guidance', route => { wrongEndpoint++; return route.abort(); });
    const endpoint = mode === 'ai' ? 'stream' : 'rules';
    await page.route(`**/api/legal-guidance/${endpoint}`, route => {
      payloads.push(route.request().postDataJSON());
      return mode === 'ai'
        ? route.fulfill({ contentType: 'text/event-stream', body: `data: ${JSON.stringify({ type: 'complete', ...result })}\n\n` })
        : route.fulfill({ json: result });
    });
    for (const surface of ['form', 'conversation']) {
      await page.goto(surface === 'form' ? '/case-guidance' : '/chat?flow=case-roadmap');
      if (surface === 'form') await page.getByTestId('button-start-guidance').click();
      await intake(page, mode, known);
      if (surface === 'conversation') {
        await expect(page.locator('.intake-exchange')).toHaveCount(6);
        await expect(page.locator('.intake-transcript')).not.toContainText('design.chat');
        await page.screenshot({ path: testInfo.outputPath('conversation-final-step.png'), fullPage: true });
      }
      await page.getByTestId('button-generate-guidance').click();
      await expect(page.getByTestId('guidance-dashboard')).toBeVisible();
    }
    expect(wrongEndpoint).toBe(0);
    expect(payloads).toHaveLength(2);
    if (!known) {
      expect(payloads[0]).toMatchObject({ priorConvictions: null });
      for (const key of ['hasMinorChildren', 'hasProfessionalLicense', 'hasHousingAssistance']) {
        expect(payloads[0]).not.toHaveProperty(key);
      }
    }
    expect(payloads[1]).toEqual(payloads[0]);
    expect(payloads[1]).toMatchObject({ guidanceMode: mode, consentGiven: true, jurisdiction: known ? 'NY' : 'PR', chargesUnknown: !known, charges: known ? [chargeId] : [], hasAttorney: false,
      ...(known ? { schoolZoneStatus: 'yes', supervisionStatus: 'probation', priorConvictions: true, citizenshipStatus: 'non_citizen', hasMinorChildren: true, hasProfessionalLicense: true, hasHousingAssistance: true, selectedConcerns: ['housing', 'immigration'], civilUrgency: { housing: 'active', immigration: 'emergency' } } : { selectedConcerns: [], civilUrgency: {}, schoolZoneStatus: '' }),
    });
  });
}

test('chat recovery survives reload and cancellation returns to chat', async ({ page }) => {
  await setup(page);
  await page.route('**/api/legal-guidance/rules', route => route.fulfill({ status: 503, json: { success: false } }));
  await page.route('**/api/session/clear', route => route.fulfill({ json: { success: true } }));
  await page.goto('/chat?flow=case-roadmap');
  await intake(page, 'rules', false);
  await page.getByTestId('button-generate-guidance').click();
  await expect(page.getByTestId('button-review-guidance-answers')).toBeVisible();
  await page.reload();
  await page.getByTestId('button-review-guidance-answers').click();
  await expect(page.getByTestId('qa-step-label')).toContainText('Step 7 of 7');
  await expect(page.locator('.intake-exchange')).toHaveCount(6);
  await page.getByTestId('button-prev-civil-emergencies').click();
  await page.getByTestId('button-prev-additional-details').click();
  await page.getByTestId('button-prev-background').click();
  await expect(page.getByTestId('select-case-stage')).toContainText(/Pre-trial/i);
  await page.getByTestId('button-cancel-qa').click();
  await expect(page).toHaveURL(/\/chat$/);
  expect(await page.evaluate(() => sessionStorage.getItem('open-defender:case-guidance-recovery'))).toBeNull();
});

test('chat final submission requires CAPTCHA and sends its verified token', async ({ page }) => {
  await setup(page);
  await page.route('**/api/captcha/config', route => route.fulfill({ json: { required: true, siteKey: 'test-site-key' } }));
  await page.route('https://challenges.cloudflare.com/**', route => route.fulfill({ contentType: 'application/javascript', body: `
    window.turnstile = { render: (_, options) => { window.verifyTestCaptcha = options.callback; return 'test-widget'; }, remove() {}, reset() {} };
    window.onTurnstileLoad?.();
  ` }));
  await page.addInitScript(() => sessionStorage.setItem('open-defender:case-guidance-recovery', JSON.stringify({
    expiresAt: Date.now() + 6 * 60 * 60 * 1000,
    reviewingTimedOutAnswers: true, guidanceTimedOut: false,
    pendingGuidanceData: { guidanceMode: 'ai', consentGiven: true, jurisdiction: 'PR', charges: [], chargesUnknown: true, caseStage: 'pretrial', custodyStatus: 'released', selectedConcerns: [], civilUrgency: {} },
  })));
  const requests: any[] = [];
  await page.route('**/api/legal-guidance/stream', route => {
    requests.push(route.request().postDataJSON());
    return route.fulfill({ contentType: 'text/event-stream', body: `data: ${JSON.stringify({ type: 'complete', ...result })}\n\n` });
  });
  await page.goto('/chat?flow=case-roadmap');
  await expect(page.getByTestId('button-generate-guidance')).toBeDisabled();
  expect(requests).toHaveLength(0);
  await expect.poll(() => page.evaluate(() => typeof (window as any).verifyTestCaptcha)).toBe('function');
  await page.evaluate(() => (window as any).verifyTestCaptcha('verified-test-token'));
  await page.getByTestId('button-generate-guidance').click();
  await expect(page.getByTestId('guidance-dashboard')).toBeVisible();
  expect(requests).toHaveLength(1);
  expect(requests[0].captchaToken).toBe('verified-test-token');
});

test('chat clear-session uses the shared confirmation and clears recovery data', async ({ page }) => {
  await setup(page);
  let clearCount = 0;
  await page.route('**/api/session/clear', route => {
    clearCount++;
    return route.fulfill({ json: { success: true } });
  });
  await page.goto('/chat?flow=case-roadmap');
  await page.getByTestId('button-choose-rules').click();
  await expect(page.getByTestId('select-jurisdiction')).toBeVisible();
  await page.getByTestId('button-open-clear-session').click();
  expect(clearCount).toBe(0);
  await page.getByTestId('button-confirm-clear-session').click();
  await expect(page).toHaveURL(/\/chat$/);
  expect(clearCount).toBe(1);
  expect(await page.evaluate(() => sessionStorage.getItem('open-defender:case-guidance-recovery'))).toBeNull();
});

test('New Session recovers after the server identity expires', async ({ page }) => {
  await setup(page);
  await page.route('**/api/legal-guidance/rules', route => route.fulfill({ json: result }));
  await page.route('**/api/session/chat-parity-result', route => route.fulfill({
    status: 404, json: { success: false, code: 'NO_ACTIVE_RECORDS' },
  }));
  await page.goto('/case-guidance');
  await page.getByTestId('button-start-guidance').click();
  await intake(page, 'rules', false);
  await page.getByTestId('button-generate-guidance').click();
  await page.getByTestId('button-new-session').first().click();
  await expect(page.getByText('Local answers cleared', { exact: true }).first()).toBeVisible();
  await expect(page.getByTestId('guidance-dashboard')).toHaveCount(0);
  await page.getByTestId('button-choose-rules').click();
  await expect(page.getByTestId('select-jurisdiction')).toBeVisible();
});

test('an empty session reports local cleanup without claiming server deletion', async ({ page }) => {
  await setup(page);
  await page.route('**/api/session/clear', route => route.fulfill({
    status: 404, json: { success: false, code: 'NO_ACTIVE_RECORDS' },
  }));
  await page.goto('/chat?flow=case-roadmap');
  await page.getByTestId('button-choose-rules').click();
  await page.getByTestId('button-open-clear-session').click();
  await page.getByTestId('button-confirm-clear-session').click();
  await expect(page).toHaveURL(/\/chat$/);
  await expect(page.getByText('Local answers cleared', { exact: true }).first()).toBeVisible();
  await expect(page.getByText('Session Cleared', { exact: true })).toHaveCount(0);
});

test('an unconfirmed deletion leaves clear available for retry', async ({ page }) => {
  await setup(page);
  let attempts = 0;
  await page.route('**/api/session/clear', route => {
    attempts++;
    return route.fulfill({ status: attempts === 1 ? 503 : 200, json: { success: attempts === 3 } });
  });
  await page.goto('/chat?flow=case-roadmap');
  await page.getByTestId('button-choose-rules').click();
  await page.getByTestId('button-open-clear-session').click();
  const confirm = page.getByTestId('button-confirm-clear-session');
  for (let retry = 0; retry < 2; retry++) {
    await confirm.click();
    await expect.poll(() => attempts).toBe(retry + 1);
    await expect(confirm).toBeEnabled();
    await expect(page).toHaveURL(/flow=case-roadmap/);
  }
  await confirm.click();
  await expect(page).toHaveURL(/\/chat$/);
});

test('expired recovery answers are removed instead of restored', async ({ page }) => {
  await setup(page);
  await page.addInitScript(() => sessionStorage.setItem('open-defender:case-guidance-recovery', JSON.stringify({
    expiresAt: Date.now() - 1,
    reviewingTimedOutAnswers: true, guidanceTimedOut: true,
    pendingGuidanceData: { jurisdiction: 'CA', charges: ['fictional-private-answer'] },
  })));
  await page.goto('/case-guidance');
  await expect(page.getByTestId('button-start-guidance')).toBeVisible();
  expect(await page.evaluate(() => sessionStorage.getItem('open-defender:case-guidance-recovery'))).toBeNull();
});

test('clearing an offline recovery erases answers before the server responds and after failure', async ({ page }) => {
  await setup(page);
  const key = 'open-defender:case-guidance-recovery';
  await page.goto('/chat');
  await page.evaluate(key => sessionStorage.setItem(key, JSON.stringify({
    expiresAt: Date.now() + 60_000, reviewingTimedOutAnswers: true, guidanceTimedOut: false,
    pendingGuidanceData: { guidanceMode: 'rules', consentGiven: true, jurisdiction: 'PR',
      charges: [], chargesUnknown: true, caseStage: 'pretrial', custodyStatus: 'released',
      selectedConcerns: [], civilUrgency: {} },
  })), key);
  let release!: () => void;
  const hold = new Promise<void>(resolve => { release = resolve; });
  await page.route('**/api/session/clear', async route => {
    await hold;
    await route.abort('internetdisconnected');
  });
  await page.goto('/chat?flow=case-roadmap');
  await expect(page.getByTestId('button-generate-guidance')).toBeVisible();
  const saved = () => page.evaluate(key => sessionStorage.getItem(key), key);
  expect(await saved()).toContain('pretrial');
  await page.getByTestId('button-open-clear-session').click();
  const sent = page.waitForRequest('**/api/session/clear');
  await page.getByTestId('button-confirm-clear-session').click();
  await sent;
  try {
    expect(await saved()).toBeNull();
  } finally {
    release();
  }
  await expect(page.getByTestId('button-confirm-clear-session')).toBeEnabled();
  expect(await saved()).toBeNull();
  await page.reload();
  await expect(page.getByTestId('button-choose-rules')).toBeVisible();
  expect(await saved()).toBeNull();
});

for (const reviewing of [false, true]) {
  test('expired recovery leaves no ' + (reviewing ? 'answers in an open form' : 'retry on a resumed tab'), async ({ page }) => {
    await setup(page);
    await page.clock.install();
    const key = 'open-defender:case-guidance-recovery';
    await page.goto('/chat');
    await page.evaluate(({ key, reviewing }) => sessionStorage.setItem(key, JSON.stringify({
      expiresAt: Date.now() + 60_000, reviewingTimedOutAnswers: reviewing, guidanceTimedOut: !reviewing,
      pendingGuidanceData: { guidanceMode: 'rules', consentGiven: true, jurisdiction: 'PR',
        charges: [], chargesUnknown: true, caseStage: 'pretrial', custodyStatus: 'released',
        selectedConcerns: [], civilUrgency: {} },
    })), { key, reviewing });
    await page.goto('/chat?flow=case-roadmap');
    const button = page.getByTestId(reviewing ? 'button-generate-guidance' : 'button-use-rules-guidance');
    await expect(button).toBeVisible();
    if (reviewing) {
      await page.clock.fastForward(61_000);
    } else {
      await page.clock.setSystemTime(new Date(await page.evaluate(() => Date.now() + 61_000)));
      await page.evaluate(() => window.dispatchEvent(new Event('pageshow')));
    }
    await expect(button).toHaveCount(0);
    await expect(page.getByTestId('button-choose-rules')).toBeVisible();
    await expect(page.locator('.intake-exchange')).toHaveCount(0);
    expect(await page.evaluate(key => sessionStorage.getItem(key), key)).toBeNull();
  });
}

const recoveryKey = 'open-defender:case-guidance-recovery';

async function openTimedOutRecovery(page: Page) {
  await setup(page);
  await page.clock.install();
  await page.goto('/chat');
  await page.evaluate(key => sessionStorage.setItem(key, JSON.stringify({
    expiresAt: Date.now() + 60_000, guidanceTimedOut: true, reviewingTimedOutAnswers: false,
    pendingGuidanceData: { guidanceMode: 'rules', consentGiven: true, jurisdiction: 'PR',
      charges: [], chargesUnknown: true, caseStage: 'pretrial', custodyStatus: 'released',
      selectedConcerns: [], civilUrgency: {} },
  })), recoveryKey);
  await page.goto('/case-guidance');
  await expect(page.getByTestId('button-use-rules-guidance')).toBeVisible();
}

test('an early recovery timer re-arms after the wall clock moves back', async ({ page }) => {
  await openTimedOutRecovery(page);
  await page.clock.setSystemTime(new Date(await page.evaluate(() => Date.now() - 30_000)));
  await page.clock.fastForward(61_000);
  await expect(page.getByTestId('button-use-rules-guidance')).toBeVisible();
  await page.clock.fastForward(31_000);
  await expect(page.getByTestId('button-use-rules-guidance')).toHaveCount(0);
  await expect(page.getByTestId('button-start-guidance')).toBeVisible();
});

test('confirmed clear removes another open tab’s saved recovery, opening the dialog alone does not', async ({ page, context }) => {
  await setup(page);
  const peer = await context.newPage();
  await openTimedOutRecovery(peer);
  await page.goto('/chat?flow=case-roadmap');
  await page.getByTestId('button-choose-rules').click();
  await page.getByTestId('button-open-clear-session').click();
  await expect(page.getByText(/resets chat and saved answers in open tabs/)).toBeVisible();
  await expect(peer.getByTestId('button-use-rules-guidance')).toBeVisible();
  await page.getByTestId('button-confirm-clear-session').click();
  await expect(peer.getByTestId('button-start-guidance')).toBeVisible();
  expect(await peer.evaluate(key => sessionStorage.getItem(key), recoveryKey)).toBeNull();
  await peer.close();
});

for (const succeeds of [true, false]) {
  test('retry started before expiry ' + (succeeds ? 'delivers a late result' : 'cannot restore expired answers on failure'), async ({ page }) => {
    await openTimedOutRecovery(page);
    let release!: () => void;
    const delayed = new Promise<void>(resolve => { release = resolve; });
    await page.route('**/api/legal-guidance/rules', async route => {
      await delayed;
      await route.fulfill({ json: succeeds ? result : { success: false } });
    });
    const sent = page.waitForRequest('**/api/legal-guidance/rules');
    await page.getByTestId('button-use-rules-guidance').click();
    await sent;
    try {
      await page.clock.fastForward(61_000);
      await page.evaluate(() => window.dispatchEvent(new Event('pageshow')));
      await expect(page.getByTestId('button-cancel-guidance-request')).toBeVisible();
      expect(await page.evaluate(key => sessionStorage.getItem(key), recoveryKey)).toBeNull();
    } finally {
      release();
    }
    await expect(page.getByTestId(succeeds ? 'guidance-dashboard' : 'button-start-guidance')).toBeVisible();
    await expect(page.getByTestId('button-review-guidance-answers')).toHaveCount(0);
    expect(await page.evaluate(key => sessionStorage.getItem(key), recoveryKey)).toBeNull();
  });
}

test('a successful retry retires its deadline before the next intake', async ({ page }) => {
  await openTimedOutRecovery(page);
  let submissions = 0;
  await page.route('**/api/legal-guidance/rules', async route => {
    submissions++;
    await route.fulfill({ json: { ...result, sessionId: 'synthetic-' + submissions } });
  });
  await page.getByTestId('button-use-rules-guidance').click();
  await expect(page.getByTestId('guidance-dashboard')).toBeVisible();
  expect(await page.evaluate(key => sessionStorage.getItem(key), recoveryKey)).toBeNull();
  // Close keeps the same component mounted. New session would clear state itself.
  await page.getByTestId('button-close-dashboard').click();
  await page.getByTestId('button-proceed-without-export').click();
  await page.getByTestId('button-start-guidance').click();
  await intake(page, 'rules', false);
  await page.clock.fastForward(61_000);
  await page.evaluate(() => document.dispatchEvent(new Event('visibilitychange')));
  await page.getByTestId('button-generate-guidance').click();
  await expect(page.getByTestId('guidance-dashboard')).toBeVisible();
  expect(submissions).toBe(2);
});

for (const mode of ['rules', 'stream', 'stream-http'] as const) {
  test('coordination outages keep recovery on ' + mode, async ({ page }) => {
    await openTimedOutRecovery(page);
    const rules = mode === 'rules';
    const url = '**/api/legal-guidance/' + (rules ? 'rules' : 'stream');
    await page.route(url, route => mode === 'stream'
      ? route.fulfill({ contentType: 'text/event-stream',
          body: 'data: {"type":"chunk","text":"synthetic"}\n\ndata: {"type":"error","code":"SESSION_UNAVAILABLE"}\n\n' })
      : route.fulfill({ status: 503, json: { success: false, code: 'SESSION_UNAVAILABLE' } }));
    const response = page.waitForResponse(url);
    await page.getByTestId(rules ? 'button-use-rules-guidance' : 'button-retry-ai-guidance').click();
    await response;
    await expect(page.getByTestId('button-review-guidance-answers')).toBeVisible();
    expect(await page.evaluate(key => sessionStorage.getItem(key), recoveryKey)).not.toBeNull();
    await page.reload();
    await expect(page.getByTestId('button-review-guidance-answers')).toBeVisible();
  });

  test('another tab ending the session clears recovery on ' + mode, async ({ page }) => {
    await openTimedOutRecovery(page);
    const rules = mode === 'rules';
    const url = '**/api/legal-guidance/' + (rules ? 'rules' : 'stream');
    await page.route(url, route => mode === 'stream'
      ? route.fulfill({ contentType: 'text/event-stream',
          body: 'data: {"type":"chunk","text":"synthetic"}\n\ndata: {"type":"error","code":"SESSION_EXPIRED"}\n\n' })
      : route.fulfill({ status: 409, json: { success: false, code: 'SESSION_EXPIRED' } }));
    await page.getByTestId(rules ? 'button-use-rules-guidance' : 'button-retry-ai-guidance').click();
    await expect(page.getByTestId('button-start-guidance')).toBeVisible();
    await expect(page.getByText('This session ended. Saved answers were cleared from this tab.').first()).toBeVisible();
    await expect(page.getByTestId('button-review-guidance-answers')).toHaveCount(0);
    expect(await page.evaluate(key => sessionStorage.getItem(key), recoveryKey)).toBeNull();
    await page.reload();
    await expect(page.getByTestId('button-start-guidance')).toBeVisible();
    await expect(page.getByTestId('button-review-guidance-answers')).toHaveCount(0);
  });
}

test('cancelling a retry prevents its stored answers returning on reload', async ({ page }) => {
  await openTimedOutRecovery(page);
  let release!: () => void;
  const gate = new Promise<void>(resolve => { release = resolve; });
  await page.route('**/api/legal-guidance/rules', async route => {
    await gate;
    await route.fulfill({ json: result });
  });
  const sent = page.waitForRequest('**/api/legal-guidance/rules');
  await page.getByTestId('button-use-rules-guidance').click();
  await sent;
  try {
    await page.getByTestId('button-cancel-guidance-request').click();
    await expect(page.getByTestId('button-start-guidance')).toBeVisible();
    expect(await page.evaluate(key => sessionStorage.getItem(key), recoveryKey)).toBeNull();
  } finally {
    release();
  }
  await page.reload();
  await expect(page.getByTestId('button-start-guidance')).toBeVisible();
  await expect(page.getByTestId('button-review-guidance-answers')).toHaveCount(0);
});

test('a retry click after the deadline explains why the answers were cleared', async ({ page }) => {
  await openTimedOutRecovery(page);
  let submissions = 0;
  await page.route('**/api/legal-guidance/rules', route => {
    submissions++;
    return route.fulfill({ json: result });
  });
  // Advance the wall clock without first dispatching the deadline timer.
  await page.clock.setSystemTime(new Date(await page.evaluate(() => Date.now() + 61_000)));
  await page.getByTestId('button-use-rules-guidance').click();
  await expect(page.getByText('This session ended. Saved answers were cleared from this tab.').first()).toBeVisible();
  expect(await page.evaluate(key => sessionStorage.getItem(key), recoveryKey)).toBeNull();
  expect(submissions).toBe(0);
});

for (const legacy of [true, false]) {
  test(`recovered background distinguishes ${legacy ? 'ambiguous old blanks' : 'explicit neutral answers'}`, async ({ page }) => {
    await setup(page);
    await page.addInitScript(({ key, legacy }) => sessionStorage.setItem(key, JSON.stringify({
      ...(legacy ? {} : { answerVersion: 2 }),
      expiresAt: Date.now() + 60_000, reviewingTimedOutAnswers: true, guidanceTimedOut: false,
      pendingGuidanceData: {
        guidanceMode: 'ai', consentGiven: true, jurisdiction: 'PR', charges: [], chargesUnknown: true,
        caseStage: 'pretrial', custodyStatus: 'released', selectedConcerns: [], civilUrgency: {},
        priorConvictions: null, hasMinorChildren: false, hasProfessionalLicense: true, hasHousingAssistance: null,
      },
    })), { key: recoveryKey, legacy });
    await page.goto('/chat?flow=case-roadmap');
    await page.getByTestId('button-prev-civil-emergencies').click();
    await page.getByTestId('button-prev-additional-details').click();
    await expect(page.getByTestId('select-minor-children')).toHaveText('No');
    await expect(page.getByTestId('select-professional-license')).toHaveText('Yes');
    await expect(page.getByTestId('select-prior-convictions')).toHaveText(legacy ? 'Select an option' : 'Not sure / prefer not to say');
    await expect(page.getByTestId('select-housing-assistance')).toHaveText(legacy ? 'Select an option' : 'Prefer not to say');
    await page.getByTestId('button-continue-background').click();
    const answers = page.locator('.intake-answer').last().locator('li');
    await expect(answers).toHaveText([
      ...(legacy ? [] : ['Prior convictions: Not sure / prefer not to say']),
      'Minor children in your care: No', 'Professional license: Yes',
      ...(legacy ? [] : ['Public or subsidized housing: Prefer not to say']),
    ]);
  });
}
