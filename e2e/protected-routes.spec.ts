import { expect, test } from "@playwright/test";

test.describe("route guard for anonymous visitors", () => {
  test("a nested protected page keeps its full path and query in the login redirect", async ({ page }) => {
    await page.goto("/dashboard/rapports?ligne=2&tri=date");

    await expect(page).toHaveURL(
      `/login?next=${encodeURIComponent("/dashboard/rapports?ligne=2&tri=date")}`,
    );
    await expect(page.getByRole("heading", { level: 1, name: "Se connecter" })).toBeVisible();
    // The destination travels with the form so the user lands back where they started.
    await expect(page.locator('input[type="hidden"][name="next"]')).toHaveValue(
      "/dashboard/rapports?ligne=2&tri=date",
    );
  });

  test("a path that only starts like a protected one is not guarded", async ({ page }) => {
    const response = await page.goto("/dashboardx");

    await expect(page).toHaveURL("/dashboardx");
    expect(response?.status()).toBe(404);
  });
});
