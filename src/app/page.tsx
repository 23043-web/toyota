import { AndonLamps } from "@/components/brand/andon-lamps";
import { ButtonLink } from "@/components/ui/button-link";

export default function Home() {
  return (
    <main id="contenu" className="mx-auto flex w-full max-w-6xl flex-1 flex-col px-4 py-10 sm:px-8 sm:py-16">
      <div className="grid flex-1 items-center gap-10 md:grid-cols-[1fr_auto]">
        <section aria-labelledby="titre" className="max-w-2xl">
          <h1 id="titre" className="type-signage text-[clamp(4rem,14vw,10rem)] text-brand">
            KaizenFlow
          </h1>
          <div className="hazard-tape mt-6 h-3 w-40" aria-hidden="true" />
          <p className="mt-6 text-xl leading-relaxed text-foreground">
            Quand un problème apparaît, on arrête la ligne, on le signale et on le corrige.
            KaizenFlow rend ce réflexe visible pour toute l’équipe.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href="/login">Se connecter</ButtonLink>
          </div>
        </section>
        <AndonLamps animated size="lg" className="w-56 self-center justify-self-start md:justify-self-end" />
      </div>
    </main>
  );
}
