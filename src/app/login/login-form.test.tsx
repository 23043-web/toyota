import { act, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import type { SignInState } from "@/lib/auth/sign-in";

const signIn = vi.fn<(previous: SignInState, formData: FormData) => Promise<SignInState>>();
let search = new URLSearchParams();

vi.mock("./actions", () => ({ signIn: (previous: SignInState, data: FormData) => signIn(previous, data) }));
vi.mock("next/navigation", () => ({ useSearchParams: () => search }));

const { LoginForm } = await import("./login-form");

async function submit() {
  await act(async () => {
    screen.getByRole("button", { name: "Se connecter" }).click();
  });
}

describe("LoginForm", () => {
  beforeEach(() => {
    signIn.mockReset();
    search = new URLSearchParams();
  });

  it("renders labelled fields with autofill hints", () => {
    render(<LoginForm />);
    expect(screen.getByLabelText("Adresse e-mail")).toHaveAttribute("autocomplete", "email");
    expect(screen.getByLabelText("Mot de passe")).toHaveAttribute("autocomplete", "current-password");
    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
  });

  it("forwards the post-login destination from the URL", async () => {
    search = new URLSearchParams({ next: "/dashboard/x" });
    signIn.mockResolvedValue({ status: "idle" });
    render(<LoginForm />);
    await submit();
    expect(signIn.mock.calls[0][1].get("next")).toBe("/dashboard/x");
  });

  it("shows field errors, keeps the e-mail and focuses the first invalid field", async () => {
    signIn.mockResolvedValue({
      status: "error",
      message: "Vérifiez les champs signalés.",
      fieldErrors: { email: ["Saisissez une adresse e-mail valide."] },
      email: "ana",
    });
    render(<LoginForm />);
    await submit();

    expect(screen.getByRole("alert")).toHaveTextContent("Vérifiez les champs signalés.");
    const email = screen.getByLabelText("Adresse e-mail");
    expect(email).toHaveAccessibleDescription("Saisissez une adresse e-mail valide.");
    expect(email).toHaveValue("ana");
    expect(email).toHaveFocus();
  });

  it("focuses the password after a credential error", async () => {
    signIn.mockResolvedValue({ status: "error", message: "Adresse e-mail ou mot de passe incorrect." });
    render(<LoginForm />);
    await submit();
    expect(screen.getByRole("alert")).toHaveTextContent("incorrect");
    expect(screen.getByLabelText("Mot de passe")).toHaveFocus();
  });

  it("toggles password visibility with an accessible button", async () => {
    const user = userEvent.setup();
    render(<LoginForm />);
    const password = screen.getByLabelText("Mot de passe");
    const toggle = screen.getByRole("button", { name: "Afficher" });
    expect(password).toHaveAttribute("type", "password");

    await user.click(toggle);
    expect(password).toHaveAttribute("type", "text");
    expect(screen.getByRole("button", { name: "Masquer" })).toHaveAttribute("aria-pressed", "true");
  });
});
