import { describe, expect, it } from "vitest";
import { ARCHIVES, ARCHIVE_ROOMS, type ArchiveExhibit } from "@/data/archives";
import {
  DEFAULT_ARCHIVE_FILTERS,
  filterArchives,
  normalizeArchiveText,
  parseArchiveEra,
  parseArchiveRoom,
  validateArchives,
} from "./archive-filters";

function exhibit(overrides: Partial<ArchiveExhibit> = {}): ArchiveExhibit {
  return {
    id: "test-2020",
    year: 2020,
    room: "comprendre",
    era: "documente",
    title: "Une découverte",
    eyebrow: "Science",
    summary: "Une coopération vérifiée",
    story: "Le récit détaillé",
    legacy: "Ce que nous transmettons",
    source: { label: "Source", url: "https://example.org/source" },
    ...overrides,
  };
}

describe("normalisation et paramètres des archives", () => {
  it("ignore la casse, les accents et les espaces périphériques", () => {
    expect(normalizeArchiveText("  ÉTÉ Cœur  ")).toBe("ete coeur");
  });

  it.each(ARCHIVE_ROOMS)("accepte la salle %s", (room) => {
    expect(parseArchiveRoom(room)).toBe(room);
  });

  it("refuse les paramètres de salle inconnus", () => {
    expect(parseArchiveRoom("toutes")).toBe("toutes");
    expect(parseArchiveRoom("inconnue")).toBe("toutes");
  });

  it("ne retient que les natures prévues", () => {
    expect(parseArchiveEra("documente")).toBe("documente");
    expect(parseArchiveEra("projection")).toBe("projection");
    expect(parseArchiveEra("toutes")).toBe("toutes");
    expect(parseArchiveEra("autre")).toBe("toutes");
  });
});

describe("filterArchives", () => {
  it("trie le catalogue sans muter sa source", () => {
    const source = [exhibit({ id: "b", year: 2022 }), exhibit({ id: "a", year: 2020 })];
    const filtered = filterArchives(source, DEFAULT_ARCHIVE_FILTERS);
    expect(filtered.map(({ id }) => id)).toEqual(["a", "b"]);
    expect(source.map(({ year }) => year)).toEqual([2022, 2020]);
  });

  it("départage les années identiques par identifiant", () => {
    const filtered = filterArchives([
      exhibit({ id: "z", year: 2020 }),
      exhibit({ id: "a", year: 2020 }),
    ], DEFAULT_ARCHIVE_FILTERS);
    expect(filtered.map(({ id }) => id)).toEqual(["a", "z"]);
  });

  it("recherche plusieurs termes sans tenir compte des accents", () => {
    const filtered = filterArchives(ARCHIVES, { ...DEFAULT_ARCHIVE_FILTERS, query: "cooperation planète" });
    expect(filtered.map(({ id }) => id)).toEqual(["paris-2015"]);
  });

  it("combine salle, nature et texte", () => {
    const filtered = filterArchives(ARCHIVES, { query: "scénario", room: "preserver", era: "projection" });
    expect(filtered.map(({ id }) => id)).toEqual(["recifs-2038"]);
  });

  it("retourne une liste vide lorsque aucun cartel ne correspond", () => {
    expect(filterArchives(ARCHIVES, { ...DEFAULT_ARCHIVE_FILTERS, query: "introuvable" })).toEqual([]);
  });

  it("expose un catalogue complet et chronologique par défaut", () => {
    const filtered = filterArchives(ARCHIVES, DEFAULT_ARCHIVE_FILTERS);
    expect(filtered).toHaveLength(12);
    expect(filtered[0].year).toBe(2007);
    expect(filtered.at(-1)?.year).toBe(2046);
  });
});

describe("validateArchives", () => {
  it("garantit le catalogue publié", () => {
    expect(validateArchives(ARCHIVES)).toEqual([]);
  });

  it("détecte les identifiants dupliqués et les bornes temporelles", () => {
    const errors = validateArchives([
      exhibit({ id: "double", year: 2005 }),
      exhibit({ id: "double", year: 2047, era: "projection", source: undefined }),
    ]);
    expect(errors).toContain("Identifiant dupliqué : double");
    expect(errors.filter((error) => error.startsWith("Année invalide"))).toHaveLength(2);
  });

  it("interdit de faire passer une projection pour un fait", () => {
    expect(validateArchives([exhibit({ id: "futur", year: 2040 })])).toContain("Futur présenté comme documenté : futur");
    expect(validateArchives([exhibit({ id: "passe", year: 2020, era: "projection", source: undefined })])).toContain("Projection sans futur : passe");
  });

  it("impose une source aux faits et aucune source factuelle aux fictions", () => {
    expect(validateArchives([exhibit({ id: "sans-source", source: undefined })])).toContain("Source absente : sans-source");
    expect(validateArchives([exhibit({ id: "fiction", year: 2040, era: "projection" })])).toContain("Source factuelle sur une projection : fiction");
  });
});
