import { expect, test } from "@playwright/test";

test.describe("« Aller au contenu » skip link (WCAG 2.4.1)", () => {
  for (const { path, firstLinkInContent } of [
    { path: "/", firstLinkInContent: "Se connecter" },
    { path: "/login", firstLinkInContent: "KaizenFlow" },
  ]) {
    test(`is the first stop of the keyboard on ${path} and skips to the main content`, async ({ page }) => {
      await page.goto(path);
      const skipLink = page.getByRole("link", { name: "Aller au contenu" });

      // Visually hidden until it receives focus, so it does not clutter the page for mouse users.
      await expect(skipLink).not.toBeInViewport();
      await page.keyboard.press("Tab");
      await expect(skipLink).toBeFocused();
      await expect(skipLink).toBeInViewport();

      await page.keyboard.press("Enter");
      await expect(page).toHaveURL(/#contenu$/);

      // The next Tab continues from the main landmark, not from the top of the page.
      await page.keyboard.press("Tab");
      const focused = page.locator(":focus");
      await expect(focused).toHaveAccessibleName(firstLinkInContent);
      await expect(page.locator("main#contenu").locator(":focus")).toHaveCount(1);
    });
  }
});
