import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import NotFound, { metadata } from "./not-found";

describe("Not found page", () => {
  it("explains the problem in French and offers a way back home", () => {
    render(<NotFound />);
    expect(screen.getByRole("heading", { level: 1, name: "Cette page n’existe pas" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Retour à l’accueil" })).toHaveAttribute("href", "/");
    expect(screen.getByRole("main")).toHaveAttribute("id", "contenu");
  });

  it("hides the decorative 404 code from assistive technologies", () => {
    render(<NotFound />);
    expect(screen.getByText("404")).toHaveAttribute("aria-hidden", "true");
  });

  it("sets a French page title", () => {
    expect(metadata.title).toBe("Page introuvable");
  });
});
