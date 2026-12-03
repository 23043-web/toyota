import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

type CookieAdapter = {
  getAll: () => unknown;
  setAll: (cookies: { name: string; value: string; options?: Record<string, unknown> }[]) => void;
};
const created: { url: string; key: string; cookies: CookieAdapter }[] = [];
const cookieStore = { getAll: vi.fn(() => [{ name: "a", value: "1" }]), set: vi.fn() };

vi.mock("@supabase/ssr", () => ({
  createServerClient: (url: string, key: string, options: { cookies: CookieAdapter }) => {
    created.push({ url, key, cookies: options.cookies });
    return { auth: {} };
  },
}));
vi.mock("next/headers", () => ({ cookies: async () => cookieStore }));

const { createSupabaseServerClient } = await import("./server");

describe("createSupabaseServerClient", () => {
  beforeEach(() => {
    created.length = 0;
    cookieStore.set.mockReset();
    vi.stubEnv("NEXT_PUBLIC_SUPABASE_URL", "https://abcd.supabase.co");
    vi.stubEnv("NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY", "sb_publishable_0123456789abcdef");
  });

  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it("uses the validated public URL and publishable key", async () => {
    await createSupabaseServerClient();
    expect(created[0].url).toBe("https://abcd.supabase.co");
    expect(created[0].key).toBe("sb_publishable_0123456789abcdef");
    expect(created[0].cookies.getAll()).toEqual([{ name: "a", value: "1" }]);
  });

  it("writes refreshed cookies to the request cookie store", async () => {
    await createSupabaseServerClient();
    created[0].cookies.setAll([{ name: "sb", value: "v", options: { path: "/" } }]);
    expect(cookieStore.set).toHaveBeenCalledWith("sb", "v", { path: "/" });
  });

  it("ignores cookie writes rejected in Server Components", async () => {
    cookieStore.set.mockImplementation(() => {
      throw new Error("Cookies can only be modified in a Server Action or Route Handler");
    });
    await createSupabaseServerClient();
    expect(() => created[0].cookies.setAll([{ name: "sb", value: "v" }])).not.toThrow();
  });

  it("refuses to start without configuration", async () => {
    vi.stubEnv("NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY", "");
    await expect(createSupabaseServerClient()).rejects.toThrow(/PUBLISHABLE_KEY/);
  });
});
