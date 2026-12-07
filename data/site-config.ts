/**
 * ─────────────────────────────────────────────────────────────
 *  MORE VISIBLE — central site configuration
 *  Replace the placeholder business details below with your
 *  real information. Nothing else needs to change: every page,
 *  component, sitemap and schema reads from this file.
 * ─────────────────────────────────────────────────────────────
 */

export const siteConfig = {
  /** Brand */
  name: "More Visible",
  legalName: "More Visible Digital Marketing",
  tagline: "Boost Your Online Presence",
  description:
    "More Visible is an international digital marketing agency from Pakistan, delivering SEO, performance marketing, social media, web development, AI-powered marketing, lead generation and video marketing for ambitious brands worldwide.",

  /** URLs — set this to your production domain before launch */
  url: "https://www.morevisible.com",

  /** Contact — PLACEHOLDERS, edit freely */
  email: "hello@morevisible.com",
  phone: "+92 300 1234567",
  phoneDisplay: "+92 300 123 4567",
  whatsapp: "https://wa.me/923001234567",
  address: {
    line1: "Office 12, Grand Square",
    line2: "Main Boulevard, Gulberg III",
    city: "Lahore",
    region: "Punjab",
    postalCode: "54660",
    country: "Pakistan",
    countryCode: "PK",
    mapsUrl: "https://maps.google.com/?q=Gulberg+III+Lahore",
  },
  hours: "Mon – Fri, 9:00 AM – 6:00 PM (PKT)",

  /** Social profiles — PLACEHOLDERS, edit freely */
  socials: {
    linkedin: "https://www.linkedin.com/company/morevisible",
    x: "https://x.com/morevisible",
    facebook: "https://www.facebook.com/morevisible",
    instagram: "https://www.instagram.com/morevisible",
    youtube: "https://www.youtube.com/@morevisible",
  },

  /** Global demonstration notice — shown wherever demo content appears */
  demoNotice:
    "Client names, case studies, testimonials, team profiles and results shown on this website are demonstration content for design purposes. Replace them with real data in the /data configuration files.",

  /** Homepage animated counters (demonstration figures) */
  stats: [
    { value: 10, suffix: "+", label: "Years of combined experience", detail: "Across SEO, paid media, creative and AI" },
    { value: 250, suffix: "+", label: "Projects delivered", detail: "Websites, campaigns and growth programs" },
    { value: 95, suffix: "%", label: "Client retention", detail: "Long-term partnerships over one-off projects" },
    { value: 24, suffix: "/7", label: "Reporting access", detail: "Live dashboards and transparent metrics" },
  ] as const,

  /** Default SEO */
  defaultTitle: "More Visible — Digital Marketing Agency | Boost Your Online Presence",
  defaultDescription:
    "More Visible is a full-service digital marketing agency helping brands worldwide grow with SEO, performance marketing, social media, web development, AI marketing, lead generation and video marketing.",

  /** Founded year (demonstration) */
  foundedYear: 2016,

  /** Form demo mode — when false, the contact form clearly states
   *  that no message is transmitted until a backend is configured. */
  formDemoMode: true,
} as const;

export type SiteConfig = typeof siteConfig;
