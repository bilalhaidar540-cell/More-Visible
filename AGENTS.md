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

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
