import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LegalShell } from "@/components/LegalShell";
import { isLocale } from "@/lib/copy";
import { SITE_URL } from "@/lib/seo";

export function generateStaticParams() {
  return [{ locale: "en" }, { locale: "ko" }];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const isKo = locale === "ko";
  return {
    title: isKo ? "개인정보처리방침" : "Privacy Policy",
    description: isKo
      ? "ILBAEK이 입력 메시지와 결제·보안 데이터를 최소한으로 안전하게 처리하는 원칙입니다."
      : "How ILBAEK handles pasted message text, rate-limiting metadata, and payment receipts.",
    alternates: {
      canonical: `${SITE_URL}/${isKo ? "ko" : "en"}/legal/privacy`,
      languages: {
        en: `${SITE_URL}/en/legal/privacy`,
        ko: `${SITE_URL}/ko/legal/privacy`,
        "x-default": `${SITE_URL}/en/legal/privacy`,
      },
    },
  };
}

export default async function PrivacyPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  if (locale === "ko") {
    return (
      <LegalShell
        locale="ko"
        title="개인정보처리방침"
        summary="최소 수집, 외부 판매 금지, 분석 목적 외 사용 금지 원칙을 지킵니다."
      >
        <section>
          <h2>1. 입력하신 메시지 처리</h2>
          <p>
            도구에 붙여넣은 메시지(최대 4,000자)는 요청하신 분석 결과와 답장
            초안을 생성하기 위한 목적으로만 암호화 통신(HTTPS)을 통해 AI 분석
            엔진으로 전달됩니다. ILBAEK은 이용자 메시지를 공개 게시판이나 외부
            데이터셋으로 게시·판매하지 않습니다.
          </p>
          <p className="mt-2">
            민감한 회사명, 실명, 계좌번호 등이 포함된 경우 가명으로 바꾼 뒤
            입력하시는 것을 권장합니다.
          </p>
        </section>

        <section>
          <h2>2. 보안 및 이용 제한 기록</h2>
          <p>
            안정적인 서비스 운영과 무료 이용 한도(IP당 시간당 10회) 보호를 위해
            서버 메모리에 요청 시각을 일시적으로 보관하며, 60분이 지나면 자동
            삭제됩니다.
          </p>
        </section>

        <section>
          <h2>3. 결제 정보 보호</h2>
          <p>
            ILBAEK은 이용자의 신용카드 원본 번호를 직접 수집하거나 저장하지
            않습니다. 모든 결제는 공인 결제 대행사를 통해 암호화 처리됩니다.
          </p>
        </section>

        <section>
          <h2>4. 열람·삭제 요청 및 문의</h2>
          <p>
            고객 문의 이메일이나 결제 영수증 기록의 열람·정정·삭제는 언제든{" "}
            <a
              href="mailto:hello@ilbaek.com"
              className="font-medium text-zinc-950 underline decoration-zinc-300 underline-offset-4"
            >
              hello@ilbaek.com
            </a>
            으로 요청하실 수 있으며, 영업일 기준 5일 이내에 답변드립니다.
          </p>
        </section>
      </LegalShell>
    );
  }

  return (
    <LegalShell
      locale={locale}
      title="Privacy Policy"
      summary="Minimal data collection, zero selling of personal data, and strict purpose limitation for pasted messages."
    >
      <section>
        <h2>1. Message Text You Submit</h2>
        <p>
          When you paste a message into an ILBAEK tool (maximum 4,000
          characters), we transmit the text securely over HTTPS to our AI
          inference provider (Google Gemini API) strictly to generate your
          requested analysis and reply drafts. ILBAEK does not maintain a public
          archive of user messages and does not sell or rent submitted text.
        </p>
        <p className="mt-2">
          For sensitive workplace, client, or legal disputes, we recommend
          replacing real personal names, account numbers, and company names with
          placeholders before submitting.
        </p>
      </section>

      <section>
        <h2>2. Technical &amp; Rate-Limit Data</h2>
        <p>
          To protect service reliability and enforce our free-tier limit of 10
          analyses per hour per IP address, our server temporarily holds
          in-memory request timestamps keyed by IP address. These in-memory
          entries expire automatically after 60 minutes.
        </p>
      </section>

      <section>
        <h2>3. Payment Processing</h2>
        <p>
          ILBAEK does not collect or store raw credit card numbers. Checkout
          transactions, billing emails, and tax invoices are processed directly
          by our merchant-of-record checkout provider.
        </p>
      </section>

      <section>
        <h2>4. Your Rights &amp; Data Requests</h2>
        <p>
          You may request access to, correction of, or deletion of any support
          correspondence or billing record held by ILBAEK at any time by
          emailing{" "}
          <a
            href="mailto:hello@ilbaek.com"
            className="font-medium text-zinc-950 underline decoration-zinc-300 underline-offset-4"
          >
            hello@ilbaek.com
          </a>
          . We respond to all privacy inquiries within 5 business days.
        </p>
      </section>
    </LegalShell>
  );
}
