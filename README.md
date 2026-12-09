# More Visible — Digital Marketing Agency Website

> **Boost Your Online Presence.**

A complete, premium digital marketing agency website for **More Visible** — built with Next.js (App Router), TypeScript, Tailwind CSS, Framer Motion, GSAP/ScrollTrigger and Lucide icons. Yellow · Black · White brand identity throughout.

---

## ✨ Highlights

- **30+ fully designed pages** — home, about, services (10 dedicated service pages), AI hub (+ GEO & Conversational AI), case studies (+ 8 detail pages), portfolio, industries (+ 7 detail pages), testimonials, blog (+ 6 articles), contact, careers, legal pages and a custom 404.
- **Signature loading & opening animations** — full-screen MV-logo preloader with progress counter and curtain lift, seamlessly handing off into the homepage hero opening sequence (masked headline reveals, image un-clip, floating analytics cards, marquee band).
- **Professional motion design** — scroll-triggered reveals, staggered entrances, animated counters, draggable auto-advancing case-study slider, hover transitions, interactive FAQ accordion, animated buttons and nav dropdowns. All motion respects `prefers-reduced-motion`.
- **Smooth scrolling** — Lenis, bridged into GSAP ScrollTrigger.
- **Technical SEO** — unique metadata per page, canonical URLs, Open Graph + Twitter cards, `sitemap.xml`, `robots.txt`, Organization / Article / Breadcrumb / ContactPage JSON-LD, semantic HTML.
- **Lead capture** — validated contact form with email delivery through Resend when configured.
- **Centralized configuration** — every business detail, service, testimonial, project, article and menu lives in `/data` so nothing needs to be hunted through components.

## 🚀 Getting Started

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build (compiles + type-checks + prerenders all routes)
npm run start    # serve the production build
npm run lint     # eslint
```

## 🗂 Project Structure

```
app/                        # Next.js App Router — one folder per page
  page.tsx                  # Homepage
  about/                    # About Us
  services/                 # Services overview
  seo/                      # ┐
  performance-marketing/    # │
  ai-solutions/             # │ individual service pages
  social-media-marketing/   # │ (each with its own URL)
  web-development/          # │
  lead-generation/          # │
  video-marketing/          # │
  content-marketing/        # │
  conversion-rate-optimization/
  marketing-automation/     # ┘
  ai-solutions/geo/         # Generative Engine Optimization
  ai-solutions/conversational-ai/
  case-studies/[slug]/      # 8 case-study detail pages
  portfolio/
  industries/[slug]/        # 7 industry detail pages
  testimonials/
  blog/[slug]/              # 6 article pages
  contact/
  careers/
  privacy-policy/
  terms-and-conditions/
  not-found.tsx             # Custom 404
  api/contact/              # Form endpoint (Resend email delivery)
  sitemap.ts  robots.ts  icon.ico / icon.png / apple-icon.png

components/
  layout/     # header, footer, preloader + intro provider, smooth scroll,
              # breadcrumbs, cookie banner, CTA band
  home/       # homepage sections (hero, services, stats, case studies, …)
  services/   # shared service-page sections + template
  animations/ # reveal/stagger primitives, animated counter
  forms/      # contact form with validation
  ui/         # logo, buttons, headings, accordion, marquee, badges, social icons

data/          # ⭐ edit everything here
  site-config.ts   # contact info, socials, stats, SEO defaults, demo notice
  navigation.ts    # header menus, mobile menu, footer columns
  services.ts      # all 10 services (copy, sub-services, process, FAQs)
  projects.ts      # case studies + portfolio (DEMONSTRATION content)
  testimonials.ts  # testimonials (DEMONSTRATION content)
  industries.ts  blog.ts  team.ts  faq.ts  careers.ts  ai-solutions.ts

public/images/   # generated brand visuals
styles/globals.css  # Tailwind 4 theme tokens (brand colors, fonts, utilities)
```

## 🎨 Brand

| Token | Value |
|---|---|
| Primary Red | `#E32636` |
| Dark Red | `#B51224` |
| Accent Red | `#FF3548` |
| Black | `#111111` |
| Dark Background | `#171717` |
| White | `#FFFFFF` |
| Light Background | `#F7F7F7` |
| Secondary Text | `#777777` |

Typography: **Space Grotesk** (display) + **Inter** (body), bundled locally via Fontsource.
Logo: the approved yellow MV monogram with growth arrow + analytics bars (artwork unchanged)
— `components/ui/logo.tsx`, `public/logos/mv-monogram.png` (mark), `public/logos/mv-logo-lockup.*` (horizontal lockup), favicon set in `app/`.
Buttons are rectangular with 6px corners throughout.

**Light / Dark mode:** full site-wide theming via CSS variables (`styles/globals.css`),
toggled from the navbar (Sun/Moon), persisted in `localStorage("mv-theme")`, defaulting to
the system preference on first visit with no flash of the wrong theme.

## 🧪 Customizing

1. **Business info** — edit `data/site-config.ts` (email, phone, address, socials, URL).
2. **Case studies / testimonials / team** — replace the demonstration entries in `data/projects.ts`, `data/testimonials.ts`, `data/team.ts`. Everything shown is clearly labelled as demonstration content.
3. **Contact form delivery** — set `RESEND_API_KEY` and `CONTACT_FROM_EMAIL` as server-side environment variables in your hosting provider. Verify the sender domain in Resend, and use a sender on that domain (for example, `More Visible <enquiries@your-verified-domain.com>`). Enquiries go to the email in `data/site-config.ts`; replies go to the visitor. Restart/redeploy after setting the variables. Without them, the form reports an error and offers the direct email address. The form includes a honeypot, payload limits and best-effort per-instance rate limiting when the proxy supplies an IP. For production, configure a trusted proxy and shared WAF/rate limiter; in-memory limits are not shared across server instances.
4. **Production domain** — set `siteConfig.url` for correct canonical/sitemap URLs.

For local enquiry testing, copy `.env.example` to `.env.local`, configure a real
Resend API key and a sender address on a domain verified in Resend, then restart
the server. Configure the same server-only variables in the hosting environment
and redeploy. Send a real test enquiry and check both the Resend delivery log and
`morevisible1@gmail.com` (including spam). Provider acceptance is not a guarantee
of inbox delivery. Do not commit `.env.local` or share credentials in chat.

## ⚠️ Demonstration Content Notice

Client names, case studies, testimonials, team profiles and results are **demonstration material** for design purposes and must not be presented as verified facts. The website labels them accordingly (demo pills + footer notice) — replace them with real data before launch.

## 📄 License

Private project — all rights reserved.

### Sitemap maintenance

The visible `/sitemap` and `/sitemap.xml` use the same page tree, generated at
build time. Static `page.tsx`, `page.ts`, `page.jsx` and `page.js` routes,
including routes inside route groups, are discovered automatically on the next
build and deployment. Existing service, industry, case-study and blog detail
pages are generated from their content data. When adding a **new dynamic route
family**, register its concrete URLs in `lib/site-tree.ts` (and provide its
Next.js route/parameters); arbitrary dynamic parameters cannot be inferred from
folder names. Rebuild and deploy after adding pages or changing content.
