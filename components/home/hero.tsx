"use client";

/**
 * ─────────────────────────────────────────────────────────────
 *  Homepage — cinematic scroll-driven logo reveal + hero
 *
 *  Inspired by Canvas Digital's opening experience (behaviour
 *  only — original implementation and branding):
 *
 *  Stage 1 · A clean dark cinematic stage with subtle red
 *            accents and a scroll cue.
 *  Stage 2 · Scrolling scrubs the approved MV logo out of the
 *            dark: it emerges, becomes prominent and settles
 *            centre-stage with the brand name and tagline.
 *  Stage 3 · The stage opens up and the homepage hero (headline,
 *            message, CTAs, visual) reveals underneath.
 *  Stage 4 · Normal scrolling continues into the homepage.
 *
 *  The logo sequence is synchronised with scroll position
 *  (GSAP ScrollTrigger, scrubbed — works in both directions);
 *  the hero reveal is a one-shot CSS animation triggered at the
 *  hand-off, and never replays while scrolling.
 *
 *  Robustness: hero content is visible without JavaScript, the
 *  intro collapses for prefers-reduced-motion and for repeat
 *  visits within the session, and a try/catch fallback reveals
 *  the hero if the animation system fails.
 * ─────────────────────────────────────────────────────────────
 */
import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUpRight, MousePointerClick, Sparkles, TrendingUp, Users } from "lucide-react";
import { useIntro } from "@/components/layout/preloader";
import { HeroCanvas } from "@/components/effects/hero-canvas";
import { LogoMark } from "@/components/ui/logo";
import { Marquee } from "@/components/ui/marquee";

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

type HeroState = "done" | "wait" | "play";

export function Hero() {
  const reduced = useReducedMotion();
  const { skip } = useIntro();
  // Render-time value must match SSR and the first client render (skip
  // resolves to true pre-paint for repeat visits / reduced motion), so
  // the track markup never causes a hydration mismatch or layout shift.
  const playing = !skip;

  const trackRef = useRef<HTMLElement>(null);
  const playedRef = useRef(false);
  // SSR renders "done" so the page is usable without JS; the
  // opaque intro overlay covers the switch to "wait" on hydrate.
  const [heroState, setHeroState] = useState<HeroState>("done");
  // Pill indicator — visible while the hero is on screen.
  const [showPill, setShowPill] = useState(true);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setShowPill(entry.isIntersecting), {
      threshold: 0.04,
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Manage the waiting state + header visibility stage
  useEffect(() => {
    const root = document.documentElement;
    // deferred to a frame so the effect body only manages the DOM
    const raf = requestAnimationFrame(() => {
      if (reduced) {
        delete root.dataset.introStage;
        setHeroState("done");
        return;
      }
      if (!playing) {
        delete root.dataset.introStage;
        // Repeat visits still get the hero entrance.
        setHeroState("wait");
        requestAnimationFrame(() => setHeroState("play"));
        return;
      }
      if (!playedRef.current) setHeroState("wait");
      root.dataset.introStage = "overlay";
    });
    return () => {
      cancelAnimationFrame(raf);
      delete root.dataset.introStage;
    };
  }, [playing, reduced]);

  // Scroll-scrubbed logo reveal (GSAP + ScrollTrigger)
  useEffect(() => {
    if (!playing || reduced || !trackRef.current) return;
    let ctx: { revert: () => void } | undefined;
    let cancelled = false;

    const reveal = () => {
      if (playedRef.current) return;
      playedRef.current = true;
      setHeroState("play");
    };

    (async () => {
      try {
        const gsapModule = await import("gsap");
        const stModule = await import("gsap/ScrollTrigger");
        if (cancelled) return;
        const gsap = gsapModule.default;
        const ScrollTrigger = stModule.ScrollTrigger;
        gsap.registerPlugin(ScrollTrigger);

        const q = gsap.utils.selector(trackRef);

        ctx = gsap.context(() => {
          const mm = gsap.matchMedia();
          mm.add(
            {
              isDesktop: "(min-width: 768px)",
              isMobile: "(max-width: 767px)",
            },
            (ctxMatch) => {
              const isDesktop = Boolean(ctxMatch.conditions?.isDesktop);

              // Initial cinematic state — the logo emerges from the nebula
              gsap.set(q(".intro-logo"), {
                opacity: 0,
                scale: 0.42,
                filter: "blur(10px)",
              });
              gsap.set(q(".intro-glow"), { opacity: 0, scale: 0.3 });
              gsap.set(q(".intro-word-line"), { yPercent: 115 });
              gsap.set(q(".intro-tag-line"), { yPercent: 115 });
              gsap.set(q(".intro-rule"), { scaleX: 0 });
              // Veil the hero content until the stage hands over
              gsap.set(q(".hero-content"), { opacity: 0 });

              const tl = gsap.timeline({
                scrollTrigger: {
                  trigger: trackRef.current,
                  start: "top top",
                  end: "bottom bottom",
                  scrub: 1,
                  onUpdate: (self) => {
                    const root = document.documentElement;
                    if (self.progress >= 0.52) {
                      root.dataset.introStage = "hero";
                      reveal();
                    } else if (playedRef.current) {
                      // The intro plays once per visit — never replay it
                      // when scrolling back up through the track.
                      root.dataset.introStage = "hero";
                      gsap.set(q("[data-intro-overlay]"), { opacity: 0 });
                      gsap.set(q(".hero-content"), { opacity: 1 });
                    } else {
                      root.dataset.introStage = "overlay";
                    }
                  },
                },
              });

              // Normalised timeline (total = 1) — driven by scroll
              tl
                // Stage 2 — a cinematic light burst and the logo zoom in
                .to(
                  q(".intro-glow"),
                  { opacity: 0.9, scale: 1, duration: 0.22, ease: "power2.out" },
                  isDesktop ? 0.06 : 0.05,
                )
                .to(
                  q(".intro-logo"),
                  {
                    opacity: 1,
                    scale: 1,
                    filter: "blur(0px)",
                    duration: 0.32,
                    ease: "power2.out",
                  },
                  isDesktop ? 0.08 : 0.06,
                )
                .to(q(".intro-rule"), { scaleX: 1, duration: 0.12, ease: "power2.inOut" }, isDesktop ? 0.28 : 0.22)
                .to(q(".intro-word-line"), { yPercent: 0, duration: 0.16, ease: "power2.out" }, isDesktop ? 0.3 : 0.24)
                .to(q(".intro-tag-line"), { yPercent: 0, duration: 0.14, ease: "power2.out" }, isDesktop ? 0.36 : 0.3)
                // settle
                .to(q(".intro-logo-wrap"), { scale: 1.035, duration: 0.1, ease: "power1.inOut" }, 0.48)
                .to(q(".intro-glow"), { opacity: 0.45, duration: 0.14, ease: "power1.inOut" }, 0.5)
                // Stage 3 — the stage opens up into the homepage
                .to(
                  q(".intro-stage"),
                  { scale: 0.965, y: -26, opacity: 0, duration: 0.18, ease: "power1.in" },
                  isDesktop ? 0.6 : 0.55,
                )
                .to(q(".intro-glow"), { opacity: 0, duration: 0.18, ease: "power1.in" }, isDesktop ? 0.6 : 0.55)
                .to(
                  q(".hero-content"),
                  { opacity: 1, duration: 0.18, ease: "power1.out" },
                  isDesktop ? 0.6 : 0.55,
                )
                .to(
                  q("[data-intro-overlay]"),
                  { opacity: 0, duration: 0.2, ease: "power1.inOut" },
                  isDesktop ? 0.6 : 0.55,
                );
            },
          );
        }, trackRef);
      } catch {
        // Animation system failed — make sure the visitor still gets the site
        reveal();
        const overlay = trackRef.current?.querySelector<HTMLElement>("[data-intro-overlay]");
        if (overlay) overlay.style.display = "none";
        trackRef.current?.querySelectorAll<HTMLElement>(".hero-content").forEach((el) => {
          el.style.opacity = "1";
        });
      }
    })();

    return () => {
      cancelled = true;
      ctx?.revert();
    };
  }, [playing, reduced]);

  return (
    <section
      ref={trackRef}
      data-intro-track={playing ? "" : undefined}
      data-hero-state={heroState}
      className={
        playing
          ? "relative h-[300vh] md:h-[320vh]"
          : "relative flex min-h-[100svh] flex-col overflow-hidden"
      }
    >
      <div
        className={
          playing
            ? "sticky top-0 flex min-h-[100svh] flex-col overflow-hidden bg-[#08080a] text-white"
            : "relative flex min-h-[100svh] flex-1 flex-col overflow-hidden bg-[#08080a] text-white"
        }
      >
        {/* ── animated nebula canvas (behind everything) ────── */}
        <HeroCanvas className="absolute inset-0 z-0 h-full w-full" />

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
        <div className="hero-content container-x relative z-10 flex flex-1 items-center pb-16 pt-32 lg:pb-24 lg:pt-36">
          <div className="grid w-full items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8">
            {/* Left column — copy */}
            <div>
              {/* eyebrow */}
              <div
                className="ha-anim ha-rise mb-7 inline-flex items-center gap-2.5 rounded-full border border-white/12 bg-white/6 px-4 py-2"
                style={{ "--d": "0.1s" } as React.CSSProperties}
              >
                <Sparkles className="h-3.5 w-3.5 text-brand-red-accent" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-white/75">
                  Digital Marketing Agency · Pakistan → Worldwide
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
                More Visible is a results-driven digital marketing agency helping ambitious
                brands worldwide win attention, traffic and revenue — through SEO, performance
                media, AI-powered marketing and creative that compounds.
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
                  className="group/cta2 inline-flex items-center gap-2.5 rounded-[6px] border-2 border-white/20 px-8 py-4 text-[15px] font-bold text-white transition-all duration-300 hover:border-brand-red hover:text-brand-red-accent"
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
          className="ha-anim ha-rise hero-content relative z-10 border-t border-white/10 bg-black/35 py-5 backdrop-blur-sm"
          style={{ "--d": "1.05s" } as React.CSSProperties}
        >
          <Marquee
            items={marqueeItems}
            separator={<span className="text-brand-red-accent">✦</span>}
            className="font-display text-sm font-semibold uppercase tracking-[0.26em] text-white/55"
            speed="normal"
          />
        </div>

        {/* ── Stage 1–3: cinematic scroll-driven logo reveal ─── */}
        {playing && (
          <div
            data-intro-overlay
            className="pointer-events-none absolute inset-0 z-40 overflow-hidden bg-[radial-gradient(ellipse_120%_110%_at_50%_45%,rgba(9,9,12,0.28)_0%,rgba(7,7,9,0.82)_78%)]"
            aria-hidden
          >
            {/* dark atmosphere with subtle red accents */}
            <div className="absolute inset-0">
              <div className="absolute left-1/2 top-1/2 h-[86vmin] w-[86vmin] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-red/10 blur-[130px]" />
              <div className="absolute -left-32 bottom-0 h-[420px] w-[420px] rounded-full bg-brand-red-dark/12 blur-[120px]" />
              <div
                className="absolute inset-0 opacity-[0.08]"
                style={{
                  backgroundImage:
                    "linear-gradient(rgba(227,38,54,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(227,38,54,0.6) 1px, transparent 1px)",
                  backgroundSize: "72px 72px",
                  maskImage: "radial-gradient(ellipse 80% 65% at 50% 50%, black 20%, transparent 80%)",
                }}
              />
              <div className="noise absolute inset-0" />
              {/* vignette */}
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_75%_65%_at_50%_50%,transparent_35%,rgba(0,0,0,0.55)_100%)]" />
            </div>

            {/* cinematic light burst behind the logo */}
            <div
              className="intro-glow absolute left-1/2 top-1/2 h-[70vmin] w-[70vmin] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(227,38,54,0.35)_0%,rgba(227,38,54,0.08)_45%,transparent_70%)]"
            />

            {/* logo stage */}
            <div className="intro-stage absolute inset-0 flex flex-col items-center justify-center gap-8 px-6">
              <div className="intro-logo-wrap">
                <div className="intro-logo">
                  <LogoMark className="h-[clamp(76px,11vw,124px)] w-[clamp(76px,11vw,124px)] drop-shadow-[0_18px_60px_rgba(227,38,54,0.45)]" />
                </div>
              </div>
              <div className="flex flex-col items-center gap-5">
                <span className="line-mask">
                  <span className="intro-word-line block font-display text-[clamp(2.1rem,5vw,3.6rem)] font-bold tracking-tight text-white">
                    More Visible
                  </span>
                </span>
                <span className="line-mask">
                  <span className="intro-tag-line block text-[11px] font-medium uppercase tracking-[0.36em] text-white/55">
                    Boost Your Online Presence
                  </span>
                </span>
              </div>
              <div className="intro-rule h-[2px] w-24 origin-center bg-brand-red" />
            </div>
          </div>
        )}

        {/* ── scroll indicator (pill) ───────────────────────── */}
        <div
          className={`fixed bottom-7 left-1/2 z-50 -translate-x-1/2 transition-opacity duration-500 ${
            showPill ? "opacity-100" : "pointer-events-none opacity-0"
          }`}
        >
          <button
            type="button"
            aria-label="Scroll down to explore"
            onClick={() =>
              window.scrollBy({
                top: window.innerHeight * 0.85,
                behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
              })
            }
            className="group flex flex-col items-center gap-2.5 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
          >
            <span className="flex h-[42px] w-[26px] items-start justify-center rounded-full border-2 border-white/35 p-1.5 transition-colors duration-300 group-hover:border-brand-red-accent">
              <span className="scroll-dot h-1.5 w-1.5 rounded-full bg-white/90" />
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}
