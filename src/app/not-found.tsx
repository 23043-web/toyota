import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/button-link";

export const metadata: Metadata = { title: "Page introuvable" };

export default function NotFound() {
  return (
    <main id="contenu" className="mx-auto flex w-full max-w-3xl flex-1 flex-col justify-center px-4 py-16 sm:px-8">
      <p className="type-signage text-7xl text-warn" aria-hidden="true">
        404
      </p>
      <div className="hazard-tape mt-4 h-3 w-32" aria-hidden="true" />
      <h1 className="mt-6 text-3xl font-semibold text-foreground">Cette page n’existe pas</h1>
      <p className="mt-3 max-w-xl text-lg leading-relaxed text-muted">
        L’adresse est peut-être mal saisie, ou la page a été déplacée. Revenez à l’accueil pour
        reprendre là où vous en étiez.
      </p>
      <div className="mt-8">
        <ButtonLink href="/">Retour à l’accueil</ButtonLink>
      </div>
    </main>
  );
}
