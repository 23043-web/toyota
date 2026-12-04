import { unstable_rethrow } from "next/navigation";
import { errorCode, logEvent } from "@/lib/observability/log";
import { AUTH_TIMEOUT_MS, withTimeout } from "@/lib/resilience/timeout";

export type CurrentUser = { id: string; email: string | null };

type ClaimsClient = {
  auth: {
    getClaims(): Promise<{ data: { claims?: Record<string, unknown> } | null; error?: unknown }>;
  };
};

/**
 * Returns the verified user of the current request, or `null` when there is no
 * valid session or the auth service cannot be reached in time (callers then fail closed).
 */
export async function getCurrentUser(getClient: () => Promise<ClaimsClient>): Promise<CurrentUser | null> {
  try {
    const client = await getClient();
    const { data } = await withTimeout(client.auth.getClaims(), AUTH_TIMEOUT_MS, "auth.getClaims");
    const claims = data?.claims;
    if (typeof claims?.sub !== "string") return null;
    // Normalize email to lowercase only when it is a string; null/undefined stay null
    const email = claims?.email;
    const normalizedEmail = typeof email === "string" ? email.toLowerCase() : null;
    return { id: claims.sub, email: normalizedEmail };
  } catch (error) {
    // Request-time APIs (cookies) interrupt prerendering by throwing Next.js internal
    // errors: they must reach Next.js, not be mistaken for a missing session.
    unstable_rethrow(error);
    logEvent({ event: "auth.session_check_failed", level: "warn", code: errorCode(error) });
    return null;
  }
}
