import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { TextField } from "./text-field";

describe("TextField", () => {
  it("associates a visible label with its input", () => {
    render(<TextField id="email" name="email" label="Adresse e-mail" type="email" />);
    const input = screen.getByLabelText("Adresse e-mail");
    expect(input).toHaveAttribute("name", "email");
    expect(input).toHaveAttribute("type", "email");
    expect(input).not.toHaveAttribute("aria-invalid");
  });

  it("links the error message to the input for assistive technologies", () => {
    render(<TextField id="email" name="email" label="Adresse e-mail" error="Saisissez votre adresse e-mail." />);
    const input = screen.getByLabelText("Adresse e-mail");
    expect(input).toHaveAttribute("aria-invalid", "true");
    expect(input).toHaveAccessibleDescription("Saisissez votre adresse e-mail.");
  });

  it("renders a trailing control next to the input", () => {
    render(
      <TextField id="pw" name="pw" label="Mot de passe" trailing={<button type="button">Afficher</button>} />,
    );
    expect(screen.getByRole("button", { name: "Afficher" })).toBeInTheDocument();
  });
});
