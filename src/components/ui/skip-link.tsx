/** Lets keyboard users jump past the header straight to the page content (WCAG 2.4.1). */
export function SkipLink({ targetId = "contenu" }: Readonly<{ targetId?: string }>) {
  return (
    <a
      href={`#${targetId}`}
      className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-sm focus:bg-warn focus:px-4 focus:py-3 focus:text-base focus:font-semibold focus:text-machine-900"
    >
      Aller au contenu
    </a>
  );
}
