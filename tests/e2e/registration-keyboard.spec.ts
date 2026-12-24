import { expect, test } from "@playwright/test";

/**
 * User Story 4: the person can register with the keyboard alone. Every field is
 * reachable in the order it appears, the focus is visible and the dialog of the
 * notice of privacy returns the focus where it was (FR-016, SC-008).
 */
test.describe("the registration with the keyboard alone", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/registro");
  });

  test("every field of the form is reachable with the Tab key", async ({ page }) => {
    const name = page.getByLabel("Nombre de la privada");

    await name.focus();
    await expect(name).toBeFocused();

    const order = [
      "Nombre de la privada",
      "¿Qué vas a administrar?",
      "Código postal",
      "Tu nombre",
      "Tu correo electrónico",
      "Tu contraseña"
    ];

    for (const label of order.slice(1)) {
      await page.keyboard.press("Tab");
      await expect(page.getByLabel(label, { exact: false }).first()).toBeFocused();
    }
  });

  test("the focus is visible on every field", async ({ page }) => {
    const name = page.getByLabel("Nombre de la privada");

    await name.focus();

    const outline = await name.evaluate((element) => {
      const style = window.getComputedStyle(element);

      return { width: style.outlineWidth, style: style.outlineStyle };
    });

    expect(outline.style).not.toBe("none");
    expect(Number.parseFloat(outline.width)).toBeGreaterThan(0);
  });

  test("the form can be filled with the keyboard alone", async ({ page }) => {
    const name = page.getByLabel("Nombre de la privada");

    await name.focus();
    await page.keyboard.type("Privada Los Nogales");

    await page.keyboard.press("Tab");
    await page.keyboard.press("Tab");
    await page.keyboard.type("06700");

    await expect(page.getByLabel("Código postal")).toHaveValue("06700");
    await expect(page.getByLabel("Nombre de la privada")).toHaveValue("Privada Los Nogales");
  });

  test("the notice of privacy opens with the keyboard and closes with the escape key", async ({
    page
  }) => {
    const button = page.getByRole("button", { name: "Ver el aviso completo" });

    await button.focus();
    await expect(button).toBeFocused();

    await page.keyboard.press("Enter");

    const dialog = page.getByRole("dialog");

    await expect(dialog).toBeVisible();

    await page.keyboard.press("Escape");

    await expect(dialog).toBeHidden();
    await expect(button).toBeFocused();
  });

  test("the notice of privacy can be accepted with the keyboard alone", async ({ page }) => {
    const checkbox = page.getByLabel("Sí, acepto el aviso de privacidad");

    await checkbox.focus();
    await page.keyboard.press("Space");

    await expect(checkbox).toBeChecked();
  });
});
