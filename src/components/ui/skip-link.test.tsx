import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { SkipLink } from "./skip-link";

describe("SkipLink", () => {
  it("points to the main content by default", () => {
    render(<SkipLink />);
    expect(screen.getByRole("link", { name: "Aller au contenu" })).toHaveAttribute("href", "#contenu");
  });

  it("accepts another target", () => {
    render(<SkipLink targetId="formulaire" />);
    expect(screen.getByRole("link", { name: "Aller au contenu" })).toHaveAttribute("href", "#formulaire");
  });

  it("stays visually hidden until it receives keyboard focus", async () => {
    render(
      <>
        <SkipLink />
        <button type="button">Après</button>
      </>,
    );
    const link = screen.getByRole("link", { name: "Aller au contenu" });
    expect(link).toHaveClass("sr-only", "focus:not-sr-only");

    await userEvent.tab();
    expect(link).toHaveFocus();
  });
});
