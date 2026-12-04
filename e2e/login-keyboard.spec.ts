import { expect, test } from "@playwright/test";

test.describe("login page used with the keyboard only", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/login");
  });

  test("Tab follows the visual order: e-mail, password, show/hide, submit", async ({ page }) => {
    const email = page.getByLabel("Adresse e-mail");
    const password = page.getByLabel("Mot de passe");
    const toggle = page.getByRole("button", { name: "Afficher" });
    const submit = page.getByRole("button", { name: "Se connecter" });

    await email.focus();
    await page.keyboard.press("Tab");
    await expect(password).toBeFocused();
    await page.keyboard.press("Tab");
    await expect(toggle).toBeFocused();
    await page.keyboard.press("Tab");
    await expect(submit).toBeFocused();

    await page.keyboard.press("Shift+Tab");
    await expect(toggle).toBeFocused();
  });

  test("the show/hide button reveals the password with Space and hides it with Enter", async ({ page }) => {
    const password = page.getByLabel("Mot de passe");
    await password.fill("s3cret-de-test");
    await expect(password).toHaveAttribute("type", "password");

    await page.keyboard.press("Tab");
    await page.keyboard.press("Space");
    const hideButton = page.getByRole("button", { name: "Masquer" });
    await expect(hideButton).toBeFocused();
    await expect(hideButton).toHaveAttribute("aria-pressed", "true");
    await expect(password).toHaveAttribute("type", "text");

    await page.keyboard.press("Enter");
    const showButton = page.getByRole("button", { name: "Afficher" });
    await expect(showButton).toHaveAttribute("aria-pressed", "false");
    await expect(password).toHaveAttribute("type", "password");
    await expect(password).toHaveValue("s3cret-de-test");
  });

  test("Enter submits the form and the invalid e-mail is announced and linked to its field", async ({ page }) => {
    const email = page.getByLabel("Adresse e-mail");
    const password = page.getByLabel("Mot de passe");
    await email.fill("pas-une-adresse");
    await password.fill("un-mot-de-passe");
    await password.press("Enter");

    await expect(page.getByRole("alert").filter({ hasText: "Vérifiez les champs signalés." })).toBeVisible();
    await expect(email).toBeFocused();
    await expect(email).toHaveAttribute("aria-invalid", "true");
    await expect(email).toHaveAccessibleDescription(
      "Saisissez une adresse e-mail valide, par exemple nom@entreprise.fr.",
    );
    // The e-mail is kept so it can be corrected; the password is never sent back to the page.
    await expect(email).toHaveValue("pas-une-adresse");
    await expect(password).toHaveValue("");
  });
});
