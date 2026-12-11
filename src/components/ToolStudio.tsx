"use client";

import {
  AlertTriangle,
  Check,
  Copy,
  Eye,
  EyeOff,
  Loader2,
  Lock,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Unlock,
  X,
} from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { riskBand } from "@/lib/analysis";
import { getCopy } from "@/lib/copy";
import type { Analysis, PublicTool, RiskBand } from "@/lib/types";

const MAX_CHARS = 4000;

type ReplyKey = "diplomatic" | "firm" | "counter";

type AnalyzeApiResponse = {
  analysis?: Analysis;
  preview?: boolean;
  remaining?: number;
  error?: string;
  errorCode?: string;
};

function riskStyles(band: RiskBand) {
  if (band === "low") {
    return {
      bar: "bg-emerald-500",
      badge: "border-emerald-200 bg-emerald-50 text-emerald-800",
      text: "text-emerald-700",
    };
  }
  if (band === "caution") {
    return {
      bar: "bg-amber-500",
      badge: "border-amber-200 bg-amber-50 text-amber-800",
      text: "text-amber-700",
    };
  }
  return {
    bar: "bg-rose-600",
    badge: "border-rose-200 bg-rose-50 text-rose-800",
    text: "text-rose-700",
  };
}

export function ToolStudio({
  tool,
  checkoutUrl,
  isDev,
}: {
  tool: PublicTool;
  checkoutUrl: string | null;
  isDev: boolean;
}) {
  const copy = getCopy(tool.locale);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [analysis, setAnalysis] = useState<Analysis | null>(null);
  const [isPreview, setIsPreview] = useState(false);
  const [unlocked, setUnlocked] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [activeReply, setActiveReply] = useState<ReplyKey>("diplomatic");
  const [copiedKey, setCopiedKey] = useState<ReplyKey | null>(null);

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

  const charCount = message.length;
  const overLimit = charCount > MAX_CHARS;

  function loadSample() {
    setMessage(tool.sampleInput);
    setError(null);
  }

  async function handleDecode() {
    const trimmed = message.trim();
    if (!trimmed) {
      setError(copy.studio.errorEmpty);
      return;
    }
    if (trimmed.length > MAX_CHARS) {
      setError(copy.studio.errorLength);
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const response = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          code: tool.code,
          slug: tool.slug,
          locale: tool.locale,
          message: trimmed,
        }),
      });

      const data = (await response.json()) as AnalyzeApiResponse;

      if (!response.ok) {
        if (response.status === 429 || data.errorCode === "rate_limited") {
          setError(copy.studio.errorRate);
        } else if (data.errorCode === "length") {
          setError(copy.studio.errorLength);
        } else if (data.errorCode === "empty") {
          setError(copy.studio.errorEmpty);
        } else {
          setError(copy.studio.errorGeneric);
        }
        return;
      }

      if (!data.analysis) {
        setError(copy.studio.errorGeneric);
        return;
      }

      setAnalysis(data.analysis);
      setIsPreview(Boolean(data.preview));
    } catch {
      setError(copy.studio.errorGeneric);
    } finally {
      setLoading(false);
    }
  }

  async function copyReply(key: ReplyKey, text: string) {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      window.setTimeout(() => {
        setCopiedKey((current) => (current === key ? null : current));
      }, 1800);
    } catch {
      // Clipboard API unavailable in restricted context
    }
  }

  const band = analysis ? riskBand(analysis.riskScore) : null;
  const styles = band ? riskStyles(band) : null;

  const replyOptions: Array<{ key: ReplyKey; label: string; body: string }> =
    analysis
      ? [
          {
            key: "diplomatic",
            label: copy.studio.diplomatic,
            body: analysis.replyDiplomatic,
          },
          {
            key: "firm",
            label: copy.studio.firm,
            body: analysis.replyFirm,
          },
          {
            key: "counter",
            label: copy.studio.counter,
            body: analysis.replyCounterOffer,
          },
        ]
      : [];

  const currentReply =
    replyOptions.find((item) => item.key === activeReply) ?? replyOptions[0];

  return (
    <div className="space-y-6">
      {/* Input Composer Card */}
      <div className="rounded-2xl border border-zinc-200/90 bg-white p-5 shadow-xs sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <label
            htmlFor="shield-message-input"
            className="text-sm font-semibold text-zinc-950"
          >
            {copy.studio.inputLabel}
          </label>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={loadSample}
              className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-1.5 text-xs font-medium text-zinc-800 transition-colors hover:border-zinc-400 hover:bg-zinc-100"
            >
              <Sparkles className="h-3.5 w-3.5 text-zinc-700" />
              {copy.studio.sample}
            </button>
          </div>
        </div>

        <textarea
          id="shield-message-input"
          rows={7}
          maxLength={MAX_CHARS + 200}
          value={message}
          onChange={(event) => {
            setMessage(event.target.value);
            if (error) setError(null);
          }}
          placeholder={tool.sampleInput}
          className="mt-3 w-full resize-y rounded-xl border border-zinc-200 bg-zinc-50/50 p-4 text-sm leading-relaxed text-zinc-950 placeholder:text-zinc-400 transition-colors focus:border-zinc-900 focus:bg-white focus:outline-none focus:ring-4 focus:ring-zinc-900/5"
        />

        <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3 text-xs">
            <span
              className={`font-mono ${
                overLimit ? "font-semibold text-rose-600" : "text-zinc-500"
              }`}
            >
              {copy.studio.chars(charCount)}
            </span>
            <span className="hidden text-zinc-300 sm:inline">·</span>
            <span className="hidden text-zinc-500 sm:inline">
              {copy.studio.expectation}
            </span>
          </div>

          <button
            type="button"
            onClick={handleDecode}
            disabled={loading}
            className="inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-xl bg-zinc-950 px-5 text-sm font-medium text-white shadow-xs transition-all hover:bg-zinc-800 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                {copy.studio.decoding}
              </>
            ) : (
              <>
                <ShieldCheck className="h-4 w-4" />
                {copy.studio.decode}
              </>
            )}
          </button>
        </div>

        <p className="mt-2.5 text-xs text-zinc-500 sm:hidden">
          {copy.studio.expectation}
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

      {/* Analysis Output */}
      {analysis && band && styles && (
        <div className="space-y-5">
          {isPreview && (
            <div className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-2.5 text-xs text-amber-900">
              {copy.studio.previewBanner}
            </div>
          )}

          {/* FREE VISIBLE SECTION */}
          <div className="rounded-2xl border border-zinc-200/90 bg-white p-5 shadow-xs sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center rounded-md bg-zinc-100 px-2 py-0.5 font-mono text-[11px] font-semibold uppercase tracking-wide text-zinc-700">
                  {tool.locale === "ko" ? "무료" : "FREE"}
                </span>
                <h2 className="text-sm font-semibold text-zinc-950">
                  {copy.studio.risk}
                </h2>
              </div>
              <span
                className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium ${styles.badge}`}
              >
                <ShieldAlert className="h-3.5 w-3.5" />
                {copy.studio.bands[band]}
              </span>
            </div>

            {/* Risk Meter */}
            <div className="mt-4">
              <div className="flex items-baseline justify-between">
                <div className="flex items-baseline gap-1.5">
                  <span
                    className={`font-mono text-4xl font-semibold tracking-tight ${styles.text}`}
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
                aria-label={`${copy.studio.risk}: ${analysis.riskScore} / 100`}
                className="mt-3 h-2.5 w-full overflow-hidden rounded-full bg-zinc-100"
              >
                <div
                  className={`h-full rounded-full transition-all duration-500 ${styles.bar}`}
                  style={{ width: `${analysis.riskScore}%` }}
                />
              </div>

              <div className="mt-1.5 flex justify-between font-mono text-[10px] text-zinc-400">
                <span>0 · {copy.studio.bands.low}</span>
                <span>50 · {copy.studio.bands.caution}</span>
                <span>100 · {copy.studio.bands.high}</span>
              </div>
            </div>

            {/* Hidden Subtext + #1 Trap */}
            <div className="mt-6 grid gap-4 md:grid-cols-2">
              <div className="rounded-xl border border-zinc-200/80 bg-zinc-50/70 p-4">
                <div className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
                  {copy.studio.subtext}
                </div>
                <p className="mt-2 text-sm leading-relaxed text-zinc-900">
                  {analysis.hiddenSubtext}
                </p>
              </div>

              <div className="rounded-xl border border-rose-200/80 bg-rose-50/50 p-4">
                <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-rose-700">
                  <AlertTriangle className="h-3.5 w-3.5" />
                  {copy.studio.topTrap}
                </div>
                <p className="mt-2 text-sm font-medium leading-relaxed text-zinc-950">
                  {analysis.topTrap}
                </p>
              </div>
            </div>
          </div>

          {/* PAID BLURRED PREVIEW / UNLOCKED SHIELD */}
          <div className="relative overflow-hidden rounded-2xl border border-zinc-200/90 bg-white p-5 shadow-xs sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-100 pb-4">
              <div className="flex items-center gap-2">
                {unlocked ? (
                  <Unlock className="h-4 w-4 text-emerald-600" />
                ) : (
                  <Lock className="h-4 w-4 text-zinc-700" />
                )}
                <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-zinc-500">
                  {copy.studio.paidKicker}
                </span>
                <span className="text-zinc-300">·</span>
                <span className="text-sm font-semibold text-zinc-950">
                  {copy.studio.traps}
                </span>
              </div>

              <div className="flex items-center gap-2">
                {isDev && (
                  <button
                    type="button"
                    onClick={() => setUnlocked((prev) => !prev)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-amber-300 bg-amber-50 px-2.5 py-1 text-xs font-medium text-amber-900 transition-colors hover:bg-amber-100"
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
              {/* Paid Content (blurred when locked) */}
              <div
                aria-hidden={!unlocked}
                className={
                  unlocked
                    ? "space-y-6"
                    : "pointer-events-none select-none space-y-6 blur-[6px] opacity-75"
                }
              >
                {/* 3 Tactics */}
                <div className="grid gap-3 md:grid-cols-3">
                  {analysis.allTraps.map((trap, index) => (
                    <div
                      key={`${trap.name}-${index}`}
                      className="rounded-xl border border-zinc-200/80 bg-zinc-50/70 p-4"
                    >
                      <div className="font-mono text-[11px] font-semibold text-zinc-400">
                        0{index + 1}
                      </div>
                      <h3 className="mt-1 text-sm font-semibold text-zinc-950">
                        {trap.name}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-zinc-600">
                        {trap.detail}
                      </p>
                    </div>
                  ))}
                </div>

                {/* 3 Strategic Replies */}
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    {replyOptions.map((option) => (
                      <button
                        key={option.key}
                        type="button"
                        onClick={() => setActiveReply(option.key)}
                        className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                          activeReply === option.key
                            ? "bg-zinc-950 text-white"
                            : "border border-zinc-200 bg-white text-zinc-600 hover:border-zinc-400 hover:text-zinc-950"
                        }`}
                      >
                        {option.label}
                      </button>
                    ))}
                  </div>

                  {currentReply && (
                    <div className="mt-3 rounded-xl border border-zinc-200 bg-zinc-50/60 p-4">
                      <div className="flex items-center justify-between gap-2 border-b border-zinc-200/70 pb-2.5">
                        <span className="text-xs font-semibold text-zinc-800">
                          {currentReply.label}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            copyReply(currentReply.key, currentReply.body)
                          }
                          className="inline-flex items-center gap-1.5 rounded-md border border-zinc-200 bg-white px-2.5 py-1 text-xs font-medium text-zinc-700 transition-colors hover:border-zinc-400 hover:text-zinc-950"
                        >
                          {copiedKey === currentReply.key ? (
                            <>
                              <Check className="h-3.5 w-3.5 text-emerald-600" />
                              {copy.studio.copied}
                            </>
                          ) : (
                            <>
                              <Copy className="h-3.5 w-3.5" />
                              {copy.studio.copy}
                            </>
                          )}
                        </button>
                      </div>
                      <pre className="mt-3 whitespace-pre-wrap font-sans text-sm leading-relaxed text-zinc-900">
                        {currentReply.body}
                      </pre>
                    </div>
                  )}
                </div>
              </div>

              {/* Lock Overlay */}
              {!unlocked && (
                <div className="absolute inset-0 flex items-center justify-center p-4">
                  <div className="w-full max-w-md rounded-2xl border border-zinc-200 bg-white/95 p-6 text-center shadow-lg backdrop-blur-sm">
                    <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-zinc-950 text-white">
                      <Lock className="h-4 w-4" />
                    </div>
                    <h3 className="mt-3 text-base font-semibold text-zinc-950">
                      {copy.checkout.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-zinc-600">
                      {copy.studio.unlockHint}
                    </p>
                    <div className="mt-4 flex flex-col gap-2">
                      <button
                        type="button"
                        onClick={() => setModalOpen(true)}
                        className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-xl bg-zinc-950 px-4 text-sm font-medium text-white shadow-xs transition-colors hover:bg-zinc-800"
                      >
                        {copy.studio.unlock}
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
        </div>
      )}

      {/* $9 One-Time Checkout Modal */}
      {modalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="ilbaek-checkout-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/50 p-4 backdrop-blur-xs"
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
                  id="ilbaek-checkout-title"
                  className="mt-0.5 text-lg font-semibold text-zinc-950"
                >
                  {copy.checkout.title}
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

            <p className="mt-4 text-sm text-zinc-600">{copy.checkout.lead}</p>

            <ul className="mt-3 space-y-2 text-xs text-zinc-700">
              {copy.checkout.items.map((item) => (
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
