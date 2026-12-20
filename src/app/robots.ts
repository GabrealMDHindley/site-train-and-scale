import type { MetadataRoute } from "next";
import { site } from "@/data/site";

const INDEXABLE_BOTS = [
  "Googlebot",
  "Bingbot",
  "OAI-SearchBot",
  "PerplexityBot",
  "ClaudeBot",
  "Applebot",
  "GPTBot",
  "Claude-User",
] as const;

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: "/confirmation" },
      ...INDEXABLE_BOTS.map((userAgent) => ({
        userAgent,
        allow: "/",
        disallow: "/confirmation",
      })),
    ],
    sitemap: `${site.url}/sitemap.xml`,
  };
}
