import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("./login-form", () => ({ LoginForm: () => <form aria-label="Formulaire de connexion" /> }));

const { default: LoginPage, LoginFormSkeleton } = await import("./page");

describe("LoginPage", () => {
  it("presents a single page title and the login form", () => {
    render(<LoginPage />);
    expect(screen.getByRole("heading", { level: 1, name: "Se connecter" })).toBeInTheDocument();
    expect(screen.getByRole("form", { name: "Formulaire de connexion" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "KaizenFlow" })).toHaveAttribute("href", "/");
  });
});

describe("LoginFormSkeleton", () => {
  it("reserves the form space while loading without being announced", () => {
    const { container } = render(<LoginFormSkeleton />);
    expect(container.firstChild).toHaveAttribute("aria-hidden", "true");
    expect(container.firstChild).toHaveClass("flex-col");
    // two field placeholders and a submit placeholder stand in for the form
    expect(container.firstElementChild?.children).toHaveLength(3);
  });
});
