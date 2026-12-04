import { z } from "zod";

/**
 * Public (browser-safe) environment variables.
 * Only NEXT_PUBLIC_* values may live here: never put a secret in this schema.
 */
/** supabase-js resolves "rest/v1", "auth/v1"... against this URL, so it must be a bare origin. */
function isBareOrigin(value: string): boolean {
  const url = URL.parse(value);
  // Zod still runs this refinement after z.url() fails: leave malformed URLs to that issue.
  if (!url) return true;
  return url.pathname === "/" && url.search === "" && url.hash === "";
}

export const publicEnvSchema = z.object({
  NEXT_PUBLIC_SUPABASE_URL: z.url({ protocol: /^https?$/ }).refine(isBareOrigin, {
    error: "Use the project origin without a path, query or hash, e.g. https://abcd.supabase.co",
  }),
  NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY: z.string().trim().min(20),
  NEXT_PUBLIC_APP_URL: z.url({ protocol: /^https?$/ }).optional(),
});

export type PublicEnv = z.infer<typeof publicEnvSchema>;

export class EnvConfigError extends Error {
  constructor(public readonly issues: string[]) {
    super(`Invalid environment configuration: ${issues.join("; ")}`);
    this.name = "EnvConfigError";
  }
}

type RawEnv = Record<string, string | undefined>;

export function parsePublicEnv(raw: RawEnv): PublicEnv {
  const result = publicEnvSchema.safeParse({
    NEXT_PUBLIC_SUPABASE_URL: raw.NEXT_PUBLIC_SUPABASE_URL,
    NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY: raw.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY,
    NEXT_PUBLIC_APP_URL: raw.NEXT_PUBLIC_APP_URL?.trim() || undefined,
  });

  if (!result.success) {
    throw new EnvConfigError(
      result.error.issues.map((issue) => `${issue.path.join(".")}: ${issue.message}`),
    );
  }
  return result.data;
}

/**
 * Next.js inlines NEXT_PUBLIC_* only when accessed statically,
 * so each variable is referenced explicitly here.
 */
export function getPublicEnv(): PublicEnv {
  return parsePublicEnv({
    NEXT_PUBLIC_SUPABASE_URL: process.env.NEXT_PUBLIC_SUPABASE_URL,
    NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY: process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY,
    NEXT_PUBLIC_APP_URL: process.env.NEXT_PUBLIC_APP_URL,
  });
}
