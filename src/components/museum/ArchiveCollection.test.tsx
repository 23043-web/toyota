import { fireEvent, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { ArchiveCollection } from "./ArchiveCollection";

beforeEach(() => {
  Object.defineProperties(HTMLDialogElement.prototype, {
    showModal: {
      configurable: true,
      value: vi.fn(function (this: HTMLDialogElement) {
        this.open = true;
      }),
    },
    close: {
      configurable: true,
      value: vi.fn(function (this: HTMLDialogElement) {
        this.open = false;
        this.dispatchEvent(new Event("close"));
      }),
    },
  });
});

describe("ArchiveCollection", () => {
  it("expose les douze cartels et distingue preuves et fictions", () => {
    render(<ArchiveCollection />);
    expect(screen.getByRole("region", { name: /Des réussites à/ })).toBeInTheDocument();
    expect(screen.getByText("12 œuvres exposées")).toBeInTheDocument();
    expect(screen.getAllByText("Archive vérifiée")).toHaveLength(9);
    expect(screen.getAllByText("Fiction spéculative")).toHaveLength(3);
    expect(screen.getByRole("heading", { name: "Le monde dans la poche" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "L’assemblée des futurs possibles" })).toBeInTheDocument();
  });

  it("recherche sans accents et annonce le résultat", async () => {
    const user = userEvent.setup();
    render(<ArchiveCollection />);
    await user.type(screen.getByRole("searchbox", { name: "Rechercher dans les cartels" }), "devier trajectoire");
    expect(screen.getByText("1 œuvre exposée")).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Dévier une trajectoire" })).toBeInTheDocument();
    expect(screen.queryByRole("heading", { name: "Le monde dans la poche" })).not.toBeInTheDocument();
  });

  it("combine les salles et les natures d’archive", async () => {
    const user = userEvent.setup();
    render(<ArchiveCollection />);
    await user.selectOptions(screen.getByRole("combobox", { name: "Salle" }), "preserver");
    expect(screen.getByText("3 œuvres exposées")).toBeInTheDocument();
    await user.selectOptions(screen.getByRole("combobox", { name: "Nature" }), "projection");
    expect(screen.getByText("1 œuvre exposée")).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Le récif redevenu nurserie" })).toBeInTheDocument();
  });

  it("offre un état vide puis restaure tous les filtres", async () => {
    const user = userEvent.setup();
    render(<ArchiveCollection />);
    await user.type(screen.getByRole("searchbox"), "aucun résultat possible");
    expect(screen.getByText("0 œuvres exposées")).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Aucune trace sur cette fréquence." })).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Réinitialiser" }));
    expect(screen.getByText("12 œuvres exposées")).toBeInTheDocument();
    expect(screen.getByRole("searchbox")).toHaveValue("");
    expect(screen.getByRole("combobox", { name: "Salle" })).toHaveValue("toutes");
    expect(screen.getByRole("combobox", { name: "Nature" })).toHaveValue("toutes");
  });

  it("ouvre un cartel documenté avec sa source et sa licence puis le ferme", async () => {
    const user = userEvent.setup();
    render(<ArchiveCollection />);
    await user.click(screen.getByRole("button", { name: "Lire le cartel : Voir l’invisible, ensemble, 2019" }));
    const dialog = screen.getByRole("dialog", { name: "Voir l’invisible, ensemble" });
    expect(within(dialog).getByRole("heading", { name: "Ce qui s’est passé" })).toBeInTheDocument();
    expect(within(dialog).getByText(/Event Horizon Telescope, via Wikimedia Commons/)).toBeInTheDocument();
    const source = within(dialog).getByRole("link", { name: /EHT — communiqué/ });
    expect(source).toHaveAttribute("target", "_blank");
    expect(source).toHaveAttribute("rel", expect.stringContaining("noreferrer"));
    await user.click(within(dialog).getByRole("button", { name: "Fermer le cartel" }));
    expect(screen.queryByRole("dialog", { name: "Voir l’invisible, ensemble" })).not.toBeInTheDocument();
  });

  it("ne fabrique pas de source factuelle pour une projection", async () => {
    const user = userEvent.setup();
    render(<ArchiveCollection />);
    await user.click(screen.getByRole("button", { name: "Lire le cartel : Le récif redevenu nurserie, 2038" }));
    const dialog = screen.getByRole("dialog", { name: "Le récif redevenu nurserie" });
    expect(within(dialog).getByRole("heading", { name: "Le choix à écrire" })).toBeInTheDocument();
    expect(within(dialog).queryByRole("link", { name: /Source|NASA|OMS|Apple/ })).not.toBeInTheDocument();
  });

  it("ferme le cartel seulement lors d’un clic hors de sa surface", async () => {
    const user = userEvent.setup();
    render(<ArchiveCollection />);
    await user.click(screen.getByRole("button", { name: "Lire le cartel : Le monde dans la poche, 2007" }));
    const dialog = screen.getByRole("dialog", { name: "Le monde dans la poche" });
    vi.spyOn(dialog, "getBoundingClientRect").mockReturnValue({ left: 10, right: 110, top: 10, bottom: 110 } as DOMRect);
    fireEvent.click(dialog, { clientX: 50, clientY: 50 });
    expect(screen.getByRole("dialog", { name: "Le monde dans la poche" })).toBeInTheDocument();
    fireEvent.click(dialog, { clientX: 200, clientY: 200 });
    expect(screen.queryByRole("dialog", { name: "Le monde dans la poche" })).not.toBeInTheDocument();
  });

  it("ne soumet pas le formulaire de filtres", () => {
    const { container } = render(<ArchiveCollection />);
    const form = container.querySelector("form");
    expect(form).not.toBeNull();
    expect(fireEvent.submit(form!)).toBe(false);
  });
});
