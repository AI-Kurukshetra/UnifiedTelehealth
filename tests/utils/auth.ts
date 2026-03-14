import { expect, type Page } from "@playwright/test";

type LoginOptions = {
  email?: string;
  password?: string;
};

const defaultCredentials = {
  email: process.env.E2E_DOCTOR_EMAIL ?? "doctor1@yopmail.com",
  password: process.env.E2E_DOCTOR_PASSWORD ?? "Test@123",
};

export async function loginAsDoctor(page: Page, options: LoginOptions = {}) {
  const email = options.email ?? defaultCredentials.email;
  const password = options.password ?? defaultCredentials.password;

  await page.goto("/login");
  await page.getByLabel("Email", { exact: true }).fill(email);
  await page.getByLabel("Password").fill(password);
  await page.getByRole("button", { name: /sign in/i }).click();

  await expect(page).toHaveURL(/\/dashboard/);
  await expect(page.getByRole("link", { name: /overview/i })).toBeVisible();
}

export async function assertLoggedOut(page: Page) {
  await expect(page).toHaveURL(/\/login/);
  await expect(page.getByRole("heading", { name: /welcome back/i })).toBeVisible();
}

