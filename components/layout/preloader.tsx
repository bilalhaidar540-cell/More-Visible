"use client";

/**
 * ─────────────────────────────────────────────────────────────
 *  More Visible — premium animated logo preloader
 *
 *  Full-screen dark opening built around the exact approved
 *  brand lockup (public/logos/mv-logo-lockup):
 *
 *  1 · dark cinematic stage with subtle red glows
 *  2 · the MV mark emerges (opacity + scale + subtle rise)
 *  3 · the MORE VISIBLE name wipes in beside the mark
 *  4 · the tagline settles beneath with tracked-out lettering
 *  5 · a red progress line + counter track readiness
 *  6 · the whole stage fades out into the homepage
 *
 *  Behaviour:
 *  • Shown once per browsing session (sessionStorage), so repeat
 *    navigation stays instant.
 *  • Finishes when fonts + first paint are ready, capped at ~2.6s
 *    so a slow asset can never trap the visitor.
 *  • Skipped entirely for prefers-reduced-motion users.
 *  • The approved artwork is revealed in stages through
 *    blend-screen layers — no re-drawn or altered logo.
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

// Layout effect on the client (no SSR warning): skip/repeat-visit
// resolution must happen BEFORE the first paint so the intro track
// never flashes or shifts the page. Falls back to useEffect on the
// server where layout effects do not run.
const useIsoLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

type IntroPhase = "loading" | "revealing" | "done";

const IntroContext = createContext<{ phase: IntroPhase; skip: boolean }>({
  phase: "done",
  skip: true,
});

export const useIntro = () => useContext(IntroContext);

const SESSION_KEY = "mv-intro-seen";
const MAX_MS = 2600;

const lockupBg: React.CSSProperties = {
  backgroundImage: "url(/logos/mv-logo-lockup.webp)",
  backgroundSize: "100% 100%",
  backgroundRepeat: "no-repeat",
};

/** Blend-screen slab of the exact lockup artwork. */
function LockupSlab({ className = "", style }: { className?: string; style?: React.CSSProperties }) {
  return (
    <div
      aria-hidden
      className={`h-full w-full mix-blend-screen ${className}`}
      style={{ ...lockupBg, ...style }}
    />
  );
}

export function IntroProvider({ children }: { children: ReactNode }) {
  const reduced = useReducedMotion();
  const [phase, setPhase] = useState<IntroPhase>("loading");
  // skip=false holds the hero sequence until the loader fades;
  // it flips to true immediately for reduced-motion or repeat visits.
  const [skip, setSkip] = useState(false);
  const [showLoader, setShowLoader] = useState(false);
  const [progress, setProgress] = useState(0);
  const [exit, setExit] = useState(false);
  const rafRef = useRef<number>(0);
  const startRef = useRef<number>(0);

  const finish = useCallback(() => {
    setProgress(100);
    // Let the counter land, fade the stage out, then hand over
    window.setTimeout(() => setPhase("revealing"), 320);
    window.setTimeout(() => setExit(true), 520);
    window.setTimeout(() => {
      setShowLoader(false);
      setPhase("done");
    }, 1320);
  }, []);

  useIsoLayoutEffect(() => {
    if (reduced) {
      setPhase("done");
      setSkip(true);
      return;
    }
    let seen = false;
    try {
      seen = sessionStorage.getItem(SESSION_KEY) === "1";
      sessionStorage.setItem(SESSION_KEY, "1");
    } catch {
      seen = false;
    }
    if (seen) {
      // Already played this session — resolve before first paint so
      // the intro track never flashes or shifts the page.
      setPhase("done");
      setSkip(true);
      return;
    }
    // First visit this session → play the full intro
    const showRaf = requestAnimationFrame(() => setShowLoader(true));
    const startAt = performance.now();

    // Simulated-but-responsive progress: eases toward 90% while
    // waiting for readiness, then finishes on ready or timeout.
    const tick = (t: number) => {
      if (!startRef.current) startRef.current = t;
      const elapsed = t - startRef.current;
      const eased = Math.min(90, 90 * (1 - Math.exp(-elapsed / 900)));
      setProgress(eased);
      if (elapsed < MAX_MS) {
        rafRef.current = requestAnimationFrame(tick);
      }
    };
    rafRef.current = requestAnimationFrame(tick);

    // The choreography must never be cut short: even when assets are
    // ready early, the sequence plays out to MIN_MS; the hard cap in
    // MAX_MS guarantees the loader can never trap the visitor.
    const MIN_MS = 2350;
    let finished = false;
    const finishAt = (when: number) => {
      if (finished) return;
      finished = true;
      cancelAnimationFrame(rafRef.current);
      window.setTimeout(finish, Math.max(0, when - performance.now()));
    };
    const ready = () => finishAt(startAt + MIN_MS);
    const timeout = window.setTimeout(() => finishAt(startAt + MAX_MS), MAX_MS);
    const onFonts = () => {
      // Small beat so the count visibly completes
      window.setTimeout(ready, 350);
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
            data-preloader
            className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-[#0a0a0c]"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.55, ease: "easeInOut" }}
            aria-hidden
          >
            {/* ── 1 · dark cinematic stage, red glows + vignette ── */}
            <div className="pointer-events-none absolute inset-0">
              <div className="absolute left-1/2 top-1/2 h-[80vmin] w-[80vmin] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-red/12 blur-[130px] animate-pulse-soft" />
              <div className="absolute -left-40 -top-32 h-[420px] w-[420px] rounded-full bg-brand-red-dark/14 blur-[120px]" />
              <div className="absolute -bottom-32 -right-32 h-[420px] w-[420px] rounded-full bg-brand-red/10 blur-[120px]" />
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_75%_70%_at_50%_50%,transparent_35%,rgba(0,0,0,0.6)_100%)]" />
              <div className="noise absolute inset-0" />
            </div>

            {/* ── 2–4 · approved lockup, revealed in stages ──────── */}
            <motion.div
              className="relative z-10 w-[min(90vw,880px)]"
              animate={exit ? { scale: 1.035, opacity: 0 } : { scale: 1, opacity: 1 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="relative aspect-[1672/941] w-full isolate">
                {/* ambient: the artwork's corner light streaks, soft */}
                <motion.div
                  className="absolute inset-0"
                  initial={{ opacity: 0, scale: 1.06 }}
                  animate={{ opacity: 0.45, scale: 1 }}
                  transition={{ duration: 1.1, ease: "easeOut" }}
                >
                  <LockupSlab
                    className="opacity-80 blur-[3px]"
                    style={{
                      maskImage: "radial-gradient(ellipse 78% 78% at 50% 50%, black 55%, transparent 100%)",
                      WebkitMaskImage: "radial-gradient(ellipse 78% 78% at 50% 50%, black 55%, transparent 100%)",
                    }}
                  />
                </motion.div>

                {/* MV mark — emerges with scale + subtle rise */}
                <div className="absolute inset-0" style={{ clipPath: "inset(24% 55% 38% 8%)" }}>
                  <motion.div
                    className="h-full w-full"
                    initial={{ opacity: 0, scale: 0.86, y: 28, filter: "blur(10px)" }}
                    animate={{ opacity: 1, scale: 1, y: 0, filter: "blur(0px)" }}
                    transition={{ duration: 1, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <LockupSlab />
                  </motion.div>
                </div>

                {/* name — smooth wipe reveal */}
                <motion.div
                  className="absolute inset-0"
                  initial={{ clipPath: "inset(27% 100% 44% 42%)" }}
                  animate={{ clipPath: "inset(27% 14% 44% 42%)" }}
                  transition={{ duration: 0.75, delay: 1, ease: [0.65, 0, 0.35, 1] }}
                >
                  <LockupSlab />
                </motion.div>
              </div>

              {/* ── 4 · tagline — tracked-out text settles beneath ── */}
              <motion.p
                initial={{ opacity: 0, y: 14, letterSpacing: "0.6em" }}
                animate={{ opacity: 1, y: 0, letterSpacing: "0.34em" }}
                transition={{ duration: 0.8, delay: 1.55, ease: [0.16, 1, 0.3, 1] }}
                className="-mt-2 text-center text-[10px] font-semibold uppercase text-white/75 sm:-mt-1 sm:text-[11px]"
              >
                Boost Your Online Presence
              </motion.p>

              {/* ── 5 · red progress line beneath the logo ────────── */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.15, duration: 0.5 }}
                className="mx-auto mt-6 h-[2px] w-[min(64vw,420px)] overflow-hidden rounded-full bg-white/12"
              >
                <div
                  className="h-full rounded-full bg-gradient-to-r from-brand-red-dark via-brand-red to-brand-red-accent transition-[width] duration-200 ease-linear"
                  style={{ width: `${progress}%` }}
                />
              </motion.div>
            </motion.div>

            {/* percentage counter */}
            <div className="absolute bottom-8 right-8 z-10 flex items-end gap-2 sm:bottom-10 sm:right-12">
              <span className="font-display text-[clamp(3rem,8vw,5.5rem)] font-bold leading-none tabular-nums text-white">
                {Math.round(progress)}
              </span>
              <span className="mb-1.5 font-display text-xl font-bold text-brand-red">%</span>
            </div>

            {/* loading caption */}
            <div className="absolute bottom-10 left-8 z-10 sm:left-12">
              <span className="text-[10px] font-semibold uppercase tracking-[0.32em] text-white/45">
                Loading the experience
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </IntroContext.Provider>
  );
}
