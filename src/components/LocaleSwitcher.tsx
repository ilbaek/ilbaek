"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Locale } from "@/lib/types";

const EN_TO_KO_SLUGS: Record<string, string> = {
  // ILB-001
  "decode-client-email": "client-email-decoder",
  "scope-creep-response": "extra-work-refusal",
  "salary-negotiation-reply": "salary-negotiation-reply",
  "late-payment-reminder": "unpaid-invoice-reply",
  "polite-refund-refusal": "refund-defense-reply",
  // ILB-002
  "contract-trap-xray": "contract-trap-xray",
  "freelance-contract-review": "freelance-contract-xray",
  "creator-sponsorship-contract-review": "creator-sponsorship-contract-xray",
  "nda-red-flag-checker": "nda-toxic-clause-checker",
  "b2b-saas-msa-contract-review": "b2b-service-saas-contract-xray",
};

const KO_TO_EN_SLUGS: Record<string, string> = {
  // ILB-001
  "client-email-decoder": "decode-client-email",
  "extra-work-refusal": "scope-creep-response",
  "salary-negotiation-reply": "salary-negotiation-reply",
  "unpaid-invoice-reply": "late-payment-reminder",
  "refund-defense-reply": "polite-refund-refusal",
  // ILB-002
  "contract-trap-xray": "contract-trap-xray",
  "freelance-contract-xray": "freelance-contract-review",
  "creator-sponsorship-contract-xray": "creator-sponsorship-contract-review",
  "nda-toxic-clause-checker": "nda-red-flag-checker",
  "b2b-service-saas-contract-xray": "b2b-saas-msa-contract-review",
};

function resolveTargetHref(pathname: string, targetLocale: Locale): string {
  const segments = pathname.split("/").filter(Boolean);
  const currentLocale = segments[0];

  if (currentLocale === targetLocale) {
    return pathname;
  }

  // Tool page: /[locale]/tools/[slug]
  if (segments[1] === "tools" && segments[2]) {
    const slug = segments[2];
    if (currentLocale === "en" && targetLocale === "ko") {
      const paired = EN_TO_KO_SLUGS[slug];
      return paired ? `/ko/tools/${paired}` : "/ko";
    }
    if (currentLocale === "ko" && targetLocale === "en") {
      const paired = KO_TO_EN_SLUGS[slug];
      return paired ? `/en/tools/${paired}` : "/en";
    }
  }

  // Legal pages exist under both /en/legal/* and /ko/legal/*
  if (segments[1] === "legal" && segments[2]) {
    return `/${targetLocale}/legal/${segments[2]}`;
  }

  return `/${targetLocale}`;
}

export function LocaleSwitcher({
  locale,
  label,
}: {
  locale: Locale;
  label: string;
}) {
  const pathname = usePathname() || `/${locale}`;
  const enHref = resolveTargetHref(pathname, "en");
  const koHref = resolveTargetHref(pathname, "ko");

  return (
    <div
      role="group"
      aria-label={label}
      className="inline-flex items-center rounded-lg border border-zinc-200 bg-zinc-100/80 p-0.5 text-xs font-medium"
    >
      <Link
        href={enHref}
        className={`rounded-md px-2.5 py-1 transition-colors ${
          locale === "en"
            ? "bg-white text-zinc-950 shadow-2xs"
            : "text-zinc-500 hover:text-zinc-900"
        }`}
      >
        EN
      </Link>
      <Link
        href={koHref}
        className={`rounded-md px-2.5 py-1 transition-colors ${
          locale === "ko"
            ? "bg-white text-zinc-950 shadow-2xs"
            : "text-zinc-500 hover:text-zinc-900"
        }`}
      >
        한국어
      </Link>
    </div>
  );
}
