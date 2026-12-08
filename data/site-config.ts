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
    "More Visible is a digital agency with 2 years of experience delivering SEO services, web development, graphic designing and basic video editing for ambitious brands worldwide.",

  /** URLs — set this to your production domain before launch */
  url: "https://www.morevisible.com",

  /** Contact — PLACEHOLDERS, edit freely */
  email: "morevisible1@gmail.com",
  phone: "+923084365714",
  phoneDisplay: "0308 4365714",
  whatsapp: "https://wa.me/923084365714",
  address: {
    line1: "Revenue Housing Society",
    line2: "Johar Town",
    city: "Lahore",
    region: "Punjab",
    postalCode: "54600",
    country: "Pakistan",
    countryCode: "PK",
    mapsUrl: "https://maps.google.com/?q=Revenue+Housing+Society+Johar+Town+Lahore",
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
    "Testimonials are clearly labeled sample copy pending verifiable client feedback. Case studies describe confirmed work qualitatively without invented performance figures.",

  /** Homepage animated counters (demonstration figures) */
  stats: [
    { value: 2, suffix: "", label: "Years of experience", detail: "Digital marketing, SEO, web development, graphic design & video editing" },
    { value: 4, suffix: "", label: "Core service lines", detail: "SEO, web development, graphic designing and video editing" },
    { value: 100, suffix: "+", label: "Specialist services", detail: "Across our four service categories" },
    { value: 24, suffix: "/7", label: "Reporting access", detail: "Live dashboards and transparent metrics" },
  ] as const,

  /** Default SEO */
  defaultTitle: "More Visible — SEO, Web Development, Graphic Design & Video Editing",
  defaultDescription:
    "More Visible is a digital agency with 2 years of experience in SEO services, web development, graphic designing and basic video editing — helping brands worldwide get more visible.",

  /** Founded year (demonstration) */
  foundedYear: 2024,

  /** Form demo mode — when false, the contact form clearly states
   *  that no message is transmitted until a backend is configured. */
  formDemoMode: true,
} as const;

export type SiteConfig = typeof siteConfig;
