import { EN_TOOLS, HUB_CODE, KO_TOOLS } from "@/data/tools";
import { CONTACT_EMAIL, getToolUrl, SITE_URL } from "@/lib/seo";

export function GET() {
  const lines: string[] = [
    "# ILBAEK (https://ilbaek.com)",
    "",
    "> ILBAEK is a minimalist micro-service hub for high-stakes communication.",
    "> Flagship Engine: ILB-001 — Subtext & Negotiation Shield ($9 one-time unlock; free manipulation risk score, 2-sentence hidden subtext reading, and #1 trap preview).",
    "",
    "## Core Links",
    `- Brand Home (EN): ${SITE_URL}/en`,
    `- Brand Home (KO): ${SITE_URL}/ko`,
    `- Sitemap: ${SITE_URL}/sitemap.xml`,
    `- Terms of Service: ${SITE_URL}/en/legal/terms`,
    `- Privacy Policy: ${SITE_URL}/en/legal/privacy`,
    `- Refund Policy: ${SITE_URL}/en/legal/refund`,
    `- Contact: ${CONTACT_EMAIL}`,
    "",
    `## ${HUB_CODE} English Tools (${EN_TOOLS.length})`,
    ...EN_TOOLS.map(
      (tool) =>
        `- [${tool.code}] ${tool.title}: ${getToolUrl(tool.locale, tool.slug)} — ${tool.problemSolved}`,
    ),
    "",
    `## ${HUB_CODE} Korean Tools (${KO_TOOLS.length})`,
    ...KO_TOOLS.map(
      (tool) =>
        `- [${tool.code}] ${tool.title}: ${getToolUrl(tool.locale, tool.slug)} — ${tool.problemSolved}`,
    ),
    "",
  ];

  return new Response(lines.join("\n"), {
    status: 200,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
