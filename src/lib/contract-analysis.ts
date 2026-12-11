import type {
  ClauseSeverity,
  ContractAnalysis,
  ContractRiskGrade,
  ContractSamplePreset,
  Locale,
  MissingProtection,
  Tool,
  ToxicClause,
} from "@/lib/types";

export function gradeFromScore(score: number): ContractRiskGrade {
  if (score <= 25) return "Safe";
  if (score <= 55) return "Caution";
  if (score <= 80) return "High Risk";
  return "Do Not Sign";
}

function normalizeGrade(raw: unknown, score: number): ContractRiskGrade {
  if (typeof raw === "string") {
    const cleaned = raw.trim().toLowerCase();
    if (cleaned === "safe") return "Safe";
    if (cleaned === "caution") return "Caution";
    if (cleaned === "high risk" || cleaned === "high_risk") return "High Risk";
    if (cleaned === "do not sign" || cleaned === "do_not_sign") {
      return "Do Not Sign";
    }
  }
  return gradeFromScore(score);
}

function normalizeSeverity(raw: unknown): ClauseSeverity {
  if (typeof raw === "string") {
    const cleaned = raw.trim().toLowerCase();
    if (cleaned === "critical" || cleaned === "치명적" || cleaned === "심각") {
      return "Critical";
    }
    if (cleaned === "medium" || cleaned === "보통" || cleaned === "주의") {
      return "Medium";
    }
  }
  return "High";
}

function parseToxicClause(value: unknown, index: number): ToxicClause | null {
  if (!value || typeof value !== "object") return null;
  const item = value as Record<string, unknown>;
  if (typeof item.clauseTitle !== "string" || !item.clauseTitle.trim()) return null;
  if (typeof item.trapType !== "string" || !item.trapType.trim()) return null;
  if (typeof item.originalQuote !== "string" || !item.originalQuote.trim()) {
    return null;
  }
  if (
    typeof item.worstCaseScenario !== "string" ||
    !item.worstCaseScenario.trim()
  ) {
    return null;
  }
  if (
    typeof item.redlineReplacement !== "string" ||
    !item.redlineReplacement.trim()
  ) {
    return null;
  }

  return {
    id:
      typeof item.id === "string" && item.id.trim()
        ? item.id.trim()
        : `C${index + 1}`,
    clauseTitle: item.clauseTitle.trim(),
    trapType: item.trapType.trim(),
    severity: normalizeSeverity(item.severity),
    originalQuote: item.originalQuote.trim(),
    worstCaseScenario: item.worstCaseScenario.trim(),
    redlineReplacement: item.redlineReplacement.trim(),
    redlineRationale:
      typeof item.redlineRationale === "string" && item.redlineRationale.trim()
        ? item.redlineRationale.trim()
        : "",
  };
}

function parseMissingProtection(value: unknown): MissingProtection | null {
  if (!value || typeof value !== "object") return null;
  const item = value as Record<string, unknown>;
  if (typeof item.clauseName !== "string" || !item.clauseName.trim()) return null;
  if (typeof item.whyItMatters !== "string" || !item.whyItMatters.trim()) {
    return null;
  }

  const status =
    typeof item.status === "string" &&
    item.status.trim().toLowerCase() === "weak"
      ? "weak"
      : "missing";

  return {
    clauseName: item.clauseName.trim(),
    status,
    whyItMatters: item.whyItMatters.trim(),
  };
}

export function parseContractAnalysis(raw: unknown): ContractAnalysis | null {
  if (!raw || typeof raw !== "object") return null;
  const data = raw as Record<string, unknown>;
  const rawScore = Number(data.riskScore);
  if (!Number.isFinite(rawScore)) return null;
  const riskScore = Math.max(0, Math.min(100, Math.round(rawScore)));

  if (
    typeof data.executiveSummary !== "string" ||
    !data.executiveSummary.trim()
  ) {
    return null;
  }

  if (!Array.isArray(data.toxicClauses)) return null;
  const toxicClauses = data.toxicClauses
    .map((item, index) => parseToxicClause(item, index))
    .filter((item): item is ToxicClause => item !== null)
    .slice(0, 5);
  if (toxicClauses.length < 1) return null;

  if (!Array.isArray(data.missingProtections)) return null;
  const missingProtections = data.missingProtections
    .map(parseMissingProtection)
    .filter((item): item is MissingProtection => item !== null)
    .slice(0, 6);
  if (missingProtections.length < 1) return null;

  const emailRaw = data.negotiationEmail as Record<string, unknown> | undefined;
  if (
    !emailRaw ||
    typeof emailRaw !== "object" ||
    typeof emailRaw.subject !== "string" ||
    !emailRaw.subject.trim() ||
    typeof emailRaw.body !== "string" ||
    !emailRaw.body.trim()
  ) {
    return null;
  }

  return {
    riskScore,
    riskGrade: normalizeGrade(data.riskGrade, riskScore),
    executiveSummary: data.executiveSummary.trim(),
    toxicClauses,
    missingProtections,
    negotiationEmail: {
      subject: emailRaw.subject.trim(),
      body: emailRaw.body.trim(),
    },
  };
}

export const CONTRACT_SAMPLES: Record<Locale, readonly ContractSamplePreset[]> =
  {
    en: [
      {
        id: "freelance-msa",
        label: "Freelance Service Agreement",
        badge: "Freelance",
        content: `INDEPENDENT CONTRACTOR SERVICES AGREEMENT

1. Scope & Revisions
Contractor shall design, develop, and deliver all marketing website pages, brand assets, and related revisions requested by Client until Client grants final written satisfaction, at no additional fee.

2. Compensation & Payment
Total fee is $6,500, payable Net-60 after Client receives full payment from its downstream customer and confirms complete satisfaction. No deposit is due upon signing.

3. Intellectual Property Assignment
Effective immediately upon creation, all drafts, source files, frameworks, pre-existing templates, and deliverables become the exclusive, perpetual, worldwide property of Client, regardless of whether invoices have been paid.

4. Termination & Non-Compete
Client may terminate this Agreement at any time for convenience with zero payment owed for work in progress. For 24 months following termination, Contractor shall not provide design or web development services to any business in the SaaS or technology sector.

5. Liability & Indemnification
Contractor shall indemnify and hold Client harmless from any and all claims, indirect damages, lost profits, or third-party disputes without any financial cap.`,
      },
      {
        id: "creator-sponsorship",
        label: "Creator Brand Sponsorship",
        badge: "Creator",
        content: `CREATOR SPONSORSHIP & CONTENT LICENSE AGREEMENT

1. Deliverables & Approval
Creator will produce 1 dedicated YouTube integration (90s) and 3 Instagram Reels for $4,000 flat. Brand may request unlimited re-shoots and script edits until Brand approves in its sole discretion.

2. Perpetual Usage & Paid Whitelisting
Creator grants Brand and its affiliates an irrevocable, royalty-free, perpetual, worldwide license to edit, sublicense, run paid social ads (whitelisting), and use Creator's name, voice, and likeness across all media now known or hereafter invented.

3. Exclusivity
Creator agrees not to feature, mention, or collaborate with any skincare, wellness, beauty, or personal care brand for 12 months following publication.

4. Payment & Clawback
Fee is payable 60 days after final post goes live. If Brand determines post engagement is below expectations or Creator experiences any negative public commentary, Brand may withhold payment or require a 100% refund.`,
      },
      {
        id: "onesided-nda",
        label: "One-Sided NDA + Hidden Traps",
        badge: "NDA",
        content: `MUTUAL NON-DISCLOSURE AGREEMENT

1. Confidential Information
All information shared by Company—whether marked confidential or not, including oral discussions, industry observations, and general know-how—shall remain strictly confidential in perpetuity.

2. Non-Solicitation & Non-Circumvention
For 5 years from the Effective Date, Recipient shall not directly or indirectly contact, advise, or accept engagements from any current, former, or prospective client or partner of Company.

3. Residuals & Remedies
Company retains the right to use any ideas or concepts retained in its employees' unaided memory without obligation to Recipient. Any suspected breach by Recipient entitles Company to immediate injunctive relief plus $150,000 in liquidated damages and full attorney fees.`,
      },
    ],
    ko: [
      {
        id: "ko-freelance-service",
        label: "프리랜서 외주 용역 계약서",
        badge: "프리랜서",
        content: `프리랜서 용역 계약서

제3조 (업무 범위 및 수정)
수급인(프리랜서)은 발주처가 최종 만족하여 서면 검수를 완료할 때까지 기획·디자인·퍼블리싱 및 발주처가 요청하는 모든 추가 수정 작업을 별도 비용 없이 무제한으로 수행한다.

제4조 (대금 지급)
총 용역 대금은 550만 원으로 하며, 계약금 없이 발주처의 내부 최종 검수 완료 및 발주처의 원청 정산 수령일로부터 60일 이내에 일시 지급한다.

제5조 (지식재산권 귀속)
본 계약과 관련하여 생성되는 모든 시안, 원본 파일, 기존 보유 템플릿 및 2차적저작물작성권 일체는 대금 지급 여부와 무관하게 작업 착수와 동시에 발주처에 영구 귀속된다.

제6조 (일방 해지 및 손해배상)
발주처는 내부 사정으로 언제든지 본 계약을 해지할 수 있으며, 이 경우 진행 중인 작업에 대한 대금은 지급하지 않는다. 수급인의 납기 지연 시 1일당 총 계약금액의 3%를 지체상금으로 배상하며, 모든 직·간접 손해에 대해 한도 없이 배상 책임을 진다.`,
      },
      {
        id: "ko-creator-sponsorship",
        label: "크리에이터 협찬·광고 계약서",
        badge: "크리에이터",
        content: `크리에이터 브랜드 협찬 계약서

제2조 (콘텐츠 제작 및 검수)
크리에이터는 유튜브 브랜디드 영상 1편과 숏폼 3편을 총 400만 원에 제작한다. 광고주는 내부 기준에 맞지 않을 경우 횟수 제한 없이 재촬영 및 재편집을 요구할 수 있다.

제4조 (2차 활용 및 초상권 영구 허락)
크리에이터는 본 콘텐츠의 원본 영상, 크리에이터의 성명·음성·초상을 광고주 및 계열사가 기간 제한 없이 영구적으로 2차 편집, 유료 퍼포먼스 광고(화이트리스팅), 오프라인 매체 등에 무상 활용하는 데 동의한다.

제5조 (경업금지)
크리에이터는 영상 업로드일로부터 12개월간 화장품, 뷰티, 건강기능식품 및 생활용품 카테고리 내 타 브랜드와 일체의 협업·언급·광고를 진행할 수 없다.

제6조 (정산 및 환수)
정산은 업로드 후 60일 말일에 지급한다. 단, 조회수가 광고주 기대치에 미달하거나 크리에이터 관련 부정 이슈 발생 시 광고주는 대금 지급을 거절하거나 기지급 금액의 200%를 위약금으로 환수할 수 있다.`,
      },
      {
        id: "ko-nda-trap",
        label: "비밀유지계약서(NDA) 독소조항",
        badge: "NDA",
        content: `비밀유지계약서(NDA)

제2조 (비밀정보의 범위 및 유지기간)
'갑'이 '을'에게 서면·구두·이메일 등 일체의 방식으로 제공한 모든 정보(비밀 표시가 없는 일반 회의 내용 포함)는 비밀정보로 간주하며, '을'은 계약 종료 후에도 영구히 이를 비밀로 유지해야 한다.

제4조 (경업 및 영업활동 제한)
'을'은 본 계약 체결일로부터 5년간 '갑'의 기존 고객사, 협력사 및 잠재 영업 대상과 직·간접적으로 유사 용역을 체결하거나 접촉할 수 없다.

제6조 (위약벌 및 분쟁)
'을'이 본 계약을 위반하거나 위반할 우려가 있는 경우, '을'은 실제 손해액 입증과 무관하게 금 1억 원의 위약벌을 즉시 지급하며 '갑'의 변호사 비용 일체를 부담한다.`,
      },
    ],
  };

export function getContractSamples(
  locale: Locale,
): readonly ContractSamplePreset[] {
  return CONTRACT_SAMPLES[locale];
}

export function buildDevPreviewContractAnalysis(
  tool: Tool,
  localeOverride?: Locale,
): ContractAnalysis {
  const activeLocale = localeOverride ?? tool.locale;

  if (activeLocale === "ko") {
    return {
      riskScore: 86,
      riskGrade: "Do Not Sign",
      executiveSummary:
        "이 계약서는 대금 지급 조건, 지식재산권 귀속, 수정 범위, 일방 해지 조항이 모두 상대방에게 극단적으로 유리하게 설계되어 있습니다. 현재 문구 그대로 서명할 경우, 작업을 완료하고도 정산을 못 받거나 무제한 수정·무제한 배상 리스크를 떠안을 가능성이 매우 높습니다.",
      toxicClauses: [
        {
          id: "C1",
          clauseTitle: "대금 완납 전 지식재산권·원본 영구 귀속",
          trapType: "저작권 선탈취",
          severity: "Critical",
          originalQuote:
            "본 계약과 관련하여 생성되는 모든 시안, 원본 파일, 기존 보유 템플릿 및 2차적저작물작성권 일체는 대금 지급 여부와 무관하게 작업 착수와 동시에 발주처에 영구 귀속된다.",
          worstCaseScenario:
            "발주처가 잔금을 미지급하거나 중간에 계약을 해지해도 작업물과 기존 템플릿 소유권까지 모두 넘어가며, 작업물을 회수하거나 사용 중단을 요구할 법적 지렛대를 완전히 잃게 됩니다.",
          redlineReplacement:
            "제5조 (지식재산권 귀속) 본 계약에 따라 신규 제작된 최종 납품물의 저작권은 용역 대금 전액이 수급인에게 완납된 시점에 발주처로 이전된다. 단, 수급인이 본 계약 이전부터 보유한 범용 템플릿·코드·노하우는 수급인에게 귀속되며 발주처에는 해당 프로젝트 범위 내 비독점적 사용권만 부여한다.",
          redlineRationale:
            "저작권 이전 시점을 '전액 완납 시'로 묶고 사전 보유 자산을 분리해 미수금과 자산 유출을 동시에 차단합니다.",
        },
        {
          id: "C2",
          clauseTitle: "주관적 '만족' 기준과 무제한 무상 수정",
          trapType: "무제한 범위 확장",
          severity: "Critical",
          originalQuote:
            "발주처가 최종 만족하여 서면 검수를 완료할 때까지 ... 발주처가 요청하는 모든 추가 수정 작업을 별도 비용 없이 무제한으로 수행한다.",
          worstCaseScenario:
            "객관적 완료 기준이 없어 발주처가 반복적으로 디자인·기획 변경을 요구해도 추가 견적을 청구할 수 없고, 검수 승인을 미루며 정산을 무기한 지연시킬 수 있습니다.",
          redlineReplacement:
            "제3조 (업무 범위 및 수정) 기본 용역에는 계약서에 명시된 산출물과 2회의 수정(기존 기획 범위 내)이 포함된다. 3회차 이상 수정 또는 초기 기획 범위를 벗어나는 추가 요청은 사전 서면 합의를 통해 별도 추가 견적 및 일정 연장 후 진행한다. 납품 후 영업일 기준 5일 이내 이의 제기가 없으면 검수 완료로 간주한다.",
          redlineRationale:
            "수정 횟수 상한(2회)과 자동 검수 완료 조항(5영업일)을 넣어 무한 수정과 정산 지연을 방지합니다.",
        },
        {
          id: "C3",
          clauseTitle: "원청 수령 연동 60일 지연 정산 (계약금 없음)",
          trapType: "정산 리스크 전가",
          severity: "High",
          originalQuote:
            "계약금 없이 발주처의 내부 최종 검수 완료 및 발주처의 원청 정산 수령일로부터 60일 이내에 일시 지급한다.",
          worstCaseScenario:
            "발주처와 원청 간의 분쟁이나 자금 사정 악화 위험을 수급인이 그대로 떠안게 되어, 납품 후 수개월간 단 한 푼도 받지 못할 수 있습니다.",
          redlineReplacement:
            "제4조 (대금 지급) 발주처는 계약 체결 후 5영업일 이내에 총 대금의 50%를 착수금으로 지급하고, 최종 납품 및 검수 완료일로부터 14일 이내에 잔금 50%를 지급한다. 본 대금 지급 의무는 발주처의 제3자(원청) 정산 수령 여부와 무관하다.",
          redlineRationale:
            "50% 착수금과 14일 잔금 기한을 명시하고 제3자 지급 조건(Pay-when-paid)을 제거합니다.",
        },
        {
          id: "C4",
          clauseTitle: "위약금 없는 일방 해지 및 무제한 손해배상",
          trapType: "일방적 책임 전가",
          severity: "High",
          originalQuote:
            "발주처는 내부 사정으로 언제든지 본 계약을 해지할 수 있으며 ... 진행 중인 작업에 대한 대금은 지급하지 않는다. ... 모든 직·간접 손해에 대해 한도 없이 배상 책임을 진다.",
          worstCaseScenario:
            "프로젝트 90% 시점에 발주처 변심으로 해지되어도 보수를 전혀 못 받으며, 사소한 하자나 간접 손실로 계약 금액의 수배에 달하는 배상 청구를 당할 수 있습니다.",
          redlineReplacement:
            "제6조 (중도 해지 및 손해배상 한도) 발주처의 사정으로 중도 해지할 경우, 해지 통지 시점까지 완료된 작업 비율에 해당하는 대금(최소 총 계약금액의 30% 착수금 반환 불가)을 정산한다. 수급인의 총 손해배상 책임은 고의·중과실이 없는 한 본 계약에 따라 실제 수령한 용역 대금 총액을 초과하지 않는다.",
          redlineRationale:
            "기성 정산·중도 해지 보상(Kill Fee)과 총 배상 책임 상한선(Liability Cap)을 확보합니다.",
        },
      ],
      missingProtections: [
        {
          clauseName: "중도 해지 보상금 (Kill Fee · 기성 정산)",
          status: "missing",
          whyItMatters:
            "발주처 변심으로 프로젝트가 중단될 때 투입된 시간과 기회비용을 보전받을 근거가 없습니다.",
        },
        {
          clauseName: "잔금 완납 전 저작권 귀속 유보",
          status: "missing",
          whyItMatters:
            "현재 조항은 미지급 상태에서도 저작권이 즉시 넘어가 미수금 회수 수단이 사라집니다.",
        },
        {
          clauseName: "수정 횟수 상한 및 자동 검수 승인 기한",
          status: "missing",
          whyItMatters:
            "검수 지연과 무제한 수정 요구를 막을 객관적 종료 기준이 빠져 있습니다.",
        },
        {
          clauseName: "손해배상 책임 상한 (Liability Cap)",
          status: "missing",
          whyItMatters:
            "간접·파생 손해까지 무제한 배상하도록 열려 있어 치명적인 재무 리스크가 됩니다.",
        },
        {
          clauseName: "지급 지연 시 작업 중단권 및 지연이자",
          status: "weak",
          whyItMatters:
            "대금이 연체되어도 작업을 합법적으로 보류하거나 지연이자를 청구할 조항이 없습니다.",
        },
      ],
      negotiationEmail: {
        subject: "[계약서 검토 회신] 원활한 프로젝트 진행을 위한 몇 가지 문구 확인 요청",
        body: `안녕하세요 담당자님,\n\n보내주신 계약서 잘 검토했습니다. 함께 좋은 결과물을 만들 수 있게 되어 기대가 큽니다.\n\n내부 표준 기준에 맞춰 몇 가지 실무 조건만 명확히 정리해 두면 추후 오해 없이 훨씬 빠르게 진행할 수 있을 것 같아, 아래 4가지 항목의 문구 조정을 부탁드립니다.\n\n1. 수정 및 검수 기준: 기본 2회 수정 포함 및 납품 후 5영업일 내 회신 시 검수 완료로 명시\n2. 대금 지급 조건: 착수금 50% / 검수 완료 후 14일 내 잔금 50% 지급(원청 정산 여부와 무관)\n3. 지식재산권 이전 시점: 잔금 전액 완납 시 최종 산출물 이전 (기존 보유 템플릿·노하우 제외)\n4. 중도 해지 및 책임 한도: 발주처 사정 해지 시 기성 정산 반영 및 총 배상 한도를 계약 대금 범위 내로 설정\n\n수정 제안 문구를 함께 정리해 두었으니 검토해 보시고 편하신 방향으로 회신 부탁드립니다. 확인되는 대로 바로 서명 후 착수하겠습니다.\n\n감사합니다.`,
      },
    };
  }

  return {
    riskScore: 86,
    riskGrade: "Do Not Sign",
    executiveSummary:
      "This agreement stacks extreme one-sided exposure across payment timing, IP ownership, unlimited scope, and uncapped liability. Signing as drafted lets the counterparty withhold payment indefinitely while owning your source work and leaving you exposed to open-ended legal claims.",
    toxicClauses: [
      {
        id: "C1",
        clauseTitle: "Immediate IP Assignment Prior to Payment",
        trapType: "IP Grab",
        severity: "Critical",
        originalQuote:
          "Effective immediately upon creation, all drafts, source files, frameworks, pre-existing templates, and deliverables become the exclusive, perpetual, worldwide property of Client, regardless of whether invoices have been paid.",
        worstCaseScenario:
          "You lose ownership of both the project work and your pre-existing reusable frameworks the moment you create them—even if the client never pays a single dollar.",
        redlineReplacement:
          "3. Intellectual Property Assignment. Upon Contractor's receipt of full payment of all undisputed fees due under this Agreement, Contractor assigns to Client all right, title, and interest in the final deliverables created specifically for Client. Contractor retains sole ownership of all pre-existing tools, templates, libraries, and general know-how ('Background IP'), granting Client a non-exclusive license to use any Background IP embedded in the final deliverables.",
        redlineRationale:
          "Ties IP transfer strictly to full payment and protects your pre-existing toolkit from being seized.",
      },
      {
        id: "C2",
        clauseTitle: "Subjective Satisfaction & Unlimited Free Revisions",
        trapType: "Unlimited Scope",
        severity: "Critical",
        originalQuote:
          "Contractor shall design, develop, and deliver all marketing website pages, brand assets, and related revisions requested by Client until Client grants final written satisfaction, at no additional fee.",
        worstCaseScenario:
          "The client can demand endless redesigns or delay 'final satisfaction' indefinitely to stall payment while extracting thousands of dollars in unpaid labor.",
        redlineReplacement:
          "1. Scope & Revisions. The fixed fee includes the deliverables listed in Exhibit A and up to two (2) consolidated rounds of revisions within the agreed scope. Additional rounds or out-of-scope requests require a written Change Order billed at Contractor's standard hourly rate. Deliverables are deemed accepted if Client does not provide specific written revision notes within five (5) business days of delivery.",
        redlineRationale:
          "Caps revision rounds at two and establishes a 5-business-day deemed-acceptance safeguard.",
      },
      {
        id: "C3",
        clauseTitle: "Pay-When-Paid Net-60 With Zero Deposit",
        trapType: "Payment Trap",
        severity: "High",
        originalQuote:
          "Total fee is $6,500, payable Net-60 after Client receives full payment from its downstream customer and confirms complete satisfaction. No deposit is due upon signing.",
        worstCaseScenario:
          "If the client's downstream customer pays late or defaults, you absorb 100% of their credit risk and may wait months—or never get paid at all.",
        redlineReplacement:
          "2. Compensation & Payment. Client shall pay a non-refundable 50% deposit ($3,250) upon execution and the remaining 50% ($3,250) within fourteen (14) days of final delivery. Payment obligations are independent of Client's receipt of funds from any third party. Overdue balances accrue 1.5% monthly interest and entitle Contractor to pause work.",
        redlineRationale:
          "Secures a 50% upfront deposit, shortens final payment to Net-14, and removes third-party pay-when-paid contingencies.",
      },
      {
        id: "C4",
        clauseTitle: "Zero-Pay Cancellation, 24-Month Non-Compete & Uncapped Liability",
        trapType: "Liability & Lock-In",
        severity: "High",
        originalQuote:
          "Client may terminate this Agreement at any time for convenience with zero payment owed for work in progress... Contractor shall indemnify... without any financial cap.",
        worstCaseScenario:
          "The client can cancel at 90% completion without paying for work done, block you from working in your own industry for 2 years, and sue you for indirect damages far exceeding the $6,500 fee.",
        redlineReplacement:
          "4–5. Termination & Liability Cap. Either party may terminate for convenience with 10 days' written notice; Client shall pay for all completed milestones plus a 25% kill fee on remaining unbilled work. No industry-wide non-compete applies beyond standard confidentiality. Contractor's aggregate liability under this Agreement shall not exceed the total fees actually paid to Contractor, excluding consequential or indirect damages.",
        redlineRationale:
          "Adds a kill fee for cancellation, removes the crippling non-compete, and caps liability at fees paid.",
      },
    ],
    missingProtections: [
      {
        clauseName: "Kill Fee / Early Cancellation Compensation",
        status: "missing",
        whyItMatters:
          "Without a kill fee or pro-rata milestone payout, a sudden cancellation wipes out weeks of reserved capacity.",
      },
      {
        clauseName: "IP Retention Until Full Payment",
        status: "missing",
        whyItMatters:
          "Transferring IP before payment removes your strongest commercial leverage if an invoice goes unpaid.",
      },
      {
        clauseName: "Revision Cap & Deemed Acceptance Window",
        status: "missing",
        whyItMatters:
          "Subjective approval without a deadline lets scope and payment drag on indefinitely.",
      },
      {
        clauseName: "Aggregate Liability Cap & Exclusion of Indirect Damages",
        status: "missing",
        whyItMatters:
          "Uncapped indemnification exposes personal or business assets far beyond the contract value.",
      },
      {
        clauseName: "Late Fee & Right to Pause Work on Overdue Invoices",
        status: "weak",
        whyItMatters:
          "You need an explicit contractual right to suspend delivery if milestone invoices become overdue.",
      },
    ],
    negotiationEmail: {
      subject: "Quick contract redlines so we can kick off smoothly",
      body: `Hi [Name],\n\nThanks for sending the agreement over—excited to get started on this project.\n\nI reviewed the draft against my standard operating terms and flagged four quick adjustments so scope, timing, and risk stay crystal clear for both of us:\n\n1. Revisions & Acceptance: Specify two consolidated revision rounds within scope and a 5-business-day review window.\n2. Payment Schedule: 50% deposit upon signing and 50% Net-14 upon delivery, independent of downstream billing.\n3. IP Transfer: Final deliverable IP transfers cleanly upon full payment, while pre-existing templates/libraries remain mine.\n4. Cancellation & Liability Cap: Standard pro-rata / kill-fee protection for work completed, remove the 24-month sector non-compete, and cap liability at total fees paid.\n\nI've pasted the clean replacement wording below so your team can drop it straight in. Once updated, I'm ready to sign and kick off immediately.\n\nBest,\n[Your Name]`,
    },
  };
}
