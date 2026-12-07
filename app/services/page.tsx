import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, ArrowUpRight } from "lucide-react";
import { PageHeader } from "@/components/ui/page-header";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/animations/reveal";
import { Accordion } from "@/components/ui/accordion";
import { CtaBand } from "@/components/layout/cta-band";
import { AllServicesGrid } from "@/components/services/service-sections";
import { generalFaqs } from "@/data/faq";

export const metadata: Metadata = {
  title: "Digital Marketing Services — SEO, PPC, Social, Web & AI",
  description:
    "Explore More Visible's full suite of digital marketing services: SEO, performance marketing, social media, web development, lead generation, video, content, CRO, automation and AI solutions.",
  alternates: { canonical: "/services" },
};

const pillars = [
  {
    title: "Organic Growth",
    text: "SEO, content and authority building that compound into durable, cost-efficient visibility.",
    href: "/seo",
  },
  {
    title: "Paid Performance",
    text: "Google Ads, Meta, LinkedIn and YouTube campaigns managed for profitable acquisition.",
    href: "/performance-marketing",
  },
  {
    title: "Experience & Conversion",
    text: "Websites, landing pages and CRO that turn hard-won attention into leads and sales.",
    href: "/web-development",
  },
  {
    title: "Applied AI",
    text: "Automation, GEO and conversational AI that make your marketing smarter and faster.",
    href: "/ai-solutions",
  },
];

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Our Services"
        title="Performance-Led Digital Marketing Services"
        highlight="Digital Marketing"
        description="From search visibility to sales pipeline — one integrated team connecting every digital capability around your business goals."
        crumbs={[{ label: "Services" }]}
        highlights={["SEO", "Performance Marketing", "Social Media", "Web Development", "AI Solutions"]}
      />

      {/* Pillars */}
      <section className="bg-white py-20 lg:py-28">
        <div className="container-x">
          <SectionHeading
            eyebrow="The Full Stack"
            title="Every Capability. *One Growth Plan.*"
            description="Buy a focused program or the full 360° partnership — either way, everything works from the same strategy."
            className="max-w-2xl"
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {pillars.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.08}>
                <Link
                  href={p.href}
                  className="group flex h-full flex-col rounded-2xl border border-brand-ink/8 bg-brand-mist/60 p-7 transition-all duration-500 hover:-translate-y-2 hover:border-brand-yellow hover:bg-white hover:shadow-[0_26px_60px_rgba(23,23,23,0.1)]"
                >
                  <h3 className="font-display text-xl font-bold text-brand-ink">{p.title}</h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-brand-ink/60">{p.text}</p>
                  <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-brand-gold">
                    Explore
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* All services grid */}
      <section className="bg-brand-mist py-20 lg:py-28">
        <div className="container-x">
          <SectionHeading
            eyebrow="All Services"
            title="Ten Ways We Make You *More Visible*"
            className="max-w-2xl"
          />
          <div className="mt-14">
            <AllServicesGrid />
          </div>
        </div>
      </section>

      {/* Engagement model */}
      <section className="bg-brand-ink py-20 lg:py-28">
        <div className="container-x grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <SectionHeading
              eyebrow="How We Engage"
              title="Flexible Models. *Serious Standards.*"
              theme="dark"
              description="Every engagement includes a dedicated strategist, transparent reporting and senior oversight — whatever the shape."
            />
          </div>
          <div className="flex flex-col gap-4">
            {[
              {
                title: "Project-Based",
                text: "Defined-scope work — website builds, audits, campaign launches — with clear deliverables and timelines.",
              },
              {
                title: "Monthly Growth Retainers",
                text: "Ongoing programs across one or more channels, with quarterly strategy reviews and continuous optimization.",
              },
              {
                title: "Integrated 360° Partnerships",
                text: "Full-funnel marketing-as-a-service: strategy, creative, media, web and reporting as one team.",
              },
              {
                title: "Consulting & Audits",
                text: "Expert second opinions, performance audits and strategic roadmaps for in-house teams.",
              },
            ].map((model, i) => (
              <Reveal key={model.title} delay={i * 0.08}>
                <div className="flex items-start gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-6">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand-yellow" />
                  <div>
                    <h3 className="font-display text-lg font-bold text-white">{model.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-white/55">{model.text}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-white py-20 lg:py-28">
        <div className="container-x grid gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div>
            <SectionHeading eyebrow="FAQ" title="Common *Questions*" />
          </div>
          <Accordion items={generalFaqs.slice(0, 6)} defaultOpen={0} />
        </div>
      </section>

      <CtaBand
        title="Not Sure Where to *Start*?"
        text="Book a free consultation — we'll assess your digital presence and recommend the highest-impact moves first."
      />
    </>
  );
}
