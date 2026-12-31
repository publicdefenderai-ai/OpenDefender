import { expect, test } from "@playwright/test";
import en from "../../client/src/locales/en";
import es from "../../client/src/locales/es";
import zh from "../../client/src/locales/zh";
import { privacySupplementCopy } from "../../client/src/pages/privacy-supplement-copy";

function textFragments(value: unknown): string[] {
  if (typeof value === "string") return [value.trim()];
  return value && typeof value === "object" ? Object.values(value).flatMap(textFragments) : [];
}

for (const language of ["en", "es", "zh"] as const) {
  for (const theme of ["light", "dark"]) {
    test(`Privacy Policy content and AI inventory in ${language}, ${theme}`, async ({ page }) => {
      await page.addInitScript(({ language, theme }) => {
        localStorage.setItem("i18nextLng", language);
        localStorage.setItem("public-defender-theme", theme);
      }, { language, theme });
      await page.goto("/privacy-policy");
      const article = page.locator(".privacy-reader");
      const policy = { en, es, zh }[language].translation.privacyPolicy;
      const supplement = privacySupplementCopy[language];
      const documentCopy = policy.documentSummarizer;
      const letters = {en: 'Letter Generator', es: 'Generador de Cartas', zh: '信函生成器'}[language];
      await expect(article).toContainText(letters);
      const retired = /letter generator|generador de cartas|信函生成|document Q&A|preguntas de documentos|文件摘要与问答/i;
      expect(JSON.stringify(supplement.aiUse.bullets)).not.toMatch(retired);
      expect(JSON.stringify(supplement.inventory.rows)).not.toMatch(retired);
      expect({ en, es, zh }[language].translation.disclaimers.aiDisclosure.p1).not.toMatch(retired);
      const freeTextTerms = {en:'chat messages and other free-text input',es:'mensajes de chat y otros textos ingresados libremente',zh:'聊天消息和其他自由输入的文字'};
      expect(supplement.inventory.rows[0][1]).not.toContain(freeTextTerms[language]);
      await expect(article).toContainText(policy.technical.sessions.checklists);
      await expect(article).toContainText(policy.caseData.memoryOnly.description);

      const published = [policy.hero, policy.principles, policy.caseData, documentCopy.title,
        documentCopy.summary, documentCopy.noStorage, documentCopy.summaryNotStored, documentCopy.aiProcessing,
        documentCopy.supportedFiles, policy.technical, policy.rights, policy.changes, policy.contact, supplement];
      for (const text of published.flatMap(textFragments)) await expect(article).toContainText(text);
      await expect(article.locator('summary')).toContainText(policy.reader.contents.replace('{{count}}', '13'));
      await expect(article.locator('#external-links')).toHaveCount(1);
      await expect(article).not.toContainText(/24-hour|24 horas|24小时|makes? no server calls/i);
      await page.emulateMedia({ media: 'print' });
      await expect(article.getByText(supplement.externalLinks.body, { exact: true })).toBeVisible();
      await expect(article.getByText(policy.technical.sessions.checklists, {exact: true})).toBeVisible();
      await expect(article.getByText(policy.caseData.memoryOnly.description, {exact: true})).toBeVisible();
      await expect(article.getByText(documentCopy.summaryNotStored.description, { exact: true })).toBeVisible();
      await page.emulateMedia({ media: 'screen' });
      const index = article.getByRole("navigation", { name: policy.reader.index });
      const inventory = article.getByRole("table", { name: supplement.inventory.title });
      await expect(article.locator('a[href="https://www.anthropic.com/legal/commercial-terms"]')).toHaveCount(2);
      for (const width of [1280, 320]) {
        await page.setViewportSize({ width, height: 800 });
        await article.locator("summary").focus();
        await page.keyboard.press("Enter");
        expect(await index.getByRole("link").allTextContents()).toEqual(await article.getByRole("heading", { level: 2 }).allTextContents());
        await expect(index.getByRole("link")).toHaveCount(13);
        await index.getByRole("link", { name: supplement.inventory.title }).focus();
        await page.keyboard.press("Enter");
        await expect(article.getByRole("heading", { name: supplement.inventory.title })).toBeFocused();
        await expect(inventory.getByRole("columnheader")).toHaveCount(3);
        for (const [feature, sent, retention] of supplement.inventory.rows) {
          const row = inventory.getByRole("row").filter({ has: page.getByRole("rowheader", { name: feature }) });
          if (width === 320) {
            const rowWidth = (await row.boundingBox())!.width;
            expect((await row.getByRole("rowheader").boundingBox())!.width).toBeGreaterThan(rowWidth * 0.95);
          }
          await expect(row).toContainText(sent);
          await expect(row).toContainText(retention);
        }
        expect(await article.locator("p, li, h1, h2, h3, th, td, a").evaluateAll(nodes =>
          nodes.filter(node => node.getBoundingClientRect().right > innerWidth + 1).length)).toBe(0);
        await article.locator("summary").click();
      }
    });
  }
}
