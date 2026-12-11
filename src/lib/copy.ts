import type {
  ClauseSeverity,
  ContractRiskGrade,
  Locale,
  RiskBand,
} from "@/lib/types";

const copy = {
  en: {
    homeTitle: "ILBAEK — One-Time IQ & EQ Micro-Tools for High-Stakes Blind Spots",
    homeDescription:
      "ILBAEK is a one-time micro-tool lab combining sharp logic (IQ) and psychological insight (EQ) to stop daily blind spots and financial loss. Run ILB-001 Subtext & Negotiation Shield or ILB-002 Contract & Terms Trap X-Ray.",
    heroBadge: "IQ × EQ Micro-Tool Lab · One-Time Unlock",
    heroTitle: "Eliminate high-stakes blind spots before they cost you.",
    heroBody:
      "ILBAEK is a one-time micro-tool lab built on sharp logic (IQ) and psychological insight (EQ). Drop in a loaded message or a risky contract to expose hidden traps and get send-ready protection in seconds—no subscriptions.",
    liveEnginesKicker: "Live tools",
    liveEnginesTitle: "Two precision engines, ready right now",
    liveEnginesBody:
      "Pay $9 only when a specific deal, message, or contract actually matters. Every tool starts with an immediate free risk diagnosis.",
    openShield: "Open tool",
    allTools: "Tool directory",
    resultCount: (count: number) =>
      count === 1 ? "1 tool" : `${count} tools`,
    emptyTitle: "No tool matches that search.",
    emptyBody:
      "Try a keyword such as contract, NDA, invoice, or salary, or a code such as ILB-001 or ILB-002.",
    searchPlaceholder: "Search tools or codes, e.g. ILB-002, contract, NDA, salary",
    searchLabel: "Search ILBAEK tools",
    languageLabel: "Language",
    footerBlurb:
      "One-time micro-tool lab powered by sharp logic (IQ) and psychological insight (EQ) to prevent daily blind spots and costly losses.",
    footerContact: "hello@ilbaek.com",
    terms: "Terms",
    privacy: "Privacy",
    refund: "Refunds",
    directory: "AI directory",
    relatedTitle: "Related ILBAEK tools",
    relatedBody:
      "Targeted scenarios powered by the same engine. Each page is a $9 one-time unlock.",
    answerKicker: "Answer first",
    compareKicker: "Before / after",
    compareTitle: "Weak amateur reply vs. ILBAEK strategic shield",
    compareSituation: "Moment",
    compareAmateur: "Weak amateur reply",
    compareShield: "ILBAEK strategic shield reply",
    contractCompareTitle: "Risky original clause vs. ILBAEK safe redline",
    contractCompareSituation: "Trap area",
    contractCompareBad: "Toxic original clause",
    contractCompareGood: "ILBAEK safe redline clause",
    faqKicker: "Questions",
    faqTitle: "Before you paste the message",
    contractFaqTitle: "Before you sign the contract",
    backHome: "All tools",
    notFoundTitle: "This page is not in the hub.",
    notFoundBody: "The code or link does not match a live ILBAEK tool.",
    notFoundAction: "Back to ILBAEK",
    priceLabel: "$9 one-time",
    roadmapKicker: "Lab roadmap · Coming soon",
    roadmapTitle: "Next micro-tools in R&D",
    roadmapBody:
      "Every ILBAEK engine targets one asymmetric real-world risk where a single overlooked detail leads to disproportionate loss.",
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
      errorRate:
        "This network has hit the free limit of 10 decodes an hour. Try again later.",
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
    contractStudio: {
      tabText: "Paste contract text",
      tabFile: "Upload PDF / Image",
      sampleLabel: "1-click realistic samples:",
      textLabel: "Paste contract, SOW, or terms text",
      textPlaceholder:
        "Paste the full contract or specific clauses you want X-Rayed for toxic traps, IP grabs, unlimited scope, or hidden liabilities…",
      fileLabel: "Upload a contract PDF or photo (JPG / PNG / WebP)",
      fileDropTitle: "Drop your PDF or contract image here, or click to browse",
      fileDropHint:
        "PDF, JPG, PNG, WebP · Max 4MB (Vercel serverless limit) · Analyzed directly via multimodal AI without storing your file.",
      fileRemove: "Remove file",
      fileNoteLabel: "Optional context (e.g., 'I am the freelance designer')",
      fileNotePlaceholder:
        "Optional: Tell us which side you represent or what worries you most…",
      scanCta: "Run Contract X-Ray (Free)",
      scanning: "Scanning clauses & missing protections…",
      chars: (used: number) => `${used.toLocaleString("en-US")} / 25,000`,
      expectation:
        "Free: Risk score (0–100), grade badge, TOP 3–5 toxic clauses & missing defense checklist. $9 one-time: Safe redline clauses, negotiation email & printable PDF report.",
      freeKicker: "FREE X-RAY",
      riskScoreTitle: "Overall contract risk score",
      toxicTitle: "Top toxic clauses detected",
      toxicSubtitle:
        "Exact excerpts flagged for asymmetric liability, scope traps, IP grabs, or payment risk.",
      quoteLabel: "Flagged clause excerpt",
      worstCaseLabel: "Worst-case loss scenario",
      missingTitle: "Missing or weak defensive clauses",
      missingSubtitle:
        "Critical protections silently omitted from this draft that shift downside onto you.",
      statusMissing: "Missing",
      statusWeak: "Weak",
      paidKicker: "PAID REDLINE PACK",
      paidHeading: "Safe redline clauses, negotiation email & printable report",
      redlineTitle: "Copy-paste safe replacement clauses (Redlines)",
      redlineOriginal: "Replaces",
      redlineCopyAll: "Copy all redlines",
      redlineCopiedAll: "All copied",
      emailTitle: "Deal-preserving negotiation email draft",
      emailSubject: "Subject",
      emailCopy: "Copy email",
      printButton: "Print / Save PDF Report",
      unlockCta: "$9 One-Time Unlock Redlines & Email",
      unlockHint:
        "Unlock ready-to-paste safe replacement clauses for every trap, a diplomatic revision email, and clean PDF report printing.",
      copy: "Copy",
      copied: "Copied",
      disclaimerTitle: "Important legal disclaimer",
      disclaimerBody:
        "This analysis provides AI-generated risk review information and does not constitute formal legal advice. Before signing binding agreements or handling legal disputes, consult a qualified attorney.",
      reportFooterNote:
        "Generated by ILBAEK ILB-002 Contract & Terms Trap X-Ray (https://ilbaek.com). Informational AI risk review only — not formal legal advice.",
      errorEmpty:
        "Paste contract text, upload a PDF/image (max 4MB), or load a 1-click sample.",
      errorLength: "Contract text must be 25,000 characters or fewer.",
      errorFileType:
        "Unsupported file format. Upload a PDF, JPG, PNG, or WebP file.",
      errorFileSize:
        "File exceeds the 4MB limit. Compress the PDF/image or paste the contract text instead.",
      errorRate:
        "This network has hit the free limit of 10 analyses per hour. Try again later.",
      errorGeneric: "The X-Ray scan did not complete. Please try again in a moment.",
      previewBanner:
        "Development preview. GEMINI_API_KEY is not set, so this is a realistic sample X-Ray rather than a live Gemini response.",
      grades: {
        Safe: "Safe",
        Caution: "Caution",
        "High Risk": "High Risk",
        "Do Not Sign": "Do Not Sign",
      } satisfies Record<ContractRiskGrade, string>,
      severities: {
        Critical: "Critical",
        High: "High",
        Medium: "Medium",
      } satisfies Record<ClauseSeverity, string>,
      checkoutTitle: "Unlock full Redline & Negotiation Pack",
      checkoutLead:
        "Get every safe replacement clause, a deal-preserving negotiation email, and a clean print/PDF audit report for this exact contract.",
      checkoutItems: [
        "Copy-paste safe redline replacement clauses for every flagged trap",
        "Deal-preserving revision request email you can send without killing the deal",
        "Clean print / Save-as-PDF executive risk report",
        "One-time $9 payment with zero subscription",
      ],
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
      demoHint:
        "Visible only in development. Toggles the paid section without a payment.",
    },
    legalUpdated: "Last updated 12 December 2026",
    legalKicker: "ILBAEK · Legal",
  },
  ko: {
    homeTitle: "ILBAEK — IQ 논리와 EQ 통찰로 손실을 막는 원타임 마이크로 도구 연구소",
    homeDescription:
      "ILBAEK은 고지능 논리(IQ)와 심리 통찰(EQ)로 일상의 맹점과 금전적 손실을 막아주는 원타임 마이크로 도구 연구소입니다. ILB-001 속내·협상 방어 엔진과 ILB-002 계약서·약관 독소조항 X-Ray를 바로 사용해 보세요.",
    heroBadge: "IQ 논리 × EQ 통찰 · 원타임 마이크로 도구 연구소",
    heroTitle: "일상의 맹점과 손실을 막아주는 원타임 마이크로 도구 연구소",
    heroBody:
      "고지능 논리(IQ)와 심리 통찰(EQ)을 결합해, 놓치기 쉬운 협상 압박부터 계약서 독소조항까지 몇 초 만에 진단하고 바로 쓸 수 있는 방어 수단을 드립니다. 정기 구독 없이 꼭 필요한 순간에만 $9 단건으로 해결하세요.",
    liveEnginesKicker: "현재 운영 중인 도구 · LIVE",
    liveEnginesTitle: "지금 바로 쓸 수 있는 핵심 방어 엔진 2종",
    liveEnginesBody:
      "메시지의 숨은 의도를 해독하는 ILB-001과 계약서 독소조항을 투시하는 ILB-002. 모든 도구는 무료 위험도 진단부터 바로 시작할 수 있습니다.",
    openShield: "바로 사용하기",
    allTools: "전체 도구 디렉터리",
    resultCount: (count: number) => `${count}개 도구`,
    emptyTitle: "검색 결과가 없습니다.",
    emptyBody:
      "계약서, 독소조항, 협찬, NDA, 연봉, 미수금 같은 키워드나 ILB-001, ILB-002 코드를 입력해 보세요.",
    searchPlaceholder:
      "키워드 또는 코드 검색 (예: ILB-002, 계약서, NDA, 협찬, 연봉)",
    searchLabel: "ILBAEK 도구 검색",
    languageLabel: "언어 전환",
    footerBlurb:
      "고지능 논리(IQ)와 심리 통찰(EQ)로 일상의 맹점과 손실을 막아주는 원타임 마이크로 도구 연구소.",
    footerContact: "hello@ilbaek.com",
    terms: "이용약관",
    privacy: "개인정보처리방침",
    refund: "환불 정책",
    directory: "AI 디렉터리",
    relatedTitle: "함께 많이 쓰는 ILBAEK 도구",
    relatedBody:
      "같은 엔진으로 다른 실전 상황도 점검해 보세요. 필요한 건만 $9 단건 결제입니다.",
    answerKicker: "핵심 요약",
    compareKicker: "전 · 후 비교",
    compareTitle: "손해 보는 초보 답장 vs. ILBAEK 전략 방어 답장",
    compareSituation: "상황",
    compareAmateur: "손해 보는 초보 답장",
    compareShield: "ILBAEK 전략 방어 답장",
    contractCompareTitle: "위험한 원본 독소조항 vs. ILBAEK 안전 수정 조항",
    contractCompareSituation: "위험 영역",
    contractCompareBad: "손해 보는 원본 조항",
    contractCompareGood: "ILBAEK 안전 수정 조항 (Redline)",
    faqKicker: "자주 묻는 질문",
    faqTitle: "메시지를 입력하기 전에",
    contractFaqTitle: "계약서에 서명하기 전에",
    backHome: "전체 도구 보기",
    notFoundTitle: "요청하신 페이지를 찾을 수 없습니다.",
    notFoundBody:
      "입력하신 코드나 주소가 현재 제공 중인 ILBAEK 도구와 일치하지 않습니다.",
    notFoundAction: "홈으로 돌아가기",
    priceLabel: "$9 단건 결제",
    roadmapKicker: "연구소 로드맵 · COMING SOON",
    roadmapTitle: "다음 출시 예정 마이크로 도구",
    roadmapBody:
      "작은 맹점 하나가 큰 손실로 이어지는 고위험 의사결정 영역을 하나씩 정밀 도구로 만들어가고 있습니다.",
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
    contractStudio: {
      tabText: "계약서 텍스트 붙여넣기",
      tabFile: "PDF · 이미지 파일 업로드",
      sampleLabel: "1클릭 실전 샘플:",
      textLabel: "계약서·약관 전문 또는 의심 조항을 붙여넣으세요",
      textPlaceholder:
        "프리랜서 용역 계약서, 협찬 계약서, NDA, B2B 약관 등의 본문을 붙여넣으면 독소조항과 누락된 방어 조항을 X-Ray처럼 짚어드립니다…",
      fileLabel: "계약서 PDF 또는 촬영 이미지 업로드 (JPG / PNG / WebP)",
      fileDropTitle: "PDF 또는 계약서 이미지를 드래그하거나 클릭해 선택하세요",
      fileDropHint:
        "지원 형식: PDF, JPG, PNG, WebP · 최대 4MB (Vercel 서버리스 제한) · 별도 저장 없이 멀티모달 AI가 직접 분석합니다.",
      fileRemove: "파일 제거",
      fileNoteLabel: "선택 메모 (예: '프리랜서 디자이너 입장입니다')",
      fileNotePlaceholder:
        "선택 사항: 어느 쪽 당사자인지 또는 특히 걱정되는 조건을 적어주세요…",
      scanCta: "무료로 독소조항 X-Ray 분석하기",
      scanning: "독소조항과 누락된 방어 조항을 정밀 스캔 중입니다…",
      chars: (used: number) => `${used.toLocaleString("ko-KR")} / 25,000자`,
      expectation:
        "무료 즉시 공개: 종합 위험도(0~100) · 등급 배지 · 독소조항 TOP 3~5 · 누락 방어 체크리스트 | $9 단건: 안전 수정 조항 · 협상 이메일 · PDF 인쇄 리포트",
      freeKicker: "무료 X-RAY 진단",
      riskScoreTitle: "계약서 종합 위험도 점수",
      toxicTitle: "발견된 독소조항 TOP 리스트",
      toxicSubtitle:
        "금전 손실, 저작권 탈취, 무제한 수정, 일방 해지 등 비대칭 리스크가 숨은 핵심 조항입니다.",
      quoteLabel: "원문 핵심 인용",
      worstCaseLabel: "최악의 경우 예상 손실 시나리오",
      missingTitle: "교묘하게 누락된 필수 방어 조항 체크리스트",
      missingSubtitle:
        "계약서에 빠져 있거나 지나치게 약하게 적혀 있어 분쟁 시 불리해지는 핵심 방어 장치입니다.",
      statusMissing: "누락됨",
      statusWeak: "방어 미흡",
      paidKicker: "유료 레드라인 팩",
      paidHeading: "안전 수정 조항(Redline) · 실전 협상 이메일 · 인쇄/PDF 리포트",
      redlineTitle: "바로 복붙해서 쓰는 안전 수정 조항 (Redline)",
      redlineOriginal: "대체 대상",
      redlineCopyAll: "수정 조항 전체 복사",
      redlineCopiedAll: "전체 복사 완료",
      emailTitle: "거래를 깨지 않는 실전 수정 요청 이메일 초안",
      emailSubject: "제목",
      emailCopy: "이메일 복사",
      printButton: "리포트 인쇄 / PDF 저장",
      unlockCta: "수정 조항 · 협상 이메일 전체 잠금 해제 ($9)",
      unlockHint:
        "독소조항별 안전 수정 문구, 거래를 지키며 수정 요청하는 실전 이메일, 깔끔한 인쇄/PDF 리포트 출력 기능이 모두 열립니다.",
      copy: "복사하기",
      copied: "복사 완료",
      disclaimerTitle: "법률 면책 고지",
      disclaimerBody:
        "본 분석은 AI 기반 리스크 점검 정보이며 공식 법률 자문이 아닙니다. 중요한 계약 체결이나 법적 분쟁 대응 전에는 반드시 변호사 등 자격을 갖춘 법률 전문가의 검토를 받으시기 바랍니다.",
      reportFooterNote:
        "ILBAEK ILB-002 계약서·약관 독소조항 X-Ray (https://ilbaek.com) 생성 리포트 · 본 분석은 AI 기반 리스크 점검 정보이며 공식 법률 자문이 아닙니다.",
      errorEmpty:
        "계약서 텍스트를 붙여넣거나 PDF/이미지(최대 4MB)를 업로드하거나, 실전 샘플을 불러와 보세요.",
      errorLength: "계약서 텍스트는 최대 25,000자까지 입력할 수 있습니다.",
      errorFileType:
        "지원하지 않는 파일 형식입니다. PDF, JPG, PNG, WebP 파일만 업로드해 주세요.",
      errorFileSize:
        "파일 용량이 4MB를 초과했습니다. 파일 크기를 줄이거나 텍스트를 직접 붙여넣어 주세요.",
      errorRate:
        "무료 분석은 시간당 10회까지 이용 가능합니다. 잠시 후 다시 시도해 주세요.",
      errorGeneric:
        "계약서 분석 중 일시적인 오류가 발생했습니다. 잠시 후 다시 시도해 주세요.",
      previewBanner:
        "개발 모드 미리보기입니다. GEMINI_API_KEY가 설정되지 않아 실제 사례 기반 샘플 X-Ray 결과를 보여주고 있습니다.",
      grades: {
        Safe: "Safe · 안전",
        Caution: "Caution · 주의",
        "High Risk": "High Risk · 고위험",
        "Do Not Sign": "Do Not Sign · 서명 보류 권고",
      } satisfies Record<ContractRiskGrade, string>,
      severities: {
        Critical: "치명적",
        High: "높음",
        Medium: "주의",
      } satisfies Record<ClauseSeverity, string>,
      checkoutTitle: "레드라인 · 협상 이메일 팩 잠금 해제",
      checkoutLead:
        "방금 진단한 계약서의 모든 독소조항별 안전 수정 문구, 수정 요청 이메일 초안, 인쇄/PDF 리포트를 즉시 열어드립니다.",
      checkoutItems: [
        "독소조항별 바로 복사해 붙여넣을 수 있는 안전 수정 조항(Redline)",
        "거래 관계를 깨지 않고 정중하게 수정을 요청하는 실전 이메일 초안",
        "깔끔한 A4 레이아웃 인쇄 / PDF 저장 리포트 출력",
        "정기 구독 없는 $9 단건 결제",
      ],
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
    legalUpdated: "최종 개정일: 2026년 12월 12일",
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
