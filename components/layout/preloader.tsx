"use client";

/**
 * ─────────────────────────────────────────────────────────────
 *  More Visible — initial loading animation + opening handoff
 *
 *  Full-screen dark loader with the MV mark, a counting
 *  percentage and a yellow progress line. When ready it wipes
 *  upward in stacked panels, handing off seamlessly into the
 *  homepage hero opening sequence (see components/home/hero).
 *
 *  Behaviour:
 *  • Shown once per browsing session (sessionStorage), so repeat
 *    navigation is instant.
 *  • Finishes when fonts + first paint are ready, capped at ~2.2s
 *    so a slow asset can never trap the visitor.
 *  • Skipped entirely for prefers-reduced-motion users.
 * ─────────────────────────────────────────────────────────────
 */
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { LogoMark } from "@/components/ui/logo";

type IntroPhase = "loading" | "revealing" | "done";

const IntroContext = createContext<{ phase: IntroPhase; skip: boolean }>({
  phase: "done",
  skip: true,
});

export const useIntro = () => useContext(IntroContext);

const SESSION_KEY = "mv-intro-seen";
const MAX_MS = 2200;

export function IntroProvider({ children }: { children: ReactNode }) {
  const reduced = useReducedMotion();
  const [phase, setPhase] = useState<IntroPhase>("loading");
  // skip=false holds the hero sequence until the loader curtain lifts;
  // it flips to true immediately for reduced-motion or repeat visits.
  const [skip, setSkip] = useState(false);
  const [showLoader, setShowLoader] = useState(false);
  const [progress, setProgress] = useState(0);
  const [exit, setExit] = useState(false);
  const rafRef = useRef<number>(0);
  const startRef = useRef<number>(0);

  const finish = useCallback(() => {
    setProgress(100);
    // Lift the curtain, then declare the intro complete
    window.setTimeout(() => setPhase("revealing"), 120);
    window.setTimeout(() => {
      setExit(true);
      setShowLoader(false);
      setPhase("done");
    }, 1080);
  }, []);

  useEffect(() => {
    if (reduced) {
      const raf = requestAnimationFrame(() => {
        setPhase("done");
        setSkip(true);
      });
      return () => cancelAnimationFrame(raf);
    }
    let seen = false;
    try {
      seen = sessionStorage.getItem(SESSION_KEY) === "1";
      sessionStorage.setItem(SESSION_KEY, "1");
    } catch {
      seen = false;
    }
    if (seen) {
      // Already played this session — resolve instantly (one frame)
      const raf = requestAnimationFrame(() => {
        setPhase("done");
        setSkip(true);
      });
      return () => cancelAnimationFrame(raf);
    }
    // First visit this session → play the full intro
    const showRaf = requestAnimationFrame(() => setShowLoader(true));

    // Simulated-but-responsive progress: eases toward 90% while
    // waiting for readiness, then finishes on ready or timeout.
    const tick = (t: number) => {
      if (!startRef.current) startRef.current = t;
      const elapsed = t - startRef.current;
      const eased = Math.min(90, 90 * (1 - Math.exp(-elapsed / 700)));
      setProgress(eased);
      if (elapsed < MAX_MS) {
        rafRef.current = requestAnimationFrame(tick);
      }
    };
    rafRef.current = requestAnimationFrame(tick);

    const ready = () => {
      cancelAnimationFrame(rafRef.current);
      finish();
    };
    const timeout = window.setTimeout(ready, MAX_MS);
    const onFonts = () => {
      // Small beat so the count visibly completes
      window.setTimeout(() => {
        window.clearTimeout(timeout);
        ready();
      }, 250);
    };
    if (document.fonts?.ready) {
      document.fonts.ready.then(onFonts).catch(onFonts);
    }
    return () => {
      cancelAnimationFrame(showRaf);
      cancelAnimationFrame(rafRef.current);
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
            className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-brand-ink"
            initial={{ opacity: 1 }}
            exit={{ opacity: 1 }}
            aria-hidden
          >
            {/* ambient glow */}
            <div className="pointer-events-none absolute inset-0">
              <div className="absolute left-1/2 top-1/2 h-[70vmin] w-[70vmin] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-yellow/10 blur-[120px] animate-pulse-soft" />
            </div>

            {/* center: logo + wordmark */}
            <div className="relative z-10 flex flex-col items-center gap-7 px-6">
              <motion.div
                initial={{ scale: 0.6, opacity: 0, rotate: -12 }}
                animate={{ scale: 1, opacity: 1, rotate: 0 }}
                transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              >
                <LogoMark className="h-20 w-20 sm:h-24 sm:w-24" />
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col items-center"
              >
                <span className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                  More Visible
                </span>
                <span className="mt-2 text-[10px] font-medium uppercase tracking-[0.34em] text-brand-yellow">
                  Boost Your Online Presence
                </span>
              </motion.div>

              {/* progress line */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="h-px w-52 overflow-hidden bg-white/15 sm:w-64"
              >
                <motion.div
                  className="h-full bg-brand-yellow"
                  style={{ width: `${progress}%` }}
                  transition={{ ease: "linear" }}
                />
              </motion.div>
            </div>

            {/* percentage counter */}
            <div className="absolute bottom-8 right-8 z-10 flex items-end gap-2 sm:bottom-10 sm:right-12">
              <span className="font-display text-[clamp(3rem,8vw,5.5rem)] font-bold leading-none tabular-nums text-white">
                {Math.round(progress)}
              </span>
              <span className="mb-1.5 font-display text-xl font-bold text-brand-yellow">%</span>
            </div>

            {/* loading caption */}
            <div className="absolute bottom-10 left-8 z-10 sm:left-12">
              <span className="text-[10px] font-semibold uppercase tracking-[0.32em] text-white/45">
                Loading the experience
              </span>
            </div>

            {/* curtain panels — slide up on exit */}
            <AnimatePresence>
              {exit && (
                <>
                  <motion.div
                    key="curtain-a"
                    className="absolute inset-0 z-20 bg-brand-yellow"
                    initial={{ y: 0 }}
                    animate={{ y: "-100%" }}
                    transition={{ duration: 0.85, ease: [0.83, 0, 0.17, 1] }}
                  />
                  <motion.div
                    key="curtain-b"
                    className="absolute inset-0 z-30 bg-brand-ink"
                    initial={{ y: 0 }}
                    animate={{ y: "-100%" }}
                    transition={{ duration: 0.9, delay: 0.12, ease: [0.83, 0, 0.17, 1] }}
                  />
                </>
              )}
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>
    </IntroContext.Provider>
  );
}
