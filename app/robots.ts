import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

/** Tutti i motori di ricerca e gli assistenti AI possono leggere il sito, tranne l'Academy (riservata ai clienti). */
export default function robots(): MetadataRoute.Robots {
  const aiBots = [
    "GPTBot",
    "OAI-SearchBot",
    "ChatGPT-User",
    "ClaudeBot",
    "Claude-SearchBot",
    "Claude-User",
    "PerplexityBot",
    "Perplexity-User",
    "Google-Extended",
    "Applebot-Extended",
    "CCBot",
  ];
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: "/academy" }, ...aiBots.map((userAgent) => ({ userAgent, allow: "/", disallow: "/academy" }))],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
