"use client";

/**
 * ─────────────────────────────────────────────────────────────
 *  More Visible — custom cursor effect
 *
 *  The normal, simple arrow cursor stays exactly as it is. One
 *  small, elegant circular dot sits directly underneath the
 *  arrow's tip (head point) and follows it precisely and
 *  smoothly at all times (rAF-coalesced, no delay). The dot uses
 *  the site's red accent colour and stays minimal and professional.
 *
 *  Preserved exactly from the previous cursor system:
 *  · the click ripple (spawnRipple + .mv-ripple) is unchanged
 *  · [data-magnetic] elements still lean gently toward the pointer
 *  · Desktop (fine pointer) only — touch devices keep the subtle
 *    :active tap feedback + tap ripple instead.
 *  · Disabled entirely for prefers-reduced-motion.
 *
 *  Pure transforms + one rAF loop; listeners are delegated and
 *  removed on unmount. pointer-events: none — clicks, selection,
 *  forms and navigation are never blocked.
 * ─────────────────────────────────────────────────────────────
 */
import { useEffect, useRef } from "react";

const MAGNETIC = "[data-magnetic]";
const RIPPLE_MAX = 6;

export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fine =
      window.matchMedia("(hover: hover) and (pointer: fine)").matches ||
      // Pointer media can be absent (some embedded browsers, headless
      // tooling) — a device without any touch points is a fine pointer.
      (navigator.maxTouchPoints === 0 && !window.matchMedia("(pointer: coarse)").matches);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dot = dotRef.current;
    if (!dot) return;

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

    // ── fine pointer: native arrow + one dot beneath it ──
    let mx = window.innerWidth / 2;
    let my = window.innerHeight / 2;
    let raf = 0;
    let visible = false;
    let magnetEl: HTMLElement | null = null;

    // The dot sits directly underneath the arrow's tip (the pointer
    // hotspot) — not under the glyph centre — and tracks the pointer
    // 1:1: smooth via rAF, precisely, without any noticeable delay.
    const DOT_DX = 0;
    const DOT_DY = 22;

    const loop = () => {
      dot.style.transform = `translate3d(${mx + DOT_DX}px, ${my + DOT_DY}px, 0) translate(-50%, -50%)`;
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

    const onDown = (e: PointerEvent) => {
      if (e.button !== 0) return;
      spawnRipple(e.clientX, e.clientY);
      // quick punch on the dot (click feedback, same as before)
      dot.classList.remove("mv-punch");
      void dot.offsetWidth;
      dot.classList.add("mv-punch");
    };

    const onLeaveWindow = () => {
      dot.style.opacity = "0";
      visible = false;
      resetMagnet();
    };

    document.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerdown", onDown, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeaveWindow);

    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerdown", onDown);
      document.documentElement.removeEventListener("pointerleave", onLeaveWindow);
      resetMagnet();
    };
  }, []);

  return (
    <div aria-hidden className="pointer-events-none">
      <div ref={dotRef} className="mv-cursor-dot" />
    </div>
  );
}
