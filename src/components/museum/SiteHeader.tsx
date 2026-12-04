"use client";

import { useEffect, useRef, useState } from 'react';
import { Menu, Play, X, Zap, ZapOff } from 'lucide-react';
import { isReducedMotion, setForcedReducedMotion, subscribeReducedMotion } from '../../lib/motion';
import { scrollToTarget } from '../../lib/scroll';

const NAV = [
  { href: '#frise', label: 'La Frise' },
  { href: '#archives', label: 'Archives' },
  { href: '#salles', label: 'Les Salles' },
  { href: '#collections', label: 'Collections' },
  { href: '#manifeste', label: 'Manifeste' },
  { href: '#epilogue', label: 'Épilogue' },
];

export function SiteHeader({ progress, onStartTour }: { progress: number; onStartTour: () => void }) {
  const [scrolled, setScrolled] = useState(() => window.scrollY > 32);
  const [reduced, setReduced] = useState(isReducedMotion());
  const [summaryOpen, setSummaryOpen] = useState(false);
  const summaryTriggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    window.addEventListener('scroll', onScroll, { passive: true });
    const unsub = subscribeReducedMotion(setReduced);
    return () => {
      window.removeEventListener('scroll', onScroll);
      unsub();
    };
  }, []);

  useEffect(() => {
    if (!summaryOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      setSummaryOpen(false);
      summaryTriggerRef.current?.focus();
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [summaryOpen]);

  function navigate(href: string) {
    setSummaryOpen(false);
    scrollToTarget(href, 1.8);
  }

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled ? 'border-b border-[hsl(var(--border))] bg-[#f5f8fb]/92 py-2.5 shadow-[0_8px_30px_-18px_rgba(18,30,56,0.35)] backdrop-blur-sm' : 'bg-transparent py-4'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-4 sm:gap-4 sm:px-5 md:px-8">
        <a
          href="#hall"
          onClick={(e) => {
            e.preventDefault();
            scrollToTarget('#hall', 1.6);
          }}
          className="group flex min-w-0 items-center gap-2 sm:gap-3"
        >
          {/* the museum's mark — one blue square, one white letter */}
          <span className="font-serif grid size-9 shrink-0 place-items-center rounded-[3px] bg-[hsl(var(--blue-ink))] text-xl leading-none text-[#eef3fb] transition-transform duration-500 group-hover:-rotate-6">
            M
          </span>
          <span className="leading-tight">
            <span className="font-display block whitespace-nowrap text-[13px] font-semibold tracking-wide text-[hsl(var(--ink))] sm:text-[15px]">
              Musée des Réussites
            </span>
            <span className="hidden whitespace-nowrap text-[11px] uppercase tracking-[0.28em] text-[hsl(var(--muted))] sm:block">
              de l’Humanité · 2006—2046
            </span>
          </span>
        </a>

        <nav aria-label="Navigation principale" className="hidden items-center gap-5 xl:flex">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => {
                e.preventDefault();
                navigate(item.href);
              }}
              className="whitespace-nowrap text-[13px] uppercase tracking-[0.18em] text-[hsl(var(--muted))] underline-offset-4 transition-colors duration-300 hover:text-[hsl(var(--blue-deep))] hover:underline hover:decoration-[hsl(var(--blue-deep)/0.5)]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => setForcedReducedMotion(!reduced)}
            aria-pressed={reduced}
            title={reduced ? 'Réactiver les animations' : 'Réduire les animations'}
            className="grid size-9 place-items-center rounded-full border border-[hsl(var(--border))] text-[hsl(var(--muted))] transition-colors duration-300 hover:border-[hsl(var(--blue-deep)/0.5)] hover:text-[hsl(var(--blue-deep))]"
          >
            {reduced ? <ZapOff className="size-4" aria-hidden="true" /> : <Zap className="size-4" aria-hidden="true" />}
            <span className="sr-only">{reduced ? 'Réactiver les animations' : 'Réduire les animations'}</span>
          </button>
          <button
            type="button"
            onClick={onStartTour}
            className="flex items-center gap-2 rounded-full bg-[hsl(var(--blue))] px-4 py-2 text-[13px] font-semibold uppercase tracking-[0.14em] text-[#f0f5ff] transition-all duration-300 hover:bg-[hsl(var(--blue-hover))] hover:shadow-[0_10px_26px_-10px_hsl(var(--blue)/0.6)]"
          >
            <Play className="size-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">Visite guidée</span>
            <span className="sm:hidden">Visite</span>
          </button>
        </div>
      </div>

      <div className="mx-auto flex max-w-7xl justify-end px-4 pb-2 pt-1 sm:px-5 md:px-8 xl:hidden">
        <button
          ref={summaryTriggerRef}
          type="button"
          aria-expanded={summaryOpen}
          aria-controls="museum-summary"
          onClick={() => setSummaryOpen((open) => !open)}
          className="inline-flex min-h-9 items-center gap-2 rounded-full border border-[hsl(var(--border))] bg-[#f8fafc]/90 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[hsl(var(--blue-deep))]"
        >
          {summaryOpen ? <X className="size-4" aria-hidden="true" /> : <Menu className="size-4" aria-hidden="true" />}
          Sommaire
        </button>
      </div>

      {summaryOpen && (
        <nav
          id="museum-summary"
          aria-label="Sommaire du musée"
          className="absolute inset-x-4 top-full mt-1 grid grid-cols-2 gap-1 border border-[hsl(var(--border))] bg-[#f8fafc] p-3 shadow-[0_18px_45px_-20px_rgba(18,30,56,0.45)] sm:left-auto sm:w-96 sm:grid-cols-3"
        >
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(event) => {
                event.preventDefault();
                navigate(item.href);
              }}
              className="flex min-h-11 items-center justify-center px-2 py-2 text-center text-xs font-semibold uppercase tracking-[0.1em] text-[hsl(var(--ink))] underline-offset-4 hover:bg-[#e8eef5] hover:underline"
            >
              {item.label}
            </a>
          ))}
        </nav>
      )}

      {/* reading progress — one blue line, nothing else */}
      <div className="absolute inset-x-0 bottom-0 h-px bg-[hsl(var(--border))]" aria-hidden="true">
        <div
          className="h-full bg-[hsl(var(--blue))] transition-[width] duration-150"
          style={{ width: `${Math.round(progress * 1000) / 10}%` }}
        />
      </div>
    </header>
  );
}
