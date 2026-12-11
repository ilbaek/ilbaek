import type { Metadata } from "next";
import { getCopy } from "@/lib/copy";
import type { Locale, Tool } from "@/lib/types";

export const SITE_URL = "https://ilbaek.com";
export const SITE_NAME = "ILBAEK";
export const CONTACT_EMAIL = "hello@ilbaek.com";
export const LAST_MODIFIED_ISO = "2026-12-12";

export function getToolPath(locale: Locale, slug: string): string {
  return `/${locale}/tools/${slug}`;
}

export function getToolUrl(locale: Locale, slug: string): string {
  return `${SITE_URL}${getToolPath(locale, slug)}`;
}

export function getAlternateLanguageUrls(tool: Tool): {
  en: string;
  ko: string;
  "x-default": string;
} {
  if (tool.locale === "en") {
    const enUrl = getToolUrl("en", tool.slug);
    const koUrl = tool.hasTranslation
      ? getToolUrl("ko", tool.alternateSlug)
      : `${SITE_URL}/ko`;
    return {
      en: enUrl,
      ko: koUrl,
      "x-default": enUrl,
    };
  }

  const koUrl = getToolUrl("ko", tool.slug);
  const enUrl = tool.hasTranslation
    ? getToolUrl("en", tool.alternateSlug)
    : `${SITE_URL}/en`;
  return {
    en: enUrl,
    ko: koUrl,
    "x-default": enUrl,
  };
}

export function buildHomeMetadata(locale: Locale): Metadata {
  const copy = getCopy(locale);
  const canonical = `${SITE_URL}/${locale}`;
  return {
    title: copy.homeTitle,
    description: copy.homeDescription,
    alternates: {
      canonical,
      languages: {
        en: `${SITE_URL}/en`,
        ko: `${SITE_URL}/ko`,
        "x-default": `${SITE_URL}/en`,
      },
    },
    openGraph: {
      title: copy.homeTitle,
      description: copy.homeDescription,
      url: canonical,
      siteName: SITE_NAME,
      locale: locale === "ko" ? "ko_KR" : "en_US",
      type: "website",
    },
  };
}

export function buildToolMetadata(tool: Tool): Metadata {
  const canonical = getToolUrl(tool.locale, tool.slug);
  const languages = getAlternateLanguageUrls(tool);

  return {
    title: tool.metaTitle,
    description: tool.metaDescription,
    alternates: {
      canonical,
      languages,
    },
    openGraph: {
      title: tool.metaTitle,
      description: tool.metaDescription,
      url: canonical,
      siteName: SITE_NAME,
      locale: tool.locale === "ko" ? "ko_KR" : "en_US",
      type: "website",
    },
  };
}

export function buildToolJsonLd(tool: Tool): Record<string, unknown> {
  const url = getToolUrl(tool.locale, tool.slug);

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareApplication",
        "@id": `${url}#software`,
        name: `${tool.title} (${tool.code})`,
        alternateName: `ILBAEK ${tool.hubCode} — ${tool.title}`,
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web",
        inLanguage: tool.locale,
        url,
        description: tool.metaDescription,
        featureList:
          tool.hubCode === "ILB-002"
            ? tool.locale === "ko"
              ? [
                  "텍스트 · PDF · 이미지(최대 4MB) 멀티모달 계약서 스캔",
                  "종합 위험도 점수 (0~100) 및 등급 배지 (Safe / Caution / High Risk / Do Not Sign)",
                  "독소조항 TOP 3~5 원문 인용 및 최악 손실 시나리오",
                  "누락된 필수 방어 조항 체크리스트",
                  "독소조항별 안전 수정 조항(Redline), 협상 이메일 초안 및 인쇄/PDF 리포트",
                ]
              : [
                  "Multimodal contract scan supporting pasted text, PDF, and images (up to 4MB)",
                  "Overall contract risk score (0-100) and grade badge (Safe / Caution / High Risk / Do Not Sign)",
                  "Top 3-5 toxic clauses with verbatim excerpts and worst-case loss scenarios",
                  "Missing defensive clauses checklist (Kill Fee, IP retention, revision cap, liability cap)",
                  "Copy-paste safe redline replacement clauses, negotiation email draft, and printable PDF report",
                ]
            : tool.locale === "ko"
              ? [
                  "심리적 압박 · 손해 위험도 점수 (0~100)",
                  "상대의 진짜 의도 2문장 속내 해독",
                  "심리 전술 3가지 및 핵심 대응 포인트",
                  "바로 복사해 보낼 수 있는 실전 답장 3종 (부드러운 거절 · 단호한 선 긋기 · 역제안)",
                ]
              : [
                  "Manipulation risk score (0-100)",
                  "Two-sentence hidden subtext decoder",
                  "Three psychological tactics and leverage gap breakdown",
                  "Three send-ready strategic reply drafts (diplomatic, firm, counter-offer)",
                ],
        offers: {
          "@type": "Offer",
          price: tool.priceUsd.toFixed(2),
          priceCurrency: "USD",
          availability: "https://schema.org/InStock",
          url,
        },
        provider: {
          "@type": "Organization",
          name: SITE_NAME,
          url: SITE_URL,
          email: CONTACT_EMAIL,
        },
      },
      {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        inLanguage: tool.locale,
        mainEntity: tool.faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      },
    ],
  };
}
