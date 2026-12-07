/**
 * Case studies & portfolio — DEMONSTRATION content.
 * All client names, metrics and results below are illustrative examples
 * for design purposes and must be replaced with real, verified data.
 */

export interface CaseStudyStat {
  value: string;
  label: string;
}

export interface CaseStudy {
  slug: string;
  client: string;
  industry: string;
  industrySlug: string;
  services: string[];
  title: string;
  summary: string;
  challenge: string;
  approach: string;
  solution: string;
  results: string;
  stats: CaseStudyStat[];
  image: string;
  color: string;
  featured?: boolean;
}

export const caseStudies: CaseStudy[] = [
  {
    slug: "northbay-home-group",
    client: "Northbay Home Group",
    industry: "Real Estate & Construction",
    industrySlug: "real-estate",
    services: ["SEO", "Content Marketing", "Web Development"],
    title: "Doubling Qualified Property Enquiries with an Organic Growth Engine",
    summary:
      "A complete search overhaul — technical fixes, location pages and buyer-focused content — turned an invisible website into a steady source of qualified enquiries.",
    challenge:
      "Northbay's website had strong listings but almost no organic visibility. Technical issues blocked indexing, location pages were thin, and paid spend carried the entire pipeline at unsustainable cost.",
    approach:
      "We ran a forensic technical audit, rebuilt the site architecture around buyer intent, and built a content system targeting high-intent property searches across their key regions.",
    solution:
      "Core Web Vitals and indexation fixes shipped in the first 60 days, followed by 40+ location and guide pages, an internal linking overhaul and a digital PR program that earned regional authority links.",
    results:
      "Organic sessions grew steadily month over month, cost per enquiry fell sharply as paid dependency dropped, and organic became the group's largest lead source within three quarters.",
    stats: [
      { value: "112%", label: "Increase in organic traffic" },
      { value: "2.1x", label: "Qualified enquiries per month" },
      { value: "−38%", label: "Cost per lead" },
      { value: "45+", label: "Top-10 keyword positions" },
    ],
    image: "/images/case-northbay.jpg",
    color: "#FFC400",
    featured: true,
  },
  {
    slug: "medora-clinics",
    client: "Medora Clinics",
    industry: "Healthcare & Clinics",
    industrySlug: "healthcare",
    services: ["Local SEO", "Performance Marketing", "Lead Generation"],
    title: "Filling Appointment Books Across 6 Clinic Locations",
    summary:
      "Local SEO, Google Business Profile optimization and disciplined paid search turned 'near me' searches into booked appointments across every location.",
    challenge:
      "Medora's clinics competed in crowded local markets with inconsistent listings, weak review profiles and campaigns that drove clicks but few bookings.",
    approach:
      "We standardized every location's presence, rebuilt review generation workflows, and restructured paid campaigns around treatment-level intent with call tracking.",
    solution:
      "Location pages with schema, weekly Google Business Profile management, review automation and full-funnel search campaigns with booking-form optimization.",
    results:
      "Bookings from organic and local search rose across all six clinics, and paid cost per booking dropped while volume grew.",
    stats: [
      { value: "87%", label: "Increase in booked appointments" },
      { value: "3.4x", label: "Google Business Profile interactions" },
      { value: "−29%", label: "Cost per booking" },
      { value: "190+", label: "New five-star reviews" },
    ],
    image: "/images/case-medora.jpg",
    color: "#FFC400",
    featured: true,
  },
  {
    slug: "finbridge-consulting",
    client: "FinBridge Consulting",
    industry: "Professional Services",
    industrySlug: "technology-saas",
    services: ["Performance Marketing", "CRO", "Marketing Automation"],
    title: "Cutting Cost per Qualified Lead by 41% While Scaling Spend",
    summary:
      "Account restructure, creative testing and funnel optimization let FinBridge scale paid acquisition without sacrificing lead quality.",
    challenge:
      "Rising click costs and a leaky funnel meant every new dollar of spend produced diminishing returns. Lead quality varied wildly and sales rejected most enquiries.",
    approach:
      "We rebuilt account structure around intent tiers, introduced qualifying forms, and ran a continuous landing page testing program.",
    solution:
      "New campaign architecture, message-matched landing pages, CRM-integrated lead scoring and automated nurture sequences for non-sales-ready leads.",
    results:
      "Cost per qualified lead fell as volume grew, sales acceptance rates climbed, and the marketing-to-sales handoff became fully measurable.",
    stats: [
      { value: "−41%", label: "Cost per qualified lead" },
      { value: "163%", label: "Increase in accepted leads" },
      { value: "+24%", label: "Landing page conversion rate" },
      { value: "3.9x", label: "Return on ad spend" },
    ],
    image: "/images/case-finbridge.jpg",
    color: "#FFC400",
    featured: true,
  },
  {
    slug: "casa-verde-hospitality",
    client: "Casa Verde Hospitality",
    industry: "Hospitality & Food",
    industrySlug: "hospitality",
    services: ["Social Media Marketing", "Video Marketing", "Influencer Marketing"],
    title: "Turning Social Attention into Direct Bookings",
    summary:
      "A social-first content system and short-form video program built a community that consistently fills tables and rooms.",
    challenge:
      "Casa Verde relied on third-party booking platforms with heavy commissions. Their social channels posted sporadically and drove no measurable bookings.",
    approach:
      "We built a content engine around the guest experience — kitchen stories, local guides and creator collaborations — with trackable booking offers.",
    solution:
      "Monthly content production, short-form video, creator partnerships and always-on Meta campaigns with direct-booking funnels.",
    results:
      "Social became the brand's top discovery channel, direct bookings grew every quarter, and commission dependence fell significantly.",
    stats: [
      { value: "215%", label: "Increase in social reach" },
      { value: "3.2x", label: "Direct bookings from social" },
      { value: "48K", label: "New followers in 6 months" },
      { value: "−22%", label: "Third-party commission share" },
    ],
    image: "/images/case-casaverde.jpg",
    color: "#FFC400",
  },
  {
    slug: "lumina-saas",
    client: "Lumina SaaS",
    industry: "Technology & SaaS",
    industrySlug: "technology-saas",
    services: ["AI Solutions", "GEO", "Content Marketing"],
    title: "Becoming the Answer AI Assistants Recommend",
    summary:
      "Generative Engine Optimization and structured content made Lumina a cited source inside ChatGPT, Gemini and AI search results.",
    challenge:
      "Lumina's category was shifting to AI-assisted research. Competitors were being recommended by AI assistants while Lumina was invisible in generative answers.",
    approach:
      "We ran a GEO audit, rebuilt content with entity-clear structure, and earned authoritative third-party citations across the sources AI models trust.",
    solution:
      "Schema and semantic markup, comparison and FAQ content clusters, data-led digital PR and continuous AI visibility monitoring.",
    results:
      "Lumina began appearing and being cited in AI assistant answers for high-intent category queries, with referral traffic from AI platforms growing month over month.",
    stats: [
      { value: "7x", label: "AI assistant citations tracked" },
      { value: "+58%", label: "Referral traffic from AI platforms" },
      { value: "32", label: "Priority prompts won" },
      { value: "+44%", label: "Organic demo requests" },
    ],
    image: "/images/case-lumina.jpg",
    color: "#FFC400",
  },
  {
    slug: "vantage-industrial",
    client: "Vantage Industrial Supply",
    industry: "Logistics & Shipping",
    industrySlug: "logistics",
    services: ["Web Development", "SEO", "Lead Generation"],
    title: "A B2B Website That Finally Sells While You Sleep",
    summary:
      "A rebuilt web platform with technical SEO and RFQ-focused funnels turned a digital brochure into a 24/7 lead channel.",
    challenge:
      "An outdated, slow website with no clear conversion path pushed B2B buyers to competitors. Products were hard to find and the RFQ process was friction-heavy.",
    approach:
      "We rebuilt the platform on Next.js with product-led architecture, fast search, and RFQ flows integrated with their sales CRM.",
    solution:
      "Component-based design system, technical SEO migration, product schema, quote-request funnels and automated sales notifications.",
    results:
      "Organic visibility and RFQ volume grew together, and the sales team now receives qualified, context-rich requests directly in their CRM.",
    stats: [
      { value: "146%", label: "Increase in organic traffic" },
      { value: "2.7x", label: "Monthly RFQ submissions" },
      { value: "92", label: "Lighthouse performance score" },
      { value: "−45%", label: "Bounce rate on product pages" },
    ],
    image: "/images/case-vantage.jpg",
    color: "#FFC400",
  },
  {
    slug: "elara-education",
    client: "Elara Education Group",
    industry: "Education & Training",
    industrySlug: "education",
    services: ["Lead Generation", "Marketing Automation", "Video Marketing"],
    title: "Predictable Student Enrolment Across Three Intakes",
    summary:
      "Full-funnel campaigns, nurture automation and student-story videos built an enrolment pipeline that plans itself.",
    challenge:
      "Enrolment spiked and crashed with each intake, driven by last-minute paid bursts. Prospective students went cold during long decision journeys.",
    approach:
      "We built an always-on demand program with stage-based nurturing, application deadline campaigns and authentic student story videos.",
    solution:
      "Multi-channel campaigns, lead scoring, automated nurture journeys tied to intake calendars, and a video library used across ads, email and landing pages.",
    results:
      "Applications became consistent year-round, cost per enrolled student fell, and the admissions team could finally forecast demand.",
    stats: [
      { value: "+64%", label: "Applications per intake" },
      { value: "−33%", label: "Cost per enrolled student" },
      { value: "58%", label: "Open rate on nurture flows" },
      { value: "12", label: "Video stories produced" },
    ],
    image: "/images/case-elara.jpg",
    color: "#FFC400",
  },
  {
    slug: "urbanbasket-ecommerce",
    client: "UrbanBasket",
    industry: "Ecommerce & Retail",
    industrySlug: "ecommerce-retail",
    services: ["Ecommerce SEO", "Performance Marketing", "CRO"],
    title: "Scaling Online Revenue While Cutting Acquisition Costs",
    summary:
      "Ecommerce SEO, shopping campaigns and checkout optimization grew revenue and margin at the same time.",
    challenge:
      "Paid channels drove most revenue but margins were thinning. Category pages lacked structure, and cart abandonment was high on mobile.",
    approach:
      "We rebuilt category SEO, restructured shopping feeds and campaigns, and ran a mobile checkout optimization program.",
    solution:
      "Faceted-navigation control, product schema, feed optimization, Performance Max restructuring and a 9-experiment checkout roadmap.",
    results:
      "Organic revenue grew into a major share of the mix, blended acquisition cost fell, and mobile conversion improved materially.",
    stats: [
      { value: "+128%", label: "Organic revenue" },
      { value: "−26%", label: "Blended acquisition cost" },
      { value: "+19%", label: "Mobile checkout conversion" },
      { value: "4.6x", label: "Return on ad spend" },
    ],
    image: "/images/case-urbanbasket.jpg",
    color: "#FFC400",
  },
];

export interface PortfolioItem {
  slug: string;
  title: string;
  category: string;
  description: string;
  image: string;
  tags: string[];
}

export const portfolioItems: PortfolioItem[] = [
  {
    slug: "northbay-home-group",
    title: "Northbay Home Group",
    category: "SEO & Web",
    description: "Organic growth engine for a multi-region property group.",
    image: "/images/case-northbay.jpg",
    tags: ["SEO", "Content", "Web"],
  },
  {
    slug: "medora-clinics",
    title: "Medora Clinics",
    category: "Local & Paid",
    description: "Multi-location local search and appointment funnels.",
    image: "/images/case-medora.jpg",
    tags: ["Local SEO", "Google Ads"],
  },
  {
    slug: "finbridge-consulting",
    title: "FinBridge Consulting",
    category: "Performance",
    description: "Full-funnel paid acquisition and CRO program.",
    image: "/images/case-finbridge.jpg",
    tags: ["PPC", "CRO", "Automation"],
  },
  {
    slug: "casa-verde-hospitality",
    title: "Casa Verde Hospitality",
    category: "Social & Video",
    description: "Social-first content system driving direct bookings.",
    image: "/images/case-casaverde.jpg",
    tags: ["Social", "Video"],
  },
  {
    slug: "lumina-saas",
    title: "Lumina SaaS",
    category: "AI & GEO",
    description: "Generative Engine Optimization for a B2B SaaS brand.",
    image: "/images/case-lumina.jpg",
    tags: ["AI", "GEO", "Content"],
  },
  {
    slug: "vantage-industrial",
    title: "Vantage Industrial",
    category: "Web Development",
    description: "B2B platform rebuild with RFQ funnels and technical SEO.",
    image: "/images/case-vantage.jpg",
    tags: ["Next.js", "SEO"],
  },
  {
    slug: "elara-education",
    title: "Elara Education Group",
    category: "Lead Generation",
    description: "Always-on enrolment pipeline with nurture automation.",
    image: "/images/case-elara.jpg",
    tags: ["Lead Gen", "Automation"],
  },
  {
    slug: "urbanbasket-ecommerce",
    title: "UrbanBasket",
    category: "Ecommerce",
    description: "Ecommerce SEO, shopping campaigns and checkout CRO.",
    image: "/images/case-urbanbasket.jpg",
    tags: ["Ecommerce", "PPC", "CRO"],
  },
];
