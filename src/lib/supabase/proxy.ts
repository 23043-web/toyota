import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import { resolveRedirect } from "@/lib/auth/routes";
import { getPublicEnv, type PublicEnv } from "@/lib/env";
import { errorCode, logEvent } from "@/lib/observability/log";
import { AUTH_TIMEOUT_MS, withTimeout } from "@/lib/resilience/timeout";

function readEnv(): PublicEnv | null {
  try {
    return getPublicEnv();
  } catch {
    return null;
  }
}

/**
 * Refreshes the Supabase session cookies and applies route guards.
 * Fails closed: without a valid configuration or a verified session,
 * protected routes redirect to the login page.
 */
export async function updateSession(request: NextRequest): Promise<NextResponse> {
  let response = NextResponse.next({ request });
  let isAuthenticated = false;
  const env = readEnv();

  if (env) {
    const supabase = createServerClient(
      env.NEXT_PUBLIC_SUPABASE_URL,
      env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY,
      {
        cookies: {
          getAll() {
            return request.cookies.getAll();
          },
          setAll(cookiesToSet, headers) {
            for (const { name, value } of cookiesToSet) request.cookies.set(name, value);
            response = NextResponse.next({ request });
            for (const { name, value, options } of cookiesToSet) {
              response.cookies.set(name, value, options);
            }
            for (const [key, value] of Object.entries(headers)) response.headers.set(key, value);
          },
        },
      },
    );

    try {
      // getClaims() verifies the JWT signature; never trust an unverified session cookie.
      // A hung Auth API must not block every page: past the deadline the visitor is anonymous.
      const { data } = await withTimeout(supabase.auth.getClaims(), AUTH_TIMEOUT_MS, "auth.getClaims");
      isAuthenticated = typeof data?.claims?.sub === "string";
    } catch (error) {
      logEvent({ event: "auth.proxy_check_failed", level: "warn", code: errorCode(error) });
      isAuthenticated = false;
    }
  }

  const { pathname, search } = request.nextUrl;
  const target = resolveRedirect(pathname, search, isAuthenticated);
  if (!target) return response;

  const redirect = NextResponse.redirect(new URL(target, request.url));
  for (const cookie of response.cookies.getAll()) redirect.cookies.set(cookie);
  return redirect;
}
