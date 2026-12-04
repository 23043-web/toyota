import type { Metadata } from "next";
import { Instrument_Serif, Space_Grotesk } from "next/font/google";
import { SkipLink } from "@/components/ui/skip-link";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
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
