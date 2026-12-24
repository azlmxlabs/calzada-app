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

/**
 * The automated accessibility scan of the registration, in both themes. The person
 * gives their name, their email and the postal code of their home, so the page has
 * to be accessible in the same way as any other page (FR-016, SC-008).
 */
test.describe("the accessibility of the registration", () => {
  test("there are no serious or critical violations in the light theme", async ({ page }) => {
    await page.goto("/registro");

    const results = await new AxeBuilder({ page }).analyze();
    const serious = results.violations.filter(
      (violation) => violation.impact === "serious" || violation.impact === "critical"
    );

    expect(serious.map((violation) => violation.id + ": " + violation.description)).toEqual([]);
  });

  test("there are no serious or critical violations in the dark theme", async ({ page }) => {
    await page.goto("/registro");
    await page.evaluate(() => document.documentElement.setAttribute("data-theme", "dark"));

    const results = await new AxeBuilder({ page }).analyze();
    const serious = results.violations.filter(
      (violation) => violation.impact === "serious" || violation.impact === "critical"
    );

    expect(serious.map((violation) => violation.id + ": " + violation.description)).toEqual([]);
  });

  test("the registration follows the preference of the operating system", async ({ page }) => {
    await page.emulateMedia({ colorScheme: "dark" });
    await page.goto("/registro");

    const theme = await page.evaluate(() => document.documentElement.getAttribute("data-theme"));

    expect(theme).toBe("dark");
  });
});
