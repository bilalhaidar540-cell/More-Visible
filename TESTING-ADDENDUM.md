# Testing Addendum — Red Theme & Animation Overhaul (2026-12-07)

Supersedes the visual assertions in `TESTING-REPORT.md` for theme colors, buttons,
and the homepage intro. Structural claims (routes, links, forms, schema, a11y) from
the baseline report remain valid.

## Scope of retest
Full retheme to red (#E32636 / #B51224 / #FF3548) + black/white, light/dark mode,
6px rectangular controls, scroll-driven MV logo intro, new hero imagery.

## Automated results (`qa/theme-intro-check.mjs`, `qa/probe.mjs`, prod server)
- Intro track present (2880px desktop); stage-1 dark overlay visible at rest
- Logo reveal scrolls in (faint → prominent → wordmark + tagline → settle);
  hero reveal triggers at 52% scroll progress and never replays
- Header appears after intro; hidden behind the intro stage by design
- Theme toggle → dark: class + localStorage set; survives reload
- 14 routes × light/dark: all 200 with exactly one h1 (304s = cache hits, OK)
- Mobile 390×844: intro stage, hero, burger drawer all functional
- 0 pill-shaped buttons rendered on the homepage (DOM-measured)
- 0 yellow UI colors in computed styles (logo artwork exempt by spec)
- Computed-style probes: `bg-card/92` header tracks theme vars in both modes
- Console/page errors: none, except two 404s caused by invented test slugs
  (real slugs `/case-studies/urbanbasket-grocery`, `/blog/seo-fundamentals` = 200)

## Visual review (qa2/ screenshots, both themes × desktop/mobile)
Hero (light/dark), services (light/dark), case studies, blog, contact, mobile hero,
mobile drawer, intro stages 1–4 — reviewed and signed off.

## Bugs found & fixed during this round
1. `bg-fg/[0-9]+` literal class from a bad regex replacement (9 spots) → semantic classes
2. 18 files with unclosed `<section>` tags from the dark-band converter regex → repaired
3. Hero lint error `react-hooks/set-state-in-effect` → rAF-deferred state write
4. `header.tsx` `bg-white/92` rendered white in dark mode → `bg-card/92` (probe-verified)
5. `.ha-bar`/`.ha-grow` inline sizes beat wait-state CSS → CSS-var sizing (`--h`/`--w`)
6. Cookie banner 22px pill buttons → 6px

## Manual verification notes
- Reduced-motion: intro elements rest hidden, hero body visible immediately (CSS)
- No-JS: `html:not(.js)` shows all content including hero
- Demo content: DemoPill + footer + listing-page notices unchanged
# Testing Addendum — Premium Preloader, Hero Entrance & Custom Cursor (2026-12-07)

Second addendum: animated logo preloader, homepage entrance animation and
interactive cursor effects. Structure/conventions from the earlier reports
remain valid.

## Scope
1. Animated logo preloader (exact approved MV lockup, staged reveal, progress
   line + counter, fade-out handoff, hard-cap fallback)
2. Homepage entrance animation continuity (hero text-reveal + staggered
   paragraph/CTAs + ambient drift)
3. Custom cursor (red dot + eased follower ring, hover states, magnetic lean
   on `[data-magnetic]`, click ripple, touch tap feedback)
4. Light/dark + reduced-motion + mobile compatibility

## Automated results (`qa/preloader-cursor-check.mjs`, prod server) — 17/17 PASS
- Fresh session: preloader plays; mark/name/tagline/progress-line/counter all
  render; fades out (no endless loader); hands off to the intro stage
- Repeat session: preloader skipped (instant navigation)
- Cursor: mounts on fine pointers, follows with easing, ring expands on
  interactive hover, magnetic lean active on CTAs/cards, click ripple spawns
- Touch: custom cursor disabled; tap ripple feedback works
- Reduced motion: no preloader, no custom cursor, content fully visible
- Tablet + mobile preloader renders correctly
- Console/page errors: NONE

## Visual verification (qa3/ screencast frames — real compositor frames)
- `choreo-b-name.png` / `choreo-c-full.png`: full approved lockup on the dark
  cinematic stage, tagline, red progress line, counter — premium and on-brand
- `cursor-hover-cta.png`: ring + dot on the hero CTA, magnetic lean visible
- `entrance-final.png`, `mobile-preloader.png`, `reduced-hero.png` reviewed

## Bugs found & fixed during this round
1. Preloader exit cut the choreography short on fast fonts.ready — minimum
   choreography duration (2.35s) + hard cap (2.6s→exit) added
2. `finishAt` timer math double-counted the start offset — corrected
3. Pointer detection failed where `hover/pointer` media is absent (headless,
   some embedded browsers) — `maxTouchPoints === 0` fallback added
4. React hydration #418 (text + structure) under prefers-reduced-motion:
   framer's `useReducedMotion` is not hydration-safe. All `initial={reduced ?
   false : …}` / `variants={reduced ? undefined : …}` branches replaced with
   constant values (16 files); `MaskedLines` animate + `Counter` text made
   constant; reduced-motion now handled by framer's own snap-to-end behaviour
   (zero motion, instant appearance) — server and client now render identical
   markup in every media configuration
5. Intro track removal on repeat visits raced first paint — skip/repeat
   resolution moved to a pre-paint (iso) layout effect → no layout shift
6. Cookie banner overlapped the cinematic intro stage — hidden while
   `data-intro-stage="overlay"`
7. Ambient lockup layer showed a faint box edge — radial mask applied

## Manual verification notes
- Preloader → intro stage → hero reveal is one continuous dark-to-light flow
- Custom cursor never blocks clicks/selection/forms (`pointer-events: none`);
  native cursor returns on text fields
- Magnetic lean capped at 9px — layout never shifts (transform only)
- Both themes: red cursor accents remain visible and on-brand

---

## Addendum — Cinematic hero experience (nebula canvas + reveal + scroll indicator)

Behaviour reference: canvasdigital.net hero (behaviour only — original code, visuals and branding).

- `components/effects/hero-canvas.tsx` — original animated nebula engine: vortex-advected smoke
  sprites (silver + red-tinted), twinkling starfield, occasional four-point sparkle flares,
  pre-rendered dark backdrop. Deterministic seeded layout; DPR-aware; pauses off-screen/hidden
  tab; `prefers-reduced-motion` → single static frame.
- `components/home/hero.tsx` — hero is a dark cinematic stage in both themes; intro overlay now a
  translucent scrim so the logo emerges from the nebula; GSAP reveal upgraded (logo zoom 0.42→1,
  blur 10→0, red glow burst); hero content crossfades in at the hand-off (GSAP veil, sync'd with
  the stage fade — never replays on scroll-back); pill scroll indicator (fixed, intersection-faded,
  animated dot, click = smooth one-viewport scroll, free scrolling preserved — no pinning).
- QA `qa/cinematic-hero-check.mjs` — **23/23 PASS, 0 console errors** (prod build): canvas alive +
  scene depth, intro veils content, mid-reveal zoom + glow, hand-off crossfade complete, no replay
  on scroll-back, pill geometry/animation/click, dark hero in light+dark themes, reduced motion
  static + instant hero, mobile layout.

---

## Cinematic Homepage Experience (v2) + MV Formation Preloader

Rebuild of the homepage top-of-page experience to the full creative brief (galaxy tunnel scroll
journey + logo assembly + letter-reveal tagline + red marquee band), plus the MV letter-formation
loading screen. All previous sections, header, footer, controls and pages unchanged.

**Preloader (task 0 — every load/refresh):** pure black stage → glowing geometric strokes draw the
**M** stroke-by-stroke (silver) → **V** (brand red) → construction lines dissolve into the exact
approved `mv-monogram.png` artwork with scale-up + red bloom settle → minimal 2px loader line
underneath (**no fake percentage anywhere**) → fade out when ready. Plays on every initial load and
refresh (session skip removed per brief); ~2.4s choreography, auto-finishes even if `fonts.ready`
never settles (MAX_MS 2700 + exit), never stuck; skipped entirely under reduced motion.

**Cinematic scroll (stages 1–7, `components/home/cinematic-intro.tsx`):** 4-viewport scroll track,
free scrolling, no pinning. GSAP ScrollTrigger `scrub: 0.6` timeline (padded to 1.0 for exact
position mapping) drives:
1. full-screen grayscale smoky galaxy **tunnel** (cloud-ring layers + 3D stars, subtle continuous
   rotation — canvas `"space"` mode of `hero-canvas.tsx`);
2. scroll-driven **3D flight** — camera travel + starfield parallax bound to actual scroll progress;
3. tunnel dissolves into a wide dark **starfield** (tunnelFade smoothstep 0.3→0.58);
4. **logo assembly** — two clipped halves of the exact approved artwork fly in with rotation and
   settle into the real MV monogram (exact artwork, `mix-blend-mode: screen` melts its dark square
   into the stage), then a slight scale-up + glow settle;
5. tagline **"BOOST YOUR ONLINE PRESENCE"** reveals letter-by-letter (uppercase, "Online Presence"
   highlighted in brand red per palette rules);
6. full-width **brand-red marquee band** with oversized outlined transparent typography (DIGITAL ·
   CREATIVE · STRATEGY · GROWTH · ABOUT · RESULTS · MARKETING · VISIBLE), seamless right-to-left;
7. normal flow into the existing hero + all existing homepage content (unchanged).

**Preserved:** header/nav, hero content (headline, CTAs, chips, cards, ticker), WhatsApp FAB, theme
toggle, cursor, cookie banner, all sections/pages/URLs. No scroll-jacking. Reduced motion: preloader
skipped, track collapsed, logo + tagline static and visible. The brief's "yellow" accents were
implemented in brand red (see palette decision) — swap is trivial if requested.

**QA `qa/cinematic-full-check.mjs` (qa7/) — 37/37 PASS, 0 console errors** (prod build): preloader
6-stroke M+V construction (frozen-frame CSS determinism at 0.75s/1.6s/2.3s), red V strokes, exact
monogram artwork, no %, minimal loader, auto-unmount + replay on reload; tunnel alive + deep black,
scroll drives the zoom flight, halves mid-flight then locked, exact artwork sources, letter-by-letter
in progress then complete with red highlights, pill fade 0.98→0.00, red band + outlined mega-type +
seamless marquee + no horizontal overflow, hero content + ticker + FAB + toggle intact, hero entrance
fires on scroll-into-view, nav works, inner pages unaffected, reduced-motion states, mobile layout.
Screenshots qa7/00a-07.

---

## Homepage refinement: marquee band + scroll indicator removed

Per request, two elements removed from the homepage (nothing else touched):

1. **Red moving marquee band** — deleted `components/home/marquee-band.tsx` (full-width red section,
   outlined mega-type, diamond separators, moving text) and its `mv-outline` CSS. The shared
   `Marquee` component and `animate-marquee` CSS remain — the hero services ticker still uses them
   and was verified still animating.
2. **Mouse scroll indicator** — removed the pill (white ring + travelling dot, "Scroll down to
   explore") from the cinematic stage, its fade logic in the scroll timeline, `pillRef`, and the
   `mv-scroll-dot` keyframes.

Cleanup: intro stage now connects directly to the hero with **zero gap** (verified numerically);
header, nav, theme toggle, hamburger, hero content, preloader, cinematic tunnel/logo/tagline,
WhatsApp button, cookie banner and all pages untouched.

**QA `qa/cinematic-full-check.mjs` (updated) — 37/37 PASS, 0 console errors**: full previous suite
re-run (preloader construction, tunnel flight, logo assembly, tagline reveal, RM, mobile) with new
assertions — band absent, indicator absent, zero hero gap, hero ticker marquee still running, hero
content + nav + FAB + toggle intact, routes /about /services /contact /blog /case-studies /portfolio
/industries /ai-solutions all 200, dark theme spot-checked (`qa7/06-hero-after-intro.png`,
`qa7/08-dark-home-top.png`).

---

## Header update: stacked brand, glassmorphism, location chip removed

Header-only changes (homepage, sections, footer and all other functionality untouched):

1. **Brand block** — only the exact MV monogram remains (artwork unchanged, `LogoMark`, 1:1 box);
   the "More Visible" name moved from beside the logo to a small (11px) line centred directly
   beneath it. The "BOOST YOUR ONLINE PRESENCE" tagline was removed from the header (it remains in
   the footer lockup and hero, untouched). Mobile drawer brand matches.
2. **Location chip removed** — "Pakistan · Serving Worldwide" text and its red pinging dot deleted
   from the nav bar entirely (not replaced).
3. **Dark glassmorphism** — constant `bg-[#111111]/60` + `backdrop-blur-xl` (24px) + subtle
   `ring-1 ring-inset ring-white/10`, identical while scrolling and identical in both themes;
   content behind stays slightly visible through the glass. Nav links white (red active underline),
   CTA stays `bg-brand-red`, theme toggle uses the `on-dark` variant. Red/black/white branding
   maintained.
4. **Preserved** — all 7 nav items + dropdowns + focus behaviour, Get a Free Consultation →
   /contact, dark/light toggle (functionality + persistence), hamburger + drawer (all links, CTA,
   contact info, close morph), scroll progress line, entrance animations, spacing/alignment
   (logo far left, CTA + toggle right, nav horizontally aligned).

**QA `qa/header-glass-check.mjs` (qa8/) — 28/28 PASS, 0 console errors**: exact artwork + no
distortion, name under logo + centred + 11px, tagline gone from header but kept in footer, location
chip + dot gone, glass alpha 0.6 + blur 24px + subtle border, identical while scrolled and across
themes, all 7 nav items + CTA + toggle, nav click → /services, theme toggle switches, layout
balance 1440/768/390, no overflow, burger + drawer with stacked brand, cinematic intro + hero + FAB
+ footer intact, tunnel canvas alive. Screenshots qa8/00-05. (Note: headless-shell occasionally
starves hydration ~20-40s under software GL — QA waits are hydration-safe with fallbacks; preloader
unmount verified at ~2.5-3s on cold, warm and client-nav-then-reload sequences.)

## 2026-12-08 — QA9: logo-growth animation, browser branding, cosmic backgrounds (27/27)

New suite `qa/brand-cosmos-check.mjs` (headless Chromium @sparticuz, :3200 prod build; artifacts in `qa9/`):
`00a-swoosh-drawing.png` (frozen 0.62s), `00b-m-v-bars.png` (1.55s), `00c-resolved-logo.png` (2.45s),
`01-space-cosmos.png` (space mode), `02-hero-nebula.png` (hero smoke mode).

1. **Logo-growth preloader (replaces the old stroke-construction loader):** animation built from the
   logo's own parts (swoosh orbit, silver M, red V + arrowhead = growth indicator, 3 analytics bars,
   spark) — frozen-stage checks prove stage order (swoosh first at 0.62s; M/V/bars mid-build at 1.55s),
   no fake percentage, exact MV artwork resolve at 2.45s + minimal loader line, auto-finish < 3.05s,
   replay on reload. Runtime 2.65–3.05s, every load, reduced-motion skips.
2. **Browser branding = MV only:** `document.title === "MV"` on /, /about, /services, /contact
   (Next quirk: `title.template` only applies BETWEEN segments, so the homepage shares the root
   segment's resolution — its title is set explicitly); favicon.ico (16/32/48 from the exact monogram)
   serves 200; `applicationName` + `appleWebApp.title` = "MV". Social/OG titles intentionally kept
   (share cards ≠ browser tab).
3. **Cosmic backgrounds (additive — smoke + tunnel + scroll preserved):** galaxy sprite clusters,
   nebula wisps, warm-gold + red light pools and gold star glints with per-layer scroll parallax in
   both the intro's "space" mode and the hero's "nebula" smoke mode. Verified: frame delta > 0.5
   (alive), mean luma 30/17 (dark, non-distracting), corner atmosphere luma > 16 (galaxies at edges),
   warm-gold pixels present natively in both modes (subtle — gold is light-only, UI stays red/black/white),
   parallax scene shift 8.5px when scrubbing scroll.
4. **Regressions green (QA7 31/31 re-run):** preloader contract, cinematic track (halves flight, exact
   artwork, letter reveal, tagline), band/pill removals, hero + ticker + FAB + header nav, inner pages,
   reduced motion, mobile.

Sweep-bar gotcha (fixed here): an 18deg-rotated bar parked with `-translate-x-full` still leaks into the
clip box (rotation widens the bounding box ~120px past its own width) — the bar must be parked at
`translate(-230%, -12%) rotate(18deg)` and exit to `120vw`. Group `mix-blend-mode: screen` on `.cl-wrap`
was required because GSAP's parent transform isolates the artwork pieces' own blending (the baked dark
square of the raster logo otherwise shows as a dark card over the smoke).

QA7 preloader section was genericized (structure assertions were tied to the replaced construction
loader). Fix "flakes" note: QA7's preloader wait can occasionally race hydration in headless — re-run once.

## 026-12-08 — QA9/7/8 re-verified: minimal looping logo preloader, cursor dot, navbar logo-only (QA9 32/32, QA7 31/31, QA8 28/28)

Task: simplify the loading animation, make the preloader global + looping, one dot under the
native cursor, and strip "More Visible" from the navbar.

1. **Preloader (rewritten `components/layout/preloader.tsx` + CSS):** now shows ONLY the exact
   `/logos/mv-monogram.png` — smooth reveal (0.55s) then a gentle breathing loop (`mv-pre-breathe`,
   infinite) that repeats until the page is ready. No text, particles, glows or decorative layers.
   Global: direct URL visits (until `window load`, 5s hard cap) AND internal navigation (shown at
   link click / back-forward, hidden when the route commits) with a 550ms minimum show so fast
   transitions never flash; same-URL clicks never trigger it; hash-only popstates re-hide at 450ms;
   3s nav safety cap. `useIntro` contract kept. Reduced-motion: skipped (CSS `display:none` from
   first paint + JS unmount).
2. **Cursor effect (`components/effects/custom-cursor.tsx`):** the native arrow cursor is restored
   (removed `cursor: none`), one small gold dot (8px, gold gradient + thin dark ring = the site's
   yellow/black/white accent treatment) tracks the pointer 1:1 beneath the arrow (offset +5,+24px,
   rAF-coalesced — no delay). The trailing ring is gone. **Click ripple (`spawnRipple` + `.mv-ripple`)
   kept byte-identical**; the click punch now flashes the dot. [data-magnetic] lean preserved.
   Touch/RM branches unchanged.
3. **Navbar:** `HeaderBrand` = LogoMark only (top bar + mobile drawer) — "More Visible" text removed,
   logo keeps its h-10 size and placement. QA8 verifies logo-only + drawer + all glass/nav checks.

QA updates: QA9 preloader section re-targeted (logo-only structure, loop iteration, nav coverage,
no-flash on same-URL), new cursor section (dot position/tracking, native cursor, gold tint, ripple),
header regression = navLogoOnly. QA7 preloader asserts re-targeted (space-stage luma threshold
30→33 for the intended warm gold accents). QA8 brand asserts inverted + drawer selector fixed
(`nav[aria-label="Mobile navigation"]`'s `div.fixed` root — the first `div.fixed` in the document
is the cookie banner).
