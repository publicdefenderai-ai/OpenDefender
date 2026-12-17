import { expect, test, type Page } from '@playwright/test';

async function checkStep(page: Page, step: number) {
  await expect(page.getByTestId('qa-step-label')).toContainText(new RegExp(`(?:Step |Paso |第)${step}(?: of 7| de 7|步，共7步)`));
  await expect(page.getByTestId('qa-step-label')).toBeFocused();
  await expect(page.locator('.case-intake')).not.toContainText('design.case');
  const overflow = await page.locator('.case-intake :is(button,p,h3,label,[role=combobox])').evaluateAll(nodes => nodes.filter(n => {
    const r = n.getBoundingClientRect();
    return r.width > 0 && (r.left < -1 || r.right > innerWidth + 1);
  }).map(n => n.textContent));
  expect(overflow).toEqual([]);
}
for (const surface of ['form', 'conversation']) {
for (const language of ['en', 'es', 'zh']) {
  for (const theme of ['light', 'dark']) {
    test(`seven-step intake and both choices at 320px: ${surface}/${language}/${theme}`, async ({ page }) => {
      await page.setViewportSize({ width: 320, height: 844 });
      await page.emulateMedia({ reducedMotion: 'reduce' });
      await page.addInitScript(({ language, theme }) => {
        localStorage.setItem('i18nextLng', language);
        localStorage.setItem('public-defender-theme', theme);
      }, { language, theme });
      await page.route('**/api/ai/status', route => route.fulfill({ json: { available: true } }));
      await page.route('**/api/captcha/config', route => route.fulfill({ json: { required: false } }));
      for (const mode of ['ai', 'rules']) {
        await page.goto(surface === 'form' ? '/case-guidance' : '/chat?flow=case-roadmap');
        await expect(page.locator('html')).toHaveClass(new RegExp(`\\b${theme}\\b`));
        if (surface === 'form') {
          await expect(page.getByTestId('heading-case-title')).not.toContainText('design.case');
          await expect(page.locator('.case-entry button[data-testid^="button-start-guidance"]')).toHaveCount(1);
          const alternatives = page.locator('.case-entry-actions a');
          await expect(alternatives).toHaveCount(2);
          await expect(alternatives.first()).toHaveAttribute('href', '/first-24-hours');
          await expect(alternatives.last()).toHaveAttribute('href', '/rights-info');
          expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
          await page.getByTestId('button-start-guidance').click();
        }
        await checkStep(page, 1);
        await expect(page.locator('.case-option-label')).toHaveCount(2);
        await page.getByTestId(`button-choose-${mode}`).focus();
        await page.keyboard.press('Enter');
        await checkStep(page, 2);
        await expect(page.getByTestId('button-next-jurisdiction')).toBeDisabled();
        await page.getByTestId('select-jurisdiction').click();
        await page.getByRole('option').filter({ hasText: /California|加利福尼亚/ }).click();
        await page.getByTestId('button-next-jurisdiction').click();
        await checkStep(page, 3);
        await page.locator('#charges-unknown').click();
        await page.getByTestId('button-next-case-details').click();
        await checkStep(page, 4);
        for (const id of ['select-case-stage', 'select-custody-status', 'select-has-attorney']) {
          await page.getByTestId(id).click();
          await page.getByRole('option').first().click();
        }
        await page.getByTestId('button-continue-status').click();
        await checkStep(page, 5);
        const fields = ['prior-convictions', 'minor-children', 'professional-license', 'housing-assistance'];
        const answers: string[] = [];
        await expect(page.getByTestId('qa-step-label')).toContainText({
          en: 'Your Situation', es: 'Su situación', zh: '您的情况',
        }[language]!);
        for (const field of fields) {
          const trigger = page.getByTestId('select-' + field);
          await expect(trigger).toHaveAttribute('data-placeholder', '');
          if (mode === 'rules') continue; // Leave every optional field untouched.
          await trigger.click();
          const neutral = page.getByRole('option').last();
          const answer = await neutral.innerText();
          answers.push(answer);
          await neutral.click();
          await expect(trigger).toHaveText(answer);
          expect(await trigger.locator('span').first().evaluate(el => el.scrollHeight <= el.clientHeight + 1)).toBe(true);
        }
        await page.getByTestId('button-continue-background').click();
        await checkStep(page, 6);
        if (surface === 'conversation') {
          const lines = page.locator('.intake-answer').last().locator('li');
          if (mode === 'rules') {
            await expect(lines).toHaveText([{
              en: 'No optional information added', es: 'No se agregó información opcional', zh: '未添加可选信息',
            }[language]!]);
          } else {
            await expect(lines).toHaveCount(4);
            await expect(lines).toContainText(answers);
          }
        }
        await page.locator('.case-intake .case-continue').click();
        await checkStep(page, 7);
        await expect(page.getByTestId('guidance-ready')).toHaveText({
          en: 'You can generate your guidance now.', es: 'Ya puede generar su orientación.', zh: '现在可以生成您的指引了。',
        }[language]!);
        await expect(page.getByTestId('button-generate-guidance')).toBeEnabled();
        await page.getByTestId('button-prev-civil-emergencies').click();
        await checkStep(page, 6);
        await page.getByTestId('button-prev-additional-details').click();
        for (const [i, field] of fields.entries()) {
          const trigger = page.getByTestId('select-' + field);
          if (mode === 'rules') await expect(trigger).toHaveAttribute('data-placeholder', '');
          else await expect(trigger).toHaveText(answers[i]);
        }
        await page.getByTestId('button-prev-background').click();
        await page.getByTestId('button-prev-status').click();
        await checkStep(page, 3);
        await expect(page.locator('#charges-unknown')).toHaveAttribute('data-state', 'checked');
        await page.getByTestId('button-prev-case-details').click();
        await expect(page.getByTestId('select-jurisdiction')).not.toHaveText('');
        await page.getByTestId('button-prev-jurisdiction').click();
        await checkStep(page, 1);
        await page.getByTestId('button-cancel-qa').click();
        await expect(page.getByTestId(surface === 'form' ? 'button-start-guidance' : 'quick-reply-urgent-no')).toBeVisible();
      }
    });
  }
}

}
