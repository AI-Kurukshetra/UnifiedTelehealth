import { test, expect } from "@playwright/test";
import { loginAsDoctor } from "../utils/auth";
import { fulfillJson } from "../utils/mocks";

test.describe("Payments and insurance", () => {
  test.beforeEach(async ({ page }) => {
    await loginAsDoctor(page);
  });

  test("falls back when Stripe is not configured", async ({ page }) => {
    await page.goto("/dashboard/payments");
    await expect(
      page.getByText("Payment setup requires a valid patient ID and Stripe configuration.")
    ).toBeVisible();
  });

  test("auto fills patient id and submits insurance verification", async ({ page }) => {
    await page.route("**/api/patients/me", async (route) => {
      await fulfillJson(route, { data: { id: "patient-mcp" } });
    });
    await page.route("**/api/insurance/verify", async (route) => {
      expect(route.request().method()).toBe("POST");
      const payload = route.request().postDataJSON() as Record<string, unknown>;
      expect(payload.patientId).toBe("patient-mcp");
      await fulfillJson(route, { data: { id: "verify-1" } }, 201);
    });

    await page.goto("/dashboard/payments");
    const patientInput = page.getByLabel("Patient ID");
    await expect(patientInput).toHaveValue("patient-mcp");
    await page.getByLabel("Insurance Plan ID (optional)").fill("plan-123");
    await page.getByRole("button", { name: /request verification/i }).click();
    await expect(page.getByText("Verification request created.")).toBeVisible();
  });

  test("shows failure banner when insurance API errors", async ({ page }) => {
    await page.route("**/api/patients/me", async (route) => {
      await fulfillJson(route, { data: { id: "patient-mcp" } });
    });
    await page.route("**/api/insurance/verify", async (route) => {
      await route.fulfill({
        status: 500,
        contentType: "application/json",
        body: JSON.stringify({ error: "insert_failed" }),
      });
    });

    await page.goto("/dashboard/payments");
    await page.getByRole("button", { name: /request verification/i }).click();
    await expect(page.getByText("Failed to submit verification.")).toBeVisible();
  });
});

