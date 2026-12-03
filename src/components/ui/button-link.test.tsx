import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ButtonLink } from "./button-link";

describe("ButtonLink", () => {
  it("renders an accessible link with the primary style by default", () => {
    render(<ButtonLink href="/login">Se connecter</ButtonLink>);
    const link = screen.getByRole("link", { name: "Se connecter" });
    expect(link).toHaveAttribute("href", "/login");
    expect(link).toHaveClass("bg-brand", "min-h-11");
  });

  it("applies the secondary variant and keeps custom classes", () => {
    render(
      <ButtonLink href="/" variant="secondary" className="w-full">
        Retour
      </ButtonLink>,
    );
    const link = screen.getByRole("link", { name: "Retour" });
    expect(link).toHaveClass("border-brand", "w-full");
    expect(link).not.toHaveClass("bg-brand");
  });
});
