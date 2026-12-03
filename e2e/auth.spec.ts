import { expect, test } from "@playwright/test";

test("anonymous visitors of a protected page land on the login page", async ({ page }) => {
  await page.goto("/dashboard");
  await expect(page).toHaveURL(/\/login\?next=%2Fdashboard$/);
  await expect(page.getByRole("heading", { level: 1, name: "Se connecter" })).toBeVisible();
});

test("an empty login form shows actionable errors and focuses the e-mail field", async ({ page }) => {
  await page.goto("/login");
  await page.getByRole("button", { name: "Se connecter" }).click();

  // Next.js renders its own empty role="alert" route announcer, so match ours by text.
  await expect(page.getByRole("alert").filter({ hasText: "Vérifiez les champs signalés." })).toBeVisible();
  const email = page.getByLabel("Adresse e-mail");
  await expect(email).toHaveAttribute("aria-invalid", "true");
  await expect(email).toBeFocused();
  await expect(page.getByText("Saisissez votre mot de passe.")).toBeVisible();
});

test.describe("against the real Supabase project", () => {
  test.skip(!process.env.NEXT_PUBLIC_SUPABASE_URL, "Supabase is not configured in this environment");

  test("wrong credentials are refused with a clear message and no redirect", async ({ page }) => {
    await page.goto("/login?next=%2Fdashboard");
    await page.getByLabel("Adresse e-mail").fill("personne@exemple.invalid");
    await page.getByLabel("Mot de passe").fill("mauvais-mot-de-passe");
    await page.getByRole("button", { name: "Se connecter" }).click();

    await expect(
      page.getByRole("alert").filter({ hasText: "Adresse e-mail ou mot de passe incorrect." }),
    ).toBeVisible();
    await expect(page).toHaveURL(/\/login/);
    await expect(page.getByLabel("Adresse e-mail")).toHaveValue("personne@exemple.invalid");
    await expect(page.getByLabel("Mot de passe")).toBeFocused();
  });
});
