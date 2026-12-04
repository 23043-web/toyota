import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

const getCurrentUser = vi.fn();
const redirect = vi.fn((url: string) => {
  throw new Error(`NEXT_REDIRECT ${url}`);
});

vi.mock("@/lib/auth/session", () => ({ getCurrentUser }));
vi.mock("@/lib/supabase/server", () => ({ createSupabaseServerClient: vi.fn() }));
const connection = vi.fn(async () => {});

vi.mock("next/navigation", () => ({ redirect }));
vi.mock("next/server", () => ({ connection }));

const { SignedInHeader, SignedInHeaderSkeleton } = await import("./signed-in-header");

const noop = async () => {};

describe("SignedInHeader", () => {
  beforeEach(() => {
    getCurrentUser.mockReset();
    redirect.mockClear();
  });

  it("shows the signed-in user's e-mail", async () => {
    getCurrentUser.mockResolvedValueOnce({ id: "u1", email: "ana@usine.fr" });
    render(await SignedInHeader({ returnTo: "/dashboard", signOutAction: noop }));

    expect(screen.getByText("ana@usine.fr")).toBeInTheDocument();
    expect(redirect).not.toHaveBeenCalled();
  });

  it("waits for the incoming request before checking the session (never at build time)", async () => {
    getCurrentUser.mockResolvedValueOnce({ id: "u1", email: "ana@usine.fr" });
    connection.mockClear();
    await SignedInHeader({ returnTo: "/dashboard", signOutAction: noop });

    expect(connection).toHaveBeenCalledOnce();
    expect(connection.mock.invocationCallOrder[0]).toBeLessThan(getCurrentUser.mock.invocationCallOrder[0]);
  });

  it("sends a visitor without session to login and remembers the page", async () => {
    getCurrentUser.mockResolvedValueOnce(null);

    await expect(SignedInHeader({ returnTo: "/dashboard/x?a=1", signOutAction: noop })).rejects.toThrow(
      "NEXT_REDIRECT",
    );
    expect(redirect).toHaveBeenCalledWith("/login?next=%2Fdashboard%2Fx%3Fa%3D1");
  });
});

describe("SignedInHeaderSkeleton", () => {
  it("reserves the header height without being announced", () => {
    const { container } = render(<SignedInHeaderSkeleton />);
    expect(container.firstChild).toHaveAttribute("aria-hidden", "true");
    expect(container.firstChild).toHaveClass("h-17");
  });
});
