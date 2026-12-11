import Link from "next/link";
import { BrandMark } from "@/components/BrandMark";
import { getCopy } from "@/lib/copy";
import type { Locale } from "@/lib/types";

export function SiteFooter({ locale }: { locale: Locale }) {
  const copy = getCopy(locale);

  return (
    <footer className="print-hidden mt-auto border-t border-zinc-200/80 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
          <div className="max-w-sm space-y-2.5">
            <Link href={`/${locale}`} className="inline-block">
              <BrandMark />
            </Link>
            <p className="text-sm leading-relaxed text-zinc-500">
              {copy.footerBlurb}
            </p>
            <a
              href="mailto:hello@ilbaek.com"
              className="inline-block font-mono text-xs text-zinc-600 underline decoration-zinc-300 underline-offset-4 transition-colors hover:text-zinc-950 hover:decoration-zinc-950"
            >
              {copy.footerContact}
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-zinc-500">
            <Link
              href={`/${locale}/legal/terms`}
              className="transition-colors hover:text-zinc-950"
            >
              {copy.terms}
            </Link>
            <Link
              href={`/${locale}/legal/privacy`}
              className="transition-colors hover:text-zinc-950"
            >
              {copy.privacy}
            </Link>
            <Link
              href={`/${locale}/legal/refund`}
              className="transition-colors hover:text-zinc-950"
            >
              {copy.refund}
            </Link>
            <a
              href="/llms.txt"
              className="text-xs transition-colors hover:text-zinc-950"
            >
              {locale === "ko" ? copy.directory : "/llms.txt"}
            </a>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-2 border-t border-zinc-100 pt-6 text-xs text-zinc-400 sm:flex-row sm:items-center sm:justify-between">
          <p>
            {locale === "ko"
              ? "© 2026 ILBAEK. 무단 전재 및 재배포 금지."
              : "© 2026 ILBAEK (ilbaek.com). All rights reserved."}
          </p>
          <p className="font-mono">
            {locale === "ko"
              ? "ILB-001 · ILB-002 · IQ × EQ 마이크로 도구 연구소"
              : "ILB-001 · ILB-002 · IQ × EQ Micro-Tool Lab"}
          </p>
        </div>
      </div>
    </footer>
  );
}
