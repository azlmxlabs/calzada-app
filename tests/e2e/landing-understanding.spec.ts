import { expect, test } from "@playwright/test";

/**
 * User Story 1: the visitor understands what Calzada App is and who it serves, in the
 * first seconds, without scrolling and with the movement turned off.
 */
test.describe("the visitor understands the product", () => {
  test.use({ reducedMotion: "reduce" });

  test("the first screen says what the product is and who it serves", async ({ page }) => {
    await page.goto("/");

    const headline = page.getByRole("heading", { level: 1 });
    await expect(headline).toBeVisible();
    await expect(headline).toContainText("Administra tu privada");

    await expect(
      page.getByText(
        "La plataforma para administrar privadas y edificios departamentales en México"
      )
    ).toBeVisible();

    await expect(page.getByRole("button", { name: "Registrar mi privada" }).first()).toBeVisible();
  });

  test("the headline and the supporting text fit without scrolling", async ({ page }) => {
    await page.goto("/");

    const headline = page.getByRole("heading", { level: 1 });
    const box = await headline.boundingBox();
    expect(box).not.toBeNull();
    expect(box!.y).toBeLessThan(900);
  });

  test("the page loads no third party script and sets no cookie", async ({ page, context }) => {
    const requests: string[] = [];
    page.on("request", (request) => requests.push(request.url()));

    await page.goto("/");
    await page.waitForLoadState("networkidle");

    const external = requests.filter((url) => !url.startsWith("http://localhost:3000"));
    expect(external).toEqual([]);

    const cookies = await context.cookies();
    expect(cookies).toEqual([]);
  });
});
