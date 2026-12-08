"use client";

/**
 * ─────────────────────────────────────────────────────────────
 *  Animated loading screen — MV logo letter construction
 *
 *  On every visit / reload:
 *  1 · pure black stage
 *  2 · glowing geometric strokes draw in one by one and
 *      construct the letter M (silver/white — the monogram's
 *      M colour), then the letter V (brand red — the V colour)
 *  3 · the strokes align and resolve into the exact approved
 *      MV monogram (artwork used unchanged), which scales up
 *      and settles
 *  4 · a minimal loading line pulses beneath — no fake percent
 *  5 · the stage fades out into the homepage once the essential
 *      content is ready (fonts + first paint), hard-capped so it
 *      can never trap the visitor
 *
 *  The construction runs as CSS keyframes so prefers-reduced-
 *  motion users snap straight to the finished logo (and skip
 *  the loader entirely). Delays are pure CSS — no timer races.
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

const MIN_MS = 2350;
const MAX_MS = 2700;

/* Draw sequence: pathLength=1 trick → uniform stroke draw via CSS */
function DrawPath({
  d,
  className,
  delay,
  len,
}: {
  d: string;
  className: string;
  delay: number;
  len: number;
}) {
  return (
    <path
      d={d}
      pathLength={1}
      className={`mv-draw ${className}`}
      style={{ ["--dd" as string]: `${delay}s`, ["--dl" as string]: `${len}s` }}
      fill="none"
      strokeWidth={7}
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
            {/* subtle vignette + red ambience */}
            <div className="pointer-events-none absolute inset-0">
              <div className="absolute left-1/2 top-1/2 h-[70vmin] w-[70vmin] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-red/10 blur-[140px]" />
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_75%_70%_at_50%_50%,transparent_40%,rgba(0,0,0,0.65)_100%)]" />
              <div className="noise absolute inset-0" />
            </div>

            <motion.div
              className="relative z-10 flex flex-col items-center gap-10"
              animate={exit ? { scale: 1.035, opacity: 0 } : { scale: 1, opacity: 1 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            >
              {/* ── construction stage ───────────────────────── */}
              <div className="relative h-[clamp(120px,26vw,220px)] w-[clamp(190px,42vw,360px)]">
                {/* stroke drawing — M (silver) then V (red) */}
                <svg
                  viewBox="0 0 360 220"
                  className="mv-strokes absolute inset-0 h-full w-full"
                  aria-hidden
                >
                  {/* M — four strokes */}
                  <DrawPath d="M70 170 L70 50" className="mv-stroke-silver" delay={0.2} len={0.34} />
                  <DrawPath d="M70 50 L128 128" className="mv-stroke-silver" delay={0.52} len={0.3} />
                  <DrawPath d="M128 128 L186 50" className="mv-stroke-silver" delay={0.8} len={0.3} />
                  <DrawPath d="M186 50 L186 170" className="mv-stroke-silver" delay={1.08} len={0.34} />
                  {/* V — two strokes */}
                  <DrawPath d="M212 50 L252 170" className="mv-stroke-red" delay={1.42} len={0.32} />
                  <DrawPath d="M252 170 L292 50" className="mv-stroke-red" delay={1.72} len={0.32} />
                </svg>

                {/* the exact approved monogram — resolves in as the letters lock */}
                <div className="mv-assemble absolute inset-0 flex items-center justify-center">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/logos/mv-monogram.png"
                    alt=""
                    className="h-[86%] w-auto object-contain drop-shadow-[0_16px_50px_rgba(227,38,54,0.4)]"
                    draggable={false}
                  />
                </div>

                {/* construction bloom */}
                <div
                  aria-hidden
                  className="mv-bloom absolute left-1/2 top-1/2 h-[36vmin] w-[36vmin] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(227,38,54,0.42)_0%,transparent_65%)]"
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
