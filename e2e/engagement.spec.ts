import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
});

test("les archives se filtrent et leurs cartels renvoient aux sources", async ({ page }) => {
  await page.getByRole("link", { name: "Archives", exact: true }).click();
  const archives = page.getByRole("region", { name: /Des réussites à/ });
  await expect(archives).toBeInViewport();
  await archives.getByRole("searchbox").fill("Webb");
  await expect(archives.getByText("1 œuvre exposée")).toBeVisible();
  await archives.getByRole("button", { name: "Lire le cartel : Le temps tenu dans un grain de sable, 2022" }).click();
  const dialog = page.getByRole("dialog", { name: "Le temps tenu dans un grain de sable" });
  await expect(dialog).toBeVisible();
  await expect(dialog.getByRole("link", { name: /NASA — Webb/ })).toHaveAttribute("href", /science.nasa.gov/);
  await expect(dialog.getByText(/Domaine public/)).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(dialog).not.toBeVisible();
  await archives.getByRole("button", { name: "Réinitialiser" }).click();
  await expect(archives.getByText("12 œuvres exposées")).toBeVisible();
});

test("le manifeste devient un lien partageable sans compte ni stockage serveur", async ({ page }) => {
  const manifesto = page.getByRole("region", { name: /Le futur se visite/ });
  await manifesto.getByRole("radio", { name: /renforcer les liens/ }).check();
  await manifesto.getByRole("radio", { name: /réparer avant de remplacer/ }).check();
  await manifesto.getByRole("textbox", { name: /Ma signature/ }).fill("NightShift");
  await expect(manifesto.getByRole("blockquote")).toContainText("— NightShift");
  const share = manifesto.getByLabel("Lien de partage");
  await expect(share).toHaveValue(/\?choix=lien&geste=reparer&nom=NightShift#manifeste$/);
  const url = await share.inputValue();
  await page.goto(url);
  await expect(page.getByRole("textbox", { name: /Ma signature/ })).toHaveValue("NightShift");
  await expect(page.getByRole("radio", { name: /renforcer les liens/ })).toBeChecked();
});
