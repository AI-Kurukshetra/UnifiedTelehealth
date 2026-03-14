import { Buffer } from "node:buffer";
import { test, expect } from "@playwright/test";
import { loginAsDoctor } from "../utils/auth";
import { fulfillJson } from "../utils/mocks";

const attachment = {
  name: "report.txt",
  mimeType: "text/plain",
  buffer: Buffer.from("secure attachment"),
};

test.describe("Secure messaging", () => {
  test.beforeEach(async ({ page }) => {
    await loginAsDoctor(page);
    await page.goto("/dashboard/messages");
  });

  test("conversation list updates active chat heading", async ({ page }) => {
    const conversations = page.locator("aside button");
    await expect(conversations.first()).toBeVisible();

    await conversations.first().click();
    const header = page.locator("header").filter({ hasText: "Chat" }).getByRole("heading", { level: 2 });
    const firstName = await header.textContent();
    await expect(firstName).not.toBeNull();

    if ((await conversations.count()) > 1) {
      await conversations.nth(1).click();
      await expect(header).not.toHaveText(firstName ?? "");
    }
  });

  test("attachment upload failure surfaces error banner", async ({ page }) => {
    await page.route("/api/documents/upload", async (route) => {
      await route.fulfill({
        status: 500,
        contentType: "application/json",
        body: JSON.stringify({ error: "upload_failed" }),
      });
    });

    await page.getByLabel("Recipient Profile ID").fill("patient-profile");
    await page.locator("textarea").fill("QA attachment test");
    await page.getByLabel("Attachment").setInputFiles(attachment);
    await page.getByRole("button", { name: /send secure message/i }).click();
    await expect(page.getByText("Failed to send message.")).toBeVisible();
  });

  test("successful send shows confirmation", async ({ page }) => {
    await page.route("/api/documents/upload", async (route) => {
      await fulfillJson(route, { data: { id: "doc-uploaded" } }, 201);
    });

    await page.route("/api/messages", async (route) => {
      expect(route.request().method()).toBe("POST");
      const payload = route.request().postDataJSON() as Record<string, unknown>;
      expect(payload.documentId).toBe("doc-uploaded");
      await fulfillJson(route, { data: { id: "msg-1" } }, 201);
    });

    await page.getByLabel("Recipient Profile ID").fill("patient-profile");
    await page.locator("textarea").fill("Automated MCP coverage message");
    await page.getByLabel("Attachment").setInputFiles(attachment);
    await page.getByRole("button", { name: /send secure message/i }).click();
    await expect(page.getByText("Message sent.")).toBeVisible();
  });
});

