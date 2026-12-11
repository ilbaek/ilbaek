import type { MetadataRoute } from "next";
import { TOOLS } from "@/data/tools";
import {
  getAlternateLanguageUrls,
  getToolUrl,
  LAST_MODIFIED_ISO,
  SITE_URL,
} from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages: MetadataRoute.Sitemap = [
    {
      url: `${SITE_URL}/en`,
      lastModified: LAST_MODIFIED_ISO,
      changeFrequency: "weekly",
      priority: 1.0,
      alternates: {
        languages: {
          en: `${SITE_URL}/en`,
          ko: `${SITE_URL}/ko`,
          "x-default": `${SITE_URL}/en`,
        },
      },
    },
    {
      url: `${SITE_URL}/ko`,
      lastModified: LAST_MODIFIED_ISO,
      changeFrequency: "weekly",
      priority: 0.95,
      alternates: {
        languages: {
          en: `${SITE_URL}/en`,
          ko: `${SITE_URL}/ko`,
          "x-default": `${SITE_URL}/en`,
        },
      },
    },
    {
      url: `${SITE_URL}/en/legal/terms`,
      lastModified: LAST_MODIFIED_ISO,
      changeFrequency: "monthly",
      priority: 0.3,
    },
    {
      url: `${SITE_URL}/en/legal/privacy`,
      lastModified: LAST_MODIFIED_ISO,
      changeFrequency: "monthly",
      priority: 0.3,
    },
    {
      url: `${SITE_URL}/en/legal/refund`,
      lastModified: LAST_MODIFIED_ISO,
      changeFrequency: "monthly",
      priority: 0.3,
    },
  ];

  const toolPages: MetadataRoute.Sitemap = TOOLS.map((tool) => ({
    url: getToolUrl(tool.locale, tool.slug),
    lastModified: LAST_MODIFIED_ISO,
    changeFrequency: "weekly",
    priority: 0.9,
    alternates: {
      languages: getAlternateLanguageUrls(tool),
    },
  }));

  return [...staticPages, ...toolPages];
}
