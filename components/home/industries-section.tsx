"use client";

/**
 * Industries section — numbered rows with hover image reveal.
 */
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { industries } from "@/data/industries";

export function IndustriesSection() {
  const reduced = useReducedMotion();

  return (
    <section className="relative overflow-hidden bg-brand-mist py-24 lg:py-32">
      <div className="container-x">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <SectionHeading
            eyebrow="Industries"
            title="Digital Marketing Built Around *Your Business*"
            description="Sector experience means faster strategy, sharper messaging and fewer lessons learned on your budget."
            className="max-w-2xl"
          />
          <Link
            href="/industries"
            className="group inline-flex items-center gap-2.5 rounded-full border-2 border-brand-ink px-7 py-3.5 text-sm font-bold text-brand-ink transition-colors duration-300 hover:bg-brand-ink hover:text-white"
          >
            All Industries
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
          </Link>
        </div>

        <div className="mt-14 flex flex-col">
          {industries.slice(0, 5).map((industry, i) => (
            <motion.div
              key={industry.slug}
              initial={reduced ? false : { opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: i * 0.07, ease: [0.16, 1, 0.3, 1] }}
            >
              <Link
                href={`/industries/${industry.slug}`}
                className="group relative flex items-center gap-6 border-t border-brand-ink/10 py-7 last:border-b sm:gap-10"
              >
                <span className="font-display text-sm font-bold tabular-nums text-brand-ink/30 transition-colors duration-300 group-hover:text-brand-gold">
                  {industry.num}
                </span>
                <div className="flex-1">
                  <h3 className="font-display text-2xl font-bold tracking-tight text-brand-ink transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-3 sm:text-3xl lg:text-4xl">
                    {industry.title}
                  </h3>
                  <p className="mt-2 max-w-2xl text-sm leading-relaxed text-brand-ink/55 opacity-0 transition-all duration-500 group-hover:opacity-100 sm:text-base">
                    {industry.tagline}
                  </p>
                </div>
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-brand-ink/12 text-brand-ink transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:border-brand-yellow group-hover:bg-brand-yellow group-hover:rotate-45">
                  <ArrowUpRight className="h-4.5 w-4.5" />
                </span>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
