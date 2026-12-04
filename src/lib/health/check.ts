import { parsePublicEnv } from "@/lib/env";
import { AUTH_TIMEOUT_MS, withTimeout } from "@/lib/resilience/timeout";

export type CheckStatus = "ok" | "fail" | "skipped";

export type HealthReport = {
  status: "ok" | "degraded";
  checks: { config: CheckStatus; auth: CheckStatus };
};

type Fetch = (input: string, init?: RequestInit) => Promise<Response>;

/**
 * Self-diagnostic: is the app configured, and can it reach the Supabase Auth API in time?
 * Returns only statuses, never configuration values or error messages.
 */
export async function runHealthCheck(
  rawEnv: Record<string, string | undefined>,
  fetchImpl: Fetch,
  timeoutMs: number = AUTH_TIMEOUT_MS,
): Promise<HealthReport> {
  let env;
  try {
    env = parsePublicEnv(rawEnv);
  } catch {
    return { status: "degraded", checks: { config: "fail", auth: "skipped" } };
  }

  let auth: CheckStatus = "fail";
  const controller = new AbortController();
  const abortTimer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const response = await withTimeout(
      fetchImpl(new URL("/auth/v1/health", env.NEXT_PUBLIC_SUPABASE_URL).toString(), {
        headers: { apikey: env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY },
        cache: "no-store",
        signal: controller.signal,
      }),
      timeoutMs,
      "auth.health",
    );
    auth = response.ok ? "ok" : "fail";
  } catch {
    auth = "fail";
  } finally {
    clearTimeout(abortTimer);
  }

  return { status: auth === "ok" ? "ok" : "degraded", checks: { config: "ok", auth } };
}
