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
  { label: "About", href: "/about" },
  {
    label: "Services",
    href: "/services",
    children: [
      {
        label: "SEO Services",
        href: "/services/seo",
        description: "Core, local, e-commerce and AI SEO that compounds.",
      },
      {
        label: "Web Development",
        href: "/services/web-development",
        description: "CMS, e-commerce, business and no-code websites that convert.",
      },
      {
        label: "Graphic Designing",
        href: "/services/graphic-designing",
        description: "Logos, brand identity and creative that gets noticed.",
      },
      {
        label: "Basic Video Editing",
        href: "/services/video-editing",
        description: "Social-first video editing, captions and motion basics.",
      },
    ],
  },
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
  { label: "Case Studies", href: "/case-studies" },
  {
    label: "Blog",
    href: "/blog",
    children: [
      { label: "All Articles", href: "/blog" },
      { label: "SEO", href: "/blog?category=SEO" },
      { label: "AI", href: "/blog?category=AI" },
      { label: "Digital Marketing", href: "/blog?category=Digital%20Marketing" },
    ],
  },
  { label: "Contact", href: "/contact" },
  { label: "Sitemap", href: "/sitemap" },
];

export const ctaNav: NavLink = {
  label: "Get a Free Consultation",
  href: "/contact",
};

/** Footer link columns */
export const footerNav: { title: string; links: NavLink[] }[] = [
  {
    title: "Company",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Portfolio", href: "/portfolio" },
      { label: "Case Studies", href: "/case-studies" },
      { label: "Industries", href: "/industries" },
      { label: "Blog", href: "/blog" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "SEO Services",
    links: [
      { label: "Core SEO", href: "/services/seo/core-seo" },
      { label: "Local SEO", href: "/services/seo/local-seo" },
      { label: "E-commerce SEO", href: "/services/seo/ecommerce-seo" },
      { label: "Content & Link Building", href: "/services/seo/content-link-building" },
      { label: "AI SEO & Search", href: "/services/seo/ai-seo" },
      { label: "SEO Analytics", href: "/services/seo/seo-analytics" },
    ],
  },
  {
    title: "Web & Creative",
    links: [
      { label: "Web Development", href: "/services/web-development" },
      { label: "WordPress Development", href: "/services/web-development/wordpress-development" },
      { label: "Shopify Development", href: "/services/web-development/shopify-development" },
      { label: "Graphic Designing", href: "/services/graphic-designing" },
      { label: "Logo Design", href: "/services/graphic-designing/logo-design" },
      { label: "Video Editing", href: "/services/video-editing" },
    ],
  },
];
