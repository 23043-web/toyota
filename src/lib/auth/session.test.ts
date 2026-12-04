import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { AUTH_TIMEOUT_MS } from "@/lib/resilience/timeout";
import { getCurrentUser } from "./session";

const NEXT_INTERNAL = "NEXT_INTERNAL_TEST";
vi.mock("next/navigation", () => ({
  unstable_rethrow: (error: unknown) => {
    if (error instanceof Error && error.message === NEXT_INTERNAL) throw error;
  },
}));

function clientWith(claims: Record<string, unknown> | undefined) {
  return async () => ({ auth: { getClaims: async () => ({ data: claims ? { claims } : null }) } });
}

describe("getCurrentUser", () => {
  let warn: ReturnType<typeof vi.spyOn>;

  beforeEach(() => {
    warn = vi.spyOn(console, "warn").mockImplementation(() => {});
  });

  afterEach(() => {
    warn.mockRestore();
  });

  it("lets Next.js internal errors (prerender interruption) propagate without logging them", async () => {
    const internal = new Error(NEXT_INTERNAL);
    await expect(
      getCurrentUser(async () => {
        throw internal;
      }),
    ).rejects.toBe(internal);
    expect(warn).not.toHaveBeenCalled();
  });

  it("logs the failure cause without any personal data", async () => {
    await getCurrentUser(async () => {
      throw new TypeError("ana@usine.fr cannot connect");
    });
    expect(warn).toHaveBeenCalledOnce();
    const entry = JSON.parse(String(warn.mock.calls[0][0]));
    expect(entry).toMatchObject({ level: "warn", event: "auth.session_check_failed", code: "TypeError" });
    expect(String(warn.mock.calls[0][0])).not.toContain("ana@usine.fr");
  });

  it("returns the verified user id and e-mail", async () => {
    await expect(getCurrentUser(clientWith({ sub: "u-1", email: "ana@usine.fr" }))).resolves.toEqual({
      id: "u-1",
      email: "ana@usine.fr",
    });
  });

  it("normalizes a verified e-mail without changing its identity", async () => {
    await expect(getCurrentUser(clientWith({ sub: "u-1", email: "Ana.Martin@USINE.fr" }))).resolves.toEqual({
      id: "u-1",
      email: "ana.martin@usine.fr",
    });
  });

  it("tolerates a session without a valid e-mail", async () => {
    await expect(getCurrentUser(clientWith({ sub: "u-1" }))).resolves.toEqual({ id: "u-1", email: null });
    await expect(getCurrentUser(clientWith({ sub: "u-1", email: 42 }))).resolves.toEqual({ id: "u-1", email: null });
  });

  it("returns null without a verified subject", async () => {
    await expect(getCurrentUser(clientWith(undefined))).resolves.toBeNull();
    await expect(getCurrentUser(clientWith({ email: "x@y.fr" }))).resolves.toBeNull();
  });

  it("returns null when the client cannot be created or the call fails", async () => {
    await expect(
      getCurrentUser(async () => {
        throw new Error("missing env");
      }),
    ).resolves.toBeNull();
    await expect(
      getCurrentUser(async () => ({
        auth: {
          getClaims: async () => {
            throw new Error("network");
          },
        },
      })),
    ).resolves.toBeNull();
  });

  it("fails closed when the auth service hangs instead of blocking the page", async () => {
    vi.useFakeTimers();
    try {
      const pending = getCurrentUser(async () => ({ auth: { getClaims: () => new Promise<never>(() => {}) } }));
      await vi.advanceTimersByTimeAsync(AUTH_TIMEOUT_MS);
      await expect(pending).resolves.toBeNull();
    } finally {
      vi.useRealTimers();
    }
  });
});
