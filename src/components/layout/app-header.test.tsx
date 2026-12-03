import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { AppHeader } from "./app-header";

const noop = async () => {};

describe("AppHeader", () => {
  it("shows who is signed in and offers sign-out", () => {
    render(<AppHeader email="ana@usine.fr" signOutAction={noop} />);
    expect(screen.getByText("ana@usine.fr")).toBeInTheDocument();
    expect(screen.getByText(/Connecté en tant que/)).toHaveClass("sr-only");
    expect(screen.getByRole("button", { name: "Se déconnecter" })).toHaveAttribute("type", "submit");
    expect(screen.getByRole("link", { name: "KaizenFlow" })).toHaveAttribute("href", "/dashboard");
  });

  it("handles an account without e-mail", () => {
    render(<AppHeader email={null} signOutAction={noop} />);
    expect(screen.getByText("Compte sans adresse e-mail")).toBeInTheDocument();
  });
});
