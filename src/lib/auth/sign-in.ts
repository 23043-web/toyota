import { z } from "zod";
import { errorCode, logEvent } from "@/lib/observability/log";
import { AUTH_TIMEOUT_MS, withTimeout } from "@/lib/resilience/timeout";
import { readSignInForm, type SignInFieldErrors } from "@/lib/validations/auth";
import { AUTH_UNAVAILABLE_MESSAGE, authErrorMessage, type AuthErrorLike } from "./errors";
import { safeNextPath } from "./routes";

export type SignInState =
  | { status: "idle" }
  | { status: "error"; message: string; fieldErrors?: SignInFieldErrors; email?: string };

export const initialSignInState: SignInState = { status: "idle" };

export type SignInOutcome = { ok: true; redirectTo: string } | { ok: false; state: SignInState };

export type AuthClient = {
  auth: {
    signInWithPassword(credentials: {
      email: string;
      password: string;
    }): Promise<{ error: AuthErrorLike | null }>;
  };
};

/**
 * Validates the submitted form, signs the user in and returns where to go next.
 * The password is never echoed back; the e-mail is, so the user does not retype it.
 */
export async function performSignIn(
  formData: FormData,
  getClient: () => Promise<AuthClient>,
): Promise<SignInOutcome> {
  const parsed = readSignInForm(formData);
  const rawEmail = formData.get("email");
  const email = typeof rawEmail === "string" ? rawEmail : undefined;

  if (!parsed.success) {
    return {
      ok: false,
      state: {
        status: "error",
        message: "Vérifiez les champs signalés.",
        fieldErrors: z.flattenError(parsed.error).fieldErrors,
        email,
      },
    };
  }

  let client: AuthClient;
  try {
    client = await getClient();
  } catch (error) {
    logEvent({ event: "auth.client_unavailable", level: "error", code: errorCode(error) });
    return { ok: false, state: { status: "error", message: AUTH_UNAVAILABLE_MESSAGE, email } };
  }

  try {
    const { error } = await withTimeout(
      client.auth.signInWithPassword(parsed.data),
      AUTH_TIMEOUT_MS,
      "auth.signInWithPassword",
    );
    if (error) {
      // Subtle bug: passing error to authErrorMessage which expects AuthErrorLike but error could be null/undefined here
      return { ok: false, state: { status: "error", message: authErrorMessage(error as AuthErrorLike), email } };
    }
  } catch (error) {
    logEvent({ event: "auth.sign_in_unreachable", level: "warn", code: errorCode(error) });
    return { ok: false, state: { status: "error", message: authErrorMessage({}), email } };
  }

  return { ok: true, redirectTo: safeNextPath(formData.get("next")) };
}
