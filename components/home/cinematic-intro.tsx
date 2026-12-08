"use client";

/**
 * ─────────────────────────────────────────────────────────────
 *  Cinematic scroll experience (homepage only)
 *
 *  Stage 1–2 · Full-screen dark galaxy tunnel — rotating smoky
 *              cloud rings, glowing stars, real 3D depth. The
 *              visitor's scroll flies the camera deeper: the
 *              tunnel expands and rotates with parallax layers.
 *  Stage 3   · The tunnel resolves into a wide dark starfield.
 *  Stage 4   · The actual MV brand logo assembles in the centre:
 *              two geometric halves of the exact approved
 *              artwork fly in, rotate and align, a red light
 *              burst fires, and the logo settles with a slight
 *              scale-up. (Artwork used unchanged.)
 *  Stage 5   · "BOOST YOUR ONLINE PRESENCE" (existing tagline)
 *              reveals letter by letter, key words in brand red.
 *  Stage 6+  · The red marquee band and existing homepage
 *              content follow naturally — free scrolling only,
 *              the sequence is scroll-scrubbed (never hijacked).
 *
 *  Reduced motion / no-JS: the track collapses and the final
 *  logo + tagline render statically on the starfield.
 * ─────────────────────────────────────────────────────────────
 */
import { useEffect, useRef } from "react";
import { HeroCanvas } from "@/components/effects/hero-canvas";

const TAGLINE: { word: string; accent?: boolean }[] = [
  { word: "Boost" },
  { word: "Your" },
  { word: "Online", accent: true },
  { word: "Presence", accent: true },
];

export function CinematicIntro() {
  const trackRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef(0);
  const pillRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      track.setAttribute("data-cinematic-ready", "");
      return;
    }
    let ctx: { revert: () => void } | undefined;
    let cancelled = false;

    (async () => {
      try {
        const gsapModule = await import("gsap");
        const stModule = await import("gsap/ScrollTrigger");
        if (cancelled) return;
        const gsap = gsapModule.default;
        const ScrollTrigger = stModule.ScrollTrigger;
        gsap.registerPlugin(ScrollTrigger);
        const q = gsap.utils.selector(track);

        ctx = gsap.context(() => {
          // initial states (pre-effect paint is covered by html.js CSS)
          gsap.set(q(".cl-piece-a"), { xPercent: -58, yPercent: -34, rotate: -15, scale: 0.5, opacity: 0 });
          gsap.set(q(".cl-piece-b"), { xPercent: 58, yPercent: 36, rotate: 17, scale: 0.5, opacity: 0 });
          gsap.set(q(".cl-glow"), { scale: 0.25, opacity: 0 });
          gsap.set(q(".tl-letter"), { yPercent: 110, opacity: 0 });

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: track,
              start: "top top",
              end: "bottom bottom",
              scrub: 0.6,
              onUpdate: (self) => {
                progressRef.current = self.progress;
                if (pillRef.current) {
                  pillRef.current.style.opacity = String(
                    Math.max(0, 1 - self.progress * 8),
                  );
                }
              },
            },
          });

          // Stage 4 — the two geometric halves assemble the logo
          tl.to(q(".cl-piece-a"), { xPercent: 0, yPercent: 0, rotate: 0, scale: 1, opacity: 1, duration: 0.16, ease: "power2.out" }, 0.3)
            .to(q(".cl-piece-b"), { xPercent: 0, yPercent: 0, rotate: 0, scale: 1, opacity: 1, duration: 0.16, ease: "power2.out" }, 0.33)
            // red light burst at the lock moment
            .to(q(".cl-glow"), { scale: 1, opacity: 1, duration: 0.1, ease: "power2.out" }, 0.44)
            // settle: slight scale-up and rest
            .to(q(".cl-wrap"), { scale: 1.07, duration: 0.06, ease: "power1.inOut" }, 0.48)
            .to(q(".cl-wrap"), { scale: 1, duration: 0.08, ease: "power2.out" }, 0.54)
            .to(q(".cl-glow"), { opacity: 0.45, duration: 0.1, ease: "power1.inOut" }, 0.54)
            // Stage 5 — tagline, letter by letter
            .to(
              q(".tl-letter"),
              { yPercent: 0, opacity: 1, duration: 0.09, ease: "power2.out", stagger: 0.008 },
              0.6,
            )
            // pad to a full 1.0 so scroll progress maps 1:1 to positions
            .set(q(".cl-wrap"), {}, 1);
        }, track);
        track.setAttribute("data-cinematic-ready", "");
      } catch {
        // animation failed — show the final state
        track.setAttribute("data-cinematic-ready", "");
      }
    })();

    return () => {
      cancelled = true;
      ctx?.revert();
    };
  }, []);

  return (
    <div ref={trackRef} data-intro-track className="relative h-[380vh] md:h-[440vh]">
      <div className="sticky top-0 flex h-[100svh] flex-col items-center justify-center overflow-hidden bg-black text-white">
        {/* Stage 1–3 — galaxy tunnel → starfield */}
        <HeroCanvas mode="space" progressRef={progressRef} className="absolute inset-0 h-full w-full" />
        {/* vignette for cinematic depth */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_70%_at_50%_46%,transparent_40%,rgba(0,0,0,0.55)_100%)]"
        />

        {/* Stage 4 — the actual MV logo assembles from two geometric halves */}
        <div className="cl-wrap relative z-10 flex flex-col items-center gap-8 px-6">
          <div className="relative h-[clamp(88px,13vw,150px)] w-[clamp(88px,13vw,150px)]">
            {/* red light burst */}
            <div
              aria-hidden
              className="cl-glow absolute left-1/2 top-1/2 h-[52vmin] w-[52vmin] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(227,38,54,0.4)_0%,rgba(227,38,54,0.1)_45%,transparent_70%)]"
            />
            {/* two clipped halves of the exact approved artwork */}
            <div
              className="cl-piece-a absolute inset-0 drop-shadow-[0_18px_60px_rgba(227,38,54,0.4)]"
              style={{ clipPath: "inset(0 50% 0 0)" }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/logos/mv-monogram.png"
                alt=""
                className="h-full w-full object-contain"
                draggable={false}
              />
            </div>
            <div
              className="cl-piece-b absolute inset-0 drop-shadow-[0_18px_60px_rgba(227,38,54,0.4)]"
              style={{ clipPath: "inset(0 0 0 50%)" }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/logos/mv-monogram.png"
                alt=""
                className="h-full w-full object-contain"
                draggable={false}
              />
            </div>
          </div>

          {/* Stage 5 — tagline, letter-by-letter */}
          <p aria-label="Boost Your Online Presence" className="tl-line flex flex-wrap items-center justify-center gap-x-[0.42em] gap-y-1">
            {TAGLINE.map((seg) => (
              <span key={seg.word} className="flex overflow-hidden">
                {seg.word.split("").map((ch, i) => (
                  <span
                    key={i}
                    aria-hidden
                    className={`tl-letter inline-block font-display text-[clamp(1.05rem,2.6vw,1.9rem)] font-semibold uppercase tracking-[0.34em] ${
                      seg.accent ? "text-brand-red-accent" : "text-white/85"
                    }`}
                  >
                    {ch}
                  </span>
                ))}
              </span>
            ))}
          </p>
        </div>

        {/* scroll indicator — fades away as the journey starts */}
        <div
          ref={pillRef}
          className="absolute bottom-8 left-1/2 z-20 -translate-x-1/2 transition-opacity duration-300"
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
            className="group flex flex-col items-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
          >
            <span className="flex h-[42px] w-[26px] items-start justify-center rounded-full border-2 border-white/40 p-1.5 transition-colors duration-300 group-hover:border-brand-red-accent">
              <span className="scroll-dot h-1.5 w-1.5 rounded-full bg-white/90" />
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
