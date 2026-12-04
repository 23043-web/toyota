/** Motion preference store shared by the editorial and WebGL visits. */
type Listener = (reduced: boolean) => void;

const STORAGE_KEY = "musee-reduced-motion";
const media = typeof window !== "undefined" && typeof window.matchMedia === "function"
  ? window.matchMedia("(prefers-reduced-motion: reduce)")
  : null;
const listeners = new Set<Listener>();
let forced: boolean | null = null;

if (typeof window !== "undefined") {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw === "1") forced = true;
    if (raw === "0") forced = false;
  } catch {
    forced = null;
  }
}

export function isReducedMotion(): boolean {
  return forced ?? media?.matches ?? false;
}

export function isForced(): boolean | null {
  return forced;
}

export function setForcedReducedMotion(value: boolean | null) {
  forced = value;
  if (typeof window !== "undefined") {
    try {
      if (value === null) window.localStorage.removeItem(STORAGE_KEY);
      else window.localStorage.setItem(STORAGE_KEY, value ? "1" : "0");
    } catch {
      // Storage can be blocked; the in-memory preference still works.
    }
  }
  emit();
}

function syncDocumentPreference(value: boolean) {
  if (typeof document !== "undefined") {
    document.documentElement.dataset.motion = value ? "reduced" : "full";
  }
}

function emit() {
  const value = isReducedMotion();
  syncDocumentPreference(value);
  listeners.forEach((listener) => listener(value));
}

syncDocumentPreference(isReducedMotion());
media?.addEventListener("change", emit);

export function subscribeReducedMotion(listener: Listener): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}
