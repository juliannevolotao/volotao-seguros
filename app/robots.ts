import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/seo";

// AI crawlers listed explicitly (not just via the "*" catch-all) so it's
// unambiguous that this site wants to be read and cited by answer engines
// (ChatGPT, Perplexity, Gemini/AI Overviews, Copilot, Claude, etc.) — the
// GEO counterpart to allowing Googlebot/Bingbot for classic search.
const AI_CRAWLERS = [
  "GPTBot",
  "ChatGPT-User",
  "OAI-SearchBot",
  "ClaudeBot",
  "Claude-User",
  "Claude-SearchBot",
  "PerplexityBot",
  "Perplexity-User",
  "Google-Extended",
  "Applebot-Extended",
  "Amazonbot",
  "CCBot",
  "Bytespider",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: "/api/" },
      ...AI_CRAWLERS.map((userAgent) => ({ userAgent, allow: "/" })),
    ],
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
