import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { PageHeader } from "@/components/ui/page-header";
import { DemoPill } from "@/components/ui/badges";
import { CtaBand } from "@/components/layout/cta-band";
import { Reveal } from "@/components/animations/reveal";
import { portfolioItems } from "@/data/projects";
import { siteConfig } from "@/data/site-config";

export const metadata: Metadata = {
  title: "Portfolio — Selected Work & Projects | More Visible",
  description:
    "Browse More Visible's portfolio of web, SEO, performance and creative projects across industries — demonstration entries ready for your real work.",
  alternates: { canonical: "/portfolio" },
};

const categories = ["All", ...Array.from(new Set(portfolioItems.map((p) => p.category)))];

export default function PortfolioPage() {
  return (
    <>
      <PageHeader
        eyebrow="Our Work"
        title="Selected Portfolio Highlights"
        highlight="Portfolio"
        description="A cross-section of the projects our teams deliver — from search growth and paid acquisition to websites, video and AI experiences."
        crumbs={[{ label: "Portfolio" }]}
        highlights={categories.slice(1)}
      />

      <section className="bg-brand-mist py-12">
        <div className="container-x flex flex-wrap items-center justify-between gap-4">
          <p className="text-sm text-brand-ink/60">
            <strong className="text-brand-ink">{siteConfig.name} portfolio (demonstration):</strong>{" "}
            replace these entries in <code className="rounded bg-white px-1.5 py-0.5 text-xs">/data/projects.ts</code>.
          </p>
          <DemoPill />
        </div>
      </section>

      <section className="bg-white py-16 lg:py-24">
        <div className="container-x">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {portfolioItems.map((item, i) => (
              <Reveal key={item.slug} delay={(i % 3) * 0.08}>
                <article className="group relative overflow-hidden rounded-2xl">
                  <Link href="/case-studies" className="block">
                    <div className="relative aspect-[4/4.4] overflow-hidden">
                      <Image
                        src={item.image}
                        alt={item.title}
                        fill
                        sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 30vw"
                        className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-brand-ink/90 via-brand-ink/20 to-transparent" />

                      <div className="absolute inset-x-0 bottom-0 p-6">
                        <div className="flex flex-wrap gap-1.5">
                          {item.tags.map((tag) => (
                            <span
                              key={tag}
                              className="rounded-full bg-white/12 px-2.5 py-1 text-[10px] font-semibold text-white/80 backdrop-blur-sm"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                        <h2 className="mt-3 font-display text-xl font-bold text-white">{item.title}</h2>
                        <p className="mt-1 text-sm text-white/65">{item.description}</p>
                      </div>

                      <span className="absolute right-5 top-5 flex h-11 w-11 translate-y-2 items-center justify-center rounded-full bg-brand-yellow text-brand-ink opacity-0 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0 group-hover:opacity-100">
                        <ArrowUpRight className="h-4.5 w-4.5" />
                      </span>
                    </div>
                  </Link>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title="Want Work Like This for *Your Brand*?"
        text="Every project starts with a conversation about your goals. Let's design the plan that gets you there."
        secondaryLabel="Read Case Studies"
        secondaryHref="/case-studies"
      />
    </>
  );
}
