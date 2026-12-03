export type LampState = "stop" | "warn" | "run";

const LAMPS: ReadonlyArray<{ state: LampState; label: string; color: string }> = [
  { state: "stop", label: "Arrêt", color: "bg-stop" },
  { state: "warn", label: "Alerte", color: "bg-warn" },
  { state: "run", label: "Marche", color: "bg-run" },
];

type AndonLampsProps = {
  /** Lamp currently lit; other lamps stay dimmed. Omit to light all lamps (brand display). */
  active?: LampState;
  /** Stagger lamp ignition on mount (respects prefers-reduced-motion via CSS). */
  animated?: boolean;
  className?: string;
};

/**
 * Andon signal column. Colour is never the only cue: each lamp carries a text label.
 */
export function AndonLamps({ active, animated = false, className = "" }: AndonLampsProps) {
  return (
    <ul
      aria-label="Colonne Andon"
      className={`flex flex-col gap-2 rounded-sm bg-machine-900 p-2 ${className}`}
    >
      {LAMPS.map((lamp, index) => {
        const lit = active === undefined || active === lamp.state;
        return (
          <li key={lamp.state} className="flex items-center gap-3">
            <span
              data-lit={lit}
              aria-hidden="true"
              style={animated ? { animationDelay: `${300 + index * 380}ms` } : undefined}
              className={`block size-5 rounded-full ${
                lit ? `${lamp.color} ${animated ? "lamp" : ""}` : "bg-[var(--andon-off)]"
              }`}
            />
            <span className="text-sm font-medium text-machine-100/90">
              {lamp.label}
              {active === lamp.state ? <span className="sr-only"> (actif)</span> : null}
            </span>
          </li>
        );
      })}
    </ul>
  );
}
