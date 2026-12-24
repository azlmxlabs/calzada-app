import { expect, test } from "@playwright/test";

/**
 * User Story 4: the registration is complete on a phone, at 200 percent zoom and
 * at a width of 320 pixels, without the form scrolling sideways (FR-017).
 */
test.describe("the registration on a small screen", () => {
  test("at 320 pixels wide the form does not scroll sideways", async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 640 });
    await page.goto("/registro");

    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth
    );

    expect(overflow).toBeLessThanOrEqual(0);
  });

  test("at 200 percent zoom the form stays usable", async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto("/registro");

    await page.evaluate(() => {
      document.body.style.zoom = "2";
    });

    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth
    );

    expect(overflow).toBeLessThanOrEqual(0);
    await expect(page.getByLabel("Nombre de la privada")).toBeVisible();
  });

  test("the confirmation screen also fits in 320 pixels", async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 640 });
    await page.goto("/registro/confirmar");

    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth
    );

    expect(overflow).toBeLessThanOrEqual(0);
  });
});
