import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import ErrorPage from "./error";

describe("Error page", () => {
  let consoleError: ReturnType<typeof vi.spyOn>;

  beforeEach(() => {
    consoleError = vi.spyOn(console, "error").mockImplementation(() => {});
  });

  afterEach(() => {
    consoleError.mockRestore();
  });

  it("announces the incident in French and logs the error", () => {
    const error = new Error("boom");
    render(<ErrorPage error={error} retry={vi.fn()} />);

    expect(screen.getByRole("alert")).toHaveTextContent("La page n’a pas pu s’afficher");
    expect(consoleError).toHaveBeenCalledWith(error);
  });

  it("retries the segment when the user asks for it", async () => {
    const retry = vi.fn();
    render(<ErrorPage error={new Error("boom")} retry={retry} />);

    await userEvent.click(screen.getByRole("button", { name: "Réessayer" }));
    expect(retry).toHaveBeenCalledOnce();
  });

  it("shows the server error reference so it can be matched in the logs", () => {
    const error = Object.assign(new Error("hidden"), { digest: "4242" });
    render(<ErrorPage error={error} retry={vi.fn()} />);

    expect(screen.getByText("4242")).toBeInTheDocument();
    expect(screen.queryByText("hidden")).not.toBeInTheDocument();
  });

  it.each([
    ["a non-Error value", "plain string"],
    ["an Error without digest", new Error("no digest")],
    ["a non-string digest", Object.assign(new Error("x"), { digest: 7 })],
  ])("shows no reference for %s", (_label, error) => {
    render(<ErrorPage error={error} retry={vi.fn()} />);
    expect(screen.queryByText(/Référence de l’incident/)).not.toBeInTheDocument();
  });
});
