"use client";

/**
 * ─────────────────────────────────────────────────────────────
 *  MV logo-growth loading animation
 *
 *  Built directly from the logo's own design language — the
 *  swoosh orbit, the growth arrow, the analytics bars and the
 *  M/V letters — animating the brand mark into its final form:
 *
 *  1 · pure black stage, a warm spark ignites
 *  2 · the red swoosh arc sweeps into orbit (the logo's swoosh)
 *  3 · the silver M strokes construct the letter (the logo's M)
 *  4 · the red V rises as a growth arrow with its arrowhead
 *     snapping in at the top (the logo's V + growth identity)
 *  5 · the analytics bars grow at the base (the logo's bars)
 *  6 · the constructed mark settles and resolves into the exact
 *      approved monogram with a soft light sweep + red bloom
 *  7 · a minimal loading line pulses beneath — no fake percent
 *
 *  Every initial load / refresh; fades out once essential content
 *  is ready (hard-capped, never stuck). Pure CSS keyframe timing —
 *  no timer races. prefers-reduced-motion → loader skipped.
 * ─────────────────────────────────────────────────────────────
 */
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

// Layout effect on the client (no SSR warning). Falls back to
// useEffect on the server where layout effects do not run.
const useIsoLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

type IntroPhase = "loading" | "revealing" | "done";

const IntroContext = createContext<{ phase: IntroPhase; skip: boolean }>({
  phase: "done",
  skip: true,
});

export const useIntro = () => useContext(IntroContext);

const MIN_MS = 2650;
const MAX_MS = 3050;

/* Stroke with pathLength=1 draw-in, delay + duration as CSS vars */
function DrawPath({
  d,
  className,
  delay,
  len,
  width = 7,
}: {
  d: string;
  className: string;
  delay: number;
  len: number;
  width?: number;
}) {
  return (
    <path
      d={d}
      pathLength={1}
      className={`mv-draw ${className}`}
      style={{ ["--dd" as string]: `${delay}s`, ["--dl" as string]: `${len}s` }}
      fill="none"
      strokeWidth={width}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  );
}

export function IntroProvider({ children }: { children: ReactNode }) {
  const reduced = useReducedMotion();
  const [phase, setPhase] = useState<IntroPhase>("loading");
  const [skip, setSkip] = useState(false);
  const [showLoader, setShowLoader] = useState(false);
  const [exit, setExit] = useState(false);
  const startRef = useRef<number>(0);

  const finish = useCallback(() => {
    window.setTimeout(() => setPhase("revealing"), 260);
    window.setTimeout(() => setExit(true), 320);
    window.setTimeout(() => {
      setShowLoader(false);
      setPhase("done");
    }, 980);
  }, []);

  useIsoLayoutEffect(() => {
    if (reduced) {
      setPhase("done");
      setSkip(true);
      return;
    }
    // The loading animation plays on every initial load / reload.
    const showRaf = requestAnimationFrame(() => setShowLoader(true));
    const startAt = performance.now();
    startRef.current = startAt;

    // Finish when essential content is ready, never before the
    // choreography ends (MIN_MS) and never stuck (MAX_MS).
    let finished = false;
    const finishAt = (when: number) => {
      if (finished) return;
      finished = true;
      window.setTimeout(finish, Math.max(0, when - performance.now()));
    };
    const ready = () => finishAt(startAt + MIN_MS);
    const timeout = window.setTimeout(() => finishAt(startAt + MAX_MS), MAX_MS);
    const onFonts = () => window.setTimeout(ready, 250);
    if (document.fonts?.ready) {
      document.fonts.ready.then(onFonts).catch(onFonts);
    } else {
      onFonts();
    }
    return () => {
      cancelAnimationFrame(showRaf);
      window.clearTimeout(timeout);
    };
  }, [reduced, finish]);

  return (
    <IntroContext.Provider value={{ phase, skip }}>
      {children}
      <AnimatePresence>
        {showLoader && !reduced && (
          <motion.div
            key="preloader"
            data-preloader
            className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-black"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: "easeInOut" }}
            aria-hidden
          >
            {/* deep-space ambience — soft cosmic lighting */}
            <div className="pointer-events-none absolute inset-0">
              <div className="mv-cosmic absolute left-1/2 top-1/2 h-[78vmin] w-[78vmin] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(227,38,54,0.12)_0%,rgba(245,192,101,0.05)_38%,transparent_70%)] blur-[120px]" />
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_75%_70%_at_50%_50%,transparent_40%,rgba(0,0,0,0.68)_100%)]" />
              <div className="noise absolute inset-0" />
            </div>

            <motion.div
              className="relative z-10 flex flex-col items-center gap-10"
              animate={exit ? { scale: 1.035, opacity: 0 } : { scale: 1, opacity: 1 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            >
              {/* ── logo-growth construction stage ───────────── */}
              <div className="relative h-[clamp(120px,26vw,220px)] w-[clamp(190px,42vw,360px)]">
                {/* drawn brand elements — swoosh, M, V arrow, bars */}
                <svg
                  viewBox="0 0 360 220"
                  className="mv-construct absolute inset-0 h-full w-full"
                  aria-hidden
                >
                  <defs>
                    <linearGradient id="mvSilver" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0" stopColor="#f2f4f8" />
                      <stop offset="1" stopColor="#9ba2b4" />
                    </linearGradient>
                    <linearGradient id="mvRed" x1="0" y1="1" x2="1" y2="0">
                      <stop offset="0" stopColor="#e32636" />
                      <stop offset="1" stopColor="#ff3548" />
                    </linearGradient>
                  </defs>

                  {/* the logo's swoosh — red orbit arc sweeping in */}
                  <DrawPath
                    d="M44 122 C 104 192 258 198 332 96"
                    className="mv-stroke-red mv-swoosh"
                    delay={0.3}
                    len={0.72}
                    width={8}
                  />

                  {/* the logo's M — four silver strokes */}
                  <DrawPath d="M70 170 L70 50" className="mv-stroke-silver" delay={0.85} len={0.26} />
                  <DrawPath d="M70 50 L128 128" className="mv-stroke-silver" delay={1.05} len={0.24} />
                  <DrawPath d="M128 128 L186 50" className="mv-stroke-silver" delay={1.22} len={0.24} />
                  <DrawPath d="M186 50 L186 170" className="mv-stroke-silver" delay={1.38} len={0.26} />

                  {/* the logo's V as a growth arrow */}
                  <DrawPath d="M236 48 L272 168" className="mv-stroke-red" delay={1.15} len={0.26} />
                  <DrawPath d="M272 168 L306 48" className="mv-stroke-red" delay={1.32} len={0.26} />
                  <polygon
                    points="292,22 322,52 288,58"
                    className="mv-arrowhead"
                    fill="url(#mvRed)"
                    style={{ ["--dd" as string]: "1.52s" }}
                  />

                  {/* the logo's analytics bars */}
                  {[
                    { x: 130, y: 108, h: 42, d: 1.3 },
                    { x: 146, y: 92, h: 58, d: 1.42 },
                    { x: 162, y: 120, h: 30, d: 1.54 },
                  ].map((b) => (
                    <rect
                      key={b.x}
                      x={b.x}
                      y={b.y}
                      width={10}
                      height={b.h}
                      rx={5}
                      className="mv-bar"
                      fill="url(#mvRed)"
                      style={{ ["--dd" as string]: `${b.d}s`, ["--by" as string]: `${b.y + b.h}px` }}
                    />
                  ))}
                </svg>

                {/* the exact approved monogram — resolves in as the mark locks */}
                <div className="mv-assemble absolute inset-0 flex items-center justify-center">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/logos/mv-monogram.png"
                    alt=""
                    className="h-[86%] w-auto object-contain drop-shadow-[0_16px_50px_rgba(227,38,54,0.4)]"
                    draggable={false}
                  />
                </div>

                {/* soft premium light sweep at the resolve moment */}
                <div aria-hidden className="mv-sweep pointer-events-none absolute inset-0 overflow-hidden">
                  <div className="mv-sweep-bar h-[220%] w-[34%] bg-[linear-gradient(90deg,transparent,rgba(245,214,160,0.32),rgba(255,255,255,0.5),transparent)] blur-[6px]" />
                </div>

                {/* construction bloom — red with a warm gold core */}
                <div
                  aria-hidden
                  className="mv-bloom absolute left-1/2 top-1/2 h-[36vmin] w-[36vmin] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(245,192,101,0.28)_0%,rgba(227,38,54,0.34)_32%,transparent_65%)]"
                />

                {/* opening spark */}
                <div
                  aria-hidden
                  className="mv-spark absolute left-1/2 top-1/2 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,232,190,0.95)_0%,rgba(245,192,101,0.45)_45%,transparent_75%)] blur-[1px]"
                />
              </div>

              {/* ── minimal loading indicator (no percentage) ── */}
              <div className="mv-loader relative h-[2px] w-[min(52vw,320px)] overflow-hidden rounded-full bg-white/12">
                <div className="mv-loader-seg h-full w-1/3 rounded-full bg-gradient-to-r from-transparent via-brand-red to-transparent" />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </IntroContext.Provider>
  );
}
