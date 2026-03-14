import { test, expect } from "@playwright/test";
import { loginAsDoctor } from "../utils/auth";
import { fulfillJson } from "../utils/mocks";

test.describe("Queue and clinical notes", () => {
  test.beforeEach(async ({ page }) => {
    await loginAsDoctor(page);
  });

  test("queue renders patient cards or empty state", async ({ page }) => {
    await page.goto("/dashboard/queue");
    await expect(page.getByRole("heading", { name: /patient queue/i })).toBeVisible();

    const patientEntries = page.getByText(/Patient ID:/);
    if ((await patientEntries.count()) > 0) {
      await expect(patientEntries.first()).toBeVisible();
    } else {
      await expect(page.getByText("No patients in queue.")).toBeVisible();
    }
  });

  test("clinical notes save flow refreshes list", async ({ page }) => {
    const patientId = "patient-mcp";
    let noteFetches = 0;

    await page.route(/\/api\/clinical-notes.*$/, async (route) => {
      if (route.request().method() === "GET") {
        noteFetches += 1;
        if (noteFetches === 1) {
          await fulfillJson(route, { data: [] });
        } else {
          await fulfillJson(route, {
            data: [
              {
                id: "note-1",
                template_name: "Follow-up Visit",
                content: "Vitals reviewed.",
                created_at: "2026-03-14T10:00:00.000Z",
              },
            ],
          });
        }
      } else {
        const payload = route.request().postDataJSON() as Record<string, unknown>;
        expect(payload.patientId).toBe(patientId);
        expect(payload.content).toContain("Automated note");
        await fulfillJson(route, { data: { id: "note-created" } }, 201);
      }
    });

    await page.goto("/dashboard/clinical-notes");
    await page.getByLabel("Patient ID").fill(patientId);
    await page.getByLabel("Template").selectOption("Follow-up Visit");
    await page.getByLabel("Note").fill("Automated note content");
    await page.getByRole("button", { name: /save note/i }).click();
    await expect(page.getByText("Saved.")).toBeVisible();

    await page.getByRole("button", { name: /refresh notes/i }).click();
    await expect(page.getByText("Vitals reviewed.")).toBeVisible();
  });

  test("clinical notes surfaces API failures", async ({ page }) => {
    await page.route("/api/clinical-notes", async (route) => {
      await route.fulfill({
        status: 500,
        contentType: "application/json",
        body: JSON.stringify({ error: "save_failed" }),
      });
    });

    await page.goto("/dashboard/clinical-notes");
    await page.getByLabel("Patient ID").fill("patient-mcp");
    await page.getByLabel("Note").fill("Negative test case");
    await page.getByRole("button", { name: /save note/i }).click();
    await expect(page.getByText("Failed to save note.")).toBeVisible();
  });
});

