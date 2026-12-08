import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, ArrowLeft, CheckCircle2, ExternalLink, Lightbulb } from "lucide-react";
import { PageHeader } from "@/components/ui/page-header";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/animations/reveal";
import { DemoPill } from "@/components/ui/badges";
import { CtaBand } from "@/components/layout/cta-band";
import { caseStudies } from "@/data/projects";
import { siteConfig } from "@/data/site-config";

export function generateStaticParams() {
  return caseStudies.map((cs) => ({ slug: cs.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const cs = caseStudies.find((c) => c.slug === slug);
  if (!cs) return {};
  return {
    title: `${cs.client} Case Study — ${cs.title}`,
    description: cs.summary,
    alternates: { canonical: `/case-studies/${cs.slug}` },
    openGraph: {
      title: `${cs.client} Case Study | More Visible`,
      description: cs.summary,
      url: `/case-studies/${cs.slug}`,
    },
  };
}

export default async function CaseStudyDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const cs = caseStudies.find((c) => c.slug === slug);
  if (!cs) notFound();

  const related = caseStudies.filter((c) => c.slug !== cs.slug).slice(0, 3);

  return (
    <>
      <PageHeader
        eyebrow={`${cs.client} · ${cs.industry}`}
        title={cs.title}
        description={cs.summary}
        crumbs={[
          { label: "Case Studies", href: "/case-studies" },
          { label: cs.client },
        ]}
        highlights={cs.services}
        compact
      />

      {/* demo disclaimer */}
      <section className="border-b border-line bg-surface py-6">
        <div className="container-x flex flex-wrap items-center justify-between gap-4">
          <p className="text-xs leading-relaxed text-fg/55">
            <strong className="text-fg/75">Qualitative case study.</strong>{" "}
            {siteConfig.demoNotice}
          </p>
        </div>
      </section>

      {/* hero visual */}
      <section className="bg-card py-12 lg:py-16">
        <div className="container-x">
          <Reveal>
            <div className="relative aspect-[21/10] overflow-hidden rounded-[28px]">
              <Image
                src={cs.image}
                alt={`${cs.client} — ${cs.industry}`}
                fill
                sizes="90vw"
                className="object-cover"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-ink/35 to-transparent" />
            </div>
          </Reveal>
        </div>
      </section>

      {/* stats */}
      <section className="bg-surface py-14 lg:py-16">
        <div className="container-x">
          <StaggerGroup className="grid gap-px overflow-hidden rounded-2xl bg-line sm:grid-cols-2 lg:grid-cols-4">
            {cs.stats.map((stat) => (
              <StaggerItem key={stat.label} className="bg-surface">
                <div className="p-8">
                  <p className="font-display text-[clamp(2.2rem,4vw,3.2rem)] font-bold leading-none text-brand-red">
                    {stat.value}
                  </p>
                  <p className="mt-3 text-sm text-muted">{stat.label}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* story */}
      <section className="bg-card py-20 lg:py-28">
        <div className="container-x grid gap-14 lg:grid-cols-[1fr_2fr] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHeading eyebrow="The Story" title="From Challenge to *Outcome*" />
            <div className="mt-6 inline-flex items-center rounded-[6px] border border-line bg-white px-4 py-2.5">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={cs.logo.src}
                alt={`${cs.client} logo`}
                className="h-8 w-auto object-contain"
                style={{ aspectRatio: cs.logo.ratio }}
              />
            </div>
            <p className="mt-5 text-sm leading-relaxed text-fg/60">{cs.intro}</p>
            <div className="mt-8 flex flex-wrap gap-2">
              {cs.services.map((s) => (
                <span
                  key={s}
                  className="rounded-[6px] bg-brand-red/15 px-3.5 py-1.5 text-xs font-semibold text-brand-red-dark"
                >
                  {s}
                </span>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/contact"
                className="mv-fill group inline-flex items-center gap-2.5 rounded-[6px] bg-fg px-7 py-3.5 text-sm font-bold text-bg"
              >
                Start Your Story
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
              </Link>
              <a
                href={cs.website}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-[6px] border-2 border-fg px-7 py-3.5 text-sm font-bold text-fg transition-colors duration-300 hover:border-brand-red hover:text-brand-red"
              >
                Visit Client Website
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          <div className="flex flex-col gap-12">
            {[
              { label: "The Challenge", text: cs.challenge },
              { label: "Our Approach", text: cs.approach },
              { label: "The Solution", text: cs.solution },
              { label: "The Results", text: cs.results },
            ].map((block, i) => (
              <Reveal key={block.label} delay={i * 0.06}>
                <div>
                  <div className="flex items-center gap-3">
                    <CheckCircle2 className="h-5 w-5 text-brand-red-dark" />
                    <h2 className="font-display text-2xl font-bold tracking-tight text-fg">
                      {block.label}
                    </h2>
                  </div>
                  <p className="mt-4 text-base leading-relaxed text-fg/65">{block.text}</p>
                </div>
              </Reveal>
            ))}

            {/* key takeaways */}
            <Reveal>
              <div className="rounded-2xl border border-line bg-surface p-8">
                <div className="flex items-center gap-3">
                  <Lightbulb className="h-5 w-5 text-brand-red" />
                  <h2 className="font-display text-2xl font-bold tracking-tight text-fg">
                    Key Takeaways
                  </h2>
                </div>
                <ul className="mt-5 flex flex-col gap-3">
                  {cs.takeaways.map((t) => (
                    <li key={t} className="flex items-start gap-3">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand-red-dark" />
                      <span className="text-[15px] leading-relaxed text-fg/70">{t}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* related */}
      <section className="bg-surface py-16 lg:py-20">
        <div className="container-x">
          <div className="flex flex-wrap items-center justify-between gap-6">
            <h2 className="font-display text-2xl font-bold tracking-tight text-fg">
              More demonstration stories
            </h2>
            <Link
              href="/case-studies"
              className="group inline-flex items-center gap-2 text-sm font-semibold text-fg/70 hover:text-fg"
            >
              <ArrowLeft className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1" />
              Back to all case studies
            </Link>
          </div>
          <div className="mt-8 grid gap-5 lg:grid-cols-3">
            {related.map((r) => (
              <Link
                key={r.slug}
                href={`/case-studies/${r.slug}`}
                className="group rounded-[6px] border border-line bg-card p-6 transition-all duration-500 hover:-translate-y-2 hover:border-brand-red"
              >
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-red-dark">
                  {r.client}
                </p>
                <h3 className="mt-2 font-display text-lg font-bold leading-snug text-fg">
                  {r.title}
                </h3>
                <p className="mt-2 text-sm text-fg/55">{r.summary}</p>
              </Link>
            ))}

            {/* key takeaways */}
            <Reveal>
              <div className="rounded-2xl border border-line bg-surface p-8">
                <div className="flex items-center gap-3">
                  <Lightbulb className="h-5 w-5 text-brand-red" />
                  <h2 className="font-display text-2xl font-bold tracking-tight text-fg">
                    Key Takeaways
                  </h2>
                </div>
                <ul className="mt-5 flex flex-col gap-3">
                  {cs.takeaways.map((t) => (
                    <li key={t} className="flex items-start gap-3">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand-red-dark" />
                      <span className="text-[15px] leading-relaxed text-fg/70">{t}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <CtaBand title="Ready to Build Your *Case Study*?" />
    </>
  );
}
