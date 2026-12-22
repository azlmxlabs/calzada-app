import { expect, test } from "@playwright/test";

/**
 * The page shows the same content and the same actions to a visitor who asks for less
 * movement, and the clip never starts.
 */
test.describe("the page with the movement turned off", () => {
  test.use({ reducedMotion: "reduce" });

  test("the same content and the same actions are there", async ({ page }) => {
    await page.goto("/");

    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Administrador" })).toBeVisible();
    await expect(page.getByRole("button", { name: "Registrar mi privada" })).toHaveCount(2);
  });

  test("the clip does not start", async ({ page }) => {
    await page.goto("/");
    await page.mouse.wheel(0, 200);

    await expect(page.getByTestId("clip-pause")).toHaveCount(0);

    const video = page.getByTestId("header-clip");
    await expect(video).toHaveAttribute("poster", "/media/landing-header-poster.png");
  });
});
