import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth/session";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { AppHeader } from "./app-header";

type SignedInHeaderProps = {
  /** Path of the protected page, so the user comes back to it after signing in. */
  returnTo: string;
  /** Server Action that ends the session. */
  signOutAction: () => Promise<void>;
};

/** Defense in depth: the proxy already guards protected routes, this re-checks the session. */
export async function SignedInHeader({ returnTo, signOutAction }: Readonly<SignedInHeaderProps>) {
  const user = await getCurrentUser(createSupabaseServerClient);
  if (!user) redirect(`/login?next=${encodeURIComponent(returnTo)}`);
  return <AppHeader email={user.email} signOutAction={signOutAction} />;
}

export function SignedInHeaderSkeleton() {
  return <div aria-hidden="true" className="h-17 border-b-2 border-machine-900 bg-machine-900" />;
}
