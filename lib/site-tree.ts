/**
 * ─────────────────────────────────────────────────────────────
 *  Site tree — single source of truth for the visible /sitemap
 *  page AND the XML sitemap (app/sitemap.ts).
 *
 *  Auto-update by construction:
 *  · every static route is DISCOVERED from the app/ directory
 *    (any new app/<segment>/page.tsx appears automatically), and
 *  · dynamic families expand from the shared data modules
 *    (services, industries, blog posts, case studies).
 *
 *  Server-only: reads the filesystem at build time.
 * ─────────────────────────────────────────────────────────────
 */
import fs from "node:fs";
import path from "node:path";
import { serviceCategories, allServices } from "@/data/services";
import { industries } from "@/data/industries";
import { blogPosts } from "@/data/blog";
import { caseStudies } from "@/data/projects";

export interface SiteNode {
  label: string;
  href: string;
  /** Short auto-generated count note ("105 services"). */
  note?: string;
  children?: SiteNode[];
}

/* ── static route discovery from the app/ directory ────────── */

const SKIP_DIRS = new Set(["api", "node_modules", "components"]);

function humanize(segment: string): string {
  return segment
    .split("-")
    .map((w) => (w.length <= 3 ? w.toUpperCase() : w[0].toUpperCase() + w.slice(1)))
    .join(" ");
}

const LABELS: Record<string, string> = {
  "": "Home",
  about: "About",
  services: "Services",
  portfolio: "Portfolio",
  industries: "Industries",
  "case-studies": "Case Studies",
  blog: "Blog",
  testimonials: "Testimonials",
  contact: "Contact",
  careers: "Careers",
  "privacy-policy": "Privacy Policy",
  "terms-and-conditions": "Terms & Conditions",
  sitemap: "Sitemap",
};

function walk(dir: string, segments: string[], out: string[]): void {
  let entries: fs.Dirent[];
  try {
    entries = fs.readdirSync(dir, { withFileTypes: true });
  } catch {
    return;
  }
  if (entries.some((e) => e.isFile() && e.name === "page.tsx")) {
    out.push("/" + segments.join("/"));
  }
  for (const entry of entries) {
    if (!entry.isDirectory()) continue;
    if (SKIP_DIRS.has(entry.name)) continue;
    // dynamic segments ([slug], [category] …) expand from data modules
    if (entry.name.startsWith("[") || entry.name.startsWith("(")) continue;
    walk(path.join(dir, entry.name), [...segments, entry.name], out);
  }
}

/** All static page routes found under app/ ("/", "/about", …). */
export function discoverStaticRoutes(): string[] {
  const out: string[] = [];
  walk(path.join(process.cwd(), "app"), [], out);
  return Array.from(new Set(out)).sort();
}

/* ── dynamic families from the shared data modules ─────────── */

function serviceTree(): SiteNode[] {
  return serviceCategories.map((category) => {
    const subGroups: SiteNode[] = (category.subCategories ?? []).map((sub) => ({
      label: sub.title,
      // the sub-category has its own page at /services/[category]/[slug]
      href: `/services/${category.slug}/${sub.slug}`,
      note: `${sub.services.length} services`,
      children: sub.services.map((s) => ({
        label: s.title,
        href: `/services/${category.slug}/${s.slug}`,
      })),
    }));
    const flatServices: SiteNode[] = (category.services ?? []).map((s) => ({
      label: s.title,
      href: `/services/${category.slug}/${s.slug}`,
    }));
    const childCount = allServices().filter((x) => x.category.slug === category.slug).length;
    return {
      label: category.title,
      href: `/services/${category.slug}`,
      note: `${childCount} services`,
      children: [...subGroups, ...flatServices],
    };
  });
}

function industryTree(): SiteNode[] {
  return industries.map((i) => ({
    label: i.title,
    href: `/industries/${i.slug}`,
  }));
}

function blogTree(): SiteNode[] {
  return blogPosts.map((p) => ({
    label: p.title,
    href: `/blog/${p.slug}`,
  }));
}

function caseTree(): SiteNode[] {
  return caseStudies.map((c) => ({
    label: c.title,
    href: `/case-studies/${c.slug}`,
    note: c.client,
  }));
}

/* ── full tree assembly ────────────────────────────────────── */

/** Preferred top-level order; any discovered route outside this list is appended automatically. */
const TOP_ORDER = [
  "/",
  "/about",
  "/services",
  "/portfolio",
  "/industries",
  "/case-studies",
  "/blog",
  "/testimonials",
  "/contact",
  "/careers",
  "/privacy-policy",
  "/terms-and-conditions",
  "/sitemap",
];

const EXPANSIONS: Record<string, () => SiteNode[]> = {
  "/services": serviceTree,
  "/industries": industryTree,
  "/blog": blogTree,
  "/case-studies": caseTree,
};

function topNote(href: string): string | undefined {
  switch (href) {
    case "/services":
      return `${serviceCategories.length} categories · ${allServices().length} services`;
    case "/industries":
      return `${industries.length} industries`;
    case "/blog":
      return `${blogPosts.length} articles`;
    case "/case-studies":
      return `${caseStudies.length} case studies`;
    default:
      return undefined;
  }
}

/** The complete site tree — rebuilds automatically when pages or data change. */
export function buildSiteTree(): SiteNode[] {
  const routes = discoverStaticRoutes();
  const known = new Set(routes);
  const ordered = [
    ...TOP_ORDER.filter((r) => known.has(r)),
    ...routes.filter((r) => !TOP_ORDER.includes(r)),
  ];
  return ordered.map((href) => {
    const segment = href.split("/").filter(Boolean).pop() ?? "";
    const label = LABELS[href] ?? humanize(segment);
    const expand = EXPANSIONS[href];
    return {
      label,
      href,
      note: topNote(href),
      children: expand ? expand() : undefined,
    };
  });
}

/** Total number of real pages in the tree (unique hrefs — group rows share their category page). */
export function countTreePages(nodes: SiteNode[] = buildSiteTree()): number {
  const hrefs = new Set<string>();
  const walkCount = (list: SiteNode[]) => {
    for (const node of list) {
      hrefs.add(node.href);
      if (node.children) walkCount(node.children);
    }
  };
  walkCount(nodes);
  return hrefs.size;
}
