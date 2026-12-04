import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { MANIFESTO_CHOICES, manifestoText } from "@/lib/manifesto";
import { ManifestoPanel } from "./ManifestoPanel";

const writeText = vi.hoisted(() => vi.fn());

function userWithClipboard() {
  const user = userEvent.setup();
  Object.defineProperty(navigator, "clipboard", { configurable: true, value: { writeText } });
  return user;
}

beforeEach(() => {
  window.history.replaceState({}, "", "/");
  writeText.mockReset();
  writeText.mockResolvedValue(undefined);
  Object.defineProperty(navigator, "clipboard", { configurable: true, value: { writeText } });
});

describe("ManifestoPanel", () => {
  it("propose un engagement accessible sans signature obligatoire", () => {
    render(<ManifestoPanel />);
    expect(screen.getByRole("region", { name: /Le futur se visite/ })).toBeInTheDocument();
    expect(screen.getByRole("radio", { name: MANIFESTO_CHOICES.soin })).toBeChecked();
    expect(screen.getByRole("blockquote")).toHaveTextContent("En 2046, je choisis de prendre soin");
    expect(screen.getByRole("textbox", { name: /Ma signature/ })).toHaveValue("");
    expect(screen.getByLabelText("Lien de partage")).toHaveValue("http://localhost:3000/?choix=soin&geste=ecouter#manifeste");
  });

  it("restaure les choix et la signature d’un lien partagé", () => {
    window.history.replaceState({}, "", "/?choix=savoir&geste=transmettre&nom=Les+curieux");
    render(<ManifestoPanel />);
    expect(screen.getByRole("radio", { name: MANIFESTO_CHOICES.savoir })).toBeChecked();
    expect(screen.getByRole("textbox", { name: /Ma signature/ })).toHaveValue("Les curieux");
    expect(screen.getByRole("blockquote")).toHaveTextContent("— Les curieux");
  });

  it("ignore des paramètres inconnus plutôt que de produire un texte invalide", () => {
    window.history.replaceState({}, "", "/?choix=__proto__&geste=inconnu");
    render(<ManifestoPanel />);
    expect(screen.getByRole("radio", { name: MANIFESTO_CHOICES.soin })).toBeChecked();
  });

  it("met à jour le manifeste et son URL à chaque choix", async () => {
    const user = userWithClipboard();
    render(<ManifestoPanel />);
    await user.click(screen.getByRole("radio", { name: MANIFESTO_CHOICES.lien }));
    await user.click(screen.getByRole("radio", { name: /réparer avant de remplacer/i }));
    await user.type(screen.getByRole("textbox", { name: /Ma signature/ }), "Ada");
    expect(screen.getByRole("textbox", { name: /Ma signature/ })).toHaveValue("Ada");
    expect(screen.getByLabelText("Lien de partage")).toHaveValue("http://localhost:3000/?choix=lien&geste=reparer&nom=Ada#manifeste");
    expect(screen.getByRole("blockquote")).toHaveTextContent("— Ada");
  });

  it("copie le lien et annonce le résultat", async () => {
    const user = userWithClipboard();
    render(<ManifestoPanel />);
    await user.click(screen.getByRole("button", { name: "Copier le lien" }));
    expect(writeText).toHaveBeenCalledWith("http://localhost:3000/?choix=soin&geste=ecouter#manifeste");
    expect(screen.getByRole("button", { name: "Lien copié" })).toBeInTheDocument();
    expect(screen.getByText("Le manifeste est prêt à être transmis.")).toBeInTheDocument();
  });

  it("propose une solution manuelle si le presse-papiers est refusé", async () => {
    const user = userWithClipboard();
    writeText.mockRejectedValue(new DOMException("denied", "NotAllowedError"));
    render(<ManifestoPanel />);
    await user.click(screen.getByRole("button", { name: "Copier le lien" }));
    expect(screen.getByText(/La copie automatique est indisponible/)).toBeInTheDocument();
    expect(screen.getByLabelText("Lien de partage")).toBeVisible();
  });

  it("réinitialise le statut de copie après une modification", async () => {
    const user = userWithClipboard();
    render(<ManifestoPanel />);
    await user.click(screen.getByRole("button", { name: "Copier le lien" }));
    await user.click(screen.getByRole("radio", { name: MANIFESTO_CHOICES.savoir }));
    expect(screen.getByRole("button", { name: "Copier le lien" })).toBeInTheDocument();
    expect(screen.queryByText("Le manifeste est prêt à être transmis.")).not.toBeInTheDocument();
  });

  it("sélectionne le lien au focus pour les navigateurs sans presse-papiers", async () => {
    const user = userWithClipboard();
    render(<ManifestoPanel />);
    const input = screen.getByLabelText<HTMLInputElement>("Lien de partage");
    const select = vi.spyOn(input, "select");
    await user.click(input);
    expect(select).toHaveBeenCalledOnce();
  });

  it("utilise exactement le texte du domaine dans l’aperçu", () => {
    render(<ManifestoPanel />);
    expect(screen.getByRole("blockquote")).toHaveTextContent(manifestoText({ choice: "soin", action: "ecouter", name: "" }));
  });
});
