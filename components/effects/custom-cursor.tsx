"use client";

/**
 * ─────────────────────────────────────────────────────────────
 *  More Visible — premium interactive cursor
 *
 *  A small red dot marks the pointer; a larger translucent ring
 *  trails it with eased motion. Hovering interactive elements
 *  expands the ring, [data-magnetic] elements lean gently toward
 *  the pointer, and clicks spawn a quick red ripple.
 *
 *  • Desktop (fine pointer) only — touch devices get subtle
 *    :active tap feedback instead (see globals.css).
 *  • Disabled entirely for prefers-reduced-motion.
 *  • Pure transforms/opacity + one rAF loop; listeners are
 *    delegated and removed on unmount. pointer-events: none —
 *    clicks, selection, forms and navigation are never blocked.
 * ─────────────────────────────────────────────────────────────
 */
import { useEffect, useRef } from "react";

const INTERACTIVE = "a, button, [role='button'], summary, label, [data-cursor]";
const MAGNETIC = "[data-magnetic]";
const RIPPLE_MAX = 6;

export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fine =
      window.matchMedia("(hover: hover) and (pointer: fine)").matches ||
      // Pointer media can be absent (some embedded browsers, headless
      // tooling) — a device without any touch points is a fine pointer.
      (navigator.maxTouchPoints === 0 && !window.matchMedia("(pointer: coarse)").matches);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    const spawnRipple = (x: number, y: number) => {
      if (reduced) return;
      const el = document.createElement("div");
      el.className = "mv-ripple";
      el.style.left = `${x}px`;
      el.style.top = `${y}px`;
      document.body.appendChild(el);
      // prune old ripples
      const all = document.body.querySelectorAll(".mv-ripple");
      if (all.length > RIPPLE_MAX) all[0].remove();
      const kill = () => el.remove();
      el.addEventListener("animationend", kill, { once: true });
      window.setTimeout(kill, 800);
    };

    // ── touch / reduced-motion: tap ripple only, native cursor stays ──
    if (!fine || reduced) {
      const onTouch = (e: TouchEvent) => {
        const t = e.touches[0] || (e as unknown as { changedTouches: TouchList }).changedTouches?.[0];
        if (t) spawnRipple(t.clientX, t.clientY);
      };
      document.addEventListener("touchstart", onTouch, { passive: true });
      return () => document.removeEventListener("touchstart", onTouch);
    }

    // ── fine pointer: full cursor system ──
    document.documentElement.classList.add("mv-cursor");

    let mx = window.innerWidth / 2;
    let my = window.innerHeight / 2;
    let rx = mx;
    let ry = my;
    let scale = 1;
    let targetScale = 1;
    let dotScale = 1;
    let targetDotScale = 1;
    let visible = false;
    let raf = 0;
    let magnetEl: HTMLElement | null = null;

    const loop = () => {
      // eased follower
      rx += (mx - rx) * 0.16;
      ry += (my - ry) * 0.16;
      scale += (targetScale - scale) * 0.14;
      dotScale += (targetDotScale - dotScale) * 0.2;
      ring.style.transform = `translate3d(${rx}px, ${ry}px, 0) translate(-50%, -50%) scale(${scale.toFixed(3)})`;
      dot.style.transform = `translate3d(${mx}px, ${my}px, 0) translate(-50%, -50%) scale(${dotScale.toFixed(3)})`;
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    const resetMagnet = () => {
      if (magnetEl) {
        magnetEl.style.transform = "";
        magnetEl = null;
      }
    };

    const onMove = (e: PointerEvent) => {
      mx = e.clientX;
      my = e.clientY;
      if (!visible) {
        visible = true;
        dot.style.opacity = "1";
        ring.style.opacity = "1";
      }
      // gentle magnetic lean on [data-magnetic]
      const mag = (e.target as HTMLElement | null)?.closest?.(MAGNETIC) as HTMLElement | null;
      if (mag && !mag.hasAttribute("disabled")) {
        if (magnetEl !== mag) {
          resetMagnet();
          magnetEl = mag;
        }
        const r = mag.getBoundingClientRect();
        const dx = (e.clientX - (r.left + r.width / 2)) * 0.16;
        const dy = (e.clientY - (r.top + r.height / 2)) * 0.16;
        const clamp = (v: number) => Math.max(-9, Math.min(9, v));
        mag.style.transform = `translate(${clamp(dx).toFixed(1)}px, ${clamp(dy).toFixed(1)}px) scale(1.02)`;
      } else if (magnetEl) {
        resetMagnet();
      }
    };

    const onOver = (e: PointerEvent) => {
      const t = e.target as HTMLElement | null;
      if (t?.closest?.(INTERACTIVE)) {
        targetScale = 1.75;
        targetDotScale = 0.45;
      } else if (t?.closest?.("img, figure, [data-cursor='image']")) {
        targetScale = 1.45;
        targetDotScale = 0.7;
      }
    };

    const onOut = (e: PointerEvent) => {
      const to = e.relatedTarget as HTMLElement | null;
      if (!to || !to.closest?.(INTERACTIVE)) {
        targetScale = 1;
        targetDotScale = 1;
      }
    };

    const onDown = (e: PointerEvent) => {
      if (e.button !== 0) return;
      spawnRipple(e.clientX, e.clientY);
      // quick punch on the ring
      ring.classList.remove("mv-punch");
      void ring.offsetWidth;
      ring.classList.add("mv-punch");
    };

    const onLeaveWindow = () => {
      dot.style.opacity = "0";
      ring.style.opacity = "0";
      visible = false;
      resetMagnet();
    };

    document.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerover", onOver, { passive: true });
    document.addEventListener("pointerout", onOut, { passive: true });
    document.addEventListener("pointerdown", onDown, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeaveWindow);

    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerover", onOver);
      document.removeEventListener("pointerout", onOut);
      document.removeEventListener("pointerdown", onDown);
      document.documentElement.removeEventListener("pointerleave", onLeaveWindow);
      document.documentElement.classList.remove("mv-cursor");
      resetMagnet();
    };
  }, []);

  return (
    <div aria-hidden className="pointer-events-none">
      <div ref={ringRef} className="mv-cursor-ring" />
      <div ref={dotRef} className="mv-cursor-dot" />
    </div>
  );
}
