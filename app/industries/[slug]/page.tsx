import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CheckCircle2, AlertTriangle, Sparkles } from "lucide-react";
import { PageHeader } from "@/components/ui/page-header";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/animations/reveal";
import { CtaBand } from "@/components/layout/cta-band";
import { ArrowIcon } from "@/components/ui/button";
import { industries, getIndustryBySlug } from "@/data/industries";
import { findServicePageBySlug } from "@/data/services";

export function generateStaticParams() {
  return industries.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const industry = getIndustryBySlug(slug);
  if (!industry) return {};
  return {
    title: `${industry.title} Digital Marketing — Industry Solutions`,
    description: industry.metaDescription,
    alternates: { canonical: `/industries/${industry.slug}` },
    openGraph: {
      title: `${industry.title} Marketing | More Visible`,
      description: industry.metaDescription,
      url: `/industries/${industry.slug}`,
    },
  };
}

export default async function IndustryDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const industry = getIndustryBySlug(slug);
  if (!industry) notFound();

  return (
    <>
      <PageHeader
        eyebrow={`Industry · ${industry.num}`}
        title={industry.title}
        description={`${industry.tagline} ${industry.intro}`}
        crumbs={[
          { label: "Industries", href: "/industries" },
          { label: industry.title },
        ]}
        highlights={industry.services.map((s) => findServicePageBySlug(s)?.title ?? s)}
      />

      {/* challenges */}
      <section className="bg-card py-20 lg:py-28">
        <div className="container-x">
          <SectionHeading
            eyebrow="The Landscape"
            title="Challenges We Help You *Overcome*"
            className="max-w-2xl"
          />
          <StaggerGroup className="mt-12 grid gap-5 lg:grid-cols-3">
            {industry.challenges.map((c) => (
              <StaggerItem key={c.title}>
                <div className="flex h-full flex-col rounded-2xl border border-line bg-surface/60 p-7">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-surface text-brand-red">
                    <AlertTriangle className="h-5 w-5" />
                  </span>
                  <h3 className="mt-5 font-display text-lg font-bold text-fg">{c.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-fg/60">{c.description}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* solutions */}
      <section className="bg-surface py-20 lg:py-28">
        <div className="container-x">
          <SectionHeading
            eyebrow="Our Approach"
            title="How We Drive Growth in *Your Sector*"
            className="max-w-2xl"
          />
          <StaggerGroup className="mt-12 grid gap-5 lg:grid-cols-3">
            {industry.solutions.map((s) => (
              <StaggerItem key={s.title}>
                <div className="flex h-full flex-col rounded-2xl border border-line bg-fg/[0.045] p-7 transition-colors duration-500 hover:border-brand-red/40">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-red text-white">
                    <Sparkles className="h-5 w-5" />
                  </span>
                  <h3 className="mt-5 font-display text-lg font-bold text-fg">{s.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{s.description}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* services */}
      <section className="bg-surface py-20 lg:py-24">
        <div className="container-x">
          <SectionHeading
            eyebrow="Recommended Services"
            title="The *Toolkit* for This Industry"
            className="max-w-2xl"
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {industry.services.map((slug, i) => {
              const service = findServicePageBySlug(slug);
              if (!service) return null;
              return (
                <Reveal key={slug} delay={i * 0.07}>
                  <Link
                    href={service.path}
                    className="group flex h-full flex-col rounded-[6px] border border-line bg-card p-6 transition-all duration-500 hover:-translate-y-2 hover:border-brand-red"
                  >
                    <span className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-red-dark">
                      {service.categoryTitle}
                    </span>
                    <h3 className="mt-2.5 font-display text-lg font-bold text-fg">
                      {service.title}
                    </h3>
                    <p className="mt-2.5 flex-1 text-sm leading-relaxed text-fg/55">
                      {service.desc}
                    </p>
                    <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-fg transition-colors group-hover:text-brand-red-dark">
                      Learn more
                      <ArrowIcon className="h-3.5 w-3.5" />
                    </span>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* stats */}
      <section className="bg-card py-16">
        <div className="container-x grid gap-6 lg:grid-cols-3">
          {industry.stats.map((stat, i) => (
            <Reveal key={stat.label} delay={i * 0.08}>
              <div className="flex items-start gap-4 rounded-2xl bg-surface p-7">
                <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-brand-red-dark" />
                <div>
                  <p className="font-display text-3xl font-bold text-fg">{stat.value}</p>
                  <p className="mt-1.5 text-sm text-fg/60">{stat.label}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* other industries */}
      <section className="bg-surface py-16 lg:py-20">
        <div className="container-x">
          <div className="flex flex-wrap items-center justify-between gap-6">
            <h2 className="font-display text-2xl font-bold tracking-tight text-fg">
              Explore other industries
            </h2>
            <Link
              href="/industries"
              className="group inline-flex items-center gap-2 text-sm font-semibold text-fg/70 hover:text-fg"
            >
              <ArrowLeft className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1" />
              All industries
            </Link>
          </div>
          <div className="mt-8 flex flex-wrap gap-2.5">
            {industries
              .filter((i) => i.slug !== industry.slug)
              .map((i) => (
                <Link
                  key={i.slug}
                  href={`/industries/${i.slug}`}
                  className="rounded-[6px] border border-line bg-card px-5 py-2.5 text-sm font-semibold text-fg/75 transition-all duration-300 hover:border-brand-red hover:bg-brand-red hover:text-white"
                >
                  {i.shortTitle}
                </Link>
              ))}
          </div>
        </div>
      </section>

      <CtaBand
        title={`Grow Your *${industry.shortTitle}* Business`}
        text="Let's map the highest-impact digital opportunities in your market — and build the plan to capture them."
      />
    </>
  );
}
