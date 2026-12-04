import type { Metadata } from "next";
import { Suspense } from "react";
import { SignedInHeader, SignedInHeaderSkeleton } from "@/components/layout/signed-in-header";
import { signOut } from "../login/actions";

export const metadata: Metadata = { title: "Tableau de bord" };

export default function DashboardPage() {
  return (
    <>
      <Suspense fallback={<SignedInHeaderSkeleton />}>
        <SignedInHeader returnTo="/dashboard" signOutAction={signOut} />
      </Suspense>
      <main id="contenu" className="mx-auto w-full max-w-6xl flex-1 px-4 py-10 sm:px-8">
        <h1 className="type-signage text-6xl text-brand">Tableau de bord</h1>
        <section className="mt-8 max-w-xl border-l-4 border-warn bg-surface p-6">
          <h2 className="text-xl font-semibold text-foreground">Votre espace est prêt</h2>
          <p className="mt-2 text-base leading-relaxed text-muted">
            Les données de votre équipe s’afficheront ici dès qu’elles seront enregistrées.
          </p>
        </section>
      </main>
    </>
  );
}
