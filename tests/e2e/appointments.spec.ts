import { test, expect } from "@playwright/test";
import { loginAsDoctor } from "../utils/auth";
import { fulfillJson } from "../utils/mocks";

test.describe("Appointments workspace", () => {
  test.beforeEach(async ({ page }) => {
    await loginAsDoctor(page);
    await page.goto("/dashboard/appointments");
  });

  test("status tabs switch data views", async ({ page }) => {
    const tabs = ["Upcoming", "Completed", "Cancelled", "Rescheduled"];
    for (const label of tabs) {
      await page.getByRole("button", { name: new RegExp(label, "i") }).click();
      await expect(page.getByRole("heading", { name: new RegExp(`${label} appointments`, "i") })).toBeVisible();
    }
  });

  test("scheduler, availability admin, and time off flows handle success and failure", async ({
    page,
  }) => {
    const providerId = "provider-mcp";
    const patientId = "patient-mcp";
    const slotISO = new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString();

    await page.route(/\/api\/appointments\/availability.*/, async (route) => {
      const url = new URL(route.request().url());
      expect(url.searchParams.get("providerId")).toBe(providerId);
      expect(url.searchParams.get("date")).not.toBeNull();
      await fulfillJson(route, { data: [slotISO] });
    });

    await page.route("/api/appointments", async (route) => {
      expect(route.request().method()).toBe("POST");
      const payload = route.request().postDataJSON() as Record<string, unknown>;
      expect(payload.patientId).toBe(patientId);
      expect(payload.providerId).toBe(providerId);
      expect(payload.durationMinutes).toBe(30);
      await fulfillJson(route, { data: { id: "appt-test" } }, 201);
    });

    await page.route(new RegExp(`/api/providers/${providerId}/availability`), async (route) => {
      if (route.request().method() === "GET") {
        await fulfillJson(route, {
          data: [
            {
              id: "slot-1",
              day_of_week: 1,
              start_time: "09:00",
              end_time: "17:00",
              timezone: "UTC",
            },
          ],
        });
      } else {
        await fulfillJson(route, { data: { id: "slot-created" } }, 201);
      }
    });

    let timeOffRefreshes = 0;
    await page.route(new RegExp(`/api/providers/${providerId}/time-off`), async (route) => {
      if (route.request().method() === "GET") {
        timeOffRefreshes += 1;
        if (timeOffRefreshes === 1) {
          await fulfillJson(route, {
            data: [
              {
                id: "timeoff-1",
                start_at: "2026-03-15T09:00:00.000Z",
                end_at: "2026-03-15T17:00:00.000Z",
                reason: "Training",
              },
            ],
          });
        } else {
          await route.fulfill({
            status: 500,
            contentType: "application/json",
            body: JSON.stringify({ error: "failed" }),
          });
        }
      } else {
        await fulfillJson(route, { data: { id: "timeoff-created" } }, 201);
      }
    });

    const providerInputs = page.getByLabel("Provider ID");
    await providerInputs.first().fill(providerId);
    await page.getByLabel("Patient ID").first().fill(patientId);
    await page.getByLabel("Date", { exact: true }).fill(slotISO.slice(0, 10));
    await page.getByRole("button", { name: /check availability/i }).click();

    const slotButton = page
      .locator("text=Available slots")
      .locator("..")
      .getByRole("button")
      .first();
    await slotButton.click();
    await expect(page.getByText("Appointment scheduled.")).toBeVisible();

    await providerInputs.nth(1).fill(providerId);
    await page.getByRole("button", { name: /refresh slots/i }).click();
    await expect(page.getByText("Mon 09:00 - 17:00 (UTC)")).toBeVisible();

    const timeOffCard = page.getByRole("heading", { name: "Time off" }).locator("..");
    await timeOffCard.getByLabel("Start").fill("2026-04-01T09:00");
    await timeOffCard.getByLabel("End").fill("2026-04-01T13:00");
    await timeOffCard.getByLabel("Reason").fill("Conference");
    await timeOffCard.getByRole("button", { name: /add time off/i }).click();
    await expect(timeOffCard.getByText("Saved.")).toBeVisible();

    await timeOffCard.getByRole("button", { name: /^Refresh$/ }).click();
    await expect(timeOffCard.getByText("Failed to load time off.")).toBeVisible();
  });
});

