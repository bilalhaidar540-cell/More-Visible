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
---

## 026-12-08b — Task set 22233311 (6/6): hero cosmic → charcoal, preloader name+tagline, logo corners, premium service cards, L→R button fills, right-side nav dot (branch `arena/22233311-more-visible`, parent `cd91adc`)

**Requirement** — six changes on the approved site: (1) hero background only → clean black + deep charcoal gradient with subtle GREY lighting/shadows and minimal edge curves, all scattered stars/particles/flares/space-gold effects removed, strict red/black/white/grey palette (no yellow/gold/orange); (2) loading screen gains brand name "More Visible" (slightly smaller, white, subtle fade-up) below the MV logo and above the unchanged "BOOST YOUR ONLINE PRESENCE" tagline, all three centred; (3) subtle ~10% corner radius on the logo everywhere (navbar, preloader, cinematic pieces, favicons) with artwork, size and placement untouched; (4) large full-width charcoal service cards (label + big heading with one red word + KNOW MORE → | description + 2-col key features), staged staggered reveal, gentle red glow/border + tilt + lift + top accent line on hover, across Home Services, /services, AI and Industries; (5) cursor dot repositioned directly under the arrow's TIP in the site red + left-to-right red hover fill on every button (text recolour, red glow, smooth return, touch unaffected, click effect unchanged); (6) nav active indicator becomes a small red dot to the RIGHT of the active item (desktop, dropdown children, mobile drawer) with slide/fade, never under the text.

**Work done**
- **Hero canvas (`hero-canvas.tsx`)**: `drawNebula` rewritten — charcoal linear gradient (#17181d→#0c0c10→#070709), 2 breathing grey light pools (screen blend), 22 neutral silver smoke wisps (motion KEPT), radial vignette, 2 minimal white ellipse arcs at the outer edges. Star field, flares, gold sprites and the warm gold tints REMOVED (Star/Flare interfaces + spriteGold deleted; space mode kept but de-golded: gold pools/glints → silver/white, warm gold bias removed). Hero z-[1] red atmosphere and every layer order untouched.
- **Preloader**: flex column — MV logo (exact asset, animation) → `mv-pre-name` "More Visible" (clamp 15-19px, semibold, 0.75s fade-up) → `mv-pre-tagline` "Boost Your Online Presence" (uppercase CSS, 0.95s). Namespaced `mv-pre-*` (no clash with `mv-tagline` letter animation). Looping `mv-pre-in` breathing + zoom-out exit + route preloader untouched.
- **Logo corners**: LogoMark `rounded-[4px]`, preloader logo `rounded-[14px]`, cinematic halves get clip-path `round` on their OUTER corners only (seam edges stay square: `inset(0 50% 0 0 round 14px 0 0 14px)` / mirror); favicon.ico 16/32/48 + app/icon.png 512 + app/apple-icon.png 180 regenerated from the exact artwork with ~10% transparent rounded corners. Artwork pixels untouched everywhere.
- **Service cards (`components/ui/service-card.tsx`, NEW)**: `ServiceCard` — wide (2-col: label + big heading with one red word + KNOW MORE → | description + 6 features in 2 cols) and grid (stacked) layouts; framer staged reveal (card → heading +0.12s → desc/features staggered 0.1s, 0.09s index delays); spring tilt ±3.2° gated to fine pointers + no reduced-motion; hover = -6px lift, red-tinted border/glow, 3px red top accent line drawing in, ArrowRight nudge. Existing content only — services/industries/AI data reused verbatim (`serviceTitleHighlights`/`industryHighlights`/`aiHighlights` maps pick each heading's red word; industry solutions titles become the feature columns).
- **Buttons**: `button.tsx` fill layer switched bottom-up → left-to-right (`scaleX(0)` origin-left → `scaleX(100)`), red fill (dark red on red backgrounds via `mv-fill-deep`), white text on hover, red glow shadow, 6px radius kept. All 18 hand-rolled CTAs + header CTA + drawer CTA converted to the shared `.mv-fill` utility (`::before` scaleX fill, `z-index:-1` under `isolation:isolate`, `border-radius:inherit`). Hamburger + theme-toggle get the same circular-safe fill; WhatsApp FAB untouched.
- **Cursor**: dot offset (0, +22px) = directly under the arrow tip, `#E32636` fill + red glow + faint dark ring; ripple/punch byte-unchanged.
- **Nav indicator**: desktop underline span → 6px red dot at the item's right edge (fade + slide, `absolute right-1 top-1/2`), dropdown child links + mobile drawer items get the same right-side dot; active logic (`pathname.startsWith`) unchanged.

**Pitfalls hit** — `var(--brand-red)` is undefined (brand colours live in Tailwind `@theme` as `--color-brand-red`): plain-CSS rules must use literal palette hexes or `var(--color-brand-*)`; `transform-origin: left center` computes to `"0px 50%"` (assert with `parseFloat(...) === 0`, never `.includes("left")`); a regex `"bg-brand-red" in class` also matches `hover:bg-brand-red` (deep-fill marking needs a token match); the drawer map needs its own `active` const; `clip-path: inset(... round ...)` rounds only the outer logo corners without touching the seam.

**Verification** — QA9 `qa/brand-cosmos-check.mjs` **37/37** (re-targeted: preloader texts + centring REQUIRED, warm-gold asserts → gold-free ≈0 warm px, + service-card/nav-dot/fill asserts), QA7 `qa/cinematic-full-check.mjs` **32/32** (preloader text assert), QA8 `qa/header-glass-check.mjs` **28/28**; 0 console errors; `npm run build` clean; `next lint` clean; spot checks `qa9/10-preloader-texts.png` (logo → More Visible → tagline centred), `qa9/12-service-cards.png` (cards + red highlights + 2-col features + right-side nav dot), `qa9/11-hero-cosmic.png`.
---

## 026-12-08c — Complete restructuring: 4 service lines (104 services), Blog, client portfolio/case studies, contact & experience update (branch `arena/22233311-more-visible`, parent `c627f22`)

**Requirement** — full services/portfolio/blog/testimonials/case-studies/contact update: keep only SEO Services, Web Development, Graphic Designing, Basic Video Editing (all old services + AI Solutions page removed); every service category + individual service gets its own URL and page with unique content, FAQs, breadcrumbs and schema; portfolio/case studies/testimonials rebuilt around 4 real clients (Secure Glaze, AyeshTech, ProHandymanNow, Window Price Online) with authentic logos/images from their official websites; Insights → Blog (nav + /blog + 6 full sample posts across SEO/AI/Digital Marketing with featured images, filters); 2 Years of Experience everywhere; contact details = 0308 4365714 / wa.me/923084365714 / morevisible1@gmail.com / Revenue Housing Society, Johar Town, Lahore; nav = Home, About, Services, Portfolio, Industries, Case Studies, Blog, Contact. Design, theme, animations, cursor and functionality preserved.

**Work done**
- **Services architecture** (`data/services/` types + seo + web-development + creative + index): 4 categories → 14 sub-categories (SEO 6, Web Dev 8) → **104 individual services** (SEO 43, Web Dev 38, Graphic 11, Video 12), each with unique description, 4–6 deliverables and 2 FAQs. Routes: `/services` (overview + full index), `/services/[category]`, `/services/[category]/[slug]` (resolves sub-categories AND individual services; generateStaticParams over the whole catalogue). `ServiceDetail` template: overview + includes/services, per-category process, FAQ accordion, related services, CTA; Service + FAQPage + BreadcrumbList JSON-LD on every page. Old routes deleted: /ai-solutions/*, /seo, /performance-marketing, /social-media-marketing, /web-development, /lead-generation, /video-marketing, /content-marketing, /conversion-rate-optimization, /marketing-automation (all 404 now).
- **Clients** — researched the four official sites (fetch_page) + authentic logos/images (image_search → `public/images/clients/*`): Secure Glaze (UK uPVC windows/doors, Trustpilot 104+), AyeshTech (Ayesh Technical Services Dubai — interiors, glass/metal, electrical, IT), ProHandymanNow (Orlando handyman), Window Price Online (UK supply-only uPVC e-commerce, 20+ yrs). **User confirmed: SEO / digital marketing work only** → "Services delivered" lists SEO-side services exclusively; case studies are qualitative (challenge/approach/solution/results + takeaways), NO invented metrics — `stats` hold verifiable business facts only.
- **Portfolio** (`app/portfolio/page.tsx`): four category sections (SEO/Web Dev/Graphic/Video Projects); SEO section = 4 client cards (logo, authentic image, industry, services delivered, description, View Case Study + Visit Website); the other three show honest "Service capability" tiles linking to the service catalogue with an explicit "unconfirmed work is never presented as client projects" note.
- **Case studies** (`data/projects.ts` rewrite): 4 entries with intro/challenge/approach/solution/results/takeaways/related; detail page gains client logo, intro, Key Takeaways and client-website link; "Qualitative case study" notice replaces the demo notice.
- **Testimonials**: 4 approved placeholders ("Client testimonial to be added") with client logos + services — no fabricated quotes; stars render only for verified ratings (currently none).
- **Blog** (`data/blog.ts` rewrite): 6 full articles (~700–1000 words each, H2/H3 subsections, internal links via `[label](href)` parsed by `components/blog/rich-text.tsx`, unique generated featured images in `public/images/blog/`): what-is-seo-complete-guide, local-seo-vs-ecommerce-seo, what-is-ai-seo, geo-vs-aeo, digital-marketing-strategies-2026, seo-vs-paid-advertising. `/blog` = category filters (All/SEO/AI/Digital Marketing, `?category=` deep links) + featured articles + grid.
- **Contact**: site-config email/phone/WhatsApp/address + Johar Town maps embed; footer adds WhatsApp link; all links site-config-driven. **Experience**: "2 Years of experience" (about badge, stats: 2 years / 4 service lines / 100+ services / 24-7 reporting), foundedYear 2024.
- **Nav**: Home, About, Services (4-category dropdown), Portfolio, Industries (7), Case Studies, Blog (category dropdown), Contact. Stale service names scrubbed everywhere (hero ticker, footer marquee, FAQ, industries, careers, team, metadata). Note: "Lead Generation Landing Pages" kept — user-mandated service name.
- **Bug caught in QA**: PageHeader does NOT parse `*asterisk*` highlights (SectionHeading does) — titles like `*growth*` rendered literally; fixed by plain titles + `highlight` prop.

**Verification** — QA10 `qa/structure-check.mjs` **19/19** (29 key routes 200, removed pages 404, four service lines, 2 Years, 4 clients, footer contact incl. WhatsApp, 11/11 service samples + 129 service links, blog filters + 6 posts, case studies + placeholders, portfolio categories), QA7 32/32 (FAB → new WhatsApp number), QA8 28/28 (new 8-item nav), QA9 37/37; 0 console errors; build + lint clean (0 errors); spot checks `qa9/20-services.png`, `qa9/21-blog.png`, `qa9/22-portfolio.png`, `qa9/23-service-page.png`.
