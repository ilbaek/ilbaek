import type { Locale, RiskBand } from "@/lib/types";

const copy = {
  en: {
    homeTitle: "ILBAEK — What hidden friction do you want to solve?",
    homeDescription:
      "ILBAEK is a micro-service hub for high-stakes messages. ILB-001, the Subtext & Negotiation Shield, decodes leverage and drafts a $9 reply that protects your price, scope, and dignity.",
    heroTitle: "What hidden friction do you want to solve?",
    heroBody:
      "ILBAEK is a library of one-time micro-tools. Each tool takes a real message and returns the move underneath it, plus a reply you can send. Start with ILB-001, the Subtext & Negotiation Shield.",
    featuredKicker: "Featured engine",
    featuredBody:
      "Twenty pages, one engine. ILB-001 reads client pressure, lowball offers, unpaid invoices, and polite threats, then hands you a boundary that still sounds like you.",
    openShield: "Open this shield",
    allTools: "All tools",
    resultCount: (count: number) =>
      count === 1 ? "1 tool" : `${count} tools`,
    emptyTitle: "No tool matches that search.",
    emptyBody: "Try a keyword such as invoice, salary, or refund, or a code such as ILB-001.",
    searchPlaceholder: "Search tools or codes, e.g. ILB-001",
    searchLabel: "Search ILBAEK tools",
    languageLabel: "Language",
    footerBlurb: "Independent micro-tools for messages that carry leverage.",
    footerContact: "hello@ilbaek.com",
    terms: "Terms",
    privacy: "Privacy",
    refund: "Refunds",
    directory: "AI directory",
    relatedTitle: "Related ILBAEK tools",
    relatedBody: "Same engine, a different pressure point. Each page is a $9 one-time unlock.",
    answerKicker: "Answer first",
    compareKicker: "Before / after",
    compareTitle: "Weak amateur reply vs. ILBAEK strategic shield",
    compareSituation: "Moment",
    compareAmateur: "Weak amateur reply",
    compareShield: "ILBAEK strategic shield reply",
    faqKicker: "Questions",
    faqTitle: "Before you paste the message",
    backHome: "All tools",
    notFoundTitle: "This page is not in the hub.",
    notFoundBody: "The code or link does not match a live ILBAEK tool.",
    notFoundAction: "Back to ILBAEK",
    priceLabel: "$9 one-time",
    studio: {
      inputLabel: "Paste the message",
      sample: "Try Realistic Sample",
      decode: "Decode Now (Free)",
      decoding: "Reading the leverage…",
      chars: (used: number) => `${used.toLocaleString("en-US")} / 4,000`,
      expectation:
        "Free: risk score, hidden subtext, and the #1 trap. $9 one-time: three tactics and three send-ready replies.",
      risk: "Manipulation risk",
      subtext: "What they actually mean",
      topTrap: "The trap that matters most",
      paidKicker: "Paid shield",
      traps: "Three tactics and leverage gaps",
      diplomatic: "Warm and diplomatic",
      firm: "Firm, zero guilt",
      counter: "Counter-offer and price anchor",
      unlock: "$9 One-Time Unlock",
      unlockHint: "Unlock the tactics and the three scripts for this message.",
      copy: "Copy",
      copied: "Copied",
      errorGeneric: "The analysis did not complete. Try again in a moment.",
      errorRate: "This network has hit the free limit of 10 decodes an hour. Try again later.",
      errorLength: "Paste a message under 4,000 characters.",
      errorEmpty: "Paste a message, or load the realistic sample.",
      previewBanner:
        "Development preview. GEMINI_API_KEY is not set, so this is a sample reading, not a live model response.",
      bands: {
        low: "Low risk",
        caution: "Caution",
        high: "High manipulation risk",
      } satisfies Record<RiskBand, string>,
    },
    checkout: {
      title: "Unlock this shield",
      price: "$9",
      cadence: "One-time unlock. No subscription.",
      lead: "You get the three tactics and the three send-ready scripts for this exact message.",
      items: [
        "Three psychological tactics and the leverage gap in each",
        "A warm diplomatic boundary you can send as-is",
        "A firm reply with zero apology for having a price",
        "A counter-offer that anchors scope, fee, or terms",
      ],
      continue: "Continue to secure checkout",
      later: "Not now",
      missing:
        "Online checkout is not connected yet. Email hello@ilbaek.com with this tool code and we will send a payment link.",
      refund: "14-day refund on the digital unlock.",
      refundLink: "Read the refund policy",
      demo: "Preview Demo Unlock",
      demoHint: "Visible only in development. Toggles the paid section without a payment.",
    },
    legalUpdated: "Last updated 11 December 2026",
    legalKicker: "ILBAEK · Legal",
  },
  ko: {
    homeTitle: "ILBAEK — 말 속에 숨은 진짜 의도, 10초 만에 해독하세요",
    homeDescription:
      "ILBAEK은 일과 돈이 걸린 민감한 메시지를 분석하는 마이크로 툴 허브입니다. ILB-001 속내·협상 방어 엔진으로 상대의 숨은 의도를 파악하고, 단가·범위·체면을 지키는 실전 답장을 $9에 받아보세요.",
    heroTitle: "말 속에 숨은 진짜 의도, 10초 만에 해독하세요",
    heroBody:
      "클라이언트 압박, 무상 추가 요청, 미수금 지연, 연봉 협상까지. 받은 메시지를 붙여넣으면 상대의 속내와 숨은 함정을 짚어주고, 바로 보낼 수 있는 전략 답장 3가지를 만들어 드립니다.",
    featuredKicker: "대표 엔진",
    featuredBody:
      "상황별 전용 도구 20개, 핵심 엔진은 하나입니다. ILB-001이 공손한 압박과 불리한 조건을 정확히 걸러내고, 관계를 지키면서도 손해 보지 않는 답장을 제안합니다.",
    openShield: "바로 사용하기",
    allTools: "전체 도구",
    resultCount: (count: number) => `${count}개 도구`,
    emptyTitle: "검색 결과가 없습니다.",
    emptyBody:
      "연봉, 미수금, 추가 작업, 환불 같은 키워드나 ILB-001 코드를 입력해 보세요.",
    searchPlaceholder: "키워드 또는 코드 검색 (예: 추가 작업, 연봉, ILB-001)",
    searchLabel: "ILBAEK 도구 검색",
    languageLabel: "언어 전환",
    footerBlurb: "일과 돈이 걸린 민감한 메시지를 위한 실전 협상 도구.",
    footerContact: "hello@ilbaek.com",
    terms: "이용약관",
    privacy: "개인정보처리방침",
    refund: "환불 정책",
    directory: "AI 디렉터리",
    relatedTitle: "함께 많이 쓰는 ILBAEK 도구",
    relatedBody:
      "같은 ILB-001 엔진으로 다른 협상 상황도 해결해 보세요. 필요한 건만 $9 단건 결제입니다.",
    answerKicker: "핵심 요약",
    compareKicker: "답장 전 · 후 비교",
    compareTitle: "손해 보는 초보 답장 vs. ILBAEK 전략 방어 답장",
    compareSituation: "상황",
    compareAmateur: "손해 보는 초보 답장",
    compareShield: "ILBAEK 전략 방어 답장",
    faqKicker: "자주 묻는 질문",
    faqTitle: "메시지를 입력하기 전에",
    backHome: "전체 도구 보기",
    notFoundTitle: "요청하신 페이지를 찾을 수 없습니다.",
    notFoundBody:
      "입력하신 코드나 주소가 현재 제공 중인 ILBAEK 도구와 일치하지 않습니다.",
    notFoundAction: "홈으로 돌아가기",
    priceLabel: "$9 단건 결제",
    studio: {
      inputLabel: "상대방에게 받은 메시지를 붙여넣으세요",
      sample: "실제 사례 불러오기",
      decode: "무료로 속내 해독하기",
      decoding: "상대의 속내와 함정을 분석하고 있어요…",
      chars: (used: number) => `${used.toLocaleString("ko-KR")} / 4,000자`,
      expectation:
        "무료: 위험도 점수 · 진짜 속내 · 핵심 함정 1개 | $9 단건 결제: 심리 전술 3종 · 실전 답장 3종",
      risk: "심리적 압박 · 손해 위험도",
      subtext: "상대가 진짜로 원하는 것",
      topTrap: "지금 가장 조심해야 할 함정",
      paidKicker: "전체 리포트",
      traps: "상대의 심리 전술 3가지 · 실전 답장 3종",
      diplomatic: "부드러운 거절",
      firm: "단호한 선 긋기",
      counter: "역제안 · 단가 방어",
      unlock: "답장 3종 전체 잠금 해제 ($9)",
      unlockHint:
        "심리 전술 3가지 분석과 복사해서 바로 보낼 수 있는 전략 답장 3종이 열립니다.",
      copy: "복사하기",
      copied: "복사 완료",
      errorGeneric:
        "분석 중 일시적인 오류가 발생했습니다. 잠시 후 다시 시도해 주세요.",
      errorRate:
        "무료 분석은 시간당 10회까지 이용 가능합니다. 잠시 후 다시 시도해 주세요.",
      errorLength: "메시지는 최대 4,000자까지 입력할 수 있어요.",
      errorEmpty:
        "분석할 메시지를 붙여넣거나 '실제 사례 불러오기'를 눌러보세요.",
      previewBanner:
        "개발 모드 미리보기입니다. GEMINI_API_KEY가 설정되지 않아 샘플 분석 결과를 보여주고 있습니다.",
      bands: {
        low: "안전",
        caution: "주의 필요",
        high: "심리적 압박 · 손해 위험 높음",
      } satisfies Record<RiskBand, string>,
    },
    checkout: {
      title: "전체 리포트 잠금 해제",
      price: "$9",
      cadence: "단건 결제 · 정기 구독 없음",
      lead: "방금 분석한 메시지에 맞춘 심리 전술 3가지와 바로 복사해 보낼 수 있는 답장 3종을 모두 열어드립니다.",
      items: [
        "상대가 사용한 심리 압박 전술 3가지와 대응 포인트",
        "관계는 지키면서 선을 긋는 '부드러운 거절' 답장",
        "죄책감 없이 기준을 세우는 '단호한 선 긋기' 답장",
        "금액·범위·일정을 되찾는 '역제안 · 단가 방어' 답장",
      ],
      continue: "안전 결제로 이동하기 ($9)",
      later: "다음에 하기",
      missing:
        "온라인 결제창이 아직 연결되지 않았습니다. 도구 코드를 적어 hello@ilbaek.com으로 메일을 보내주시면 결제 링크를 바로 안내해 드립니다.",
      refund: "결제 후 14일 이내 100% 환불 보장",
      refundLink: "환불 정책 보기",
      demo: "개발용 잠금 해제 미리보기",
      demoHint:
        "개발 환경에서만 표시됩니다. 결제 없이 유료 영역을 바로 확인할 수 있습니다.",
    },
    legalUpdated: "최종 개정일: 2026년 12월 11일",
    legalKicker: "ILBAEK · 정책 및 약관",
  },
} as const;

export type Copy = (typeof copy)[Locale];

export function getCopy(locale: Locale): Copy {
  return copy[locale];
}

export function isLocale(value: string): value is Locale {
  return value === "en" || value === "ko";
}
