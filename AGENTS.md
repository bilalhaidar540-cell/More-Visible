# More Visible — Agent / Contributor Guide

## Stack
Next.js 16 (App Router, Turbopack, cacheComponents), React 19, TypeScript (strict),
Tailwind CSS v4 (tokens in styles/globals.css), Framer Motion, GSAP + ScrollTrigger, Lenis.

## Commands
- `npm run dev` — dev server
- `npm run build` — production build + type-check + prerender (must pass before shipping)
- `npm run lint` — eslint (must be clean)

## Conventions
- One folder + page.tsx per route; page-specific sections live in `components/home` or `components/services`.
- All editable content (business info, services, projects, testimonials, blog, nav) lives in `data/` — never hard-code it in components.
- Brand colors: #E32636 / #B51224 / #FF3548 / #111111 / #171717 / #FFFFFF / #F7F7F7 / #777777 — use Tailwind tokens (`brand-red`, `brand-red-dark`, `brand-red-accent`) and theme-flipping semantic tokens (`bg-bg`, `bg-surface`, `bg-card`, `text-fg`, `text-muted`, `border-line`); never hard-code yellow.
- The approved MV monogram artwork (silver M + red V arrow on black — `components/ui/logo.tsx`, `public/logos/mv-monogram.png`) is used unchanged; theme colors apply to the interface, not the logo.
- Buttons/inputs/interactive cards use `rounded-[6px]` (rectangular standard) — no pill buttons.
- Light/Dark theming: components must use the semantic tokens above so both themes stay professional; the toggle lives in the navbar (`components/ui/theme-toggle.tsx`).
- Motion: use `components/animations/reveal.tsx` primitives; always respect `prefers-reduced-motion`.
- Exception — the site header (`components/layout/header.tsx`) is a permanent dark glassmorphism bar in BOTH themes (white nav text, red accents, `on-dark` theme toggle) — keep the glass dark; its dropdown panels keep the semantic tokens. The mobile drawer keeps its dark ink background.
- Exception — the homepage cinematic experience (`components/home/cinematic-intro.tsx`, `components/home/hero.tsx` + `components/effects/hero-canvas.tsx`) is an intentional dark stage in BOTH themes (scroll-scrubbed galaxy tunnel → logo assembly → tagline → dark hero with nebula canvas); use white-based colours there, not the semantic tokens. The preloader (`components/layout/preloader.tsx`) builds the MV monogram from stroke-by-stroke M/V line construction on every load.
- `cacheComponents` is enabled: no `new Date()`, `Math.random()` or route segment `dynamic` config in prerendered output. Resolve unstable values client-side (see `useCurrentYear` in footer).
- Demonstration content (case studies, testimonials, team, stats) must stay labelled via `DemoPill` until replaced with real data.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
