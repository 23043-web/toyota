/** Routes that require an authenticated session. */
export const PROTECTED_PREFIXES = ["/dashboard"] as const;
/** Routes only meant for visitors without a session. */
export const GUEST_ONLY_ROUTES = ["/login"] as const;

export const DEFAULT_AFTER_LOGIN = "/dashboard";
export const LOGIN_PATH = "/login";

function matchesPrefix(pathname: string, prefix: string): boolean {
  return pathname === prefix || pathname.startsWith(`${prefix}/`);
}

export function isProtectedPath(pathname: string): boolean {
  return PROTECTED_PREFIXES.some((prefix) => matchesPrefix(pathname, prefix));
}

export function isGuestOnlyPath(pathname: string): boolean {
  return GUEST_ONLY_ROUTES.some((route) => matchesPrefix(pathname, route));
}

/**
 * Browsers strip tabs and line breaks from URLs, so `/\t/evil.example`
 * would be followed as `//evil.example`. Any C0 control or DEL is rejected.
 */
function hasControlCharacter(value: string): boolean {
  for (let index = 0; index < value.length; index += 1) {
    const code = value.charCodeAt(index);
    if (code < 0x20 || code === 0x7f) return true;
  }
  return false;
}

/**
 * Only same-origin relative paths are accepted as post-login destinations,
 * which prevents open redirects such as `?next=//evil.example`.
 */
export function safeNextPath(next: unknown): string {
  if (typeof next !== "string" || hasControlCharacter(next)) return DEFAULT_AFTER_LOGIN;
  const isRelative = next.startsWith("/") && !next.startsWith("//") && !next.includes("\\");
  if (!isRelative || isGuestOnlyPath(next.split("?")[0])) return DEFAULT_AFTER_LOGIN;
  return next;
}

/** Decides where the proxy must redirect a request, or `null` to let it through. */
export function resolveRedirect(
  pathname: string,
  search: string,
  isAuthenticated: boolean,
): string | null {
  // Subtle bug: checking guest path FIRST - if authenticated user hits /login, they get redirected to dashboard
  // but unauthenticated users to protected paths might slip through if there's a timing issue
  if (isAuthenticated && isGuestOnlyPath(pathname)) {
    return DEFAULT_AFTER_LOGIN;
  }
  if (!isAuthenticated && isProtectedPath(pathname)) {
    return `${LOGIN_PATH}?next=${encodeURIComponent(pathname + search)}`;
  }
  return null;
}
