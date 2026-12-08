/**
 * Client work — portfolio projects and case studies for the four
 * featured clients. Services listed reflect confirmed SEO / digital
 * marketing work only. Case studies are qualitative: no traffic,
 * ranking, lead or revenue figures are invented. Business facts used
 * here are publicly stated on each client's official website.
 */

export interface CaseStudyStat {
  value: string;
  label: string;
}

export interface ClientLogo {
  src: string;
  /** natural width/height ratio (w/h) */
  ratio: number;
}

export interface CaseStudy {
  slug: string;
  client: string;
  logo: ClientLogo;
  industry: string;
  industrySlug: string;
  /** Confirmed services delivered by More Visible (SEO / digital marketing only). */
  services: string[];
  title: string;
  summary: string;
  intro: string;
  challenge: string;
  approach: string;
  solution: string;
  results: string;
  takeaways: string[];
  stats: CaseStudyStat[];
  image: string;
  imageAlt: string;
  website: string;
  color: string;
  featured?: boolean;
}

export const caseStudies: CaseStudy[] = [
  {
    slug: "secure-glaze",
    client: "Secure Glaze",
    logo: { src: "/images/clients/secure-glaze/logo.jpg", ratio: 262 / 180 },
    industry: "Home Improvement — uPVC Windows & Doors",
    industrySlug: "real-estate",
    services: ["SEO Strategy", "On-Page SEO", "Content Optimization", "Local Search"],
    title: "Growing organic visibility for a UK uPVC windows & doors supplier",
    summary:
      "Secure Glaze supplies and installs premium uPVC windows and doors across the UK. More Visible supports their organic search strategy — sharpening on-page structure, product content and local visibility so homeowners can find them when they search.",
    intro:
      "Secure Glaze UK Home Improvements is a leading manufacturer and supplier of uPVC windows and doors, serving homeowners and trade customers nationwide with products ranging from casement and sliding sash windows to bi-fold doors, composite doors and roof lanterns. In a market where homeowners research heavily before requesting quotes, organic search visibility directly shapes the pipeline.",
    challenge:
      "The home improvement market is saturated with national installers and lead-generation sites competing for the same high-intent searches. Secure Glaze needed their product pages, category pages and location signals to compete with established players — without losing the clarity that converts a visitor into a quote request.",
    approach:
      "We built the SEO program around search intent mapping: aligning every product and category page with the queries homeowners actually use, strengthening on-page structure and internal linking, and reinforcing local and brand signals that support trust in a YMYL-adjacent buying decision.",
    solution:
      "The engagement covers keyword research and competitor analysis for the windows and doors category, on-page SEO across the product range, content optimization for key landing pages, and local search reinforcement so the brand surfaces consistently in its service areas. Reporting focuses on the keywords and pages that drive quote intent.",
    results:
      "The work is delivered as an ongoing SEO partnership: a healthier, better-structured site that communicates clearly with search engines and homeowners alike, and a content foundation the client's marketing can build on. Where public performance data becomes available, it is added to this case study without embellishment.",
    takeaways: [
      "Product and category pages are the biggest organic opportunity in home improvement — getting them intent-matched matters more than chasing blog volume.",
      "Trust signals (reviews, guarantees, accreditations) belong in the content strategy, not just the design.",
      "A clear quote path on every landing page protects the value of every organic visit.",
    ],
    stats: [
      { value: "UK-wide", label: "Market coverage" },
      { value: "uPVC", label: "Product specialism" },
      { value: "Trade + Retail", label: "Customer base" },
      { value: "Ongoing", label: "SEO partnership" },
    ],
    image: "/images/clients/secure-glaze/project.jpg",
    imageAlt: "Secure Glaze uPVC windows and doors product range",
    website: "https://secureglaze-windows.co.uk/",
    color: "#1f6fb2",
    featured: true,
  },
  {
    slug: "ayeshtech",
    client: "AyeshTech",
    logo: { src: "/images/clients/ayeshtech/logo.png", ratio: 1 },
    industry: "Technical Services — Interiors, Glass & IT (Dubai, UAE)",
    industrySlug: "technology-saas",
    services: ["SEO Strategy", "Local SEO (Dubai)", "Content Optimization", "Technical SEO"],
    title: "Building search visibility for a multi-service technical company in Dubai",
    summary:
      "Ayesh Technical Services delivers interior design, carpentry, glass & metal works, electrical, surveillance and IT infrastructure across the UAE. More Visible supports their SEO so each service line can be found by the customers searching for it.",
    intro:
      "AyeshTech is a Dubai-based technical services provider covering interior design and décor, bespoke carpentry, glass and metal works, electrical and electronics, surveillance and automation, and IT network infrastructure. Serving both residential and commercial clients across the UAE, their challenge is visibility for six very different service lines in one competitive metro market.",
    challenge:
      "Multi-service companies often struggle in search: service pages compete with each other, location targeting gets diluted, and the site has to build relevance for everything from fit-outs to networking. AyeshTech needed a structure that lets each service rank on its own merits while reinforcing one brand.",
    approach:
      "We organized the SEO program service line by service line — mapping search demand for each offering in the UAE market, then building the on-page relevance, local signals and content needed to compete in Dubai specifically.",
    solution:
      "The engagement includes keyword research across the six service lines, on-page and technical SEO improvements to clarify the site structure, Dubai-focused local optimization, and content optimization that reflects the company's two decades of combined field experience without overselling it.",
    results:
      "An ongoing SEO partnership focused on durable, well-structured visibility: clearer service architecture, stronger local presence in Dubai and a content base designed to grow authority over time. Verified performance figures will be published here only if and when they are publicly available.",
    takeaways: [
      "For multi-service businesses, service-page architecture is the ranking strategy.",
      "Local SEO in a single metro market like Dubai still needs per-service, per-area granularity.",
      "Technical credibility is a content asset — experience and compliance claims belong on the page.",
    ],
    stats: [
      { value: "Dubai, UAE", label: "Market" },
      { value: "6", label: "Service lines" },
      { value: "B2B + B2C", label: "Audience" },
      { value: "Ongoing", label: "SEO partnership" },
    ],
    image: "/images/clients/ayeshtech/project.jpg",
    imageAlt: "AyeshTech custom woodworking and interior project",
    website: "https://ayeshtech.com/",
    color: "#c9a227",
    featured: true,
  },
  {
    slug: "prohandymannow",
    client: "ProHandymanNow",
    logo: { src: "/images/clients/prohandymannow/logo.png", ratio: 1.055 },
    industry: "Home Services — Handyman (Orlando, Florida)",
    industrySlug: "hospitality",
    services: ["Local SEO", "Google Business Profile", "On-Page SEO", "Content Optimization"],
    title: "Local search strategy for an Orlando handyman company",
    summary:
      "ProHandymanNow provides trusted handyman services — carpentry, plumbing, maintenance, tile and appliance installation — across Orlando and Florida. More Visible supports their local search presence so nearby homeowners find them first.",
    intro:
      "ProHandymanNow is a licensed, insured and bonded handyman company serving Orlando and across Florida. Their work spans carpentry, decorating, plumbing, general maintenance, tile installation and appliance installation — a classic local-service business where the customer is almost always searching 'near me'.",
    challenge:
      "In local home services, the map pack wins the calls. ProHandymanNow competes with national franchises and aggregators for the same urgent, high-intent local searches, and their visibility depends on profile strength, reviews and location signals as much as on the website itself.",
    approach:
      "The program centers on local search fundamentals done consistently: Google Business Profile optimization, on-page location and service signals, review strategy support, and content that answers the questions Orlando homeowners actually ask before booking a handyman.",
    solution:
      "More Visible manages local SEO optimization, Google Business Profile management and on-page SEO across the service pages — with content optimization focused on the specific jobs (tile work, appliance installation, general repairs) that bring customers to the site.",
    results:
      "A steadily strengthened local presence: a fully optimized business profile, clearer service pages and the consistent citation and review signals that local search rewards. The company's public 5-star Google rating from its customers stands on its own — we don't claim credit for customer satisfaction, only for making the business easier to find.",
    takeaways: [
      "For local services, the Google Business Profile is a conversion surface, not a directory listing.",
      "Service pages should mirror how homeowners describe jobs, not industry jargon.",
      "Reviews are both a ranking signal and a trust asset — asking for them systematically matters.",
    ],
    stats: [
      { value: "Orlando, FL", label: "Primary market" },
      { value: "Local", label: "Search focus" },
      { value: "6+", label: "Service lines" },
      { value: "Ongoing", label: "SEO partnership" },
    ],
    image: "/images/clients/prohandymannow/project.jpg",
    imageAlt: "ProHandymanNow Orlando handyman services website",
    website: "https://prohandymannow.com/",
    color: "#b51224",
    featured: true,
  },
  {
    slug: "window-price-online",
    client: "Window Price Online",
    logo: { src: "/images/clients/window-price-online/logo.png", ratio: 600 / 181 },
    industry: "E-commerce — Supply-Only uPVC Windows & Doors (UK)",
    industrySlug: "ecommerce-retail",
    services: ["E-commerce SEO", "Category Page SEO", "Content Strategy", "Technical SEO"],
    title: "E-commerce SEO for a UK supply-only windows and doors store",
    summary:
      "Window Price Online lets UK customers design and buy supply-only uPVC windows and doors online at trade prices. More Visible supports their e-commerce SEO — category architecture, product content and technical foundations for an online catalog.",
    intro:
      "Window Price Online is a UK window and door manufacturer with over 20 years in the double-glazing industry, offering supply-only uPVC windows and doors through an online designer and store. Their catalog spans uPVC windows, composite and bifold doors, French doors, patio doors and roof lanterns — with instant trade pricing and nationwide delivery.",
    challenge:
      "E-commerce SEO in the building-products space is unforgiving: category pages must rank for competitive product searches, the catalog creates technical SEO questions at scale, and shoppers compare price and specification instantly. The store needed search structure that matches how UK homeowners shop for windows and doors.",
    approach:
      "We focused on the highest-leverage e-commerce surfaces first: category and product page optimization, a technical baseline that keeps the catalog crawlable and indexable as it grows, and content strategy aligned to the buying journey — from inspiration to instant quote.",
    solution:
      "The engagement covers e-commerce SEO across the store — category page SEO, product page optimization guidance, technical SEO for the online catalog, and content strategy supporting commercial searches like pricing and supply-only buying guides.",
    results:
      "An ongoing e-commerce SEO partnership with clean foundations: category pages built to compete, technical hygiene as the catalog scales, and content that answers the pricing and specification questions buyers bring to the site. No performance figures are claimed here — they will be added only if verified data becomes publicly available.",
    takeaways: [
      "In e-commerce, category pages carry the rankings — treat them as landing pages, not just archives.",
      "Pricing transparency content doubles as SEO content for 'price'-intent searches.",
      "Technical SEO for catalogs is a recurring discipline, not a one-time project.",
    ],
    stats: [
      { value: "20+ yrs", label: "Industry experience (client-stated)" },
      { value: "UK-wide", label: "Delivery coverage" },
      { value: "Supply-only", label: "Business model" },
      { value: "Ongoing", label: "SEO partnership" },
    ],
    image: "/images/clients/window-price-online/project.jpg",
    imageAlt: "White uPVC bay window installation by Window Price Online",
    website: "https://windowpriceonline.co.uk/",
    color: "#16265e",
    featured: true,
  },
];

/** Portfolio view of the same client work (kept in sync with case studies). */
export const clientProjects = caseStudies.map((cs) => ({
  slug: cs.slug,
  client: cs.client,
  logo: cs.logo,
  image: cs.image,
  imageAlt: cs.imageAlt,
  industry: cs.industry,
  services: cs.services,
  summary: cs.summary,
  website: cs.website,
  caseStudyUrl: `/case-studies/${cs.slug}`,
}));
