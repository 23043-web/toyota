import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { AndonLamps } from "./andon-lamps";

function lampDots(container: HTMLElement) {
  return Array.from(container.querySelectorAll<HTMLElement>("[data-lit]"));
}

describe("AndonLamps", () => {
  it("renders a labelled lamp for each state so colour is not the only cue", () => {
    render(<AndonLamps />);
    const list = screen.getByRole("list", { name: "Colonne Andon" });
    expect(list).toBeInTheDocument();
    expect(screen.getAllByRole("listitem")).toHaveLength(3);
    expect(screen.getByText("Arrêt")).toBeInTheDocument();
    expect(screen.getByText("Alerte")).toBeInTheDocument();
    expect(screen.getByText("Marche")).toBeInTheDocument();
  });

  it("lights every lamp when no state is active", () => {
    const { container } = render(<AndonLamps />);
    expect(lampDots(container).map((dot) => dot.dataset.lit)).toEqual(["true", "true", "true"]);
  });

  it("lights only the active lamp and announces it to screen readers", () => {
    const { container } = render(<AndonLamps active="warn" />);
    expect(lampDots(container).map((dot) => dot.dataset.lit)).toEqual(["false", "true", "false"]);
    expect(screen.getByText("(actif)", { exact: false }).closest("li")).toHaveTextContent("Alerte");
  });

  it("keeps lamp labels in the light text colour so they read on the dark panel", () => {
    render(<AndonLamps />);
    expect(screen.getByText("Arrêt")).toHaveClass("text-machine-100");
  });

  it("offers a large size for the hero display", () => {
    const { container } = render(<AndonLamps size="lg" />);
    expect(lampDots(container)[0]).toHaveClass("size-12");
    expect(screen.getByText("Marche")).toHaveClass("text-xl");
  });

  it("staggers ignition only when animated", () => {
    const { container, rerender } = render(<AndonLamps />);
    expect(lampDots(container)[1].style.animationDelay).toBe("");
    rerender(<AndonLamps animated />);
    const dots = lampDots(container);
    expect(dots[0].style.animationDelay).toBe("300ms");
    expect(dots[2].style.animationDelay).toBe("1060ms");
    expect(dots[2]).toHaveClass("lamp");
  });
});
