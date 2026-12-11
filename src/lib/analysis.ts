import type { Analysis, RiskBand, Trap } from "@/lib/types";

export function riskBand(score: number): RiskBand {
  if (score <= 33) return "low";
  if (score <= 66) return "caution";
  return "high";
}

function isTrap(value: unknown): value is Trap {
  if (!value || typeof value !== "object") return false;
  const trap = value as Record<string, unknown>;
  return typeof trap.name === "string" && typeof trap.detail === "string";
}

export function parseAnalysis(raw: unknown): Analysis | null {
  if (!raw || typeof raw !== "object") return null;
  const data = raw as Record<string, unknown>;
  const score = Number(data.riskScore);
  if (!Number.isFinite(score)) return null;
  if (typeof data.hiddenSubtext !== "string" || !data.hiddenSubtext.trim()) return null;
  if (typeof data.topTrap !== "string" || !data.topTrap.trim()) return null;
  if (typeof data.replyDiplomatic !== "string" || !data.replyDiplomatic.trim()) return null;
  if (typeof data.replyFirm !== "string" || !data.replyFirm.trim()) return null;
  if (typeof data.replyCounterOffer !== "string" || !data.replyCounterOffer.trim()) return null;
  if (!Array.isArray(data.allTraps)) return null;

  const traps = data.allTraps.filter(isTrap).slice(0, 3).map((trap) => ({
    name: trap.name.trim(),
    detail: trap.detail.trim(),
  }));
  if (traps.length < 3) return null;

  return {
    riskScore: Math.max(0, Math.min(100, Math.round(score))),
    hiddenSubtext: data.hiddenSubtext.trim(),
    topTrap: data.topTrap.trim(),
    allTraps: [traps[0], traps[1], traps[2]],
    replyDiplomatic: data.replyDiplomatic.trim(),
    replyFirm: data.replyFirm.trim(),
    replyCounterOffer: data.replyCounterOffer.trim(),
  };
}

export function extractJson(text: string): unknown {
  const trimmed = text.trim();
  const fenced = trimmed.match(/```(?:json)?\s*([\s\S]*?)```/i);
  const body = fenced?.[1]?.trim() ?? trimmed;
  return JSON.parse(body);
}
