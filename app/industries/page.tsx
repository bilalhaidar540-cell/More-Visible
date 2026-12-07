import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHeader } from "@/components/ui/page-header";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/animations/reveal";
import { CtaBand } from "@/components/layout/cta-band";
import { industries } from "@/data/industries";

export const metadata: Metadata = {
  title: "Industries We Serve — Sector-Specific Digital Marketing",
  description:
    "Digital marketing solutions tailored to your sector: healthcare, ecommerce, real estate, logistics, hospitality, education and technology — built around how your buyers decide.",
  alternates: { canonical: "/industries" },
};

export default function IndustriesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Industries"
        title="Digital Marketing Built Around Your Business"
        highlight="Your Business"
        description="Sector experience means sharper strategy, faster execution and messaging that resonates with the buyers who matter to you."
        crumbs={[{ label: "Industries" }]}
        highlights={industries.map((i) => i.shortTitle)}
      />

      <section className="bg-white py-20 lg:py-28">
        <div className="container-x">
          <SectionHeading
            eyebrow="Sector Expertise"
            title="We Speak Your *Industry's Language*"
            description="Every sector has its own buying cycles, regulations and competitive dynamics. Our playbooks are adapted to each — not copy-pasted."
            className="max-w-2xl"
          />
          <StaggerGroup className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {industries.map((industry) => (
              <StaggerItem key={industry.slug}>
                <Link
                  href={`/industries/${industry.slug}`}
                  className="group flex h-full flex-col rounded-3xl border border-brand-ink/8 bg-brand-mist/50 p-7 transition-all duration-500 hover:-translate-y-2 hover:border-brand-yellow hover:bg-white hover:shadow-[0_28px_70px_rgba(23,23,23,0.12)]"
                >
                  <div className="flex items-start justify-between">
                    <span className="font-display text-sm font-bold tabular-nums text-brand-ink/30 transition-colors group-hover:text-brand-gold">
                      {industry.num}
                    </span>
                    <span className="flex h-10 w-10 items-center justify-center rounded-full border border-brand-ink/10 text-brand-ink transition-all duration-500 group-hover:rotate-45 group-hover:border-brand-yellow group-hover:bg-brand-yellow">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>
                  <h2 className="mt-5 font-display text-xl font-bold tracking-tight text-brand-ink">
                    {industry.title}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-brand-ink/60">{industry.tagline}</p>
                  <div className="mt-5 flex flex-1 flex-col justify-end">
                    <div className="flex flex-wrap gap-1.5">
                      {industry.services.slice(0, 3).map((s) => (
                        <span
                          key={s}
                          className="rounded-full bg-brand-yellow/12 px-2.5 py-1 text-[10px] font-semibold text-brand-gold"
                        >
                          {s.replace(/-/g, " ")}
                        </span>
                      ))}
                    </div>
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      <section className="bg-brand-ink py-20 lg:py-24">
        <div className="container-x">
          <SectionHeading
            eyebrow="Cross-Industry Advantage"
            title="Experience That *Travels*"
            theme="dark"
            description="Patterns discovered in one sector often unlock growth in another. Our teams share learnings across every engagement — you benefit from the whole portfolio of experience."
            className="max-w-2xl"
          />
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {[
              {
                title: "Faster discovery",
                text: "We've seen your market's search patterns, funnel friction and channel economics before — so we start smarter.",
              },
              {
                title: "Sharper messaging",
                text: "Sector-aware copy and creative that speaks to real buyer concerns, not generic marketing-speak.",
              },
              {
                title: "Proven playbooks",
                text: "Strategies validated across industries, adapted to your specifics — lower risk, faster results.",
              },
            ].map((item, i) => (
              <Reveal key={item.title} delay={i * 0.1}>
                <div className="h-full rounded-2xl border border-white/10 bg-white/[0.04] p-7">
                  <h3 className="font-display text-lg font-bold text-white">{item.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-white/55">{item.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title="Your Industry. *Your Growth Plan.*"
        text="Tell us about your market and we'll show you the highest-impact opportunities — grounded in sector experience."
      />
    </>
  );
}
