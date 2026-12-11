import Link from "next/link";
import { Suspense } from "react";
import { BrandMark } from "@/components/BrandMark";
import { LocaleSwitcher } from "@/components/LocaleSwitcher";
import { getCopy } from "@/lib/copy";
import type { Locale } from "@/lib/types";

function LocaleSwitcherFallback({ locale }: { locale: Locale }) {
  return (
    <div className="inline-flex items-center rounded-lg border border-zinc-200 bg-zinc-100/80 p-0.5 text-xs font-medium">
      <span
        className={`rounded-md px-2.5 py-1 ${
          locale === "en" ? "bg-white text-zinc-950 shadow-2xs" : "text-zinc-500"
        }`}
      >
        EN
      </span>
      <span
        className={`rounded-md px-2.5 py-1 ${
          locale === "ko" ? "bg-white text-zinc-950 shadow-2xs" : "text-zinc-500"
        }`}
      >
        한국어
      </span>
    </div>
  );
}

export function SiteHeader({ locale }: { locale: Locale }) {
  const copy = getCopy(locale);

  return (
    <header className="print-hidden sticky top-0 z-40 border-b border-zinc-200/80 bg-white/85 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 sm:px-6">
        <div className="flex items-center gap-4">
          <Link
            href={`/${locale}`}
            className="focus:outline-none focus-visible:ring-2 focus-visible:ring-zinc-950 rounded-md"
          >
            <BrandMark />
          </Link>
          <span className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-zinc-200 bg-zinc-50 px-2.5 py-0.5 font-mono text-[11px] font-medium text-zinc-600">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            ILB-001 · ILB-002
          </span>
        </div>

        <nav className="flex items-center gap-4 sm:gap-6">
          <Link
            href={`/${locale}`}
            className="text-sm font-medium text-zinc-600 transition-colors hover:text-zinc-950"
          >
            {copy.allTools}
          </Link>
          <Link
            href={`/${locale}/legal/refund`}
            className="hidden sm:inline text-sm text-zinc-500 transition-colors hover:text-zinc-950"
          >
            {copy.refund}
          </Link>
          <Suspense fallback={<LocaleSwitcherFallback locale={locale} />}>
            <LocaleSwitcher locale={locale} label={copy.languageLabel} />
          </Suspense>
        </nav>
      </div>
    </header>
  );
}
