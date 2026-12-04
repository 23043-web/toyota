import { afterEach, describe, expect, it } from "vitest";
import { isReducedMotion, setForcedReducedMotion } from "./motion";

afterEach(() => {
  setForcedReducedMotion(false);
});

describe("motion preference", () => {
  it("exposes the effective manual choice to CSS and preserves it", () => {
    setForcedReducedMotion(true);
    expect(isReducedMotion()).toBe(true);
    expect(document.documentElement).toHaveAttribute("data-motion", "reduced");
    expect(window.localStorage.getItem("musee-reduced-motion")).toBe("1");

    setForcedReducedMotion(false);
    expect(isReducedMotion()).toBe(false);
    expect(document.documentElement).toHaveAttribute("data-motion", "full");
    expect(window.localStorage.getItem("musee-reduced-motion")).toBe("0");
  });
});
