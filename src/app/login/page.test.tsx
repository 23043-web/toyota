import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("./login-form", () => ({ LoginForm: () => <form aria-label="Formulaire de connexion" /> }));

const { default: LoginPage } = await import("./page");

describe("LoginPage", () => {
  it("presents a single page title and the login form", () => {
    render(<LoginPage />);
    expect(screen.getByRole("heading", { level: 1, name: "Se connecter" })).toBeInTheDocument();
    expect(screen.getByRole("form", { name: "Formulaire de connexion" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "KaizenFlow" })).toHaveAttribute("href", "/");
  });
});
