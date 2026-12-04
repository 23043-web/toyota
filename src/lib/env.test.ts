import { afterEach, describe, expect, it, vi } from "vitest";
import { EnvConfigError, getPublicEnv, parsePublicEnv } from "./env";

const valid = {
  NEXT_PUBLIC_SUPABASE_URL: "https://abcd.supabase.co",
  NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY: "sb_publishable_0123456789abcdef",
};

describe("parsePublicEnv", () => {
  it("accepts a valid configuration", () => {
    expect(parsePublicEnv(valid)).toEqual({ ...valid, NEXT_PUBLIC_APP_URL: undefined });
  });

  it.each(["", "   ", "\n"])("treats the blank app URL %j as absent", (appUrl) => {
    expect(parsePublicEnv({ ...valid, NEXT_PUBLIC_APP_URL: appUrl }).NEXT_PUBLIC_APP_URL).toBeUndefined();
  });

  it("rejects a missing Supabase URL with a readable message", () => {
    expect(() => parsePublicEnv({ ...valid, NEXT_PUBLIC_SUPABASE_URL: undefined })).toThrow(
      /NEXT_PUBLIC_SUPABASE_URL/,
    );
  });

  it("rejects non-http protocols", () => {
    expect(() =>
      parsePublicEnv({ ...valid, NEXT_PUBLIC_SUPABASE_URL: "javascript:alert(1)" }),
    ).toThrow(EnvConfigError);
  });

  it("accepts a plain http URL, as used by a local Supabase stack", () => {
    const env = parsePublicEnv({ ...valid, NEXT_PUBLIC_SUPABASE_URL: "http://127.0.0.1:54321" });
    expect(env.NEXT_PUBLIC_SUPABASE_URL).toBe("http://127.0.0.1:54321");
  });

  it("strips spaces and a trailing newline pasted around the URL and the key", () => {
    const env = parsePublicEnv({
      NEXT_PUBLIC_SUPABASE_URL: "  https://abcd.supabase.co\n",
      NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY: `  ${valid.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY} `,
    });
    expect(env).toEqual({ ...valid, NEXT_PUBLIC_APP_URL: undefined });
  });

  it.each(["https://ab cd.supabase.co", "ftp://abcd.supabase.co", "abcd.supabase.co"])(
    "rejects the malformed Supabase URL %s",
    (url) => {
      expect(() => parsePublicEnv({ ...valid, NEXT_PUBLIC_SUPABASE_URL: url })).toThrow(
        /NEXT_PUBLIC_SUPABASE_URL/,
      );
    },
  );

  it("accepts the project origin with a trailing slash", () => {
    const env = parsePublicEnv({ ...valid, NEXT_PUBLIC_SUPABASE_URL: "https://abcd.supabase.co/" });
    expect(env.NEXT_PUBLIC_SUPABASE_URL).toBe("https://abcd.supabase.co/");
  });

  // supabase-js resolves "rest/v1" against this URL: a path would give ".../rest/v1/rest/v1".
  it.each([
    "https://abcd.supabase.co/rest/v1",
    "https://abcd.supabase.co?apikey=1",
    "https://abcd.supabase.co/#top",
  ])("rejects %s because the Supabase URL must be the project origin only", (url) => {
    expect(() => parsePublicEnv({ ...valid, NEXT_PUBLIC_SUPABASE_URL: url })).toThrow(
      /NEXT_PUBLIC_SUPABASE_URL: .*without a path/,
    );
  });

  it("accepts a key of exactly 20 characters and rejects 19", () => {
    const withKey = (key: string) => () =>
      parsePublicEnv({ ...valid, NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY: key });
    expect(withKey("k".repeat(20))).not.toThrow();
    expect(withKey("k".repeat(19))).toThrow(/NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY/);
  });

  it("counts the key length after trimming, so a blank key is rejected", () => {
    expect(() =>
      parsePublicEnv({ ...valid, NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY: " ".repeat(25) }),
    ).toThrow(/NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY/);
  });

  it("keeps the path of an app URL served under a sub-folder", () => {
    const env = parsePublicEnv({ ...valid, NEXT_PUBLIC_APP_URL: "https://kaizen.example.fr/app" });
    expect(env.NEXT_PUBLIC_APP_URL).toBe("https://kaizen.example.fr/app");
  });

  it("rejects a key that is too short and reports every issue", () => {
    try {
      parsePublicEnv({ NEXT_PUBLIC_SUPABASE_URL: "nope", NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY: "x" });
      expect.unreachable();
    } catch (error) {
      expect(error).toBeInstanceOf(EnvConfigError);
      expect((error as EnvConfigError).issues).toHaveLength(2);
    }
  });
});

describe("getPublicEnv", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it("reads values from process.env", () => {
    vi.stubEnv("NEXT_PUBLIC_SUPABASE_URL", valid.NEXT_PUBLIC_SUPABASE_URL);
    vi.stubEnv("NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY", valid.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY);
    vi.stubEnv("NEXT_PUBLIC_APP_URL", "http://localhost:3000");
    expect(getPublicEnv().NEXT_PUBLIC_APP_URL).toBe("http://localhost:3000");
  });
});
