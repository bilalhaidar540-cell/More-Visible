import type { Metadata } from "next";
import Link from "next/link";
import { FolderTree, RefreshCw } from "lucide-react";
import { PageHeader } from "@/components/ui/page-header";
import { Reveal } from "@/components/animations/reveal";
import { CtaBand } from "@/components/layout/cta-band";
import { buildSiteTree, countTreePages, type SiteNode } from "@/lib/site-tree";

export const metadata: Metadata = {
  title: "Sitemap — Every Page on the Site | More Visible",
  description:
    "The complete More Visible website map in one aligned tree — every service, case study, article and page. Generated automatically, so it updates whenever the site does.",
  alternates: { canonical: "/sitemap" },
};

/* ── one row of the aligned tree (box-drawing connectors) ──── */

function TreeRow({ node, prefix, isLast, depth }: { node: SiteNode; prefix: string; isLast: boolean; depth: number }) {
  const connector = prefix + (isLast ? "└── " : "├── ");
  const childPrefix = prefix + (isLast ? "    " : "│   ");
  return (
    <li>
      <div
        className={`group flex items-baseline gap-2 rounded-[6px] px-2 py-[3px] transition-colors duration-200 hover:bg-brand-red/6 ${
          depth === 0 ? "mt-1" : ""
        }`}
      >
        <span
          aria-hidden
          className="shrink-0 select-none whitespace-pre font-mono text-[10px] leading-6 text-muted/55 sm:text-xs"
        >
          {connector}
        </span>
        <Link
          href={node.href}
          className={`leading-6 transition-colors duration-200 group-hover:text-brand-red ${
            depth === 0
              ? "font-display text-[15px] font-bold text-fg sm:text-base"
              : depth === 1
                ? "text-[13.5px] font-semibold text-fg/85 sm:text-[15px]"
                : "text-[13px] text-fg/70 sm:text-sm"
          }`}
        >
          {node.label}
        </Link>
        <span aria-hidden className="hidden truncate font-mono text-[11px] text-muted/70 md:inline">
          {node.href}
        </span>
        {node.note && (
          <span className="ml-auto hidden shrink-0 rounded-full border border-line px-2.5 py-0.5 text-[10px] font-semibold tracking-wide text-muted sm:inline">
            {node.note}
          </span>
        )}
      </div>
      {node.children && node.children.length > 0 && (
        <ul>
          {node.children.map((child, i) => (
            <TreeRow key={child.href + i} node={child} prefix={childPrefix} isLast={i === node.children!.length - 1} depth={depth + 1} />
          ))}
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
        description="Every page on the site in one aligned tree — services, case studies, articles and more. Generated straight from the site itself, so it updates automatically whenever a page is added."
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
                  www.morevisible.com
                </span>
                <span className="rounded-full border border-brand-red/30 bg-brand-red/8 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-brand-red">
                  {total} pages
                </span>
                <span className="flex items-center gap-1.5 text-[11px] text-muted">
                  <RefreshCw className="h-3 w-3" />
                  Auto-generated — updates whenever pages change
                </span>
              </div>

              {/* the aligned tree */}
              <ul className="mt-5 overflow-x-auto">
                {tree.map((node, i) => (
                  <TreeRow key={node.href} node={node} prefix="" isLast={i === tree.length - 1} depth={0} />
                ))}
              </ul>
            </div>
          </Reveal>

          <p className="mt-6 text-xs leading-relaxed text-muted">
            This map is built automatically at build time: static pages are discovered from the site structure and
            dynamic pages (services, industries, case studies, articles) expand from the live content data. A machine-readable{" "}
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
