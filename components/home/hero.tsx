"use client";

/**
 * ─────────────────────────────────────────────────────────────
 *  Homepage hero — the existing content stage
 *
 *  Sits after the cinematic scroll intro + red marquee band and
 *  keeps the approved content exactly: headline, message, CTAs,
 *  capability chips, growth visual, floating stat cards and the
 *  services ticker. The animated nebula canvas runs behind it.
 *
 *  Entrance animations play once when the section first scrolls
 *  into view (static for reduced motion and without JS).
 * ─────────────────────────────────────────────────────────────
 */
import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUpRight, MousePointerClick, Globe2, TrendingUp, Users } from "lucide-react";
import { HeroCanvas } from "@/components/effects/hero-canvas";
import { Marquee } from "@/components/ui/marquee";

const heroLines = ["Boost Your", "Online Presence."];

const marqueeItems = [
  "SEO Services",
  "Local SEO",
  "E-commerce SEO",
  "Web Development",
  "Graphic Designing",
  "Video Editing",
  "Logo Design",
  "WordPress Development",
  "AI SEO",
];

type HeroState = "done" | "wait" | "play";

export function Hero() {
  const reduced = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  // SSR renders "done" so the page is usable without JS; the effect
  // arms "wait" (off-screen) and plays the entrance on first view.
  const [heroState, setHeroState] = useState<HeroState>("done");

  useEffect(() => {
    if (reduced) return;
    const el = sectionRef.current;
    if (!el) return;
    setHeroState("wait");
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          io.disconnect();
          requestAnimationFrame(() => setHeroState("play"));
        }
      },
      { threshold: 0.12 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [reduced]);

  return (
    <section
      ref={sectionRef}
      data-hero-state={heroState}
      className="relative flex min-h-[100svh] flex-col overflow-hidden bg-[#08080a] text-white"
    >
      {/* ── animated nebula canvas (behind everything) ────── */}
      <HeroCanvas mode="nebula" className="absolute inset-0 z-0 h-full w-full" />

      {/* ── background atmosphere ─────────────────────────── */}
      <div aria-hidden className="pointer-events-none absolute inset-0 z-[1]">
        <div className="ha-anim ha-fade absolute inset-0" style={{ "--d": "0s" } as React.CSSProperties}>
          <div className="absolute -left-40 top-1/4 h-[560px] w-[560px] rounded-full bg-brand-red/10 blur-[160px] animate-pulse-soft" />
          <div className="absolute -right-32 top-0 h-[420px] w-[420px] rounded-full bg-brand-red-dark/10 blur-[130px] animate-float" />
          <div className="absolute bottom-0 left-1/2 h-[340px] w-[720px] -translate-x-1/2 rounded-full bg-brand-red/6 blur-[110px] animate-float" style={{ animationDelay: "-3.5s" }} />
          {/* fine grid */}
          <div
            className="absolute inset-0 opacity-[0.06]"
            style={{
              backgroundImage:
                "linear-gradient(rgba(227,38,54,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(227,38,54,0.5) 1px, transparent 1px)",
              backgroundSize: "72px 72px",
              maskImage: "radial-gradient(ellipse 90% 70% at 50% 30%, black 30%, transparent 75%)",
            }}
          />
        </div>
      </div>

      {/* ── main grid ─────────────────────────────────────── */}
      <div className="container-x relative z-10 flex flex-1 items-center pb-16 pt-32 lg:pb-24 lg:pt-36">
        <div className="grid w-full items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8">
          {/* Left column — copy */}
          <div>
            {/* Agency signature */}
            <div
              className="ha-anim ha-rise mb-8 inline-flex max-w-full items-center gap-4 sm:gap-5"
              style={{ "--d": "0.1s" } as React.CSSProperties}
            >
              <span aria-hidden="true" className="relative flex h-12 w-12 shrink-0 items-center justify-center sm:h-14 sm:w-14">
                <span className="absolute inset-0 rounded-full border border-brand-red/35 bg-brand-red/10 shadow-[0_0_26px_rgba(227,38,54,0.22)]" />
                <span className="absolute inset-1 rounded-full border border-dashed border-brand-red/45 motion-safe:animate-[spin_18s_linear_infinite]" />
                <Globe2 className="relative h-5 w-5 text-brand-red-accent sm:h-6 sm:w-6" strokeWidth={1.5} />
              </span>
              <span className="min-w-0">
                <span className="block font-display text-[11px] font-bold uppercase tracking-[0.12em] text-white sm:text-xs sm:tracking-[0.16em]">Digital Solutions Agency</span>
                <span className="mt-2 flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.12em] text-white/65 sm:gap-3 sm:tracking-[0.17em]">
                  <span>Pakistan</span>
                  <span aria-hidden="true" className="h-px w-6 bg-gradient-to-r from-brand-red-dark to-brand-red-accent sm:w-10" />
                  <span className="text-brand-red-accent">Worldwide</span>
                </span>
              </span>
            </div>

            {/* headline */}
            <h1 className="font-display text-[clamp(3rem,8.2vw,6.6rem)] font-bold leading-[0.96] tracking-tight">
              {heroLines.map((line, i) => (
                <span key={i} className="line-mask">
                  <span
                    className={`ha-anim ha-line block ${i === 1 ? "text-brand-red" : ""}`}
                    style={{ "--d": `${0.22 + i * 0.14}s` } as React.CSSProperties}
                  >
                    {line}
                  </span>
                </span>
              ))}
            </h1>

            {/* subline */}
            <p
              className="ha-anim ha-rise mt-7 max-w-xl text-base leading-relaxed text-white/60 sm:text-lg"
              style={{ "--d": "0.55s" } as React.CSSProperties}
            >
              More Visible is a results-driven digital agency with 2 years of experience
              helping ambitious brands worldwide win attention, traffic and revenue — through
              SEO services, web development, graphic designing and video editing.
            </p>

            {/* CTAs */}
            <div
              className="ha-anim ha-rise mt-9 flex flex-wrap items-center gap-4"
              style={{ "--d": "0.68s" } as React.CSSProperties}
            >
              <Link
                href="/contact"
                data-magnetic
                className="group/cta relative inline-flex items-center gap-2.5 overflow-hidden rounded-[6px] bg-brand-red px-8 py-4 text-[15px] font-bold text-white transition-transform duration-300 hover:-translate-y-1"
              >
                <span className="relative z-10">Get a Free Consultation</span>
                <ArrowUpRight className="relative z-10 h-5 w-5 transition-transform duration-300 group-hover/cta:translate-x-1 group-hover/cta:-translate-y-1" />
                <span
                  aria-hidden
                  className="absolute inset-0 translate-y-full rounded-[6px] bg-brand-red-dark transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/cta:translate-y-0"
                />
              </Link>
              <Link
                href="/services"
                data-magnetic
                className="mv-fill group/cta2 inline-flex items-center gap-2.5 rounded-[6px] border-2 border-white/20 px-8 py-4 text-[15px] font-bold text-white transition-all duration-300 hover:border-brand-red hover:text-brand-red-accent"
              >
                Explore Our Services
                <ArrowRight className="h-4.5 w-4.5 transition-transform duration-300 group-hover/cta2:translate-x-1.5" />
              </Link>
            </div>

            {/* capability chips */}
            <div
              className="ha-anim ha-fade mt-10 flex flex-wrap gap-2.5"
              style={{ "--d": "0.9s" } as React.CSSProperties}
            >
              {["Strategy-Led", "Data-Driven", "AI-Powered", "Global Delivery"].map((chip) => (
                <span
                  key={chip}
                  className="rounded-full border border-white/12 bg-white/6 px-4 py-1.5 text-xs font-semibold tracking-wide text-white/65"
                >
                  {chip}
                </span>
              ))}
            </div>
          </div>

          {/* Right column — visual composition */}
          <div className="relative mx-auto w-full max-w-xl lg:max-w-none">
            {/* main visual */}
            <div
              className="ha-anim ha-clip relative aspect-[4/5] w-full overflow-hidden rounded-[28px] border border-white/10 sm:aspect-[5/5]"
              style={{ "--d": "0.35s" } as React.CSSProperties}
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

              {/* inner progress widget (over the image — stays dark) */}
              <div
                className="ha-anim ha-rise absolute bottom-5 left-5 right-5 rounded-2xl border border-white/12 bg-brand-ink/70 p-4 backdrop-blur-md"
                style={{ "--d": "1.15s" } as React.CSSProperties}
              >
                <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.18em] text-white/60">
                  <span>Organic Visibility</span>
                  <span className="text-brand-red-accent">Last 6 months</span>
                </div>
                <div className="mt-3 flex items-end gap-1.5">
                  {[24, 32, 30, 44, 52, 61, 74, 88, 96].map((h, i) => (
                    <span
                      key={i}
                      className="ha-anim ha-bar w-full rounded-t-md bg-brand-red/85"
                      style={
                        {
                          "--h": `${h}%`,
                          "--d": `${1.25 + i * 0.06}s`,
                        } as React.CSSProperties
                      }
                    />
                  ))}
                </div>
                <div className="mt-2.5 h-1 overflow-hidden rounded-full bg-white/10">
                  <div
                    className="ha-anim ha-grow h-full rounded-full bg-brand-red"
                    style={{ "--w": "78%", "--d": "1.7s" } as React.CSSProperties}
                  />
                </div>
              </div>
            </div>

            {/* floating cards */}
            <div
              className="ha-anim ha-pop absolute -right-2 top-8 hidden rounded-2xl border border-white/12 bg-white/[0.07] p-4 shadow-[0_20px_50px_rgba(0,0,0,0.35)] backdrop-blur-md sm:block lg:-right-8"
              style={{ "--d": "1.35s" } as React.CSSProperties}
            >
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-red text-white">
                  <TrendingUp className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs font-semibold text-white/60">Avg. growth</p>
                  <p className="font-display text-lg font-bold text-white">+124%</p>
                </div>
              </div>
            </div>

            <div
              className="ha-anim ha-pop absolute -left-2 top-1/3 hidden rounded-2xl border border-white/12 bg-white/[0.07] p-4 shadow-[0_20px_50px_rgba(0,0,0,0.35)] backdrop-blur-md sm:block lg:-left-10"
              style={{ "--d": "1.5s" } as React.CSSProperties}
            >
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-red text-white">
                  <Users className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs font-semibold text-white/60">Qualified leads</p>
                  <p className="font-display text-lg font-bold text-white">3,400+</p>
                </div>
              </div>
            </div>

            <div
              className="ha-anim ha-pop absolute -bottom-4 right-6 hidden items-center gap-2.5 rounded-full bg-brand-red px-5 py-2.5 shadow-[0_16px_40px_rgba(227,38,54,0.3)] sm:flex"
              style={{ "--d": "1.62s" } as React.CSSProperties}
            >
              <MousePointerClick className="h-4 w-4 text-white" />
              <span className="text-xs font-bold text-white">Built for conversions</span>
            </div>
          </div>
        </div>
      </div>

      {/* ── bottom marquee band ───────────────────────────── */}
      <div
        className="ha-anim ha-rise relative z-10 border-t border-white/10 bg-black/35 py-5 backdrop-blur-sm"
        style={{ "--d": "1.05s" } as React.CSSProperties}
      >
        <Marquee
          items={marqueeItems}
          separator={<span className="text-brand-red-accent">✦</span>}
          className="font-display text-sm font-semibold uppercase tracking-[0.26em] text-white/55"
          speed="normal"
        />
      </div>
    </section>
  );
}
