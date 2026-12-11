"use client";

import {
  AlertCircle,
  AlertTriangle,
  Check,
  CheckCircle2,
  Copy,
  Eye,
  EyeOff,
  FileSearch,
  FileText,
  FileUp,
  Image as ImageIcon,
  Loader2,
  Lock,
  Mail,
  Printer,
  Scale,
  ShieldAlert,
  Sparkles,
  Trash2,
  Unlock,
  X,
} from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { getContractSamples } from "@/lib/contract-analysis";
import { getCopy } from "@/lib/copy";
import type {
  ClauseSeverity,
  ContractAnalysis,
  ContractRiskGrade,
  PublicTool,
} from "@/lib/types";

const MAX_CONTRACT_CHARS = 25000;
const MAX_FILE_BYTES = 4 * 1024 * 1024; // 4MB

const ALLOWED_TYPES = new Set([
  "application/pdf",
  "image/jpeg",
  "image/jpg",
  "image/png",
  "image/webp",
]);

type InputTab = "text" | "file";

type ContractApiResponse = {
  analysis?: ContractAnalysis;
  preview?: boolean;
  remaining?: number;
  error?: string;
  errorCode?: string;
};

function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function isSupportedFile(file: File): boolean {
  const type = (file.type || "").toLowerCase();
  if (ALLOWED_TYPES.has(type)) return true;
  const name = file.name.toLowerCase();
  return (
    name.endsWith(".pdf") ||
    name.endsWith(".jpg") ||
    name.endsWith(".jpeg") ||
    name.endsWith(".png") ||
    name.endsWith(".webp")
  );
}

function gradeStyles(grade: ContractRiskGrade) {
  if (grade === "Safe") {
    return {
      bar: "bg-emerald-500",
      badge: "border-emerald-200 bg-emerald-50 text-emerald-800",
      scoreText: "text-emerald-700",
    };
  }
  if (grade === "Caution") {
    return {
      bar: "bg-amber-500",
      badge: "border-amber-200 bg-amber-50 text-amber-800",
      scoreText: "text-amber-700",
    };
  }
  if (grade === "High Risk") {
    return {
      bar: "bg-orange-600",
      badge: "border-orange-200 bg-orange-50 text-orange-800",
      scoreText: "text-orange-700",
    };
  }
  return {
    bar: "bg-rose-600",
    badge: "border-rose-300 bg-rose-50 text-rose-800",
    scoreText: "text-rose-700",
  };
}

function severityStyles(severity: ClauseSeverity) {
  if (severity === "Critical") {
    return "border-rose-300 bg-rose-50 text-rose-800";
  }
  if (severity === "High") {
    return "border-orange-200 bg-orange-50 text-orange-800";
  }
  return "border-amber-200 bg-amber-50 text-amber-800";
}

export function ContractXRayStudio({
  tool,
  checkoutUrl,
  isDev,
}: {
  tool: PublicTool;
  checkoutUrl: string | null;
  isDev: boolean;
}) {
  const copy = getCopy(tool.locale);
  const cs = copy.contractStudio;
  const samples = getContractSamples(tool.locale);

  const [tab, setTab] = useState<InputTab>("text");
  const [contractText, setContractText] = useState("");
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [contextNote, setContextNote] = useState("");
  const [dragActive, setDragActive] = useState(false);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [analysis, setAnalysis] = useState<ContractAnalysis | null>(null);
  const [isPreview, setIsPreview] = useState(false);
  const [unlocked, setUnlocked] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!modalOpen) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setModalOpen(false);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [modalOpen]);

  const charCount = contractText.length;
  const overLimit = charCount > MAX_CONTRACT_CHARS;

  function applySample(content: string) {
    setTab("text");
    setSelectedFile(null);
    setContractText(content);
    setError(null);
  }

  function handleFileSelection(file: File | null | undefined) {
    if (!file) return;
    if (!isSupportedFile(file)) {
      setError(cs.errorFileType);
      return;
    }
    if (file.size > MAX_FILE_BYTES) {
      setError(cs.errorFileSize);
      return;
    }
    setSelectedFile(file);
    setError(null);
  }

  async function handleScan() {
    const trimmedText = contractText.trim();

    if (tab === "text" && !trimmedText) {
      setError(cs.errorEmpty);
      return;
    }
    if (tab === "file" && !selectedFile) {
      setError(cs.errorEmpty);
      return;
    }
    if (trimmedText.length > MAX_CONTRACT_CHARS) {
      setError(cs.errorLength);
      return;
    }

    setLoading(true);
    setError(null);

    try {
      let response: Response;

      if (tab === "file" && selectedFile) {
        const formData = new FormData();
        formData.set("code", tool.code);
        formData.set("slug", tool.slug);
        formData.set("locale", tool.locale);
        formData.set("file", selectedFile);
        if (contextNote.trim()) {
          formData.set("contextNote", contextNote.trim());
        }

        response = await fetch("/api/analyze-contract", {
          method: "POST",
          body: formData,
        });
      } else {
        response = await fetch("/api/analyze-contract", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            code: tool.code,
            slug: tool.slug,
            locale: tool.locale,
            contractText: trimmedText,
          }),
        });
      }

      const data = (await response.json()) as ContractApiResponse;

      if (!response.ok) {
        if (response.status === 429 || data.errorCode === "rate_limited") {
          setError(cs.errorRate);
        } else if (response.status === 413 || data.errorCode === "file_size") {
          setError(cs.errorFileSize);
        } else if (data.errorCode === "file_type") {
          setError(cs.errorFileType);
        } else if (data.errorCode === "length") {
          setError(cs.errorLength);
        } else if (data.errorCode === "empty") {
          setError(cs.errorEmpty);
        } else {
          setError(cs.errorGeneric);
        }
        return;
      }

      if (!data.analysis) {
        setError(cs.errorGeneric);
        return;
      }

      setAnalysis(data.analysis);
      setIsPreview(Boolean(data.preview));
    } catch {
      setError(cs.errorGeneric);
    } finally {
      setLoading(false);
    }
  }

  async function copyText(id: string, text: string) {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      window.setTimeout(() => {
        setCopiedId((current) => (current === id ? null : current));
      }, 1800);
    } catch {
      // Clipboard unavailable in restricted context
    }
  }

  function buildAllRedlinesText(data: ContractAnalysis): string {
    return data.toxicClauses
      .map(
        (clause, index) =>
          `[${index + 1}. ${clause.clauseTitle}]\n${clause.redlineReplacement}`,
      )
      .join("\n\n");
  }

  function handlePrintReport() {
    if (typeof window !== "undefined") {
      window.print();
    }
  }

  const gStyles = analysis ? gradeStyles(analysis.riskGrade) : null;

  return (
    <div className="space-y-6">
      {/* INPUT COMPOSER CARD (hidden when printing report) */}
      <div className="print-hidden rounded-2xl border border-zinc-200/90 bg-white p-5 shadow-xs sm:p-6">
        {/* Top Row: Input Mode Tabs */}
        <div className="flex flex-col gap-3 border-b border-zinc-100 pb-4 sm:flex-row sm:items-center sm:justify-between">
          <div
            role="tablist"
            aria-label={tool.locale === "ko" ? "입력 방식 선택" : "Input mode"}
            className="inline-flex self-start rounded-xl border border-zinc-200 bg-zinc-100/80 p-1 text-xs font-medium"
          >
            <button
              type="button"
              role="tab"
              aria-selected={tab === "text"}
              onClick={() => {
                setTab("text");
                setError(null);
              }}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 transition-colors ${
                tab === "text"
                  ? "bg-white text-zinc-950 shadow-2xs"
                  : "text-zinc-500 hover:text-zinc-900"
              }`}
            >
              <FileText className="h-3.5 w-3.5" />
              {cs.tabText}
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={tab === "file"}
              onClick={() => {
                setTab("file");
                setError(null);
              }}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 transition-colors ${
                tab === "file"
                  ? "bg-white text-zinc-950 shadow-2xs"
                  : "text-zinc-500 hover:text-zinc-900"
              }`}
            >
              <FileUp className="h-3.5 w-3.5" />
              {cs.tabFile}
            </button>
          </div>

          <span className="font-mono text-[11px] text-zinc-400">
            PDF · JPG · PNG · WebP ≤ 4MB
          </span>
        </div>

        {/* 1-Click Realistic Sample Presets */}
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1 text-xs font-medium text-zinc-500">
            <Sparkles className="h-3.5 w-3.5 text-zinc-700" />
            {cs.sampleLabel}
          </span>
          {samples.map((preset) => (
            <button
              key={preset.id}
              type="button"
              onClick={() => applySample(preset.content)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-zinc-50 px-2.5 py-1 text-xs font-medium text-zinc-800 transition-colors hover:border-zinc-400 hover:bg-zinc-100"
            >
              <span className="rounded bg-zinc-900 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-white">
                {preset.badge}
              </span>
              {preset.label}
            </button>
          ))}
        </div>

        {/* Mode 1: Direct Contract Text Paste */}
        {tab === "text" ? (
          <div className="mt-4">
            <label
              htmlFor="contract-xray-text"
              className="block text-sm font-semibold text-zinc-950"
            >
              {cs.textLabel}
            </label>
            <textarea
              id="contract-xray-text"
              rows={9}
              maxLength={MAX_CONTRACT_CHARS + 500}
              value={contractText}
              onChange={(event) => {
                setContractText(event.target.value);
                if (error) setError(null);
              }}
              placeholder={cs.textPlaceholder}
              className="mt-2.5 w-full resize-y rounded-xl border border-zinc-200 bg-zinc-50/50 p-4 text-sm leading-relaxed text-zinc-950 placeholder:text-zinc-400 transition-colors focus:border-zinc-900 focus:bg-white focus:outline-none focus:ring-4 focus:ring-zinc-900/5"
            />
          </div>
        ) : (
          /* Mode 2: PDF / Image Multimodal Upload */
          <div className="mt-4 space-y-4">
            <div>
              <span className="block text-sm font-semibold text-zinc-950">
                {cs.fileLabel}
              </span>

              <input
                ref={fileInputRef}
                type="file"
                accept=".pdf,.jpg,.jpeg,.png,.webp,application/pdf,image/jpeg,image/png,image/webp"
                className="sr-only"
                onChange={(event) => {
                  handleFileSelection(event.target.files?.[0]);
                  event.target.value = "";
                }}
              />

              {selectedFile ? (
                <div className="mt-2.5 flex items-center justify-between gap-3 rounded-xl border border-zinc-300 bg-zinc-50 p-4">
                  <div className="flex min-w-0 items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-zinc-950 text-white">
                      {selectedFile.type === "application/pdf" ||
                      selectedFile.name.toLowerCase().endsWith(".pdf") ? (
                        <FileText className="h-5 w-5" />
                      ) : (
                        <ImageIcon className="h-5 w-5" />
                      )}
                    </div>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-zinc-950">
                        {selectedFile.name}
                      </p>
                      <p className="font-mono text-xs text-zinc-500">
                        {formatFileSize(selectedFile.size)} ·{" "}
                        {selectedFile.type || "document"}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedFile(null)}
                    className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-zinc-200 bg-white px-2.5 py-1.5 text-xs font-medium text-zinc-700 transition-colors hover:border-rose-300 hover:bg-rose-50 hover:text-rose-700"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    {cs.fileRemove}
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  onDragOver={(event) => {
                    event.preventDefault();
                    setDragActive(true);
                  }}
                  onDragLeave={() => setDragActive(false)}
                  onDrop={(event) => {
                    event.preventDefault();
                    setDragActive(false);
                    handleFileSelection(event.dataTransfer.files?.[0]);
                  }}
                  className={`mt-2.5 flex w-full flex-col items-center justify-center rounded-xl border-2 border-dashed px-6 py-10 text-center transition-colors ${
                    dragActive
                      ? "border-zinc-950 bg-zinc-100/80"
                      : "border-zinc-300 bg-zinc-50/50 hover:border-zinc-500 hover:bg-zinc-50"
                  }`}
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-full border border-zinc-200 bg-white text-zinc-800 shadow-2xs">
                    <FileUp className="h-5 w-5" />
                  </div>
                  <p className="mt-3 text-sm font-semibold text-zinc-900">
                    {cs.fileDropTitle}
                  </p>
                  <p className="mt-1 max-w-md text-xs leading-relaxed text-zinc-500">
                    {cs.fileDropHint}
                  </p>
                </button>
              )}
            </div>

            <div>
              <label
                htmlFor="contract-context-note"
                className="block text-xs font-semibold text-zinc-700"
              >
                {cs.fileNoteLabel}
              </label>
              <input
                id="contract-context-note"
                type="text"
                maxLength={500}
                value={contextNote}
                onChange={(event) => setContextNote(event.target.value)}
                placeholder={cs.fileNotePlaceholder}
                className="mt-1.5 h-10 w-full rounded-xl border border-zinc-200 bg-zinc-50/50 px-3.5 text-sm text-zinc-950 placeholder:text-zinc-400 focus:border-zinc-900 focus:bg-white focus:outline-none focus:ring-4 focus:ring-zinc-900/5"
              />
            </div>
          </div>
        )}

        {/* Action Footer */}
        <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3 text-xs">
            {tab === "text" ? (
              <span
                className={`font-mono ${
                  overLimit ? "font-semibold text-rose-600" : "text-zinc-500"
                }`}
              >
                {cs.chars(charCount)}
              </span>
            ) : (
              <span className="font-mono text-zinc-500">
                {selectedFile
                  ? `${formatFileSize(selectedFile.size)} / 4.00 MB`
                  : "MAX 4.00 MB"}
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={handleScan}
            disabled={loading}
            className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-xl bg-zinc-950 px-5 text-sm font-semibold text-white shadow-xs transition-all hover:bg-zinc-800 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                {cs.scanning}
              </>
            ) : (
              <>
                <FileSearch className="h-4 w-4" />
                {cs.scanCta}
              </>
            )}
          </button>
        </div>

        <p className="mt-3 text-xs leading-relaxed text-zinc-500">
          {cs.expectation}
        </p>

        {error && (
          <div
            role="alert"
            className="mt-4 flex items-start gap-2.5 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800"
          >
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}
      </div>

      {/* ANALYSIS RESULTS */}
      {analysis && gStyles && (
        <div className="space-y-6">
          {/* Print-Only Report Masthead */}
          <div className="print-only border-b-2 border-zinc-950 pb-4">
            <div className="flex items-baseline justify-between">
              <div className="font-mono text-lg font-bold tracking-tight text-zinc-950">
                ILBAEK · {tool.code}
              </div>
              <div className="font-mono text-xs text-zinc-600">
                ilbaek.com · Contract &amp; Terms Trap X-Ray Report
              </div>
            </div>
            <div className="mt-1 text-sm font-semibold text-zinc-800">
              {tool.title}
            </div>
          </div>

          {isPreview && (
            <div className="print-hidden rounded-xl border border-amber-200 bg-amber-50 px-4 py-2.5 text-xs text-amber-900">
              {cs.previewBanner}
            </div>
          )}

          {/* FREE SECTION 1: OVERALL RISK SCORE & GRADE */}
          <div className="print-report-surface print-avoid-break rounded-2xl border border-zinc-200/90 bg-white p-5 shadow-xs sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center rounded-md bg-zinc-100 px-2 py-0.5 font-mono text-[11px] font-semibold uppercase tracking-wide text-zinc-700">
                  {cs.freeKicker}
                </span>
                <h2 className="text-sm font-semibold text-zinc-950">
                  {cs.riskScoreTitle}
                </h2>
              </div>

              <span
                className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-xs font-semibold ${gStyles.badge}`}
              >
                <ShieldAlert className="h-3.5 w-3.5" />
                {cs.grades[analysis.riskGrade]}
              </span>
            </div>

            <div className="mt-4">
              <div className="flex items-baseline justify-between">
                <div className="flex items-baseline gap-1.5">
                  <span
                    className={`font-mono text-4xl font-bold tracking-tight ${gStyles.scoreText}`}
                  >
                    {analysis.riskScore}
                  </span>
                  <span className="font-mono text-sm text-zinc-400">/ 100</span>
                </div>
                <span className="font-mono text-xs text-zinc-500">
                  {tool.code}
                </span>
              </div>

              <div
                aria-label={`${cs.riskScoreTitle}: ${analysis.riskScore} / 100`}
                className="mt-3 h-2.5 w-full overflow-hidden rounded-full bg-zinc-100"
              >
                <div
                  className={`h-full rounded-full transition-all duration-500 ${gStyles.bar}`}
                  style={{ width: `${analysis.riskScore}%` }}
                />
              </div>

              <div className="mt-1.5 grid grid-cols-4 font-mono text-[10px] text-zinc-400">
                <span>0–25 · Safe</span>
                <span className="text-center">26–55 · Caution</span>
                <span className="text-center">56–80 · High Risk</span>
                <span className="text-right">81–100 · Do Not Sign</span>
              </div>
            </div>

            <p className="mt-5 rounded-xl border border-zinc-200/80 bg-zinc-50/70 p-4 text-sm leading-relaxed text-zinc-900">
              {analysis.executiveSummary}
            </p>
          </div>

          {/* FREE SECTION 2: TOP 3–5 TOXIC CLAUSES */}
          <div className="print-report-surface rounded-2xl border border-zinc-200/90 bg-white p-5 shadow-xs sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-100 pb-4">
              <div>
                <div className="flex items-center gap-2">
                  <span className="inline-flex items-center rounded-md bg-zinc-100 px-2 py-0.5 font-mono text-[11px] font-semibold uppercase tracking-wide text-zinc-700">
                    {cs.freeKicker}
                  </span>
                  <h2 className="text-base font-semibold text-zinc-950">
                    {cs.toxicTitle} ({analysis.toxicClauses.length})
                  </h2>
                </div>
                <p className="mt-1 text-xs text-zinc-500">{cs.toxicSubtitle}</p>
              </div>
            </div>

            <div className="mt-5 space-y-4">
              {analysis.toxicClauses.map((clause, index) => (
                <article
                  key={`${clause.id}-${index}`}
                  className="print-avoid-break rounded-xl border border-zinc-200/90 bg-zinc-50/40 p-4 sm:p-5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-xs font-bold text-zinc-400">
                        0{index + 1}
                      </span>
                      <h3 className="text-sm font-semibold text-zinc-950 sm:text-base">
                        {clause.clauseTitle}
                      </h3>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <span className="rounded-full border border-zinc-200 bg-white px-2.5 py-0.5 text-[11px] font-medium text-zinc-700">
                        {clause.trapType}
                      </span>
                      <span
                        className={`rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-semibold ${severityStyles(
                          clause.severity,
                        )}`}
                      >
                        {cs.severities[clause.severity]}
                      </span>
                    </div>
                  </div>

                  {/* Quoted Excerpt */}
                  <div className="mt-3.5 rounded-lg border-l-2 border-zinc-900 bg-white px-3.5 py-2.5">
                    <div className="font-mono text-[10px] font-semibold uppercase tracking-wider text-zinc-400">
                      {cs.quoteLabel}
                    </div>
                    <p className="mt-1 text-xs italic leading-relaxed text-zinc-700 sm:text-sm">
                      “{clause.originalQuote}”
                    </p>
                  </div>

                  {/* Worst-Case Scenario */}
                  <div className="mt-3 rounded-lg border border-rose-200/80 bg-rose-50/50 px-3.5 py-2.5">
                    <div className="flex items-center gap-1.5 text-[11px] font-semibold text-rose-700">
                      <AlertTriangle className="h-3.5 w-3.5 shrink-0" />
                      {cs.worstCaseLabel}
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-zinc-900 sm:text-sm">
                      {clause.worstCaseScenario}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* FREE SECTION 3: MISSING DEFENSIVE CLAUSES CHECKLIST */}
          <div className="print-report-surface print-avoid-break rounded-2xl border border-zinc-200/90 bg-white p-5 shadow-xs sm:p-6">
            <div className="border-b border-zinc-100 pb-4">
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center rounded-md bg-zinc-100 px-2 py-0.5 font-mono text-[11px] font-semibold uppercase tracking-wide text-zinc-700">
                  {cs.freeKicker}
                </span>
                <h2 className="text-base font-semibold text-zinc-950">
                  {cs.missingTitle}
                </h2>
              </div>
              <p className="mt-1 text-xs text-zinc-500">{cs.missingSubtitle}</p>
            </div>

            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {analysis.missingProtections.map((item, idx) => {
                const isMissing = item.status === "missing";
                return (
                  <li
                    key={`${item.clauseName}-${idx}`}
                    className="flex items-start gap-3 rounded-xl border border-zinc-200/80 bg-zinc-50/50 p-3.5"
                  >
                    <AlertCircle
                      className={`mt-0.5 h-4 w-4 shrink-0 ${
                        isMissing ? "text-rose-600" : "text-amber-600"
                      }`}
                    />
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-sm font-semibold text-zinc-950">
                          {item.clauseName}
                        </span>
                        <span
                          className={`rounded-full px-2 py-0.5 font-mono text-[10px] font-semibold uppercase ${
                            isMissing
                              ? "bg-rose-100 text-rose-800"
                              : "bg-amber-100 text-amber-800"
                          }`}
                        >
                          {isMissing ? cs.statusMissing : cs.statusWeak}
                        </span>
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-zinc-600">
                        {item.whyItMatters}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* PAID SECTION: REDLINES + NEGOTIATION EMAIL + PRINT/PDF */}
          <div className="print-report-surface relative overflow-hidden rounded-2xl border border-zinc-200/90 bg-white p-5 shadow-xs sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-100 pb-4">
              <div className="flex items-center gap-2">
                {unlocked ? (
                  <Unlock className="h-4 w-4 text-emerald-600" />
                ) : (
                  <Lock className="h-4 w-4 text-zinc-700" />
                )}
                <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-zinc-500">
                  {cs.paidKicker}
                </span>
                <span className="text-zinc-300">·</span>
                <span className="text-sm font-semibold text-zinc-950">
                  {cs.paidHeading}
                </span>
              </div>

              <div className="print-hidden flex flex-wrap items-center gap-2">
                {unlocked && (
                  <button
                    type="button"
                    onClick={handlePrintReport}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-900 bg-zinc-950 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-zinc-800"
                  >
                    <Printer className="h-3.5 w-3.5" />
                    {cs.printButton}
                  </button>
                )}

                {isDev && (
                  <button
                    type="button"
                    onClick={() => setUnlocked((prev) => !prev)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-amber-300 bg-amber-50 px-2.5 py-1.5 text-xs font-medium text-amber-900 transition-colors hover:bg-amber-100"
                  >
                    {unlocked ? (
                      <>
                        <EyeOff className="h-3.5 w-3.5" />
                        {tool.locale === "ko" ? "다시 잠그기" : "Re-lock Demo"}
                      </>
                    ) : (
                      <>
                        <Eye className="h-3.5 w-3.5" />
                        {copy.checkout.demo}
                      </>
                    )}
                  </button>
                )}

                {!unlocked && (
                  <button
                    type="button"
                    onClick={() => setModalOpen(true)}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-zinc-950 px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-zinc-800"
                  >
                    <Lock className="h-3 w-3" />
                    {copy.studio.unlock}
                  </button>
                )}
              </div>
            </div>

            <div className="relative mt-5">
              {/* Paid Body (blurred until unlocked) */}
              <div
                aria-hidden={!unlocked}
                className={
                  unlocked
                    ? "space-y-8"
                    : "pointer-events-none select-none space-y-8 blur-[6px] opacity-75"
                }
              >
                {/* 1. Redline Replacement Clauses */}
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="flex items-center gap-2 text-sm font-semibold text-zinc-950">
                      <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                      {cs.redlineTitle}
                    </h3>
                    <button
                      type="button"
                      onClick={() =>
                        copyText("all-redlines", buildAllRedlinesText(analysis))
                      }
                      className="print-hidden inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-2.5 py-1 text-xs font-medium text-zinc-700 transition-colors hover:border-zinc-400 hover:text-zinc-950"
                    >
                      {copiedId === "all-redlines" ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-600" />
                          {cs.redlineCopiedAll}
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          {cs.redlineCopyAll}
                        </>
                      )}
                    </button>
                  </div>

                  <div className="mt-3 space-y-3.5">
                    {analysis.toxicClauses.map((clause, index) => {
                      const copyKey = `redline-${clause.id}-${index}`;
                      return (
                        <div
                          key={copyKey}
                          className="print-avoid-break rounded-xl border border-emerald-200/80 bg-emerald-50/35 p-4"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-emerald-200/60 pb-2.5">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="font-mono text-[11px] font-semibold text-emerald-800">
                                {cs.redlineOriginal} 0{index + 1}
                              </span>
                              <span className="text-xs font-semibold text-zinc-950">
                                {clause.clauseTitle}
                              </span>
                            </div>
                            <button
                              type="button"
                              onClick={() =>
                                copyText(copyKey, clause.redlineReplacement)
                              }
                              className="print-hidden inline-flex items-center gap-1.5 rounded-md border border-emerald-300/80 bg-white px-2.5 py-1 text-xs font-medium text-zinc-800 transition-colors hover:border-emerald-500"
                            >
                              {copiedId === copyKey ? (
                                <>
                                  <Check className="h-3.5 w-3.5 text-emerald-600" />
                                  {cs.copied}
                                </>
                              ) : (
                                <>
                                  <Copy className="h-3.5 w-3.5" />
                                  {cs.copy}
                                </>
                              )}
                            </button>
                          </div>

                          <pre className="mt-3 whitespace-pre-wrap font-sans text-sm leading-relaxed text-zinc-950">
                            {clause.redlineReplacement}
                          </pre>

                          {clause.redlineRationale && (
                            <p className="mt-2.5 text-xs text-emerald-900/85">
                              → {clause.redlineRationale}
                            </p>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* 2. Deal-Preserving Negotiation Email Draft */}
                <div className="print-avoid-break">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="flex items-center gap-2 text-sm font-semibold text-zinc-950">
                      <Mail className="h-4 w-4 text-zinc-800" />
                      {cs.emailTitle}
                    </h3>
                    <button
                      type="button"
                      onClick={() =>
                        copyText(
                          "negotiation-email",
                          `${cs.emailSubject}: ${analysis.negotiationEmail.subject}\n\n${analysis.negotiationEmail.body}`,
                        )
                      }
                      className="print-hidden inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-2.5 py-1 text-xs font-medium text-zinc-700 transition-colors hover:border-zinc-400 hover:text-zinc-950"
                    >
                      {copiedId === "negotiation-email" ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-600" />
                          {cs.copied}
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          {cs.emailCopy}
                        </>
                      )}
                    </button>
                  </div>

                  <div className="mt-3 rounded-xl border border-zinc-200 bg-zinc-50/70 p-4 sm:p-5">
                    <div className="border-b border-zinc-200/80 pb-2.5 text-xs">
                      <span className="font-mono font-semibold uppercase tracking-wide text-zinc-500">
                        {cs.emailSubject}:{" "}
                      </span>
                      <span className="font-semibold text-zinc-950">
                        {analysis.negotiationEmail.subject}
                      </span>
                    </div>
                    <pre className="mt-3 whitespace-pre-wrap font-sans text-sm leading-relaxed text-zinc-900">
                      {analysis.negotiationEmail.body}
                    </pre>
                  </div>
                </div>

                {/* 3. Print / Save PDF Action Bar */}
                <div className="print-hidden flex flex-wrap items-center justify-between gap-3 rounded-xl border border-zinc-200 bg-zinc-50 p-4">
                  <div className="text-xs text-zinc-600">
                    {tool.locale === "ko"
                      ? "인쇄 창에서 대상을 'PDF로 저장'으로 선택하면 깔끔한 A4 리포트로 보관할 수 있습니다."
                      : "Choose 'Save as PDF' in your browser print dialog to export a clean A4 contract risk report."}
                  </div>
                  <button
                    type="button"
                    onClick={handlePrintReport}
                    className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-zinc-950 px-3.5 text-xs font-semibold text-white transition-colors hover:bg-zinc-800"
                  >
                    <Printer className="h-3.5 w-3.5" />
                    {cs.printButton}
                  </button>
                </div>
              </div>

              {/* Lock Overlay */}
              {!unlocked && (
                <div className="print-hidden absolute inset-0 flex items-center justify-center p-4">
                  <div className="w-full max-w-md rounded-2xl border border-zinc-200 bg-white/95 p-6 text-center shadow-lg backdrop-blur-sm">
                    <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-zinc-950 text-white">
                      <Lock className="h-4 w-4" />
                    </div>
                    <h3 className="mt-3 text-base font-semibold text-zinc-950">
                      {cs.checkoutTitle}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-zinc-600">
                      {cs.unlockHint}
                    </p>
                    <div className="mt-4 flex flex-col gap-2">
                      <button
                        type="button"
                        onClick={() => setModalOpen(true)}
                        className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-xl bg-zinc-950 px-4 text-sm font-medium text-white shadow-xs transition-colors hover:bg-zinc-800"
                      >
                        {cs.unlockCta}
                      </button>
                      {isDev && (
                        <button
                          type="button"
                          onClick={() => setUnlocked(true)}
                          className="inline-flex h-9 w-full items-center justify-center gap-1.5 rounded-xl border border-amber-300 bg-amber-50 px-4 text-xs font-medium text-amber-900 transition-colors hover:bg-amber-100"
                        >
                          <Eye className="h-3.5 w-3.5" />
                          {copy.checkout.demo}
                        </button>
                      )}
                    </div>
                    <p className="mt-2.5 font-mono text-[11px] text-zinc-400">
                      {copy.checkout.cadence}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Print-Only Footer */}
          <div className="print-only border-t border-zinc-300 pt-3 text-[10px] text-zinc-500">
            {cs.reportFooterNote}
          </div>
        </div>
      )}

      {/* LEGAL DISCLAIMER (Payment Processor Compliance — Always Visible) */}
      <div className="print-avoid-break rounded-2xl border border-zinc-200/90 bg-zinc-50/80 p-4 sm:p-5">
        <div className="flex items-start gap-3">
          <Scale className="mt-0.5 h-4 w-4 shrink-0 text-zinc-500" />
          <div className="space-y-1 text-xs leading-relaxed text-zinc-600">
            <div className="font-semibold text-zinc-800">
              {cs.disclaimerTitle}
            </div>
            <p>{cs.disclaimerBody}</p>
          </div>
        </div>
      </div>

      {/* $9 ONE-TIME CHECKOUT MODAL */}
      {modalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="ilbaek-contract-checkout-title"
          className="print-hidden fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/50 p-4 backdrop-blur-xs"
          onClick={() => setModalOpen(false)}
        >
          <div
            className="w-full max-w-md rounded-2xl border border-zinc-200 bg-white p-6 shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="font-mono text-[11px] font-medium text-zinc-500">
                  {tool.code} · {tool.hubCode}
                </span>
                <h3
                  id="ilbaek-contract-checkout-title"
                  className="mt-0.5 text-lg font-semibold text-zinc-950"
                >
                  {cs.checkoutTitle}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                aria-label={tool.locale === "ko" ? "닫기" : "Close modal"}
                className="rounded-lg p-1 text-zinc-400 transition-colors hover:bg-zinc-100 hover:text-zinc-700"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-4 flex items-baseline gap-2 rounded-xl border border-zinc-200/80 bg-zinc-50 px-4 py-3">
              <span className="font-mono text-3xl font-semibold text-zinc-950">
                {copy.checkout.price}
              </span>
              <span className="text-xs text-zinc-600">
                {copy.checkout.cadence}
              </span>
            </div>

            <p className="mt-4 text-sm text-zinc-600">{cs.checkoutLead}</p>

            <ul className="mt-3 space-y-2 text-xs text-zinc-700">
              {cs.checkoutItems.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-6 space-y-2.5">
              {checkoutUrl ? (
                <a
                  href={checkoutUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 w-full items-center justify-center rounded-xl bg-zinc-950 px-4 text-sm font-medium text-white transition-colors hover:bg-zinc-800"
                >
                  {copy.checkout.continue}
                </a>
              ) : (
                <div className="rounded-xl border border-zinc-200 bg-zinc-50 p-3 text-xs leading-relaxed text-zinc-600">
                  {copy.checkout.missing}
                </div>
              )}

              {isDev && (
                <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-3">
                  <button
                    type="button"
                    onClick={() => {
                      setUnlocked(true);
                      setModalOpen(false);
                    }}
                    className="inline-flex h-9 w-full items-center justify-center gap-1.5 rounded-lg bg-amber-500 px-3 text-xs font-semibold text-zinc-950 transition-colors hover:bg-amber-400"
                  >
                    <Eye className="h-3.5 w-3.5" />
                    {copy.checkout.demo}
                  </button>
                  <p className="mt-1.5 text-[11px] text-amber-900/80">
                    {copy.checkout.demoHint}
                  </p>
                </div>
              )}

              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="inline-flex h-9 w-full items-center justify-center rounded-xl border border-zinc-200 bg-white px-4 text-xs font-medium text-zinc-600 transition-colors hover:bg-zinc-50 hover:text-zinc-950"
              >
                {copy.checkout.later}
              </button>
            </div>

            <div className="mt-4 flex items-center justify-between border-t border-zinc-100 pt-3 text-[11px] text-zinc-500">
              <span>{copy.checkout.refund}</span>
              <Link
                href={`/${tool.locale}/legal/refund`}
                className="underline decoration-zinc-300 underline-offset-2 hover:text-zinc-900"
              >
                {copy.checkout.refundLink}
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
