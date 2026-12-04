"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import { BookOpen, ExternalLink, RotateCcw, Search, X } from "lucide-react";
import { ARCHIVES, ARCHIVE_ROOM_LABELS, type ArchiveExhibit } from "@/data/archives";
import { DEFAULT_ARCHIVE_FILTERS, filterArchives, parseArchiveEra, parseArchiveRoom, validateArchives } from "@/lib/archive-filters";

function EraBadge({ exhibit }: { exhibit: ArchiveExhibit }) {
  const documented = exhibit.era === "documente";
  return (
    <span className={`inline-flex items-center rounded-full px-2.5 py-1 text-[11px] font-semibold ${documented ? "bg-[#e2eee8] text-[#20573b]" : "bg-[#f5e8df] text-[#843d24]"}`}>
      {documented ? "Archive vérifiée" : "Fiction spéculative"}
    </span>
  );
}

function ArchiveDialog({ exhibit, onClose }: { exhibit: ArchiveExhibit | undefined; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (exhibit && !dialog.open) dialog.showModal();
    if (!exhibit && dialog.open) dialog.close();
  }, [exhibit]);

  return (
    <dialog
      ref={ref}
      aria-labelledby="archive-dialog-title"
      onClose={onClose}
      onClick={(event) => {
        if (event.target !== event.currentTarget) return;
        const bounds = event.currentTarget.getBoundingClientRect();
        const inside = event.clientX >= bounds.left && event.clientX <= bounds.right && event.clientY >= bounds.top && event.clientY <= bounds.bottom;
        if (!inside) event.currentTarget.close();
      }}
      className="m-auto max-h-[90dvh] w-[calc(100%-2rem)] max-w-3xl overflow-y-auto rounded-sm border border-[hsl(var(--border))] bg-[#f8fafc] p-0 text-[hsl(var(--body))] shadow-2xl backdrop:bg-[#101a2c]/65"
    >
      {exhibit && (
        <div className="relative p-6 md:p-10">
          <button type="button" onClick={() => ref.current?.close()} aria-label="Fermer le cartel" className="absolute right-4 top-4 z-10 grid size-11 place-items-center rounded-full border border-[hsl(var(--border))] bg-[#f8fafc] text-[hsl(var(--ink))] transition-colors hover:bg-[#e7edf4]">
            <X className="size-5" aria-hidden="true" />
          </button>
          <div className="flex flex-wrap items-center gap-3 pr-12">
            <span className="font-serif text-4xl text-[hsl(var(--blue-deep))]">{exhibit.year}</span>
            <EraBadge exhibit={exhibit} />
          </div>
          <p className="mt-5 text-xs font-semibold uppercase tracking-[0.18em] text-[hsl(var(--muted))]">{exhibit.eyebrow}</p>
          <h2 id="archive-dialog-title" className="font-display mt-2 max-w-xl text-3xl font-medium leading-tight md:text-5xl">{exhibit.title}</h2>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed">{exhibit.summary}</p>
          {exhibit.image && (
            <figure className="mt-7">
              <Image src={exhibit.image.src} alt={exhibit.image.alt} width={1280} height={960} className="max-h-[46dvh] w-full object-cover" />
              <figcaption className="mt-2 text-xs leading-relaxed text-[hsl(var(--muted))]">
                {exhibit.image.credit} · {exhibit.image.license} · <a href={exhibit.image.source} target="_blank" rel="noreferrer" className="underline underline-offset-2">Notice de l’image<span className="sr-only"> (nouvel onglet)</span></a>
              </figcaption>
            </figure>
          )}
          <div className="mt-8 grid gap-7 border-t border-[hsl(var(--border))] pt-7 md:grid-cols-2">
            <section>
              <h3 className="text-sm font-semibold uppercase tracking-[0.12em]">Ce qui s’est passé</h3>
              <p className="mt-3 leading-relaxed">{exhibit.story}</p>
            </section>
            <section>
              <h3 className="text-sm font-semibold uppercase tracking-[0.12em]">{exhibit.era === "documente" ? "Pourquoi cela reste" : "Le choix à écrire"}</h3>
              <p className="mt-3 leading-relaxed">{exhibit.legacy}</p>
            </section>
          </div>
          {exhibit.source && (
            <a href={exhibit.source.url} target="_blank" rel="noreferrer" className="mt-8 inline-flex min-h-11 items-center gap-2 rounded-full bg-[hsl(var(--blue))] px-5 py-2.5 text-sm font-semibold text-[#f0f5ff] transition-colors hover:bg-[hsl(var(--blue-hover))]">
              {exhibit.source.label}<ExternalLink className="size-4" aria-hidden="true" /><span className="sr-only"> (nouvel onglet)</span>
            </a>
          )}
        </div>
      )}
    </dialog>
  );
}

export function ArchiveCollection() {
  const [filters, setFilters] = useState(DEFAULT_ARCHIVE_FILTERS);
  const [selected, setSelected] = useState<ArchiveExhibit | undefined>();
  const visible = useMemo(() => filterArchives(ARCHIVES, filters), [filters]);
  const catalogueErrors = validateArchives(ARCHIVES);
  if (catalogueErrors.length > 0) throw new Error(catalogueErrors.join("\n"));

  return (
    <section id="archives" className="scroll-mt-24 border-y border-[hsl(var(--border))] bg-[#eef2f6] px-5 py-28 md:px-8 md:py-36" aria-labelledby="archives-title">
      <div className="mx-auto max-w-7xl">
        <header className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[hsl(var(--blue-deep))]">Le cabinet des preuves</p>
            <h2 id="archives-title" className="font-display mt-4 max-w-3xl text-4xl font-medium leading-tight md:text-6xl">Des réussites à <em className="font-serif text-accent">relire aux sources</em></h2>
          </div>
          <p className="max-w-xl text-base leading-relaxed text-[hsl(var(--muted))]">Chaque fait renvoie à une source primaire. Chaque futur est présenté comme une fiction spéculative — jamais comme une promesse déjà accomplie.</p>
        </header>

        <form className="mt-12 grid gap-4 border-y border-[hsl(var(--border))] py-6 md:grid-cols-[1fr_220px_220px_auto] md:items-end" onSubmit={(event) => event.preventDefault()} role="search">
          <label className="text-sm font-semibold text-[hsl(var(--ink))]">Rechercher dans les cartels
            <span className="relative mt-2 block"><Search className="pointer-events-none absolute left-3 top-3.5 size-4 text-[hsl(var(--muted))]" aria-hidden="true" /><input type="search" value={filters.query} onChange={(event) => setFilters({ ...filters, query: event.target.value })} placeholder="Webb, santé, coopération…" className="min-h-11 w-full rounded-sm border border-[hsl(var(--input))] bg-[#f8fafc] py-2.5 pl-10 pr-3 text-base font-normal outline-none transition-colors focus:border-[hsl(var(--blue))]" /></span>
          </label>
          <label className="text-sm font-semibold text-[hsl(var(--ink))]">Salle
            <select value={filters.room} onChange={(event) => setFilters({ ...filters, room: parseArchiveRoom(event.target.value) })} className="mt-2 min-h-11 w-full rounded-sm border border-[hsl(var(--input))] bg-[#f8fafc] px-3 py-2.5 text-base font-normal"><option value="toutes">Toutes les salles</option>{Object.entries(ARCHIVE_ROOM_LABELS).map(([value, label]) => <option key={value} value={value}>{label}</option>)}</select>
          </label>
          <label className="text-sm font-semibold text-[hsl(var(--ink))]">Nature
            <select value={filters.era} onChange={(event) => setFilters({ ...filters, era: parseArchiveEra(event.target.value) })} className="mt-2 min-h-11 w-full rounded-sm border border-[hsl(var(--input))] bg-[#f8fafc] px-3 py-2.5 text-base font-normal"><option value="toutes">Archives et fictions</option><option value="documente">Archives vérifiées</option><option value="projection">Fictions spéculatives</option></select>
          </label>
          <button type="button" onClick={() => setFilters(DEFAULT_ARCHIVE_FILTERS)} className="inline-flex min-h-11 items-center justify-center gap-2 rounded-sm border border-[hsl(var(--border))] px-4 py-2.5 text-sm font-semibold text-[hsl(var(--blue-deep))] transition-colors hover:bg-[#e2e9f1]"><RotateCcw className="size-4" aria-hidden="true" />Réinitialiser</button>
        </form>
        <p aria-live="polite" className="mt-5 text-sm font-semibold text-[hsl(var(--muted))]">{visible.length} œuvre{visible.length !== 1 ? "s" : ""} exposée{visible.length !== 1 ? "s" : ""}</p>

        {visible.length === 0 ? (
          <div className="mt-8 border border-dashed border-[hsl(var(--border))] px-6 py-16 text-center"><h3 className="font-display text-2xl">Aucune trace sur cette fréquence.</h3><p className="mt-3 text-[hsl(var(--muted))]">Essayez un autre mot ou réinitialisez les filtres pour rouvrir toutes les salles.</p></div>
        ) : (
          <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {visible.map((exhibit) => (
              <article key={exhibit.id} className="group flex flex-col border border-[hsl(var(--border))] bg-[#f8fafc] shadow-[0_14px_30px_-24px_rgba(18,30,56,0.5)]">
                {exhibit.image ? <div className="aspect-[4/3] overflow-hidden bg-[#dfe6ee]"><Image src={exhibit.image.src} alt={exhibit.image.alt} width={1280} height={960} className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]" /></div> : <div className="grid aspect-[4/3] place-items-center bg-[#dfe7f0]" aria-hidden="true"><span className="font-serif text-8xl text-[hsl(var(--blue-deep)/0.35)]">{exhibit.year}</span></div>}
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2"><span className="font-serif text-3xl text-[hsl(var(--blue-deep))]">{exhibit.year}</span><EraBadge exhibit={exhibit} /></div>
                  <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.16em] text-[hsl(var(--muted))]">{exhibit.eyebrow}</p>
                  <h3 className="font-display mt-2 text-2xl font-medium leading-tight">{exhibit.title}</h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-[hsl(var(--muted))]">{exhibit.summary}</p>
                  <div className="mt-6 flex items-center justify-between gap-3 border-t border-[hsl(var(--border))] pt-4"><span className="text-xs font-semibold uppercase tracking-[0.12em] text-[hsl(var(--muted))]">{ARCHIVE_ROOM_LABELS[exhibit.room]}</span><button type="button" onClick={() => setSelected(exhibit)} aria-label={`Lire le cartel : ${exhibit.title}, ${exhibit.year}`} className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[hsl(var(--blue-deep)/0.4)] px-4 py-2 text-sm font-semibold text-[hsl(var(--blue-deep))] transition-colors hover:bg-[hsl(var(--blue-deep)/0.08)]"><BookOpen className="size-4" aria-hidden="true" />Lire le cartel</button></div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
      <ArchiveDialog exhibit={selected} onClose={() => setSelected(undefined)} />
    </section>
  );
}
