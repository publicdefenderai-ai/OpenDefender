import { expect, test } from "@playwright/test";
import { publishedEndpoints } from "../fixtures/api-reference-published";
import { apiReferenceDesign } from "../../client/src/locales/api-reference-design";
for (const language of ["en", "es", "zh"] as const)
  for (const theme of ["light", "dark"]) {
    test(`API reference ${language} ${theme}`, async ({ page }) => {
      await page.addInitScript(
        ({ language, theme }) => {
          localStorage.setItem("i18nextLng", language);
          localStorage.setItem("public-defender-theme", theme);
          Object.defineProperty(navigator, "clipboard", {
            value: {
              writeText: async (text: string) => {
                (window as any).copiedRequest = text;
              },
            },
          });
        },
        { language, theme },
      );
      await page.route("**/api/v1/stats", (route) =>
        route.fulfill({
          json: { success: true, totalDocuments: 0, jurisdictions: 0 },
        }),
      );
      await page.goto("/api-docs");
      const root = page.locator(".api-reference");
      const copy = apiReferenceDesign[language];
      await expect(page.locator("main")).toHaveCount(1);
      await expect(root.locator("h1")).toHaveText(copy.accent);
      await expect(root.locator(".api-reference-stats")).toContainText(
        "0 documents; 0 jurisdictions",
      );
      await expect(root.locator("details")).toHaveCount(9);
      await expect(root.locator("details[open]")).toHaveCount(1);
      for (const endpoint of publishedEndpoints) {
        const detail = root
          .locator("details")
          .filter({
            has: page.locator("summary code", {
              hasText: new RegExp(
                "^" +
                  endpoint.path.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") +
                  "$",
              ),
            }),
          });
        await expect(detail.locator("summary")).toContainText(endpoint.summary);
        if (!(await detail.evaluate((el) => (el as HTMLDetailsElement).open))) {
          await detail.locator("summary").focus();
          await page.keyboard.press("Enter");
        }
        await expect(detail.locator("h3").first()).toHaveText(
          "Example request",
        );
        await detail
          .getByRole("button", { name: copy.copy, exact: true })
          .click();
        const copied = await page.evaluate(() => (window as any).copiedRequest);
        const url = new URL(copied.slice(6, -1));
        expect(url.origin).toBe(new URL(page.url()).origin);
        expect(url.pathname).toBe(
          endpoint.path.replace(":id", "ca-dui-first-offense"),
        );
        expect(url.searchParams.has("id")).toBe(false);
        if (endpoint.path.endsWith("/:id"))
          expect(url.searchParams.has("lang")).toBe(false);
        await expect(detail.getByRole("status")).toHaveText(copy.copied);
      }
      for (const width of [1280, 320]) {
        await page.setViewportSize({ width, height: 900 });
        expect(
          await root
            .locator("pre,table,summary,p,h1,h2,button")
            .evaluateAll((els) =>
              els
                .filter(
                  (el) =>
                    el.getBoundingClientRect().right > innerWidth + 1 ||
                    el.scrollWidth > el.clientWidth + 1,
                )
                .map((el) => el.textContent),
            ),
        ).toEqual([]);
      }
      await root
        .locator("nav")
        .first()
        .getByRole("link", { name: copy.export, exact: true })
        .click();
      await expect(root.locator("#api-export")).toBeFocused();
      await root.locator("details").first().locator("summary").click();
      const before = await root
        .locator("details")
        .evaluateAll((els) => els.map((el) => (el as HTMLDetailsElement).open));
      await page.evaluate(() => window.dispatchEvent(new Event("beforeprint")));
      await expect(root.locator("details[open]")).toHaveCount(9);
      await page.evaluate(() => window.dispatchEvent(new Event("afterprint")));
      expect(
        await root
          .locator("details")
          .evaluateAll((els) =>
            els.map((el) => (el as HTMLDetailsElement).open),
          ),
      ).toEqual(before);
      for (const href of [
        "/api/v1/openapi.json",
        "/api/v1/schemas",
        "/widgets",
        "/tech-docs",
        "/data-sources",
        "https://github.com/publicdefenderai-ai/OpenDefender",
      ])
        await expect(root.locator(`a[href="${href}"]`)).toBeVisible();
    });
  }
test("Unavailable statistics and clipboard failure remain understandable", async ({
  page,
}) => {
  await page.addInitScript(() => {
    localStorage.setItem("i18nextLng", "en");
    Object.defineProperty(navigator, "clipboard", {
      value: {
        writeText: async () => {
          throw new Error("denied");
        },
      },
    });
  });
  let requests = 0;
  await page.route("**/api/v1/stats", (route) => {
    requests++;
    return route.fulfill({
      json:
        requests === 1
          ? { success: true, totalDocuments: null, jurisdictions: 57 }
          : { success: true, totalDocuments: 123, jurisdictions: 4 },
    });
  });
  await page.goto("/api-docs");
  const root = page.locator(".api-reference");
  await expect(root.locator(".api-reference-stats")).toContainText(
    "Index statistics are unavailable.",
  );
  await root.getByRole("button", { name: "Try again" }).click();
  await expect(root.locator(".api-reference-stats")).toContainText(
    "123 documents; 4 jurisdictions",
  );
  await root
    .getByRole("button", { name: "Copy request", exact: true })
    .first()
    .click();
  await expect(root.locator(".api-reference-hero [role=status]")).toHaveText(
    "Could not copy. Select the request text to copy it.",
  );
});
