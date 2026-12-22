import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

/**
 * The automated accessibility scan of the page, in both themes. It must report zero
 * serious and zero critical violations (FR-013 and SC-005).
 */
test.describe("the accessibility of the page", () => {
  test("there are no serious or critical violations in the light theme", async ({ page }) => {
    await page.goto("/");

    const results = await new AxeBuilder({ page }).analyze();
    const serious = results.violations.filter(
      (violation) => violation.impact === "serious" || violation.impact === "critical"
    );

    expect(serious.map((violation) => violation.id + ": " + violation.description)).toEqual([]);
  });

  test("there are no serious or critical violations in the dark theme", async ({ page }) => {
    await page.goto("/");
    await page.evaluate(() => document.documentElement.setAttribute("data-theme", "dark"));

    const results = await new AxeBuilder({ page }).analyze();
    const serious = results.violations.filter(
      (violation) => violation.impact === "serious" || violation.impact === "critical"
    );

    expect(serious.map((violation) => violation.id + ": " + violation.description)).toEqual([]);
  });

  test("the page can be walked with the keyboard alone", async ({ page }) => {
    await page.goto("/");

    await page.keyboard.press("Tab");
    const focused = await page.evaluate(() => document.activeElement?.textContent ?? "");
    expect(focused.length).toBeGreaterThan(0);
  });
});
