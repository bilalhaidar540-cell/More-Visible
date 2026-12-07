"use client";

/**
 * Animated statistics band (dark) with counters.
 */
import { Counter } from "@/components/animations/counter";
import { StaggerGroup, StaggerItem } from "@/components/animations/reveal";
import { DemoPill } from "@/components/ui/badges";
import { siteConfig } from "@/data/site-config";

export function StatsBand() {
  return (
    <section className="relative overflow-hidden bg-brand-ink py-20 lg:py-24">
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand-yellow/60 to-transparent" />
      <div aria-hidden className="pointer-events-none absolute -left-24 top-1/2 h-[380px] w-[380px] -translate-y-1/2 rounded-full bg-brand-yellow/8 blur-[120px]" />
      <div className="container-x relative">
        <div className="mb-12 flex flex-wrap items-center justify-between gap-5">
          <div>
            <p className="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.24em] text-brand-yellow">
              <span className="h-px w-8 bg-brand-yellow" />
              By the numbers
            </p>
            <h2 className="mt-4 max-w-xl font-display text-[clamp(1.9rem,3.6vw,2.8rem)] font-bold leading-tight tracking-tight text-white">
              Growth you can measure, not just talk about.
            </h2>
          </div>
          <DemoPill label="Demonstration figures" />
        </div>

        <StaggerGroup className="grid gap-px overflow-hidden rounded-3xl bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
          {siteConfig.stats.map((stat) => (
            <StaggerItem key={stat.label} className="bg-brand-ink">
              <div className="group flex h-full flex-col justify-between p-8 transition-colors duration-500 hover:bg-brand-charcoal lg:p-10">
                <div className="font-display text-[clamp(2.6rem,5vw,4rem)] font-bold leading-none tracking-tight text-brand-yellow">
                  <Counter value={stat.value} suffix={stat.suffix} />
                </div>
                <div className="mt-6">
                  <p className="font-semibold text-white">{stat.label}</p>
                  <p className="mt-1.5 text-sm text-white/50">{stat.detail}</p>
                </div>
                <div className="mt-7 h-1 w-full overflow-hidden rounded-full bg-white/10">
                  <div className="h-full w-0 rounded-full bg-brand-yellow transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:w-full" />
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
