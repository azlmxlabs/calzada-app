import { expect, test } from "@playwright/test";

/**
 * User Story 3: the visitor finds the two actions and pressing them changes nothing.
 */
test.describe("the two actions of the page", () => {
  test("pressing them changes nothing", async ({ page }) => {
    await page.goto("/");

    const url = page.url();
    const headline = await page.getByRole("heading", { level: 1 }).innerText();
    const features = await page.locator("#funciones").innerText();
    const closing = await page.locator("section").last().innerText();

    for (const name of ["Registrar mi privada", "Iniciar sesión"]) {
      const action = page.getByRole("button", { name }).first();
      await action.click();
      await expect(page).toHaveURL(url);
      await expect(page.getByRole("dialog")).toHaveCount(0);
      await expect(page.locator("input")).toHaveCount(0);
    }

    // The clip of the header starts with the first interaction, and that is the only
    // thing that moves. The content of the page itself does not change.
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(headline);
    expect(await page.locator("#funciones").innerText()).toBe(features);
    expect(await page.locator("section").last().innerText()).toBe(closing);
    await expect(page.getByRole("button", { name: "Registrar mi privada" })).toHaveCount(2);
  });

  test("they can be pressed with the keyboard alone", async ({ page }) => {
    await page.goto("/");

    const action = page.getByRole("button", { name: "Registrar mi privada" }).first();
    await action.focus();
    await expect(action).toBeFocused();

    await page.keyboard.press("Enter");
    await page.keyboard.press(" ");

    await expect(page).toHaveURL(page.url());
    await expect(page.getByRole("dialog")).toHaveCount(0);
  });

  test("they are in the header and in the closing block", async ({ page }) => {
    await page.goto("/");

    await expect(page.getByRole("button", { name: "Registrar mi privada" })).toHaveCount(2);
    await expect(page.getByRole("button", { name: "Iniciar sesión" })).toHaveCount(2);
  });
});
