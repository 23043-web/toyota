import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { AppHeader } from "@/components/layout/app-header";
import { getCurrentUser } from "@/lib/auth/session";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { signOut } from "../login/actions";

export const metadata: Metadata = { title: "Tableau de bord" };

function HeaderSkeleton() {
  return <div aria-hidden="true" className="h-[68px] border-b-2 border-machine-900 bg-machine-900" />;
}

/** Defense in depth: the proxy already guards this route, the page re-checks the session. */
async function SignedInHeader() {
  const user = await getCurrentUser(createSupabaseServerClient);
  if (!user) redirect("/login?next=%2Fdashboard");
  return <AppHeader email={user.email} signOutAction={signOut} />;
}

export default function DashboardPage() {
  return (
    <>
      <Suspense fallback={<HeaderSkeleton />}>
        <SignedInHeader />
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
