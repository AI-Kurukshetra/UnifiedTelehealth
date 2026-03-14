import { test, expect } from "@playwright/test";
import { loginAsDoctor } from "../utils/auth";

test.describe("Dashboard overview", () => {
  test.beforeEach(async ({ page }) => {
    await loginAsDoctor(page);
  });

  test("renders live operations metrics and quick actions", async ({ page }) => {
    await expect(page.getByText("Live Operations")).toBeVisible();
    await expect(page.getByText("Today's virtual care runway")).toBeVisible();
    await expect(page.getByText("Quick actions")).toBeVisible();
    await expect(page.getByText("Care team")).toBeVisible();

    for (const text of ["Visits today", "Waiting room", "Reminders sent", "Avg wait time"]) {
      await expect(page.getByText(text, { exact: true })).toBeVisible();
    }

    await expect(page.getByText("Launch campaign")).toBeVisible();
  });

  test("navigation links exist for every module", async ({ page }) => {
    const navItems: Record<string, string> = {
      Overview: "/dashboard",
      Appointments: "/dashboard/appointments",
      Messages: "/dashboard/messages",
      "Patient Portal": "/dashboard/patient",
      "Patient Queue": "/dashboard/queue",
      Payments: "/dashboard/payments",
      "Clinical Notes": "/dashboard/clinical-notes",
      Profile: "/dashboard/profile",
    };

    for (const [label, href] of Object.entries(navItems)) {
      await expect(page.getByRole("link", { name: label })).toHaveAttribute("href", href);
    }
  });
});
