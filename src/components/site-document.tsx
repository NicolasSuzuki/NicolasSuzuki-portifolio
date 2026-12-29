import type { ReactNode } from "react";
import "@/app/globals.css";
import "@/app/project-motion.css";
import "@/app/monogram-motion.css";

export default function SiteDocument({ lang, children }: { lang: "pt-BR" | "en"; children: ReactNode }) {
  return (
    <html lang={lang}>
      <head>
        <link rel="preload" href="/fonts/dm-sans-latin.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <link rel="preload" href="/fonts/manrope-latin.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
      </head>
      <body>{children}</body>
    </html>
  );
}
