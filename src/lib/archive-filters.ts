import { ARCHIVE_ROOMS, type ArchiveEra, type ArchiveExhibit, type ArchiveRoom } from "@/data/archives";

export interface ArchiveFilters {
  readonly query: string;
  readonly room: ArchiveRoom | "toutes";
  readonly era: ArchiveEra | "toutes";
}

export const DEFAULT_ARCHIVE_FILTERS: ArchiveFilters = { query: "", room: "toutes", era: "toutes" };

export function normalizeArchiveText(value: string): string {
  return value
    .replace(/[œŒ]/g, "oe")
    .replace(/[æÆ]/g, "ae")
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLocaleLowerCase("fr")
    .trim();
}

export function parseArchiveRoom(value: string): ArchiveFilters["room"] {
  return (ARCHIVE_ROOMS as readonly string[]).includes(value) ? value as ArchiveRoom : "toutes";
}

export function parseArchiveEra(value: string): ArchiveFilters["era"] {
  return value === "documente" || value === "projection" ? value : "toutes";
}

export function filterArchives(exhibits: readonly ArchiveExhibit[], filters: ArchiveFilters): ArchiveExhibit[] {
  const terms = normalizeArchiveText(filters.query).split(/\s+/).filter(Boolean);
  return exhibits
    .filter((exhibit) => filters.room === "toutes" || exhibit.room === filters.room)
    .filter((exhibit) => filters.era === "toutes" || exhibit.era === filters.era)
    .filter((exhibit) => {
      const haystack = normalizeArchiveText([exhibit.title, exhibit.eyebrow, exhibit.summary, exhibit.story, exhibit.year].join(" "));
      return terms.every((term) => haystack.includes(term));
    })
    .toSorted((left, right) => left.year - right.year || left.id.localeCompare(right.id));
}

export function validateArchives(exhibits: readonly ArchiveExhibit[]): string[] {
  const errors: string[] = [];
  const ids = new Set<string>();
  for (const exhibit of exhibits) {
    if (ids.has(exhibit.id)) errors.push(`Identifiant dupliqué : ${exhibit.id}`);
    ids.add(exhibit.id);
    if (exhibit.year < 2006 || exhibit.year > 2046) errors.push(`Année invalide : ${exhibit.id}`);
    if (exhibit.era === "documente" && exhibit.year > 2026) errors.push(`Futur présenté comme documenté : ${exhibit.id}`);
    if (exhibit.era === "projection" && exhibit.year <= 2026) errors.push(`Projection sans futur : ${exhibit.id}`);
    if (exhibit.era === "documente" && !exhibit.source) errors.push(`Source absente : ${exhibit.id}`);
    if (exhibit.era === "projection" && exhibit.source) errors.push(`Source factuelle sur une projection : ${exhibit.id}`);
  }
  return errors;
}
