import { test, expect } from "@playwright/test";

test("home page loads", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: /care delivery/i })).toBeVisible();
  await expect(page.getByRole("link", { name: /go to login/i })).toBeVisible();
});