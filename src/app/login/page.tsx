import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { AndonLamps } from "@/components/brand/andon-lamps";
import { LoginForm } from "./login-form";

export const metadata: Metadata = { title: "Connexion" };

export function LoginFormSkeleton() {
  return (
    <div aria-hidden="true" className="flex flex-col gap-6">
      {[0, 1].map((key) => (
        <div key={key}>
          <div className="h-5 w-32 rounded-sm bg-line" />
          <div className="mt-2 h-12 rounded-sm bg-line/60" />
        </div>
      ))}
      <div className="h-12 rounded-sm bg-line" />
    </div>
  );
}

export default function LoginPage() {
  return (
    <main id="contenu" className="flex flex-1 items-center justify-center px-4 py-10 sm:px-8">
      <div className="grid w-full max-w-4xl overflow-hidden rounded-sm border-2 border-machine-900 bg-surface md:grid-cols-[2fr_3fr]">
        <section className="flex flex-col justify-between gap-8 bg-machine-900 p-6 text-machine-100 sm:p-8">
          <Link href="/" className="type-signage w-fit text-4xl text-[var(--machine-100)]">
            KaizenFlow
          </Link>
          <p className="max-w-xs text-lg leading-relaxed text-[var(--machine-200)]">
            Chaque problème signalé est une occasion d’améliorer la ligne.
          </p>
          <AndonLamps active="run" className="hidden w-36 border border-(--andon-off) md:flex" />
        </section>

        <section aria-labelledby="titre-connexion" className="p-6 sm:p-10">
          <h1 id="titre-connexion" className="type-signage text-5xl text-brand sm:text-6xl">
            Se connecter
          </h1>
          <p className="mt-3 text-base text-muted">Accédez à l’espace de votre équipe.</p>
          <div className="mt-8">
            <Suspense fallback={<LoginFormSkeleton />}>
              <LoginForm />
            </Suspense>
          </div>
        </section>
      </div>
    </main>
  );
}
