"use client";

/**
 * Reusable service-page sections driven by data/services.ts.
 * Each service route composes these with its own service entry.
 */
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  CheckCircle2,
  Sparkles,
  Search,
  Target,
  Share2,
  Code2,
  Filter,
  Video,
  PenLine,
  Gauge,
  Workflow,
} from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/animations/reveal";
import { Counter } from "@/components/animations/counter";
import { Accordion } from "@/components/ui/accordion";
import { CtaBand } from "@/components/layout/cta-band";
import { Button, ArrowIcon } from "@/components/ui/button";
import { getServiceBySlug, services, type Service } from "@/data/services";

const iconMap: Record<string, React.ElementType> = {
  seo: Search,
  "performance-marketing": Target,
  "ai-solutions": Sparkles,
  "social-media-marketing": Share2,
  "web-development": Code2,
  "lead-generation": Filter,
  "video-marketing": Video,
  "content-marketing": PenLine,
  "conversion-rate-optimization": Gauge,
  "marketing-automation": Workflow,
};

/** Overview + intro copy block */
export function ServiceOverview({ service }: { service: Service }) {
  const Icon = iconMap[service.slug] ?? Sparkles;
  return (
    <section className="relative overflow-hidden bg-card py-20 lg:py-28">
      <div aria-hidden className="pointer-events-none absolute right-0 top-0 h-[380px] w-[380px] rounded-[6px] bg-brand-red/7 blur-[120px]" />
      <div className="container-x relative grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
        <div>
          <SectionHeading
            eyebrow={`${service.category} — ${service.num}`}
            title={service.shortTitle}
            description={service.intro}
          />
          <Reveal delay={0.15}>
            <p className="mt-5 text-base leading-relaxed text-fg/65">{service.introSecondary}</p>
          </Reveal>
          <Reveal delay={0.25}>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Button href="/contact" variant="dark" icon={<ArrowIcon />}>
                Get a Free Consultation
              </Button>
              <Link
                href="#process"
                className="link-underline text-sm font-semibold text-fg/70 hover:text-fg"
              >
                See our process
              </Link>
            </div>
          </Reveal>
        </div>

        <div className="relative">
          <div className="rounded-[26px] border border-line bg-surface p-8">
            <div className="flex items-center gap-4">
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-red text-white">
                <Icon className="h-6 w-6" />
              </span>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-red-dark">
                  What you get
                </p>
                <p className="font-display text-xl font-bold text-fg">{service.title}</p>
              </div>
            </div>
            <ul className="mt-7 flex flex-col gap-3.5">
              {service.deliverables.map((item, i) => (
                <motion.li
                  key={item}
                  initial={{ opacity: 0, x: -18 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.07, ease: [0.16, 1, 0.3, 1] }}
                  className="flex items-start gap-3"
                >
                  <CheckCircle2 className="mt-0.5 h-4.5 w-4.5 shrink-0 text-brand-red-dark" />
                  <span className="text-sm font-medium text-fg/80">{item}</span>
                </motion.li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

/** "What's included" — sub-services grid */
export function ServiceHighlights({ service }: { service: Service }) {
  return (
    <section className="relative overflow-hidden bg-surface py-20 lg:py-28">
      <div className="container-x">
        <SectionHeading
          eyebrow="What's Included"
          title={`Everything Behind Our *${service.shortTitle}*`}
          description="Modular capabilities that combine into one coherent program — use the full stack or focus where the opportunity is biggest."
        />
        <StaggerGroup className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {service.highlights.map((h, i) => (
            <StaggerItem key={h.title}>
              <div className="group h-full rounded-[6px] border border-line bg-card p-7 transition-all duration-500 hover:-translate-y-2 hover:border-brand-red hover:shadow-[0_26px_60px_rgba(23,23,23,0.1)]">
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-[6px] bg-brand-red/15 font-display text-xs font-bold text-brand-red-dark transition-colors duration-500 group-hover:bg-brand-red group-hover:text-white">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="font-display text-lg font-bold tracking-tight text-fg">{h.title}</h3>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-fg/60">{h.description}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}

/** Process timeline */
export function ServiceProcess({ service }: { service: Service }) {
  return (
    <section id="process" className="relative overflow-hidden bg-surface py-20 lg:py-28">
      <div aria-hidden className="pointer-events-none absolute left-1/2 top-0 h-[360px] w-[700px] -translate-x-1/2 rounded-[6px] bg-brand-red/7 blur-[130px]" />
      <div className="container-x relative">
        <SectionHeading
          eyebrow="How We Work"
          title={`Our *${service.shortTitle}* Process`}
          description="A proven, transparent workflow — you always know what is happening, why, and what comes next."
        />
        <div className="mt-14 grid gap-6 lg:grid-cols-5">
          {service.process.map((step, i) => (
            <motion.div
              key={step.step}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.65, delay: i * 0.09, ease: [0.16, 1, 0.3, 1] }}
              className="group relative rounded-2xl border border-line bg-fg/[0.045] p-6 transition-colors duration-500 hover:border-brand-red/40"
            >
              <div className="flex items-center gap-3">
                <span className="font-display text-2xl font-bold text-brand-red">{step.step}</span>
                <div className="h-px flex-1 bg-line">
                  <div className="h-px w-0 bg-brand-red transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:w-full" />
                </div>
              </div>
              <h3 className="mt-5 font-display text-lg font-bold leading-snug tracking-tight text-fg">
                {step.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-muted">{step.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Stats strip */
export function ServiceStats({ service }: { service: Service }) {
  return (
    <section className="relative overflow-hidden bg-card py-16 lg:py-20">
      <div className="container-x">
        <div className="grid gap-px overflow-hidden rounded-2xl bg-surface/8 sm:grid-cols-2 lg:grid-cols-4">
          {service.stats.map((stat) => (
            <div key={stat.label} className="bg-card p-8 text-center">
              <p className="font-display text-[clamp(2.2rem,4vw,3.2rem)] font-bold leading-none tracking-tight text-fg">
                <Counter value={stat.value} suffix={stat.suffix} />
              </p>
              <p className="mt-3 text-sm text-fg/55">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/** FAQ + related services */
export function ServiceFaq({ service }: { service: Service }) {
  return (
    <section className="relative overflow-hidden bg-surface py-20 lg:py-28">
      <div className="container-x grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
        <div>
          <SectionHeading
            eyebrow="FAQ"
            title={`${service.shortTitle} — *Questions, Answered*`}
          />
          <div className="mt-9 rounded-2xl border border-line bg-card p-7">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-red-dark">
              Related services
            </p>
            <div className="mt-4 flex flex-col gap-2.5">
              {service.related.map((slug) => {
                const related = getServiceBySlug(slug);
                if (!related) return null;
                return (
                  <Link
                    key={slug}
                    href={related.path}
                    className="group flex items-center justify-between rounded-xl border border-line px-4 py-3 transition-all duration-300 hover:border-brand-red hover:bg-brand-red/8"
                  >
                    <span className="text-sm font-semibold text-fg">{related.shortTitle}</span>
                    <ArrowUpRight className="h-4 w-4 text-brand-red-dark transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
        <Accordion items={service.faqs} defaultOpen={0} />
      </div>
    </section>
  );
}

/** Bottom CTA */
export function ServiceCta({ service }: { service: Service }) {
  return (
    <CtaBand
      title={`Ready to grow with *${service.shortTitle}*?`}
      text="Let's talk about your goals and build a plan that turns digital investment into measurable growth."
      secondaryLabel="Explore All Services"
      secondaryHref="/services"
    />
  );
}

/** Full section stack for a service page */
export function ServiceSections({ slug }: { slug: string }) {
  const service = getServiceBySlug(slug);
  if (!service) return null;
  return (
    <>
      <ServiceOverview service={service} />
      <ServiceHighlights service={service} />
      <ServiceStats service={service} />
      <ServiceProcess service={service} />
      <ServiceFaq service={service} />
      <ServiceCta service={service} />
    </>
  );
}

/** For the services overview page */
export function AllServicesGrid() {
  return (
    <StaggerGroup className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {services.map((service) => {
        const Icon = iconMap[service.slug] ?? Sparkles;
        return (
          <StaggerItem key={service.slug}>
            <Link
              href={service.path}
              className="group flex h-full flex-col rounded-[6px] border border-line bg-card p-7 transition-all duration-500 hover:-translate-y-2 hover:border-transparent hover:bg-brand-ink hover:shadow-[0_30px_70px_rgba(23,23,23,0.16)]"
            >
              <div className="flex items-start justify-between">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-red text-white transition-transform duration-500 group-hover:rotate-6">
                  <Icon className="h-5.5 w-5.5" />
                </span>
                <span className="font-display text-sm font-bold tabular-nums text-fg/25 transition-colors group-hover:text-brand-red">
                  {service.num}
                </span>
              </div>
              <p className="mt-6 text-[11px] font-semibold uppercase tracking-[0.2em] text-brand-red-dark">
                {service.category}
              </p>
              <h3 className="mt-2 font-display text-xl font-bold tracking-tight text-fg transition-colors group-hover:text-white">
                {service.shortTitle}
              </h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-fg/60 transition-colors group-hover:text-white/65">
                {service.tagline}
              </p>
              <div className="mt-6 flex items-center gap-2 text-sm font-semibold text-fg transition-colors group-hover:text-brand-red">
                Know More
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
              </div>
            </Link>
          </StaggerItem>
        );
      })}
    </StaggerGroup>
  );
}
