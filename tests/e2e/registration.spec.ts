import { expect, test } from "@playwright/test";

/**
 * User Story 2: the person reads what happens with the information they are about
 * to give, opens the complete notice in a dialog, closes it and finds everything
 * they had typed (FR-014).
 *
 * The journey that confirms the code belongs to the same file (T032), and it
 * needs the hosted project of Supabase and the fake provider of the email.
 */
test.describe("the registration page", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/registro");
  });

  test("it says what the person is about to do before any field is filled in", async ({ page }) => {
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(
      "Registra tu privada y adminístrala desde aquí"
    );
    await expect(page.getByText(/primer administrador/)).toBeVisible();
  });

  test("it asks for the six fields of the registration", async ({ page }) => {
    for (const name of [
      "Nombre de la privada",
      "¿Qué vas a administrar?",
      "Código postal",
      "Tu nombre",
      "Tu correo electrónico",
      "Tu contraseña"
    ]) {
      await expect(page.getByLabel(name, { exact: false }).first()).toBeVisible();
    }
  });

  test("the complete notice opens in a dialog and the form keeps what was typed", async ({
    page
  }) => {
    await page.getByLabel("Nombre de la privada").fill("Privada Los Nogales");
    await page.getByLabel("Código postal").fill("06700");
    await page.getByLabel("Tu nombre").fill("Ana López");

    await page.getByRole("button", { name: "Ver el aviso completo" }).click();

    const dialog = page.getByRole("dialog");

    await expect(dialog).toBeVisible();
    await expect(dialog).toContainText("Privada Los Nogales");

    await page.getByRole("button", { name: "Cerrar el aviso" }).click();

    await expect(dialog).toBeHidden();
    await expect(page.getByLabel("Nombre de la privada")).toHaveValue("Privada Los Nogales");
    await expect(page.getByLabel("Código postal")).toHaveValue("06700");
    await expect(page.getByLabel("Tu nombre")).toHaveValue("Ana López");
  });

  test("the registration does not continue without the acceptance of the notice", async ({
    page
  }) => {
    await page.getByLabel("Nombre de la privada").fill("Privada Los Nogales");
    await page.getByLabel("Código postal").fill("06700");
    await page.getByLabel("Tu nombre").fill("Ana López");
    await page.getByLabel("Tu correo electrónico").fill("ana@example.com");
    await page.getByLabel("Tu contraseña").fill("Privada2026!");

    await page.getByTestId("registration-submit").click();

    await expect(page.locator("#privacyAccepted-error")).toContainText(/aviso de privacidad/i);
    await expect(page).toHaveURL(/\/registro$/);
  });
});
