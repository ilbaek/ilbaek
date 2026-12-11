import type { Metadata } from "next";
import { SITE_NAME, SITE_URL } from "@/lib/seo";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "ILBAEK — One-Time IQ & EQ Micro-Tools for High-Stakes Blind Spots",
    template: "%s | ILBAEK",
  },
  description:
    "ILBAEK is a one-time micro-tool lab powered by sharp logic (IQ) and psychological insight (EQ) to prevent daily blind spots and costly losses. Live engines: ILB-001 Subtext & Negotiation Shield and ILB-002 Contract & Terms Trap X-Ray.",
  applicationName: SITE_NAME,
  openGraph: {
    siteName: SITE_NAME,
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-[#fafafa] text-zinc-950 font-sans">
        {children}
      </body>
    </html>
  );
}
