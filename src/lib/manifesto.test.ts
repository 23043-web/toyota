import { describe, expect, it } from "vitest";
import {
  cleanVisitorName,
  createManifesto,
  MANIFESTO_ACTIONS,
  MANIFESTO_CHOICES,
  manifestoFromParams,
  manifestoText,
  manifestoToParams,
} from "./manifesto";

describe("manifeste du visiteur", () => {
  it("nettoie les contrôles, compresse les espaces et limite la signature", () => {
    expect(cleanVisitorName("  Ada\u0000\n   Lovelace\ufeff  ")).toBe("Ada Lovelace");
    expect(cleanVisitorName("x".repeat(60))).toHaveLength(40);
  });

  it("compose un engagement signé et partageable", () => {
    const manifesto = createManifesto("soin", "reparer", " Ada ");
    expect(manifesto).toEqual({ choice: "soin", action: "reparer", name: "Ada" });
    expect(manifestoText(manifesto)).toBe(`En 2046, je choisis de ${MANIFESTO_CHOICES.soin}. Aujourd’hui, je m’engage à ${MANIFESTO_ACTIONS.reparer}. — Ada`);
    expect(manifestoToParams(manifesto).toString()).toBe("choix=soin&geste=reparer&nom=Ada");
  });

  it("omet la signature vide et conserve toutes les combinaisons", () => {
    for (const choice of Object.keys(MANIFESTO_CHOICES) as Array<keyof typeof MANIFESTO_CHOICES>) {
      for (const action of Object.keys(MANIFESTO_ACTIONS) as Array<keyof typeof MANIFESTO_ACTIONS>) {
        const manifesto = createManifesto(choice, action, "   ");
        expect(manifestoText(manifesto)).not.toContain(" — ");
        expect(manifestoFromParams(manifestoToParams(manifesto))).toEqual(manifesto);
      }
    }
  });

  it("restaure un manifeste signé depuis une URL", () => {
    const params = new URLSearchParams("choix=lien&geste=ecouter&nom=Grace+Hopper");
    expect(manifestoFromParams(params)).toEqual({ choice: "lien", action: "ecouter", name: "Grace Hopper" });
  });

  it.each([
    "",
    "choix=lien",
    "geste=ecouter",
    "choix=inconnu&geste=ecouter",
    "choix=lien&geste=inconnu",
    "choix=__proto__&geste=ecouter",
  ])("refuse des paramètres absents ou inconnus : %s", (query) => {
    expect(manifestoFromParams(new URLSearchParams(query))).toBeUndefined();
  });
});
