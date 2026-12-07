"use client";

/**
 * ─────────────────────────────────────────────────────────────
 *  Homepage hero — opening animation sequence
 *
 *  Mirrors the reference opening style: masked headline lines
 *  rise into place, the visual panel un-clips from a zoomed
 *  state, floating analytics cards pop in around it and the
 *  marquee slides up at the end of the sequence.
 *
 *  The sequence starts the moment the preloader curtain lifts
 *  (see components/layout/preloader.tsx) — no jump, no flicker.
 * ─────────────────────────────────────────────────────────────
 */
import Link from "next/link";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUpRight, MousePointerClick, Sparkles, TrendingUp, Users } from "lucide-react";
import { useIntro } from "@/components/layout/preloader";
import { Marquee } from "@/components/ui/marquee";

const EASE = [0.16, 1, 0.3, 1] as const;

const heroLines = ["Boost Your", "Online Presence."];

const marqueeItems = [
  "SEO",
  "Performance Marketing",
  "Social Media",
  "Web Development",
  "AI Solutions",
  "Lead Generation",
  "Video Marketing",
  "Content Strategy",
  "Conversion Optimization",
];

export function Hero() {
  const reduced = useReducedMotion();
  const { phase, skip } = useIntro();
  // Start as soon as the loader is lifting (or instantly when skipped)
  const started = reduced || skip || phase !== "loading";

  return (
    <section className="relative flex min-h-[100svh] flex-col overflow-hidden bg-brand-ink text-white">
      {/* ── background atmosphere ─────────────────────────── */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <motion.div
          initial={reduced ? false : { opacity: 0 }}
          animate={started ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 1.2 }}
          className="absolute inset-0"
        >
          <div className="absolute -left-40 top-1/4 h-[560px] w-[560px] rounded-full bg-brand-yellow/10 blur-[160px] animate-pulse-soft" />
          <div className="absolute -right-32 top-0 h-[420px] w-[420px] rounded-full bg-brand-gold/10 blur-[130px]" />
          <div className="absolute bottom-0 left-1/2 h-[340px] w-[720px] -translate-x-1/2 rounded-full bg-brand-yellow/6 blur-[110px]" />
          {/* fine grid */}
          <div
            className="absolute inset-0 opacity-[0.055]"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
              backgroundSize: "72px 72px",
              maskImage: "radial-gradient(ellipse 90% 70% at 50% 30%, black 30%, transparent 75%)",
            }}
          />
        </motion.div>
      </div>

      {/* ── main grid ─────────────────────────────────────── */}
      <div className="container-x relative z-10 flex flex-1 items-center pb-16 pt-32 lg:pb-24 lg:pt-36">
        <div className="grid w-full items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8">
          {/* Left column — copy */}
          <div>
            {/* eyebrow */}
            <motion.div
              initial={reduced ? false : { opacity: 0, y: 20 }}
              animate={started ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.7, delay: 0.1, ease: EASE }}
              className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-white/12 bg-white/5 px-4 py-2 backdrop-blur-sm"
            >
              <Sparkles className="h-3.5 w-3.5 text-brand-yellow" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-white/80">
                Digital Marketing Agency · Pakistan → Worldwide
              </span>
            </motion.div>

            {/* headline */}
            <h1 className="font-display text-[clamp(3rem,8.2vw,6.6rem)] font-bold leading-[0.96] tracking-tight">
              {heroLines.map((line, i) => (
                <span key={i} className="line-mask">
                  <motion.span
                    className={`block ${i === 1 ? "text-brand-yellow" : ""}`}
                    initial={reduced ? false : { y: "112%" }}
                    animate={started ? { y: "0%" } : { y: "112%" }}
                    transition={{ duration: 1.05, delay: 0.22 + i * 0.14, ease: EASE }}
                  >
                    {line}
                  </motion.span>
                </span>
              ))}
            </h1>

            {/* rotating subline */}
            <motion.p
              initial={reduced ? false : { opacity: 0, y: 24 }}
              animate={started ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
              transition={{ duration: 0.8, delay: 0.55, ease: EASE }}
              className="mt-7 max-w-xl text-base leading-relaxed text-white/70 sm:text-lg"
            >
              More Visible is a results-driven digital marketing agency helping ambitious
              brands worldwide win attention, traffic and revenue — through SEO, performance
              media, AI-powered marketing and creative that compounds.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={reduced ? false : { opacity: 0, y: 24 }}
              animate={started ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
              transition={{ duration: 0.8, delay: 0.68, ease: EASE }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <Link
                href="/contact"
                className="group/cta relative inline-flex items-center gap-2.5 overflow-hidden rounded-full bg-brand-yellow px-8 py-4 text-[15px] font-bold text-brand-ink transition-transform duration-300 hover:-translate-y-1"
              >
                <span className="relative z-10">Get a Free Consultation</span>
                <ArrowUpRight className="relative z-10 h-5 w-5 transition-transform duration-300 group-hover/cta:translate-x-1 group-hover/cta:-translate-y-1" />
                <span
                  aria-hidden
                  className="absolute inset-0 translate-y-full rounded-full bg-white transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/cta:translate-y-0"
                />
              </Link>
              <Link
                href="/services"
                className="group/cta2 inline-flex items-center gap-2.5 rounded-full border-2 border-white/18 px-8 py-4 text-[15px] font-bold text-white transition-all duration-300 hover:border-brand-yellow hover:text-brand-yellow"
              >
                Explore Our Services
                <ArrowRight className="h-4.5 w-4.5 transition-transform duration-300 group-hover/cta2:translate-x-1.5" />
              </Link>
            </motion.div>

            {/* capability chips */}
            <motion.div
              initial={reduced ? false : { opacity: 0 }}
              animate={started ? { opacity: 1 } : { opacity: 0 }}
              transition={{ duration: 0.9, delay: 0.9 }}
              className="mt-10 flex flex-wrap gap-2.5"
            >
              {["Strategy-Led", "Data-Driven", "AI-Powered", "Global Delivery"].map((chip) => (
                <span
                  key={chip}
                  className="rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-semibold tracking-wide text-white/60"
                >
                  {chip}
                </span>
              ))}
            </motion.div>
          </div>

          {/* Right column — visual composition */}
          <div className="relative mx-auto w-full max-w-xl lg:max-w-none">
            {/* main visual */}
            <motion.div
              initial={reduced ? false : { clipPath: "inset(12% 12% 12% 12% round 28px)", scale: 1.16, opacity: 0 }}
              animate={
                started
                  ? { clipPath: "inset(0% 0% 0% 0% round 28px)", scale: 1, opacity: 1 }
                  : {}
              }
              transition={{ duration: 1.3, delay: 0.35, ease: EASE }}
              className="relative aspect-[4/5] w-full overflow-hidden rounded-[28px] border border-white/10 sm:aspect-[5/5]"
            >
              <Image
                src="/images/hero-visual.jpg"
                alt="Digital marketing growth dashboard visualization"
                fill
                priority
                sizes="(max-width: 1024px) 90vw, 44vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-ink/70 via-brand-ink/10 to-transparent" />

              {/* inner progress widget */}
              <motion.div
                initial={reduced ? false : { opacity: 0, y: 26 }}
                animate={started ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: 1.15, ease: EASE }}
                className="absolute bottom-5 left-5 right-5 rounded-2xl border border-white/12 bg-brand-ink/70 p-4 backdrop-blur-md"
              >
                <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.18em] text-white/60">
                  <span>Organic Visibility</span>
                  <span className="text-brand-yellow">Last 6 months</span>
                </div>
                <div className="mt-3 flex items-end gap-1.5">
                  {[24, 32, 30, 44, 52, 61, 74, 88, 96].map((h, i) => (
                    <motion.span
                      key={i}
                      initial={reduced ? false : { height: 0 }}
                      animate={started ? { height: `${h}%` } : {}}
                      transition={{ duration: 0.7, delay: 1.25 + i * 0.06, ease: EASE }}
                      className="w-full rounded-t-md bg-brand-yellow/85"
                      style={{ height: `${h}%` }}
                    />
                  ))}
                </div>
                <div className="mt-2.5 h-1 overflow-hidden rounded-full bg-white/10">
                  <motion.div
                    initial={reduced ? false : { width: "0%" }}
                    animate={started ? { width: "78%" } : {}}
                    transition={{ duration: 1.2, delay: 1.7, ease: EASE }}
                    className="h-full rounded-full bg-brand-yellow"
                  />
                </div>
              </motion.div>
            </motion.div>

            {/* floating cards */}
            <motion.div
              initial={reduced ? false : { opacity: 0, x: 30, y: -18, scale: 0.85 }}
              animate={started ? { opacity: 1, x: 0, y: 0, scale: 1 } : {}}
              transition={{ duration: 0.9, delay: 1.35, ease: EASE }}
              className="absolute -right-2 top-8 hidden rounded-2xl border border-white/12 bg-white/10 p-4 shadow-[0_20px_50px_rgba(0,0,0,0.35)] backdrop-blur-xl sm:block lg:-right-8"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-yellow text-brand-ink">
                  <TrendingUp className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs font-semibold text-white/60">Avg. growth</p>
                  <p className="font-display text-lg font-bold text-white">+124%</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={reduced ? false : { opacity: 0, x: -26, y: 18, scale: 0.85 }}
              animate={started ? { opacity: 1, x: 0, y: 0, scale: 1 } : {}}
              transition={{ duration: 0.9, delay: 1.5, ease: EASE }}
              className="absolute -left-2 top-1/3 hidden rounded-2xl border border-white/12 bg-white/10 p-4 shadow-[0_20px_50px_rgba(0,0,0,0.35)] backdrop-blur-xl sm:block lg:-left-10"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-yellow text-brand-ink">
                  <Users className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs font-semibold text-white/60">Qualified leads</p>
                  <p className="font-display text-lg font-bold text-white">3,400+</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={reduced ? false : { opacity: 0, y: 26, scale: 0.85 }}
              animate={started ? { opacity: 1, y: 0, scale: 1 } : {}}
              transition={{ duration: 0.9, delay: 1.62, ease: EASE }}
              className="absolute -bottom-4 right-6 hidden items-center gap-2.5 rounded-full border border-brand-yellow/30 bg-brand-yellow px-5 py-2.5 shadow-[0_16px_40px_rgba(255,196,0,0.28)] sm:flex"
            >
              <MousePointerClick className="h-4 w-4 text-brand-ink" />
              <span className="text-xs font-bold text-brand-ink">Built for conversions</span>
            </motion.div>
          </div>
        </div>
      </div>

      {/* ── bottom marquee band ───────────────────────────── */}
      <motion.div
        initial={reduced ? false : { y: 60, opacity: 0 }}
        animate={started ? { y: 0, opacity: 1 } : {}}
        transition={{ duration: 0.9, delay: 1.05, ease: EASE }}
        className="relative z-10 border-t border-white/8 bg-brand-ink/80 py-5 backdrop-blur-sm"
      >
        <Marquee
          items={marqueeItems}
          separator={<span className="text-brand-yellow">✦</span>}
          className="font-display text-sm font-semibold uppercase tracking-[0.26em] text-white/55"
          speed="normal"
        />
      </motion.div>
    </section>
  );
}
