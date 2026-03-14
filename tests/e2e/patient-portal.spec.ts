import { test, expect } from "@playwright/test";
import { loginAsDoctor } from "../utils/auth";

test.describe("Patient portal insights", () => {
  test.beforeEach(async ({ page }) => {
    await loginAsDoctor(page);
    await page.goto("/dashboard/patient");
  });

  test("renders all clinical summary sections", async ({ page }) => {
    await expect(page.getByRole("heading", { name: /patient portal/i })).toBeVisible();

    for (const heading of [
      "Upcoming visits",
      "Medical records",
      "Prescriptions",
      "Lab results",
      "Vital signs",
      "Secure messages",
    ]) {
      await expect(page.getByRole("heading", { name: heading })).toBeVisible();
    }
  });

  test("secure messages show the latest conversation", async ({ page }) => {
    const messageList = page.getByRole("heading", { name: "Secure messages" }).locator("..");
    const items = await messageList.locator("li").count();
    expect(items).toBeGreaterThan(0);
    await expect(messageList.getByText(/appointment is confirmed/i)).toBeVisible();
  });
});
