import { z } from "zod";

const EMAIL_REQUIRED = "Saisissez votre adresse e-mail.";
const PASSWORD_REQUIRED = "Saisissez votre mot de passe.";

export const signInSchema = z.object({
  email: z
    .string({ error: EMAIL_REQUIRED })
    .trim()
    .min(1, { error: EMAIL_REQUIRED })
    .pipe(z.email({ error: "Saisissez une adresse e-mail valide, par exemple nom@entreprise.fr." })),
  password: z
    .string({ error: PASSWORD_REQUIRED })
    .min(1, { error: PASSWORD_REQUIRED })
    .max(128, { error: "Le mot de passe ne doit pas dépasser 128 caractères." }),
});

export type SignInInput = z.infer<typeof signInSchema>;
export type SignInFieldErrors = Partial<Record<keyof SignInInput, string[]>>;

export function readSignInForm(formData: FormData) {
  return signInSchema.safeParse({
    email: formData.get("email") ?? undefined,
    password: formData.get("password") ?? undefined,
  });
}
