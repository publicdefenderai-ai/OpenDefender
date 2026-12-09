import { allChargeSearchIds } from './helpers/charge-search-pages';
import { expect, test, type Page } from "@playwright/test";
import {
  CALIFORNIA_CANONICAL_RECORDS,
  CALIFORNIA_LEGACY_DISPOSITIONS,
} from "./helpers/california-authority-fixture";

const MOBILE_LANGUAGES = ["en", "es", "zh"] as const;
const PHONE_VIEWPORTS = [
  { width: 390, height: 844, name: "portrait" },
  { width: 667, height: 375, name: "narrow landscape" },
] as const;

async function expectNoHorizontalOverflow(page: Page, width: number) {
  // Let route transition animations finish before measuring transformed bounds.
  await page.waitForTimeout(500);
  const dimensions = await page.evaluate(() => {
    const viewportWidth = window.innerWidth;
    const overflowing = Array.from(document.querySelectorAll<HTMLElement>("body *"))
      .map((element) => {
        const rect = element.getBoundingClientRect();
        return { tag: element.tagName, className: element.className, right: Math.round(rect.right), left: Math.round(rect.left) };
      })
      .filter(({ right, left }) => right > viewportWidth + 1 || left < -1)
      .sort((a, b) => b.right - a.right)
      .slice(0, 3);

    return {
      bodyWidth: document.body.scrollWidth,
      documentWidth: document.documentElement.clientWidth,
      viewportWidth,
      overflowing,
    };
  });
  expect(dimensions.bodyWidth, `${page.url()} overflow details: ${JSON.stringify(dimensions.overflowing)}`).toBeLessThanOrEqual(width);
  expect(dimensions.bodyWidth).toBeLessThanOrEqual(dimensions.documentWidth);
}

test.describe("intent navigation and accessibility", () => {
  for (const [language, home, mobile, breadcrumb] of [
    ["en", "Home", "Mobile navigation", "Breadcrumb"],
    ["es", "Inicio", "Navegación móvil", "Ruta de navegación"],
    ["zh", "首页", "移动导航", "页面路径"],
  ]) {
    test(`shared navigation labels follow the selected language: ${language}`, async ({ page }) => {
      await page.addInitScript(language => localStorage.setItem("i18nextLng", language), language);
      for (const route of ["/case-timeline", "/quick-reference", "/document-library", "/record-expungement", "/rights-info", "/immigration-guidance/find-attorney"]) {
        await page.setViewportSize({ width: 1280, height: 900 });
        await page.goto(route);
        const trail = page.getByRole("navigation", { name: breadcrumb, exact: true });
        await expect(trail.getByTestId("breadcrumb-link-0")).toHaveText(home);
      }
      await page.goto("/case-timeline");
      await page.setViewportSize({ width: 320, height: 820 });
      const nav = page.getByRole("navigation", { name: mobile, exact: true });
      await expect(nav.getByRole("link", { name: home, exact: true })).toBeVisible();
      await expect(page.getByTestId("breadcrumb-back-mobile")).toHaveText(home);
      await expectNoHorizontalOverflow(page, 320);
    });
  }

  test("language selectors name Simplified Chinese and retain switching on desktop and mobile", async ({ page }) => {
    await page.goto("/");
    for (const [width, id] of [[1280, "desktop"], [320, "mobile"]] as const) {
      await page.setViewportSize({ width, height: 900 });
      if (id === "mobile") await page.getByTestId("button-menu").click();
      const selector = page.getByTestId(`select-language-${id}`);
      await expect(selector).toBeVisible();
      await expect(selector.locator('option[value="zh"]')).toHaveText("简体中文");
      await selector.selectOption({ label: "简体中文" });
      await expect(selector).toHaveValue("zh");
      await expect(page.locator("html")).toHaveAttribute("lang", /^zh/);
      await expect(page.locator(".design-footer-languages")).toContainText("简体中文");
      const bounds = await selector.boundingBox();
      expect(bounds!.x + bounds!.width).toBeLessThanOrEqual(width);
      await selector.selectOption("en");
      await expect(page.locator("html")).toHaveAttribute("lang", "en");
      if (id === "mobile") await page.keyboard.press("Escape");
    }
  });

  test("home path cards have no nested interactive controls", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByRole("heading", { name: /what brings you here/i })).toBeVisible();

    const nestedInteractive = page.locator(
      '#paths a a, #paths a button, #paths button a, #paths button button, #paths [role="link"] a, #paths [role="link"] button'
    );
    await expect(nestedInteractive).toHaveCount(0);

    const startLink = page.getByRole("link", { name: /Someone was arrested/ });
    await startLink.focus();
    await expect(startLink).toBeFocused();
    await page.keyboard.press("Enter");
    await expect(page).toHaveURL(/\/first-24-hours$/);
  });

  test("refreshed pages use the shared menu without competing bottom navigation", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    for (const route of ["/", "/first-24-hours", "/immigration-guidance"]) {
      await page.goto(route);
      await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
      await expect(page.getByRole("navigation", { name: "Mobile navigation" })).toHaveCount(0);
      await page.getByTestId("button-menu").click();
      await expect(page.getByTestId("select-language-mobile")).toBeVisible();
      await expect(page.getByRole("navigation", { name: "Site menu" }).getByRole("link", { name: "First 24 Hours", exact: true })).toBeVisible();
      await expect(page.getByRole("navigation", { name: "Site menu" }).getByRole("link", { name: "Immigration", exact: true })).toBeVisible();
      await page.keyboard.press("Escape");
      await expect(page.getByTestId("button-menu")).toBeFocused();
    }
  });

  test("mobile navigation keeps full accessible names while fitting compact labels", async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 800 });
    await page.goto("/case-timeline");

    const mobileNav = page.getByRole("navigation", { name: "Mobile navigation" });
    const stageLink = mobileNav.getByRole("link", { name: "Understand a case stage" });

    await expect(stageLink).toBeVisible();
    await expect(stageLink.locator("span").last()).toHaveText("Case stage");
    await expect(stageLink).toHaveAttribute("aria-label", "Understand a case stage");

    const navBox = await mobileNav.boundingBox();
    const viewport = page.viewportSize();
    expect(navBox).not.toBeNull();
    expect(viewport).not.toBeNull();
    expect(navBox!.x).toBeGreaterThanOrEqual(0);
    expect(navBox!.x + navBox!.width).toBeLessThanOrEqual(viewport!.width);
  });

  test("mobile page reserves space for the fixed navigation", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/case-timeline");

    const main = page.locator('main#main-content[tabindex="-1"]');
    await expect(main).toHaveClass(/mobile-nav-page-offset/);
    const mobileNav = page.getByRole("navigation", { name: "Mobile navigation" });
    const launcher = page.locator('[data-testid="chat-launcher"]');
    await expect(launcher).toHaveCount(1);
    await expect(mobileNav).toHaveCSS("position", "fixed");

    const viewport = page.viewportSize();
    const navBox = await mobileNav.boundingBox();
    const launcherBox = await launcher.boundingBox();
    expect(viewport).not.toBeNull();
    expect(navBox).not.toBeNull();
    expect(launcherBox).not.toBeNull();
    expect(navBox!.y + navBox!.height).toBeCloseTo(viewport!.height, 0);
    expect(launcherBox!.y + launcherBox!.height).toBeLessThan(navBox!.y);
  });

  test("mobile chat initializes its welcome prompt without update-loop errors", async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 800 });
    const consoleErrors: string[] = [];
    page.on("console", (message) => {
      if (message.type() === "error") consoleErrors.push(message.text());
    });

    await page.goto("/chat");

    const log = page.getByRole("log", { name: "Chat messages" });
    await expect(log).toContainText("I'm an AI assistant");
    await expect(page.getByRole("button", { name: "Yes, I need help right now" })).toBeVisible();
    await expect(page.getByRole("button", { name: "No, I have time to talk" })).toBeVisible();

    const viewport = page.viewportSize();
    const dimensions = await page.evaluate(() => ({
      bodyWidth: document.body.scrollWidth,
      documentWidth: document.documentElement.clientWidth,
    }));
    expect(viewport).not.toBeNull();
    expect(dimensions.bodyWidth).toBeLessThanOrEqual(viewport!.width);
    expect(dimensions.bodyWidth).toBe(dimensions.documentWidth);
    expect(consoleErrors.some((message) => message.includes("Maximum update depth exceeded"))).toBe(false);
  });

  test("desktop chat launcher keeps its established bottom offset", async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.goto("/");

    const launcher = page.locator('[data-testid="chat-launcher"]');
    await expect(launcher).toBeVisible();
    await expect(launcher).toHaveCSS("bottom", "24px");
  });

  test("site search uses combobox and listbox keyboard semantics", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("button", { name: "Search site" }).click();

    const combobox = page.getByRole("combobox", { name: "Search" });
    await expect(combobox).toHaveAttribute("aria-autocomplete", "list");
    await expect(combobox).toHaveAttribute("aria-controls", "search-results");
    await combobox.fill("how accurate");

    const listbox = page.getByRole("listbox");
    await expect(listbox).toBeVisible({ timeout: 15_000 });
    const sourceOption = listbox.getByRole("option").filter({ hasText: "Data Sources" }).first();
    await expect(sourceOption).toBeVisible();

    await combobox.press("ArrowDown");
    await expect(combobox).toHaveAttribute("aria-activedescendant", /search-result-\d+/);
    await expect(combobox).toBeFocused();
  });

  test("release search keeps withheld authority charges out of results", async ({ page }) => {
    test.skip(!process.env.RELEASE_CHECK_PORT, "Release-only authority eligibility regression");

    const withheldResponse = await page.request.get(
      "/api/site-search?q=minor&types=charge&limit=50",
    );
    expect(withheldResponse.ok()).toBe(true);
    const withheldPayload = await withheldResponse.json();
    expect(
      withheldPayload.results.some(
        (result: { document?: { id?: string } }) =>
          result.document?.id === "charge-ny-minor-in-possession",
      ),
    ).toBe(false);

    const retainedResponse = await page.request.get(
      "/api/site-search?q=grand%20larceny&types=charge&limit=50",
    );
    expect(retainedResponse.ok()).toBe(true);
    const retainedPayload = await retainedResponse.json();
    expect(
      retainedPayload.results.some(
        (result: { document?: { id?: string } }) =>
          result.document?.id === "charge-ny-grand-theft-in-the-first-degree",
      ),
    ).toBe(true);

    const californiaResponse = await page.request.get(
      "/api/site-search?q=grand%20theft&types=charge&jurisdiction=CA&limit=50",
    );
    expect(californiaResponse.ok()).toBe(true);
    const californiaPayload = await californiaResponse.json();
    expect(
      californiaPayload.results.some(
        (result: { document?: { id?: string } }) =>
          result.document?.id === "charge-ca-grand-theft-487-a",
      ),
    ).toBe(true);
    expect(
      californiaPayload.results.some(
        (result: { document?: { id?: string } }) =>
          result.document?.id === "charge-ca-grand-theft-in-the-first-degree",
      ),
    ).toBe(false);

    const currentCaliforniaIds = CALIFORNIA_CANONICAL_RECORDS
      .filter((record) => record.selectable)
      .map((record) => record.canonicalId);
    const currentCaliforniaIdSet = new Set(currentCaliforniaIds);
    const withheldCaliforniaIds = CALIFORNIA_LEGACY_DISPOSITIONS
      .map((entry) => entry.legacyId)
      .filter((id) => !currentCaliforniaIdSet.has(id));

    const searchableCaliforniaIds = await allChargeSearchIds(page.request,
      '/api/site-search?q=CA&types=charge&jurisdiction=CA');

    const missingCurrentIds = currentCaliforniaIds
      .filter((id) => !searchableCaliforniaIds.has(id));
    expect(
      missingCurrentIds,
      "Current California authority IDs missing from charge search",
    ).toEqual([]);

    const leakedWithheldIds = withheldCaliforniaIds
      .filter((id) => searchableCaliforniaIds.has(id));
    expect(
      leakedWithheldIds,
      "Withheld California authority IDs returned by charge search",
    ).toEqual([]);

    const publicSearchCaliforniaIds = await allChargeSearchIds(page.request,
      '/api/v1/search?q=CA&types=charge&jurisdiction=CA');
    expect(publicSearchCaliforniaIds,
      'Public v1 charge search did not return every current California authority ID').toEqual(currentCaliforniaIdSet);
  });

  test("mobile resource tools render their initial states without overflow", async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 800 });

    await page.goto("/legal-glossary");
    await expect(page.getByRole("heading", { name: "Legal language. Plain explanations." })).toBeVisible();
    await expect(page.getByPlaceholder(/search legal terms/i)).toBeVisible();

    await page.goto("/document-summarizer");
    await expect(page.getByRole("heading", { name: "Understand what’s in front of you." }).first()).toBeVisible();
    await expect(page.getByRole("checkbox")).toBeVisible();
    await expect(page.getByRole("button", { name: /continue/i })).toBeDisabled();

    const dimensions = await page.evaluate(() => ({
      bodyWidth: document.body.scrollWidth,
      documentWidth: document.documentElement.clientWidth,
    }));
    expect(dimensions.bodyWidth).toBeLessThanOrEqual(360);
    expect(dimensions.bodyWidth).toBe(dimensions.documentWidth);
  });

  test("mobile legal-help inline finder stacks controls and validates short ZIPs locally", async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 800 });
    await page.goto("/legal-aid");
    await expect(page.getByTestId("card-public-defender")).toBeChecked();
    await expect(page.getByRole("dialog")).toHaveCount(0);
    const zipInput = page.getByTestId("input-pd-zip-code-resources");
    await zipInput.fill("12");
    await page.getByTestId("button-search-pd-resources").click();
    await expect(page.getByRole("alert")).toContainText(/five digit|5-digit|zip/i);
    await expect(zipInput).toHaveAttribute("aria-invalid", "true");
    await expectNoHorizontalOverflow(page, 360);
  });

  test("mobile release matrix covers supported languages and both phone orientations", async ({ page }) => {
    test.setTimeout(180_000);
    await page.goto("/");

    const layoutRoutes = [
      "/legal-glossary",
      "/document-summarizer",
      "/immigration-guidance",
      "/statutes",
      "/support/reputation/eligibility",
    ];

    for (const language of MOBILE_LANGUAGES) {
      await page.evaluate((lng) => localStorage.setItem("i18nextLng", lng), language);
      await page.setViewportSize(PHONE_VIEWPORTS[0]);

      for (const route of layoutRoutes) {
        await page.goto(route);
        await expect(page.locator("main h1").first()).toBeVisible({ timeout: 15_000 });
        await expectNoHorizontalOverflow(page, PHONE_VIEWPORTS[0].width);
      }
    }

    await page.evaluate(() => localStorage.setItem("i18nextLng", "en"));
    for (const viewport of PHONE_VIEWPORTS) {
      await page.setViewportSize(viewport);
      for (const route of layoutRoutes) {
        await page.goto(route);
        await expect(page.locator("main h1").first()).toBeVisible({ timeout: 15_000 });
        await expectNoHorizontalOverflow(page, viewport.width);
      }
    }
  });

  test("record-clearance screener keeps incomplete, progressing, result, and reset states usable", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/support/reputation/eligibility");

    const next = page.getByRole("button", { name: "Next" });
    await expect(next).toBeDisabled();
    await page.getByTestId("record-clearance-state").selectOption("CA");
    await expect(next).toBeEnabled();
    await next.click();

    await page.getByRole("radio", { name: "Misdemeanor conviction" }).click();
    await page.getByRole("button", { name: "Next" }).click();
    await expect(page.getByText("This screener has no verified waiting period", { exact: false })).toBeVisible();
    await page.getByRole("button", { name: "Next" }).click();
    await page.getByRole("radio", { name: "Yes, everything is complete" }).click();
    await page.getByRole("button", { name: "See My Result" }).click();

    await expect(page.getByRole("heading", { name: "We can’t determine from this screening whether your record qualifies." })).toBeVisible();
    await expect(page.getByRole("button", { name: "Start Over" })).toBeVisible();
    await page.getByRole("button", { name: "Start Over" }).click();
    await expect(page.getByRole("button", { name: "Next" })).toBeDisabled();
    await expectNoHorizontalOverflow(page, 390);
  });
});
for (const path of [
  "/", "/support", "/support/personal-health", "/how-to", "/case-guidance", "/first-24-hours",
  "/statutes", "/privacy-policy", "/disclaimers", "/immigration-guidance/find-attorney",
  "/widgets", "/api-docs", "/document-library", "/mission-statement",
  "/support/court-logistics/intake-form", "/support/court-logistics/court-date-guide",
  "/support/reputation/eligibility", "/admin/provider-metrics", "/admin/texas-source-review",
]) {
  test(`one main landmark and keyboard skip destination on ${path}`, async ({ page }) => {
    await page.goto(path);
    await expect(page.locator("h1").first()).toBeVisible();
    const main = page.getByRole("main");
    await expect(main).toHaveCount(1);
    await expect(page.locator('[id="main-content"]')).toHaveCount(1);
    await expect(main).toHaveAttribute("id", "main-content");
    const skip = page.getByTestId("skip-navigation");
    await page.keyboard.press("Tab");
    await expect(skip).toBeFocused();
    await page.keyboard.press("Enter");
    const destination = main.locator("[data-skip-content]");
    await expect(destination).toBeFocused();
    await expect(destination.locator("h1").first()).toBeVisible();
    await page.keyboard.press("Tab");
    expect(await destination.evaluate(start => {
      const next = document.activeElement;
      return next !== null && Boolean(start.compareDocumentPosition(next) & Node.DOCUMENT_POSITION_FOLLOWING);
    })).toBe(true);
  });
}
