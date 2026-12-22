import { expect, test } from "@playwright/test";

/**
 * A visitor who arrives through a link to a part of the page finds the same content
 * and the same actions (FR-018).
 */
test.describe("the shared link to a part of the page", () => {
  test("the same content and the same actions are shown", async ({ page }) => {
    await page.goto("/#funciones");

    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Administrador" })).toBeVisible();
    await expect(page.getByRole("button", { name: "Registrar mi privada" })).toHaveCount(2);
    await expect(page.getByRole("button", { name: "Iniciar sesión" })).toHaveCount(2);
  });
});
