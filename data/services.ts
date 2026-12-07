/**
 * Service catalogue — the single source of truth for every service page.
 * Each entry drives its dedicated route (see /app/<slug>/page.tsx) and the
 * services overview page. Edit copy here, not inside components.
 */

export interface SubService {
  title: string;
  description: string;
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
}

export interface ServiceStat {
  value: number;
  suffix: string;
  label: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface Service {
  slug: string;
  path: string;
  num: string;
  category: string;
  title: string;
  shortTitle: string;
  tagline: string;
  /** Hero + meta description (~155 chars) */
  metaDescription: string;
  heroPoints: string[];
  intro: string;
  introSecondary: string;
  highlights: SubService[];
  deliverables: string[];
  process: ProcessStep[];
  stats: ServiceStat[];
  faqs: FaqItem[];
  related: string[];
}

export const services: Service[] = [
  {
    slug: "seo",
    path: "/seo",
    num: "01",
    category: "Organic Growth",
    title: "Search Engine Optimization",
    shortTitle: "SEO Services",
    tagline: "Be found first — and chosen first.",
    metaDescription:
      "Technical, on-page, off-page and local SEO services that grow rankings, organic traffic and qualified enquiries for brands worldwide.",
    heroPoints: ["Technical & on-page SEO", "Local SEO", "Ecommerce SEO", "Authority building"],
    intro:
      "Search is where buying decisions begin. Our SEO programs make sure More Visible clients are found first and chosen first — with technically flawless websites, content that matches real search intent and authority signals that search engines trust. We treat SEO as a compounding growth channel: every fix, every asset and every link keeps working long after the campaign month ends.",
    introSecondary:
      "We start with a forensic audit of your site health, keyword landscape and competitors, then build a roadmap sequenced by impact. Expect clear monthly reporting on rankings, traffic quality, conversions and revenue contribution — never vanity metrics.",
    highlights: [
      {
        title: "Technical SEO",
        description:
          "Crawlability, indexation, site speed, Core Web Vitals, structured data and architecture — the foundations that let every other SEO effort scale.",
      },
      {
        title: "On-Page SEO",
        description:
          "Keyword mapping, intent-matched content, internal linking, metadata and schema that make each page relevant, readable and rankable.",
      },
      {
        title: "Off-Page SEO & Authority",
        description:
          "Digital PR, strategic link earning and brand mentions that build the trust signals search engines reward — no spam, no shortcuts.",
      },
      {
        title: "Local SEO",
        description:
          "Google Business Profile optimization, local citations, review strategy and location pages that win 'near me' searches and store visits.",
      },
      {
        title: "Ecommerce SEO",
        description:
          "Category and product page optimization, faceted navigation control and shopping-feed visibility that turn searches into sales.",
      },
      {
        title: "Content & AEO",
        description:
          "Answer Engine Optimization and content clusters that capture featured snippets, People Also Ask and AI overviews.",
      },
    ],
    deliverables: [
      "Full technical SEO audit with prioritized fix list",
      "Keyword strategy and content roadmap",
      "Optimized metadata, headings and schema markup",
      "Monthly authority and link-building campaigns",
      "Google Business Profile management (local plans)",
      "Transparent monthly performance reporting",
    ],
    process: [
      {
        step: "01",
        title: "Audit & Benchmark",
        description:
          "We benchmark your technical health, rankings, traffic quality and competitor positions to establish an honest starting point.",
      },
      {
        step: "02",
        title: "Strategy & Roadmap",
        description:
          "Keywords are mapped to the buying journey, quick technical wins are sequenced first, and a 6–12 month roadmap is agreed with you.",
      },
      {
        step: "03",
        title: "Implement & Publish",
        description:
          "Our specialists fix the site, ship optimized pages and publish intent-matched content on a consistent editorial calendar.",
      },
      {
        step: "04",
        title: "Build Authority",
        description:
          "Digital PR, partnerships and content marketing earn links and mentions that lift the whole domain.",
      },
      {
        step: "05",
        title: "Measure & Compound",
        description:
          "Monthly reviews track rankings, conversions and pipeline impact, and the roadmap adapts to algorithm and market changes.",
      },
    ],
    stats: [
      { value: 6, suffix: "mo", label: "Typical horizon for significant organic growth" },
      { value: 150, suffix: "+", label: "Technical checks per audit" },
      { value: 1, suffix: "", label: "Dedicated SEO strategist per account" },
      { value: 100, suffix: "%", label: "Transparency — you own every asset" },
    ],
    faqs: [
      {
        question: "How long does SEO take to show results?",
        answer:
          "Technical fixes can move impressions within weeks, but meaningful ranking and traffic growth typically compounds over 3–6 months. Timelines depend on your site's history, competition and the speed of implementation. We agree realistic milestones up front and report progress monthly.",
      },
      {
        question: "Do you guarantee first-page rankings?",
        answer:
          "No credible agency can guarantee a specific position — search engines change constantly and no one controls them. What we do guarantee is rigorous execution, transparent reporting and a strategy built on proven, sustainable practices.",
      },
      {
        question: "What is the difference between on-page and off-page SEO?",
        answer:
          "On-page SEO covers everything on your site: content, keywords, metadata, internal links and structured data. Off-page SEO builds authority outside your site through links, mentions and PR. Both are essential — strong on-page work makes off-page effort pay off.",
      },
      {
        question: "Do you work with businesses outside Pakistan?",
        answer:
          "Yes. More Visible is based in Pakistan and serves clients worldwide across North America, Europe, the Middle East and Asia-Pacific. Campaigns are planned for your target markets, languages and time zones.",
      },
    ],
    related: ["content-marketing", "ai-solutions", "conversion-rate-optimization"],
  },
  {
    slug: "performance-marketing",
    path: "/performance-marketing",
    num: "02",
    category: "PPC & Performance",
    title: "Performance Marketing",
    shortTitle: "Performance Marketing",
    tagline: "Every click accountable. Every dollar working.",
    metaDescription:
      "Google Ads, Meta Ads, LinkedIn and YouTube performance marketing managed for leads, sales and return on ad spend — not vanity clicks.",
    heroPoints: ["Google Ads", "Meta Ads", "LinkedIn & YouTube", "ROAS optimization"],
    intro:
      "Performance marketing should be the most accountable line in your budget. We plan, launch and optimize paid campaigns across Google, Meta, LinkedIn and YouTube with one obsession: profitable growth. Media planning, creative testing, audience strategy and landing page optimization work together so more of your spend reaches people ready to act.",
    introSecondary:
      "You get disciplined budget allocation, weekly optimization cycles and reporting that connects spend to leads, sales and return on ad spend. When something underperforms, we say so — and we fix it.",
    highlights: [
      {
        title: "Google Ads",
        description:
          "Search, Performance Max, Shopping and Display campaigns structured for control, relevance and efficient acquisition.",
      },
      {
        title: "Meta Ads",
        description:
          "Facebook and Instagram campaigns with creative testing frameworks, full-funnel audience strategies and robust tracking.",
      },
      {
        title: "LinkedIn & B2B Ads",
        description:
          "Account-based targeting and lead-gen formats that reach decision-makers without burning budget on the wrong audience.",
      },
      {
        title: "YouTube & Video Ads",
        description:
          "Skippable, in-feed and Shorts campaigns that build demand and drive action with performance creative.",
      },
      {
        title: "Landing Page Optimization",
        description:
          "Message-matched landing pages and continuous CRO that turn paid traffic into enquiries and sales.",
      },
      {
        title: "Measurement & Attribution",
        description:
          "Server-ready tracking, conversion modeling and dashboards that show what spend truly drives revenue.",
      },
    ],
    deliverables: [
      "Channel and budget plan mapped to your goals",
      "Campaign build, tracking and launch",
      "Weekly optimization and creative testing",
      "Landing page recommendations and A/B tests",
      "Monthly performance and ROAS reporting",
      "Quarterly strategy reviews",
    ],
    process: [
      {
        step: "01",
        title: "Discovery & Goals",
        description:
          "We define commercial targets — cost per lead, ROAS, pipeline value — and audit existing accounts and tracking.",
      },
      {
        step: "02",
        title: "Media Planning",
        description:
          "Channels, audiences, budgets and creative angles are planned around your margins and sales cycle.",
      },
      {
        step: "03",
        title: "Build & Launch",
        description:
          "Campaigns, ads, extensions and conversion tracking are built with clean structure and QA'd before launch.",
      },
      {
        step: "04",
        title: "Optimize Weekly",
        description:
          "Search terms, placements, audiences, bids and creatives are refined against real conversion data.",
      },
      {
        step: "05",
        title: "Scale What Works",
        description:
          "Winning combinations get more budget, underperformers get cut, and reporting keeps every decision transparent.",
      },
    ],
    stats: [
      { value: 7, suffix: "d", label: "Typical time to first campaign launch" },
      { value: 3, suffix: "x", label: "Testing cadence — creatives refreshed continuously" },
      { value: 24, suffix: "h", label: "Alert response on account anomalies" },
      { value: 100, suffix: "%", label: "Ad account ownership stays with you" },
    ],
    faqs: [
      {
        question: "What budgets do you work with?",
        answer:
          "We manage campaigns from lean starter budgets to six-figure monthly spends. During consultation we recommend a budget range based on your market's cost-per-click economics and the results you need — and we scale only when the numbers justify it.",
      },
      {
        question: "How quickly can paid campaigns generate leads?",
        answer:
          "Paid search and social can drive traffic within days of launch. The first two to four weeks are typically a learning and testing phase where we gather conversion data, then performance improves as optimization compounds.",
      },
      {
        question: "Do you charge a percentage of ad spend?",
        answer:
          "We offer both flat-fee and spend-based management models and explain the trade-offs openly. Whatever the model, you always keep full ownership of your ad accounts, pixels and data.",
      },
      {
        question: "What do you need from us to start?",
        answer:
          "Access to existing ad accounts and analytics (or permission to create them), clarity on your offer and margins, and one point of contact for approvals. We handle the rest — tracking, structure, creative briefs and optimization.",
      },
    ],
    related: ["conversion-rate-optimization", "lead-generation", "video-marketing"],
  },
  {
    slug: "ai-solutions",
    path: "/ai-solutions",
    num: "03",
    category: "Applied AI",
    title: "AI Solutions",
    shortTitle: "AI Solutions",
    tagline: "Make AI useful for your business.",
    metaDescription:
      "Practical AI marketing solutions: automation, generative engine optimization, conversational AI and campaign intelligence that make growth smarter.",
    heroPoints: ["AI-powered marketing", "GEO & AI search", "Intelligent automation", "Conversational AI"],
    intro:
      "AI works best when it solves a clear business problem. More Visible helps you apply it across marketing, search, automation and customer journeys — improving efficiency and supporting better decisions while keeping people firmly in control. No hype, no science projects: just practical systems that save time and create growth.",
    introSecondary:
      "From making your brand visible inside ChatGPT and AI assistants, to automating repetitive marketing operations, to building conversational agents that qualify leads around the clock — our AI Hub connects intelligent tools to real commercial outcomes.",
    highlights: [
      {
        title: "AI-Powered Marketing",
        description:
          "Use AI to improve targeting, content planning and campaign decisions — helping your team move faster while keeping strategy human-led.",
      },
      {
        title: "Generative Engine Optimization",
        description:
          "Structure and strengthen your content so ChatGPT, Gemini and AI search assistants understand, cite and recommend your business.",
      },
      {
        title: "Intelligent Automation",
        description:
          "Automate repetitive marketing and operational tasks, connect systems and free your team for work that needs human attention.",
      },
      {
        title: "Conversational AI",
        description:
          "Chat and WhatsApp agents that answer questions, capture leads and hand off to your team with full context — 24/7.",
      },
      {
        title: "Campaign Intelligence",
        description:
          "AI-assisted forecasting, budget planning and anomaly detection across your paid media — with specialists making the final call.",
      },
      {
        title: "AI-Ready Websites",
        description:
          "Websites structured for search engines and AI systems: semantic markup, fresh data and personalization where it earns its keep.",
      },
    ],
    deliverables: [
      "AI opportunity assessment for your marketing stack",
      "GEO audit and implementation roadmap",
      "Automation workflows and system integrations",
      "Conversational agent design, build and training",
      "AI-assisted reporting and forecasting dashboards",
      "Team enablement and governance guidelines",
    ],
    process: [
      {
        step: "01",
        title: "Identify the Problem",
        description:
          "We map where AI can remove friction or unlock growth — starting from business outcomes, not technology.",
      },
      {
        step: "02",
        title: "Design the System",
        description:
          "Tools, data flows and human touchpoints are designed so the solution is reliable, measurable and maintainable.",
      },
      {
        step: "03",
        title: "Build & Integrate",
        description:
          "We implement, connect and test — from prompt systems and retrieval sources to CRM and analytics integrations.",
      },
      {
        step: "04",
        title: "Train Your Team",
        description:
          "Your people learn to run, review and improve the system, with clear guidelines on quality and governance.",
      },
      {
        step: "05",
        title: "Refine with Data",
        description:
          "Performance is monitored and the system tuned continuously — AI earns its place by proving impact.",
      },
    ],
    stats: [
      { value: 8, suffix: "", label: "Practical AI use-cases we implement" },
      { value: 30, suffix: "%+", label: "Typical time saved on repetitive marketing tasks" },
      { value: 24, suffix: "/7", label: "Conversational agent availability" },
      { value: 1, suffix: "", label: "Clear goal per AI project — impact first" },
    ],
    faqs: [
      {
        question: "Is AI going to replace your team's work?",
        answer:
          "No — AI handles repetitive analysis and drafting; our strategists make the decisions. That combination produces faster execution without sacrificing judgment, brand safety or quality.",
      },
      {
        question: "What is Generative Engine Optimization (GEO)?",
        answer:
          "GEO is the practice of making your business understandable and citable to AI answer engines like ChatGPT, Gemini and Perplexity. It combines structured content, entity clarity, authoritative sources and technical accessibility so AI assistants recommend you accurately.",
      },
      {
        question: "How do you keep AI outputs on-brand and accurate?",
        answer:
          "Every system we build includes source grounding, review checkpoints and human approval where it matters. We define tone, claims and compliance rules up front, then measure output quality over time.",
      },
      {
        question: "How long does an AI project take?",
        answer:
          "Focused use-cases like a GEO audit or a WhatsApp agent can go live in 2–6 weeks. Broader automation programs are delivered in phases so you see value early and often.",
      },
    ],
    related: ["marketing-automation", "seo", "lead-generation"],
  },
  {
    slug: "social-media-marketing",
    path: "/social-media-marketing",
    num: "04",
    category: "Community & Content",
    title: "Social Media Marketing",
    shortTitle: "Social Media Marketing",
    tagline: "Turn attention into community — and community into customers.",
    metaDescription:
      "Social media strategy, content, community management and paid social campaigns that build brand presence and drive measurable results.",
    heroPoints: ["Platform strategy", "Content creation", "Community management", "Paid social"],
    intro:
      "Your audience lives on social media — and they judge brands by the quality of their presence. We build platform-specific strategies, thumb-stopping content and genuine community engagement that expand reach, deepen trust and drive meaningful customer action across Instagram, Facebook, LinkedIn, TikTok and YouTube.",
    introSecondary:
      "Organic and paid work together in our approach: content earns attention, paid amplifies what resonates, and community management converts conversations into relationships. You get a consistent brand voice and reporting tied to business goals, not just likes.",
    highlights: [
      {
        title: "Social Strategy",
        description:
          "Channel selection, audience research, content pillars and posting cadence aligned with your commercial goals.",
      },
      {
        title: "Content Creation",
        description:
          "Scroll-stopping design, short-form video, carousels and copy produced monthly and adapted natively per platform.",
      },
      {
        title: "Community Management",
        description:
          "Daily monitoring, replies, DMs and reputation care that turn followers into advocates.",
      },
      {
        title: "Paid Social Campaigns",
        description:
          "Full-funnel Meta, LinkedIn and TikTok campaigns with creative testing and conversion tracking.",
      },
      {
        title: "Influencer & Creator Partnerships",
        description:
          "Vetted creators and collaborations that add credibility and reach to launches and always-on programs.",
      },
      {
        title: "Social Listening & Reporting",
        description:
          "Trend monitoring, competitor tracking and dashboards that connect social activity to traffic, leads and sales.",
      },
    ],
    deliverables: [
      "Monthly content calendar and creative assets",
      "Platform-optimized copy, design and video",
      "Community management and response playbooks",
      "Paid social campaign management",
      "Influencer collaboration coordination",
      "Monthly analytics and insight reports",
    ],
    process: [
      {
        step: "01",
        title: "Listen & Learn",
        description:
          "We audit your current presence, audience behavior and competitors to find the real opportunity.",
      },
      {
        step: "02",
        title: "Plan the Content System",
        description:
          "Content pillars, formats and cadence are designed into a calendar you can see and shape.",
      },
      {
        step: "03",
        title: "Create & Publish",
        description:
          "Our creative team produces on-brand assets and publishes natively on every platform.",
      },
      {
        step: "04",
        title: "Engage & Amplify",
        description:
          "Community management builds relationships while paid social scales winning content.",
      },
      {
        step: "05",
        title: "Review & Evolve",
        description:
          "Monthly insights shape the next cycle — what worked gets repeated and refined.",
      },
    ],
    stats: [
      { value: 4, suffix: "+", label: "Core platforms supported natively" },
      { value: 30, suffix: "d", label: "Content calendar planned ahead" },
      { value: 1, suffix: "", label: "Dedicated social strategist per brand" },
      { value: 100, suffix: "%", label: "Original, on-brand creative production" },
    ],
    faqs: [
      {
        question: "Which social platforms should my business be on?",
        answer:
          "It depends on where your audience spends time and how they buy. B2B brands often win on LinkedIn and YouTube; consumer brands on Instagram, TikTok and Facebook. We recommend the smallest set of platforms that can drive real results, then do them exceptionally well.",
      },
      {
        question: "How much content do you produce each month?",
        answer:
          "Plans typically include 12–20+ pieces of monthly content across formats — posts, reels, stories, carousels and short video — scaled to your goals and budget.",
      },
      {
        question: "Can you handle both organic and paid social?",
        answer:
          "Yes, and we believe they perform best together. Organic content builds trust and creative learnings; paid social scales what works to precise audiences with trackable conversions.",
      },
      {
        question: "How do you measure social media success?",
        answer:
          "We track reach and engagement as leading indicators, but judge success by website traffic, enquiries, conversions and revenue influence — the metrics that matter to your business.",
      },
    ],
    related: ["video-marketing", "content-marketing", "performance-marketing"],
  },
  {
    slug: "web-development",
    path: "/web-development",
    num: "05",
    category: "Web & Experience",
    title: "Web Design & Development",
    shortTitle: "Web Development",
    tagline: "Websites engineered to be seen — and to convert.",
    metaDescription:
      "Custom web design and development: fast, SEO-friendly, conversion-focused websites and ecommerce stores built for growth.",
    heroPoints: ["UX & UI design", "Custom development", "Ecommerce builds", "SEO-ready architecture"],
    intro:
      "Your website is your hardest-working salesperson. We design and build fast, accessible and SEO-friendly websites around your business goals, audience needs and conversion journeys — seamless experiences that turn visitors into meaningful opportunities on every device.",
    introSecondary:
      "Every build ships with clean semantic code, technical SEO foundations, analytics and performance budgets baked in. From marketing sites to ecommerce stores and web applications, we build platforms your team can actually grow with.",
    highlights: [
      {
        title: "UX & UI Design",
        description:
          "Research-led wireframes and premium interfaces that guide visitors confidently toward action.",
      },
      {
        title: "Custom Development",
        description:
          "Modern, maintainable builds with Next.js, React and headless CMS options — fast, secure and scalable.",
      },
      {
        title: "Ecommerce Development",
        description:
          "Shopify and custom storefronts optimized for product discovery, checkout and repeat purchase.",
      },
      {
        title: "SEO-Ready Foundations",
        description:
          "Semantic markup, schema, speed and crawl-friendly architecture shipped as standard, not as an afterthought.",
      },
      {
        title: "Conversion-Focused Builds",
        description:
          "Clear CTAs, trust signals, smart forms and testing hooks designed to maximize enquiries and sales.",
      },
      {
        title: "Care & Support",
        description:
          "Ongoing maintenance, security updates, performance monitoring and iterative improvements after launch.",
      },
    ],
    deliverables: [
      "UX sitemap, wireframes and interactive prototype",
      "Responsive UI design system",
      "Production-grade development and QA",
      "CMS setup and team training",
      "Technical SEO and performance optimization",
      "Launch support and ongoing care plans",
    ],
    process: [
      {
        step: "01",
        title: "Discover",
        description:
          "Goals, audiences, content and technical requirements are mapped in a focused workshop.",
      },
      {
        step: "02",
        title: "Architect & Design",
        description:
          "Sitemap, wireframes and high-fidelity design are iterated with you before a line of code is written.",
      },
      {
        step: "03",
        title: "Develop & Integrate",
        description:
          "Clean, component-based development with CMS, analytics and third-party integrations.",
      },
      {
        step: "04",
        title: "Test & Launch",
        description:
          "Cross-device QA, performance passes, SEO checks and a structured launch checklist.",
      },
      {
        step: "05",
        title: "Grow",
        description:
          "Post-launch monitoring, CRO experiments and content support keep the site compounding value.",
      },
    ],
    stats: [
      { value: 90, suffix: "+", label: "Target Lighthouse performance score" },
      { value: 3, suffix: "x", label: "Faster than typical bloated page builders" },
      { value: 100, suffix: "%", label: "Responsive — tested across every device class" },
      { value: 30, suffix: "d", label: "Typical launch window for a marketing site" },
    ],
    faqs: [
      {
        question: "How long does a website project take?",
        answer:
          "A focused marketing site typically launches in 4–8 weeks depending on page count and content readiness. Ecommerce and custom platforms run longer — we provide a clear timeline after discovery.",
      },
      {
        question: "Which technologies do you build with?",
        answer:
          "We specialize in Next.js and React with headless CMS options, and we build Shopify storefronts for ecommerce. We choose technology for performance, maintainability and your team's needs — not trends.",
      },
      {
        question: "Will our team be able to update the website?",
        answer:
          "Yes. Every build includes a user-friendly CMS and training so your team can edit content, publish blogs and manage pages without developer help.",
      },
      {
        question: "Do you redesign existing websites?",
        answer:
          "Absolutely. We audit your current site's UX, speed and SEO, preserve what works, and rebuild what's holding growth back — protecting rankings through careful migration.",
      },
    ],
    related: ["seo", "conversion-rate-optimization", "content-marketing"],
  },
  {
    slug: "lead-generation",
    path: "/lead-generation",
    num: "06",
    category: "Pipeline & Demand",
    title: "Lead Generation",
    shortTitle: "Lead Generation",
    tagline: "Fill your pipeline with people ready to talk.",
    metaDescription:
      "B2B and B2C lead generation services: demand generation, funnel design, landing pages and marketing automation that build qualified pipelines.",
    heroPoints: ["Demand generation", "Funnel design", "Marketing automation", "Sales enablement"],
    intro:
      "Growth stalls without a predictable flow of qualified opportunities. Our lead generation programs combine demand creation, high-intent capture and conversion systems to build sales pipelines that your team can actually close — from first touch to booked call.",
    introSecondary:
      "We align marketing and sales around one funnel: targeted campaigns attract the right accounts, optimized landing pages and offers convert them, and nurture automation keeps them warm until they are ready. Every lead is tracked, scored and reported.",
    highlights: [
      {
        title: "Demand Generation",
        description:
          "Multi-channel campaigns and content that create awareness and preference among your ideal customers.",
      },
      {
        title: "Funnel & Offer Design",
        description:
          "Lead magnets, offers and landing pages engineered around how your buyers actually decide.",
      },
      {
        title: "Paid Acquisition",
        description:
          "Google, Meta and LinkedIn lead campaigns optimized for cost per qualified lead — not raw volume.",
      },
      {
        title: "Marketing Automation & Nurturing",
        description:
          "Email sequences, lead scoring and CRM workflows that move prospects from interest to intent.",
      },
      {
        title: "Sales Enablement",
        description:
          "Call scripts, follow-up templates and dashboards so sales teams close more of what marketing delivers.",
      },
      {
        title: "Lead Quality Management",
        description:
          "Continuous feedback loops between sales and marketing to raise qualification rates over time.",
      },
    ],
    deliverables: [
      "Ideal-customer profile and channel plan",
      "Lead capture funnels and landing pages",
      "Campaign creative and media management",
      "Email nurture and automation sequences",
      "CRM integration and lead scoring",
      "Pipeline and cost-per-lead reporting",
    ],
    process: [
      {
        step: "01",
        title: "Define the Target",
        description:
          "We profile your best customers, buying triggers and objections to aim every campaign precisely.",
      },
      {
        step: "02",
        title: "Build the Funnel",
        description:
          "Offers, landing pages, forms and tracking are built as one connected conversion system.",
      },
      {
        step: "03",
        title: "Launch Campaigns",
        description:
          "Paid and organic demand programs launch with tight targeting and strong creative.",
      },
      {
        step: "04",
        title: "Nurture & Qualify",
        description:
          "Automation and scoring keep prospects warm and hand sales only the conversations worth having.",
      },
      {
        step: "05",
        title: "Optimize the Pipeline",
        description:
          "Cost per lead, quality rates and close rates are reviewed together to compound efficiency.",
      },
    ],
    stats: [
      { value: 5, suffix: "", label: "Funnel stages we design and optimize" },
      { value: 2, suffix: "x", label: "Focus — quality over raw lead volume" },
      { value: 100, suffix: "%", label: "Leads tracked through to pipeline value" },
      { value: 1, suffix: "", label: "Shared dashboard for sales and marketing" },
    ],
    faqs: [
      {
        question: "What is the difference between lead generation and demand generation?",
        answer:
          "Demand generation creates awareness and preference among audiences who don't yet know you. Lead generation captures the interest of people already in-market. The strongest programs do both, feeding one funnel.",
      },
      {
        question: "Do you guarantee a number of leads per month?",
        answer:
          "We set realistic volume and quality targets based on your market economics and budget — but we never promise fixed numbers no one can honestly guarantee. We report transparently against agreed benchmarks.",
      },
      {
        question: "Can you integrate with our CRM?",
        answer:
          "Yes. We integrate with HubSpot, Salesforce, Zoho, Pipedrive and most major CRMs so every lead flows automatically into your sales process with full attribution.",
      },
      {
        question: "How do you ensure lead quality?",
        answer:
          "Tight targeting, qualifying forms, lead scoring and — most importantly — continuous feedback from your sales team. We optimize toward qualified opportunities and revenue, not form fills.",
      },
    ],
    related: ["performance-marketing", "marketing-automation", "conversion-rate-optimization"],
  },
  {
    slug: "video-marketing",
    path: "/video-marketing",
    num: "07",
    category: "Film & Motion",
    title: "Video Marketing",
    shortTitle: "Video Marketing",
    tagline: "Stories in motion that move people to act.",
    metaDescription:
      "Video marketing services: brand films, explainers, testimonial videos, social video and video advertising campaigns that engage and convert.",
    heroPoints: ["Brand & corporate films", "Explainer videos", "Social video", "Video advertising"],
    intro:
      "Video is the most powerful format for earning attention and trust. We plan, produce and distribute high-impact video content — from brand films and product explainers to social-first shorts and performance video ads — that engage audiences and drive action across every channel.",
    introSecondary:
      "Strategy comes first: every video we make has a job to do, a platform to live on and a metric to move. Full production, motion design and AI-assisted workflows let us deliver cinematic quality at a pace that feeds always-on marketing.",
    highlights: [
      {
        title: "Brand & Corporate Films",
        description:
          "Cinematic storytelling that captures your mission, people and difference in a film audiences remember.",
      },
      {
        title: "Explainer & Product Videos",
        description:
          "Clear, compelling explainers and demos that turn complex offers into easy decisions.",
      },
      {
        title: "Social & Short-Form Video",
        description:
          "Reels, Shorts and TikTok content engineered for the feed — hooks, pacing and captions that hold attention.",
      },
      {
        title: "Testimonial & Case Videos",
        description:
          "Authentic customer stories that provide the proof buyers need at the moment of decision.",
      },
      {
        title: "Video Advertising",
        description:
          "YouTube, Meta and TikTok video campaigns with performance creative and precise targeting.",
      },
      {
        title: "Motion Design & Animation",
        description:
          "2D/3D animation, UI motion and graphic packages that keep every video unmistakably on-brand.",
      },
    ],
    deliverables: [
      "Video strategy and creative concept",
      "Scripting, storyboarding and pre-production",
      "Full shoot production and direction",
      "Editing, motion design and sound",
      "Platform-optimized exports and cutdowns",
      "Distribution and paid amplification",
    ],
    process: [
      {
        step: "01",
        title: "Strategy & Concept",
        description:
          "We define the audience, the message and the action — then develop creative concepts to match.",
      },
      {
        step: "02",
        title: "Script & Storyboard",
        description:
          "Every frame is planned before production to protect budget, timeline and impact.",
      },
      {
        step: "03",
        title: "Produce & Shoot",
        description:
          "Professional crews, direction and capture — or AI-assisted production where it fits the concept.",
      },
      {
        step: "04",
        title: "Edit & Animate",
        description:
          "Editing, color, motion graphics and sound design turn footage into finished stories.",
      },
      {
        step: "05",
        title: "Publish & Amplify",
        description:
          "Platform-optimized publishing and paid distribution put your video in front of the right eyes.",
      },
    ],
    stats: [
      { value: 6, suffix: "+", label: "Video formats produced in-house" },
      { value: 3, suffix: "", label: "Aspect ratios delivered per campaign" },
      { value: 1, suffix: "", label: "Creative team — strategy to final cut" },
      { value: 100, suffix: "%", label: "Original footage and design" },
    ],
    faqs: [
      {
        question: "How much does a video production cost?",
        answer:
          "Costs vary with concept, shoot days and animation complexity. Social-first content can start modestly, while brand films require larger crews and timelines. We scope transparently around your goals and budget.",
      },
      {
        question: "How long does production take?",
        answer:
          "Typical projects run 2–6 weeks from brief to final delivery. Simple social videos can turn around in days; multi-scene brand films need longer pre-production and shoot schedules.",
      },
      {
        question: "Do you use AI in video production?",
        answer:
          "Where it genuinely helps — motion assists, versioning, localization and concepting — yes, always with human creative direction and quality control. Cinematic production remains craft-first.",
      },
      {
        question: "Can you help promote the videos too?",
        answer:
          "Yes. Every video can ship with a distribution plan: organic publishing, paid amplification across YouTube and social, and performance tracking through to conversions.",
      },
    ],
    related: ["social-media-marketing", "performance-marketing", "content-marketing"],
  },
  {
    slug: "content-marketing",
    path: "/content-marketing",
    num: "08",
    category: "Content & Authority",
    title: "Content Marketing",
    shortTitle: "Content Marketing",
    tagline: "Content that earns attention, trust and rankings.",
    metaDescription:
      "Content marketing strategy, SEO content, thought leadership and digital PR that build authority, traffic and demand for your brand.",
    heroPoints: ["Content strategy", "SEO content", "Thought leadership", "Digital PR"],
    intro:
      "Great content is the engine behind SEO, social, email and sales enablement. We build content systems — strategy, production and distribution — that position your brand as the obvious expert, attract qualified search traffic and give every other marketing channel more fuel.",
    introSecondary:
      "From cornerstone guides and landing pages to research reports and executive thought leadership, everything we publish is mapped to search demand and business goals, and structured for humans and AI answer engines alike.",
    highlights: [
      {
        title: "Content Strategy",
        description:
          "Audience research, topic clusters and editorial planning mapped to the buyer journey and search demand.",
      },
      {
        title: "SEO Content Production",
        description:
          "Briefs, articles, guides and landing pages written by specialists and optimized to rank and convert.",
      },
      {
        title: "Thought Leadership",
        description:
          "Executive bylines, research and POV content that build credibility in your category.",
      },
      {
        title: "Digital PR & Distribution",
        description:
          "Outreach, data stories and partnerships that earn links, mentions and referral traffic.",
      },
      {
        title: "Content Refresh & Optimization",
        description:
          "Audits and updates that revive existing assets — often the fastest growth lever available.",
      },
      {
        title: "AI-Ready Content Structure",
        description:
          "Semantically structured content that answer engines can parse, cite and recommend accurately.",
      },
    ],
    deliverables: [
      "Content audit and gap analysis",
      "Quarterly editorial roadmap",
      "SEO briefs and production-ready content",
      "Design assets and visual formatting",
      "Digital PR and outreach campaigns",
      "Performance reporting by asset",
    ],
    process: [
      {
        step: "01",
        title: "Audit & Research",
        description:
          "We analyze demand, competitors and your existing library to find the biggest opportunities.",
      },
      {
        step: "02",
        title: "Plan the System",
        description:
          "Clusters, calendars and distribution channels are designed to work together.",
      },
      {
        step: "03",
        title: "Produce",
        description:
          "Specialist writers and designers create content with rigorous briefs and editorial standards.",
      },
      {
        step: "04",
        title: "Distribute",
        description:
          "Every asset is amplified through SEO, social, email and PR — not just published and forgotten.",
      },
      {
        step: "05",
        title: "Measure & Refresh",
        description:
          "Performance data drives the next quarter's plan and keeps existing content compounding.",
      },
    ],
    stats: [
      { value: 12, suffix: "+", label: "Content formats across the funnel" },
      { value: 4, suffix: "", label: "Distribution channels per asset on average" },
      { value: 100, suffix: "%", label: "Original writing by domain specialists" },
      { value: 1, suffix: "", label: "Editorial lead accountable for quality" },
    ],
    faqs: [
      {
        question: "How is content marketing different from SEO?",
        answer:
          "SEO makes your content findable; content marketing gives people a reason to find, trust and choose you. They are strongest together — technically excellent content that matches search intent wins on both fronts.",
      },
      {
        question: "How often should we publish?",
        answer:
          "Consistency beats volume. For most growing brands, 4–8 substantial assets a month — properly researched, optimized and distributed — outperform daily thin posts. We match cadence to your goals and resources.",
      },
      {
        question: "Do you use AI to write content?",
        answer:
          "AI assists with research, outlines and optimization, but every published piece is shaped, written and edited by human specialists. Quality, accuracy and original viewpoint are non-negotiable.",
      },
      {
        question: "How do you measure content performance?",
        answer:
          "We track rankings and organic traffic, engagement and assisted conversions, plus backlinks and share of voice — always tied back to the goal each asset was created to serve.",
      },
    ],
    related: ["seo", "social-media-marketing", "ai-solutions"],
  },
  {
    slug: "conversion-rate-optimization",
    path: "/conversion-rate-optimization",
    num: "09",
    category: "Experience & CRO",
    title: "Conversion Rate Optimization",
    shortTitle: "Conversion Optimization",
    tagline: "More results from the traffic you already have.",
    metaDescription:
      "Conversion rate optimization services: UX audits, A/B testing, landing pages and analytics that turn more visitors into leads and customers.",
    heroPoints: ["UX & funnel audits", "A/B testing", "Landing page design", "Behavioral analytics"],
    intro:
          "The fastest growth often hides in your existing traffic. Our CRO program finds and removes the friction that stops visitors from converting — through behavioral analytics, structured experimentation and landing page experiences that make the next step obvious.",
    introSecondary:
      "We combine quantitative data (analytics, funnels) with qualitative insight (session replay, user feedback) to form hypotheses, then test them rigorously. Winners are rolled out with statistical confidence and documented for your team.",
    highlights: [
      {
        title: "Funnel & UX Audits",
        description:
          "Heuristic and data-driven reviews of every step between landing and conversion, with prioritized fixes.",
      },
      {
        title: "A/B & Multivariate Testing",
        description:
          "Structured experiment programs that measure real impact — no guessing, no 'red button' myths.",
      },
      {
        title: "Landing Page Design",
        description:
          "Message-matched pages for campaigns and SEO, built for clarity, speed and action.",
      },
      {
        title: "Behavioral Analytics",
        description:
          "Session replay, heatmaps and event tracking that reveal what users actually do.",
      },
      {
        title: "Form & Checkout Optimization",
        description:
          "Friction audits and redesigns of the moments where money is won or lost.",
      },
      {
        title: "Personalization",
        description:
          "Audience-based experiences and dynamic content that serve the right message to the right visitor.",
      },
    ],
    deliverables: [
      "Conversion audit with prioritized opportunity list",
      "Analytics and heatmap implementation",
      "Experiment roadmap and test plan",
      "Landing page design and build",
      "Test implementation and analysis",
      "Monthly experiment reports and rollouts",
    ],
    process: [
      {
        step: "01",
        title: "Measure",
        description:
          "We instrument funnels and gather behavioral data to see exactly where and why visitors drop.",
      },
      {
        step: "02",
        title: "Hypothesize",
        description:
          "Insights become ranked hypotheses with projected impact and effort.",
      },
      {
        step: "03",
        title: "Experiment",
        description:
          "A/B tests run with proper sample sizes and clean implementation across devices.",
      },
      {
        step: "04",
        title: "Learn & Roll Out",
        description:
          "Winners ship permanently, losers teach us — every result is documented.",
      },
      {
        step: "05",
        title: "Compound",
        description:
          "A continuous testing culture keeps lifting conversion rates quarter after quarter.",
      },
    ],
    stats: [
      { value: 100, suffix: "%", label: "Decisions backed by data, not opinions" },
      { value: 2, suffix: "x", label: "Typical test cadence per month" },
      { value: 1, suffix: "", label: "Experiment backlog kept current" },
      { value: 30, suffix: "d", label: "First insight-to-impact cycle" },
    ],
    faqs: [
      {
        question: "How much can conversion rates realistically improve?",
        answer:
          "It depends on your baseline, traffic volume and the friction present. Well-run CRO programs commonly deliver double-digit relative improvements over time — applied to existing traffic, that's often the cheapest growth available.",
      },
      {
        question: "How much traffic do we need for A/B testing?",
        answer:
          "Statistical testing needs enough conversions per variation to reach confidence — as a rough guide, hundreds of conversions per month per key page. With lower traffic we lean more on qualitative research and iterative design.",
      },
      {
        question: "Is CRO only for ecommerce?",
        answer:
          "Not at all. B2B lead-gen sites, SaaS trials, booking flows and local service businesses all benefit — anywhere a visitor has to take a defined action.",
      },
      {
        question: "Can you work with our existing website?",
        answer:
          "Yes. Most CRO work happens on existing sites without a redesign. We test through your current stack and only recommend rebuilds when the evidence justifies it.",
      },
    ],
    related: ["web-development", "performance-marketing", "lead-generation"],
  },
  {
    slug: "marketing-automation",
    path: "/marketing-automation",
    num: "10",
    category: "Lifecycle & CRM",
    title: "Marketing Automation",
    shortTitle: "Marketing Automation",
    tagline: "Always-on journeys that nurture while you sleep.",
    metaDescription:
      "Marketing automation services: lifecycle email, CRM integration, lead scoring and workflow automation that turn leads into customers.",
    heroPoints: ["Lifecycle email", "CRM integration", "Lead scoring", "Workflow automation"],
    intro:
      "Most leads aren't ready today — they're ready eventually. Marketing automation keeps your brand present through that window: lifecycle emails, smart workflows, lead scoring and CRM integration that deliver the right message at the right moment, automatically.",
    introSecondary:
      "We design the journeys, build the logic and integrate the systems so nothing leaks between marketing and sales. The result is more revenue from the same leads, and a marketing operation that scales without adding headcount.",
    highlights: [
      {
        title: "Lifecycle Email Programs",
        description:
          "Welcome, nurture, onboarding, win-back and post-purchase flows that build revenue on autopilot.",
      },
      {
        title: "CRM Integration & Hygiene",
        description:
          "HubSpot, Salesforce, Zoho and more — connected cleanly with reliable data flows and deduplication.",
      },
      {
        title: "Lead Scoring & Segmentation",
        description:
          "Behavioral and demographic scoring that routes sales-ready leads instantly and keeps the rest warming.",
      },
      {
        title: "Workflow Automation",
        description:
          "Multi-step workflows across email, SMS, ads and internal tasks — replacing repetitive manual work.",
      },
      {
        title: "Reporting & Attribution",
        description:
          "Dashboards that show which journeys create revenue and where automation improves efficiency.",
      },
      {
        title: "Deliverability & Compliance",
        description:
          "Authentication, list health and GDPR/consent-aware practices that protect your sender reputation.",
      },
    ],
    deliverables: [
      "Lifecycle journey map and automation strategy",
      "Email templates and copy production",
      "Platform setup, integration and migration",
      "Lead scoring and segmentation models",
      "Workflow builds and QA",
      "Ongoing optimization and reporting",
    ],
    process: [
      {
        step: "01",
        title: "Map the Journey",
        description:
          "We chart every stage from first touch to loyal customer and identify where automation helps most.",
      },
      {
        step: "02",
        title: "Connect the Stack",
        description:
          "CRM, forms, ads and analytics are integrated so data flows reliably in one direction: forward.",
      },
      {
        step: "03",
        title: "Build the Flows",
        description:
          "Emails, branching logic and scoring are built and tested across real scenarios.",
      },
      {
        step: "04",
        title: "Launch & Monitor",
        description:
          "Flows go live with deliverability checks and alerting on anomalies.",
      },
      {
        step: "05",
        title: "Optimize Continuously",
        description:
          "Conversion rates per flow, list health and pipeline contribution are reviewed and improved monthly.",
      },
    ],
    stats: [
      { value: 8, suffix: "+", label: "Core lifecycle flows typically deployed" },
      { value: 100, suffix: "%", label: "Consent-aware, compliant data practices" },
      { value: 1, suffix: "", label: "Source of truth — your CRM" },
      { value: 24, suffix: "/7", label: "Journeys running while your team rests" },
    ],
    faqs: [
      {
        question: "Which marketing automation platforms do you support?",
        answer:
          "We work with HubSpot, ActiveCampaign, Mailchimp, Klaviyo, Brevo, Zoho and others — and we'll recommend the right fit for your scale rather than the biggest logo.",
      },
      {
        question: "Do we need a CRM before starting?",
        answer:
          "It helps but isn't mandatory. We can implement a lightweight CRM alongside automation so lead data is captured properly from day one.",
      },
      {
        question: "How long until automation is live?",
        answer:
          "Core welcome and nurture flows can go live within 2–4 weeks. Complex multi-system programs with scoring and migrations typically run 6–10 weeks in phases.",
      },
      {
        question: "How do you handle data privacy and consent?",
        answer:
          "All programs are built around lawful consent, clear preferences and easy unsubscribe. We follow GDPR-aligned best practices and keep list hygiene and authentication healthy.",
      },
    ],
    related: ["lead-generation", "ai-solutions", "content-marketing"],
  },
];

/** Helper lookups */
export const getServiceBySlug = (slug: string) => services.find((s) => s.slug === slug);
export const getServicesBySlugs = (slugs: string[]) =>
  slugs.map((slug) => getServiceBySlug(slug)).filter((s): s is Service => Boolean(s));
