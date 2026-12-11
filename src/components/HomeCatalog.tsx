"use client";

import {
  ArrowRight,
  ArrowUpRight,
  Brain,
  FileSearch,
  Globe,
  Search,
  Shield,
  Sparkles,
  Swords,
  X,
} from "lucide-react";
import Link from "next/link";
import { useMemo, useRef, useState } from "react";
import { getCopy } from "@/lib/copy";
import type { Locale, ToolCard } from "@/lib/types";

type ScopeMode = "locale" | "all";
type EngineFilter = "all" | "ILB-001" | "ILB-002";

type RoadmapEntry = {
  code: string;
  tag: string;
  title: string;
  description: string;
  icon: "globe" | "brain" | "swords";
};

function getRoadmap(locale: Locale): readonly RoadmapEntry[] {
  if (locale === "ko") {
    return [
      {
        code: "ILB-003",
        tag: "IQ · 성장 감사",
        title: "URL GEO & Conversion Auditor",
        description:
          "랜딩페이지 URL 하나로 AI 검색(GEO) 인용 가능성, 전환 이탈 구간, 카피 논리 허점을 정밀 감사하고 즉시 수정안을 제시합니다.",
        icon: "globe",
      },
      {
        code: "ILB-004",
        tag: "IQ × EQ · 의사결정",
        title: "Cognitive Bias & Pre-Mortem Matrix",
        description:
          "투자·창업·이직 등 중대한 결정 전 확증편향과 매몰비용 오류를 찾아내고, 6개월 뒤 실패 시나리오(프리모텀)와 사전 방어책을 설계합니다.",
        icon: "brain",
      },
      {
        code: "ILB-005",
        tag: "EQ · 실전 시뮬레이션",
        title: "Adversarial Negotiation Sparring",
        description:
          "연봉 협상·단가 인상·계약 갱신 전 까다로운 상대방 페르소나와 실전처럼 스파링하며 약한 논리와 감정적 흔들림을 미리 교정합니다.",
        icon: "swords",
      },
    ];
  }

  return [
    {
      code: "ILB-003",
      tag: "IQ · Growth Audit",
      title: "URL GEO & Conversion Auditor",
      description:
        "Audit any landing page URL for AI answer-engine (GEO) visibility, conversion friction, and value-prop blind spots with prioritized fixes.",
      icon: "globe",
    },
    {
      code: "ILB-004",
      tag: "IQ × EQ · Decision Lab",
      title: "Cognitive Bias & Pre-Mortem Matrix",
      description:
        "Stress-test high-stakes bets before committing—expose confirmation bias, sunk-cost traps, and realistic failure modes with pre-mortem safeguards.",
      icon: "brain",
    },
    {
      code: "ILB-005",
      tag: "EQ · Live Sparring",
      title: "Adversarial Negotiation Sparring",
      description:
        "Rehearse tough salary, pricing, or contract negotiations against an adversarial counterpart that exposes weak framing before the real call.",
      icon: "swords",
    },
  ];
}

function RoadmapIcon({ icon }: { icon: RoadmapEntry["icon"] }) {
  if (icon === "globe") return <Globe className="h-4 w-4 text-zinc-500" />;
  if (icon === "brain") return <Brain className="h-4 w-4 text-zinc-500" />;
  return <Swords className="h-4 w-4 text-zinc-500" />;
}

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
  const [engineFilter, setEngineFilter] = useState<EngineFilter>("all");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const inputRef = useRef<HTMLInputElement>(null);
  const directoryRef = useRef<HTMLElement>(null);

  const localeTools = useMemo(
    () => tools.filter((t) => t.locale === locale),
    [tools, locale],
  );

  const ilb001Count = useMemo(
    () => tools.filter((t) => t.hubCode === "ILB-001" && t.locale === locale).length,
    [tools, locale],
  );
  const ilb002Count = useMemo(
    () => tools.filter((t) => t.hubCode === "ILB-002" && t.locale === locale).length,
    [tools, locale],
  );

  const baseList = useMemo(() => {
    const scoped = scope === "all" ? tools : localeTools;
    if (engineFilter === "all") return scoped;
    return scoped.filter((t) => t.hubCode === engineFilter);
  }, [engineFilter, localeTools, scope, tools]);

  const categories = useMemo(() => {
    const seen = new Set<string>();
    for (const item of baseList) {
      seen.add(item.category);
    }
    return Array.from(seen);
  }, [baseList]);

  const normalizedQuery = query.trim().toLowerCase();

  const effectiveList = useMemo(() => {
    const looksLikeSpecificCode = /^ilb-\d{3}(?:-\d{1,2})?$/i.test(
      query.trim(),
    );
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

  const roadmap = getRoadmap(locale);
  const allLabel = locale === "ko" ? "전체" : "All";
  const scopeLocaleLabel =
    locale === "ko"
      ? `한국어 (${localeTools.length})`
      : `English (${localeTools.length})`;
  const scopeAllLabel =
    locale === "ko"
      ? `전체 ${tools.length}개 (한국어·영어)`
      : `All ${tools.length} (EN + KO)`;

  const ilb001FlagshipHref =
    locale === "ko"
      ? "/ko/tools/client-email-decoder"
      : "/en/tools/decode-client-email";
  const ilb002FlagshipHref = `/${locale}/tools/contract-trap-xray`;

  function focusEngineDirectory(engine: EngineFilter) {
    setEngineFilter(engine);
    setSelectedCategory("all");
    setQuery("");
    directoryRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <div className="mx-auto max-w-6xl px-4 pb-24 pt-12 sm:px-6 sm:pt-16">
      {/* Hero */}
      <section className="mx-auto max-w-3xl text-center">
        <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white px-3.5 py-1 text-xs font-medium text-zinc-700 shadow-2xs">
          <Sparkles className="h-3.5 w-3.5 text-zinc-900" />
          <span className="font-mono text-[11px] font-semibold tracking-tight text-zinc-950">
            ILBAEK LAB
          </span>
          <span className="text-zinc-300">·</span>
          <span>{copy.heroBadge}</span>
        </div>

        <h1 className="text-balance text-3xl font-semibold tracking-[-0.03em] text-zinc-950 sm:text-5xl sm:leading-[1.1]">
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
                ILB-001 · 002
              </span>
            )}
          </div>
          <div className="mt-2.5 flex flex-wrap items-center justify-center gap-1.5 text-xs text-zinc-500">
            <span>{locale === "ko" ? "빠른 검색:" : "Try:"}</span>
            {(locale === "ko"
              ? ["ILB-002", "계약서", "협찬", "NDA", "ILB-001", "연봉"]
              : ["ILB-002", "contract", "NDA", "creator", "ILB-001", "salary"]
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

      {/* Live Engines Side-by-Side Showcase */}
      <section className="mt-14">
        <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-zinc-500">
              {copy.liveEnginesKicker}
            </div>
            <h2 className="mt-1 text-xl font-semibold tracking-tight text-zinc-950 sm:text-2xl">
              {copy.liveEnginesTitle}
            </h2>
          </div>
          <p className="max-w-md text-xs leading-relaxed text-zinc-500 sm:text-right">
            {copy.liveEnginesBody}
          </p>
        </div>

        <div className="mt-5 grid gap-5 lg:grid-cols-2">
          {/* ILB-001 Live Engine Card */}
          <div className="flex flex-col justify-between rounded-2xl border border-zinc-200/90 bg-white p-6 shadow-2xs transition-all hover:border-zinc-400 hover:shadow-xs">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-zinc-950 text-white">
                    <Shield className="h-4 w-4" />
                  </span>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs font-semibold text-zinc-950">
                        ILB-001
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-2 py-0.5 font-mono text-[10px] font-semibold uppercase text-emerald-700">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                        LIVE
                      </span>
                    </div>
                    <div className="text-[11px] text-zinc-500">
                      {locale === "ko"
                        ? "EQ 심리 통찰 · 메시지 협상 방어"
                        : "EQ Insight · High-Stakes Messaging"}
                    </div>
                  </div>
                </div>
                <span className="rounded-full border border-zinc-200 bg-zinc-50 px-2.5 py-0.5 font-mono text-[11px] font-medium text-zinc-700">
                  {copy.priceLabel}
                </span>
              </div>

              <h3 className="mt-5 text-lg font-semibold tracking-tight text-zinc-950 sm:text-xl">
                {locale === "ko"
                  ? "Subtext & Negotiation Shield (속내·협상 방어)"
                  : "Subtext & Negotiation Shield"}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                {locale === "ko"
                  ? "클라이언트 압박, 무상 추가 요청, 미수금 지연, 연봉 협상 메시지 뒤에 숨은 진짜 의도와 심리 함정을 해독하고, 단가와 관계를 지키는 3가지 실전 답장을 생성합니다."
                  : "Decode client pressure, scope creep, lowball offers, unpaid invoices, and polite threats—get the hidden subtext free, plus 3 psychological tactics and send-ready replies."}
              </p>

              <div className="mt-4 flex flex-wrap gap-1.5 text-[11px] text-zinc-600">
                {(locale === "ko"
                  ? [
                      `전용 도구 ${ilb001Count}종`,
                      "무료 위험도·속내 진단",
                      "실전 답장 3종 복사",
                    ]
                  : [
                      `${ilb001Count} live scenarios`,
                      "Free subtext & risk score",
                      "3 send-ready reply scripts",
                    ]
                ).map((chip) => (
                  <span
                    key={chip}
                    className="rounded-md border border-zinc-200/80 bg-zinc-50 px-2 py-0.5 font-mono"
                  >
                    {chip}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-zinc-100 pt-4">
              <Link
                href={ilb001FlagshipHref}
                className="inline-flex h-10 items-center justify-center gap-2 rounded-xl bg-zinc-950 px-4 text-xs font-semibold text-white transition-colors hover:bg-zinc-800"
              >
                {locale === "ko" ? "ILB-001 바로 실행" : "Launch ILB-001"}
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <button
                type="button"
                onClick={() => focusEngineDirectory("ILB-001")}
                className="inline-flex h-10 items-center justify-center gap-1.5 rounded-xl border border-zinc-200 bg-white px-3.5 text-xs font-medium text-zinc-700 transition-colors hover:border-zinc-400 hover:text-zinc-950"
              >
                {locale === "ko"
                  ? `세부 도구 ${ilb001Count}개 보기`
                  : `Browse ${ilb001Count} pages`}
              </button>
            </div>
          </div>

          {/* ILB-002 Live Engine Card */}
          <div className="relative flex flex-col justify-between rounded-2xl border-2 border-zinc-950 bg-white p-6 shadow-xs transition-all hover:shadow-sm">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-zinc-950 text-white">
                    <FileSearch className="h-4 w-4" />
                  </span>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs font-semibold text-zinc-950">
                        ILB-002
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-2 py-0.5 font-mono text-[10px] font-semibold uppercase text-emerald-700">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                        LIVE · NEW
                      </span>
                    </div>
                    <div className="text-[11px] text-zinc-500">
                      {locale === "ko"
                        ? "IQ 논리 감사 · 계약서·약관 멀티모달 X-Ray"
                        : "IQ Structural Audit · Multimodal Contract X-Ray"}
                    </div>
                  </div>
                </div>
                <span className="rounded-full bg-zinc-950 px-2.5 py-0.5 font-mono text-[11px] font-medium text-white">
                  {copy.priceLabel}
                </span>
              </div>

              <h3 className="mt-5 text-lg font-semibold tracking-tight text-zinc-950 sm:text-xl">
                {locale === "ko"
                  ? "Contract & Terms Trap X-Ray (계약서·약관 독소조항 X-Ray)"
                  : "Contract & Terms Trap X-Ray"}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                {locale === "ko"
                  ? "계약서 텍스트나 PDF·사진(최대 4MB)을 올리면 종합 위험도와 독소조항 TOP 3~5, 누락된 필수 방어 조항을 무료로 투시하고, 바로 복붙할 안전 수정 조항과 협상 이메일·PDF 리포트를 제공합니다."
                  : "Paste contract text or upload a PDF/image (up to 4MB) to expose toxic clauses, worst-case loss scenarios, and missing protections for free—then unlock copy-paste redlines, negotiation email, and PDF report."}
              </p>

              <div className="mt-4 flex flex-wrap gap-1.5 text-[11px] text-zinc-600">
                {(locale === "ko"
                  ? [
                      "텍스트 · PDF · 이미지(4MB)",
                      "독소조항 TOP 3~5 무료 공개",
                      "수정 조항 · 협상 메일 · PDF 인쇄",
                    ]
                  : [
                      "Text + PDF / Image (4MB)",
                      "Free TOP 3–5 trap X-Ray",
                      "Redlines · Email · PDF Print",
                    ]
                ).map((chip) => (
                  <span
                    key={chip}
                    className="rounded-md border border-zinc-200/80 bg-zinc-50 px-2 py-0.5 font-mono"
                  >
                    {chip}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-zinc-100 pt-4">
              <Link
                href={ilb002FlagshipHref}
                className="inline-flex h-10 items-center justify-center gap-2 rounded-xl bg-zinc-950 px-4 text-xs font-semibold text-white transition-colors hover:bg-zinc-800"
              >
                {locale === "ko"
                  ? "계약서 X-Ray 무료 분석"
                  : "Launch Contract X-Ray"}
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <button
                type="button"
                onClick={() => focusEngineDirectory("ILB-002")}
                className="inline-flex h-10 items-center justify-center gap-1.5 rounded-xl border border-zinc-200 bg-white px-3.5 text-xs font-medium text-zinc-700 transition-colors hover:border-zinc-400 hover:text-zinc-950"
              >
                {locale === "ko"
                  ? `계약 유형별 ${ilb002Count}개 보기`
                  : `Browse ${ilb002Count} contract pages`}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Filterable Tool Directory */}
      <section ref={directoryRef} id="directory" className="mt-14 scroll-mt-20">
        <div className="flex flex-col gap-4 border-b border-zinc-200/80 pb-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-sm font-semibold text-zinc-950">
              {copy.allTools}
            </span>
            <span className="rounded-full bg-zinc-100 px-2.5 py-0.5 font-mono text-xs text-zinc-600">
              {copy.resultCount(effectiveList.length)}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Engine Filter */}
            <div className="inline-flex rounded-lg border border-zinc-200 bg-zinc-100/80 p-0.5 text-xs font-medium">
              {(
                [
                  { key: "all", label: locale === "ko" ? "전체 엔진" : "All" },
                  { key: "ILB-001", label: "ILB-001" },
                  { key: "ILB-002", label: "ILB-002" },
                ] as const
              ).map((item) => (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => {
                    setEngineFilter(item.key);
                    setSelectedCategory("all");
                  }}
                  className={`rounded-md px-2.5 py-1 font-mono transition-colors ${
                    engineFilter === item.key
                      ? "bg-white text-zinc-950 shadow-2xs"
                      : "text-zinc-500 hover:text-zinc-900"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            {/* Locale Scope Toggle */}
            <div className="inline-flex rounded-lg border border-zinc-200 bg-zinc-100/80 p-0.5 text-xs font-medium">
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
                setEngineFilter("all");
                setSelectedCategory("all");
              }}
              className="mt-4 inline-flex items-center rounded-lg border border-zinc-200 bg-zinc-50 px-3.5 py-1.5 text-xs font-medium text-zinc-800 transition-colors hover:bg-zinc-100"
            >
              {locale === "ko" ? "필터 초기화" : "Reset search"}
            </button>
          </div>
        ) : (
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {effectiveList.map((tool) => {
              const isContract = tool.hubCode === "ILB-002";
              return (
                <Link
                  key={tool.code}
                  href={`/${tool.locale}/tools/${tool.slug}`}
                  className="group flex flex-col justify-between rounded-2xl border border-zinc-200/90 bg-white p-5 transition-all duration-150 hover:-translate-y-0.5 hover:border-zinc-400 hover:shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-zinc-950"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-medium text-zinc-500">
                        {isContract ? (
                          <FileSearch className="h-3.5 w-3.5 text-zinc-900" />
                        ) : (
                          <Shield className="h-3.5 w-3.5 text-zinc-500" />
                        )}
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
                        <span
                          className={`rounded-full px-2 py-0.5 text-[11px] ${
                            isContract
                              ? "border border-zinc-900/15 bg-zinc-950 text-white"
                              : "border border-zinc-200/80 bg-zinc-50 text-zinc-600"
                          }`}
                        >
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
              );
            })}
          </div>
        )}
      </section>

      {/* Coming Soon Roadmap */}
      <section className="mt-20 border-t border-zinc-200/80 pt-14">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-zinc-500">
              {copy.roadmapKicker}
            </div>
            <h2 className="mt-1 text-xl font-semibold tracking-tight text-zinc-950 sm:text-2xl">
              {copy.roadmapTitle}
            </h2>
          </div>
          <p className="max-w-md text-xs leading-relaxed text-zinc-500 sm:text-right">
            {copy.roadmapBody}
          </p>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {roadmap.map((item) => (
            <div
              key={item.code}
              className="flex flex-col justify-between rounded-2xl border border-dashed border-zinc-300/90 bg-zinc-50/70 p-5"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-zinc-200 bg-white">
                      <RoadmapIcon icon={item.icon} />
                    </span>
                    <span className="font-mono text-xs font-semibold text-zinc-700">
                      {item.code}
                    </span>
                  </div>
                  <span className="rounded-full border border-zinc-200 bg-white px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-zinc-500">
                    Coming Soon
                  </span>
                </div>

                <h3 className="mt-4 text-base font-semibold tracking-tight text-zinc-900">
                  {item.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-zinc-600">
                  {item.description}
                </p>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-zinc-200/70 pt-3 font-mono text-[11px] text-zinc-500">
                <span>{item.tag}</span>
                <span>{locale === "ko" ? "연구 개발 중" : "In R&D"}</span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
