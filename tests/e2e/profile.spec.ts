import { test, expect } from "@playwright/test";
import { assertLoggedOut, loginAsDoctor } from "../utils/auth";

test.describe("Profile management", () => {
  test.beforeEach(async ({ page }) => {
    await loginAsDoctor(page);
    await page.goto("/dashboard/profile");
  });

  test("updating profile with existing values still succeeds", async ({ page }) => {
    const firstName = await page.getByLabel("First name").inputValue();
    const lastName = await page.getByLabel("Last name").inputValue();

    await page.getByLabel("First name").fill(firstName);
    await page.getByLabel("Last name").fill(lastName);
    await page.getByRole("button", { name: /save changes/i }).click();

    await expect(page).toHaveURL(/updated=1/);
    await expect(page.getByText("Profile updated successfully.")).toBeVisible();
  });

  test("trims invalid names and shows error", async ({ page }) => {
    await page.getByLabel("First name").fill("   ");
    await page.getByLabel("Last name").fill("QA");
    await page.getByRole("button", { name: /save changes/i }).click();

    await expect(page).toHaveURL(/error=invalid_profile/);
    await expect(page.getByText("Please enter a valid first and last name.")).toBeVisible();
  });

  test("password mismatch blocks submission", async ({ page }) => {
    await page.getByLabel("New password").fill("ValidPass123!");
    await page.getByLabel("Confirm password").fill("DifferentPass123!");
    await page.getByRole("button", { name: /update password/i }).click();

    await expect(page).toHaveURL(/error=invalid_password/);
    await expect(
      page.getByText("Please enter matching passwords (min 8 characters).")
    ).toBeVisible();
  });

  test("logging out revokes dashboard access", async ({ page }) => {
    await page.getByRole("button", { name: /log out/i }).click();
    await assertLoggedOut(page);
    await page.goto("/dashboard");
    await assertLoggedOut(page);
  });
});
