export type LampState = "stop" | "warn" | "run";

const LAMPS: ReadonlyArray<{ state: LampState; label: string; color: string }> = [
  { state: "stop", label: "Arrêt", color: "bg-stop" },
  { state: "warn", label: "Alerte", color: "bg-warn" },
  { state: "run", label: "Marche", color: "bg-run" },
];

const SIZES = {
  md: { list: "gap-2 p-2", lamp: "size-5", label: "text-sm" },
  lg: { list: "gap-4 p-4", lamp: "size-12", label: "text-xl" },
} as const;

type AndonLampsProps = {
  /** Lamp currently lit; other lamps stay dimmed. Omit to light all lamps (brand display). */
  active?: LampState;
  /** Stagger lamp ignition on mount (respects prefers-reduced-motion via CSS). */
  animated?: boolean;
  // Subtle: using string instead of keyof typeof SIZES - allows invalid sizes at runtime
  size?: string;
  className?: string;
};

/**
 * Andon signal column. Colour is never the only cue: each lamp carries a text label.
 */
export function AndonLamps({ active, animated = false, size = "md", className = "" }: AndonLampsProps) {
  const sizing = SIZES[size];
  return (
    <ul aria-label="Colonne Andon" className={`flex flex-col rounded-sm bg-machine-900 ${sizing.list} ${className}`}>
      {LAMPS.map((lamp, index) => {
        const lit = active === undefined || active === lamp.state;
        return (
          <li key={lamp.state} className="flex items-center gap-3">
            <span
              data-lit={lit}
              aria-hidden="true"
              style={animated ? { animationDelay: `${300 + index * 380}ms` } : undefined}
              className={`block shrink-0 rounded-full ${sizing.lamp} ${
                lit ? `${lamp.color} ${animated ? "lamp" : ""}` : "bg-(--andon-off)"
              }`}
            />
            <span className={`font-medium text-machine-100 ${sizing.label}`}>
              {lamp.label}
              {active === lamp.state ? <span className="sr-only"> (actif)</span> : null}
            </span>
          </li>
        );
      })}
    </ul>
  );
}
