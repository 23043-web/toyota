import { isValidElement, type ReactElement, type ReactNode } from "react";
import { describe, expect, it, vi } from "vitest";
import { SkipLink } from "@/components/ui/skip-link";

const font = vi.hoisted(() => ({
  local: vi.fn((options: { variable: string }) => ({ variable: options.variable })),
}));

vi.mock("next/font/local", () => ({ default: font.local }));

const { default: RootLayout, metadata } = await import("./layout");
const fontOptions = font.local.mock.calls.map(([options]) => options);

type Props = { children?: ReactNode; lang?: string; className?: string };

function renderLayout() {
  const html = RootLayout({ children: <p>Contenu</p>, params: Promise.resolve({}) }) as ReactElement<Props>;
  const body = html.props.children as ReactElement<Props>;
  const bodyChildren = (body.props.children as ReactNode[]).filter(isValidElement);
  return { html, body, bodyChildren };
}

describe("RootLayout", () => {
  it("declares French and self-hosts both museum typefaces", () => {
    const { html } = renderLayout();
    expect(html.type).toBe("html");
    expect(html.props.lang).toBe("fr");
    expect(html.props.className).toContain("--font-space-grotesk");
    expect(html.props.className).toContain("--font-instrument-serif");
    expect(fontOptions[0]).toEqual(expect.objectContaining({
      src: "./fonts/space-grotesk-latin.woff2",
      weight: "300 700",
      display: "swap",
    }));
    expect(fontOptions[1]).toEqual(expect.objectContaining({
      src: [
        { path: "./fonts/instrument-serif-latin.woff2", weight: "400", style: "normal" },
        { path: "./fonts/instrument-serif-latin-italic.woff2", weight: "400", style: "italic" },
      ],
      display: "swap",
    }));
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
