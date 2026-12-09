import type { MetadataRoute } from "next";
import { siteConfig } from "@/data/site-config";
import { treePagePaths } from "@/lib/site-tree";

/** Keep the search-engine sitemap in sync with the visible sitemap. */
export default function sitemap(): MetadataRoute.Sitemap {
  const priorities: Record<string, number> = {
    "/": 1, "/about": 0.8, "/services": 0.9, "/case-studies": 0.8,
    "/portfolio": 0.7, "/industries": 0.7, "/testimonials": 0.6,
    "/blog": 0.8, "/contact": 0.9, "/careers": 0.5,
    "/privacy-policy": 0.3, "/terms-and-conditions": 0.3,
  };
  return treePagePaths().map((path) => ({
    url: `${siteConfig.url.replace(/\/$/, "")}${path}`,
    changeFrequency: path === "/" || path === "/blog" ? "weekly" :
      ["/contact", "/privacy-policy", "/terms-and-conditions"].includes(path) ? "yearly" : "monthly",
    priority: priorities[path] ?? (path.startsWith("/services/") ? 0.8 : 0.6),
  }));
}
