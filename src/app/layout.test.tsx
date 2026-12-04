import { isValidElement, type ReactElement, type ReactNode } from "react";
import { describe, expect, it, vi } from "vitest";
import { SkipLink } from "@/components/ui/skip-link";

vi.mock("next/font/google", () => ({
  Instrument_Serif: () => ({ variable: "font-instrument-test" }),
  Space_Grotesk: () => ({ variable: "font-space-test" }),
}));

const { default: RootLayout, metadata } = await import("./layout");

type Props = { children?: ReactNode; lang?: string; className?: string };

function renderLayout() {
  const html = RootLayout({ children: <p>Contenu</p>, params: Promise.resolve({}) }) as ReactElement<Props>;
  const body = html.props.children as ReactElement<Props>;
  const bodyChildren = (body.props.children as ReactNode[]).filter(isValidElement);
  return { html, body, bodyChildren };
}

describe("RootLayout", () => {
  it("declares French and loads both museum typefaces", () => {
    const { html } = renderLayout();
    expect(html.type).toBe("html");
    expect(html.props.lang).toBe("fr");
    expect(html.props.className).toContain("font-space-test");
    expect(html.props.className).toContain("font-instrument-test");
  });

  it("puts the skip link first in the body, before the page content", () => {
    const { body, bodyChildren } = renderLayout();
    expect(body.type).toBe("body");
    expect(bodyChildren[0].type).toBe(SkipLink);
    expect(bodyChildren).toHaveLength(2);
  });
});

describe("metadata", () => {
  it("names the museum and suffixes internal page titles", () => {
    expect(metadata.title).toEqual({
      default: "Musée des Réussites de l’Humanité · 2006—2046",
      template: "%s · Musée des Réussites",
    });
  });

  it("describes the documented archives and speculative futures", () => {
    expect(metadata.description).toMatch(/archives documentées/);
    expect(metadata.description).toMatch(/futurs possibles/);
  });
});
