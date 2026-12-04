import { expect, test } from "@playwright/test";

test("the museum renders in French with its complete reduced-motion journey", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect(page).toHaveTitle(/Musée des Réussites/);
  await expect(page.locator("html")).toHaveAttribute("lang", "fr");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Réussites");
  await expect(page.getByRole("region", { name: "Grand hall du musée" })).toBeVisible();
  await expect(page.getByRole("region", { name: "La Grande Galerie — trois ailes" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Salle des Solidarités" })).toBeAttached();
  await expect(page.getByRole("region", { name: /Des réussites à/ })).toBeAttached();
  await expect(page.getByRole("region", { name: /Le futur se visite/ })).toBeAttached();
});
