"use server";

import { redirect } from "next/navigation";
import { LOGIN_PATH } from "@/lib/auth/routes";
import { performSignIn, type SignInState } from "@/lib/auth/sign-in";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export async function signIn(_previous: SignInState, formData: FormData): Promise<SignInState> {
  const outcome = await performSignIn(formData, createSupabaseServerClient);
  if (!outcome.ok) return outcome.state;
  redirect(outcome.redirectTo);
}

export async function signOut(): Promise<void> {
  const supabase = await createSupabaseServerClient();
  // "local" clears this browser's session cookies even if the auth server is unreachable.
  await supabase.auth.signOut({ scope: "local" });
  redirect(LOGIN_PATH);
}
