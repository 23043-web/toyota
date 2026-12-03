import { expect, test } from "@playwright/test";

test("home page renders in French with the andon column", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveTitle(/KaizenFlow/);
  await expect(page.locator("html")).toHaveAttribute("lang", "fr");
  await expect(page.getByRole("heading", { level: 1, name: "KaizenFlow" })).toBeVisible();
  await expect(page.getByRole("list", { name: "Colonne Andon" })).toBeVisible();
});
