import type { Analysis, Locale, Tool } from "@/lib/types";

/**
 * Deterministic development-only fallback used solely when GEMINI_API_KEY
 * is not configured locally so engineers can test the complete UI flow.
 */
export function buildDevPreviewAnalysis(
  tool: Tool,
  localeOverride?: Locale,
): Analysis {
  const activeLocale = localeOverride ?? tool.locale;

  if (activeLocale === "ko") {
    return {
      riskScore: 78,
      hiddenSubtext:
        "상대방은 부드럽고 공손한 말투 뒤에 일방적인 조건 변경과 죄책감 유도를 숨겨 무상 양보를 끌어내려 합니다. 지금 급하게 맞춰주면 이번 건 손해로 끝나지 않고 앞으로의 기준 단가와 일정까지 계속 불리해집니다.",
      topTrap:
        "확정되지 않은 다음 기회나 관계를 미끼로 걸어, 정당한 비용과 기준을 말하기 어렵게 만드는 심리 함정입니다.",
      allTraps: [
        {
          name: "미래 기회 미끼",
          detail:
            "약속되지 않은 다음 계약이나 장기 협업을 슬쩍 언급해 지금 당장 공짜 양보를 끌어내려 합니다.",
        },
        {
          name: "촉박한 마감 압박",
          detail:
            "내부 보고나 당일 회신 기한을 앞세워 조건을 차분히 따져보고 역제안할 여유를 빼앗습니다.",
        },
        {
          name: "사정 · 죄책감 떠넘기기",
          detail:
            "상대의 예산 부족이나 일정 지연을 당신이 배려해 줘야 할 문제처럼 돌려 거절하기 부담스럽게 만듭니다.",
        },
      ],
      replyDiplomatic: `안녕하세요. 말씀해 주신 상황과 일정 충분히 이해했습니다.\n\n${tool.beforeAfterTable[0].shield}\n\n편하실 때 확인 후 회신 주시면 일정에 맞춰 깔끔하게 준비하겠습니다. 감사합니다.`,
      replyFirm: `안녕하세요. 보내주신 내용 잘 확인했습니다.\n\n${tool.beforeAfterTable[1].shield}\n\n기준이 확정되는 대로 바로 다음 단계 진행하겠습니다. 감사합니다.`,
      replyCounterOffer: `안녕하세요. 양쪽 모두 부담 없이 진행할 수 있는 현실적인 방법을 제안드립니다.\n\n${tool.beforeAfterTable[2].shield}\n\n위 방향 중 편하신 쪽을 알려주시면 그에 맞춰 바로 정리해 드리겠습니다. 감사합니다.`,
    };
  }

  return {
    riskScore: 78,
    hiddenSubtext:
      "Behind polite phrasing, the sender is testing whether urgency and implied goodwill will push you into conceding scope, price, or leverage without compensation. Agreeing reflexively resets the commercial baseline against you for every future interaction.",
    topTrap:
      "Bundling an unpriced concession with artificial urgency or implied future upside so saying no feels uncooperative.",
    allTraps: [
      {
        name: "Conditional Goodwill Bait",
        detail:
          "Hints at future business, smooth relationships, or internal advocacy to extract a free concession today.",
      },
      {
        name: "Compressed Decision Window",
        detail:
          "Uses a tight deadline to prevent you from checking your agreement, benchmarking value, or countering calmly.",
      },
      {
        name: "Burden Reversal",
        detail:
          "Frames the sender's budget or planning gap as a problem you are expected to absorb at your own expense.",
      },
    ],
    replyDiplomatic: `Hi,\n\nThanks for reaching out and sharing the context.\n\n${tool.beforeAfterTable[0].shield}\n\nLet me know which option works best and I'll lock it in right away.`,
    replyFirm: `Hi,\n\nAppreciate the update.\n\n${tool.beforeAfterTable[1].shield}\n\nOnce confirmed, we'll move forward immediately.`,
    replyCounterOffer: `Hi,\n\nHere's the cleanest way to hit your goal while keeping terms aligned:\n\n${tool.beforeAfterTable[2].shield}\n\nReply with your preferred option and I'll send the updated confirmation today.`,
  };
}
