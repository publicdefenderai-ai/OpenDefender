import { expect, test as base, type Page } from "@playwright/test";

// A missing scenario mock must fail this test, not send an uncredentialed
// provider request to the shared server and cascade into unrelated tests.
const test = base.extend<{ citationIsolation: void }>({
  citationIsolation: [async ({ context, page }, use) => {
    const unmatched: string[] = [];
    await context.route("**/api/openlaws/**", async route => {
      unmatched.push(new URL(route.request().url()).pathname);
      await route.abort("blockedbyclient");
    });
    await use();
    // Page-specific scenario routes take precedence over the context guard.
    // Drain handlers before Playwright removes the page's routes at teardown.
    if (!page.isClosed()) await page.unrouteAll({ behavior: "wait" });
    await context.unrouteAll({ behavior: "wait" });
    expect(unmatched, "Every OpenLaws request needs an explicit scenario mock").toEqual([]);
  }, { auto: true }],
});

// The guidance stream below is synthetic; it must not depend on a real AI key.
test.beforeEach(async ({page}) => {
  await mockFloridaAuthorityWithSharedCitation(page);
  await page.route("**/api/ai/status", route => route.fulfill({json:{available:true}}));
  await page.route("**/api/captcha/config", route => route.fulfill({json:{required:false,siteKey:null}}));
});

const MOBILE_VIEWPORT = { width: 320, height: 812 } as const;
const COMPACT_VIEWPORT = { width: 280, height: 812 } as const;
const ENGLISH_GUIDANCE_VIEWPORTS = [
  ["320px", MOBILE_VIEWPORT],
  ["compact 280px", COMPACT_VIEWPORT],
] as const;

const LOCALIZED_ERRORS = [
  {
    code: "es",
    name: "Spanish",
    readLaw: "Leer la ley",
    hideStatuteText: "Ocultar texto del estatuto",
    fetching: "Obteniendo el estatuto de OpenLaws...",
    source: "Fuente: OpenLaws · Texto del estatuto en vivo",
    viewOnOpenLaws: "Ver en OpenLaws",
    invalidCitation:
      "No se reconoce ese formato de cita. Pruebe un formato estándar y vuelva a buscar.",
    citationNotFound:
      'No se encontró ningún estatuto para "Fla. Stat. § 782.04(1)". Intente ajustar el formato de la cita o compruebe que sea correcto.',
  },
  {
    code: "zh",
    name: "Chinese",
    readLaw: "阅读法律",
    hideStatuteText: "隐藏法规文本",
    fetching: "正在从 OpenLaws 获取法规……",
    source: "来源：OpenLaws · 实时法规文本",
    viewOnOpenLaws: "在 OpenLaws 中查看",
    invalidCitation: "无法识别该引文格式。请尝试标准格式后重新搜索。",
    citationNotFound:
      "未找到“Fla. Stat. § 782.04(1)”对应的法规。请调整引文格式或检查引文是否正确。",
  },
] as const;

async function mockGuidanceStream(
  page: Page,
  overrides: Record<string, unknown> = {},
) {
  const guidance = {
    overview: "Test overview for localized live statute errors.",
    criticalAlerts: [],
    immediateActions: [],
    nextSteps: [],
    deadlines: [],
    rights: [],
    resources: [],
    warnings: [],
    evidenceToGather: [],
    courtPreparation: [],
    avoidActions: [],
    timeline: [],
    chargeClassifications: [
      {
        id: "fl-murder-in-the-first-degree",
        code: "782.04(1)",
        name: "Murder in the First Degree",
        classification: "felony",
      },
    ],
    ...overrides,
  };

  await page.route("**/api/legal-guidance/stream", async (route) => {
    await route.fulfill({
      status: 200,
      headers: {
        "Content-Type": "text/event-stream",
        "Cache-Control": "no-cache",
        Connection: "keep-alive",
      },
      body: `data: ${JSON.stringify({
        type: "complete",
        success: true,
        sessionId: "test-session-localized-statute-errors",
        guidance,
      })}\n\n`,
    });
  });
}

const LONG_ID = "fl-fs-790-23-felons-and-delinquents-possession-of-firearms-ammunition-or-electric-weapons-or-devices-unlawful";
const LONG_CHARGE_NAME =
  "Felons and delinquents; possession of firearms, ammunition, or electric weapons or devices unlawful";
const LONG_WARNING =
  "Do not discuss the facts of this case with investigators, witnesses, or anyone else before speaking with a licensed criminal defense attorney because even a well-intended explanation can be misunderstood, repeated out of context, or used to make decisions about your case.";

for (const [viewportName, viewport] of ENGLISH_GUIDANCE_VIEWPORTS) {
  test(`English guidance stays readable at ${viewportName} with long optional content`, async ({
    page,
  }) => {
    await page.setViewportSize(viewport);
  await page.addInitScript((locale) => window.localStorage.setItem("i18nextLng", locale), "en");
  await mockGuidanceStream(page, {
    overview:
      "This intentionally long overview checks that English guidance remains readable when a charge title, warning, and optional sections all contain substantial content.",
    warnings: [LONG_WARNING],
    evidenceToGather: [
      "Preserve all messages, call logs, photographs, recordings, and documents that may help your attorney understand the timeline and explain what happened.",
    ],
    courtPreparation: [
      "Write down every question you want to ask your attorney about the hearing, possible defenses, deadlines, and what to expect when you arrive at court.",
    ],
    avoidActions: [
      "Do not delete, edit, or move potentially relevant records even if they seem embarrassing, incomplete, or unrelated until your attorney has reviewed them.",
    ],
    uncertainties: [
      {
        area: "County-level procedure",
        note: "Local filing rules, hearing procedures, and scheduling practices may differ, so confirm the details with your attorney and the court handling your case.",
      },
    ],
    chargeClassifications: [
      {
        id: LONG_ID,
        code: "790.23(1)",
        name: LONG_CHARGE_NAME,
        classification: "felony",
      },
    ],
    validation: {
      confidenceScore: 0.8,
      isValid: true,
      summary: "Stress-test validation content.",
      checksPerformed: 5,
      checksPassed: 5,
      issues: [],
    },
  });

  await openQAFlow(page);
  await selectJurisdiction(page);
  await selectCharge(page, "felons and delinquents", [LONG_ID]);
  await completeStatus(page);

  await expect(page.getByTestId("button-close-dashboard")).toBeVisible({
    timeout: 30_000,
  });
  const dashboard = page.getByTestId("guidance-dashboard");
  await expect(dashboard.getByTestId("text-guidance-overview")).toContainText(
    "This intentionally long overview",
  );
  const warningsContent = dashboard.locator('[data-guidance-section="warnings"]');
  const longWarningItem = warningsContent.locator("li").filter({ hasText: LONG_WARNING });
  const longChargeHeading = dashboard
    .locator('[data-guidance-section="charges"]')
    .getByRole("heading", { name: LONG_CHARGE_NAME });
  await expect(longWarningItem).toBeVisible();
  await expect(longChargeHeading).toBeVisible();
  await expectReadableWithinMobileViewport(page, longWarningItem);
  await expectReadableWithinMobileViewport(page, longChargeHeading);

  const evidenceSection = dashboard.locator('[data-guidance-section="evidenceToGather"]');
  const evidenceTrigger = evidenceSection.getByText(
    "Evidence topics to review with a lawyer",
  );
  const evidenceItem = evidenceSection
    .locator("li")
    .filter({ hasText: "Preserve all messages, call logs" });
  await expect(evidenceTrigger).toBeVisible();
  // The current reader keeps these sections expanded instead of collapsible.
  // Preserve the substantive visibility and width checks for their full text.
  await expect(evidenceItem).toBeVisible();
  await expectReadableWithinMobileViewport(page, evidenceItem);
  await expect(warningsContent.getByRole("heading")).toBeVisible();
  await expect(longWarningItem).toBeVisible();
  await expectReadableWithinMobileViewport(page, longWarningItem);

  const uncertaintySection = dashboard.getByTestId("collapsible-uncertainties");
  const uncertaintyContent = dashboard.locator(
    '[data-guidance-section="uncertainties"]',
  );
  const uncertaintyNote = uncertaintyContent
    .getByText(
      "Local filing rules, hearing procedures, and scheduling practices may differ, so confirm the details with your attorney and the court handling your case.",
    )
    .locator("..");
  await expect(uncertaintySection).toBeVisible();
  await uncertaintySection.click();
  await expect(uncertaintyContent.getByText("County-level procedure")).toBeHidden();
  await uncertaintySection.click();
  await expect(uncertaintyContent.getByText("County-level procedure")).toBeVisible();
  await expectReadableWithinMobileViewport(page, uncertaintyNote);

  const avoidItem = dashboard
    .locator('[data-guidance-section="avoidActions"]')
    .locator("li")
    .filter({ hasText: "Do not delete, edit, or move potentially relevant records" });
  await expect(avoidItem).toBeVisible();
  await expectReadableWithinMobileViewport(page, avoidItem);

  await expectNoHorizontalOverflow(page);
  });
}

async function mockCitationError(page: Page, status: 400 | 404, error: string) {
  await page.route("**/api/openlaws/citation/**", async (route) => {
    await route.fulfill({
      status,
      contentType: "application/json",
      body: JSON.stringify({ success: false, error }),
    });
  });
}

async function mockVerifiedCitation(page: Page) {
  await page.route("**/api/openlaws/citation/**", async (route) => {
    await route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({
        success: true,
        statute: {
          title: "Murder in the First Degree",
          citation: "Fla. Stat. § 782.04(1)",
          content:
            "A person is guilty of murder in the first degree if the killing is premeditated.",
          jurisdiction: "FL",
          section: "782.04(1)",
          url: "https://openlaws.example/statutes/fl/782.04/1",
        },
      }),
    });
  });
}

async function mockSharedVerifiedCitation(page: Page) {
  await page.route("**/api/openlaws/citation/**", async (route) => {
    await route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({
        success: true,
        statute: {
          title: "Manslaughter",
          citation: "Fla. Stat. § 782.07",
          content:
            "The killing of a human being by the act, procurement, or culpable negligence of another is manslaughter.",
          jurisdiction: "FL",
          section: "782.07",
          url: "https://openlaws.example/statutes/fl/782.07",
        },
      }),
    });
  });
}

async function mockFloridaAuthorityWithSharedCitation(page: Page) {
  await page.route("**/api/criminal-charges?*", async (route) => {
    const url = new URL(route.request().url());
    if (url.searchParams.get("jurisdiction") !== "FL") {
      await route.continue();
      return;
    }

    await route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({
        success: true,
        count: 4,
        totalAvailable: 4,
        pagination: {offset:0,limit:500,totalMatches:4,nextOffset:null,snapshot:'a'.repeat(64)},
        charges: [
          {id:LONG_ID, name:LONG_CHARGE_NAME, code:"790.23(1)", category:"felony"},
          {
            id: "fl-murder-in-the-first-degree",
            code: "782.04(1)",
            citation: "Fla. Stat. § 782.04(1)",
            name: "Murder in the First Degree",
            category: "felony",
          },
          {
            id: "fl-voluntary-manslaughter",
            code: "782.07(1)",
            citation: "Fla. Stat. § 782.07",
            name: "Voluntary Manslaughter",
            category: "felony",
          },
          {
            id: "fl-involuntary-manslaughter",
            code: "782.07(1)",
            citation: "Fla. Stat. § 782.07",
            name: "Involuntary Manslaughter",
            category: "felony",
          },
        ],
      }),
    });
  });
}

async function mockDelayedCitation(page: Page) {
  let release!: () => void;
  const released = new Promise<void>(resolve => { release = resolve; });
  let handled!: () => void;
  const completed = new Promise<void>(resolve => { handled = resolve; });
  await page.route("**/api/openlaws/citation/**", async (route) => {
    await released;
    await route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({
        success: true,
        statute: {
          title: "Murder in the First Degree",
          citation: "Fla. Stat. § 782.04(1)",
          content:
            "A person is guilty of murder in the first degree if the killing is premeditated.",
          jurisdiction: "FL",
          section: "782.04(1)",
          url: "https://openlaws.example/statutes/fl/782.04/1",
        },
      }),
    });
    handled();
  });
  return { release, completed };
}

async function openQAFlow(page: Page) {
  await page.goto("/case-guidance");
  await page.getByTestId("button-start-guidance").click();
  await page.getByTestId("button-choose-ai").click();
}

async function selectJurisdiction(page: Page) {
  await page.getByTestId("select-jurisdiction").click();
  await page.locator('[role="option"]').filter({ hasText: "Florida" }).click();
  await page.getByTestId("button-next-jurisdiction").click();
}

async function selectCharge(page: Page, search = "murder in the first degree", ids = ["fl-murder-in-the-first-degree"]) {
  await page.locator("#charge-search").fill(search);
  for (const id of ids) {
    const charge = page.getByTestId("checkbox-charge-" + id);
    await expect(charge).toBeVisible();
    // Avoid the statute link at narrow widths.
    await charge.locator("..").locator("span.font-medium").first().click();
    await expect(charge).toBeChecked();
  }
  const next = page.getByTestId("button-next-case-details");
  await expect(next).toBeEnabled();
  await next.click();
}

async function completeStatus(page: Page) {
  await page.getByTestId("select-case-stage").click();
  await page.locator('[role="option"]').first().click();
  await page.getByTestId("select-custody-status").click();
  await page.locator('[role="option"]').first().click();
  await page.getByTestId("select-has-attorney").click();
  await page.locator('[role="option"]').filter({ hasText: /^No$/ }).click();
  await page.getByTestId("button-continue-status").click();
  await page.getByTestId("button-continue-background").click();
  // Wait for the distinct screen: clicking the exiting arrow twice can leave
  // the questionnaire on its final screen without ever submitting guidance.
  await expect(page.getByTestId("button-prev-additional-details")).toBeVisible();
  await page.getByTestId("button-next-additional-details").click();
  await page.getByTestId("button-generate-guidance").click();
}

async function expectNoHorizontalOverflow(page: Page) {
  await page.waitForTimeout(300);
  const dimensions = await page.evaluate(() => {
    const viewportWidth = window.innerWidth;
    const overflowingElements = Array.from(document.querySelectorAll<HTMLElement>("body *"))
      .map((element) => {
        const rect = element.getBoundingClientRect();
        return {
          tag: element.tagName.toLowerCase(),
          testId: element.dataset.testid ?? "",
          className: element.className,
          left: Math.round(rect.left),
          right: Math.round(rect.right),
        };
      })
      .filter(({ left, right }) => left < -1 || right > viewportWidth + 1)
      .slice(0, 5);

    return {
      viewportWidth,
      documentScrollWidth: document.documentElement.scrollWidth,
      bodyScrollWidth: document.body.scrollWidth,
      overflowingElements,
    };
  });

  expect(dimensions.overflowingElements, JSON.stringify(dimensions)).toEqual([]);
  expect(
    dimensions.documentScrollWidth,
    JSON.stringify(dimensions),
  ).toBeLessThanOrEqual(dimensions.viewportWidth + 1);
  expect(
    dimensions.bodyScrollWidth,
    JSON.stringify(dimensions),
  ).toBeLessThanOrEqual(dimensions.viewportWidth + 1);
}

async function expectReadableWithinMobileViewport(
  page: Page,
  element: ReturnType<Page["locator"]>,
) {
  const dimensions = await element.evaluate((node) => {
    const rect = node.getBoundingClientRect();
    return {
      viewportWidth: window.innerWidth,
      left: Math.round(rect.left),
      right: Math.round(rect.right),
      scrollWidth: node.scrollWidth,
      clientWidth: node.clientWidth,
    };
  });

  expect(dimensions.left, JSON.stringify(dimensions)).toBeGreaterThanOrEqual(0);
  expect(dimensions.right, JSON.stringify(dimensions)).toBeLessThanOrEqual(
    dimensions.viewportWidth,
  );
  expect(dimensions.scrollWidth, JSON.stringify(dimensions)).toBeLessThanOrEqual(
    dimensions.clientWidth + 1,
  );
}

for (const language of LOCALIZED_ERRORS) {
  for (const errorCase of [
    {
      name: "invalid citation",
      status: 400 as const,
      error: "Invalid citation format",
      message: language.invalidCitation,
    },
    {
      name: "not-found citation",
      status: 404 as const,
      error: "Statute not found",
      message: language.citationNotFound,
    },
  ]) {
    test(
      `${language.name} ${errorCase.name} guidance remains readable on mobile`,
      async ({ page }) => {
        await page.setViewportSize(MOBILE_VIEWPORT);
        await page.addInitScript(
          (locale) => window.localStorage.setItem("i18nextLng", locale),
          language.code,
        );
        await mockGuidanceStream(page);
        await mockCitationError(page, errorCase.status, errorCase.error);

        await openQAFlow(page);
        await selectJurisdiction(page);
        await selectCharge(page);
        const submission = page.waitForRequest('**/api/legal-guidance/stream');
        await completeStatus(page);
        expect((await submission).postDataJSON().language).toBe(language.code);

        await expect(page.getByTestId("button-close-dashboard")).toBeVisible({
          timeout: 30_000,
        });
        await expect(page.getByRole("button", { name: language.readLaw })).toBeVisible();
        await page.getByRole("button", { name: language.readLaw }).click();
        await expect(page.getByText(errorCase.message)).toBeVisible();
        await expectNoHorizontalOverflow(page);
      },
    );
  }
}

for (const language of LOCALIZED_ERRORS) {
  test(
    `${language.name} guidance opens verified live statute text on mobile`,
    async ({ page }) => {
      await page.setViewportSize(MOBILE_VIEWPORT);
      await page.addInitScript(
        (locale) => window.localStorage.setItem("i18nextLng", locale),
        language.code,
      );
      let citationRequests = 0;
      page.on("request", (request) => {
        if (request.url().includes("/api/openlaws/citation/")) {
          citationRequests += 1;
        }
      });
      await mockGuidanceStream(page);
      await mockVerifiedCitation(page);

      await openQAFlow(page);
      await selectJurisdiction(page);
      await selectCharge(page);
      await completeStatus(page);

      await expect(page.getByTestId("button-close-dashboard")).toBeVisible({
        timeout: 30_000,
      });
      const statuteToggle = page.getByTestId("live-statute-toggle");
      await expect(statuteToggle).toHaveAccessibleName(language.readLaw);
      await statuteToggle.click();
      await expect(statuteToggle).toHaveAccessibleName(language.hideStatuteText);

      const statuteCard = page
        .getByText(language.source)
        .locator("..")
        .locator("..");
      await expect(statuteCard).toContainText("Murder in the First Degree");
      await expect(statuteCard).toContainText("Fla. Stat. § 782.04(1)");
      await expect(statuteCard).toContainText(
        "A person is guilty of murder in the first degree if the killing is premeditated.",
      );
      await expect(
        statuteCard.getByRole("link", { name: language.viewOnOpenLaws }),
      ).toHaveAttribute("href", "https://openlaws.example/statutes/fl/782.04/1");
      await expectReadableWithinMobileViewport(page, statuteCard);
      await expect.poll(() => citationRequests).toBe(1);

      await statuteToggle.click();
      await expect(statuteToggle).toHaveAccessibleName(language.readLaw);
      await statuteToggle.click();
      await expect(statuteToggle).toHaveAccessibleName(language.hideStatuteText);
      await expect(page.getByTestId("live-statute-panel")).toContainText(
        "A person is guilty of murder in the first degree if the killing is premeditated.",
      );
      expect(citationRequests).toBe(1);
    },
  );
}

test("matching charges reuse shared live statute text", async ({ page }) => {
  await page.setViewportSize(MOBILE_VIEWPORT);
  let citationRequests = 0;
  page.on("request", (request) => {
    if (request.url().includes("/api/openlaws/citation/")) {
      citationRequests += 1;
    }
  });
  await mockGuidanceStream(page, {
    chargeClassifications: [
      {
        id: "fl-voluntary-manslaughter",
        code: "782.07(1)",
        name: "Voluntary Manslaughter",
        classification: "felony",
      },
      {
        id: "fl-involuntary-manslaughter",
        code: "782.07(1)",
        name: "Involuntary Manslaughter",
        classification: "felony",
      },
    ],
  });
  await mockSharedVerifiedCitation(page);

  await openQAFlow(page);
  await selectJurisdiction(page);
  await selectCharge(page, "manslaughter", ["fl-voluntary-manslaughter","fl-involuntary-manslaughter"]);
  await completeStatus(page);

  await expect(page.getByTestId("button-close-dashboard")).toBeVisible({
    timeout: 30_000,
  });
  const statuteToggles = page.getByTestId("live-statute-toggle");
  await expect(statuteToggles).toHaveCount(2);

  await statuteToggles.nth(0).click();
  const firstPanel = page.getByTestId("live-statute-panel").nth(0);
  await expect(firstPanel).toContainText("The killing of a human being");
  await expect.poll(() => citationRequests).toBe(1);

  await statuteToggles.nth(1).click();
  const statutePanels = page.getByTestId("live-statute-panel");
  await expect(statutePanels).toHaveCount(2);
  await expect(statutePanels.nth(1)).toContainText(
    "The killing of a human being by the act, procurement, or culpable negligence of another is manslaughter.",
  );
  await expect(statutePanels.nth(1)).not.toContainText(
    "Fetching statute from OpenLaws...",
  );
  expect(citationRequests).toBe(1);
});

for (const language of LOCALIZED_ERRORS) {
  test(
    `${language.name} guidance localizes the live statute loading label`,
    async ({ page, request }) => {
      await page.setViewportSize(MOBILE_VIEWPORT);
      await page.addInitScript(
        (locale) => window.localStorage.setItem("i18nextLng", locale),
        language.code,
      );
      await mockGuidanceStream(page);
      const citation = await mockDelayedCitation(page);

      try {
        await openQAFlow(page);
        await selectJurisdiction(page);
        await selectCharge(page);
        await completeStatus(page);

        await expect(page.getByTestId("button-close-dashboard")).toBeVisible({
          timeout: 30_000,
        });
        const statuteToggle = page.getByTestId("live-statute-toggle");
        await expect(statuteToggle).toHaveAccessibleName(language.readLaw);
        await statuteToggle.click();

        const statutePanel = page.getByTestId("live-statute-panel");
        await expect(statutePanel).toContainText(language.fetching);
      } finally {
        // Also release on assertion failure so teardown can drain the handler.
        citation.release();
      }
      await citation.completed;
      await expect(page.getByTestId("live-statute-panel")).toContainText(
        "A person is guilty of murder in the first degree if the killing is premeditated.",
      );
      await expect(page.getByTestId("live-statute-panel")).not.toContainText(language.fetching);
      // Exercise teardown and prove the shared fixture server survived it.
      await page.close();
      const status = await request.get("/api/ai/status");
      expect(status.ok()).toBe(true);
    },
  );
}
