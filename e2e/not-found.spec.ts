import { expect, test } from "@playwright/test";

const UNKNOWN_PATH = "/cette-page-n-existe-pas";

test("an unknown URL answers 404 with the French not-found page", async ({ page }) => {
  const response = await page.goto(UNKNOWN_PATH);

  expect(response?.status()).toBe(404);
  await expect(page).toHaveTitle("Page introuvable · KaizenFlow");
  await expect(page.locator("html")).toHaveAttribute("lang", "fr");
  await expect(page.getByRole("heading", { level: 1, name: "Cette page n’existe pas" })).toBeVisible();
  // Search engines must not index error pages.
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
});

test("the not-found page leads back to the home page", async ({ page }) => {
  await page.goto(UNKNOWN_PATH);
  await page.getByRole("link", { name: "Retour à l’accueil" }).click();

  await expect(page).toHaveURL("/");
  await expect(page.getByRole("heading", { level: 1, name: "KaizenFlow" })).toBeVisible();
});
