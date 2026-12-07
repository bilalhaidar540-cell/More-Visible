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
    <section className="relative overflow-hidden bg-white py-20 lg:py-28">
      <div aria-hidden className="pointer-events-none absolute right-0 top-0 h-[380px] w-[380px] rounded-full bg-brand-yellow/7 blur-[120px]" />
      <div className="container-x relative grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
        <div>
          <SectionHeading
            eyebrow={`${service.category} — ${service.num}`}
            title={service.shortTitle}
            description={service.intro}
          />
          <Reveal delay={0.15}>
            <p className="mt-5 text-base leading-relaxed text-brand-ink/65">{service.introSecondary}</p>
          </Reveal>
          <Reveal delay={0.25}>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Button href="/contact" variant="dark" icon={<ArrowIcon />}>
                Get a Free Consultation
              </Button>
              <Link
                href="#process"
                className="link-underline text-sm font-semibold text-brand-ink/70 hover:text-brand-ink"
              >
                See our process
              </Link>
            </div>
          </Reveal>
        </div>

        <div className="relative">
          <div className="rounded-[26px] border border-brand-ink/8 bg-brand-mist p-8">
            <div className="flex items-center gap-4">
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-yellow text-brand-ink">
                <Icon className="h-6 w-6" />
              </span>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-gold">
                  What you get
                </p>
                <p className="font-display text-xl font-bold text-brand-ink">{service.title}</p>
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
                  <CheckCircle2 className="mt-0.5 h-4.5 w-4.5 shrink-0 text-brand-gold" />
                  <span className="text-sm font-medium text-brand-ink/80">{item}</span>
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
    <section className="relative overflow-hidden bg-brand-mist py-20 lg:py-28">
      <div className="container-x">
        <SectionHeading
          eyebrow="What's Included"
          title={`Everything Behind Our *${service.shortTitle}*`}
          description="Modular capabilities that combine into one coherent program — use the full stack or focus where the opportunity is biggest."
        />
        <StaggerGroup className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {service.highlights.map((h, i) => (
            <StaggerItem key={h.title}>
              <div className="group h-full rounded-2xl border border-brand-ink/8 bg-white p-7 transition-all duration-500 hover:-translate-y-2 hover:border-brand-yellow hover:shadow-[0_26px_60px_rgba(23,23,23,0.1)]">
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-yellow/15 font-display text-xs font-bold text-brand-gold transition-colors duration-500 group-hover:bg-brand-yellow group-hover:text-brand-ink">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="font-display text-lg font-bold tracking-tight text-brand-ink">{h.title}</h3>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-brand-ink/60">{h.description}</p>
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
    <section id="process" className="relative overflow-hidden bg-brand-ink py-20 lg:py-28">
      <div aria-hidden className="pointer-events-none absolute left-1/2 top-0 h-[360px] w-[700px] -translate-x-1/2 rounded-full bg-brand-yellow/7 blur-[130px]" />
      <div className="container-x relative">
        <SectionHeading
          eyebrow="How We Work"
          title={`Our *${service.shortTitle}* Process`}
          description="A proven, transparent workflow — you always know what is happening, why, and what comes next."
          theme="dark"
        />
        <div className="mt-14 grid gap-6 lg:grid-cols-5">
          {service.process.map((step, i) => (
            <motion.div
              key={step.step}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.65, delay: i * 0.09, ease: [0.16, 1, 0.3, 1] }}
              className="group relative rounded-2xl border border-white/10 bg-white/[0.045] p-6 transition-colors duration-500 hover:border-brand-yellow/40"
            >
              <div className="flex items-center gap-3">
                <span className="font-display text-2xl font-bold text-brand-yellow">{step.step}</span>
                <div className="h-px flex-1 bg-white/10">
                  <div className="h-px w-0 bg-brand-yellow transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:w-full" />
                </div>
              </div>
              <h3 className="mt-5 font-display text-lg font-bold leading-snug tracking-tight text-white">
                {step.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-white/55">{step.description}</p>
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
    <section className="relative overflow-hidden bg-white py-16 lg:py-20">
      <div className="container-x">
        <div className="grid gap-px overflow-hidden rounded-2xl bg-brand-ink/8 sm:grid-cols-2 lg:grid-cols-4">
          {service.stats.map((stat) => (
            <div key={stat.label} className="bg-white p-8 text-center">
              <p className="font-display text-[clamp(2.2rem,4vw,3.2rem)] font-bold leading-none tracking-tight text-brand-ink">
                <Counter value={stat.value} suffix={stat.suffix} />
              </p>
              <p className="mt-3 text-sm text-brand-ink/55">{stat.label}</p>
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
    <section className="relative overflow-hidden bg-brand-mist py-20 lg:py-28">
      <div className="container-x grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
        <div>
          <SectionHeading
            eyebrow="FAQ"
            title={`${service.shortTitle} — *Questions, Answered*`}
          />
          <div className="mt-9 rounded-2xl border border-brand-ink/8 bg-white p-7">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-gold">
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
                    className="group flex items-center justify-between rounded-xl border border-brand-ink/8 px-4 py-3 transition-all duration-300 hover:border-brand-yellow hover:bg-brand-yellow/8"
                  >
                    <span className="text-sm font-semibold text-brand-ink">{related.shortTitle}</span>
                    <ArrowUpRight className="h-4 w-4 text-brand-gold transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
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
              className="group flex h-full flex-col rounded-3xl border border-brand-ink/8 bg-white p-7 transition-all duration-500 hover:-translate-y-2 hover:border-transparent hover:bg-brand-ink hover:shadow-[0_30px_70px_rgba(23,23,23,0.16)]"
            >
              <div className="flex items-start justify-between">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-yellow text-brand-ink transition-transform duration-500 group-hover:rotate-6">
                  <Icon className="h-5.5 w-5.5" />
                </span>
                <span className="font-display text-sm font-bold tabular-nums text-brand-ink/25 transition-colors group-hover:text-brand-yellow">
                  {service.num}
                </span>
              </div>
              <p className="mt-6 text-[11px] font-semibold uppercase tracking-[0.2em] text-brand-gold">
                {service.category}
              </p>
              <h3 className="mt-2 font-display text-xl font-bold tracking-tight text-brand-ink transition-colors group-hover:text-white">
                {service.shortTitle}
              </h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-brand-ink/60 transition-colors group-hover:text-white/65">
                {service.tagline}
              </p>
              <div className="mt-6 flex items-center gap-2 text-sm font-semibold text-brand-ink transition-colors group-hover:text-brand-yellow">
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
