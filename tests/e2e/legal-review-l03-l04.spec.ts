import { expect, test } from '@playwright/test';
import en from '../../client/src/locales/en';
import es from '../../client/src/locales/es';
import zh from '../../client/src/locales/zh';

for (const [language, locale] of Object.entries({ en, es, zh })) {
  test(`reviewed phone/plea text reaches printed cards and unsecured bond renders: ${language}`, async ({ page }, testInfo) => {
    await page.addInitScript(language => localStorage.setItem('i18nextLng', language), language);
    await page.emulateMedia({ reducedMotion: 'reduce' });
    const t = locale.translation;
    await page.goto('/quick-reference-cards');
    await page.emulateMedia({ media: 'print' });
    const print = page.getByTestId('print-all-cards');
    await expect(print).toBeVisible();
    await expect(print).toContainText(t.quickRef.police.arrested2);
    await expect(print).toContainText(t.quickRef.police.arrested4);
    await expect(print).toContainText(t.quickRef.arraignment.say1);
    await expect(print).not.toContainText(t.first24Hours.steps.step3.context);
    await expect(print).not.toContainText(t.first24Hours.steps.step6.c1);
    for (const text of [t.quickRef.police.arrested2, t.quickRef.police.arrested4, t.quickRef.arraignment.say1]) {
      expect(text.length).toBeLessThan(150);
      if (language !== 'zh') expect(text.split(/\s+/).length).toBeLessThanOrEqual(22);
    }
    await page.pdf({ path: testInfo.outputPath(`quick-cards-${language}.pdf`), format: 'Letter', printBackground: true });
    await page.emulateMedia({ media: 'screen' });
    await page.goto('/case-timeline#bail-guide');
    await page.getByRole('button', { name: t.process.guides.bail.options.title, exact: true }).click();
    const options = t.process.guides.bail.options.types;
    expect(options).toHaveLength(5);
    for (const option of options) await expect(page.getByText(option.description, { exact: true })).toBeVisible();
    await page.getByRole('button', { name: t.process.guides.bail.missCourt.title, exact: true }).click();
    await expect(page.getByText(t.process.guides.bail.missCourt.consequences[0], { exact: true })).toBeVisible();
    await page.goto('/first-24-hours#step-booking');
    await expect(page.getByText(t.first24Hours.steps.step2.c2, { exact: true })).toBeVisible();
    expect(t.first24Hours.steps.step2.c2).toContain('851.5');
    await page.goto('/first-24-hours#step-arraignment');
    // The displayed context cards and printed quick-reference cards must agree.
    await expect(page.getByText(t.first24Hours.steps.step6.c1, { exact: true }).first()).toBeVisible();
  });
}
test('search scenarios expose the qualifications instead of absolute warrant/unlock rules', async ({ page }) => {
  await page.goto('/rights-info');
  await page.getByTestId('tab-search').click();
  const reader = page.locator('#search-scenario-reader');
  await page.getByRole('button', { name: 'Vehicle Search', exact: true }).click();
  await expect(reader).toContainText('This does not lower the probable-cause standard');
  await expect(reader).toContainText('Arrest alone does not authorize every vehicle search');
  await page.getByRole('button', { name: 'Home Search', exact: true }).click();
  await expect(reader).toContainText('They are not always required to show it before entry');
  await page.getByRole('button', { name: 'Search of Your Person', exact: true }).click();
  await expect(reader).toContainText('In the Third Circuit, strip searches incident to arrest outside jails');
  await page.getByRole('button', { name: 'Phone Search', exact: true }).click();
  await expect(reader).toContainText('Courts are split on when this is testimonial');
  await expect(reader).toContainText('foregone-conclusion doctrine');
  await expect(page.getByText('Strip searches require a warrant or serious emergency', { exact: true })).toHaveCount(0);
});

test('juvenile counsel scenario distinguishes requesting a parent from a lawyer', async ({ page }) => {
  await page.goto('/right-to-counsel');
  await page.locator('#unclear-situations-trigger').click();
  await page.getByRole('button').filter({ hasText: "You're a juvenile being questioned" }).click();
  await expect(page.getByText(/Asking for a parent does not necessarily invoke the right to counsel/)).toBeVisible();
});

// Assert the legal distinction independently of imported display-copy values.
const counselAttachment = {
  en: { formal: 'when formal criminal proceedings start, not merely upon arrest', appearance: 'where the charge is explained and liberty is restricted', custody: 'these protections do not depend on formal charges', old: 'right to an attorney applies from the moment of arrest' },
  es: { formal: 'cuando se inicia el proceso penal formal, no por el solo hecho del arresto', appearance: 'se informa de la acusación y se restringe la libertad', custody: 'estas protecciones no dependen de que se hayan presentado cargos formales', old: 'derecho a un abogado aplica desde el momento del arresto' },
  zh: { formal: '在正式刑事程序开始时生效，而非仅因被捕就生效', appearance: '被告知指控且人身自由受到限制', custody: '这些保障不以正式提出指控为前提', old: '律师权利从被捕那一刻起即适用' },
};
const restoredCounsel = {
  en: { tx: 'Article 15.17 magistration', appointed: 'court-appointed counsel in qualifying criminal cases', practical: 'A clear request for a lawyer during custodial questioning requires questioning to stop', booking: 'Miranda warnings are generally required before custodial interrogation, including before booking', stale: 'Miranda warnings are not required at this stage' },
  es: { tx: 'magistrado del artículo 15.17', appointed: 'uno designado por el tribunal en los casos penales que cumplan los requisitos', practical: 'Una solicitud clara de un abogado durante un interrogatorio bajo custodia exige que el interrogatorio se detenga', booking: 'se requieren advertencias Miranda antes del interrogatorio bajo custodia, incluso antes del fichaje', stale: 'Las advertencias de Miranda no son obligatorias en esta etapa' },
  zh: { tx: '第15.17条规定的首次治安法官听证', appointed: '在符合条件的刑事案件中可以获得法院指定的律师', practical: '在羁押讯问中明确要求律师后，讯问必须停止', booking: '羁押讯问前通常必须告知米兰达权利，包括登记入监之前', stale: '此阶段不需要Miranda警告' },
};
for (const [language, copy] of Object.entries(counselAttachment)) {
  test(`counsel attachment distinction reaches arrest note, rights and urgent chat: ${language}`, async ({ page }) => {
    await page.addInitScript(language => localStorage.setItem('i18nextLng', language), language);
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/first-24-hours#step-arrest');
    const main = page.getByRole('main');
    await expect(main).toContainText(copy.formal);
    await expect(main).toContainText(copy.appearance);
    await page.emulateMedia({ media: 'print' });
    await expect(main.getByText(new RegExp(copy.formal))).toBeVisible();
    await page.emulateMedia({ media: 'screen' });
    const restored = restoredCounsel[language as keyof typeof restoredCounsel];
    const locale = { en, es, zh }[language as 'en' | 'es' | 'zh'].translation;
    await expect(main).toContainText(restored.booking);
    await expect(main).not.toContainText(restored.stale);
    // The legacy deep-dive accordion is hidden in the current design. Check its
    // retained locale text without claiming it is visible or forcing it open.
    expect(locale.first24Hours.accordion.counselStateTX).toContain(restored.tx);
    expect(locale.first24Hours.accordion.counselFifthBody).toContain(restored.appointed);
    await page.goto('/rights-info');
    await page.getByTestId('tab-arrest').click();
    await expect(main).toContainText(copy.formal);
    await expect(main).toContainText(copy.custody);
    await expect(main).toContainText(restored.practical);
    await expect(main).not.toContainText(copy.old);
    await page.goto('/chat');
    await page.getByTestId('quick-reply-urgent-yes').click();
    const log = page.getByRole('log');
    await expect(log).toContainText(copy.formal);
    await expect(log).toContainText(copy.appearance);
    await expect(log).toContainText(copy.custody);
    await expect(log).toContainText(restored.appointed);
    await expect(log).toContainText(restored.practical);
    await expect(log).not.toContainText(copy.old);
  });
}
