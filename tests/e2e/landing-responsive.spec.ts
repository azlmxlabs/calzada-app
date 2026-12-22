import { expect, test } from "@playwright/test";

/**
 * User Story 4: the page is readable and usable on a phone and at 200 percent zoom.
 */
test.describe("the page on any device", () => {
  test("at 320 pixels wide the content does not scroll sideways", async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 720 });
    await page.goto("/");

    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth
    );
    expect(overflow).toBeLessThanOrEqual(0);
  });

  test("at 200 percent zoom the content stays usable", async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto("/");

    await page.evaluate(() => {
      document.body.style.zoom = "2";
    });

    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    await expect(page.getByRole("button", { name: "Registrar mi privada" }).first()).toBeVisible();
  });
});
