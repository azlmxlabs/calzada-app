import { expect, test } from "@playwright/test";

/**
 * User Story 1: the action of the landing page that registers a private development
 * leads to the registration, and the action that signs in still leads nowhere,
 * because the sign-in belongs to its own specification (FR-023).
 */
test.describe("the two actions of the page", () => {
  test("the registration leads to the registration form", async ({ page }) => {
    await page.goto("/");

    const links = page.getByRole("link", { name: "Registrar mi privada" });

    await expect(links).toHaveCount(2);

    for (const link of await links.all()) {
      await expect(link).toHaveAttribute("href", "/registro");
    }
  });

  test("the sign-in still changes nothing", async ({ page }) => {
    await page.goto("/");

    const url = page.url();
    const action = page.getByRole("button", { name: "Iniciar sesión" }).first();

    await action.click();

    await expect(page).toHaveURL(url);
    await expect(page.getByRole("dialog")).toHaveCount(0);
    await expect(page.locator("input")).toHaveCount(0);
  });

  test("the registration can be reached with the keyboard alone", async ({ page }) => {
    await page.goto("/");

    const link = page.getByRole("link", { name: "Registrar mi privada" }).first();

    await link.focus();
    await expect(link).toBeFocused();

    await page.keyboard.press("Enter");

    await expect(page).toHaveURL(/\/registro$/);
  });

  test("the page does not change when the sign-in is pressed", async ({ page }) => {
    await page.goto("/");

    const headline = await page.getByRole("heading", { level: 1 }).innerText();
    const features = await page.locator("#funciones").innerText();

    await page.getByRole("button", { name: "Iniciar sesión" }).first().click();

    await expect(page.getByRole("heading", { level: 1 })).toHaveText(headline);
    expect(await page.locator("#funciones").innerText()).toBe(features);
  });
});
