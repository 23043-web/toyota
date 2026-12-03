// @vitest-environment node
import { NextRequest } from "next/server";
import { describe, expect, it, vi } from "vitest";

const updateSession = vi.fn();
vi.mock("@/lib/supabase/proxy", () => ({ updateSession }));

const { config, proxy } = await import("./proxy");

/** Next.js anchors matcher sources on the whole pathname. */
const matcher = new RegExp(`^${config.matcher[0]}$`);

describe("proxy", () => {
  it("delegates every matched request to the Supabase session refresh", async () => {
    const response = new Response(null, { status: 204 });
    updateSession.mockResolvedValueOnce(response);
    const request = new NextRequest(new URL("/dashboard", "http://localhost:3000"));

    await expect(proxy(request)).resolves.toBe(response);
    expect(updateSession).toHaveBeenCalledWith(request);
  });
});

describe("proxy matcher", () => {
  it.each(["/", "/login", "/dashboard", "/dashboard/settings", "/api/health"])(
    "runs on application route %s",
    (path) => {
      expect(matcher.test(path)).toBe(true);
    },
  );

  it.each([
    "/_next/static/chunks/main.js",
    "/_next/image",
    "/favicon.ico",
    "/logo.svg",
    "/images/factory.png",
    "/photo.jpeg",
    "/banner.webp",
  ])("skips static asset %s", (path) => {
    expect(matcher.test(path)).toBe(false);
  });
});
