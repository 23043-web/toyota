"use client";

import { useMemo, useState } from "react";
import { Check, Copy, PenLine } from "lucide-react";
import {
  cleanVisitorName,
  createManifesto,
  MANIFESTO_ACTIONS,
  MANIFESTO_CHOICES,
  manifestoFromParams,
  manifestoText,
  manifestoToParams,
  type ManifestoAction,
  type ManifestoChoice,
} from "@/lib/manifesto";

function initialManifesto() {
  const shared = manifestoFromParams(new URLSearchParams(window.location.search));
  return shared ?? createManifesto("soin", "ecouter", "");
}

export function ManifestoPanel() {
  const [manifesto, setManifesto] = useState(initialManifesto);
  const [copyStatus, setCopyStatus] = useState<"idle" | "copied" | "error">("idle");
  const text = manifestoText(manifesto);
  const shareUrl = useMemo(() => {
    const params = manifestoToParams(manifesto);
    return `${window.location.origin}${window.location.pathname}?${params.toString()}#manifeste`;
  }, [manifesto]);

  function update(choice: ManifestoChoice, action: ManifestoAction, name: string) {
    setManifesto(createManifesto(choice, action, name));
    setCopyStatus("idle");
  }

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopyStatus("copied");
    } catch {
      setCopyStatus("error");
    }
  }

  return (
    <section id="manifeste" className="scroll-mt-24 bg-[#101a2c] px-5 py-28 text-[#edf3fb] md:px-8 md:py-36" aria-labelledby="manifesto-title">
      <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
        <header className="lg:sticky lg:top-28">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#9db8dc]">Votre cartel pour 2046</p>
          <h2 id="manifesto-title" className="font-display mt-4 text-4xl font-medium leading-tight text-[#edf3fb] md:text-6xl">Le futur se visite.<br /><em className="font-serif text-[#c4d6ef]">Il s’écrit aussi.</em></h2>
          <p className="mt-6 max-w-md leading-relaxed text-[#b7c5d8]">Choisissez un principe et un geste. Votre manifeste reste dans ce navigateur ; seul le lien que vous partagez contient vos choix et la signature facultative.</p>
        </header>

        <div className="border border-[#8da6c5]/35 bg-[#f4f7fb] p-6 text-[hsl(var(--ink))] shadow-[0_30px_90px_-45px_#000] md:p-10">
          <div className="grid gap-8 md:grid-cols-2">
            <fieldset>
              <legend className="text-sm font-semibold uppercase tracking-[0.15em]">1 · Mon principe</legend>
              <div className="mt-4 space-y-3">
                {Object.entries(MANIFESTO_CHOICES).map(([value, label]) => (
                  <label key={value} className="flex min-h-11 cursor-pointer items-start gap-3 text-sm leading-relaxed">
                    <input type="radio" name="manifesto-choice" value={value} checked={manifesto.choice === value} onChange={() => update(value as ManifestoChoice, manifesto.action, manifesto.name)} className="mt-1 size-4 accent-[hsl(var(--blue))]" />
                    <span>{label}</span>
                  </label>
                ))}
              </div>
            </fieldset>
            <fieldset>
              <legend className="text-sm font-semibold uppercase tracking-[0.15em]">2 · Mon premier geste</legend>
              <div className="mt-4 space-y-3">
                {Object.entries(MANIFESTO_ACTIONS).map(([value, label]) => (
                  <label key={value} className="flex min-h-11 cursor-pointer items-start gap-3 text-sm leading-relaxed">
                    <input type="radio" name="manifesto-action" value={value} checked={manifesto.action === value} onChange={() => update(manifesto.choice, value as ManifestoAction, manifesto.name)} className="mt-1 size-4 accent-[hsl(var(--blue))]" />
                    <span>{label}</span>
                  </label>
                ))}
              </div>
            </fieldset>
          </div>

          <label className="mt-8 block text-sm font-semibold uppercase tracking-[0.15em]" htmlFor="manifesto-name">3 · Ma signature <span className="font-normal normal-case tracking-normal text-[hsl(var(--muted))]">(facultative)</span></label>
          <input id="manifesto-name" type="text" value={manifesto.name} maxLength={40} autoComplete="name" onChange={(event) => update(manifesto.choice, manifesto.action, event.target.value)} onBlur={() => update(manifesto.choice, manifesto.action, cleanVisitorName(manifesto.name))} placeholder="Un prénom, un collectif…" className="mt-3 min-h-11 w-full border border-[hsl(var(--input))] bg-white px-3 py-2.5 text-base normal-case tracking-normal outline-none focus:border-[hsl(var(--blue))]" />

          <blockquote className="relative mt-9 border-y border-[hsl(var(--border))] py-8 pl-8">
            <PenLine className="absolute left-0 top-8 size-4 text-[hsl(var(--blue))]" aria-hidden="true" />
            <p className="font-serif text-2xl leading-relaxed text-[hsl(var(--blue-ink))] md:text-3xl">{text}</p>
          </blockquote>

          <label className="mt-7 block text-xs font-semibold uppercase tracking-[0.14em]" htmlFor="manifesto-link">Lien de partage</label>
          <div className="mt-2 flex flex-col gap-3 sm:flex-row">
            <input id="manifesto-link" type="text" readOnly value={shareUrl} onFocus={(event) => event.target.select()} className="min-h-11 min-w-0 flex-1 border border-[hsl(var(--input))] bg-white px-3 py-2.5 text-xs text-[hsl(var(--muted))] outline-none focus:border-[hsl(var(--blue))]" />
            <button type="button" onClick={copyLink} className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-full bg-[hsl(var(--blue))] px-5 py-2.5 text-sm font-semibold text-[#f0f5ff] transition-colors hover:bg-[hsl(var(--blue-hover))]">
              {copyStatus === "copied" ? <Check className="size-4" aria-hidden="true" /> : <Copy className="size-4" aria-hidden="true" />}
              {copyStatus === "copied" ? "Lien copié" : "Copier le lien"}
            </button>
          </div>
          <p aria-live="polite" className="mt-3 min-h-5 text-xs text-[hsl(var(--muted))]">
            {copyStatus === "copied" && "Le manifeste est prêt à être transmis."}
            {copyStatus === "error" && "La copie automatique est indisponible : sélectionnez le lien ci-dessus."}
          </p>
        </div>
      </div>
    </section>
  );
}
