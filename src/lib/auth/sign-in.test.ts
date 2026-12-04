import { describe, expect, it, vi } from "vitest";
import { AUTH_TIMEOUT_MS } from "@/lib/resilience/timeout";
import { performSignIn, type AuthClient } from "./sign-in";

function form(values: Record<string, string>) {
  const data = new FormData();
  Object.entries(values).forEach(([key, value]) => data.set(key, value));
  return data;
}

function clientReturning(result: Awaited<ReturnType<AuthClient["auth"]["signInWithPassword"]>>) {
  const signInWithPassword = vi.fn().mockResolvedValue(result);
  return { client: { auth: { signInWithPassword } }, signInWithPassword };
}

const valid = { email: "ana@usine.fr", password: "secret-1" };

describe("performSignIn", () => {
  it("signs in and redirects to the requested safe destination", async () => {
    const { client, signInWithPassword } = clientReturning({ error: null });
    const outcome = await performSignIn(form({ ...valid, next: "/dashboard/x" }), async () => client);
    expect(signInWithPassword).toHaveBeenCalledWith(valid);
    expect(outcome).toEqual({ ok: true, redirectTo: "/dashboard/x" });
  });

  it("ignores an unsafe destination", async () => {
    const { client } = clientReturning({ error: null });
    const outcome = await performSignIn(form({ ...valid, next: "https://evil.example" }), async () => client);
    expect(outcome).toEqual({ ok: true, redirectTo: "/dashboard" });
  });

  it("returns field errors without calling Supabase and keeps the typed e-mail", async () => {
    const getClient = vi.fn();
    const outcome = await performSignIn(form({ email: "ana", password: "" }), getClient);
    expect(getClient).not.toHaveBeenCalled();
    expect(outcome.ok).toBe(false);
    if (outcome.ok || outcome.state.status !== "error") throw new Error("expected an error state");
    expect(outcome.state.email).toBe("ana");
    expect(outcome.state.fieldErrors?.email).toHaveLength(1);
    expect(outcome.state.fieldErrors?.password).toEqual(["Saisissez votre mot de passe."]);
  });

  it("rejects a crafted submission whose e-mail field is a file, without echoing it back", async () => {
    const data = form({ password: "secret-1" });
    data.set("email", new File(["ana@usine.fr"], "email.txt"));
    const getClient = vi.fn();

    const outcome = await performSignIn(data, getClient);

    expect(getClient).not.toHaveBeenCalled();
    if (outcome.ok || outcome.state.status !== "error") throw new Error("expected an error state");
    expect(outcome.state.email).toBeUndefined();
    expect(outcome.state.fieldErrors?.email).toHaveLength(1);
  });

  it("maps wrong credentials to a clear message and never returns the password", async () => {
    const { client } = clientReturning({ error: { code: "invalid_credentials", status: 400 } });
    const outcome = await performSignIn(form(valid), async () => client);
    expect(outcome).toEqual({
      ok: false,
      state: { status: "error", message: "Adresse e-mail ou mot de passe incorrect.", email: valid.email },
    });
    expect(JSON.stringify(outcome)).not.toContain(valid.password);
  });

  it("reports an unavailable service when the client cannot be created", async () => {
    const outcome = await performSignIn(form(valid), async () => {
      throw new Error("missing env");
    });
    expect(outcome.ok).toBe(false);
    if (outcome.ok || outcome.state.status !== "error") throw new Error("expected an error state");
    expect(outcome.state.message).toMatch(/n’est pas disponible/);
  });

  it("reports a network failure instead of a false success", async () => {
    const client = { auth: { signInWithPassword: vi.fn().mockRejectedValue(new TypeError("fetch failed")) } };
    const outcome = await performSignIn(form(valid), async () => client);
    expect(outcome.ok).toBe(false);
    if (outcome.ok || outcome.state.status !== "error") throw new Error("expected an error state");
    expect(outcome.state.message).toMatch(/Vérifiez votre réseau/);
  });

  it("gives up on a hung auth service instead of leaving the form spinning", async () => {
    vi.useFakeTimers();
    try {
      const client = { auth: { signInWithPassword: () => new Promise<never>(() => {}) } };
      const pending = performSignIn(form(valid), async () => client);
      await vi.advanceTimersByTimeAsync(AUTH_TIMEOUT_MS);
      const outcome = await pending;
      if (outcome.ok || outcome.state.status !== "error") throw new Error("expected an error state");
      expect(outcome.state.message).toMatch(/réseau/);
      expect(outcome.state.email).toBe(valid.email);
    } finally {
      vi.useRealTimers();
    }
  });
});
