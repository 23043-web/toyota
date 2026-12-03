import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import Home from "./page";

describe("Home page", () => {
  it("presents the product and a single primary action", () => {
    render(<Home />);
    expect(screen.getByRole("heading", { level: 1, name: "KaizenFlow" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Se connecter" })).toHaveAttribute("href", "/login");
    expect(screen.getByRole("list", { name: "Colonne Andon" })).toBeInTheDocument();
  });
});
