import type { Metadata } from "next";
import Link from "next/link";
import { FolderTree, RefreshCw } from "lucide-react";
import { PageHeader } from "@/components/ui/page-header";
import { Reveal } from "@/components/animations/reveal";
import { CtaBand } from "@/components/layout/cta-band";
import { buildSiteTree, countTreePages, type SiteNode } from "@/lib/site-tree";
import { siteConfig } from "@/data/site-config";

export const metadata: Metadata = {
  title: "Sitemap — Every Page on the Site | More Visible",
  description:
    "The complete More Visible website map in one aligned tree — every service, case study, article and page. Generated automatically, so it updates whenever the site does.",
  alternates: { canonical: "/sitemap" },
};

/* Nested lists keep the hierarchy aligned even when labels wrap on mobile. */
function TreeRow({ node, depth }: { node: SiteNode; depth: number }) {
  return (
    <li>
      <div className="group grid grid-cols-1 items-baseline gap-x-4 rounded-[6px] px-3 py-2 hover:bg-brand-red/6 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_auto]">
        <Link href={node.href} className={`min-w-0 break-words leading-6 transition-colors hover:text-brand-red focus-visible:outline-2 focus-visible:outline-brand-red ${depth === 0 ? "font-display text-base font-bold text-fg" : "text-sm font-medium text-fg/85"}`}>
          {node.label}
        </Link>
        <span className="hidden min-w-0 truncate font-mono text-xs text-muted md:block">{node.href}</span>
        {node.note && <span className="text-xs text-muted">{node.note}</span>}
      </div>
      {!!node.children?.length && (
        <ul className="ml-3 border-l border-line pl-3 sm:ml-5 sm:pl-4">
          {node.children.map((child) => <TreeRow key={child.href} node={child} depth={depth + 1} />)}
        </ul>
      )}
    </li>
  );
}

export default function SitemapPage() {
  const tree = buildSiteTree();
  const total = countTreePages(tree);

  return (
    <>
      <PageHeader
        eyebrow="Sitemap"
        title="The Complete Site Map"
        highlight="Site Map"
        description="Every page on the site in one aligned tree — services, case studies, articles and more. Generated from the site structure and content whenever the site is built."
        crumbs={[{ label: "Sitemap" }]}
        highlights={["Auto-updating", "Every page", "One tree"]}
      />

      <section className="bg-card py-14 lg:py-20">
        <div className="container-x">
          <Reveal>
            <div className="rounded-[16px] border border-line bg-bg p-5 sm:p-8 lg:p-10">
              {/* header strip */}
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-b border-line pb-5">
                <span className="flex items-center gap-2.5 font-display text-sm font-bold text-fg">
                  <FolderTree className="h-4 w-4 text-brand-red" />
                  {new URL(siteConfig.url).host}
                </span>
                <span className="rounded-full border border-brand-red/30 bg-brand-red/8 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-brand-red">
                  {total} pages
                </span>
                <span className="flex items-center gap-1.5 text-[11px] text-muted">
                  <RefreshCw className="h-3 w-3" />
                  Generated at build time
                </span>
              </div>

              {/* the aligned tree */}
              <ul className="mt-5 space-y-1">
                {tree.map((node) => (
                  <TreeRow key={node.href} node={node} depth={0} />
                ))}
              </ul>
            </div>
          </Reveal>

          <p className="mt-6 text-xs leading-relaxed text-muted">
            This map is built automatically at build time: static pages are discovered from the site structure and
            dynamic pages in the existing services, industries, case studies and blog sections expand from their content data. A machine-readable{" "}
            <a href="/sitemap.xml" className="text-brand-red underline-offset-4 hover:underline">
              sitemap.xml
            </a>{" "}
            is also available for search engines.
          </p>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
