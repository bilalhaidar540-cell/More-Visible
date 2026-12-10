/** Conservative, explicitly reviewed consolidations. Values are existing parent-page slugs. */
export const consolidatedServices: Record<string, Record<string, string>> = {
  seo: {
    "local-seo-optimization": "local-seo",
    "keyword-ranking-tracking": "seo-analytics",
    "organic-traffic-analysis": "seo-analytics",
    "seo-performance-reporting": "seo-analytics",
  },
  "web-development": {
    "conversion-focused-landing-pages": "landing-pages",
    "backup-recovery": "maintenance-support",
    "plugin-theme-updates": "maintenance-support",
  },
};

export function consolidatedParent(category: string, slug: string): string | undefined {
  return consolidatedServices[category]?.[slug];
}
