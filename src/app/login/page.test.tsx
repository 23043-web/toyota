import { render, screen } from "@testing-library/react";
import { use } from "react";
import { describe, expect, it, vi } from "vitest";

const formState = vi.hoisted(() => ({ suspended: false }));
const pending = new Promise<never>(() => {});

vi.mock("./login-form", () => ({
  LoginForm: function MockLoginForm() {
    if (formState.suspended) use(pending);
    return <form aria-label="Formulaire de connexion" />;
  },
}));

const { default: LoginPage } = await import("./page");

describe("LoginPage", () => {
  it("presents a single page title and the login form", () => {
    formState.suspended = false;
    render(<LoginPage />);
    expect(screen.getByRole("heading", { level: 1, name: "Se connecter" })).toBeInTheDocument();
    expect(screen.getByRole("form", { name: "Formulaire de connexion" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "KaizenFlow" })).toHaveAttribute("href", "/");
  });

  it("shows an inert placeholder, hidden from assistive tech, while the form is loading", () => {
    formState.suspended = true;
    const { container } = render(<LoginPage />);

    expect(screen.queryByRole("form")).not.toBeInTheDocument();
    const skeleton = container.querySelector("section[aria-labelledby] [aria-hidden='true']");
    expect(skeleton).not.toBeNull();
    // Two field placeholders and one button placeholder, none of them focusable.
    expect(skeleton?.children).toHaveLength(3);
    expect(skeleton?.querySelectorAll("input, button, a, [tabindex]")).toHaveLength(0);
    // The page title stays reachable while the form loads.
    expect(screen.getByRole("heading", { level: 1, name: "Se connecter" })).toBeInTheDocument();
  });
});
