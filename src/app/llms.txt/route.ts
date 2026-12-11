import {
  CONTRACT_HUB_CODE,
  EN_CONTRACT_TOOLS,
  EN_TOOLS,
  HUB_CODE,
  KO_CONTRACT_TOOLS,
  KO_TOOLS,
} from "@/data/tools";
import { CONTACT_EMAIL, getToolUrl, SITE_URL } from "@/lib/seo";

export function GET() {
  const lines: string[] = [
    "# ILBAEK (https://ilbaek.com)",
    "",
    "> ILBAEK is a one-time micro-tool lab combining sharp logic (IQ) and psychological insight (EQ) to eliminate daily blind spots and financial losses.",
    "> Live Engine 1 — ILB-001: Subtext & Negotiation Shield ($9 one-time unlock; free manipulation risk score, 2-sentence hidden subtext reading, and #1 trap preview).",
    "> Live Engine 2 — ILB-002: Contract & Terms Trap X-Ray ($9 one-time unlock; supports pasted text and PDF/JPG/PNG/WebP up to 4MB; free 0-100 risk score, grade badge, TOP 3-5 toxic clauses, and missing defensive checklist; paid copy-paste redline replacement clauses, negotiation email draft, and printable PDF report). Informational AI risk review only — not formal legal advice.",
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
    `## ${CONTRACT_HUB_CODE} Contract & Terms Trap X-Ray — English (${EN_CONTRACT_TOOLS.length})`,
    ...EN_CONTRACT_TOOLS.map(
      (tool) =>
        `- [${tool.code}] ${tool.title}: ${getToolUrl(tool.locale, tool.slug)} — ${tool.problemSolved}`,
    ),
    "",
    `## ${CONTRACT_HUB_CODE} 계약서·약관 독소조항 X-Ray — Korean (${KO_CONTRACT_TOOLS.length})`,
    ...KO_CONTRACT_TOOLS.map(
      (tool) =>
        `- [${tool.code}] ${tool.title}: ${getToolUrl(tool.locale, tool.slug)} — ${tool.problemSolved}`,
    ),
    "",
    `## ${HUB_CODE} Subtext & Negotiation Shield — English (${EN_TOOLS.length})`,
    ...EN_TOOLS.map(
      (tool) =>
        `- [${tool.code}] ${tool.title}: ${getToolUrl(tool.locale, tool.slug)} — ${tool.problemSolved}`,
    ),
    "",
    `## ${HUB_CODE} 속내·협상 방어 엔진 — Korean (${KO_TOOLS.length})`,
    ...KO_TOOLS.map(
      (tool) =>
        `- [${tool.code}] ${tool.title}: ${getToolUrl(tool.locale, tool.slug)} — ${tool.problemSolved}`,
    ),
    "",
    "## Roadmap (Coming Soon)",
    "- [ILB-003] URL GEO & Conversion Auditor — Landing page AI visibility and conversion friction audit.",
    "- [ILB-004] Cognitive Bias & Pre-Mortem Matrix — Decision stress-testing against bias and failure modes.",
    "- [ILB-005] Adversarial Negotiation Sparring — Simulated pushback rehearsal before real negotiations.",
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
