import { afterEach, describe, expect, it, vi } from "vitest";
import { runHealthCheck } from "./check";

const env = {
  NEXT_PUBLIC_SUPABASE_URL: "https://abcd.supabase.co",
  NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY: "sb_publishable_0123456789abcdef",
};

describe("runHealthCheck", () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it("reports ok when the configuration is valid and the Auth API answers", async () => {
    const fetchImpl = vi.fn().mockResolvedValue(new Response("{}", { status: 200 }));

    await expect(runHealthCheck(env, fetchImpl)).resolves.toEqual({
      status: "ok",
      checks: { config: "ok", auth: "ok" },
    });
    expect(fetchImpl).toHaveBeenCalledWith("https://abcd.supabase.co/auth/v1/health", {
      headers: { apikey: env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY },
      cache: "no-store",
      signal: expect.any(AbortSignal),
    });
  });

  it("skips the network check when the configuration is invalid", async () => {
    const fetchImpl = vi.fn();
    await expect(runHealthCheck({ ...env, NEXT_PUBLIC_SUPABASE_URL: "" }, fetchImpl)).resolves.toEqual({
      status: "degraded",
      checks: { config: "fail", auth: "skipped" },
    });
    expect(fetchImpl).not.toHaveBeenCalled();
  });

  it("is degraded when the Auth API answers with an error status", async () => {
    const fetchImpl = vi.fn().mockResolvedValue(new Response("", { status: 503 }));
    await expect(runHealthCheck(env, fetchImpl)).resolves.toMatchObject({
      status: "degraded",
      checks: { auth: "fail" },
    });
  });

  it("is degraded when the network fails", async () => {
    const fetchImpl = vi.fn().mockRejectedValue(new TypeError("fetch failed"));
    await expect(runHealthCheck(env, fetchImpl)).resolves.toMatchObject({ checks: { auth: "fail" } });
  });

  it("cancels the outbound request instead of only reporting a timeout", async () => {
    vi.useFakeTimers();
    let signal: AbortSignal | undefined;
    const fetchImpl = vi.fn((_input: string, init?: RequestInit) => {
      signal = init?.signal as AbortSignal;
      return new Promise<Response>(() => {});
    });
    const pending = runHealthCheck(env, fetchImpl, 50);
    await vi.advanceTimersByTimeAsync(50);
    await expect(pending).resolves.toMatchObject({ status: "degraded", checks: { auth: "fail" } });
    expect(signal?.aborted).toBe(true);
  });

  it("never leaks configuration values in the report", async () => {
    const fetchImpl = vi.fn().mockResolvedValue(new Response("", { status: 200 }));
    const report = JSON.stringify(await runHealthCheck(env, fetchImpl));
    expect(report).not.toContain("supabase.co");
    expect(report).not.toContain("sb_publishable");
  });
});
