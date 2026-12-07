/**
 * Blog / Insights — educational digital marketing articles.
 * Drives /blog and every /blog/[slug] page.
 */

export interface BlogSection {
  heading: string;
  paragraphs: string[];
  list?: string[];
}

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  readTime: string;
  author: string;
  authorRole: string;
  image: string;
  tags: string[];
  content: BlogSection[];
}

export const blogPosts: BlogPost[] = [
  {
    slug: "seo-fundamentals-for-growing-brands",
    title: "SEO Fundamentals for Growing Brands: Where to Invest First",
    excerpt:
      "Technical health, intent-matched content and authority — the three pillars of sustainable organic growth, and how to sequence them on a limited budget.",
    category: "SEO",
    date: "2026-11-24",
    readTime: "8 min read",
    author: "Sara Malik",
    authorRole: "SEO & Content Director",
    image: "/images/blog-seo.jpg",
    tags: ["SEO", "Strategy", "Organic Growth"],
    content: [
      {
        heading: "Start with the foundation, not the tactics",
        paragraphs: [
          "When budgets are tight, the temptation is to chase tactics — a few keywords here, a link package there. Sustainable SEO works the other way around: fix the foundation first, then earn compounding returns on every effort that follows.",
          "The three pillars are technical health, content that matches search intent, and authority. Skip one and the other two underperform.",
        ],
      },
      {
        heading: "1. Technical health: make every page count",
        paragraphs: [
          "If search engines can't crawl, render and index your pages efficiently, nothing else matters. Prioritize these fixes before publishing more content:",
        ],
        list: [
          "Resolve indexation errors and orphan pages",
          "Improve Core Web Vitals — especially on mobile",
          "Add structured data to key page types",
          "Simplify site architecture so important pages sit close to the homepage",
        ],
      },
      {
        heading: "2. Intent-matched content: answer real questions",
        paragraphs: [
          "Map keywords to the buying journey: informational queries build awareness, comparison queries signal consideration, and transactional queries convert. One page, one intent — and cover each stage deliberately.",
          "Refresh existing content before creating new assets. Updating a page that already ranks between positions 5 and 20 is usually the fastest win available.",
        ],
      },
      {
        heading: "3. Authority: earn trust at the domain level",
        paragraphs: [
          "Links still matter, but quality and relevance beat volume. Digital PR, original data, partnerships and genuinely useful resources earn the kind of authority that lifts every page on your site.",
          "Think of authority as a rising tide: strong domains make every new page rank faster.",
        ],
      },
      {
        heading: "Sequencing the investment",
        paragraphs: [
          "Month one: audit and quick technical wins. Months two to three: content system and on-page optimization. Ongoing: authority building and content expansion. Measure rankings, qualified traffic and conversions — and revisit the roadmap every quarter as results and algorithms evolve.",
        ],
      },
    ],
  },
  {
    slug: "performance-marketing-budget-framework",
    title: "How to Build a Performance Marketing Budget That Actually Scales",
    excerpt:
      "A practical framework for allocating paid media budgets across channels, funnel stages and tests — without lighting money on fire.",
    category: "Performance Marketing",
    date: "2026-11-12",
    readTime: "7 min read",
    author: "Daniel Reyes",
    authorRole: "Head of Performance Marketing",
    image: "/images/blog-ppc.jpg",
    tags: ["PPC", "Google Ads", "Budgeting"],
    content: [
      {
        heading: "Budget follows economics, not benchmarks",
        paragraphs: [
          "Industry benchmark CPCs are interesting; your unit economics are what matter. Start from margin per sale, realistic close rates and the value of a lead — then work backwards to the maximum you can afford to acquire a customer.",
          "This single calculation tells you which channels can work, how fast you can scale, and when to stop.",
        ],
      },
      {
        heading: "Structure spend in three layers",
        paragraphs: ["A resilient paid budget is layered deliberately:"],
        list: [
          "Core capture (50–60%): high-intent search and shopping demand that converts now",
          "Demand creation (20–30%): paid social and video that build tomorrow's pipeline",
          "Experimentation (10–20%): new channels, creatives and audiences — ring-fenced and reviewed ruthlessly",
        ],
      },
      {
        heading: "Scale with proof, not optimism",
        paragraphs: [
          "Increase budgets on proven segments first — typically 15–20% steps — and watch cost per acquisition for a full conversion cycle before the next step. Sudden doubling of budgets resets learning phases and usually destroys efficiency.",
          "Equally important: a formal process for cutting spend. If a segment can't hit target economics after a genuine testing window, reallocate — sentiment is not a strategy.",
        ],
      },
      {
        heading: "Report on business outcomes",
        paragraphs: [
          "Clicks and CTR are diagnostics. Report on cost per qualified lead, return on ad spend and pipeline contribution. When every budget decision connects to revenue, scaling becomes a matter of arithmetic rather than argument.",
        ],
      },
    ],
  },
  {
    slug: "generative-engine-optimization-guide",
    title: "Generative Engine Optimization: Getting Your Business Cited by AI",
    excerpt:
      "AI assistants are the new research layer. Here's how GEO works, what AI engines look for, and how to make your brand part of the answer.",
    category: "AI & GEO",
    date: "2026-10-28",
    readTime: "9 min read",
    author: "Marcus Chen",
    authorRole: "AI Solutions Lead",
    image: "/images/blog-ai.jpg",
    tags: ["AI", "GEO", "Search"],
    content: [
      {
        heading: "Search behavior is shifting",
        paragraphs: [
          "Increasingly, buyers ask ChatGPT, Gemini and Perplexity before they open a Google tab. These assistants synthesize answers from the sources they trust — and being absent from those answers is the new form of invisibility.",
          "Generative Engine Optimization (GEO) is the practice of making your business understandable, credible and citable to these systems.",
        ],
      },
      {
        heading: "What AI engines reward",
        paragraphs: ["Patterns across generative systems point to consistent requirements:"],
        list: [
          "Clear entity information — who you are, what you do, where you operate",
          "Structured, semantically clean content that machines can parse",
          "Consistent facts across your site and trusted third-party sources",
          "Original evidence: data, comparisons, expert commentary",
          "Accessibility — content that loads fast and renders without JavaScript gymnastics",
        ],
      },
      {
        heading: "A practical GEO workflow",
        paragraphs: [
          "Start with a prompt audit: map the questions your buyers ask AI assistants and check whether you appear. Then close the gaps — restructure priority pages, add schema, publish comparison and FAQ content, and earn citations on the sources AI models reference most.",
          "Track visibility per prompt over time, the way you'd track keyword rankings. GEO is early today; the brands that build the habit now will own the answer layer tomorrow.",
        ],
      },
      {
        heading: "GEO complements SEO — it doesn't replace it",
        paragraphs: [
          "Everything that makes you citable by AI also makes you better for classical search. Structured content, authority and technical excellence compound across both. Invest once, win twice.",
        ],
      },
    ],
  },
  {
    slug: "conversion-rate-quick-wins",
    title: "7 Conversion Rate Quick Wins You Can Ship This Month",
    excerpt:
      "Before you spend another dollar on traffic, make your existing pages work harder. These are the fixes that reliably move conversion rates.",
    category: "CRO",
    date: "2026-10-09",
    readTime: "6 min read",
    author: "Ayesha Khan",
    authorRole: "Founder & Chief Strategist",
    image: "/images/blog-cro.jpg",
    tags: ["CRO", "UX", "Conversion"],
    content: [
      {
        heading: "Conversion is a clarity problem",
        paragraphs: [
          "Most pages that underconvert don't have a traffic problem — they have a clarity problem. Visitors arrive unsure what you do, whether it's for them, or what to do next. The fastest wins remove that uncertainty.",
        ],
      },
      {
        heading: "The checklist",
        paragraphs: ["Work through these in order — each one has repeatedly earned double-digit relative lifts in our audits:"],
        list: [
          "State the core offer in the first screen — literally, in one sentence",
          "Match landing page headlines to the ad or search query that brought the visitor",
          "Cut form fields to the minimum you can act on",
          "Add specific proof near the CTA — numbers, names, outcomes",
          "Make the primary CTA visually unique and action-labelled ('Get my quote', not 'Submit')",
          "Fix mobile speed and tap targets before anything cosmetic",
          "Add risk-reversal: guarantees, response-time promises, privacy reassurance",
        ],
      },
      {
        heading: "Then start testing properly",
        paragraphs: [
          "Quick wins give you the baseline lift. Structured A/B testing compounds it. Once these fixes are live, instrument your funnel, form hypotheses from behavioral data, and test the biggest assumptions first.",
          "Small, consistent improvements — 5% here, 8% there — beat heroic redesigns over the course of a year.",
        ],
      },
    ],
  },
  {
    slug: "social-media-content-system",
    title: "Building a Social Media Content System That Doesn't Burn Out",
    excerpt:
      "Consistency beats intensity. How to design content pillars, production workflows and repurposing loops that sustain growth.",
    category: "Social Media",
    date: "2026-09-22",
    readTime: "6 min read",
    author: "Hina Raza",
    authorRole: "Social & Creative Lead",
    image: "/images/blog-social.jpg",
    tags: ["Social Media", "Content", "Strategy"],
    content: [
      {
        heading: "Systems outlast sprints",
        paragraphs: [
          "Most social presence fades not for lack of ideas but for lack of a system. The brands that win show up consistently because their content engine is designed like a production line — predictable inputs, reliable outputs.",
        ],
      },
      {
        heading: "Design content pillars around your audience's questions",
        paragraphs: ["Three to five pillars keep the mix balanced without the blank-page problem:"],
        list: [
          "Educational — teach what your buyers need to understand",
          "Proof — results, behind-the-scenes, customer stories",
          "Perspective — opinions and points of view that define your brand",
          "Culture — the humans behind the work",
          "Promotion — offers and CTAs, used sparingly",
        ],
      },
      {
        heading: "Produce once, publish many times",
        paragraphs: [
          "A single pillar piece — a video, a report, a case study — should fragment into a week of native content: clips, carousels, quotes, threads. Batch production weekly and schedule ahead so publishing never depends on daily inspiration.",
        ],
      },
      {
        heading: "Measure what compounds",
        paragraphs: [
          "Track reach and engagement as signals, but review saves, shares, profile visits and website conversions as outcomes. Review monthly: double down on formats that earn both, and retire the rest without sentiment.",
        ],
      },
    ],
  },
  {
    slug: "marketing-automation-lead-nurturing",
    title: "Lead Nurturing: Why Most Leads Need Time, Not Pressure",
    excerpt:
      "Most leads aren't ready today. How lifecycle automation, scoring and timing turn quiet interest into revenue.",
    category: "Automation",
    date: "2026-09-03",
    readTime: "7 min read",
    author: "Daniel Reyes",
    authorRole: "Head of Performance Marketing",
    image: "/images/blog-automation.jpg",
    tags: ["Automation", "Email", "Lead Nurturing"],
    content: [
      {
        heading: "The follow-up gap",
        paragraphs: [
          "Research has long suggested only a small share of leads are sales-ready at first contact. Yet most businesses treat every lead the same — a quick call, maybe one email, then silence. The revenue sits in the follow-up gap.",
          "Marketing automation closes that gap systematically: structured journeys that educate, reassure and prompt at the right moments.",
        ],
      },
      {
        heading: "Design the journey, not just the email",
        paragraphs: ["A complete nurture system usually includes:"],
        list: [
          "Immediate value delivery — the resource or answer they asked for",
          "Educational sequences that address common objections",
          "Proof injections — case studies and results at key decision moments",
          "Behavioral triggers — page visits and content views that escalate priority",
          "Graceful handoff rules for sales-ready signals",
        ],
      },
      {
        heading: "Scoring: separate signal from noise",
        paragraphs: [
          "Lead scoring combines fit (company size, role, market) with behavior (pricing page visits, demo replays). Done well, it stops sales chasing the unready and starts surfacing the hidden opportunities quietly raising their hands.",
        ],
      },
      {
        heading: "Respect inboxes, earn responses",
        paragraphs: [
          "Nurturing is not nagging. Useful content, honest cadence and easy preference controls keep engagement high and unsubscribes low. The brands that treat attention as borrowed — not owned — are the ones whose emails still get opened in year three.",
        ],
      },
    ],
  },
];

export const getBlogPostBySlug = (slug: string) => blogPosts.find((p) => p.slug === slug);
