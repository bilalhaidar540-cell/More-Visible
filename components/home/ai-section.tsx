"use client";

/**
 * AI solutions section — "Make AI useful for your business" grid.
 */
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { StaggerGroup, StaggerItem } from "@/components/animations/reveal";
import { aiCapabilities } from "@/data/ai-solutions";

export function AiSection() {
  const reduced = useReducedMotion();

  return (
    <section className="relative overflow-hidden bg-surface py-24 lg:py-32">
      {/* decorative */}
      <div aria-hidden className="pointer-events-none absolute left-1/2 top-0 h-[420px] w-[820px] -translate-x-1/2 rounded-[6px] bg-brand-red/8 blur-[150px]" />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage:
            "radial-gradient(rgba(227, 38, 54,0.9) 1px, transparent 1px)",
          backgroundSize: "34px 34px",
          maskImage: "radial-gradient(ellipse 70% 60% at 50% 40%, black 20%, transparent 70%)",
        }}
      />

      <div className="container-x relative">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <SectionHeading
            eyebrow="Explore New Heights"
            title="Make *AI Useful* for Your Business"
            description="AI works best when it solves a clear business problem. We apply it across marketing, search, automation and customer journeys — improving efficiency and supporting better decisions, with people in control."
            className="max-w-3xl"
          />
          <motion.div
            initial={reduced ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Link
              href="/ai-solutions"
              className="group inline-flex items-center gap-2.5 rounded-[6px] bg-brand-red px-7 py-3.5 text-sm font-bold text-white transition-transform duration-300 hover:-translate-y-1"
            >
              Explore Our AI Hub
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
            </Link>
          </motion.div>
        </div>

        <StaggerGroup className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {aiCapabilities.map((cap) => (
            <StaggerItem key={cap.num}>
              <Link
                href={cap.href}
                className="group flex h-full flex-col rounded-[6px] border border-line bg-fg/[0.04] p-6 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-2 hover:border-brand-red/45 hover:bg-fg/[0.08]"
              >
                <div className="flex items-center justify-between">
                  <span className="font-display text-sm font-bold tabular-nums text-brand-red">
                    {cap.num}
                  </span>
                  <span className="flex h-9 w-9 items-center justify-center rounded-[6px] bg-brand-red/10 text-brand-red transition-colors duration-500 group-hover:bg-brand-red group-hover:text-white">
                    <Sparkles className="h-4 w-4" />
                  </span>
                </div>
                <h3 className="mt-5 font-display text-lg font-bold leading-snug tracking-tight text-fg">
                  {cap.title}
                </h3>
                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-muted">{cap.description}</p>
                <div className="mt-5 flex flex-wrap gap-1.5">
                  {cap.useCases.map((uc) => (
                    <span
                      key={uc}
                      className="rounded-full bg-fg/10 px-2.5 py-1 text-[10px] font-medium text-muted"
                    >
                      {uc}
                    </span>
                  ))}
                </div>
              </Link>
            </StaggerItem>
          ))}
        </StaggerGroup>

        <p className="mt-10 text-center text-xs uppercase tracking-[0.22em] text-muted">
          8 practical places AI helps — with humans in control
        </p>
      </div>
    </section>
  );
}
