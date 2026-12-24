import { expect, test } from "@playwright/test";

/**
 * User Story 3: the person comes back to the registration when something did not
 * work. When there is no pending attempt, the screen says so and offers the way
 * back to the form, and it never says whether the address exists.
 */
test.describe("the confirmation screen without a pending attempt", () => {
  test("it offers the way back to the form", async ({ page }) => {
    await page.goto("/registro/confirmar");

    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Confirma tu correo");
    await expect(page.getByTestId("confirmation-back-to-form")).toBeVisible();
    await expect(page.getByTestId("confirmation-home")).toBeVisible();
  });

  test("it says nothing about the address of the attempt", async ({ page }) => {
    await page.goto("/registro/confirmar");

    const text = await page.locator("main").innerText();

    expect(text).not.toMatch(/@/);
    expect(text).not.toMatch(/ya está registrado|existe|existente/i);
  });

  test("the way back to the form leads to the registration", async ({ page }) => {
    await page.goto("/registro/confirmar");

    await page.getByTestId("confirmation-back-to-form").click();

    await expect(page).toHaveURL(/\/registro$/);
    await expect(page.getByTestId("registration-form")).toBeVisible();
  });
});
