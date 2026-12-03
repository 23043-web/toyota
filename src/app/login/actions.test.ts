import { beforeEach, describe, expect, it, vi } from "vitest";

const redirect = vi.fn((url: string) => {
  throw new Error(`NEXT_REDIRECT:${url}`);
});
const signInWithPassword = vi.fn();
const signOutMock = vi.fn();

vi.mock("next/navigation", () => ({ redirect }));
vi.mock("@/lib/supabase/server", () => ({
  createSupabaseServerClient: async () => ({ auth: { signInWithPassword, signOut: signOutMock } }),
}));

const { signIn, signOut } = await import("./actions");

function form(values: Record<string, string>) {
  const data = new FormData();
  Object.entries(values).forEach(([key, value]) => data.set(key, value));
  return data;
}

describe("login server actions", () => {
  beforeEach(() => {
    redirect.mockClear();
    signInWithPassword.mockReset();
    signOutMock.mockReset();
  });

  it("redirects after a successful sign-in", async () => {
    signInWithPassword.mockResolvedValue({ error: null });
    await expect(
      signIn({ status: "idle" }, form({ email: "ana@usine.fr", password: "pw", next: "/dashboard" })),
    ).rejects.toThrow("NEXT_REDIRECT:/dashboard");
  });

  it("returns the error state without redirecting on failure", async () => {
    signInWithPassword.mockResolvedValue({ error: { code: "invalid_credentials" } });
    const state = await signIn({ status: "idle" }, form({ email: "ana@usine.fr", password: "pw" }));
    expect(state).toMatchObject({ status: "error", message: "Adresse e-mail ou mot de passe incorrect." });
    expect(redirect).not.toHaveBeenCalled();
  });

  it("clears the local session and returns to the login page on sign-out", async () => {
    signOutMock.mockResolvedValue({ error: null });
    await expect(signOut()).rejects.toThrow("NEXT_REDIRECT:/login");
    expect(signOutMock).toHaveBeenCalledWith({ scope: "local" });
  });
});
