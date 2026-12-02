import type { ReactNode } from "react";
import SiteDocument from "@/components/site-document";
export { metadata, viewport } from "@/content/site-metadata";

export default function RootLayout({ children }: { children: ReactNode }) {
  return <SiteDocument lang="en">{children}</SiteDocument>;
}
