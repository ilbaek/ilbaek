import { GoogleGenAI, Type, type Schema } from "@google/genai";
import { NextResponse } from "next/server";
import { getToolByCode, getToolBySlug } from "@/data/tools";
import { extractJson, parseAnalysis } from "@/lib/analysis";
import { isLocale } from "@/lib/copy";
import { checkRateLimit, extractClientIp } from "@/lib/rate-limit";
import { buildDevPreviewAnalysis } from "@/lib/sample-analysis";

const MAX_MESSAGE_CHARS = 4000;
const DEFAULT_MODEL = "gemini-2.5-flash";
const FALLBACK_MODELS = ["gemini-3.5-flash-lite", "gemini-2.5-flash-lite"] as const;

const ANALYSIS_SCHEMA_EN: Schema = {
  type: Type.OBJECT,
  properties: {
    riskScore: {
      type: Type.INTEGER,
      description: "Manipulation and leverage risk score from 0 to 100.",
    },
    hiddenSubtext: {
      type: Type.STRING,
      description:
        "Exactly two concise sentences decoding what the sender actually wants and what leverage they are testing.",
    },
    topTrap: {
      type: Type.STRING,
      description: "One crisp sentence naming the #1 hidden psychological trap.",
    },
    allTraps: {
      type: Type.ARRAY,
      description:
        "Exactly three psychological tactics and leverage gaps found in the message.",
      items: {
        type: Type.OBJECT,
        properties: {
          name: {
            type: Type.STRING,
            description: "Short name of the tactic or leverage play.",
          },
          detail: {
            type: Type.STRING,
            description:
              "One or two sentences explaining how the tactic operates and where the leverage gap sits.",
          },
        },
        required: ["name", "detail"],
      },
    },
    replyDiplomatic: {
      type: Type.STRING,
      description:
        "Warm, peer-level diplomatic reply that protects boundaries without friction.",
    },
    replyFirm: {
      type: Type.STRING,
      description:
        "Calm, firm, zero-guilt reply holding policy, price, or scope.",
    },
    replyCounterOffer: {
      type: Type.STRING,
      description:
        "Strategic counter-offer that anchors price, scope, timeline, or terms.",
    },
  },
  required: [
    "riskScore",
    "hiddenSubtext",
    "topTrap",
    "allTraps",
    "replyDiplomatic",
    "replyFirm",
    "replyCounterOffer",
  ],
};

const ANALYSIS_SCHEMA_KO: Schema = {
  type: Type.OBJECT,
  properties: {
    riskScore: {
      type: Type.INTEGER,
      description: "심리적 압박 및 금전·시간 손해 위험도 점수 (0~100 정수).",
    },
    hiddenSubtext: {
      type: Type.STRING,
      description:
        "상대방의 겉말 뒤에 숨은 진짜 의도와 양보 시 생길 손해를 짚는 정확히 2문장의 자연스러운 한국어.",
    },
    topTrap: {
      type: Type.STRING,
      description:
        "지금 가장 조심해야 할 핵심 심리 함정 1가지를 짚는 간결한 한국어 1문장.",
    },
    allTraps: {
      type: Type.ARRAY,
      description:
        "메시지에서 발견된 심리 압박 전술과 대응 포인트 정확히 3가지 (모두 한국어로만 작성).",
      items: {
        type: Type.OBJECT,
        properties: {
          name: {
            type: Type.STRING,
            description: "영문 병기 없이 간결하고 직관적인 한국어 전술 이름.",
          },
          detail: {
            type: Type.STRING,
            description:
              "이 전술이 어떻게 작동하며 왜 손해를 유발하는지 설명하는 1~2문장의 자연스러운 한국어.",
          },
        },
        required: ["name", "detail"],
      },
    },
    replyDiplomatic: {
      type: Type.STRING,
      description:
        "관계는 지키면서 부드럽게 선을 긋는, 바로 복사해 보낼 수 있는 정중한 한국어 비즈니스 존댓말 답장.",
    },
    replyFirm: {
      type: Type.STRING,
      description:
        "죄책감이나 과한 사과 없이 계약·원칙·기준을 단호하게 세우는 정중한 한국어 비즈니스 존댓말 답장.",
    },
    replyCounterOffer: {
      type: Type.STRING,
      description:
        "추가 견적, 범위 교체, 분할 선입금 등 나에게 유리한 조건을 역제안해 단가와 주도권을 방어하는 정중한 한국어 답장.",
    },
  },
  required: [
    "riskScore",
    "hiddenSubtext",
    "topTrap",
    "allTraps",
    "replyDiplomatic",
    "replyFirm",
    "replyCounterOffer",
  ],
};

const KO_STRICT_LANGUAGE_GUARD = `
[필수 언어 및 문체 규칙]
1. 반드시 모든 JSON 값(hiddenSubtext, topTrap, allTraps의 name과 detail, replyDiplomatic, replyFirm, replyCounterOffer)을 100% 자연스러운 현대 한국어로만 작성하세요.
2. 영어 단어, 영문 괄호 병기, 어색한 번역투 표현(예: 레버리지, 앵커링, 실드, 카운터오퍼, 경계를 건네다 등)을 절대 사용하지 마세요.
3. replyDiplomatic, replyFirm, replyCounterOffer 3종의 답장은 사용자가 그대로 복사해서 카카오톡이나 비즈니스 이메일로 바로 보낼 수 있는 완성된 한국어 존댓말(해요체 또는 하십시오체)로 작성하세요.
`.trim();

type AnalyzeRequestBody = {
  code?: unknown;
  slug?: unknown;
  locale?: unknown;
  message?: unknown;
};

export async function POST(request: Request) {
  let body: AnalyzeRequestBody;
  try {
    body = (await request.json()) as AnalyzeRequestBody;
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON payload.", errorCode: "invalid_json" },
      { status: 400 },
    );
  }

  const rawMessage =
    typeof body.message === "string" ? body.message.trim() : "";
  if (!rawMessage) {
    return NextResponse.json(
      { error: "Message is required.", errorCode: "empty" },
      { status: 400 },
    );
  }

  if (rawMessage.length > MAX_MESSAGE_CHARS) {
    return NextResponse.json(
      {
        error: `Message must be ${MAX_MESSAGE_CHARS} characters or fewer.`,
        errorCode: "length",
      },
      { status: 400 },
    );
  }

  const tool =
    typeof body.code === "string" && body.code.trim()
      ? getToolByCode(body.code)
      : typeof body.slug === "string" &&
          typeof body.locale === "string" &&
          isLocale(body.locale)
        ? getToolBySlug(body.locale, body.slug)
        : undefined;

  if (!tool) {
    return NextResponse.json(
      { error: "Unknown ILBAEK tool.", errorCode: "unknown_tool" },
      { status: 404 },
    );
  }

  const effectiveLocale =
    typeof body.locale === "string" && isLocale(body.locale)
      ? body.locale
      : tool.locale;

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
          analysis: buildDevPreviewAnalysis(tool, effectiveLocale),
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
      ? `${tool.systemPrompt}\n\n${KO_STRICT_LANGUAGE_GUARD}`
      : tool.systemPrompt;

    const prompt = isKorean
      ? [
          `도구: ${tool.title} (${tool.code})`,
          `출력 언어: 한국어 (반드시 모든 JSON 필드를 자연스러운 한국어로 작성)`,
          `아래 상대방 메시지를 분석해 정확한 JSON 객체로 응답하세요:`,
          `---`,
          rawMessage,
          `---`,
        ].join("\n")
      : [
          `Tool: ${tool.title} (${tool.code})`,
          `Locale: English (en-US)`,
          `Analyze the following incoming message and return the JSON object:`,
          `---`,
          rawMessage,
          `---`,
        ].join("\n");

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
          contents: prompt,
          config: {
            systemInstruction,
            responseMimeType: "application/json",
            responseSchema: isKorean ? ANALYSIS_SCHEMA_KO : ANALYSIS_SCHEMA_EN,
            temperature: 0.35,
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

    const parsed = parseAnalysis(extractJson(rawText));
    if (!parsed) {
      throw new Error("Model response did not match required Analysis schema.");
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
    console.error("[ILBAEK /api/analyze]", error);
    return NextResponse.json(
      { error: "Failed to complete analysis.", errorCode: "analysis_failed" },
      { status: 502 },
    );
  }
}
