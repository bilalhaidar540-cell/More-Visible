"use client";

/**
 * ─────────────────────────────────────────────────────────────
 *  Hero canvas engine — original animated space environments
 *
 *  Two programs, one engine (written from scratch for More
 *  Visible; canvasdigital.net is a behaviour reference only):
 *
 *  • "space"  — a grayscale smoky galaxy tunnel of rotating
 *    cloud-ring layers with true 3D starfield depth. Scroll
 *    progress (progressRef, read every frame — no re-renders)
 *    flies the camera through the tunnel: layers expand past
 *    the viewer with parallax speed differences while the scene
 *    resolves into a wide dark starfield.
 *
 *  • "nebula" — the drifting smoke/starfield ambience behind
 *    the homepage hero content.
 *
 *  • Paints its first frame immediately; DPR-aware; pauses when
 *    off-screen or the tab is hidden; prefers-reduced-motion →
 *    one static frame; deterministic seeded layout.
 * ─────────────────────────────────────────────────────────────
 */
import { useEffect, useRef } from "react";

/* Deterministic PRNG (mulberry32) */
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

/* Cheap value noise */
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

const smoothstep = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

interface Smoke {
  x: number; y: number; r: number; a: number; tint: number; phase: number;
}
interface Star {
  x: number; y: number; r: number; a: number; phase: number; speed: number; red: boolean;
}
interface Flare { x: number; y: number; born: number; life: number; size: number }
interface RingLayer { z: number; spin: number; blobs: number; r0: number; seed: number }
interface DeepStar { x: number; y: number; z: number; a: number }

export interface HeroCanvasProps {
  className?: string;
  mode?: "space" | "nebula";
  /** Live scroll progress 0..1, read every animation frame. */
  progressRef?: { current: number };
}

export function HeroCanvas({ className = "", mode = "nebula", progressRef }: HeroCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isSpace = mode === "space";
    const noise = makeNoise2D(1337);
    const rand = mulberry32(isSpace ? 4242 : 90210);

    let w = 0, h = 0, dpr = 1, t = 0, raf = 0;
    let running = true, inView = true;
    let bg: HTMLCanvasElement | null = null;

    let smoke: Smoke[] = [];
    let stars: Star[] = [];
    let flares: Flare[] = [];
    let nextFlare = 2.2;

    // space-mode scene
    let layers: RingLayer[] = [];
    let deepStars: DeepStar[] = [];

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
    const spriteCloud = makeSprite("rgba(178,182,196,0.62)", "rgba(178,182,196,0)");

    const build = () => {
      const rect = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = Math.max(1, Math.round(rect.width));
      h = Math.max(1, Math.round(rect.height));
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);

      bg = document.createElement("canvas");
      bg.width = canvas.width;
      bg.height = canvas.height;
      const bc = bg.getContext("2d");
      if (bc) {
        const g = bc.createRadialGradient(
          bg.width * 0.5, bg.height * 0.45, 0,
          bg.width * 0.5, bg.height * 0.45, Math.max(bg.width, bg.height) * 0.8,
        );
        if (isSpace) {
          // deep black space, whisper of lift at the tunnel mouth
          g.addColorStop(0, "#0a0a0e");
          g.addColorStop(0.5, "#050507");
          g.addColorStop(1, "#000000");
        } else {
          g.addColorStop(0, "#101016");
          g.addColorStop(0.55, "#0a0a0e");
          g.addColorStop(1, "#060608");
        }
        bc.fillStyle = g;
        bc.fillRect(0, 0, bg.width, bg.height);
      }

      if (isSpace) {
        // tunnel ring layers, near → far
        const nl = w < 700 ? 6 : 8;
        layers = [];
        for (let i = 0; i < nl; i++) {
          layers.push({
            z: 0.16 + (i / nl) * 1.85,
            spin: (i % 2 === 0 ? 1 : -1) * (0.05 + rand() * 0.1),
            blobs: w < 700 ? 9 : 12,
            r0: 130 + i * 12,
            seed: Math.floor(rand() * 1e6),
          });
        }
        // 3D starfield
        const ns = w < 700 ? 140 : 240;
        deepStars = [];
        for (let i = 0; i < ns; i++) {
          deepStars.push({
            x: (rand() * 2 - 1) * 1400,
            y: (rand() * 2 - 1) * 1100,
            z: 0.08 + rand() * 2.1,
            a: 0.25 + rand() * 0.7,
          });
        }
        smoke = []; stars = []; flares = [];
        return;
      }

      // nebula mode scene (hero background)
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
      layers = []; deepStars = [];
    };

    /* ── space program: galaxy tunnel → starfield ─────────── */
    const drawSpace = (dt: number, p: number) => {
      if (!ctx || !bg) return;
      const cx = w * 0.5;
      const cy = h * 0.46;
      const focal = Math.min(w, h) * 0.9;

      // camera travel: slow idle drift + scroll flight
      const travel = t * 0.028 + p * 2.6;

      // tunnel cloud rings — rotating, parallax, expanding past the camera
      const tunnelFade = 1 - smoothstep(0.3, 0.58, p);
      if (tunnelFade > 0.003) {
        ctx.globalCompositeOperation = "screen";
        for (const L of layers) {
          const z = ((L.z - travel) % 2.05 + 2.05) % 2.05 + 0.12;
          const scale = 1.25 / z;
          const ringR = L.r0 * scale;
          if (ringR > Math.max(w, h) * 2.4) continue;
          // depth alpha: fade very close + very far
          const depthA = Math.min(1, z * 1.35) * (1 - smoothstep(1.35, 2.1, z));
          const layerA = depthA * tunnelFade;
          if (layerA < 0.01) continue;
          const spin = t * L.spin + p * 2.1 * Math.sign(L.spin);
          const lr = mulberry32(L.seed);
          for (let j = 0; j < L.blobs; j++) {
            const a0 = (j / L.blobs) * Math.PI * 2 + spin;
            const jitter = (lr() - 0.5) * 0.35;
            const bx = cx + Math.cos(a0 + jitter) * ringR;
            const by = cy + Math.sin(a0 + jitter) * ringR * 0.88;
            const size = (150 + lr() * 220) * scale;
            ctx.globalAlpha = layerA * (0.05 + lr() * 0.06);
            ctx.drawImage(spriteCloud, bx - size / 2, by - size / 2, size, size);
          }
        }
      }

      // 3D starfield — perspective flight
      const starSpeed = 0.05 + p * 1.15;
      ctx.globalCompositeOperation = "screen";
      for (const s of deepStars) {
        s.z -= starSpeed * dt;
        if (s.z < 0.06) {
          s.z += 2.1;
          s.x = (rand() * 2 - 1) * 1400;
          s.y = (rand() * 2 - 1) * 1100;
        }
        const k = focal / (s.z * 700);
        const sx = cx + s.x * k;
        const sy = cy + s.y * k;
        if (sx < -30 || sx > w + 30 || sy < -30 || sy > h + 30) continue;
        const tw = 0.7 + 0.3 * Math.sin(t * 1.4 + s.x * 0.02);
        const near = smoothstep(0.9, 0.12, s.z); // brighter as it approaches
        ctx.globalAlpha = Math.min(1, s.a * tw * (0.35 + near * 0.8));
        const r = 0.5 + near * 1.7;
        ctx.fillStyle = "rgba(236,238,248,1)";
        ctx.beginPath();
        ctx.arc(sx, sy, r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = "source-over";
    };

    /* ── nebula program (hero ambience) ───────────────────── */
    const drawNebula = (dt: number) => {
      if (!ctx || !bg) return;
      const cx = w * 0.5;
      const cy = h * 0.44;

      ctx.globalCompositeOperation = "screen";
      for (const p of smoke) {
        const dx = p.x - cx;
        const dy = p.y - cy;
        const dist = Math.sqrt(dx * dx + dy * dy) + 1;
        const swirl = Math.min(26, 2400 / dist);
        const ang = Math.atan2(dy, dx) + Math.PI / 2;
        const nx = noise(p.x * 0.0035, p.y * 0.0035 + t * 0.045);
        const ny = noise(p.x * 0.0035 + 41.2, p.y * 0.0035 + t * 0.045);
        p.x += Math.cos(ang) * swirl * dt + (nx - 0.5) * 26 * dt;
        p.y += Math.sin(ang) * swirl * dt + (ny - 0.5) * 26 * dt;
        const rr = p.r * (1 + 0.08 * Math.sin(t * 0.32 + p.phase));
        const m = rr * 0.65;
        if (p.x < -m) p.x = w + m;
        if (p.x > w + m) p.x = -m;
        if (p.y < -m) p.y = h + m;
        if (p.y > h + m) p.y = -m;
        const sprite = p.tint ? spriteRed : spriteSilver;
        ctx.globalAlpha = Math.max(0, p.a * (0.75 + 0.25 * Math.sin(t * 0.22 + p.phase)));
        ctx.drawImage(sprite, p.x - rr / 2, p.y - rr / 2, rr, rr);
      }

      for (const s of stars) {
        const tw = 0.55 + 0.45 * Math.sin(t * s.speed + s.phase);
        ctx.globalAlpha = s.a * tw;
        ctx.fillStyle = s.red ? "rgba(255,120,128,1)" : "rgba(232,236,246,1)";
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }

      if (t > nextFlare) {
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
        const env = Math.sin(Math.PI * k);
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

    const draw = (dt: number) => {
      if (!ctx || !bg) return;
      t += dt;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.drawImage(bg, 0, 0, w, h);
      const p = progressRef?.current ?? 0;
      if (isSpace) drawSpace(dt, p);
      else drawNebula(dt);
    };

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

    build();
    draw(0);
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
  }, [mode, progressRef]);

  return <canvas ref={canvasRef} aria-hidden className={className} />;
}
