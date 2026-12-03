"use client";

import { useSearchParams } from "next/navigation";
import { useActionState, useEffect, useRef, useState } from "react";
import { SubmitButton } from "@/components/ui/submit-button";
import { TextField } from "@/components/ui/text-field";
import { initialSignInState } from "@/lib/auth/sign-in";
import { signIn } from "./actions";

export function LoginForm() {
  const searchParams = useSearchParams();
  const [state, formAction] = useActionState(signIn, initialSignInState);
  const [showPassword, setShowPassword] = useState(false);
  const emailRef = useRef<HTMLInputElement>(null);
  const passwordRef = useRef<HTMLInputElement>(null);

  const fieldErrors = state.status === "error" ? state.fieldErrors : undefined;
  const emailError = fieldErrors?.email?.[0];
  const passwordError = fieldErrors?.password?.[0];

  // After a failed submission, move focus to the first field that needs attention.
  useEffect(() => {
    if (state.status !== "error") return;
    if (emailError) emailRef.current?.focus();
    else passwordRef.current?.focus();
  }, [state, emailError]);

  return (
    <form action={formAction} noValidate className="flex flex-col gap-6">
      <input type="hidden" name="next" value={searchParams.get("next") ?? ""} />

      {state.status === "error" ? (
        <p role="alert" className="border-l-4 border-stop bg-surface px-4 py-3 text-base font-medium text-foreground">
          {state.message}
        </p>
      ) : null}

      <TextField
        ref={emailRef}
        id="email"
        name="email"
        type="email"
        label="Adresse e-mail"
        autoComplete="email"
        inputMode="email"
        required
        defaultValue={state.status === "error" ? state.email : undefined}
        error={emailError}
      />

      <TextField
        ref={passwordRef}
        id="password"
        name="password"
        type={showPassword ? "text" : "password"}
        label="Mot de passe"
        autoComplete="current-password"
        required
        error={passwordError}
        trailing={
          <button
            type="button"
            onClick={() => setShowPassword((visible) => !visible)}
            aria-pressed={showPassword}
            aria-controls="password"
            className="min-h-12 shrink-0 cursor-pointer px-4 text-sm font-semibold text-brand hover:underline"
          >
            {showPassword ? "Masquer" : "Afficher"}
          </button>
        }
      />

      <SubmitButton pendingLabel="Connexion…" className="w-full">
        Se connecter
      </SubmitButton>
    </form>
  );
}
