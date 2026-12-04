export const MANIFESTO_CHOICES = {
  soin: "prendre soin des personnes avant d’optimiser les systèmes",
  lien: "renforcer les liens sans enfermer les individus",
  savoir: "partager les savoirs sans renoncer à les vérifier",
} as const;

export const MANIFESTO_ACTIONS = {
  ecouter: "écouter celles et ceux que le progrès oublie",
  reparer: "réparer avant de remplacer",
  transmettre: "laisser aux générations suivantes davantage de possibilités",
} as const;

export type ManifestoChoice = keyof typeof MANIFESTO_CHOICES;
export type ManifestoAction = keyof typeof MANIFESTO_ACTIONS;
export interface Manifesto {
  readonly choice: ManifestoChoice;
  readonly action: ManifestoAction;
  readonly name: string;
}

export function cleanVisitorName(value: string): string {
  return value.replace(/[\p{Cc}\p{Cf}]/gu, "").replace(/\s+/g, " ").trim().slice(0, 40);
}

export function createManifesto(choice: ManifestoChoice, action: ManifestoAction, name: string): Manifesto {
  return { choice, action, name: cleanVisitorName(name) };
}

export function manifestoText(manifesto: Manifesto): string {
  const signature = manifesto.name ? ` — ${manifesto.name}` : "";
  return `En 2046, je choisis de ${MANIFESTO_CHOICES[manifesto.choice]}. Aujourd’hui, je m’engage à ${MANIFESTO_ACTIONS[manifesto.action]}.${signature}`;
}

export function manifestoFromParams(params: URLSearchParams): Manifesto | undefined {
  const choice = params.get("choix");
  const action = params.get("geste");
  if (!choice || !action || !Object.hasOwn(MANIFESTO_CHOICES, choice) || !Object.hasOwn(MANIFESTO_ACTIONS, action)) return undefined;
  return createManifesto(choice as ManifestoChoice, action as ManifestoAction, params.get("nom") ?? "");
}

export function manifestoToParams(manifesto: Manifesto): URLSearchParams {
  const params = new URLSearchParams({ choix: manifesto.choice, geste: manifesto.action });
  if (manifesto.name) params.set("nom", cleanVisitorName(manifesto.name));
  return params;
}
