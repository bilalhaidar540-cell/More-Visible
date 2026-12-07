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
- Brand colors: #FFC400 / #E5A900 / #171717 / #F7F7F7 — use Tailwind tokens (`brand-yellow`, `brand-gold`, `brand-ink`, `brand-mist`).
- Motion: use `components/animations/reveal.tsx` primitives; always respect `prefers-reduced-motion`.
- `cacheComponents` is enabled: no `new Date()`, `Math.random()` or route segment `dynamic` config in prerendered output. Resolve unstable values client-side (see `useCurrentYear` in footer).
- Demonstration content (case studies, testimonials, team, stats) must stay labelled via `DemoPill` until replaced with real data.
