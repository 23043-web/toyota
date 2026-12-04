import type { Metadata } from "next";
import localFont from "next/font/local";
import { SkipLink } from "@/components/ui/skip-link";
import "./globals.css";

// Keep cold starts independent of third-party font hosts. The OFL licenses
// travel next to the original, unmodified Latin WOFF2 subsets.
const spaceGrotesk = localFont({
  src: "./fonts/space-grotesk-latin.woff2",
  variable: "--font-space-grotesk",
  weight: "300 700",
  display: "swap",
});

const instrumentSerif = localFont({
  src: [
    {
      path: "./fonts/instrument-serif-latin.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "./fonts/instrument-serif-latin-italic.woff2",
      weight: "400",
      style: "italic",
    },
  ],
  variable: "--font-instrument-serif",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Musée des Réussites de l’Humanité · 2006—2046",
    template: "%s · Musée des Réussites",
  },
  description:
    "Explorez quarante ans de réussites humaines, des archives documentées aux futurs possibles, dans un musée accessible et immersif.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fr" className={`${spaceGrotesk.variable} ${instrumentSerif.variable} h-full antialiased`}>
      <body className="min-h-dvh flex flex-col">
        <SkipLink />
        {children}
      </body>
    </html>
  );
}
