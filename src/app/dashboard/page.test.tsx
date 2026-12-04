import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

const signOut = vi.fn();
vi.mock("../login/actions", () => ({ signOut }));
vi.mock("@/components/layout/signed-in-header", () => ({
  SignedInHeader: (props: { returnTo: string; signOutAction: unknown }) => (
    <header data-return-to={props.returnTo} data-has-action={props.signOutAction === signOut} />
  ),
  SignedInHeaderSkeleton: () => null,
}));

const { default: DashboardPage, metadata } = await import("./page");

describe("DashboardPage", () => {
  it("shows the page title and an honest empty state", () => {
    render(<DashboardPage />);
    expect(screen.getByRole("heading", { level: 1, name: "Tableau de bord" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 2, name: "Votre espace est prêt" })).toBeInTheDocument();
    expect(screen.getByRole("main")).toHaveAttribute("id", "contenu");
  });

  it("re-checks the session for this page and wires the sign-out action", () => {
    render(<DashboardPage />);
    const header = screen.getByRole("banner");
    expect(header).toHaveAttribute("data-return-to", "/dashboard");
    expect(header).toHaveAttribute("data-has-action", "true");
  });

  it("sets a French page title", () => {
    expect(metadata.title).toBe("Tableau de bord");
  });
});
