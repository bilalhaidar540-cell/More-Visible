import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { PageHeader } from "@/components/ui/page-header";
import { Reveal } from "@/components/animations/reveal";
import { DemoPill } from "@/components/ui/badges";
import { CtaBand } from "@/components/layout/cta-band";
import { caseStudies } from "@/data/projects";
import { siteConfig } from "@/data/site-config";

export const metadata: Metadata = {
  title: "Case Studies — Digital Marketing Results | More Visible",
  description:
    "Explore demonstration case studies showing how More Visible drives growth across SEO, performance marketing, social media, web development and AI — ready to be replaced with real client results.",
  alternates: { canonical: "/case-studies" },
};

export default function CaseStudiesPage() {
  return (
    <>
      <PageHeader
        eyebrow="The Proof"
        title="Case Studies & Client Stories"
        highlight="Client Stories"
        description="Illustrative engagement stories showing our full-funnel approach in action — across industries, channels and growth stages."
        crumbs={[{ label: "Case Studies" }]}
        highlights={["SEO & organic growth", "Paid performance", "Web & CRO", "AI & automation"]}
      />

      <section className="bg-surface py-16 lg:py-20">
        <div className="container-x">
          <div className="flex flex-wrap items-center justify-between gap-5">
            <p className="max-w-2xl text-sm leading-relaxed text-fg/60">
              <strong className="text-fg">{siteConfig.name} demonstration content:</strong>{" "}
              {siteConfig.demoNotice}
            </p>
            <DemoPill label="All results are illustrative" />
          </div>
        </div>
      </section>

      <section className="bg-card py-16 lg:py-24">
        <div className="container-x">
          <div className="grid gap-8 lg:grid-cols-2">
            {caseStudies.map((cs, i) => (
              <Reveal key={cs.slug} delay={(i % 2) * 0.1}>
                <Link
                  href={`/case-studies/${cs.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-[6px] border border-line bg-card transition-all duration-500 hover:-translate-y-2 hover:border-brand-red hover:shadow-[0_32px_80px_rgba(23,23,23,0.13)]"
                >
                  <div className="relative h-64 overflow-hidden">
                    <Image
                      src={cs.image}
                      alt={`${cs.client} case study`}
                      fill
                      sizes="(max-width: 1024px) 90vw, 44vw"
                      className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-107"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-brand-ink/80 via-brand-ink/10 to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6">
                      <div>
                        <span className="inline-flex rounded-[6px] bg-brand-red px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-white">
                          {cs.industry}
                        </span>
                        <p className="mt-2 text-xs font-semibold uppercase tracking-[0.16em] text-white/75">
                          {cs.client}
                        </p>
                      </div>
                      {cs.featured && <DemoPill label="Featured" className="bg-white/10 text-white/80" />}
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col p-7">
                    <h2 className="font-display text-xl font-bold leading-snug tracking-tight text-fg transition-colors duration-300 group-hover:text-brand-red-dark">
                      {cs.title}
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-fg/60">{cs.summary}</p>

                    <div className="mt-6 grid grid-cols-2 gap-3">
                      {cs.stats.slice(0, 4).map((stat) => (
                        <div key={stat.label} className="rounded-xl bg-surface p-3.5">
                          <p className="font-display text-xl font-bold text-fg">{stat.value}</p>
                          <p className="mt-0.5 text-[11px] leading-tight text-fg/55">{stat.label}</p>
                        </div>
                      ))}
                    </div>

                    <div className="mt-6 flex items-center gap-2 text-sm font-semibold text-fg">
                      Read the case study
                      <ArrowUpRight className="h-4 w-4 text-brand-red-dark transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                    </div>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title="Your Story Could Be *Next*"
        text="Tell us where you want to grow, and we'll show you the strategy to get there — with clear milestones and honest reporting."
        secondaryLabel="View Portfolio"
        secondaryHref="/portfolio"
      />
    </>
  );
}
