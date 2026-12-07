"use client";

/**
 * Homepage services showcase — interactive numbered cards
 * with hover reveals linking to every service page.
 */
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Search, Target, Sparkles, Share2, Code2, Filter, Video, PenLine, Gauge, Workflow } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { StaggerGroup, StaggerItem } from "@/components/animations/reveal";
import { services } from "@/data/services";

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

export function ServicesOverview() {
  const reduced = useReducedMotion();

  return (
    <section className="relative overflow-hidden bg-white py-24 lg:py-32">
      <div aria-hidden className="pointer-events-none absolute right-0 top-20 h-[420px] w-[420px] rounded-full bg-brand-yellow/8 blur-[130px]" />
      <div className="container-x relative">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="The Craft"
            title="Performance-Led *Digital Marketing* Services"
            description="One integrated team across search, media, creative, web and AI — connected around your business goals, from first touch to loyal customer."
            className="max-w-2xl"
          />
          <motion.div
            initial={reduced ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Link
              href="/services"
              className="group inline-flex items-center gap-2.5 rounded-full border-2 border-brand-ink px-7 py-3.5 text-sm font-bold text-brand-ink transition-colors duration-300 hover:bg-brand-ink hover:text-white"
            >
              View All Services
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
            </Link>
          </motion.div>
        </div>

        <StaggerGroup className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => {
            const Icon = iconMap[service.slug] ?? Sparkles;
            return (
              <StaggerItem key={service.slug}>
                <Link
                  href={service.path}
                  className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-brand-ink/8 bg-brand-mist/60 p-7 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-2 hover:border-transparent hover:bg-brand-ink hover:shadow-[0_30px_70px_rgba(23,23,23,0.18)]"
                >
                  {/* yellow corner accent on hover */}
                  <span
                    aria-hidden
                    className="absolute right-0 top-0 h-24 w-24 translate-x-8 -translate-y-8 rounded-full bg-brand-yellow opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-40"
                  />
                  <div className="flex items-start justify-between">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-yellow text-brand-ink transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-110 group-hover:rotate-6">
                      <Icon className="h-5.5 w-5.5" strokeWidth={2} />
                    </span>
                    <span className="font-display text-sm font-bold tabular-nums text-brand-ink/25 transition-colors duration-500 group-hover:text-brand-yellow">
                      {service.num}
                    </span>
                  </div>

                  <p className="mt-6 text-[11px] font-semibold uppercase tracking-[0.2em] text-brand-gold">
                    {service.category}
                  </p>
                  <h3 className="mt-2 font-display text-xl font-bold leading-snug tracking-tight text-brand-ink transition-colors duration-500 group-hover:text-white">
                    {service.shortTitle}
                  </h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-brand-ink/60 transition-colors duration-500 group-hover:text-white/65">
                    {service.tagline}
                  </p>

                  <div className="mt-6 flex items-center gap-2 text-sm font-semibold text-brand-ink transition-colors duration-500 group-hover:text-brand-yellow">
                    Know More
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1 group-hover:-translate-y-1" />
                  </div>
                </Link>
              </StaggerItem>
            );
          })}
        </StaggerGroup>
      </div>
    </section>
  );
}
