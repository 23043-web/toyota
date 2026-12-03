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

  it("treats an empty app URL as absent", () => {
    expect(parsePublicEnv({ ...valid, NEXT_PUBLIC_APP_URL: "" }).NEXT_PUBLIC_APP_URL).toBeUndefined();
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
