import { GoogleGenAI, Type, type Schema } from "@google/genai";
import { NextResponse } from "next/server";
import { getToolByCode, getToolBySlug } from "@/data/tools";
import { extractJson } from "@/lib/analysis";
import {
  buildDevPreviewContractAnalysis,
  parseContractAnalysis,
} from "@/lib/contract-analysis";
import { isLocale } from "@/lib/copy";
import { checkRateLimit, extractClientIp } from "@/lib/rate-limit";

const MAX_CONTRACT_CHARS = 25000;
const MAX_NOTE_CHARS = 1000;
const MAX_FILE_BYTES = 4 * 1024 * 1024; // 4MB (Vercel serverless payload budget)
const DEFAULT_MODEL = "gemini-2.5-flash";
const FALLBACK_MODELS = [
  "gemini-3.5-flash-lite",
  "gemini-2.5-flash-lite",
] as const;

const ALLOWED_MIME_TYPES = new Set([
  "application/pdf",
  "image/jpeg",
  "image/png",
  "image/webp",
]);

function normalizeMimeType(file: File): string | null {
  const raw = (file.type || "").trim().toLowerCase();
  if (raw === "image/jpg") return "image/jpeg";
  if (ALLOWED_MIME_TYPES.has(raw)) return raw;

  const lowerName = file.name.toLowerCase();
  if (lowerName.endsWith(".pdf")) return "application/pdf";
  if (lowerName.endsWith(".jpg") || lowerName.endsWith(".jpeg")) {
    return "image/jpeg";
  }
  if (lowerName.endsWith(".png")) return "image/png";
  if (lowerName.endsWith(".webp")) return "image/webp";
  return null;
}

const CONTRACT_SCHEMA_EN: Schema = {
  type: Type.OBJECT,
  properties: {
    riskScore: {
      type: Type.INTEGER,
      description:
        "Overall contract asymmetry and financial/legal risk score from 0 to 100.",
    },
    riskGrade: {
      type: Type.STRING,
      enum: ["Safe", "Caution", "High Risk", "Do Not Sign"],
      description:
        "Overall risk grade badge: Safe (0-25), Caution (26-55), High Risk (56-80), Do Not Sign (81-100).",
    },
    executiveSummary: {
      type: Type.STRING,
      description:
        "Two to three crisp executive sentences summarizing the main commercial asymmetry and downside exposure.",
    },
    toxicClauses: {
      type: Type.ARRAY,
      description:
        "Top 3 to 5 most dangerous or one-sided clauses detected in the contract.",
      items: {
        type: Type.OBJECT,
        properties: {
          id: {
            type: Type.STRING,
            description: "Short identifier such as C1, C2, C3.",
          },
          clauseTitle: {
            type: Type.STRING,
            description: "Concise, punchy title naming the specific trap.",
          },
          trapType: {
            type: Type.STRING,
            description:
              "Short category label such as IP Grab, Unlimited Scope, Payment Trap, Liability Shift, Non-Compete, or Unilateral Termination.",
          },
          severity: {
            type: Type.STRING,
            enum: ["Critical", "High", "Medium"],
            description: "Risk level of this specific clause.",
          },
          originalQuote: {
            type: Type.STRING,
            description:
              "Direct core excerpt quoted verbatim (or faithfully transcribed from PDF/image) from the contract.",
          },
          worstCaseScenario: {
            type: Type.STRING,
            description:
              "Concrete worst-case financial, IP, or operational loss scenario if signed unchanged (1-2 sentences).",
          },
          redlineReplacement: {
            type: Type.STRING,
            description:
              "Clean, balanced, copy-paste-ready replacement clause text that neutralizes the trap while staying commercially reasonable.",
          },
          redlineRationale: {
            type: Type.STRING,
            description:
              "One crisp sentence explaining how the replacement clause protects the user.",
          },
        },
        required: [
          "id",
          "clauseTitle",
          "trapType",
          "severity",
          "originalQuote",
          "worstCaseScenario",
          "redlineReplacement",
          "redlineRationale",
        ],
      },
    },
    missingProtections: {
      type: Type.ARRAY,
      description:
        "Checklist of 4 to 6 critical defensive clauses that are missing or dangerously weak (e.g., Kill Fee, IP transfer upon full payment, revision cap, liability cap, late payment remedy).",
      items: {
        type: Type.OBJECT,
        properties: {
          clauseName: {
            type: Type.STRING,
            description: "Name of the missing or weak protective clause.",
          },
          status: {
            type: Type.STRING,
            enum: ["missing", "weak"],
            description: "Whether the protection is completely missing or weak.",
          },
          whyItMatters: {
            type: Type.STRING,
            description:
              "One concise sentence explaining what loss occurs without this safeguard.",
          },
        },
        required: ["clauseName", "status", "whyItMatters"],
      },
    },
    negotiationEmail: {
      type: Type.OBJECT,
      description:
        "Ready-to-send diplomatic email requesting the redline edits without killing the deal.",
      properties: {
        subject: {
          type: Type.STRING,
          description: "Polite, collaborative email subject line.",
        },
        body: {
          type: Type.STRING,
          description:
            "Complete, send-ready email summarizing the redline adjustments calmly and professionally.",
        },
      },
      required: ["subject", "body"],
    },
  },
  required: [
    "riskScore",
    "riskGrade",
    "executiveSummary",
    "toxicClauses",
    "missingProtections",
    "negotiationEmail",
  ],
};

const CONTRACT_SCHEMA_KO: Schema = {
  type: Type.OBJECT,
  properties: {
    riskScore: {
      type: Type.INTEGER,
      description: "계약서 종합 위험도 및 불공정 노출 점수 (0~100 정수).",
    },
    riskGrade: {
      type: Type.STRING,
      enum: ["Safe", "Caution", "High Risk", "Do Not Sign"],
      description:
        "등급 코드 (반드시 영어 enum 값 그대로 반환): Safe(0~25), Caution(26~55), High Risk(56~80), Do Not Sign(81~100).",
    },
    executiveSummary: {
      type: Type.STRING,
      description:
        "계약서 전체의 핵심 불균형과 서명 시 감수해야 할 리스크를 짚어주는 2~3문장의 자연스러운 한국어 요약.",
    },
    toxicClauses: {
      type: Type.ARRAY,
      description:
        "계약서에서 탐지된 가장 위험한 독소조항 TOP 3~5개 (모든 설명은 자연스러운 한국어).",
      items: {
        type: Type.OBJECT,
        properties: {
          id: {
            type: Type.STRING,
            description: "C1, C2, C3 형식의 식별자.",
          },
          clauseTitle: {
            type: Type.STRING,
            description: "독소조항의 핵심을 직관적으로 보여주는 한국어 제목.",
          },
          trapType: {
            type: Type.STRING,
            description:
              "함정 유형 태그 (예: 저작권 선탈취, 무제한 범위 확장, 정산 리스크 전가, 일방 해지, 무제한 배상, 과도한 경업금지).",
          },
          severity: {
            type: Type.STRING,
            enum: ["Critical", "High", "Medium"],
            description:
              "위험도 레벨 (반드시 Critical, High, Medium 중 하나 반환).",
          },
          originalQuote: {
            type: Type.STRING,
            description:
              "계약서 텍스트 또는 PDF·이미지에서 직접 발췌한 핵심 원문 인용.",
          },
          worstCaseScenario: {
            type: Type.STRING,
            description:
              "이 조항 그대로 서명했을 때 최악의 경우 발생할 금전·저작권·업무 손실 시나리오 (1~2문장 한국어).",
          },
          redlineReplacement: {
            type: Type.STRING,
            description:
              "독소조항을 그대로 대체해 계약서에 복붙할 수 있는 공정하고 실무적인 한국어 안전 수정 조항(Redline) 문구.",
          },
          redlineRationale: {
            type: Type.STRING,
            description:
              "이 수정 조항이 어떤 리스크를 차단하는지 설명하는 1문장 한국어.",
          },
        },
        required: [
          "id",
          "clauseTitle",
          "trapType",
          "severity",
          "originalQuote",
          "worstCaseScenario",
          "redlineReplacement",
          "redlineRationale",
        ],
      },
    },
    missingProtections: {
      type: Type.ARRAY,
      description:
        "계약서에 교묘하게 누락되었거나 지나치게 약한 필수 방어 조항 체크리스트 4~6개 (예: 중도 해지 위약금/Kill Fee, 잔금 완납 전 저작권 귀속 제한, 수정 횟수 상한, 손해배상 한도 등).",
      items: {
        type: Type.OBJECT,
        properties: {
          clauseName: {
            type: Type.STRING,
            description: "누락되거나 미흡한 방어 조항 이름 (한국어).",
          },
          status: {
            type: Type.STRING,
            enum: ["missing", "weak"],
            description: "완전 누락은 missing, 불충분한 명시는 weak.",
          },
          whyItMatters: {
            type: Type.STRING,
            description:
              "이 방어 조항이 없을 때 생기는 실질적 손해를 설명하는 1문장 한국어.",
          },
        },
        required: ["clauseName", "status", "whyItMatters"],
      },
    },
    negotiationEmail: {
      type: Type.OBJECT,
      description:
        "거래를 깨지 않으면서 정중하게 수정 조항을 요청할 수 있는 실전 한국어 비즈니스 이메일 초안.",
      properties: {
        subject: {
          type: Type.STRING,
          description: "정중하고 협력적인 한국어 이메일 제목.",
        },
        body: {
          type: Type.STRING,
          description:
            "바로 복사해 보낼 수 있는 완성된 한국어 비즈니스 존댓말 이메일 본문.",
        },
      },
      required: ["subject", "body"],
    },
  },
  required: [
    "riskScore",
    "riskGrade",
    "executiveSummary",
    "toxicClauses",
    "missingProtections",
    "negotiationEmail",
  ],
};

const KO_CONTRACT_GUARD = `
[필수 언어·품질 규칙]
1. riskGrade("Safe"|"Caution"|"High Risk"|"Do Not Sign"), severity("Critical"|"High"|"Medium"), status("missing"|"weak") 3개 enum 필드를 제외한 모든 텍스트는 100% 자연스럽고 정확한 한국어 실무 계약 문체로 작성하세요.
2. originalQuote는 사용자가 붙여넣은 텍스트나 업로드한 PDF/이미지에서 실제 존재하는 핵심 문장을 그대로 인용하세요(문서가 영어 계약서라면 원문 인용 후 짧은 한국어 뜻풀이를 덧붙여도 좋습니다).
3. redlineReplacement는 상대방에게 수정안으로 그대로 보낼 수 있도록 제○조 형식 또는 명확한 계약 조항 문체로 완성하세요.
4. negotiationEmail은 거래를 깨지 않고 "상호 리스크를 명확히 하기 위한 표준 조정" 톤으로 정중하게 작성하세요.
5. 본 분석은 AI 기반 리스크 점검 정보이며 공식 법률 자문이 아님을 전제로, 과장된 법적 단정 대신 실무적 손실 리스크 중심으로 설명하세요.
`.trim();

const EN_CONTRACT_GUARD = `
[QUALITY & FORMAT RULES]
1. Return strictly valid JSON matching the schema. Do not wrap in markdown fences.
2. Quote actual excerpts from the provided contract text or uploaded PDF/image in originalQuote.
3. Make every redlineReplacement commercially realistic, balanced, and drop-in ready so counterparties actually accept it.
4. Keep negotiationEmail calm, peer-level, and deal-preserving ("standard operating terms so both sides stay aligned").
5. Frame insights as practical commercial risk review (not formal legal representation).
`.trim();

type ParsedPayload = {
  code?: string;
  slug?: string;
  locale?: string;
  contractText: string;
  contextNote: string;
  fileData?: {
    base64: string;
    mimeType: string;
    fileName: string;
  };
};

async function parseRequestPayload(
  request: Request,
): Promise<
  | { ok: true; data: ParsedPayload }
  | { ok: false; status: number; error: string; errorCode: string }
> {
  const contentType = (request.headers.get("content-type") || "").toLowerCase();

  if (contentType.includes("multipart/form-data")) {
    let formData: FormData;
    try {
      formData = await request.formData();
    } catch {
      return {
        ok: false,
        status: 400,
        error: "Invalid multipart form data.",
        errorCode: "invalid_form",
      };
    }

    const code = String(formData.get("code") ?? "").trim() || undefined;
    const slug = String(formData.get("slug") ?? "").trim() || undefined;
    const locale = String(formData.get("locale") ?? "").trim() || undefined;
    const contractText = String(formData.get("contractText") ?? "").trim();
    const contextNote = String(formData.get("contextNote") ?? "").trim();
    const fileEntry = formData.get("file");

    let fileData: ParsedPayload["fileData"];
    if (fileEntry && fileEntry instanceof File && fileEntry.size > 0) {
      if (fileEntry.size > MAX_FILE_BYTES) {
        return {
          ok: false,
          status: 413,
          error: "File exceeds the 4MB maximum size limit.",
          errorCode: "file_size",
        };
      }

      const mimeType = normalizeMimeType(fileEntry);
      if (!mimeType) {
        return {
          ok: false,
          status: 400,
          error: "Unsupported file format. Only PDF, JPG, PNG, and WebP are allowed.",
          errorCode: "file_type",
        };
      }

      const buffer = Buffer.from(await fileEntry.arrayBuffer());
      fileData = {
        base64: buffer.toString("base64"),
        mimeType,
        fileName: fileEntry.name || "contract",
      };
    }

    return {
      ok: true,
      data: { code, slug, locale, contractText, contextNote, fileData },
    };
  }

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return {
      ok: false,
      status: 400,
      error: "Invalid JSON payload.",
      errorCode: "invalid_json",
    };
  }

  return {
    ok: true,
    data: {
      code: typeof body.code === "string" ? body.code.trim() : undefined,
      slug: typeof body.slug === "string" ? body.slug.trim() : undefined,
      locale: typeof body.locale === "string" ? body.locale.trim() : undefined,
      contractText:
        typeof body.contractText === "string" ? body.contractText.trim() : "",
      contextNote:
        typeof body.contextNote === "string" ? body.contextNote.trim() : "",
    },
  };
}

export async function POST(request: Request) {
  const parsedRequest = await parseRequestPayload(request);
  if (!parsedRequest.ok) {
    return NextResponse.json(
      { error: parsedRequest.error, errorCode: parsedRequest.errorCode },
      { status: parsedRequest.status },
    );
  }

  const { code, slug, locale, contractText, contextNote, fileData } =
    parsedRequest.data;

  if (!contractText && !fileData) {
    return NextResponse.json(
      {
        error: "Contract text or a PDF/image file is required.",
        errorCode: "empty",
      },
      { status: 400 },
    );
  }

  if (contractText.length > MAX_CONTRACT_CHARS) {
    return NextResponse.json(
      {
        error: `Contract text must be ${MAX_CONTRACT_CHARS} characters or fewer.`,
        errorCode: "length",
      },
      { status: 400 },
    );
  }

  const tool =
    code
      ? getToolByCode(code)
      : slug && locale && isLocale(locale)
        ? getToolBySlug(locale, slug)
        : undefined;

  if (!tool || tool.hubCode !== "ILB-002") {
    return NextResponse.json(
      { error: "Unknown ILB-002 contract tool.", errorCode: "unknown_tool" },
      { status: 404 },
    );
  }

  const effectiveLocale =
    locale && isLocale(locale) ? locale : tool.locale;

  const ip = extractClientIp(request.headers);
  const rate = checkRateLimit(ip);
  if (!rate.allowed) {
    return NextResponse.json(
      {
        error: "Rate limit exceeded. Maximum 10 free analyses per hour per IP.",
        errorCode: "rate_limited",
      },
      {
        status: 429,
        headers: {
          "Retry-After": String(rate.retryAfterSeconds),
          "X-RateLimit-Limit": String(rate.limit),
          "X-RateLimit-Remaining": "0",
        },
      },
    );
  }

  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) {
    if (process.env.NODE_ENV !== "production") {
      return NextResponse.json(
        {
          analysis: buildDevPreviewContractAnalysis(tool, effectiveLocale),
          preview: true,
          remaining: rate.remaining,
        },
        {
          status: 200,
          headers: {
            "X-RateLimit-Limit": String(rate.limit),
            "X-RateLimit-Remaining": String(rate.remaining),
          },
        },
      );
    }
    return NextResponse.json(
      { error: "Analysis engine is not configured.", errorCode: "missing_key" },
      { status: 503 },
    );
  }

  try {
    const ai = new GoogleGenAI({ apiKey });
    const isKorean = effectiveLocale === "ko";

    const systemInstruction = isKorean
      ? `${tool.systemPrompt}\n\n${KO_CONTRACT_GUARD}`
      : `${tool.systemPrompt}\n\n${EN_CONTRACT_GUARD}`;

    const trimmedNote = contextNote.slice(0, MAX_NOTE_CHARS);
    const promptLines = isKorean
      ? [
          `도구: ${tool.title} (${tool.code})`,
          `출력 언어: 한국어`,
          trimmedNote ? `사용자 상황 메모: ${trimmedNote}` : null,
          fileData
            ? `첨부 파일(${fileData.fileName}, ${fileData.mimeType})의 전체 계약 조항을 정밀하게 읽고 독소조항 TOP 3~5개, 누락된 방어 조항 체크리스트, 안전 수정 조항(Redline), 수정 요청 이메일 초안을 JSON으로 반환하세요.`
            : `아래 계약서/약관 본문을 정밀 분석해 독소조항 TOP 3~5개, 누락된 방어 조항 체크리스트, 안전 수정 조항(Redline), 수정 요청 이메일 초안을 JSON으로 반환하세요.`,
          contractText ? `---\n${contractText}\n---` : null,
        ]
      : [
          `Tool: ${tool.title} (${tool.code})`,
          `Locale: English (en-US)`,
          trimmedNote ? `User context note: ${trimmedNote}` : null,
          fileData
            ? `Carefully read the attached contract file (${fileData.fileName}, ${fileData.mimeType}) and return the structured JSON X-Ray with TOP 3–5 toxic clauses, missing defensive protections checklist, copy-paste safe redline replacements, and a deal-preserving negotiation email.`
            : `Carefully analyze the contract/terms text below and return the structured JSON X-Ray with TOP 3–5 toxic clauses, missing defensive protections checklist, copy-paste safe redline replacements, and a deal-preserving negotiation email.`,
          contractText ? `---\n${contractText}\n---` : null,
        ];

    const promptText = promptLines.filter(Boolean).join("\n");

    const parts: Array<
      | { text: string }
      | { inlineData: { data: string; mimeType: string } }
    > = [{ text: promptText }];

    if (fileData) {
      parts.push({
        inlineData: {
          data: fileData.base64,
          mimeType: fileData.mimeType,
        },
      });
    }

    const primaryModel = process.env.GEMINI_MODEL?.trim() || DEFAULT_MODEL;
    const candidateModels = [
      primaryModel,
      ...FALLBACK_MODELS.filter((m) => m !== primaryModel),
    ];

    let rawText: string | undefined;
    let lastError: unknown;

    for (const model of candidateModels) {
      try {
        const response = await ai.models.generateContent({
          model,
          contents: [{ role: "user", parts }],
          config: {
            systemInstruction,
            responseMimeType: "application/json",
            responseSchema: isKorean ? CONTRACT_SCHEMA_KO : CONTRACT_SCHEMA_EN,
            temperature: 0.25,
          },
        });
        rawText = response.text;
        if (rawText) break;
      } catch (err) {
        lastError = err;
        const status =
          typeof err === "object" && err !== null && "status" in err
            ? Number((err as { status?: unknown }).status)
            : undefined;
        if (status === 404) {
          continue;
        }
        throw err;
      }
    }

    if (!rawText) {
      throw lastError ?? new Error("Empty response from Gemini model.");
    }

    const parsed = parseContractAnalysis(extractJson(rawText));
    if (!parsed) {
      throw new Error(
        "Model response did not match required ContractAnalysis schema.",
      );
    }

    return NextResponse.json(
      {
        analysis: parsed,
        preview: false,
        remaining: rate.remaining,
      },
      {
        status: 200,
        headers: {
          "X-RateLimit-Limit": String(rate.limit),
          "X-RateLimit-Remaining": String(rate.remaining),
        },
      },
    );
  } catch (error) {
    console.error("[ILBAEK /api/analyze-contract]", error);
    return NextResponse.json(
      {
        error: "Failed to complete contract X-Ray analysis.",
        errorCode: "analysis_failed",
      },
      { status: 502 },
    );
  }
}
