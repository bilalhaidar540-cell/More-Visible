"use client";

/**
 * Testimonials — animated quote slider (auto + manual).
 */
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Quote, Star } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { DemoPill } from "@/components/ui/badges";
import { testimonials } from "@/data/testimonials";

export function TestimonialsSection() {
  const reduced = useReducedMotion();
  const [i, setI] = useState(0);
  const n = testimonials.length;

  useEffect(() => {
    if (reduced) return;
    const t = window.setInterval(() => setI((v) => (v + 1) % n), 6800);
    return () => window.clearInterval(t);
  }, [reduced, n]);

  const t = testimonials[i];

  return (
    <section className="relative overflow-hidden bg-white py-24 lg:py-32">
      <div aria-hidden className="pointer-events-none absolute -left-24 top-16 h-[380px] w-[380px] rounded-full bg-brand-yellow/8 blur-[120px]" />
      <div className="container-x relative">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <SectionHeading
            eyebrow="The Voices — Don't Just Take Our Word"
            title="What It's Like to *Work With Us*"
            className="max-w-2xl"
          />
          <div className="flex items-center gap-3">
            <DemoPill label="Demo testimonials" />
            <button
              type="button"
              onClick={() => setI((v) => (v - 1 + n) % n)}
              aria-label="Previous testimonial"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-brand-ink/12 text-brand-ink/60 transition-colors hover:border-brand-ink/40 hover:text-brand-ink"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => setI((v) => (v + 1) % n)}
              aria-label="Next testimonial"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-brand-ink/12 text-brand-ink/60 transition-colors hover:border-brand-ink/40 hover:text-brand-ink"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="relative mt-12 min-h-[22rem] sm:min-h-[19rem]">
          <AnimatePresence mode="wait">
            <motion.figure
              key={t.id}
              initial={reduced ? false : { opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduced ? undefined : { opacity: 0, y: -18 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="relative overflow-hidden rounded-[28px] border border-brand-ink/8 bg-brand-mist/70 p-8 sm:p-12"
            >
              <Quote className="absolute right-8 top-8 h-16 w-16 text-brand-yellow/25" aria-hidden />
              <div className="flex gap-1" aria-label={`${t.rating} out of 5 stars`}>
                {Array.from({ length: t.rating }).map((_, s) => (
                  <Star key={s} className="h-4 w-4 fill-brand-yellow text-brand-yellow" />
                ))}
              </div>
              <blockquote className="mt-6 max-w-4xl font-display text-xl font-medium leading-relaxed tracking-tight text-brand-ink sm:text-2xl lg:text-[1.75rem]">
                &ldquo;{t.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-2">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-brand-ink font-display text-sm font-bold text-brand-yellow">
                  {t.name
                    .split(" ")
                    .map((w) => w[0])
                    .join("")}
                </span>
                <span>
                  <span className="block text-sm font-bold text-brand-ink">{t.name}</span>
                  <span className="block text-xs text-brand-ink/55">
                    {t.role} — {t.company}
                  </span>
                </span>
                <span className="ml-auto rounded-full bg-brand-yellow/15 px-3.5 py-1.5 text-[11px] font-semibold text-brand-gold">
                  {t.service}
                </span>
              </figcaption>
            </motion.figure>
          </AnimatePresence>
        </div>

        <div className="mt-10 flex items-center justify-between">
          <div className="flex items-center gap-2">
            {testimonials.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                aria-label={`Testimonial ${idx + 1}`}
                onClick={() => setI(idx)}
                className={`h-1.5 rounded-full transition-all duration-500 ${
                  idx === i ? "w-8 bg-brand-gold" : "w-3 bg-brand-ink/12 hover:bg-brand-ink/25"
                }`}
              />
            ))}
          </div>
          <Link
            href="/testimonials"
            className="group inline-flex items-center gap-2 text-sm font-semibold text-brand-ink/70 hover:text-brand-ink"
          >
            Read all testimonials
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}
