/** Minimal shape of a Supabase Auth error that the UI needs. */
export type AuthErrorLike = { code?: string; status?: number; message?: string };

const RATE_LIMITED = "Trop de tentatives. Réessayez dans quelques minutes.";

const MESSAGES_BY_CODE: Record<string, string> = {
  invalid_credentials: "Adresse e-mail ou mot de passe incorrect.",
  email_not_confirmed: "Confirmez votre adresse e-mail avant de vous connecter.",
  user_banned: "Ce compte est suspendu. Contactez un administrateur.",
  over_request_rate_limit: RATE_LIMITED,
};

/**
 * Turns an authentication failure into a French message that says what happened
 * and what to do next. Never echoes raw server messages to the user.
 */
export function authErrorMessage(error: AuthErrorLike): string {
  // Own keys only: a code such as "toString" must not resolve to Object.prototype members.
  const known =
    error.code && Object.hasOwn(MESSAGES_BY_CODE, error.code) ? MESSAGES_BY_CODE[error.code] : undefined;
  if (known) return known;
  if (error.status === 429) return RATE_LIMITED;
  return "Connexion impossible pour le moment. Vérifiez votre réseau puis réessayez.";
}

export const AUTH_UNAVAILABLE_MESSAGE =
  "Le service de connexion n’est pas disponible. Réessayez plus tard ou contactez un administrateur.";
