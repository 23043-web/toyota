import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import Home from "./page";

vi.mock("@/components/museum/museum-loader", () => ({
  MuseumLoader: () => (
    <main id="contenu">
      <h1>Le Musée des Réussites de l’Humanité</h1>
    </main>
  ),
}));

describe("Home page", () => {
  it("exposes the museum as the public product", () => {
    render(<Home />);
    expect(screen.getByRole("heading", { level: 1, name: "Le Musée des Réussites de l’Humanité" })).toBeInTheDocument();
    expect(screen.getByRole("main")).toHaveAttribute("id", "contenu");
  });
});
