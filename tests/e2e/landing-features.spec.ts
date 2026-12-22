import { expect, test } from "@playwright/test";

/**
 * User Story 2: the visitor sees the features of the product grouped by the three
 * groups the product serves.
 */
test.describe("the features of the product", () => {
  test("the three groups are shown, with a feature in each of them", async ({ page }) => {
    await page.goto("/");

    await expect(page.getByRole("heading", { name: "Administrador" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Comité de vecinos" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Residente" })).toBeVisible();

    await expect(page.getByText("Cuotas y recibos").first()).toBeVisible();
    await expect(page.getByText("Reglamento vecinal").first()).toBeVisible();
    await expect(page.getByText("Pagos y recibos").first()).toBeVisible();
  });

  test("the two promises of the page are stated", async ({ page }) => {
    await page.goto("/");

    // The promises are also stated in the first section, so the locator is scoped to
    // the section of the features where they belong.
    const features = page.locator("#funciones");

    await expect(
      features.getByText(/Cada persona ve solo lo que pertenece a su privada/)
    ).toBeVisible();
    await expect(features.getByText(/ofrece más de lo que esta página muestra/)).toBeVisible();
  });
});
