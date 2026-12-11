"use client";

import { ArrowUpRight, Search, Shield, Sparkles, X } from "lucide-react";
import Link from "next/link";
import { useMemo, useRef, useState } from "react";
import { getCopy } from "@/lib/copy";
import type { Locale, ToolCard } from "@/lib/types";

type ScopeMode = "locale" | "all";

export function HomeCatalog({
  locale,
  tools,
}: {
  locale: Locale;
  tools: ToolCard[];
}) {
  const copy = getCopy(locale);
  const [query, setQuery] = useState("");
  const [scope, setScope] = useState<ScopeMode>("locale");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const inputRef = useRef<HTMLInputElement>(null);

  const localeTools = useMemo(
    () => tools.filter((t) => t.locale === locale),
    [tools, locale],
  );

  const baseList = scope === "all" ? tools : localeTools;

  const categories = useMemo(() => {
    const seen = new Set<string>();
    for (const item of baseList) {
      seen.add(item.category);
    }
    return Array.from(seen);
  }, [baseList]);

  const normalizedQuery = query.trim().toLowerCase();

  // If the user explicitly searches a specific code (e.g. ILB-001-16 on /en),
  // search across all 20 tools automatically so no code lookup ever hits a dead end.
  const effectiveList = useMemo(() => {
    const looksLikeSpecificCode = /^ilb-\d{3}-\d{1,2}$/i.test(query.trim());
    const pool = looksLikeSpecificCode ? tools : baseList;

    return pool.filter((tool) => {
      if (
        !looksLikeSpecificCode &&
        selectedCategory !== "all" &&
        tool.category !== selectedCategory
      ) {
        return false;
      }

      if (!normalizedQuery) return true;

      const haystack = [
        tool.code,
        tool.hubCode,
        tool.slug,
        tool.title,
        tool.category,
        tool.heroHeadline,
        tool.heroSubheadline,
        tool.metaDescription,
      ]
        .join(" ")
        .toLowerCase();

      return normalizedQuery
        .split(/\s+/)
        .every((token) => haystack.includes(token));
    });
  }, [baseList, normalizedQuery, query, selectedCategory, tools]);

  const allLabel = locale === "ko" ? "전체" : "All";
  const scopeLocaleLabel =
    locale === "ko"
      ? `한국어 (${localeTools.length})`
      : `English (${localeTools.length})`;
  const scopeAllLabel =
    locale === "ko"
      ? `전체 ${tools.length}개 (한국어·영어)`
      : `All ${tools.length} (EN + KO)`;

  return (
    <div className="mx-auto max-w-6xl px-4 pb-24 pt-12 sm:px-6 sm:pt-16">
      {/* Hero */}
      <section className="mx-auto max-w-3xl text-center">
        <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white px-3.5 py-1 text-xs font-medium text-zinc-700 shadow-2xs">
          <Shield className="h-3.5 w-3.5 text-zinc-900" />
          <span className="font-mono text-[11px] font-semibold tracking-tight text-zinc-950">
            ILB-001
          </span>
          <span className="text-zinc-300">·</span>
          <span>
            {locale === "ko"
              ? "속내·협상 방어 엔진 · $9 단건 결제"
              : "Subtext & Negotiation Shield · $9 one-time"}
          </span>
        </div>

        <h1 className="text-balance text-3xl font-semibold tracking-[-0.03em] text-zinc-950 sm:text-5xl sm:leading-[1.08]">
          {copy.heroTitle}
        </h1>

        <p className="mx-auto mt-4 max-w-2xl text-pretty text-base leading-relaxed text-zinc-600 sm:text-lg">
          {copy.heroBody}
        </p>

        {/* Live Search Bar */}
        <div className="mx-auto mt-8 max-w-xl">
          <label htmlFor="ilbaek-tool-search" className="sr-only">
            {copy.searchLabel}
          </label>
          <div className="group relative flex items-center rounded-xl border border-zinc-200/90 bg-white shadow-xs transition-all focus-within:border-zinc-900 focus-within:ring-4 focus-within:ring-zinc-900/5">
            <Search className="pointer-events-none ml-4 h-4 w-4 shrink-0 text-zinc-400 transition-colors group-focus-within:text-zinc-900" />
            <input
              ref={inputRef}
              id="ilbaek-tool-search"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={copy.searchPlaceholder}
              autoComplete="off"
              className="h-12 w-full bg-transparent px-3 text-sm text-zinc-950 placeholder:text-zinc-400 focus:outline-none"
            />
            {query ? (
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  inputRef.current?.focus();
                }}
                aria-label={locale === "ko" ? "검색어 지우기" : "Clear search"}
                className="mr-2.5 inline-flex h-7 w-7 items-center justify-center rounded-md text-zinc-400 transition-colors hover:bg-zinc-100 hover:text-zinc-700"
              >
                <X className="h-4 w-4" />
              </button>
            ) : (
              <span className="mr-3 hidden shrink-0 rounded-md border border-zinc-200 bg-zinc-50 px-2 py-0.5 font-mono text-[11px] text-zinc-500 sm:inline-block">
                ILB-001
              </span>
            )}
          </div>
          <div className="mt-2.5 flex flex-wrap items-center justify-center gap-1.5 text-xs text-zinc-500">
            <span>{locale === "ko" ? "빠른 검색:" : "Try:"}</span>
            {(locale === "ko"
              ? ["ILB-001", "연봉", "미수금", "환불", "추가 작업"]
              : ["ILB-001", "salary", "invoice", "scope creep", "refund"]
            ).map((suggestion) => (
              <button
                key={suggestion}
                type="button"
                onClick={() => setQuery(suggestion)}
                className="rounded-md border border-zinc-200/80 bg-white px-2 py-0.5 font-mono text-[11px] text-zinc-600 transition-colors hover:border-zinc-400 hover:text-zinc-950"
              >
                {suggestion}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Engine Banner */}
      <section className="mt-12 rounded-2xl border border-zinc-200/90 bg-white p-6 shadow-2xs sm:p-7">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="max-w-2xl space-y-1.5">
            <div className="flex items-center gap-2 text-xs font-medium text-zinc-500">
              <Sparkles className="h-3.5 w-3.5 text-zinc-900" />
              <span className="uppercase tracking-[0.12em]">
                {copy.featuredKicker}
              </span>
              <span className="text-zinc-300">·</span>
              <span className="font-mono text-zinc-700">ILB-001</span>
            </div>
            <h2 className="text-lg font-semibold tracking-tight text-zinc-950 sm:text-xl">
              {locale === "ko"
                ? "속내·협상 방어 엔진"
                : "Subtext & Negotiation Shield"}
            </h2>
            <p className="text-sm leading-relaxed text-zinc-600">
              {copy.featuredBody}
            </p>
          </div>

          <div className="grid shrink-0 grid-cols-3 gap-3 border-t border-zinc-100 pt-4 sm:border-l sm:border-t-0 sm:pl-6 sm:pt-0">
            <div>
              <div className="font-mono text-lg font-semibold text-zinc-950">
                20
              </div>
              <div className="text-[11px] text-zinc-500">
                {locale === "ko" ? "전용 도구" : "Live shields"}
              </div>
            </div>
            <div>
              <div className="font-mono text-lg font-semibold text-zinc-950">
                $9
              </div>
              <div className="text-[11px] text-zinc-500">
                {locale === "ko" ? "단건 결제" : "One-time"}
              </div>
            </div>
            <div>
              <div className="font-mono text-lg font-semibold text-zinc-950">
                {locale === "ko" ? "무료" : "Free"}
              </div>
              <div className="text-[11px] text-zinc-500">
                {locale === "ko" ? "위험도 분석" : "Risk score"}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Filter Bar */}
      <section className="mt-10">
        <div className="flex flex-col gap-4 border-b border-zinc-200/80 pb-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-sm font-semibold text-zinc-950">
              {copy.allTools}
            </span>
            <span className="rounded-full bg-zinc-100 px-2.5 py-0.5 font-mono text-xs text-zinc-600">
              {copy.resultCount(effectiveList.length)}
            </span>
          </div>

          <div className="inline-flex self-start rounded-lg border border-zinc-200 bg-zinc-100/80 p-0.5 text-xs font-medium">
            <button
              type="button"
              onClick={() => {
                setScope("locale");
                setSelectedCategory("all");
              }}
              className={`rounded-md px-3 py-1 transition-colors ${
                scope === "locale"
                  ? "bg-white text-zinc-950 shadow-2xs"
                  : "text-zinc-500 hover:text-zinc-900"
              }`}
            >
              {scopeLocaleLabel}
            </button>
            <button
              type="button"
              onClick={() => {
                setScope("all");
                setSelectedCategory("all");
              }}
              className={`rounded-md px-3 py-1 transition-colors ${
                scope === "all"
                  ? "bg-white text-zinc-950 shadow-2xs"
                  : "text-zinc-500 hover:text-zinc-900"
              }`}
            >
              {scopeAllLabel}
            </button>
          </div>
        </div>

        {/* Category Pills */}
        <div className="mt-4 flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => setSelectedCategory("all")}
            className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${
              selectedCategory === "all"
                ? "bg-zinc-950 text-white"
                : "border border-zinc-200 bg-white text-zinc-600 hover:border-zinc-400 hover:text-zinc-950"
            }`}
          >
            {allLabel}
          </button>
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setSelectedCategory(category)}
              className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                selectedCategory === category
                  ? "bg-zinc-950 text-white"
                  : "border border-zinc-200 bg-white text-zinc-600 hover:border-zinc-400 hover:text-zinc-950"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Grid */}
        {effectiveList.length === 0 ? (
          <div className="mt-8 rounded-2xl border border-dashed border-zinc-300 bg-white p-12 text-center">
            <p className="text-base font-medium text-zinc-900">
              {copy.emptyTitle}
            </p>
            <p className="mt-1.5 text-sm text-zinc-500">{copy.emptyBody}</p>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setSelectedCategory("all");
              }}
              className="mt-4 inline-flex items-center rounded-lg border border-zinc-200 bg-zinc-50 px-3.5 py-1.5 text-xs font-medium text-zinc-800 transition-colors hover:bg-zinc-100"
            >
              {locale === "ko" ? "필터 초기화" : "Reset search"}
            </button>
          </div>
        ) : (
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {effectiveList.map((tool) => (
              <Link
                key={tool.code}
                href={`/${tool.locale}/tools/${tool.slug}`}
                className="group flex flex-col justify-between rounded-2xl border border-zinc-200/90 bg-white p-5 transition-all duration-150 hover:-translate-y-0.5 hover:border-zinc-400 hover:shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-zinc-950"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] font-medium text-zinc-500">
                      {tool.code}
                    </span>
                    <div className="flex items-center gap-1.5">
                      {scope === "all" && (
                        <span className="rounded bg-zinc-100 px-1.5 py-0.5 font-mono text-[10px] font-semibold uppercase text-zinc-600">
                          {locale === "ko"
                            ? tool.locale === "ko"
                              ? "한국어"
                              : "영어"
                            : tool.locale}
                        </span>
                      )}
                      <span className="rounded-full border border-zinc-200/80 bg-zinc-50 px-2 py-0.5 text-[11px] text-zinc-600">
                        {tool.category}
                      </span>
                    </div>
                  </div>

                  <h3 className="mt-3 text-base font-semibold tracking-tight text-zinc-950 group-hover:text-zinc-900">
                    {tool.title}
                  </h3>

                  <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-zinc-600">
                    {tool.heroSubheadline}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-zinc-100 pt-3.5 text-xs">
                  <span className="font-mono font-medium text-zinc-500">
                    {locale === "ko" ? "$9 단건 결제" : "$9 one-time"}
                  </span>
                  <span className="inline-flex items-center gap-1 font-medium text-zinc-900 transition-transform group-hover:translate-x-0.5">
                    {copy.openShield}
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
