// @vitest-environment node
import { NextRequest } from "next/server";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const getClaims = vi.fn();
type CookieAdapter = {
  getAll: () => unknown;
  setAll: (
    cookies: { name: string; value: string; options?: Record<string, unknown> }[],
    headers: Record<string, string>,
  ) => void;
};
let lastCookies: CookieAdapter | undefined;

vi.mock("@supabase/ssr", () => ({
  createServerClient: (_url: string, _key: string, options: { cookies: CookieAdapter }) => {
    lastCookies = options.cookies;
    return { auth: { getClaims } };
  },
}));

const { updateSession } = await import("./proxy");
const { AUTH_TIMEOUT_MS } = await import("@/lib/resilience/timeout");

function request(path: string) {
  return new NextRequest(new URL(path, "http://localhost:3000"));
}

describe("updateSession", () => {
  beforeEach(() => {
    vi.stubEnv("NEXT_PUBLIC_SUPABASE_URL", "https://abcd.supabase.co");
    vi.stubEnv("NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY", "sb_publishable_0123456789abcdef");
    getClaims.mockReset();
    lastCookies = undefined;
  });

  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it("redirects an anonymous visitor of a protected page to login", async () => {
    getClaims.mockResolvedValue({ data: null, error: null });
    const response = await updateSession(request("/dashboard?tab=1"));
    expect(response.status).toBe(307);
    expect(response.headers.get("location")).toBe(
      "http://localhost:3000/login?next=%2Fdashboard%3Ftab%3D1",
    );
  });

  it("lets a verified user reach a protected page", async () => {
    getClaims.mockResolvedValue({ data: { claims: { sub: "user-1" } }, error: null });
    const response = await updateSession(request("/dashboard"));
    expect(response.headers.get("location")).toBeNull();
  });

  it("sends a signed-in user from the login page to the dashboard", async () => {
    getClaims.mockResolvedValue({ data: { claims: { sub: "user-1" } }, error: null });
    const response = await updateSession(request("/login"));
    expect(response.headers.get("location")).toBe("http://localhost:3000/dashboard");
  });

  it("treats a failing auth server as anonymous (fail closed) and logs the cause", async () => {
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
    getClaims.mockRejectedValue(new TypeError("network down"));
    const response = await updateSession(request("/dashboard"));
    expect(response.headers.get("location")).toMatch(/\/login\?next=/);
    expect(JSON.parse(String(warn.mock.calls[0][0]))).toMatchObject({
      event: "auth.proxy_check_failed",
      code: "TypeError",
    });
    warn.mockRestore();
  });

  it("treats a hung auth server as anonymous once the deadline has passed", async () => {
    vi.useFakeTimers();
    try {
      getClaims.mockReturnValue(new Promise(() => {}));
      const pending = updateSession(request("/dashboard"));
      await vi.advanceTimersByTimeAsync(AUTH_TIMEOUT_MS);
      const response = await pending;
      expect(response.headers.get("location")).toMatch(/\/login\?next=/);
    } finally {
      vi.useRealTimers();
    }
  });

  it("fails closed when Supabase is not configured", async () => {
    vi.stubEnv("NEXT_PUBLIC_SUPABASE_URL", "");
    const response = await updateSession(request("/dashboard"));
    expect(getClaims).not.toHaveBeenCalled();
    expect(response.headers.get("location")).toMatch(/\/login\?next=/);
  });

  it("keeps public pages reachable without configuration", async () => {
    vi.stubEnv("NEXT_PUBLIC_SUPABASE_URL", "");
    const response = await updateSession(request("/"));
    expect(response.headers.get("location")).toBeNull();
  });

  it("forwards refreshed session cookies and no-cache headers, even on redirect", async () => {
    getClaims.mockImplementation(async () => {
      lastCookies?.setAll([{ name: "sb-token", value: "fresh", options: { httpOnly: true } }], {
        "Cache-Control": "private, no-store",
      });
      return { data: { claims: { sub: "user-1" } }, error: null };
    });

    const passThrough = await updateSession(request("/dashboard"));
    expect(passThrough.cookies.get("sb-token")?.value).toBe("fresh");
    expect(passThrough.headers.get("cache-control")).toBe("private, no-store");

    const redirected = await updateSession(request("/login"));
    expect(redirected.cookies.get("sb-token")?.value).toBe("fresh");
  });

  it("reads request cookies through the adapter", async () => {
    getClaims.mockResolvedValue({ data: null, error: null });
    const req = request("/");
    req.cookies.set("sb-token", "abc");
    await updateSession(req);
    expect(lastCookies?.getAll()).toEqual([{ name: "sb-token", value: "abc" }]);
  });
});
