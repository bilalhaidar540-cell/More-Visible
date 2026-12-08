"use client";

/**
 * ─────────────────────────────────────────────────────────────
 *  Hero nebula canvas — original animated background engine
 *
 *  A cinematic dark scene for the homepage hero: drifting smoke
 *  nebula advected through a slow vortex flow-field, twinkling
 *  stars with subtle red-tinted glints, and occasional bright
 *  sparkle flares. Written from scratch for More Visible — the
 *  canvasdigital.net site is a behaviour reference only.
 *
 *  • Paints its first frame immediately (no blank flash).
 *  • DPR-aware, resize-aware, pauses when off-screen or the tab
 *    is hidden.
 *  • prefers-reduced-motion → a single static frame, no loop.
 *  • Deterministic seeded layout (no per-render randomness).
 * ─────────────────────────────────────────────────────────────
 */
import { useEffect, useRef } from "react";

/* Deterministic PRNG (mulberry32) so the scene is stable across mounts */
function mulberry32(seed: number) {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/* Cheap value noise via hashed lattice + smooth interpolation */
function makeNoise2D(seed: number) {
  const rand = mulberry32(seed);
  const grid = new Float32Array(256 * 256);
  for (let i = 0; i < grid.length; i++) grid[i] = rand();
  const fade = (t: number) => t * t * (3 - 2 * t);
  return (x: number, y: number) => {
    const xi = Math.floor(x) & 255;
    const yi = Math.floor(y) & 255;
    const xf = x - Math.floor(x);
    const yf = y - Math.floor(y);
    const tl = grid[yi * 256 + xi];
    const tr = grid[yi * 256 + ((xi + 1) & 255)];
    const bl = grid[((yi + 1) & 255) * 256 + xi];
    const br = grid[((yi + 1) & 255) * 256 + ((xi + 1) & 255)];
    const u = fade(xf);
    const v = fade(yf);
    return tl + (tr - tl) * u + (bl - tl) * v + (tl - tr - bl + br) * u * v;
  };
}

interface Smoke {
  x: number; y: number; r: number; a: number;
  tint: number; // 0 = silver smoke, 1 = red-tinted
  phase: number;
}
interface Star {
  x: number; y: number; r: number; a: number;
  phase: number; speed: number; red: boolean;
}
interface Flare {
  x: number; y: number; born: number; life: number; size: number;
}

export function HeroCanvas({ className = "" }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    /* ── scene state ─────────────────────────────────────── */
    const noise = makeNoise2D(1337);
    const rand = mulberry32(90210);
    let w = 0;
    let h = 0;
    let dpr = 1;
    let t = 0;
    let raf = 0;
    let running = true;
    let inView = true;

    let smoke: Smoke[] = [];
    let stars: Star[] = [];
    let flares: Flare[] = [];
    let nextFlare = 2.2;
    let bg: HTMLCanvasElement | null = null;

    /* soft smoke sprite (cached, tinted on demand) */
    const makeSprite = (inner: string, outer: string) => {
      const s = document.createElement("canvas");
      s.width = s.height = 128;
      const c = s.getContext("2d");
      if (!c) return s;
      const g = c.createRadialGradient(64, 64, 0, 64, 64, 64);
      g.addColorStop(0, inner);
      g.addColorStop(1, outer);
      c.fillStyle = g;
      c.fillRect(0, 0, 128, 128);
      return s;
    };
    const spriteSilver = makeSprite("rgba(196,200,214,0.55)", "rgba(196,200,214,0)");
    const spriteRed = makeSprite("rgba(227,38,54,0.5)", "rgba(227,38,54,0)");

    /* ── sizing + deterministic (re)build ────────────────── */
    const build = () => {
      const rect = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = Math.max(1, Math.round(rect.width));
      h = Math.max(1, Math.round(rect.height));
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);

      // static dark backdrop (pre-rendered, blitted each frame)
      bg = document.createElement("canvas");
      bg.width = canvas.width;
      bg.height = canvas.height;
      const bc = bg.getContext("2d");
      if (bc) {
        const g = bc.createRadialGradient(
          bg.width * 0.5, bg.height * 0.42, 0,
          bg.width * 0.5, bg.height * 0.42, Math.max(bg.width, bg.height) * 0.78,
        );
        g.addColorStop(0, "#101016");
        g.addColorStop(0.55, "#0a0a0e");
        g.addColorStop(1, "#060608");
        bc.fillStyle = g;
        bc.fillRect(0, 0, bg.width, bg.height);
      }

      // smoke blobs
      const n = w < 700 ? 22 : 34;
      smoke = [];
      for (let i = 0; i < n; i++) {
        smoke.push({
          x: rand() * w,
          y: rand() * h,
          r: (w < 700 ? 90 : 130) + rand() * (w < 700 ? 150 : 240),
          a: 0.042 + rand() * 0.062,
          tint: rand() < 0.22 ? 1 : 0,
          phase: rand() * Math.PI * 2,
        });
      }

      // stars
      const ns = w < 700 ? 70 : 130;
      stars = [];
      for (let i = 0; i < ns; i++) {
        stars.push({
          x: rand() * w,
          y: rand() * h,
          r: 0.4 + rand() * 1.4,
          a: 0.25 + rand() * 0.65,
          phase: rand() * Math.PI * 2,
          speed: 0.4 + rand() * 1.4,
          red: rand() < 0.18,
        });
      }
    };

    /* ── per-frame draw ──────────────────────────────────── */
    const draw = (dt: number) => {
      if (!ctx || !bg) return;
      t += dt;

      // backdrop
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.drawImage(bg, 0, 0, w, h);

      const cx = w * 0.5;
      const cy = h * 0.44;

      // smoke — vortex advection + noise wobble
      ctx.globalCompositeOperation = "screen";
      for (const p of smoke) {
        const dx = p.x - cx;
        const dy = p.y - cy;
        const dist = Math.sqrt(dx * dx + dy * dy) + 1;
        // swirl: tangent velocity falls off with distance
        const swirl = Math.min(26, 2400 / dist);
        const ang = Math.atan2(dy, dx) + Math.PI / 2;
        const nx = noise(p.x * 0.0035, p.y * 0.0035 + t * 0.045);
        const ny = noise(p.x * 0.0035 + 41.2, p.y * 0.0035 + t * 0.045);
        p.x += Math.cos(ang) * swirl * dt + (nx - 0.5) * 26 * dt;
        p.y += Math.sin(ang) * swirl * dt + (ny - 0.5) * 26 * dt;
        // slow breathing
        const rr = p.r * (1 + 0.08 * Math.sin(t * 0.32 + p.phase));
        // wrap around the scene edges
        const m = rr * 0.65;
        if (p.x < -m) p.x = w + m;
        if (p.x > w + m) p.x = -m;
        if (p.y < -m) p.y = h + m;
        if (p.y > h + m) p.y = -m;

        const sprite = p.tint ? spriteRed : spriteSilver;
        const alpha = p.a * (0.75 + 0.25 * Math.sin(t * 0.22 + p.phase));
        ctx.globalAlpha = Math.max(0, alpha);
        ctx.drawImage(sprite, p.x - rr / 2, p.y - rr / 2, rr, rr);
      }

      // stars
      ctx.globalCompositeOperation = "screen";
      for (const s of stars) {
        const tw = 0.55 + 0.45 * Math.sin(t * s.speed + s.phase);
        ctx.globalAlpha = s.a * tw;
        ctx.fillStyle = s.red ? "rgba(255,120,128,1)" : "rgba(232,236,246,1)";
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // sparkle flares — occasional bright four-point stars
      if (!reduced && t > nextFlare) {
        nextFlare = t + 2.6 + rand() * 3.4;
        flares.push({
          x: w * (0.12 + rand() * 0.76),
          y: h * (0.14 + rand() * 0.62),
          born: t,
          life: 1.7 + rand() * 1.1,
          size: 26 + rand() * 34,
        });
      }
      flares = flares.filter((f) => t - f.born < f.life);
      for (const f of flares) {
        const k = (t - f.born) / f.life;
        const env = Math.sin(Math.PI * k); // ease in-out envelope
        const r = f.size * (0.35 + env * 0.65);
        ctx.globalAlpha = env * 0.85;
        const g = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, r * 2.2);
        g.addColorStop(0, "rgba(255,255,255,0.95)");
        g.addColorStop(0.25, "rgba(227,38,54,0.28)");
        g.addColorStop(1, "rgba(227,38,54,0)");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(f.x, f.y, r * 2.2, 0, Math.PI * 2);
        ctx.fill();
        // cross rays
        ctx.strokeStyle = "rgba(255,255,255,0.8)";
        ctx.lineWidth = 1.1;
        ctx.beginPath();
        ctx.moveTo(f.x - r, f.y);
        ctx.lineTo(f.x + r, f.y);
        ctx.moveTo(f.x, f.y - r);
        ctx.lineTo(f.x, f.y + r);
        ctx.stroke();
      }

      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = "source-over";
    };

    /* ── loop ────────────────────────────────────────────── */
    let last = performance.now();
    const frame = (now: number) => {
      if (!running) return;
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      draw(dt);
      raf = requestAnimationFrame(frame);
    };

    const start = () => {
      if (reduced || !running) {
        draw(0);
        return;
      }
      last = performance.now();
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(frame);
    };

    /* ── lifecycle ───────────────────────────────────────── */
    build();
    draw(0); // first frame immediately
    if (!reduced) raf = requestAnimationFrame(frame);

    const onResize = () => {
      build();
      draw(0);
    };
    window.addEventListener("resize", onResize);

    const io = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
        running = inView && !document.hidden;
        if (running) start();
      },
      { threshold: 0.02 },
    );
    io.observe(canvas);

    const onVis = () => {
      running = inView && !document.hidden;
      if (running) start();
    };
    document.addEventListener("visibilitychange", onVis);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVis);
      io.disconnect();
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden className={className} />;
}
