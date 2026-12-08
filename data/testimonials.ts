/**
 * Client testimonials.
 * Approved placeholders only — genuine, verifiable client feedback
 * about More Visible is not yet available, and fabricated quotes are
 * never acceptable. Replace `quote` with real client words as they
 * are collected; keep attribution exactly as the client provides it.
 */

export interface Testimonial {
  id: string;
  quote: string;
  name: string;
  role: string;
  company: string;
  rating: number | null;
  service: string;
  logo?: string;
}

export const testimonials: Testimonial[] = [
  {
    id: "t-secure-glaze",
    quote: "Client testimonial to be added.",
    name: "Secure Glaze",
    role: "UK Home Improvements",
    company: "Secure Glaze",
    rating: null,
    service: "SEO Strategy & Content Optimization",
    logo: "/images/clients/secure-glaze/logo.jpg",
  },
  {
    id: "t-ayeshtech",
    quote: "Client testimonial to be added.",
    name: "AyeshTech",
    role: "Ayesh Technical Services, Dubai",
    company: "AyeshTech",
    rating: null,
    service: "Local & Technical SEO",
    logo: "/images/clients/ayeshtech/logo.png",
  },
  {
    id: "t-prohandymannow",
    quote: "Client testimonial to be added.",
    name: "ProHandymanNow",
    role: "Orlando Handyman Services",
    company: "ProHandymanNow",
    rating: null,
    service: "Local SEO & Google Business Profile",
    logo: "/images/clients/prohandymannow/logo.png",
  },
  {
    id: "t-window-price-online",
    quote: "Client testimonial to be added.",
    name: "Window Price Online",
    role: "Supply-Only uPVC Windows & Doors, UK",
    company: "Window Price Online",
    rating: null,
    service: "E-commerce SEO & Content Strategy",
    logo: "/images/clients/window-price-online/logo.png",
  },
];
