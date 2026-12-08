"use client";

/**
 * ─────────────────────────────────────────────────────────────
 *  MV logo preloader — one consistent logo animation for the
 *  homepage intro and every page preloader on the site.
 *
 *  Only the exact approved MV monogram animates: a smooth minimal
 *  reveal, then a gentle breathing loop that repeats until the
 *  page is ready — no text, particles or decorative layers.
 *
 *  Coverage:
 *  · direct URL visits — shown from first paint until window load
 *  · internal navigation — shown at link click / back-forward and
 *    hidden once the new route commits
 *  · short minimum show so fast transitions never flash
 *  · hard safety caps — never stuck on any page
 *  · prefers-reduced-motion → skipped entirely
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
import { usePathname } from "next/navigation";

// Layout effect on the client (no SSR warning). Falls back to
// useEffect on the server where layout effects do not run.
const useIsoLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

type IntroPhase = "loading" | "revealing" | "done";

const IntroContext = createContext<{ phase: IntroPhase; skip: boolean }>({
  phase: "done",
  skip: true,
});

export const useIntro = () => useContext(IntroContext);

const MIN_SHOW_MS = 550; // no flash between pages
const EXIT_MS = 420; // smooth fade-out (matches motion exit)
const READY_CAP_MS = 5000; // direct loads never hold a ready page
const NAV_SAFETY_MS = 3000; // a navigation that never commits re-hides
const POP_CHECK_MS = 450; // hash-only popstate re-hides quickly

export function IntroProvider({ children }: { children: ReactNode }) {
  const reduced = useReducedMotion();
  const pathname = usePathname();
  const [phase, setPhase] = useState<IntroPhase>("loading");
  const [skip, setSkip] = useState(false);
  const [visible, setVisible] = useState(true);

  const shownAt = useRef(0);
  const hideTimer = useRef(0);
  const exitTimer = useRef(0);
  const safetyTimer = useRef(0);
  const pathnameRef = useRef(pathname);

  const hide = useCallback((force = false) => {
    window.clearTimeout(safetyTimer.current);
    window.clearTimeout(hideTimer.current);
    const elapsed = performance.now() - shownAt.current;
    const wait = force ? 0 : Math.max(0, MIN_SHOW_MS - elapsed);
    hideTimer.current = window.setTimeout(() => {
      setPhase("revealing");
      setVisible(false); // AnimatePresence fades the overlay out
      window.clearTimeout(exitTimer.current);
      exitTimer.current = window.setTimeout(() => setPhase("done"), EXIT_MS);
    }, wait);
  }, []);

  const show = useCallback(() => {
    if (reduced) return;
    window.clearTimeout(hideTimer.current);
    window.clearTimeout(exitTimer.current);
    setPhase("loading");
    setVisible(true);
    shownAt.current = performance.now();
    // safety: a navigation that never commits re-hides itself
    window.clearTimeout(safetyTimer.current);
    safetyTimer.current = window.setTimeout(() => hide(), NAV_SAFETY_MS);
  }, [reduced, hide]);

  // ── direct URL visit: loop until the window is fully loaded ──
  useIsoLayoutEffect(() => {
    if (reduced) {
      setSkip(true);
      setPhase("done");
      setVisible(false);
      return;
    }
    shownAt.current = performance.now();
    const onReady = () => hide();
    if (document.readyState === "complete") {
      hide();
    } else {
      window.addEventListener("load", onReady, { once: true });
    }
    const cap = window.setTimeout(() => hide(true), READY_CAP_MS);
    return () => {
      window.removeEventListener("load", onReady);
      window.clearTimeout(cap);
    };
  }, [reduced, hide]);

  // ── internal navigation: show at click / back-forward ──
  useEffect(() => {
    if (reduced) return;
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey)
        return;
      const a = (e.target as HTMLElement | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!a) return;
      if (a.target && a.target !== "_self") return;
      if (a.hasAttribute("download")) return;
      let url: URL;
      try {
        url = new URL(a.href, window.location.href);
      } catch {
        return;
      }
      if (url.origin !== window.location.origin) return;
      // same page (incl. hash-only) → no navigation, never show
      if (url.pathname === window.location.pathname && url.search === window.location.search)
        return;
      show();
    };

    const onPop = () => {
      const committed = pathnameRef.current;
      show();
      // hash-only popstate commits nothing — re-hide quickly
      window.setTimeout(() => {
        if (pathnameRef.current === committed) hide(true);
      }, POP_CHECK_MS);
    };

    document.addEventListener("click", onClick, true);
    window.addEventListener("popstate", onPop);
    return () => {
      document.removeEventListener("click", onClick, true);
      window.removeEventListener("popstate", onPop);
    };
  }, [reduced, show, hide]);

  // ── navigation committed: reveal the page (respecting min-show) ──
  useEffect(() => {
    if (pathnameRef.current !== pathname) {
      pathnameRef.current = pathname;
      hide();
    }
  }, [pathname, hide]);

  // never leave timers behind
  useEffect(
    () => () => {
      window.clearTimeout(hideTimer.current);
      window.clearTimeout(exitTimer.current);
      window.clearTimeout(safetyTimer.current);
    },
    [],
  );

  return (
    <IntroContext.Provider value={{ phase, skip }}>
      {children}
      <AnimatePresence>
        {visible && !reduced && (
          <motion.div
            key="preloader"
            data-preloader
            className="fixed inset-0 z-[100] flex flex-col items-center justify-center gap-0 overflow-hidden bg-black"
            initial={{ opacity: 1 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: EXIT_MS / 1000, ease: "easeInOut" }}
            aria-hidden
          >
            {/* the exact approved MV logo — animation unchanged */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/logos/mv-monogram.png"
              alt=""
              width={140}
              height={140}
              draggable={false}
              className="mv-pre-logo h-[clamp(88px,15vw,140px)] w-auto rounded-[14px] object-contain"
            />
            {/* brand name + tagline — centred below the logo */}
            <p className="mv-pre-name font-display text-[clamp(15px,2.4vw,19px)] font-semibold leading-none tracking-[0.08em] text-white">
              More Visible
            </p>
            <p className="mv-pre-tagline font-display text-[clamp(16px,2.6vw,21px)] font-medium uppercase leading-none tracking-[0.26em] text-white/85">
              Boost Your Online Presence
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </IntroContext.Provider>
  );
}
