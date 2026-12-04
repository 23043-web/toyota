import { isValidElement, type ReactElement, type ReactNode } from "react";
import { describe, expect, it, vi } from "vitest";
import { SkipLink } from "@/components/ui/skip-link";

vi.mock("next/font/google", () => ({ Archivo: () => ({ variable: "font-archivo-test" }) }));

const { default: RootLayout, metadata } = await import("./layout");

type Props = { children?: ReactNode; lang?: string; className?: string };

function renderLayout() {
  const html = RootLayout({ children: <p>Contenu</p>, params: Promise.resolve({}) }) as ReactElement<Props>;
  const body = html.props.children as ReactElement<Props>;
  const bodyChildren = (body.props.children as ReactNode[]).filter(isValidElement);
  return { html, body, bodyChildren };
}

describe("RootLayout", () => {
  it("declares French as the document language and loads the brand font", () => {
    const { html } = renderLayout();
    expect(html.type).toBe("html");
    expect(html.props.lang).toBe("fr");
    expect(html.props.className).toContain("font-archivo-test");
  });

  it("puts the skip link first in the body, before the page content", () => {
    const { body, bodyChildren } = renderLayout();
    expect(body.type).toBe("body");
    expect(bodyChildren[0].type).toBe(SkipLink);
    expect(bodyChildren).toHaveLength(2);
  });
});

describe("metadata", () => {
  it("suffixes every page title with the product name", () => {
    expect(metadata.title).toEqual({ default: "KaizenFlow", template: "%s · KaizenFlow" });
  });

  it("describes the product in French", () => {
    expect(metadata.description).toMatch(/améliorer les processus/);
  });
});
