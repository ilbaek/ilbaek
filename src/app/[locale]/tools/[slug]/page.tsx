import { ArrowLeft, ArrowUpRight, FileSearch, Shield } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ContractXRayStudio } from "@/components/ContractXRayStudio";
import { ToolStudio } from "@/components/ToolStudio";
import {
  getAllToolParams,
  getRelatedTools,
  getToolBySlug,
  toPublicTool,
} from "@/data/tools";
import { resolveCheckoutUrl } from "@/lib/checkout";
import { getCopy, isLocale } from "@/lib/copy";
import { buildToolJsonLd, buildToolMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return getAllToolParams();
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isLocale(locale)) return {};
  const tool = getToolBySlug(locale, slug);
  if (!tool) return {};
  return buildToolMetadata(tool);
}

export default async function ToolDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) {
    notFound();
  }

  const tool = getToolBySlug(locale, slug);
  if (!tool) {
    notFound();
  }

  const copy = getCopy(locale);
  const publicTool = toPublicTool(tool);
  const related = getRelatedTools(tool, 4);
  const checkoutUrl = resolveCheckoutUrl(tool);
  const jsonLd = buildToolJsonLd(tool);
  const isDev = process.env.NODE_ENV !== "production";
  const isContractEngine = tool.hubCode === "ILB-002";

  return (
    <div className="mx-auto max-w-4xl px-4 pb-24 pt-8 sm:px-6 sm:pt-12">
      {/* Structured Data: SoftwareApplication + FAQPage */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />

      {/* Breadcrumb & Tool Meta */}
      <div className="print-hidden flex flex-wrap items-center justify-between gap-3">
        <Link
          href={`/${locale}`}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-500 transition-colors hover:text-zinc-950"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          {copy.backHome}
        </Link>

        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200 bg-white px-2.5 py-0.5 font-mono text-[11px] font-semibold text-zinc-800">
            {isContractEngine ? (
              <FileSearch className="h-3 w-3 text-zinc-900" />
            ) : (
              <Shield className="h-3 w-3 text-zinc-900" />
            )}
            {tool.code}
          </span>
          <span className="rounded-full border border-zinc-200 bg-zinc-50 px-2.5 py-0.5 text-[11px] font-medium text-zinc-600">
            {tool.category}
          </span>
          <span className="rounded-full bg-zinc-950 px-2.5 py-0.5 font-mono text-[11px] font-medium text-white">
            {copy.priceLabel}
          </span>
        </div>
      </div>

      {/* Hero */}
      <header className="print-hidden mt-6 space-y-3">
        <h1 className="text-balance text-2xl font-semibold tracking-[-0.025em] text-zinc-950 sm:text-4xl sm:leading-[1.12]">
          {tool.heroHeadline}
        </h1>
        <p className="max-w-3xl text-pretty text-base leading-relaxed text-zinc-600">
          {tool.heroSubheadline}
        </p>
      </header>

      {/* Interactive Analysis Studio */}
      <section className="mt-8">
        {isContractEngine ? (
          <ContractXRayStudio
            tool={publicTool}
            checkoutUrl={checkoutUrl}
            isDev={isDev}
          />
        ) : (
          <ToolStudio
            tool={publicTool}
            checkoutUrl={checkoutUrl}
            isDev={isDev}
          />
        )}
      </section>

      {/* Answer-First Summary (AEO / GEO) */}
      <section className="print-hidden mt-14 rounded-2xl border border-zinc-200/90 bg-white p-6 shadow-2xs sm:p-7">
        <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-zinc-500">
          {copy.answerKicker}
        </div>
        <p className="mt-2.5 text-base leading-relaxed text-zinc-900">
          {tool.answerFirstSummary}
        </p>
      </section>

      {/* 3-Row Before / After Comparison Table */}
      <section className="print-hidden mt-14">
        <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-zinc-500">
          {copy.compareKicker}
        </div>
        <h2 className="mt-1.5 text-xl font-semibold tracking-tight text-zinc-950 sm:text-2xl">
          {isContractEngine ? copy.contractCompareTitle : copy.compareTitle}
        </h2>

        <div className="mt-5 overflow-hidden rounded-2xl border border-zinc-200/90 bg-white shadow-2xs">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-zinc-200 bg-zinc-50/90 text-xs font-semibold text-zinc-600">
                  <th className="w-1/5 px-4 py-3.5">
                    {isContractEngine
                      ? copy.contractCompareSituation
                      : copy.compareSituation}
                  </th>
                  <th className="w-2/5 px-4 py-3.5 text-rose-700">
                    {isContractEngine
                      ? copy.contractCompareBad
                      : copy.compareAmateur}
                  </th>
                  <th className="w-2/5 px-4 py-3.5 text-emerald-800">
                    {isContractEngine
                      ? copy.contractCompareGood
                      : copy.compareShield}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-100">
                {tool.beforeAfterTable.map((row) => (
                  <tr key={row.label} className="align-top">
                    <td className="px-4 py-4 font-medium text-zinc-950">
                      {row.label}
                    </td>
                    <td className="px-4 py-4 leading-relaxed text-zinc-500">
                      “{row.amateur}”
                    </td>
                    <td className="bg-emerald-50/30 px-4 py-4 font-medium leading-relaxed text-zinc-900">
                      “{row.shield}”
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 4 FAQs */}
      <section className="print-hidden mt-14">
        <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-zinc-500">
          {copy.faqKicker}
        </div>
        <h2 className="mt-1.5 text-xl font-semibold tracking-tight text-zinc-950 sm:text-2xl">
          {isContractEngine ? copy.contractFaqTitle : copy.faqTitle}
        </h2>

        <dl className="mt-5 divide-y divide-zinc-200/80 rounded-2xl border border-zinc-200/90 bg-white px-6 shadow-2xs">
          {tool.faqs.map((faq) => (
            <div key={faq.question} className="py-5">
              <dt className="text-sm font-semibold text-zinc-950 sm:text-base">
                {faq.question}
              </dt>
              <dd className="mt-2 text-sm leading-relaxed text-zinc-600">
                {faq.answer}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Related Tools */}
      {related.length > 0 && (
        <section className="print-hidden mt-16 border-t border-zinc-200/80 pt-12">
          <h2 className="text-lg font-semibold tracking-tight text-zinc-950">
            {copy.relatedTitle}
          </h2>
          <p className="mt-1 text-sm text-zinc-500">{copy.relatedBody}</p>

          <div className="mt-5 grid gap-3.5 sm:grid-cols-2">
            {related.map((item) => (
              <Link
                key={item.code}
                href={`/${item.locale}/tools/${item.slug}`}
                className="group flex items-start justify-between gap-3 rounded-xl border border-zinc-200/90 bg-white p-4 transition-all hover:border-zinc-400 hover:shadow-xs"
              >
                <div>
                  <span className="font-mono text-[11px] text-zinc-500">
                    {item.code}
                  </span>
                  <h3 className="mt-1 text-sm font-semibold text-zinc-950">
                    {item.title}
                  </h3>
                  <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-zinc-600">
                    {item.heroSubheadline}
                  </p>
                </div>
                <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-zinc-400 transition-transform group-hover:translate-x-0.5 group-hover:text-zinc-950" />
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
