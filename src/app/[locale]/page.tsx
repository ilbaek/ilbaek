import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { HomeCatalog } from "@/components/HomeCatalog";
import { TOOLS, toToolCard } from "@/data/tools";
import { isLocale } from "@/lib/copy";
import { buildHomeMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return [{ locale: "en" }, { locale: "ko" }];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) {
    return {};
  }
  return buildHomeMetadata(locale);
}

export default async function BrandHomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) {
    notFound();
  }

  const cards = TOOLS.map(toToolCard);
  return <HomeCatalog locale={locale} tools={cards} />;
}
