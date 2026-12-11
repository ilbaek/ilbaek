export type Locale = "en" | "ko";

export type BeforeAfterRow = {
  label: string;
  amateur: string;
  shield: string;
};

export type Faq = {
  question: string;
  answer: string;
};

export type Tool = {
  /** Immutable service code, e.g. ILB-001-04. */
  code: string;
  /** Shared engine this page belongs to. ILB-001 is the Subtext & Negotiation Shield. */
  hubCode: string;
  slug: string;
  locale: Locale;
  /** Slug of the paired page in the other language. Equals `slug` when no translation exists. */
  alternateSlug: string;
  /** True only when a real translated page exists at `alternateSlug`. */
  hasTranslation: boolean;
  category: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  heroHeadline: string;
  heroSubheadline: string;
  /** One sentence for AI directories such as /llms.txt. */
  problemSolved: string;
  priceUsd: number;
  sampleInput: string;
  systemPrompt: string;
  /** Exactly two sentences. Written so an answer engine can cite it directly. */
  answerFirstSummary: string;
  beforeAfterTable: [BeforeAfterRow, BeforeAfterRow, BeforeAfterRow];
  faqs: [Faq, Faq, Faq, Faq];
};

/** Safe to send to the browser. The system prompt stays on the server. */
export type PublicTool = Omit<Tool, "systemPrompt">;

export type ToolCard = Pick<
  Tool,
  | "code"
  | "hubCode"
  | "slug"
  | "locale"
  | "alternateSlug"
  | "hasTranslation"
  | "category"
  | "title"
  | "heroHeadline"
  | "heroSubheadline"
  | "metaDescription"
  | "priceUsd"
>;

export type Trap = {
  name: string;
  detail: string;
};

export type Analysis = {
  riskScore: number;
  hiddenSubtext: string;
  topTrap: string;
  allTraps: Trap[];
  replyDiplomatic: string;
  replyFirm: string;
  replyCounterOffer: string;
};

export type RiskBand = "low" | "caution" | "high";

export type ContractRiskGrade =
  | "Safe"
  | "Caution"
  | "High Risk"
  | "Do Not Sign";

export type ClauseSeverity = "Critical" | "High" | "Medium";

export type ToxicClause = {
  id: string;
  clauseTitle: string;
  trapType: string;
  severity: ClauseSeverity;
  originalQuote: string;
  worstCaseScenario: string;
  redlineReplacement: string;
  redlineRationale: string;
};

export type MissingProtection = {
  clauseName: string;
  status: "missing" | "weak";
  whyItMatters: string;
};

export type ContractAnalysis = {
  riskScore: number;
  riskGrade: ContractRiskGrade;
  executiveSummary: string;
  toxicClauses: ToxicClause[];
  missingProtections: MissingProtection[];
  negotiationEmail: {
    subject: string;
    body: string;
  };
};

export type ContractSamplePreset = {
  id: string;
  label: string;
  badge: string;
  content: string;
};
