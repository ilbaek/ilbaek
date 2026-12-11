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
    title: isKo ? "환불 정책" : "Refund Policy",
    description: isKo
      ? "ILBAEK $9 단건 결제에 적용되는 14일 100% 환불 보장 정책입니다."
      : "14-day refund policy for ILBAEK $9 one-time digital unlocks. Contact hello@ilbaek.com for fast assistance.",
    alternates: {
      canonical: `${SITE_URL}/${isKo ? "ko" : "en"}/legal/refund`,
      languages: {
        en: `${SITE_URL}/en/legal/refund`,
        ko: `${SITE_URL}/ko/legal/refund`,
        "x-default": `${SITE_URL}/en/legal/refund`,
      },
    },
  };
}

export default async function RefundPage({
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
        title="환불 정책"
        summary="ILBAEK $9 단건 결제에는 결제 후 14일 이내 100% 환불 보장이 적용됩니다."
      >
        <section>
          <h2>1. 14일 100% 환불 보장</h2>
          <p>
            <strong>ILB-001 속내·협상 방어 엔진</strong>($9 단건 결제)을
            포함한 모든 유료 잠금 해제는 결제일로부터 14일 이내 전액 환불이
            가능합니다. 분석 결과가 정상적으로 열리지 않았거나, 실제 답장에
            도움이 되지 않았다면 조건 없이 $9 전액을 환불해 드립니다.
          </p>
        </section>

        <section>
          <h2>2. 환불 신청 방법</h2>
          <p>
            결제일로부터 14일 이내에{" "}
            <a
              href="mailto:hello@ilbaek.com"
              className="font-medium text-zinc-950 underline decoration-zinc-300 underline-offset-4"
            >
              hello@ilbaek.com
            </a>
            으로 아래 정보를 보내주세요.
          </p>
          <ul className="mt-2">
            <li>결제 시 입력한 이메일 주소 또는 주문 번호</li>
            <li>이용한 도구 코드 (예: ILB-001-18)</li>
            <li>간단한 환불 사유 한 줄 (서비스 개선에 참고합니다)</li>
          </ul>
        </section>

        <section>
          <h2>3. 환불 처리 기간</h2>
          <p>
            환불 접수 후 영업일 기준 2일 이내에 원 결제 수단으로 취소 처리를
            완료합니다. 카드사 정책에 따라 실제 승인 취소 반영까지 영업일 기준
            5~10일 정도 소요될 수 있습니다.
          </p>
        </section>

        <section>
          <h2>4. 중복 결제 및 오류 안내</h2>
          <p>
            네트워크 오류 등으로 중복 결제가 발생했다면 즉시{" "}
            <a
              href="mailto:hello@ilbaek.com"
              className="font-medium text-zinc-950 underline decoration-zinc-300 underline-offset-4"
            >
              hello@ilbaek.com
            </a>
            으로 알려주세요. 확인 즉시 중복 결제 건을 취소해 드립니다.
          </p>
        </section>
      </LegalShell>
    );
  }

  return (
    <LegalShell
      locale={locale}
      title="Refund Policy"
      summary="Straightforward 14-day refund policy on every $9 one-time ILBAEK unlock."
    >
      <section>
        <h2>1. 14-Day Satisfaction Guarantee</h2>
        <p>
          Every paid unlock on ILBAEK (including{" "}
          <strong>ILB-001: Subtext &amp; Negotiation Shield</strong> at $9
          one-time) is backed by a 14-day refund window from the date of
          purchase. If the unlocked analysis failed to load, produced an
          unusable error, or did not deliver practical value for your message,
          we will refund your $9 payment in full.
        </p>
      </section>

      <section>
        <h2>2. How to Request a Refund</h2>
        <p>
          Email{" "}
          <a
            href="mailto:hello@ilbaek.com"
            className="font-medium text-zinc-950 underline decoration-zinc-300 underline-offset-4"
          >
            hello@ilbaek.com
          </a>{" "}
          within 14 calendar days of purchase with:
        </p>
        <ul className="mt-2">
          <li>The email address used at checkout (or your order receipt ID).</li>
          <li>The tool code (for example, ILB-001-04).</li>
          <li>A brief one-line note on what went wrong so we can improve.</li>
        </ul>
      </section>

      <section>
        <h2>3. Processing Timeline</h2>
        <p>
          Approved refunds are issued back to your original payment method
          within 2 business days. Depending on your card issuer, the credit
          typically appears on your statement within 5–10 business days.
        </p>
      </section>

      <section>
        <h2>4. Duplicate Charges &amp; Billing Errors</h2>
        <p>
          If you were accidentally charged twice or experienced a checkout
          interruption, contact{" "}
          <a
            href="mailto:hello@ilbaek.com"
            className="font-medium text-zinc-950 underline decoration-zinc-300 underline-offset-4"
          >
            hello@ilbaek.com
          </a>{" "}
          immediately and we will reverse the duplicate charge right away.
        </p>
      </section>
    </LegalShell>
  );
}
