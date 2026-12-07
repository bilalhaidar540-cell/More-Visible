"use client";

/**
 * Smooth scrolling powered by Lenis, respecting reduced-motion.
 * Also forwards scroll events to GSAP ScrollTrigger so both
 * animation systems stay perfectly in sync.
 */
import { useEffect, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { useReducedMotion } from "framer-motion";

export function SmoothScroll({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) return;
    let cleanup = () => {};
    let cancelled = false;

    (async () => {
      const { default: Lenis } = await import("lenis");
      if (cancelled) return;

      const lenis = new Lenis({
        duration: 1.15,
        easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        touchMultiplier: 1.4,
      });

      // Bridge into GSAP ScrollTrigger when it is present
      let rafId = 0;
      try {
        const gsapModule = await import("gsap");
        const stModule = await import("gsap/ScrollTrigger");
        if (cancelled) return;
        const gsap = gsapModule.default;
        const ScrollTrigger = stModule.ScrollTrigger;
        gsap.registerPlugin(ScrollTrigger);
        lenis.on("scroll", ScrollTrigger.update);
        gsap.ticker.add((time: number) => {
          lenis.raf(time * 1000);
        });
        gsap.ticker.lagSmoothing(0);
      } catch {
        // Fallback to a standalone RAF loop
        const raf = (time: number) => {
          lenis.raf(time);
          rafId = requestAnimationFrame(raf);
        };
        rafId = requestAnimationFrame(raf);
      }

      // Smooth in-page anchors (e.g. /#contact)
      const onClick = (e: MouseEvent) => {
        const anchor = (e.target as HTMLElement)?.closest?.("a");
        if (!anchor) return;
        const href = anchor.getAttribute("href");
        if (!href) return;
        const [path, hash] = href.split("#");
        if (!hash) return;
        const isSamePage = (path === "" || path === pathname) && hash.length > 0;
        if (isSamePage) {
          const el = document.getElementById(hash);
          if (el) {
            e.preventDefault();
            lenis.scrollTo(el, { offset: -88 });
          }
        }
      };
      document.addEventListener("click", onClick);

      cleanup = () => {
        document.removeEventListener("click", onClick);
        cancelAnimationFrame(rafId);
        lenis.destroy();
      };
    })();

    return () => {
      cancelled = true;
      cleanup();
    };
  }, [reduced, pathname]);

  return <>{children}</>;
}
