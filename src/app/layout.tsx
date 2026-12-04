import type { Metadata } from "next";
import { Archivo } from "next/font/google";
import { SkipLink } from "@/components/ui/skip-link";
import "./globals.css";

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  axes: ["wdth"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "KaizenFlow",
    template: "%s · KaizenFlow",
  },
  description:
    "Signaler les problèmes, suivre leur résolution et améliorer les processus en continu.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fr" className={`${archivo.variable} h-full antialiased`}>
      <body className="min-h-dvh flex flex-col">
        <SkipLink />
        {children}
      </body>
    </html>
  );
}
