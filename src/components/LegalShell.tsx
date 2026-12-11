import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { getCopy } from "@/lib/copy";
import type { Locale } from "@/lib/types";

export function LegalShell({
  locale,
  title,
  summary,
  children,
}: {
  locale: Locale;
  title: string;
  summary: string;
  children: React.ReactNode;
}) {
  const copy = getCopy(locale);

  return (
    <article className="mx-auto max-w-3xl px-4 pb-24 pt-10 sm:px-6 sm:pt-14">
      <Link
        href={`/${locale}`}
        className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-500 transition-colors hover:text-zinc-950"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        {copy.backHome}
      </Link>

      <header className="mt-6 border-b border-zinc-200 pb-6">
        <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-zinc-500">
          {copy.legalKicker}
        </div>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-zinc-950">
          {title}
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-zinc-600">{summary}</p>
        <p className="mt-3 font-mono text-xs text-zinc-400">
          {copy.legalUpdated} ·{" "}
          <a
            href="mailto:hello@ilbaek.com"
            className="underline decoration-zinc-300 underline-offset-4 hover:text-zinc-900"
          >
            hello@ilbaek.com
          </a>
        </p>
      </header>

      <div className="mt-8 space-y-7 text-sm leading-7 text-zinc-700 [&_h2]:mb-2 [&_h2]:text-base [&_h2]:font-semibold [&_h2]:text-zinc-950 [&_ul]:list-disc [&_ul]:space-y-1.5 [&_ul]:pl-5">
        {children}
      </div>
    </article>
  );
}
