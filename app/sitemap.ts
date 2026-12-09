import type { MetadataRoute } from "next";
import { siteConfig } from "@/data/site-config";
import { serviceCategories, allServicePageParams } from "@/data/services";
import { industries } from "@/data/industries";
import { blogPosts } from "@/data/blog";
import { caseStudies } from "@/data/projects";
import { discoverStaticRoutes } from "@/lib/site-tree";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.url;

  const staticPages: MetadataRoute.Sitemap = [
    { url: `${base}/`, changeFrequency: "weekly", priority: 1 },
    { url: `${base}/about`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/services`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/case-studies`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/portfolio`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/industries`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/testimonials`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${base}/blog`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${base}/contact`, changeFrequency: "yearly", priority: 0.9 },
    { url: `${base}/careers`, changeFrequency: "monthly", priority: 0.5 },
    { url: `${base}/privacy-policy`, changeFrequency: "yearly", priority: 0.3 },
    { url: `${base}/terms-and-conditions`, changeFrequency: "yearly", priority: 0.3 },
  ];

  const serviceCategoryPages: MetadataRoute.Sitemap = serviceCategories.map((c) => ({
    url: `${base}/services/${c.slug}`,
    changeFrequency: "monthly",
    priority: 0.9,
  }));

  const servicePages: MetadataRoute.Sitemap = allServicePageParams().map((p) => ({
    url: `${base}/services/${p.category}/${p.slug}`,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  const industryPages: MetadataRoute.Sitemap = industries.map((i) => ({
    url: `${base}/industries/${i.slug}`,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  const blogPages: MetadataRoute.Sitemap = blogPosts.map((p) => ({
    url: `${base}/blog/${p.slug}`,
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  const casePages: MetadataRoute.Sitemap = caseStudies.map((c) => ({
    url: `${base}/case-studies/${c.slug}`,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  // auto-include any new static page discovered in app/ (e.g. new routes
  // added later) that the tuned list above does not already cover
  const tuned = new Set(staticPages.map((x) => x.url));
  const discovered: MetadataRoute.Sitemap = discoverStaticRoutes()
    .map((r) => `${base}${r === "/" ? "/" : r}`)
    .filter((u) => !tuned.has(u))
    .map((url) => ({ url, changeFrequency: "monthly" as const, priority: 0.6 }));

  const all = [
    ...staticPages,
    ...discovered,
    ...serviceCategoryPages,
    ...servicePages,
    ...industryPages,
    ...blogPages,
    ...casePages,
  ];
  const seen = new Set<string>();
  return all.filter((e) => (seen.has(e.url) ? false : (seen.add(e.url), true)));
}
