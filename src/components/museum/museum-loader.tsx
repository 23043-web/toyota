"use client";

import dynamic from "next/dynamic";

function MuseumLoading() {
  return (
    <main id="contenu" className="grid min-h-dvh place-items-center bg-[#eff3f8] px-6 py-24 text-center">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[hsl(var(--blue-deep))]">
          Nuit de l’Info 2026 · 2006—2046
        </p>
        <h1 className="font-display mx-auto mt-5 max-w-4xl text-balance text-5xl font-medium leading-tight text-[hsl(var(--ink))] md:text-7xl">
          Le Musée des <em className="font-serif text-accent">Réussites</em> de l’Humanité
        </h1>
        <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-[hsl(var(--body))]">
          Les portes du musée s’ouvrent… Le parcours éditorial reste disponible sans WebGL et avec mouvement réduit.
        </p>
      </div>
    </main>
  );
}

const MuseumApp = dynamic(() => import("./museum-app"), {
  ssr: false,
  loading: MuseumLoading,
});

export function MuseumLoader() {
  return <MuseumApp />;
}
