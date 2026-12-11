import type { Metadata } from "next";
import { SITE_NAME, SITE_URL } from "@/lib/seo";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "ILBAEK — What hidden friction do you want to solve?",
    template: "%s | ILBAEK",
  },
  description:
    "ILBAEK is an independent micro-service hub for high-stakes messages. Decode hidden subtext and leverage with ILB-001, the Subtext & Negotiation Shield.",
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
