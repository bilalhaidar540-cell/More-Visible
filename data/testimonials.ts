/**
 * Testimonials — SAMPLE testimonial copy, clearly labeled as such on
 * the website until verified client feedback is collected.
 *
 * IMPORTANT: these quotes are illustrative sample copy only. They are
 * NOT attributed to real people or companies, carry no names, logos or
 * identities, and must never be presented as verified reviews. Replace
 * each entry verbatim with genuine client feedback as it is received.
 */

export interface Testimonial {
  id: string;
  quote: string;
  /** Service line the sample feedback relates to. */
  service: string;
  /** Generic role descriptor — never a real name or company. */
  role: string;
}

/** Shown wherever testimonials appear. */
export const testimonialNotice =
  "The quotes below are clearly labeled sample testimonial copy, shown while we collect verified client feedback. They are not attributed to real people or companies.";

export const testimonials: Testimonial[] = [
  {
    id: "t-seo",
    quote:
      "We finally understand what our marketing budget is doing. The monthly reporting is clear, communication is consistent, and our organic visibility has improved steadily since the engagement began.",
    service: "SEO Services",
    role: "Sample feedback · Marketing Manager, home improvement sector",
  },
  {
    id: "t-web",
    quote:
      "The new website is fast, easy for our team to update, and the launch process ran smoothly from scoping to handover. Requests were handled quickly and explained in plain language throughout.",
    service: "Web Development",
    role: "Sample feedback · Operations Director, professional services",
  },
  {
    id: "t-design",
    quote:
      "The brand identity work gave us a consistent look across every channel. Deliverables arrived in every format we needed, and the revision rounds were focused and efficient.",
    service: "Graphic Designing",
    role: "Sample feedback · Founder, consumer retail brand",
  },
  {
    id: "t-video",
    quote:
      "Our social content finally looks consistent. Edits come back clean and on schedule, captions are accurate, and feedback is incorporated without fuss.",
    service: "Video Editing",
    role: "Sample feedback · Content Lead, education company",
  },
  {
    id: "t-local",
    quote:
      "Managing our Google Business Profile through More Visible made the business noticeably easier to find in our service area. The reports are honest — including what still needs work, which we appreciate.",
    service: "Local SEO",
    role: "Sample feedback · Owner, local home services company",
  },
  {
    id: "t-strategy",
    quote:
      "What stands out most is the communication: clear priorities, no jargon, and progress we can actually act on each week. It genuinely feels like an extension of our own team.",
    service: "Strategy & Reporting",
    role: "Sample feedback · Managing Director, B2B services",
  },
];
