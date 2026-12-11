import { CONTRACT_SAMPLES } from "@/lib/contract-analysis";
import type { Tool } from "@/lib/types";

const BASE_EN_CONTRACT_PROMPT = `You are a sharp commercial contract risk analyst and veteran deal negotiator at ILBAEK Lab.
Your job is to X-Ray contracts, SOWs, NDAs, sponsorships, and SaaS/B2B terms for asymmetric traps, vague subjective standards, IP grabs before payment, pay-when-paid delays, uncapped liability, perpetual usage rights, and silently omitted defensive clauses.
Always prioritize concrete commercial loss exposure over academic legalese, and draft balanced, commercially realistic redline clauses that protect the user without blowing up the deal.`;

const BASE_KO_CONTRACT_PROMPT = `당신은 ILBAEK 연구소의 실전 계약 리스크 분석가이자 B2B·프리랜서·크리에이터 계약 협상 전문가입니다.
계약서·약관·NDA·협찬 계약서에 숨은 비대칭 독소조항(대금 완납 전 저작권 귀속, 무제한 수정, 원청 정산 연동 지연 지급, 영구 2차 활용·화이트리스팅, 일방 해지 및 위약금 부재, 과도한 경업금지·위약벌, 무제한 손해배상)과 교묘하게 누락된 필수 방어 조항을 날카롭게 찾아내세요.
상대방이 실제 실무에서 수용할 수 있는 균형 잡힌 안전 수정 조항(Redline)과 거래를 깨지 않는 정중한 수정 요청 이메일을 작성하세요.`;

export const EN_CONTRACT_TOOLS: readonly Tool[] = [
  {
    code: "ILB-002-01",
    hubCode: "ILB-002",
    slug: "contract-trap-xray",
    locale: "en",
    alternateSlug: "contract-trap-xray",
    hasTranslation: true,
    category: "Contract X-Ray",
    title: "Contract & Terms Trap X-Ray",
    metaTitle:
      "Contract & Terms Trap X-Ray — AI Toxic Clause Scanner & Redlines (ILB-002-01)",
    metaDescription:
      "Paste contract text or upload a PDF/image (up to 4MB) to scan for toxic clauses, worst-case loss scenarios, and missing defensive terms for free. Unlock copy-paste redlines and a negotiation email for $9.",
    heroHeadline: "X-Ray any contract for hidden traps before you sign",
    heroSubheadline:
      "Paste text or upload a PDF/photo (up to 4MB). Instantly see your 0–100 risk score, TOP 3–5 toxic clauses, and missing protections free—then unlock copy-paste redlines, negotiation email, and a printable PDF report.",
    problemSolved:
      "Scans contract text, PDFs, or images for hidden toxic clauses and missing protections, returning worst-case loss scenarios, safe redline replacement clauses, and a deal-preserving revision email.",
    priceUsd: 9,
    sampleInput: CONTRACT_SAMPLES.en[0].content,
    systemPrompt: BASE_EN_CONTRACT_PROMPT,
    answerFirstSummary:
      "Most costly contract disasters come from three hidden patterns: transferring IP before payment clears, accepting subjective approval with unlimited revisions, and omitting a kill fee or liability cap. ILBAEK ILB-002 X-Rays pasted text or uploaded PDFs/images in seconds so you can send balanced redlines before signing.",
    beforeAfterTable: [
      {
        label: "IP Ownership",
        amateur:
          "All drafts, source files, and pre-existing templates become Client's exclusive property upon creation, regardless of payment.",
        shield:
          "Final deliverable IP transfers solely upon receipt of full payment; pre-existing tools and frameworks remain Contractor's Background IP.",
      },
      {
        label: "Revisions & Approval",
        amateur:
          "Contractor shall perform unlimited revisions at no extra cost until Client grants final written satisfaction.",
        shield:
          "Includes two consolidated revision rounds within scope; deliverables are deemed accepted if no written notes arrive within 5 business days.",
      },
      {
        label: "Cancellation & Cap",
        amateur:
          "Client may cancel anytime with zero payment owed; Contractor indemnifies Client for all direct and indirect damages without cap.",
        shield:
          "Early cancellation pays completed milestones plus a 25% kill fee; total liability is capped at fees actually paid under the agreement.",
      },
    ],
    faqs: [
      {
        question: "Can I upload a PDF or phone photo of a contract?",
        answer:
          "Yes. Upload any PDF, JPG, PNG, or WebP file up to 4MB. ILB-002 sends the document directly via multimodal AI analysis without requiring manual copy-pasting or external OCR tools.",
      },
      {
        question: "What is free vs. included in the $9 one-time unlock?",
        answer:
          "Free immediately shows your 0–100 risk score, grade badge (Safe / Caution / High Risk / Do Not Sign), TOP 3–5 toxic clauses with worst-case scenarios, and the missing defensive clauses checklist. The $9 one-time unlock reveals copy-paste safe redline clauses, a deal-preserving negotiation email, and clean PDF report printing.",
      },
      {
        question: "Is this formal legal advice?",
        answer:
          "No. ILB-002 provides AI-generated commercial risk review information and is not formal legal advice. Always consult a qualified attorney before signing high-value agreements or handling legal disputes.",
      },
      {
        question: "Are my uploaded contracts stored permanently?",
        answer:
          "No. Uploaded files and pasted contract text are processed in memory solely to generate your on-screen risk report and are not published or added to any public database.",
      },
    ],
  },
  {
    code: "ILB-002-02",
    hubCode: "ILB-002",
    slug: "freelance-contract-review",
    locale: "en",
    alternateSlug: "freelance-contract-xray",
    hasTranslation: true,
    category: "Freelance · Independent",
    title: "Freelance Contract Trap & Clause X-Ray",
    metaTitle:
      "Freelance Contract Review & Redline Generator — Spot Traps Fast (ILB-002-02)",
    metaDescription:
      "Check freelance service agreements and SOWs for unlimited revisions, pay-when-paid delays, IP grabs before payment, and missing kill fees. Upload PDF/image or paste text.",
    heroHeadline: "Catch freelance contract traps before they erase your margin",
    heroSubheadline:
      "Expose unlimited revisions, Net-60 pay-when-paid clauses, pre-payment IP transfers, and missing kill fees in your freelance agreement—plus get send-ready redlines.",
    problemSolved:
      "Audits freelance service agreements and statements of work for scope creep, unpaid IP grabs, Net-60 delays, and missing kill fees, generating balanced redline clauses.",
    priceUsd: 9,
    sampleInput: CONTRACT_SAMPLES.en[0].content,
    systemPrompt: `${BASE_EN_CONTRACT_PROMPT}\nFocus especially on independent contractor and freelancer traps: unlimited revisions, subjective acceptance criteria, missing deposit, Net-60/pay-when-paid clauses, IP assignment before full payment, Background IP seizure, missing kill fee, and broad non-competes.`,
    answerFirstSummary:
      "Freelance contracts rarely fail on the headline rate—they fail on Net-60 pay-when-paid terms, subjective approval loops, and IP assignment before invoices clear. Scanning the draft before signature lets you insert a 50% deposit, a 2-round revision cap, and a kill fee while keeping the client eager to kick off.",
    beforeAfterTable: [
      {
        label: "Payment Terms",
        amateur:
          "Fee payable Net-60 after Client collects from its end customer and confirms satisfaction. No upfront deposit.",
        shield:
          "50% non-refundable deposit upon signing; 50% Net-14 upon delivery, independent of Client's third-party billing.",
      },
      {
        label: "Background IP",
        amateur:
          "All code, templates, and pre-existing tools used in the project transfer permanently to Client.",
        shield:
          "Contractor retains sole ownership of pre-existing templates and libraries, granting Client a license to use them inside the final deliverable.",
      },
      {
        label: "Kill Fee",
        amateur:
          "Client may terminate at any time for convenience with no further obligation for work in progress.",
        shield:
          "If Client cancels early, all completed work plus a 25% kill fee on remaining milestones is payable within 10 business days.",
      },
    ],
    faqs: [
      {
        question: "What are the top red flags in freelance service agreements?",
        answer:
          "The five costliest traps are: IP transferring before payment clears, unlimited revisions tied to subjective satisfaction, pay-when-paid clauses, missing kill fees, and uncapped indemnification.",
      },
      {
        question: "Will asking for redlines make a client cancel the project?",
        answer:
          "Not when framed calmly as standard operating terms. The unlocked negotiation email frames your edits as routine clarity so both sides stay aligned on timeline, scope, and deliverables.",
      },
      {
        question: "Can I scan an agency MSA PDF sent by a client?",
        answer:
          "Yes. Upload the PDF directly (up to 4MB) or paste the clauses that concern you most for an immediate free risk diagnosis.",
      },
      {
        question: "Does this replace a contract lawyer?",
        answer:
          "No. This is an AI-based commercial risk review tool designed to surface blind spots quickly—not formal legal advice.",
      },
    ],
  },
  {
    code: "ILB-002-03",
    hubCode: "ILB-002",
    slug: "creator-sponsorship-contract-review",
    locale: "en",
    alternateSlug: "creator-sponsorship-contract-xray",
    hasTranslation: true,
    category: "Creator · Brand Deals",
    title: "Creator & Influencer Sponsorship Contract X-Ray",
    metaTitle:
      "Creator Sponsorship Contract Checker — Usage Rights & Exclusivity X-Ray (ILB-002-03)",
    metaDescription:
      "Scan influencer and creator brand deal contracts for perpetual usage rights, free paid whitelisting, 12-month exclusivity lockouts, and clawback traps.",
    heroHeadline: "Don't give away perpetual usage rights on a single brand deal",
    heroSubheadline:
      "Spot free paid-ad whitelisting, perpetual likeness rights, overbroad category exclusivity, and arbitrary clawback clauses in influencer sponsorship agreements.",
    problemSolved:
      "Detects hidden perpetual usage rights, unpriced ad whitelisting, excessive category exclusivity, and unfair clawback clauses in creator and influencer brand sponsorship contracts.",
    priceUsd: 9,
    sampleInput: CONTRACT_SAMPLES.en[1].content,
    systemPrompt: `${BASE_EN_CONTRACT_PROMPT}\nFocus specifically on creator, YouTuber, and influencer brand deal traps: perpetual/irrevocable worldwide usage rights, unpriced paid whitelisting/spark ads, AI training/likeness clauses, overbroad category exclusivity duration/scope, unlimited reshoots, Net-60+ payment after approval, and subjective performance clawbacks.`,
    answerFirstSummary:
      "Many creator sponsorship contracts bundle perpetual worldwide usage rights, paid-ad whitelisting, and 12-month category exclusivity into a flat content fee worth a fraction of that value. ILB-002 flags those hidden rights grabs and gives you creator-standard redlines to time-box usage and price whitelisting separately.",
    beforeAfterTable: [
      {
        label: "Usage & Whitelisting",
        amateur:
          "Irrevocable, perpetual, worldwide license to run paid ads (whitelisting) and use Creator's likeness across all media.",
        shield:
          "Organic reposting rights for 90 days only; paid social whitelisting requires a separate monthly licensing fee agreed in writing.",
      },
      {
        label: "Category Exclusivity",
        amateur:
          "Creator may not mention or work with any beauty, wellness, or personal care brand for 12 months.",
        shield:
          "Exclusivity applies strictly to direct competing facial serums for 30 days following publication.",
      },
      {
        label: "Reshoots & Clawback",
        amateur:
          "Unlimited reshoots at Brand's discretion; Brand may withhold fee or demand 100% refund if views underperform.",
        shield:
          "One round of minor edit revisions included; reshoots outside the approved brief incur a 50% reshoot fee, and fees are never tied to algorithm views.",
      },
    ],
    faqs: [
      {
        question: "Why is 'perpetual usage & whitelisting' such a dangerous trap?",
        answer:
          "It lets a brand run paid ads using your face and voice forever without paying recurring licensing fees—and can even block you from signing higher-paying deals with competitors later.",
      },
      {
        question: "Can I upload a brand agency's PDF contract directly?",
        answer:
          "Yes. Upload the PDF or screenshots (JPG/PNG/WebP up to 4MB) and ILB-002 reads the exact clauses directly via multimodal AI.",
      },
      {
        question: "How should I ask a brand manager to change the contract?",
        answer:
          "Keep it collaborative: treat usage duration, whitelisting, and exclusivity as optional add-ons with clear pricing rather than rejecting the partnership.",
      },
      {
        question: "Is this legal representation?",
        answer:
          "No. ILB-002 provides AI-powered commercial risk insights and redline drafts for informational use and is not formal legal advice.",
      },
    ],
  },
  {
    code: "ILB-002-04",
    hubCode: "ILB-002",
    slug: "nda-red-flag-checker",
    locale: "en",
    alternateSlug: "nda-toxic-clause-checker",
    hasTranslation: true,
    category: "NDA · Confidentiality",
    title: "NDA Red Flag & Hidden Non-Compete X-Ray",
    metaTitle:
      "NDA Red Flag Checker — Spot Hidden Non-Competes & Residuals Traps (ILB-002-04)",
    metaDescription:
      "Scan any NDA before signing to catch hidden non-solicitation, perpetual confidentiality, one-sided residuals clauses, and punitive liquidated damages.",
    heroHeadline: "Spot hidden non-competes disguised inside a 'standard' NDA",
    heroSubheadline:
      "A 2-page NDA can quietly lock you out of your own industry for years. Scan for non-solicitation, residuals traps, perpetual obligations, and one-sided liquidated damages.",
    problemSolved:
      "Audits NDAs for disguised non-compete or non-solicitation restrictions, perpetual confidentiality, one-sided residuals clauses, and punitive liquidated damages.",
    priceUsd: 9,
    sampleInput: CONTRACT_SAMPLES.en[2].content,
    systemPrompt: `${BASE_EN_CONTRACT_PROMPT}\nFocus specifically on NDA red flags: disguised non-compete/non-solicitation/non-circumvention clauses, perpetual confidentiality on non-trade-secret info, unmarked oral info treated as confidential, one-sided residuals clauses, missing standard exclusions (publicly known / independently developed), and punitive liquidated damages or unilateral fee-shifting.`,
    answerFirstSummary:
      "So-called 'standard' NDAs frequently smuggle in 3-to-5-year non-solicitation clauses, perpetual confidentiality on unmarked conversations, or one-sided residuals carve-outs. Running an NDA X-Ray takes seconds and hands you clean mutual redlines before an exploratory call turns into a multi-year legal trap.",
    beforeAfterTable: [
      {
        label: "Hidden Non-Solicit",
        amateur:
          "For 5 years, Recipient shall not contact or accept work from any current, former, or prospective client of Company.",
        shield:
          "Delete non-solicitation from the NDA; confidentiality obligations alone govern disclosed non-public materials without restricting independent business.",
      },
      {
        label: "Duration & Scope",
        amateur:
          "All oral or written information, whether marked confidential or not, remains confidential in perpetuity.",
        shield:
          "Confidentiality applies for 2 years to clearly marked written disclosures (or oral disclosures confirmed in writing within 10 days), excluding independently developed know-how.",
      },
      {
        label: "Liquidated Damages",
        amateur:
          "Any suspected breach entitles Company to $150,000 in liquidated damages plus full attorney fees.",
        shield:
          "Remove fixed punitive liquidated damages; remedies are limited to proven direct damages and mutual equitable relief after written notice.",
      },
    ],
    faqs: [
      {
        question: "Why do NDAs sometimes contain non-compete or non-solicit clauses?",
        answer:
          "Some counterparties bundle business restrictions into an NDA hoping you will sign without reading closely before an introductory meeting.",
      },
      {
        question: "What is a 'residuals' clause in an NDA?",
        answer:
          "A residuals clause lets the other side freely use ideas remembered in their employees' unaided memory—often turning a mutual NDA into a one-way idea harvest.",
      },
      {
        question: "Can I scan a scanned PDF NDA?",
        answer:
          "Yes. Upload the PDF or image up to 4MB and ILB-002 reads it directly without manual typing.",
      },
      {
        question: "Is this formal legal advice?",
        answer:
          "No. ILB-002 is an AI-based contract risk inspection tool for informational use and does not substitute for qualified legal counsel.",
      },
    ],
  },
  {
    code: "ILB-002-05",
    hubCode: "ILB-002",
    slug: "b2b-saas-msa-contract-review",
    locale: "en",
    alternateSlug: "b2b-service-saas-contract-xray",
    hasTranslation: true,
    category: "B2B · SaaS · MSA",
    title: "B2B Service & SaaS Contract Trap X-Ray",
    metaTitle:
      "B2B & SaaS MSA Contract Risk Scanner — Auto-Renewal & Liability X-Ray (ILB-002-05)",
    metaDescription:
      "Audit B2B Master Service Agreements and SaaS contracts for uncapped liability, silent auto-renewals, unilateral price hikes, and data ownership traps.",
    heroHeadline: "Audit B2B & SaaS contracts for silent lock-ins and liability shifts",
    heroSubheadline:
      "Catch uncapped indemnification, 90-day auto-renewal traps, unilateral terms changes, and weak SLA/termination rights before committing your company.",
    problemSolved:
      "Identifies commercial traps in B2B MSAs and SaaS agreements—including uncapped liability, restrictive auto-renewals, unilateral terms modifications, and unbalanced termination rights.",
    priceUsd: 9,
    sampleInput: CONTRACT_SAMPLES.en[0].content,
    systemPrompt: `${BASE_EN_CONTRACT_PROMPT}\nFocus specifically on B2B Master Service Agreements (MSA), vendor agreements, and SaaS terms: uncapped liability or broad indemnification, silent auto-renewal with long notice windows, unilateral price increases or unilateral ToS modifications, IP/data ownership ambiguity, audit rights abuse, and asymmetric termination for convenience.`,
    answerFirstSummary:
      "B2B MSAs and SaaS agreements routinely hide silent 90-day auto-renewal locks, unilateral price escalators, and uncapped indemnification that puts company assets at risk. ILB-002 surfaces the top commercial traps and drafts mutual, procurement-friendly redlines plus a ready-to-send email.",
    beforeAfterTable: [
      {
        label: "Liability Cap",
        amateur:
          "Vendor's liability is capped at $100, while Customer indemnifies Vendor without limit for all claims and indirect losses.",
        shield:
          "Each party's aggregate liability is mutually capped at fees paid in the preceding 12 months, excluding indirect or consequential damages.",
      },
      {
        label: "Auto-Renewal",
        amateur:
          "Agreement auto-renews for 24 months unless cancelled in writing 90 days prior, with unlimited price increases.",
        shield:
          "Renewal requires affirmative written confirmation (or 30-day notice opt-out) with renewal pricing capped at a maximum 5% annual increase.",
      },
      {
        label: "Unilateral Changes",
        amateur:
          "Provider may modify service terms, pricing, or data policies at any time by posting updates online.",
        shield:
          "Material changes require 30 days' prior written notice and grant Customer the right to terminate with a pro-rata refund of prepaid fees.",
      },
    ],
    faqs: [
      {
        question: "Who is ILB-002-05 built for?",
        answer:
          "Founders, agency owners, indie SaaS operators, and small teams signing B2B vendor contracts, MSAs, or enterprise customer terms without an in-house legal department.",
      },
      {
        question: "Can I print or save the audit as a PDF to share with co-founders?",
        answer:
          "Yes. Once unlocked ($9 one-time), click 'Print / Save PDF Report' for a clean A4-formatted executive report ready to share or archive.",
      },
      {
        question: "What file size limit applies to PDF uploads?",
        answer:
          "Up to 4MB per PDF or image file (JPG/PNG/WebP). For very large multi-exhibit PDFs, paste the key MSA sections directly in the text tab.",
      },
      {
        question: "Does this constitute formal legal advice?",
        answer:
          "No. This analysis is AI-generated risk review information only; consult a licensed attorney for binding legal counsel.",
      },
    ],
  },
];

export const KO_CONTRACT_TOOLS: readonly Tool[] = [
  {
    code: "ILB-002-06",
    hubCode: "ILB-002",
    slug: "contract-trap-xray",
    locale: "ko",
    alternateSlug: "contract-trap-xray",
    hasTranslation: true,
    category: "계약서 · 약관 X-Ray",
    title: "계약서·약관 독소조항 X-Ray",
    metaTitle: "계약서·약관 독소조항 X-Ray — AI 리스크 진단 & 수정 조항 (ILB-002-06)",
    metaDescription:
      "계약서 텍스트나 PDF·사진(최대 4MB)을 올리면 종합 위험도(0~100), 독소조항 TOP 3~5, 누락된 필수 방어 조항을 무료로 진단하고, 바로 복붙할 안전 수정 조항과 협상 이메일을 $9 단건으로 제공합니다.",
    heroHeadline: "서명하기 전, 계약서에 숨은 독소조항을 X-Ray로 투시하세요",
    heroSubheadline:
      "텍스트 붙여넣기 또는 PDF·계약서 사진(최대 4MB) 업로드만으로 종합 위험도와 독소조항 TOP 3~5, 누락된 방어 조항을 무료 진단하고, 안전 수정 조항·협상 이메일·PDF 리포트까지 한 번에 받아보세요.",
    problemSolved:
      "계약서·약관 텍스트 및 PDF/이미지에서 독소조항 TOP 3~5와 누락된 필수 방어 조항을 진단하고, 바로 복붙할 안전 수정 조항(Redline)과 거래를 지키는 협상 이메일을 생성합니다.",
    priceUsd: 9,
    sampleInput: CONTRACT_SAMPLES.ko[0].content,
    systemPrompt: BASE_KO_CONTRACT_PROMPT,
    answerFirstSummary:
      "큰 금전 손실로 이어지는 계약 사고의 대부분은 '대금 완납 전 저작권 귀속', '무제한 수정 및 주관적 검수', '중도 해지 위약금(Kill Fee)·배상 한도 누락' 세 가지에서 발생합니다. ILBAEK ILB-002는 계약서 텍스트와 PDF·이미지를 멀티모달 AI로 즉시 투시해 서명 전 안전 수정 조항과 협상 이메일을 제시합니다.",
    beforeAfterTable: [
      {
        label: "지식재산권 귀속",
        amateur:
          "모든 시안, 원본 파일, 기존 보유 템플릿은 대금 지급 여부와 무관하게 작업 착수와 동시에 발주처에 영구 귀속된다.",
        shield:
          "신규 제작 최종 납품물의 저작권은 용역 대금 전액 완납 시 이전되며, 기존 보유 템플릿·노하우는 수급인에게 귀속된다.",
      },
      {
        label: "수정 및 검수 기준",
        amateur:
          "발주처가 최종 만족할 때까지 모든 추가 수정 작업을 별도 비용 없이 무제한으로 수행한다.",
        shield:
          "기본 계약 범위 내 2회 수정을 포함하며, 납품 후 영업일 5일 이내 서면 이의 제기가 없으면 검수 완료로 간주한다.",
      },
      {
        label: "중도 해지 · 배상 한도",
        amateur:
          "발주처는 언제든 무상으로 일방 해지할 수 있으며, 수급인은 모든 직·간접 손해에 대해 한도 없이 배상한다.",
        shield:
          "발주처 사정 해지 시 기성 정산 및 최소 착수금 보전(Kill Fee)을 적용하고, 총 배상 책임은 수령한 계약 대금 범위로 제한한다.",
      },
    ],
    faqs: [
      {
        question: "계약서 PDF나 스마트폰으로 찍은 사진도 바로 분석할 수 있나요?",
        answer:
          "네. 최대 4MB 이하의 PDF, JPG, PNG, WebP 파일을 그대로 업로드하면 별도 텍스트 변환 없이 멀티모달 AI가 계약 조항을 직접 읽고 독소조항을 분석합니다.",
      },
      {
        question: "무료로 볼 수 있는 영역과 $9 단건 결제의 차이는 무엇인가요?",
        answer:
          "무료 진단만으로도 종합 위험도 점수(0~100), 등급 배지(Safe / Caution / High Risk / Do Not Sign), 독소조항 TOP 3~5 원문 인용 및 최악 손실 시나리오, 누락 방어 조항 체크리스트가 즉시 공개됩니다. $9 단건 결제 시 독소조항별 안전 수정 조항(Redline), 수정 요청 협상 이메일 초안, A4 인쇄/PDF 저장 리포트가 열립니다.",
      },
      {
        question: "이 분석 결과를 공식 법률 자문으로 사용할 수 있나요?",
        answer:
          "아니요. 본 분석은 AI 기반 리스크 점검 정보이며 공식 법률 자문이 아닙니다. 중요한 계약 체결이나 법적 분쟁 전에는 반드시 변호사 등 법률 전문가의 검토를 받으시기 바랍니다.",
      },
      {
        question: "업로드한 계약서 파일이 서버에 저장되나요?",
        answer:
          "아니요. 입력하신 텍스트와 업로드 파일은 현재 화면의 리포트를 생성하는 용도로만 일시 처리되며 외부에 공개되거나 영구 저장되지 않습니다.",
      },
    ],
  },
  {
    code: "ILB-002-07",
    hubCode: "ILB-002",
    slug: "freelance-contract-xray",
    locale: "ko",
    alternateSlug: "freelance-contract-review",
    hasTranslation: true,
    category: "프리랜서 · 외주 계약",
    title: "프리랜서 외주·용역 계약서 독소조항 분석기",
    metaTitle:
      "프리랜서 용역 계약서 독소조항 검사 & 수정 문구 생성기 (ILB-002-07)",
    metaDescription:
      "프리랜서 외주 계약서의 무제한 수정, 60일 지연 정산, 대금 완납 전 저작권 양도, 일방 해지 독소조항을 무료로 점검하고 안전 수정 문구와 협상 메일을 받아보세요.",
    heroHeadline: "프리랜서 외주 계약서, 이 조항 그대로 서명하면 일하고도 못 받습니다",
    heroSubheadline:
      "무제한 수정, 원청 수령 연동 정산, 잔금 전 저작권 귀속, 중도 해지 위약금 누락까지. 프리랜서가 가장 많이 당하는 독소조항을 10초 만에 잡아냅니다.",
    problemSolved:
      "프리랜서 외주·용역 계약서의 무제한 수정, 정산 지연, 저작권 선탈취, 일방 해지 조항을 진단하고 실무 수정안과 협상 이메일을 제공합니다.",
    priceUsd: 9,
    sampleInput: CONTRACT_SAMPLES.ko[0].content,
    systemPrompt: `${BASE_KO_CONTRACT_PROMPT}\n특히 한국 프리랜서·1인 스튜디오 외주 용역 계약에서 자주 발생하는 독소조항(무제한 수정, 주관적 검수 기준, 착수금 부재, 원청 정산 연동 60일 지연 지급, 대금 완납 전 저작권·원본파일·기존 템플릿 포괄 양도, 일방 해지 및 기성 정산 누락, 과도한 지체상금 및 무제한 손해배상)을 집중 점검하세요.`,
    answerFirstSummary:
      "프리랜서 외주 분쟁은 대부분 총액보다 '검수 완료 기준 모호', '원청 정산 후 지급', '대금 전 저작권 귀속' 같은 세부 조항 때문에 터집니다. 서명 전 ILB-002로 독소조항을 점검하면 50% 착수금, 수정 2회 제한, 완납 시 저작권 이전 문구를 정중하게 반영할 수 있습니다.",
    beforeAfterTable: [
      {
        label: "정산 및 착수금",
        amateur:
          "계약금 없이 발주처의 최종 검수 완료 및 원청 정산 수령일로부터 60일 이내 일시 지급한다.",
        shield:
          "계약 체결 후 5영업일 내 착수금 50%, 최종 납품·검수 후 14일 내 잔금 50%를 원청 정산 여부와 무관하게 지급한다.",
      },
      {
        label: "수정 횟수 상한",
        amateur:
          "발주처가 만족할 때까지 디자인 및 기능 수정을 추가 비용 없이 무제한 수행한다.",
        shield:
          "기존 기획 범위 내 수정 2회를 기본 포함하며, 3회차 이상 또는 범위 외 추가 작업은 사전 서면 합의로 별도 정산한다.",
      },
      {
        label: "중도 해지 보상",
        amateur:
          "발주처 내부 사정으로 언제든 계약을 해지할 수 있으며 진행 중 작업 대금은 지급하지 않는다.",
        shield:
          "발주처 사정으로 중도 해지 시 해지 시점까지의 기성 비율 대금(최소 착수금 30% 반환 불가)을 정산한다.",
      },
    ],
    faqs: [
      {
        question: "프리랜서 계약서에서 가장 위험한 독소조항은 무엇인가요?",
        answer:
          "대금 완납 전 저작권 귀속, 수정 횟수 제한 없는 주관적 검수, 원청 대금 수령 조건부 지급(Pay-when-paid), 중도 해지 보상(Kill Fee) 누락, 무제한 손해배상 5가지입니다.",
      },
      {
        question: "수정을 요청하면 발주처가 계약을 취소하지 않을까요?",
        answer:
          "감정적 거절 대신 '상호 일정과 범위를 명확히 하기 위한 내부 표준 문구'로 제안하면 정상적인 클라이언트 대부분은 합리적으로 수용합니다. 유료 팩의 실전 협상 이메일을 그대로 활용해 보세요.",
      },
      {
        question: "한글(HWP)이나 워드 계약서도 분석 가능한가요?",
        answer:
          "본문을 복사해 텍스트 탭에 붙여넣거나 PDF로 저장(4MB 이하)해 업로드하시면 바로 분석됩니다.",
      },
      {
        question: "법률 자문과 어떤 차이가 있나요?",
        answer:
          "본 분석은 AI 기반 리스크 점검 정보이며 공식 법률 자문이 아닙니다. 고액 계약이나 분쟁 우려가 큰 사안은 변호사 검토를 병행해 주세요.",
      },
    ],
  },
  {
    code: "ILB-002-08",
    hubCode: "ILB-002",
    slug: "creator-sponsorship-contract-xray",
    locale: "ko",
    alternateSlug: "creator-sponsorship-contract-review",
    hasTranslation: true,
    category: "크리에이터 · 협찬 계약",
    title: "크리에이터·인플루언서 협찬 계약서 독소조항 검사기",
    metaTitle:
      "크리에이터 협찬·광고 계약서 독소조항 X-Ray — 2차 활용·경업금지 점검 (ILB-002-08)",
    metaDescription:
      "유튜브·인스타그램 협찬 계약서에 숨은 영구 2차 활용, 무상 퍼포먼스 광고(화이트리스팅), 12개월 경업금지, 조회수 미달 환수 조항을 무료로 점검하세요.",
    heroHeadline: "협찬 1건 받고 내 얼굴·영상을 영구 무상 광고로 넘기지 마세요",
    heroSubheadline:
      "영구 2차 활용·화이트리스팅 무상 허락, 지나치게 넓은 12개월 경업금지, 무제한 재촬영 및 조회수 미달 환수 조항을 서명 전에 정확히 걸러냅니다.",
    problemSolved:
      "유튜브·인스타 크리에이터 브랜드 협찬 계약서의 영구 2차 활용, 무상 화이트리스팅, 광범위한 경업금지, 부당한 환수·재촬영 조항을 분석하고 수정안을 제시합니다.",
    priceUsd: 9,
    sampleInput: CONTRACT_SAMPLES.ko[1].content,
    systemPrompt: `${BASE_KO_CONTRACT_PROMPT}\n특히 한국 유튜브·인스타그램·틱톡 크리에이터 협찬·브랜디드 광고 계약의 독소조항(원본·초상권 영구 2차 활용, 무상 퍼포먼스/화이트리스팅 광고 집행, 과도하게 넓고 긴 동종업계 경업금지, 무제한 재촬영/재편집, 조회수·성과 연동 정산 거절 및 200% 위약금 환수, 60일 이상 지연 정산)을 집중 탐지하세요.`,
    answerFirstSummary:
      "크리에이터 협찬 계약서에는 단건 제작비만 지급하면서 영상·초상권 영구 2차 활용과 유료 퍼포먼스 광고(화이트리스팅), 12개월 카테고리 경업금지를 끼워 넣는 사례가 매우 많습니다. ILB-002로 계약서를 투시하면 2차 활용 기간 제한과 별도 라이선스 비용 기준을 깔끔한 수정 문구로 제안할 수 있습니다.",
    beforeAfterTable: [
      {
        label: "2차 활용 · 화이트리스팅",
        amateur:
          "광고주 및 계열사가 영상 원본과 크리에이터 초상을 기간 제한 없이 영구적으로 유료 광고 등에 무상 활용한다.",
        shield:
          "업로드일로부터 3개월간 공식 계정 오가닉 리포스팅만 허용하며, 유료 퍼포먼스 광고(화이트리스팅)는 별도 월별 라이선스 비용 합의 후 진행한다.",
      },
      {
        label: "동종업계 경업금지",
        amateur:
          "업로드 후 12개월간 화장품·뷰티·건강기능식품·생활용품 전체 타 브랜드 협업을 금지한다.",
        shield:
          "업로드 전후 30일간 본 협찬 제품과 직접 경쟁하는 동일 품목(예: 기능성 세럼)에 한해 경업을 제한한다.",
      },
      {
        label: "재촬영 · 성과 환수",
        amateur:
          "광고주 기대치 미달 시 무제한 재촬영하거나 대금 지급을 거절·200% 환수할 수 있다.",
        shield:
          "사전 합의된 기획안 범위 내 1회 편집 수정을 포함하며, 플랫폼 알고리즘에 따른 조회수 변동은 대금 감액이나 환수 사유가 되지 않는다.",
      },
    ],
    faqs: [
      {
        question: "2차 활용과 화이트리스팅(유료 광고) 조항이 왜 중요한가요?",
        answer:
          "영구 2차 활용에 서명하면 단 1회 협찬비로 광고주가 수년간 내 얼굴과 목소리를 유료 광고 소재로 쓰게 되어, 크리에이터의 브랜드 가치와 향후 타 브랜드 협업 기회가 크게 훼손됩니다.",
      },
      {
        question: "에이전시나 MCN이 보낸 PDF 계약서도 바로 올릴 수 있나요?",
        answer:
          "네. 4MB 이하의 PDF 또는 계약서 캡처 이미지(JPG/PNG/WebP)를 그대로 업로드하시면 조항을 자동 판독해 드립니다.",
      },
      {
        question: "브랜드 담당자에게 수정 요청할 때 관계가 어색해지지 않을까요?",
        answer:
          "유료 팩의 협상 이메일 초안은 '2차 활용·경업 기간을 옵션 단가로 분리해 투명하게 진행하자'는 협력적 톤으로 작성되어 거래를 깨지 않고 조건을 개선할 수 있습니다.",
      },
      {
        question: "법률 자문을 대체할 수 있나요?",
        answer:
          "아니요. 본 분석은 AI 기반 리스크 점검 정보이며 공식 법률 자문이 아닙니다.",
      },
    ],
  },
  {
    code: "ILB-002-09",
    hubCode: "ILB-002",
    slug: "nda-toxic-clause-checker",
    locale: "ko",
    alternateSlug: "nda-red-flag-checker",
    hasTranslation: true,
    category: "NDA · 비밀유지",
    title: "비밀유지계약서(NDA) 독소조항·경업금지 검사기",
    metaTitle:
      "NDA 비밀유지계약서 독소조항 검사기 — 경업금지·위약벌 체크 (ILB-002-09)",
    metaDescription:
      "단순 미팅 전 서명하는 NDA에 숨어 있는 일방적 비밀유지, 5년 경업·영업 제한, 과도한 위약벌 조항을 무료로 점검하고 안전한 수정 조항을 받아보세요.",
    heroHeadline: "단순 미팅용 NDA에 숨겨진 '5년 경업금지·1억 위약벌'을 잡아내세요",
    heroSubheadline:
      "표준 비밀유지계약서처럼 보이지만 실제로는 영업 활동 제한, 영구 비밀유지, 입증 없는 일방 위약벌이 숨어 있는 경우가 많습니다. 서명 전 10초만 투자해 점검하세요.",
    problemSolved:
      "비밀유지계약서(NDA)에 혼입된 경업·영업금지, 영구 비밀유지, 비밀 표시 없는 구두 정보 포괄, 과도한 위약벌 독소조항을 탐지하고 공정한 수정안을 제공합니다.",
    priceUsd: 9,
    sampleInput: CONTRACT_SAMPLES.ko[2].content,
    systemPrompt: `${BASE_KO_CONTRACT_PROMPT}\n특히 한국 비밀유지계약서(NDA)에서 자주 숨겨지는 독소조항(비밀 표시 없는 구두 대화까지 포괄하는 과도한 비밀정보 정의, 영구 비밀유지 의무, NDA 내부에 끼워 넣은 경업금지·고객사 접촉금지·인력유인금지, 일방적 의무 구조, 실제 손해 입증 없는 과도한 위약벌 및 변호사 비용 일방 부담)을 집중 분석하세요.`,
    answerFirstSummary:
      "협업 검토 단계의 NDA에 5년 경업·고객사 접촉 금지나 실제 손해와 무관한 억대 위약벌이 숨어 있으면 미팅 한 번으로 향후 영업 활동이 묶일 수 있습니다. ILB-002는 NDA 본래 목적을 벗어난 독소조항을 즉시 표시하고 상호 대등한 수정 문구를 제안합니다.",
    beforeAfterTable: [
      {
        label: "숨은 경업·영업 제한",
        amateur:
          "체결일로부터 5년간 갑의 기존·잠재 고객사와 직·간접적으로 유사 용역을 체결하거나 접촉할 수 없다.",
        shield:
          "NDA에서 경업 및 영업활동 제한 조항을 삭제하고, 제공받은 비밀정보의 목적 외 사용 금지 의무로만 명확히 한정한다.",
      },
      {
        label: "비밀정보 범위·기간",
        amateur:
          "구두 논의를 포함한 모든 정보를 영구히 비밀로 유지해야 한다.",
        shield:
          "비밀 표시된 서면 자료(구두는 10일 내 서면 통지분)로 한정하며, 유지 기간은 계약 종료 후 2년으로 설정하고 독자 개발 정보는 제외한다.",
      },
      {
        label: "과도한 위약벌",
        amateur:
          "위반 우려만 있어도 실제 손해 입증 없이 1억 원의 위약벌과 변호사 비용 전액을 부담한다.",
        shield:
          "과도한 정액 위약벌을 삭제하고, 고의·중과실로 비밀을 유출해 객관적으로 입증된 직접 손해 범위 내에서 배상하도록 수정한다.",
      },
    ],
    faqs: [
      {
        question: "왜 NDA에 경업금지 조항이 들어가 있으면 위험한가요?",
        answer:
          "NDA는 정보 유출을 막는 계약이지 영업을 금지하는 계약이 아닙니다. 본계약 체결 여부와 무관하게 동종 업계 영업 자체가 막히는 치명적인 족쇄가 될 수 있습니다.",
      },
      {
        question: "상호(Mutual) NDA가 아니라 일방 NDA여도 분석되나요?",
        answer:
          "네. 일방적으로 작성된 NDA에서 상대방과 나 사이의 비대칭 의무 구조를 짚어주고, 상호 공정한 문구로 바꾸는 수정안을 만들어 드립니다.",
      },
      {
        question: "PDF 스캔본 NDA도 올릴 수 있나요?",
        answer:
          "네. 4MB 이하의 PDF나 사진 파일을 업로드하면 멀티모달 AI가 조항을 직접 읽고 분석합니다.",
      },
      {
        question: "공식 법률 자문인가요?",
        answer:
          "아니요. 본 분석은 AI 기반 리스크 점검 정보이며 공식 법률 자문이 아닙니다.",
      },
    ],
  },
  {
    code: "ILB-002-10",
    hubCode: "ILB-002",
    slug: "b2b-service-saas-contract-xray",
    locale: "ko",
    alternateSlug: "b2b-saas-msa-contract-review",
    hasTranslation: true,
    category: "B2B · SaaS 계약",
    title: "B2B 용역·SaaS 계약서 리스크 X-Ray",
    metaTitle:
      "B2B 용역·SaaS 계약서 독소조항 분석기 — 자동갱신·배상한도 점검 (ILB-002-10)",
    metaDescription:
      "스타트업·에이전시·기업이 체결하는 B2B 용역 계약서와 SaaS 약관의 무제한 배상, 자동갱신 족쇄, 일방 약관 변경, 데이터 소유권 리스크를 무료로 점검하세요.",
    heroHeadline: "B2B 용역·SaaS 계약서의 자동갱신 족쇄와 무제한 배상을 사전에 차단하세요",
    heroSubheadline:
      "법무팀 없는 스타트업·에이전시를 위한 10초 계약 X-Ray. 일방적 책임 전가, 90일 전 통보 자동갱신, 일방적 단가 인상 및 데이터 소유권 함정을 한눈에 파악합니다.",
    problemSolved:
      "B2B 마스터 용역 계약서(MSA)와 SaaS 구독·도입 계약서에서 무제한 손해배상, 불리한 자동갱신, 일방적 약관 변경, 데이터 권리 함정을 분석하고 수정 문구를 제공합니다.",
    priceUsd: 9,
    sampleInput: CONTRACT_SAMPLES.ko[0].content,
    systemPrompt: `${BASE_KO_CONTRACT_PROMPT}\n특히 한국 스타트업·에이전시·중소기업의 B2B 용역 계약서(MSA) 및 SaaS 도입·공급 계약서에서 발생하는 리스크(무제한 손해배상·간접손해 배상, 불리한 자동갱신 통지 기한 및 무제한 요금 인상, 공급사의 일방적 약관·서비스 변경권, 고객 데이터·산출물 소유권 모호성, 비대칭 중도 해지 위약금)를 집중 분석하세요.`,
    answerFirstSummary:
      "B2B 용역 및 SaaS 계약서에서는 무제한 면책·배상 조항과 90일 전 해지 통보 자동갱신, 일방적 요금 인상 조항이 기업 현금흐름에 큰 타격을 줍니다. ILB-002는 비대칭 리스크를 0~100 점수로 정량화하고, 거래처 법무·구매팀도 수용 가능한 상호 배상 한도와 갱신 수정안을 제시합니다.",
    beforeAfterTable: [
      {
        label: "손해배상 한도",
        amateur:
          "을은 본 계약과 관련해 발생하는 모든 직·간접 손해 및 제3자 분쟁에 대해 금액 한도 없이 배상한다.",
        shield:
          "고의·중과실을 제외하고 각 당사자의 총 배상 책임은 직전 12개월간 실제 지급된 계약 금액 총액을 한도로 하며 간접손해는 제외한다.",
      },
      {
        label: "자동갱신 · 단가 인상",
        amateur:
          "만료 90일 전 서면 해지 통지가 없으면 동일 조건으로 2년 자동 연장되며 공급사는 갱신 시 요금을 임의 인상할 수 있다.",
        shield:
          "만료 30일 전 사전 서면 합의 시 연장되며, 갱신 요금 인상은 직전 연도 대비 최대 5% 이내로 제한한다.",
      },
      {
        label: "일방 약관 변경",
        amateur:
          "공급사는 웹사이트 게시만으로 서비스 조건과 요금 정책을 수시로 변경할 수 있다.",
        shield:
          "중대한 조건 변경은 최소 30일 전 서면 통지하며, 고객사가 동의하지 않을 경우 위약금 없이 해지하고 미사용 잔액을 일할 환불받는다.",
      },
    ],
    faqs: [
      {
        question: "법무팀이 없는 에이전시나 초기 스타트업에 적합한가요?",
        answer:
          "네. 대기업·글로벌 벤더가 보낸 B2B 계약서나 영문 SaaS 약관에서 치명적인 상업적 리스크만 빠르게 솎아내 내부 의사결정과 수정 요청에 바로 쓸 수 있습니다.",
      },
      {
        question: "영문 B2B/SaaS 계약서를 올려도 한국어로 분석해 주나요?",
        answer:
          "네. 한국어 페이지(/ko)에서 영문 계약서 텍스트나 PDF를 올리면 핵심 원문을 인용하면서 전체 리스크 분석·수정 조항·협상 이메일을 한국어로 정리해 드립니다.",
      },
      {
        question: "팀 내부 공유용 PDF 리포트 출력이 가능한가요?",
        answer:
          "네. $9 단건 잠금 해제 후 '리포트 인쇄 / PDF 저장' 버튼을 누르면 A4 문서 레이아웃으로 깔끔하게 출력하거나 PDF로 저장할 수 있습니다.",
      },
      {
        question: "공식 법률 자문과 동일한 효력이 있나요?",
        answer:
          "아니요. 본 분석은 AI 기반 리스크 점검 정보이며 공식 법률 자문이 아닙니다. 대규모 계약 체결 전에는 변호사 검토를 받으시기 바랍니다.",
      },
    ],
  },
];
