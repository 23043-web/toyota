import Link from "next/link";
import { SubmitButton } from "@/components/ui/submit-button";

type AppHeaderProps = {
  email: string | null;
  /** Server Action that ends the session. */
  signOutAction: () => Promise<void>;
};

export function AppHeader({ email, signOutAction }: AppHeaderProps) {
  return (
    <header className="border-b-2 border-machine-900 bg-machine-900 text-machine-100">
      <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-3 sm:px-8">
        <Link href="/dashboard" className="type-signage text-3xl text-machine-100">
          KaizenFlow
        </Link>
        <div className="flex flex-wrap items-center gap-4">
          <p className="text-sm text-machine-200">
            <span className="sr-only">Connecté en tant que </span>
            {email ?? "Compte sans adresse e-mail"}
          </p>
          <form action={signOutAction}>
            <SubmitButton
              pendingLabel="Déconnexion…"
              className="min-h-11 border-2 border-machine-200 bg-transparent px-4 text-sm hover:bg-machine-700"
            >
              Se déconnecter
            </SubmitButton>
          </form>
        </div>
      </div>
    </header>
  );
}
