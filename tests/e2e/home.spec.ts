import { test, expect } from "@playwright/test";

test.describe("Marketing site", () => {
  test("renders hero messaging and CTAs", async ({ page }) => {
    await page.goto("/");
    await expect(
      page.getByRole("heading", {
        name: /telehealth hub/i,
      })
    ).toBeVisible();
    await expect(page.getByRole("link", { name: /send magic link/i })).toHaveAttribute(
      "href",
      "/login"
    );
    await expect(page.getByRole("link", { name: /view dashboard/i })).toHaveAttribute(
      "href",
      "/dashboard"
    );
    await expect(page.getByText("Secure file sharing with audit trails")).toBeVisible();
  });

  test("lists ten featured doctor cards", async ({ page }) => {
    await page.goto("/");
    const cards = page
      .getByRole("heading", { name: /meet the care team/i })
      .locator("..")
      .locator("img[alt^='Dr.']");
    await expect(cards).toHaveCount(10);
  });

  test("dashboard CTA forces unauthenticated users through login", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("link", { name: /view dashboard/i }).click();
    await expect(page).toHaveURL(/\/login/);
    await expect(page.getByRole("heading", { name: /welcome back/i })).toBeVisible();
  });
});
