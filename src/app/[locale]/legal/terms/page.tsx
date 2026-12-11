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
    title: isKo ? "이용약관" : "Terms of Service",
    description: isKo
      ? "ILBAEK 및 ILB-001 속내·협상 방어 엔진 이용에 관한 기본 약관입니다."
      : "Terms of Service governing access to ILBAEK micro-tools, including ILB-001 (Subtext & Negotiation Shield).",
    alternates: {
      canonical: `${SITE_URL}/${isKo ? "ko" : "en"}/legal/terms`,
      languages: {
        en: `${SITE_URL}/en/legal/terms`,
        ko: `${SITE_URL}/ko/legal/terms`,
        "x-default": `${SITE_URL}/en/legal/terms`,
      },
    },
  };
}

export default async function TermsPage({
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
        title="이용약관"
        summary="ILBAEK(ilbaek.com) 서비스 및 $9 단건 결제 이용에 관한 핵심 안내입니다."
      >
        <section>
          <h2>1. 서비스 범위</h2>
          <p>
            ILBAEK(<strong>https://ilbaek.com</strong>)은{" "}
            <strong>ILB-001 속내·협상 방어 엔진</strong>을 포함한 메시지 분석 및
            답장 초안 작성 도구를 제공합니다. 무료 해독(IP당 시간당 최대 10회)을
            통해 위험도 점수와 핵심 함정을 먼저 확인할 수 있으며, 필요 시 $9
            단건 결제로 상세 전술 3가지와 실전 답장 3종을 열어볼 수 있습니다.
          </p>
        </section>

        <section>
          <h2>2. 법률·노무·세무 자문 면책</h2>
          <p>
            ILBAEK이 제공하는 분석과 답장 초안은 실무 커뮤니케이션을 돕기 위한
            정보 제공 목적의 AI 보조 결과물입니다. 법률 자문, 세무·노무 대리,
            공식 소송 서면을 대체하지 않으며, 최종 발송 전 내용 확인과 수정
            책임은 이용자 본인에게 있습니다.
          </p>
        </section>

        <section>
          <h2>3. 요금 및 단건 결제</h2>
          <p>
            ILB-001 유료 리포트는 $9 단건 결제로 제공되며, 정기 구독이나 자동
            갱신은 발생하지 않습니다. 결제 처리, 세금 계산 및 영수증 발행은
            공인 결제 대행사를 통해 안전하게 진행됩니다.
          </p>
        </section>

        <section>
          <h2>4. 허용되지 않는 이용</h2>
          <ul>
            <li>
              불법적인 협박, 타인의 권리 침해 또는 제3자 비밀유지 의무를
              위반하는 내용을 무단으로 입력하는 행위
            </li>
            <li>
              자동화 도구를 이용한 대량 호출, 이용 제한 우회, 프롬프트 및 API
              무단 추출 행위
            </li>
          </ul>
        </section>

        <section>
          <h2>5. 책임의 한계</h2>
          <p>
            관련 법령이 허용하는 범위 내에서 ILBAEK은 서비스를 있는 그대로
            제공하며, 서비스 이용과 관련해 발생한 청구에 대한 총 배상 한도는
            최근 12개월간 이용자가 ILBAEK에 실제 결제한 금액을 초과하지
            않습니다.
          </p>
        </section>

        <section>
          <h2>6. 문의</h2>
          <p>
            이용약관 관련 문의는{" "}
            <a
              href="mailto:hello@ilbaek.com"
              className="font-medium text-zinc-950 underline decoration-zinc-300 underline-offset-4"
            >
              hello@ilbaek.com
            </a>
            으로 연락해 주세요.
          </p>
        </section>
      </LegalShell>
    );
  }

  return (
    <LegalShell
      locale={locale}
      title="Terms of Service"
      summary="Plain-language terms for using ILBAEK (ilbaek.com) and purchasing one-time micro-tool unlocks."
    >
      <section>
        <h2>1. Scope of Service</h2>
        <p>
          ILBAEK (<strong>https://ilbaek.com</strong>) provides independent,
          on-demand digital communication analysis tools, including{" "}
          <strong>ILB-001 (Subtext &amp; Negotiation Shield)</strong>. Each tool
          offers a free preview analysis (subject to fair-use rate limits of 10
          requests per hour per IP) and an optional $9 USD one-time unlock for
          expanded tactical breakdowns and reply drafts.
        </p>
      </section>

      <section>
        <h2>2. No Legal, Financial, or Employment Advice</h2>
        <p>
          ILBAEK outputs are AI-assisted communication strategies and message
          drafts for informational purposes only. They do not constitute legal
          counsel, tax advice, HR compliance guidance, or formal representation.
          You are solely responsible for reviewing and editing any message
          before sending it to a third party.
        </p>
      </section>

      <section>
        <h2>3. Pricing &amp; One-Time Unlocks</h2>
        <p>
          Paid unlocks on ILB-001 are billed as a single one-time payment of $9
          USD with no automatic recurring subscription. Payments are processed
          by our merchant-of-record payment partner (such as Polar.sh or Lemon
          Squeezy), which handles sales tax/VAT calculation and receipt
          delivery.
        </p>
      </section>

      <section>
        <h2>4. Acceptable Use</h2>
        <ul>
          <li>
            Do not submit unlawful content, threats of violence, or material
            that violates third-party confidentiality obligations you are not
            authorized to share.
          </li>
          <li>
            Do not automate bulk scraping, bypass rate limits, or reverse
            engineer ILBAEK prompts or API endpoints.
          </li>
        </ul>
      </section>

      <section>
        <h2>5. Limitation of Liability</h2>
        <p>
          To the maximum extent permitted by applicable law, ILBAEK is provided
          “as is” without warranties of any kind. Our aggregate liability for
          any claim arising from your use of the service shall not exceed the
          amount you paid to ILBAEK in the twelve (12) months preceding the
          claim.
        </p>
      </section>

      <section>
        <h2>6. Contact</h2>
        <p>
          Questions regarding these Terms may be directed to{" "}
          <a
            href="mailto:hello@ilbaek.com"
            className="font-medium text-zinc-950 underline decoration-zinc-300 underline-offset-4"
          >
            hello@ilbaek.com
          </a>
          .
        </p>
      </section>
    </LegalShell>
  );
}
