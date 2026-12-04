import { describe, expect, it, vi } from "vitest";
import { AUTH_TIMEOUT_MS } from "@/lib/resilience/timeout";
import { getCurrentUser } from "./session";

function clientWith(claims: Record<string, unknown> | undefined) {
  return async () => ({ auth: { getClaims: async () => ({ data: claims ? { claims } : null }) } });
}

describe("getCurrentUser", () => {
  it("returns the verified user id and e-mail", async () => {
    await expect(getCurrentUser(clientWith({ sub: "u-1", email: "ana@usine.fr" }))).resolves.toEqual({
      id: "u-1",
      email: "ana@usine.fr",
    });
  });

  it("tolerates a session without e-mail", async () => {
    await expect(getCurrentUser(clientWith({ sub: "u-1" }))).resolves.toEqual({ id: "u-1", email: null });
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
