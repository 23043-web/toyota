import { act, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { SubmitButton } from "./submit-button";

describe("SubmitButton", () => {
  it("is an enabled submit button by default", () => {
    render(
      <form>
        <SubmitButton pendingLabel="Connexion…">Se connecter</SubmitButton>
      </form>,
    );
    const button = screen.getByRole("button", { name: "Se connecter" });
    expect(button).toHaveAttribute("type", "submit");
    expect(button).toBeEnabled();
  });

  it("disables itself and shows the pending label while the form submits", async () => {
    let finish: () => void = () => {};
    const action = () =>
      new Promise<void>((resolve) => {
        finish = resolve;
      });
    render(
      <form action={action}>
        <SubmitButton pendingLabel="Connexion…">Se connecter</SubmitButton>
      </form>,
    );

    await act(async () => {
      screen.getByRole("button").click();
    });
    const pending = screen.getByRole("button", { name: "Connexion…" });
    expect(pending).toBeDisabled();

    await act(async () => finish());
    expect(screen.getByRole("button", { name: "Se connecter" })).toBeEnabled();
  });
});
