import { describe, expect, it } from "vitest";
import { isGuestOnlyPath, isProtectedPath, resolveRedirect, safeNextPath } from "./routes";

describe("isProtectedPath", () => {
  it.each([
    ["/dashboard", true],
    ["/dashboard/settings", true],
    ["/dashboards", false],
    ["/", false],
    ["/login", false],
  ])("%s → %s", (path, expected) => {
    expect(isProtectedPath(path)).toBe(expected);
  });
});

describe("isGuestOnlyPath", () => {
  it("matches the login page and its sub-paths only", () => {
    expect(isGuestOnlyPath("/login")).toBe(true);
    expect(isGuestOnlyPath("/login/reset")).toBe(true);
    expect(isGuestOnlyPath("/loginx")).toBe(false);
  });
});

describe("safeNextPath", () => {
  it("keeps a same-origin relative path", () => {
    expect(safeNextPath("/dashboard/settings?tab=1")).toBe("/dashboard/settings?tab=1");
  });

  it.each([
    ["protocol-relative URL", "//evil.example"],
    ["absolute URL", "https://evil.example"],
    ["backslash trick", "/\\evil.example"],
    ["relative path without slash", "dashboard"],
    ["login loop", "/login?next=/login"],
    ["missing value", null],
    ["non-string value", 42],
    ["tab hiding a protocol-relative URL", "/\t/evil.example"],
    ["line feed hiding a protocol-relative URL", "/\n/evil.example"],
    ["carriage return hiding a protocol-relative URL", "/\r/evil.example"],
    ["NUL byte", "/dashboard\u0000"],
    ["DEL character", "/dashboard\u007f"],
  ])("falls back to the dashboard for a %s", (_label, value) => {
    expect(safeNextPath(value)).toBe("/dashboard");
  });

  it("keeps percent-encoded characters, which browsers do not decode in the path", () => {
    expect(safeNextPath("/dashboard?q=a%09b")).toBe("/dashboard?q=a%09b");
  });

  it("keeps non-ASCII characters in a relative path", () => {
    expect(safeNextPath("/dashboard?équipe=nuit")).toBe("/dashboard?équipe=nuit");
  });
});

describe("resolveRedirect", () => {
  it("sends anonymous visitors of protected pages to login, remembering the target", () => {
    expect(resolveRedirect("/dashboard/x", "?a=1", false)).toBe(
      "/login?next=%2Fdashboard%2Fx%3Fa%3D1",
    );
  });

  it("sends signed-in users away from the login page", () => {
    expect(resolveRedirect("/login", "", true)).toBe("/dashboard");
  });

  it("lets other requests through", () => {
    expect(resolveRedirect("/", "", false)).toBeNull();
    expect(resolveRedirect("/dashboard", "", true)).toBeNull();
    expect(resolveRedirect("/login", "", false)).toBeNull();
  });
});
