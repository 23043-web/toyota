export type CurrentUser = { id: string; email: string | null };

type ClaimsClient = {
  auth: {
    getClaims(): Promise<{ data: { claims?: Record<string, unknown> } | null; error?: unknown }>;
  };
};

/**
 * Returns the verified user of the current request, or `null` when there is no
 * valid session or the auth service cannot be reached (callers then fail closed).
 */
export async function getCurrentUser(getClient: () => Promise<ClaimsClient>): Promise<CurrentUser | null> {
  try {
    const client = await getClient();
    const { data } = await client.auth.getClaims();
    const claims = data?.claims;
    if (typeof claims?.sub !== "string") return null;
    return { id: claims.sub, email: typeof claims.email === "string" ? claims.email : null };
  } catch {
    return null;
  }
}
