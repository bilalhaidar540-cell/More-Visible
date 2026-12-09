/**
 * Industries — marketing solutions by business sector.
 * Drives /industries and every /industries/[slug] page.
 */

export interface Industry {
  slug: string;
  num: string;
  title: string;
  shortTitle: string;
  metaDescription: string;
  tagline: string;
  intro: string;
  challenges: { title: string; description: string }[];
  solutions: { title: string; description: string }[];
  services: string[];
  stats: { value: string; label: string }[];
}

export const industries: Industry[] = [
  {
    slug: "healthcare",
    num: "01",
    title: "Healthcare & Clinics",
    shortTitle: "Healthcare",
    metaDescription:
      "Digital marketing for healthcare providers and clinics: patient-focused SEO, local search, paid campaigns and reputation growth that fill appointment books.",
    tagline: "Grow patient volumes with marketing that earns trust.",
    intro:
      "Healthcare marketing demands accuracy, empathy and compliance. We help clinics, hospitals and specialist practices increase treatment visibility, patient enquiries and appointment bookings through healthcare SEO, local search, paid advertising and reputation programs — always with patient trust at the center.",
    challenges: [
      {
        title: "Competing in crowded local searches",
        description:
          "Patients compare providers online before booking. Visibility in local results and AI assistants decides who gets the call.",
      },
      {
        title: "Building trust before the first visit",
        description:
          "Reviews, expert content and a reassuring digital experience are now prerequisites for winning new patients.",
      },
      {
        title: "Marketing compliance",
        description:
          "Health messaging must be accurate and compliant — generic marketing playbooks create real risk.",
      },
    ],
    solutions: [
      {
        title: "Healthcare SEO & content",
        description:
          "Treatment pages, condition guides and doctor profiles structured to rank and reassure.",
      },
      {
        title: "Local presence management",
        description:
          "Google Business Profile, reviews and location pages that convert searches into appointments.",
      },
      {
        title: "Compliant paid campaigns",
        description:
          "Search and social campaigns with careful claims, call tracking and booking optimization.",
      },
    ],
    services: ["local-seo-optimization", "business-websites", "content-seo", "google-business-profile-optimization"],
    stats: [
      { value: "78%", label: "Of patients search online before booking" },
      { value: "3x", label: "Higher trust with active review programs" },
      { value: "24/7", label: "Online visibility working for your practice" },
    ],
  },
  {
    slug: "ecommerce-retail",
    num: "02",
    title: "Ecommerce & Retail",
    shortTitle: "Ecommerce & Retail",
    metaDescription:
      "Ecommerce marketing services: ecommerce SEO, shopping ads, retention marketing and CRO that turn browsers into buyers and buyers into repeat customers.",
    tagline: "Turn product searches into predictable revenue.",
    intro:
      "Ecommerce growth is won across the whole journey — discovery, product pages, checkout and retention. We build stronger visibility, attract shoppers with genuine buying intent, and convert more of your traffic into sales and repeat business through ecommerce SEO, paid media, CRO and lifecycle marketing.",
    challenges: [
      {
        title: "Thin margins on paid channels",
        description: "Rising ad costs mean organic and retention must carry more of the growth load.",
      },
      {
        title: "Product discoverability",
        description: "Category structure, feeds and search optimization decide whether shoppers ever find your best products.",
      },
      {
        title: "Cart abandonment",
        description: "Mobile friction and weak checkout flows quietly destroy conversion rates.",
      },
    ],
    solutions: [
      {
        title: "Ecommerce SEO & shopping feeds",
        description: "Category and product optimization that captures high-intent searches and free shopping visibility.",
      },
      {
        title: "Performance media & CRO",
        description: "Shopping campaigns and checkout experiments that grow revenue and margin together.",
      },
      {
        title: "Retention & lifecycle automation",
        description: "Email and SMS journeys that turn one-time buyers into loyal customers.",
      },
    ],
    services: ["ecommerce-seo", "shopify-development", "woocommerce-development", "conversion-rate-optimization"],
    stats: [
      { value: "2.5x", label: "ROI potential from retention programs" },
      { value: "70%", label: "Of carts abandoned without optimization" },
      { value: "24/7", label: "Storefront working across every time zone" },
    ],
  },
  {
    slug: "real-estate",
    num: "03",
    title: "Real Estate & Construction",
    shortTitle: "Real Estate",
    metaDescription:
      "Digital marketing for real estate developers, agencies and construction firms: property SEO, demand capture and campaigns that drive qualified enquiries.",
    tagline: "Sell and build with a pipeline that never runs dry.",
    intro:
      "Real estate and construction buyers research extensively before making contact. We generate qualified enquiries, site visits and project sales through property-focused SEO, high-intent paid campaigns, showcase websites and nurture systems that keep your brand top of mind throughout long decision cycles.",
    challenges: [
      {
        title: "Long, complex buying journeys",
        description: "Projects take months of consideration — staying visible throughout is essential.",
      },
      {
        title: "High-value, low-volume leads",
        description: "Every enquiry matters; poor targeting wastes budget on curiosity clicks.",
      },
      {
        title: "Showcasing projects convincingly",
        description: "Buyers expect immersive, trustworthy digital experiences before they visit.",
      },
    ],
    solutions: [
      {
        title: "Property & project SEO",
        description: "Location pages, project microsites and content that captures active buyer searches.",
      },
      {
        title: "High-intent lead campaigns",
        description: "Search and social campaigns optimized for qualified enquiries and site visits.",
      },
      {
        title: "Showcase websites & nurture",
        description: "Fast, visual project platforms with automated follow-up journeys.",
      },
    ],
    services: ["real-estate-websites", "local-seo", "content-seo", "on-page-seo"],
    stats: [
      { value: "92%", label: "Of buyers research online first" },
      { value: "6+", label: "Months average decision cycle" },
      { value: "1", label: "Pipeline shared across marketing and sales" },
    ],
  },
  {
    slug: "logistics",
    num: "04",
    title: "Logistics & Shipping",
    shortTitle: "Logistics",
    metaDescription:
      "B2B digital marketing for logistics, freight and shipping companies: logistics SEO, LinkedIn marketing and demand generation that reach decision-makers.",
    tagline: "Reach decision-makers wherever they search.",
    intro:
      "Logistics buyers are researching routes, rates and reliability long before they contact a provider. We help freight, shipping and supply-chain companies generate qualified RFQs and B2B opportunities through logistics SEO, paid search, LinkedIn marketing and content that proves capability.",
    challenges: [
      {
        title: "Reaching niche B2B decision-makers",
        description: "Freight and supply-chain buyers are specific, senior and hard to target efficiently.",
      },
      {
        title: "Proving reliability at scale",
        description: "Trust signals, case evidence and technical credibility decide shortlists.",
      },
      {
        title: "Commodity search competition",
        description: "Standing out in 'shipping company near me' searches requires real local and technical SEO depth.",
      },
    ],
    solutions: [
      {
        title: "Logistics SEO & content",
        description: "Service and route pages that rank for commercial freight searches.",
      },
      {
        title: "B2B paid & LinkedIn campaigns",
        description: "Account-focused campaigns that reach procurement and operations leaders.",
      },
      {
        title: "RFQ funnels & CRM integration",
        description: "Quote-request journeys wired straight into your sales team's workflow.",
      },
    ],
    services: ["core-seo", "business-websites", "content-strategy", "technical-seo"],
    stats: [
      { value: "3x", label: "Longer B2B research cycles than B2C" },
      { value: "7+", label: "Stakeholders in typical logistics purchases" },
      { value: "24/7", label: "RFQ capture across global time zones" },
    ],
  },
  {
    slug: "hospitality",
    num: "05",
    title: "Hospitality & Food",
    shortTitle: "Hospitality",
    metaDescription:
      "Marketing for hotels, restaurants and hospitality brands: direct-booking SEO, social media, video and campaigns that reduce OTA dependence.",
    tagline: "Fill rooms and tables with direct demand.",
    intro:
      "Hospitality is discovered visually and decided emotionally. We help hotels, restaurants and venues increase direct bookings, reservations and event enquiries through hospitality SEO, social media, video editing and conversion-focused campaigns — reducing commission dependence along the way.",
    challenges: [
      {
        title: "OTA commission dependence",
        description: "Third-party platforms own the guest relationship and a large share of revenue.",
      },
      {
        title: "Experience-led decision making",
        description: "Guests choose on vibe, reviews and visual storytelling — text alone never convinces.",
      },
      {
        title: "Seasonal demand swings",
        description: "Marketing must flex with seasons, events and day-of-week patterns.",
      },
    ],
    solutions: [
      {
        title: "Direct-booking SEO & web",
        description: "Fast, inspiring websites and local SEO that convert lookers into bookers.",
      },
      {
        title: "Social & video storytelling",
        description: "Content engines that showcase the experience across every platform.",
      },
      {
        title: "Demand-smoothing campaigns",
        description: "Always-on paid media tuned to fill quiet periods and capitalize on peaks.",
      },
    ],
    services: ["local-seo-optimization", "restaurant-websites", "google-business-profile-optimization", "social-media-post-design"],
    stats: [
      { value: "60%+", label: "Of diners check social before visiting" },
      { value: "2x", label: "Engagement from video-first content" },
      { value: "Direct", label: "Bookings keep more revenue with you" },
    ],
  },
  {
    slug: "education",
    num: "06",
    title: "Education & Training",
    shortTitle: "Education",
    metaDescription:
      "Digital marketing for schools, universities and training providers: enrolment marketing, lead nurturing and campaigns that fill intakes predictably.",
    tagline: "Fill intakes with demand that plans itself.",
    intro:
      "Education decisions take months and involve the whole family. We help institutions and training providers build predictable enrolment pipelines through search visibility, full-funnel campaigns, nurture automation and authentic student storytelling that supports every intake.",
    challenges: [
      {
        title: "Long decision journeys",
        description: "Prospects research for months — most enquiries go cold without structured nurturing.",
      },
      {
        title: "Intake-driven demand spikes",
        description: "Last-minute campaigns cost more and deliver less predictable results.",
      },
      {
        title: "Proving outcomes",
        description: "Students and parents invest in outcomes — careers, skills and credibility.",
      },
    ],
    solutions: [
      {
        title: "Enrolment-focused SEO & content",
        description: "Program pages and guidance content that capture active research.",
      },
      {
        title: "Always-on campaigns with nurture",
        description: "Full-funnel media with automated journeys tied to intake timelines.",
      },
      {
        title: "Student story video",
        description: "Authentic stories and virtual tours that make outcomes tangible.",
      },
    ],
    services: ["lms-online-course-websites", "content-seo", "blog-seo", "youtube-video-editing"],
    stats: [
      { value: "81%", label: "Of students research online first" },
      { value: "5+", label: "Touches needed before an application" },
      { value: "4x", label: "Per intake — planning beats last-minute bursts" },
    ],
  },
  {
    slug: "technology-saas",
    num: "07",
    title: "Technology & SaaS",
    shortTitle: "Technology & SaaS",
    metaDescription:
      "B2B marketing for technology companies and SaaS: demand generation, GEO, SEO and performance programs that grow trials, demos and pipeline.",
    tagline: "Make complex products easy to find — and easy to choose.",
    intro:
      "B2B tech buyers self-educate long before they talk to sales. We help SaaS and technology companies win that research phase — with category-defining content, generative engine optimization, demand generation and performance programs that grow trials, demos and qualified pipeline.",
    challenges: [
      {
        title: "Crowded, technical categories",
        description: "Differentiating complex products requires clarity, proof and persistent visibility.",
      },
      {
        title: "AI-assisted buying research",
        description: "Buyers now ask ChatGPT and Gemini before they ever reach your site.",
      },
      {
        title: "Long, multi-stakeholder sales cycles",
        description: "Consistent multi-threaded nurturing is required to keep deals moving.",
      },
    ],
    solutions: [
      {
        title: "GEO & technical content",
        description: "Structured, citable content that wins organic and AI-assisted research.",
      },
      {
        title: "Demand gen & performance media",
        description: "Full-funnel campaigns optimized for trials, demos and pipeline value.",
      },
      {
        title: "Lifecycle automation",
        description: "Product-led nurturing that turns sign-ups into sales conversations.",
      },
    ],
    services: ["technical-seo", "corporate-websites", "content-strategy", "blog-seo"],
    stats: [
      { value: "70%+", label: "Of B2B research happens before sales contact" },
      { value: "6+", label: "Stakeholders in enterprise deals" },
      { value: "24/7", label: "Global demand generation working for you" },
    ],
  },
];

export const getIndustryBySlug = (slug: string) => industries.find((i) => i.slug === slug);
