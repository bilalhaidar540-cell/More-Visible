/**
 * Testimonials — DEMONSTRATION content.
 * These quotes are illustrative examples for layout purposes only and
 * must not be presented as verified client statements. Replace them
 * with real testimonials in this file.
 */

export interface Testimonial {
  id: string;
  quote: string;
  name: string;
  role: string;
  company: string;
  rating: number;
  service: string;
}

export const testimonials: Testimonial[] = [
  {
    id: "t1",
    quote:
      "More Visible rebuilt our entire search presence from the ground up. Within months our qualified enquiries doubled, and for the first time we could see exactly which channels were driving revenue.",
    name: "James Whitfield",
    role: "Marketing Director",
    company: "Northbay Home Group",
    rating: 5,
    service: "SEO & Content",
  },
  {
    id: "t2",
    quote:
      "Their performance team treats our budget like their own. Cost per lead dropped steadily while lead quality went up — and the reporting finally speaks our CFO's language.",
    name: "Priya Nair",
    role: "Head of Growth",
    company: "FinBridge Consulting",
    rating: 5,
    service: "Performance Marketing",
  },
  {
    id: "t3",
    quote:
      "The new website is fast, beautiful and genuinely converts. More Visible understood our buyers better than we did, and the launch was the smoothest we've experienced.",
    name: "Tobias Lindgren",
    role: "CEO",
    company: "Vantage Industrial Supply",
    rating: 5,
    service: "Web Development",
  },
  {
    id: "t4",
    quote:
      "From social strategy to creative production, the team delivers consistently. Our engagement tripled and, more importantly, social started feeding our sales pipeline.",
    name: "Amelia Foster",
    role: "Brand Manager",
    company: "Casa Verde Hospitality",
    rating: 5,
    service: "Social Media Marketing",
  },
  {
    id: "t5",
    quote:
      "We went from scattered campaigns to one predictable lead engine. The automation and nurturing work alone paid for the engagement within the first quarter.",
    name: "Hassan Ali",
    role: "Sales Director",
    company: "Medora Clinics",
    rating: 5,
    service: "Lead Generation",
  },
  {
    id: "t6",
    quote:
      "Their AI and GEO work put us ahead of competitors in AI search results. Practical, transparent and refreshingly free of hype — exactly what we needed.",
    name: "Rachel Owens",
    role: "COO",
    company: "Lumina SaaS",
    rating: 5,
    service: "AI Solutions",
  },
];
