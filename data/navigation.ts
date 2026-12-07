/**
 * Navigation data — header menus, mobile menu and footer columns.
 * Every href below points at a real page in the app router.
 */

export interface NavLink {
  label: string;
  href: string;
  description?: string;
}

export interface NavItem extends NavLink {
  children?: NavLink[];
}

export const mainNav: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "Services",
    href: "/services",
    children: [
      {
        label: "SEO Services",
        href: "/seo",
        description: "Technical, on-page, off-page and local SEO that compounds.",
      },
      {
        label: "Performance Marketing",
        href: "/performance-marketing",
        description: "Google Ads, Meta Ads and PPC managed for profitable return.",
      },
      {
        label: "Social Media Marketing",
        href: "/social-media-marketing",
        description: "Strategy, content, community and paid social that convert.",
      },
      {
        label: "Web Development",
        href: "/web-development",
        description: "Fast, SEO-friendly websites engineered around conversions.",
      },
      {
        label: "Lead Generation",
        href: "/lead-generation",
        description: "Full-funnel demand programs that fill your sales pipeline.",
      },
      {
        label: "Video Marketing",
        href: "/video-marketing",
        description: "Brand films, explainers and video ads that drive action.",
      },
      {
        label: "Content Marketing",
        href: "/content-marketing",
        description: "Editorial strategy and content that earns trust and rankings.",
      },
      {
        label: "Conversion Rate Optimization",
        href: "/conversion-rate-optimization",
        description: "Turn more of your existing traffic into leads and sales.",
      },
      {
        label: "Marketing Automation",
        href: "/marketing-automation",
        description: "Lifecycle flows, CRM integration and always-on nurturing.",
      },
    ],
  },
  {
    label: "AI Solutions",
    href: "/ai-solutions",
    children: [
      {
        label: "AI Hub",
        href: "/ai-solutions",
        description: "Practical AI applied to marketing, search and operations.",
      },
      {
        label: "Generative Engine Optimization",
        href: "/ai-solutions/geo",
        description: "Get cited by ChatGPT, Gemini and AI search assistants.",
      },
      {
        label: "Conversational AI",
        href: "/ai-solutions/conversational-ai",
        description: "Intelligent chat and WhatsApp agents that qualify leads.",
      },
    ],
  },
  { label: "Case Studies", href: "/case-studies" },
  { label: "Portfolio", href: "/portfolio" },
  {
    label: "Industries",
    href: "/industries",
    children: [
      { label: "Healthcare & Clinics", href: "/industries/healthcare" },
      { label: "Ecommerce & Retail", href: "/industries/ecommerce-retail" },
      { label: "Real Estate & Construction", href: "/industries/real-estate" },
      { label: "Logistics & Shipping", href: "/industries/logistics" },
      { label: "Hospitality & Food", href: "/industries/hospitality" },
      { label: "Education & Training", href: "/industries/education" },
      { label: "Technology & SaaS", href: "/industries/technology-saas" },
    ],
  },
  { label: "Insights", href: "/blog" },
];

export const ctaNav: NavLink = {
  label: "Get a Free Consultation",
  href: "/contact",
};

export const companyNav: NavLink[] = [
  { label: "About Us", href: "/about" },
  { label: "Careers", href: "/careers" },
  { label: "Testimonials", href: "/testimonials" },
  { label: "Case Studies", href: "/case-studies" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Insights", href: "/blog" },
];

export const footerNav: { title: string; links: NavLink[] }[] = [
  {
    title: "Company",
    links: companyNav,
  },
  {
    title: "Core Services",
    links: [
      { label: "SEO Services", href: "/seo" },
      { label: "Performance Marketing", href: "/performance-marketing" },
      { label: "Social Media Marketing", href: "/social-media-marketing" },
      { label: "Web Development", href: "/web-development" },
      { label: "Lead Generation", href: "/lead-generation" },
      { label: "Video Marketing", href: "/video-marketing" },
    ],
  },
  {
    title: "Growth Services",
    links: [
      { label: "Content Marketing", href: "/content-marketing" },
      { label: "Conversion Optimization", href: "/conversion-rate-optimization" },
      { label: "Marketing Automation", href: "/marketing-automation" },
      { label: "AI Solutions", href: "/ai-solutions" },
      { label: "Generative Engine Optimization", href: "/ai-solutions/geo" },
      { label: "Conversational AI", href: "/ai-solutions/conversational-ai" },
    ],
  },
  {
    title: "Industries",
    links: [
      { label: "Healthcare & Clinics", href: "/industries/healthcare" },
      { label: "Ecommerce & Retail", href: "/industries/ecommerce-retail" },
      { label: "Real Estate", href: "/industries/real-estate" },
      { label: "Technology & SaaS", href: "/industries/technology-saas" },
      { label: "View all industries", href: "/industries" },
    ],
  },
];
