import { test, expect } from "@playwright/test";
import { assertLoggedOut, loginAsDoctor } from "../utils/auth";

test.describe("Authentication flows", () => {
  test("doctor signs in with password and can log out", async ({ page }) => {
    await loginAsDoctor(page);
    await expect(page.getByRole("link", { name: /appointments/i })).toBeVisible();

    await page.goto("/dashboard/profile");
    await page.getByRole("button", { name: /log out/i }).click();
    await assertLoggedOut(page);
  });

  test("invalid credentials stay on login and show an error", async ({ page }) => {
    await page.goto("/login");
    await page.getByLabel("Email", { exact: true }).fill("doctor1@yopmail.com");
    await page.getByLabel("Password").fill("WrongPassword1!");
    await page.getByRole("button", { name: /sign in/i }).click();

    await expect(page).toHaveURL(/error=login_failed/);
    await expect(
      page.getByText("We could not sign you in. Check your credentials.")
    ).toBeVisible();
  });

  test("registration blocks short passwords", async ({ page }) => {
    await page.goto("/register");
    await page.getByLabel("Full name").fill("Test Doctor");
    await page.getByLabel("Email", { exact: true }).fill("qa+register@yopmail.com");
    await page.getByLabel("Password", { exact: true }).fill("short");
    await page.getByRole("button", { name: /create account/i }).click();

    await expect(page).toHaveURL(/error=invalid_input/);
    await expect(
      page.getByText("Please complete all fields with a valid password.")
    ).toBeVisible();
  });
});

