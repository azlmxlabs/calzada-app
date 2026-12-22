import { expect, test } from "@playwright/test";

/**
 * The control of the clip of the header: the clip starts after the first interaction
 * and the person can stop it. Once the person stops it, no other interaction of the
 * person starts it again (FR-009 and FR-010).
 */
test.describe("the control of the clip of the header", () => {
  test("the clip does not start again after the person stops it", async ({ page }) => {
    await page.goto("/");

    const control = page.getByTestId("clip-pause");
    const video = page.getByTestId("header-clip");

    // Before the first interaction there is no control and the clip does not play.
    await expect(control).toHaveCount(0);
    expect(await video.evaluate((element: HTMLVideoElement) => element.paused)).toBe(true);

    // The first interaction starts the clip and shows its control.
    await page.mouse.wheel(0, 200);
    await expect(control).toHaveText("Pausar el clip");
    expect(await video.evaluate((element: HTMLVideoElement) => element.paused)).toBe(false);

    // The person stops it.
    await control.click();
    await expect(control).toHaveText("Reanudar el clip");
    expect(await video.evaluate((element: HTMLVideoElement) => element.paused)).toBe(true);

    // Any other interaction of the person does not start it again.
    await page.keyboard.press("Tab");
    await page.mouse.wheel(0, 200);
    await page.waitForTimeout(300);

    await expect(control).toHaveText("Reanudar el clip");
    expect(await video.evaluate((element: HTMLVideoElement) => element.paused)).toBe(true);
  });
});
