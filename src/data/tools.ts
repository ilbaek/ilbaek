import { EN_TOOLS } from "@/data/tools-en";
import { EN_CONTRACT_TOOLS, KO_CONTRACT_TOOLS } from "@/data/tools-ilb002";
import { KO_TOOLS } from "@/data/tools-ko";
import type { Locale, PublicTool, Tool, ToolCard } from "@/lib/types";

export const HUB_CODE = "ILB-001" as const;
export const CONTRACT_HUB_CODE = "ILB-002" as const;

export const TOOLS: readonly Tool[] = [
  ...EN_CONTRACT_TOOLS,
  ...KO_CONTRACT_TOOLS,
  ...EN_TOOLS,
  ...KO_TOOLS,
];

export { EN_CONTRACT_TOOLS, EN_TOOLS, KO_CONTRACT_TOOLS, KO_TOOLS };

export function getToolsByLocale(locale: Locale): Tool[] {
  return TOOLS.filter((tool) => tool.locale === locale);
}

export function getToolBySlug(locale: Locale, slug: string): Tool | undefined {
  return TOOLS.find((tool) => tool.locale === locale && tool.slug === slug);
}

export function getToolByCode(code: string): Tool | undefined {
  const normalized = code.trim().toUpperCase();
  return TOOLS.find((tool) => tool.code.toUpperCase() === normalized);
}

export function toPublicTool(tool: Tool): PublicTool {
  const { systemPrompt: _omit, ...publicTool } = tool;
  void _omit;
  return publicTool;
}

export function toToolCard(tool: Tool): ToolCard {
  return {
    code: tool.code,
    hubCode: tool.hubCode,
    slug: tool.slug,
    locale: tool.locale,
    alternateSlug: tool.alternateSlug,
    hasTranslation: tool.hasTranslation,
    category: tool.category,
    title: tool.title,
    heroHeadline: tool.heroHeadline,
    heroSubheadline: tool.heroSubheadline,
    metaDescription: tool.metaDescription,
    priceUsd: tool.priceUsd,
  };
}

export function getRelatedTools(tool: Tool, limit = 4): ToolCard[] {
  const sameLocale = TOOLS.filter(
    (item) => item.locale === tool.locale && item.code !== tool.code,
  );
  const sameEngineSameCat = sameLocale.filter(
    (item) => item.hubCode === tool.hubCode && item.category === tool.category,
  );
  const sameEngineOtherCat = sameLocale.filter(
    (item) => item.hubCode === tool.hubCode && item.category !== tool.category,
  );
  const otherEngines = sameLocale.filter(
    (item) => item.hubCode !== tool.hubCode,
  );
  return [...sameEngineSameCat, ...sameEngineOtherCat, ...otherEngines]
    .slice(0, limit)
    .map(toToolCard);
}

export function getAllToolParams(): Array<{ locale: Locale; slug: string }> {
  return TOOLS.map((tool) => ({
    locale: tool.locale,
    slug: tool.slug,
  }));
}
