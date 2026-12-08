import type { ServiceCategory } from "./types";

export const seoCategory: ServiceCategory = {
  slug: "seo",
  title: "SEO Services",
  shortTitle: "SEO Services",
  intro:
    "Search engine optimization that makes your business visible where customers actually look — Google search, Google Maps, AI assistants and everywhere in between. More Visible covers the complete SEO stack: core on-page and technical work, local visibility, e-commerce growth, content and authority building, AI-era search optimization, and analytics you can act on.",
  metaTitle: "SEO Services — Core, Local, E-commerce & AI SEO | More Visible",
  metaDescription:
    "Complete SEO services: on-page, off-page, technical SEO, local SEO, e-commerce SEO, content and link building, AI SEO (GEO/AEO) and analytics. 2 years of hands-on organic growth experience.",
  subCategories: [
    {
      slug: "core-seo",
      title: "Core SEO",
      intro:
        "The foundations of organic growth. Core SEO covers everything that makes your website understandable to search engines and useful to people — from the structure of a single page to the health of the entire domain.",
      services: [
        {
          slug: "on-page-seo",
          title: "On-Page SEO",
          desc: "Optimize every page around what your customers search for — titles, headings, content, internal links and intent signals.",
          features: ["Title & meta tag optimization", "Header & content structure", "Internal linking strategy", "Image & media optimization", "Search intent alignment", "On-page audit reports"],
          faqs: [
            { q: "How long does on-page SEO take to show results?", a: "On-page improvements are usually picked up within days to weeks of crawling. Meaningful ranking movement typically appears within 1–3 months depending on competition and domain authority." },
            { q: "Do you rewrite our existing content?", a: "We optimize what already works and improve or rewrite what does not. Every change is recommended against real search intent, not guesswork." },
          ],
        },
        {
          slug: "off-page-seo",
          title: "Off-Page SEO",
          desc: "Build the authority signals that tell search engines your brand deserves to rank — quality mentions, links and reputation.",
          features: ["Authority link acquisition", "Brand mention building", "Competitor link gap analysis", "Outreach campaigns", "Reputation signals", "Monthly link reporting"],
          faqs: [
            { q: "Is off-page SEO just link building?", a: "Links are a major part, but off-page SEO also covers brand mentions, reputation signals, local citations and the overall authority footprint of your business across the web." },
            { q: "How do you build links safely?", a: "We earn placements through relevant content, genuine outreach and digital PR — never link farms or PBNs. Everything is editorial and future-proof." },
          ],
        },
        {
          slug: "technical-seo",
          title: "Technical SEO",
          desc: "Make sure search engines can crawl, render and index your site without friction — speed, structure and site health included.",
          features: ["Crawlability & indexation fixes", "Core Web Vitals optimization", "Structured data markup", "XML sitemaps & robots.txt", "Canonical & redirect management", "Mobile & rendering audits"],
          faqs: [
            { q: "What is included in a technical SEO fix?", a: "We audit crawlability, indexation, site speed, structured data, canonicals, redirects and rendering, then implement or document prioritized fixes with your developers." },
            { q: "Will technical SEO break our website?", a: "No. Changes are staged, tested and reversible. We coordinate with your developers and never push unreviewed changes to production." },
          ],
        },
        {
          slug: "seo-audit",
          title: "SEO Audit",
          desc: "A complete health check of your search presence — what's working, what's holding you back, and what to fix first.",
          features: ["Full-site technical audit", "On-page & content review", "Backlink profile analysis", "Competitor benchmarking", "Prioritized action roadmap", "Executive summary walkthrough"],
          faqs: [
            { q: "How long does an SEO audit take?", a: "A standard audit is delivered within 5–10 business days depending on site size, with a live walkthrough of findings and the prioritized roadmap." },
            { q: "Do I need an audit before starting SEO?", a: "It's the best starting point. The audit ensures budget goes to the changes that move the needle first instead of guesswork." },
          ],
        },
        {
          slug: "keyword-research",
          title: "Keyword Research",
          desc: "Find the exact terms your customers use — mapped to topics, funnel stages and realistic ranking opportunities.",
          features: ["Search intent mapping", "Search volume & difficulty analysis", "Topic cluster planning", "Long-tail opportunity mining", "SERP feature analysis", "Content-ready keyword map"],
          faqs: [
            { q: "How many keywords do you target?", a: "We prioritize impact over volume — typically a focused map of primary, secondary and long-tail terms organized into topic clusters your site can realistically win." },
            { q: "Do you include competitor keywords?", a: "Yes. Competitor keyword gap analysis is part of every research project so you can see where rivals get traffic you're missing." },
          ],
        },
        {
          slug: "competitor-analysis",
          title: "Competitor Analysis",
          desc: "Reverse-engineer what's working for the competitors outranking you — and turn it into your advantage.",
          features: ["Organic competitor benchmarking", "Keyword & content gap analysis", "Backlink gap research", "SERP & feature tracking", "Strategy teardowns", "Actionable opportunity report"],
          faqs: [
            { q: "Which competitors do you analyze?", a: "We identify both the businesses you consider rivals and the domains that actually outrank you for target searches — they are not always the same." },
            { q: "What do we get at the end?", a: "A clear report of where competitors win, why, and the specific opportunities for your site to close the gap." },
          ],
        },
        {
          slug: "content-seo",
          title: "Content SEO",
          desc: "Plan and optimize content that ranks and converts — built on search intent, topic depth and clear structure.",
          features: ["Content gap analysis", "Topic cluster architecture", "On-brief content optimization", "E-E-A-T strengthening", "Content refresh programs", "Editorial calendars"],
          faqs: [
            { q: "Do you write the content too?", a: "Yes. Content SEO can run as strategy-only or as a full writing service — briefs, drafts and optimization are all available under our SEO content writing service." },
            { q: "How do you measure content performance?", a: "Rankings, impressions, clicks, engagement and conversions per content cluster — reviewed monthly against the content plan." },
          ],
        },
        {
          slug: "international-seo",
          title: "International SEO",
          desc: "Rank in every market you sell to — with the right site structure, language targeting and regional signals.",
          features: ["Hreflang implementation", "Market & language targeting", "International site structure", "Regional content strategy", "Global duplicate control", "Market-specific reporting"],
          faqs: [
            { q: "Do we need a separate site per country?", a: "Not necessarily. We recommend the structure — subfolders, subdomains or separate domains — based on your markets, resources and CMS." },
            { q: "How does hreflang work?", a: "Hreflang tells search engines which language and regional version of a page to show each user, preventing wrong-country rankings and duplicate content issues." },
          ],
        },
      ],
    },
    {
      slug: "local-seo",
      title: "Local SEO",
      intro:
        "When customers search for services 'near me', your business should be the first one they find. Local SEO covers your Google Business Profile, map rankings, citations and the location signals that drive calls, visits and bookings.",
      services: [
        {
          slug: "local-seo-optimization",
          title: "Local SEO Optimization",
          desc: "Full local visibility management so nearby customers find you first in search and on Google Maps.",
          features: ["Local ranking strategy", "On-page local signals", "Review generation systems", "Local schema markup", "Map pack optimization", "Local visibility reporting"],
          faqs: [
            { q: "What is the Google Map Pack?", a: "The map pack is the map + three business listings shown above organic results for local searches. Local SEO is what gets (and keeps) you in that trio." },
            { q: "How fast do local SEO results appear?", a: "Profile improvements can produce movement within weeks. Competitive map-pack rankings typically build over 2–4 months of consistent optimization." },
          ],
        },
        {
          slug: "google-business-profile-optimization",
          title: "Google Business Profile Optimization",
          desc: "Turn your Google Business Profile into a lead channel — complete, active, and optimized to convert searchers.",
          features: ["Profile setup & verification", "Category & service optimization", "Photo & post management", "Q&A and attribute management", "Review response strategy", "Insights tracking"],
          faqs: [
            { q: "How often should a Google Business Profile be updated?", a: "We keep profiles active weekly — posts, photos, Q&A and offers — because freshness and engagement signals influence local visibility." },
            { q: "Can you manage multiple locations?", a: "Yes. We manage single and multi-location profiles with consistent NAP data and location-specific optimization." },
          ],
        },
        {
          slug: "google-maps-seo",
          title: "Google Maps SEO",
          desc: "Rank higher in Google Maps results with the proximity, relevance and prominence signals that matter.",
          features: ["Map ranking optimization", "Geo-signal strengthening", "Citation consistency checks", "Engagement signal building", "Local link development", "Rank tracking by area"],
          faqs: [
            { q: "Why do competitors outrank us on Maps?", a: "Usually a mix of proximity, profile completeness, review strength and citation consistency. We diagnose each factor and close the gaps." },
            { q: "Do you track map rankings by location?", a: "Yes — we use geo-grid tracking so you see exactly how you rank in each part of your service area, not just one average position." },
          ],
        },
        {
          slug: "local-citation-building",
          title: "Local Citation Building",
          desc: "Consistent business listings across the directories and platforms that reinforce your local authority.",
          features: ["Core directory submissions", "NAP consistency audit", "Niche & local directories", "Duplicate listing cleanup", "Data aggregator management", "Citation monitoring"],
          faqs: [
            { q: "What is NAP consistency and why does it matter?", a: "Name, Address and Phone must match everywhere. Inconsistent listings confuse search engines and weaken local rankings." },
            { q: "How many citations do we need?", a: "It depends on your market and competition. We prioritize the highest-authority general, local and industry directories first." },
          ],
        },
        {
          slug: "local-link-building",
          title: "Local Link Building",
          desc: "Earn links from local organizations, media and partners that build real community authority.",
          features: ["Local sponsorships & partnerships", "Community PR outreach", "Local resource link building", "Chamber & association listings", "Local content that earns links", "Placement reporting"],
          faqs: [
            { q: "Where do local links come from?", a: "Local news, community organizations, sponsorships, partner businesses, schools and local blogs — genuine placements, never paid link schemes." },
            { q: "How do local links help rankings?", a: "Local links build the prominence signal search engines weigh heavily for map and local pack results." },
          ],
        },
        {
          slug: "multi-location-seo",
          title: "Multi-Location SEO",
          desc: "Scalable local search strategy for businesses with many locations — consistent brand, distinct local wins.",
          features: ["Location page architecture", "Bulk profile management", "Localized content strategy", "Citation scaling systems", "Per-location reporting", "Brand-wide consistency"],
          faqs: [
            { q: "Should each location have its own page?", a: "Yes. Search engines rank individual location pages, so each location needs unique content, its own profile and local signals." },
            { q: "How do you report across locations?", a: "You get a portfolio view plus per-location detail — rankings, calls, direction requests and traffic for every branch." },
          ],
        },
      ],
    },
    {
      slug: "ecommerce-seo",
      title: "E-commerce SEO",
      intro:
        "Product and category pages that rank, load fast and convert. Whether you run Shopify, WooCommerce or Magento, e-commerce SEO turns browsing traffic into revenue.",
      services: [
        {
          slug: "shopify-seo",
          title: "Shopify SEO",
          desc: "Shopify-specific optimization — collections, products, site structure and apps configured for organic growth.",
          features: ["Collection & product optimization", "Shopify site structure", "App & theme audit", "Shopify speed optimization", "Schema for products", "Organic revenue tracking"],
          faqs: [
            { q: "Is Shopify good for SEO?", a: "Yes. Shopify handles the fundamentals well; the gains come from structure, collection strategy, content and speed — exactly what this service covers." },
            { q: "Can you fix duplicate content in Shopify?", a: "Yes — filtered URLs, product variants and pagination are common issues we resolve with canonicals, structure and controls." },
          ],
        },
        {
          slug: "woocommerce-seo",
          title: "WooCommerce SEO",
          desc: "WooCommerce optimization for WordPress stores — lean, fast and structured to rank.",
          features: ["WooCommerce product schema", "Category & archive optimization", "Plugin & performance audit", "Faceted navigation control", "Blog-to-product linking", "Rank & revenue reporting"],
          faqs: [
            { q: "Which SEO plugin do you use for WooCommerce?", a: "We work with the leading SEO plugins and tune them properly — configuration matters more than the brand of plugin." },
            { q: "Will optimization slow down our store?", a: "The opposite. Our WooCommerce SEO work includes performance optimization, which typically speeds the store up." },
          ],
        },
        {
          slug: "magento-seo",
          title: "Magento SEO",
          desc: "Enterprise-grade SEO for Magento stores — handling complex catalogs without losing crawl budget or rankings.",
          features: ["Catalog & taxonomy optimization", "Magento technical tuning", "Layered navigation handling", "Enterprise schema setup", "Migration-safe redirects", "Crawl budget management"],
          faqs: [
            { q: "Is Magento SEO different from other platforms?", a: "Yes — Magento's flexibility creates unique challenges like layered navigation and duplicate URLs that need platform-specific handling." },
            { q: "Do you work with Magento 2?", a: "Yes, we support Magento 2 stores, including multi-store and multi-language configurations." },
          ],
        },
        {
          slug: "product-page-seo",
          title: "Product Page SEO",
          desc: "Product pages built to rank and sell — intent-matched copy, rich results and conversion-focused structure.",
          features: ["Product copy optimization", "Product schema & rich results", "Image SEO & alt text", "Variant & SKU handling", "Review & rating markup", "Conversion-focused layouts"],
          faqs: [
            { q: "Should product descriptions be unique?", a: "Absolutely. Unique, benefit-led descriptions avoid manufacturer-duplicate penalties and give shoppers a reason to buy." },
            { q: "Do product reviews help SEO?", a: "Yes — review markup enables star ratings in search results and user content keeps pages fresh and trustworthy." },
          ],
        },
        {
          slug: "category-page-seo",
          title: "Category Page SEO",
          desc: "Category pages are your biggest ranking opportunity in e-commerce — we make them count.",
          features: ["Category content strategy", "Internal link sculpting", "Filter & faceted URL control", "Category schema", "Seasonal optimization", "Category rank tracking"],
          faqs: [
            { q: "Why are category pages so important?", a: "They capture high-volume 'category intent' searches like 'uPVC windows UK' — far more scalable than ranking individual products." },
            { q: "Should category pages have text content?", a: "Yes — useful intro content helps rankings and shoppers, and it's one of the fastest e-commerce SEO wins." },
          ],
        },
        {
          slug: "ecommerce-technical-seo",
          title: "E-commerce Technical SEO",
          desc: "Keep large stores fast, crawlable and index-ready as your catalog grows.",
          features: ["Crawl budget optimization", "Faceted navigation control", "Speed & Core Web Vitals", "Structured data at scale", "Indexation management", "Migration support"],
          faqs: [
            { q: "Our store has 10,000+ products — can you handle that?", a: "Yes. Large-catalog optimization is a core part of this service — templates, rules and automation keep optimization scalable." },
            { q: "What if our store is slow?", a: "Performance is included. Fast stores rank better and convert better, so speed fixes are part of every e-commerce technical engagement." },
          ],
        },
      ],
    },
    {
      slug: "content-link-building",
      title: "Content & Link Building",
      intro:
        "Content that earns attention and links that earn trust. This is how brands become the authority in their category — with editorial quality, topical depth and genuine digital PR.",
      services: [
        {
          slug: "seo-content-writing",
          title: "SEO Content Writing",
          desc: "Content written for people and optimized for search — research-backed, well-structured and built to rank.",
          features: ["Keyword-informed briefs", "Long-form & pillar content", "E-E-A-T optimized writing", "Optimized meta & headings", "Original research angles", "Performance tracking"],
          faqs: [
            { q: "Who writes the content?", a: "Specialist writers matched to your industry, working from keyword-informed briefs and reviewed by our SEO team before delivery." },
            { q: "How long should SEO content be?", a: "As long as it needs to be to cover the topic better than anything else ranking. Depth beats arbitrary word counts." },
          ],
        },
        {
          slug: "blog-seo",
          title: "Blog SEO",
          desc: "Turn your blog into a compounding traffic channel — every post planned, structured and linked to convert.",
          features: ["Editorial calendar strategy", "Topic cluster planning", "Post optimization", "Internal link frameworks", "Content refresh programs", "Blog traffic reporting"],
          faqs: [
            { q: "How often should we publish?", a: "Consistency beats volume. We recommend a cadence your team can sustain, then optimize every post to its full potential." },
            { q: "Can old blog posts be improved?", a: "Yes — refreshing existing content is often the fastest traffic win available and is part of our blog SEO program." },
          ],
        },
        {
          slug: "content-strategy",
          title: "Content Strategy",
          desc: "A clear plan for what to publish, why it matters and how it drives business goals — not content for content's sake.",
          features: ["Audience & intent research", "Topic cluster architecture", "Content calendars", "Channel planning", "Conversion pathway design", "Measurement frameworks"],
          faqs: [
            { q: "What makes a content strategy effective?", a: "Alignment between what your audience searches for and what your business sells, organized into clusters that build authority over time." },
            { q: "Do you manage the calendar?", a: "Yes — from strategy through briefs, scheduling and performance reviews." },
          ],
        },
        {
          slug: "content-optimization",
          title: "Content Optimization",
          desc: "Get more from content you already own — better rankings, better engagement and better conversion paths.",
          features: ["Content audit & scoring", "On-page re-optimization", "Featured snippet targeting", "Readability improvements", "CTA & conversion upgrades", "Decay recovery programs"],
          faqs: [
            { q: "How do you decide what to optimize first?", a: "By opportunity: pages ranking positions 4–15 with decent search volume typically deliver the fastest returns from optimization." },
            { q: "Will optimization change our brand voice?", a: "No. We refine structure, targeting and clarity while keeping your voice intact." },
          ],
        },
        {
          slug: "topical-authority-building",
          title: "Topical Authority Building",
          desc: "Own your topic in search with comprehensive coverage that makes your site the obvious expert.",
          features: ["Topic cluster design", "Pillar & supporting content", "Knowledge gap analysis", "Entity coverage expansion", "Internal authority flows", "Authority measurement"],
          faqs: [
            { q: "What is topical authority?", a: "It's search engines' assessment of how comprehensively and credibly your site covers a subject — built through connected, in-depth content clusters." },
            { q: "How long does it take to build?", a: "Authority compounds. Most brands see meaningful gains within 3–6 months of consistent cluster publishing." },
          ],
        },
        {
          slug: "link-building",
          title: "Link Building",
          desc: "Editorial links from real websites that move rankings — earned through value, not shortcuts.",
          features: ["Editorial link acquisition", "Resource & asset-led outreach", "Competitor link replication", "Broken link reclamation", "Quality-first vetting", "Transparent reporting"],
          faqs: [
            { q: "How many links do we need?", a: "Enough to close the authority gap with the pages you compete against. We model this per campaign instead of selling arbitrary counts." },
            { q: "Are your links safe for Google?", a: "Yes — every placement is editorial, relevant and earned. We never use link farms, PBNs or paid link networks." },
          ],
        },
        {
          slug: "guest-posting",
          title: "Guest Posting",
          desc: "Contribute expert content to relevant publications — building authority, referral traffic and strong links.",
          features: ["Target publication research", "Expert content creation", "Editorial outreach", "Author profile building", "Placement monitoring", "Performance reporting"],
          faqs: [
            { q: "How do you choose publications?", a: "By topical relevance, editorial standards and real audience engagement — never link-farm blogs dressed up as magazines." },
            { q: "Can we approve placements first?", a: "Yes. You approve every target site and every article before it goes live." },
          ],
        },
        {
          slug: "digital-pr",
          title: "Digital PR",
          desc: "Newsworthy stories and data that earn coverage and links from media your customers actually read.",
          features: ["Campaign ideation", "Data-led story creation", "Journalist outreach", "Newsroom asset design", "Coverage & link tracking", "Brand mention monitoring"],
          faqs: [
            { q: "What kind of stories earn coverage?", a: "Original data, expert commentary and genuinely newsworthy angles relevant to journalists' beats — not thinly-veiled adverts." },
            { q: "How does digital PR help SEO?", a: "Media links are among the strongest authority signals available, and coverage compounds brand search demand." },
          ],
        },
      ],
    },
    {
      slug: "ai-seo",
      title: "AI SEO & Search Optimization",
      intro:
        "Search is changing. People now ask ChatGPT, Google AI Overviews, Perplexity and other assistants for recommendations — and those answers cite sources. AI SEO makes sure your brand is one of them.",
      services: [
        {
          slug: "ai-seo",
          title: "AI SEO",
          desc: "Optimize your brand's visibility inside AI-generated answers across every major assistant and AI search surface.",
          features: ["AI visibility auditing", "Citation opportunity mapping", "Answer-first content structuring", "Entity & knowledge building", "AI mention tracking", "AI search reporting"],
          faqs: [
            { q: "How is AI SEO different from traditional SEO?", a: "The fundamentals still matter — AI assistants learn from the same web — but AI SEO adds answer-readiness, entity clarity and citation strategy for generative results." },
            { q: "Can you guarantee AI mentions?", a: "No one can guarantee how a model answers. We build the strongest possible citation footprint and track your presence across assistants." },
          ],
        },
        {
          slug: "generative-engine-optimization",
          title: "Generative Engine Optimization (GEO)",
          desc: "Get cited by ChatGPT, Gemini and AI search engines when they recommend businesses in your category.",
          features: ["Generative engine auditing", "Citation source mapping", "Answer-engine content design", "Source authority building", "Prompt-space research", "GEO performance tracking"],
          faqs: [
            { q: "What is GEO?", a: "Generative Engine Optimization is the practice of increasing the likelihood that AI systems cite or recommend your content when generating answers." },
            { q: "Which engines do you target?", a: "ChatGPT, Google AI Overviews/Gemini, Perplexity, Copilot and other major generative surfaces relevant to your market." },
          ],
        },
        {
          slug: "answer-engine-optimization",
          title: "Answer Engine Optimization (AEO)",
          desc: "Structure your content to win the direct answers — featured snippets, People Also Ask and voice results.",
          features: ["Question-target research", "Snippet-ready formatting", "FAQ & schema architecture", "Voice search optimization", "People Also Ask coverage", "Answer rank tracking"],
          faqs: [
            { q: "What is AEO?", a: "Answer Engine Optimization focuses on being the source that answers a question directly — in snippets, voice assistants and AI answers." },
            { q: "Does AEO replace SEO?", a: "No — it's an extension of it. Strong technical and content foundations remain the prerequisite for winning answers." },
          ],
        },
        {
          slug: "chatgpt-search-optimization",
          title: "ChatGPT Search Optimization",
          desc: "Build the presence that makes ChatGPT cite and recommend your business in conversation.",
          features: ["ChatGPT citation auditing", "Source-worthy content design", "Entity strengthening", "Recommendation trigger mapping", "Mention monitoring", "Ongoing optimization"],
          faqs: [
            { q: "How does ChatGPT choose what to cite?", a: "It draws on high-authority web sources and its index. Structured, credible, well-referenced content earns citations more often." },
            { q: "Do you track our ChatGPT mentions?", a: "Yes — we run prompt-based checks regularly and track how your brand appears across recommendation queries." },
          ],
        },
        {
          slug: "google-ai-overviews-optimization",
          title: "Google AI Overviews Optimization",
          desc: "Earn visibility inside Google's AI Overviews — the AI answers now shown for millions of searches.",
          features: ["AI Overview presence auditing", "Overview source analysis", "Answer-shaped content", "Topical authority reinforcement", "Overview tracking", "Strategy iteration"],
          faqs: [
            { q: "Can a site be featured in AI Overviews?", a: "Yes — Google cites web pages inside AI Overviews, and well-structured authoritative content is what earns those citations." },
            { q: "Do AI Overviews reduce clicks?", a: "They change click patterns. We optimize for both citation visibility and the clicks that follow, so you benefit either way." },
          ],
        },
        {
          slug: "perplexity-search-optimization",
          title: "Perplexity Search Optimization",
          desc: "Get your business surfaced and cited in Perplexity's answer engine and discovery feeds.",
          features: ["Perplexity presence auditing", "Citation opportunity research", "Content structuring for answers", "Authority reinforcement", "Mention tracking", "Continuous refinement"],
          faqs: [
            { q: "Why optimize for Perplexity specifically?", a: "Perplexity has a fast-growing user base of high-intent researchers and buyers, and it cites sources transparently — making citation wins trackable." },
            { q: "Is this separate from GEO?", a: "It's part of GEO, focused specifically on one of the most influential answer engines." },
          ],
        },
        {
          slug: "llm-optimization",
          title: "LLM Optimization",
          desc: "Shape how large language models understand, represent and recommend your brand.",
          features: ["Brand representation auditing", "Knowledge source alignment", "Entity consistency work", "Model-visible content design", "Representation monitoring", "Correction strategy"],
          faqs: [
            { q: "What can actually be influenced in an LLM?", a: "The training sources, retrieval sources and public information about your brand. We strengthen all three so models represent you accurately." },
            { q: "What if an AI has wrong info about us?", a: "We map the likely sources of the error and correct the public record — profiles, citations and authoritative content." },
          ],
        },
        {
          slug: "entity-seo",
          title: "Entity SEO",
          desc: "Make your brand a clear, connected entity in search — the knowledge layer behind modern SEO and AI.",
          features: ["Entity definition & mapping", "Knowledge panel strategy", "Schema & structured data", "Entity consistency across the web", "Semantic content structuring", "Entity strength monitoring"],
          faqs: [
            { q: "What is an entity in SEO?", a: "An entity is a distinct concept — like your brand, products or experts — that search engines understand and connect to attributes and topics." },
            { q: "How does entity SEO help?", a: "Clearer entities earn richer results, better AI representation and stronger topical rankings." },
          ],
        },
        {
          slug: "ai-search-visibility-optimization",
          title: "AI Search Visibility Optimization",
          desc: "A complete program for showing up wherever people now search — classic results, AI answers and chat assistants.",
          features: ["Cross-surface visibility audits", "Unified search + AI strategy", "Content for humans and models", "Citation & mention growth", "Multi-surface tracking dashboards", "Quarterly strategy reviews"],
          faqs: [
            { q: "Is AI search visibility a one-time project?", a: "No — answer engines evolve constantly. It works best as an ongoing program with regular tracking and iteration." },
            { q: "How do you measure AI visibility?", a: "Citation frequency, mention share and recommendation presence across a tracked set of prompts and engines, alongside classic ranking data." },
          ],
        },
      ],
    },
    {
      slug: "seo-analytics",
      title: "SEO Analytics & Reporting",
      intro:
        "If it can't be measured, it can't be improved. Analytics and reporting turns your SEO activity into decisions — clean tracking, clear dashboards and honest numbers.",
      services: [
        {
          slug: "google-search-console-management",
          title: "Google Search Console Management",
          desc: "Set up, monitor and act on the most important free data source in SEO.",
          features: ["Setup & verification", "Coverage & indexing monitoring", "Search performance analysis", "Issue resolution", "Enhancement tracking", "Monthly insight summaries"],
          faqs: [
            { q: "Why is Search Console important?", a: "It's Google's direct feedback on how your site performs in search — impressions, clicks, indexing issues and enhancement opportunities." },
            { q: "Do you fix the issues you find?", a: "Yes — we implement fixes or hand prioritized documentation to your developers, depending on your setup." },
          ],
        },
        {
          slug: "google-analytics-4-setup",
          title: "Google Analytics 4 Setup",
          desc: "Clean GA4 configuration that captures the events and conversions that matter to your business.",
          features: ["GA4 property setup", "Event & conversion configuration", "E-commerce tracking", "Channel & campaign tagging", "Custom exploration reports", "Data quality audits"],
          faqs: [
            { q: "Can you fix an existing GA4 setup?", a: "Yes — misconfigured events and conversions are common. We audit and repair existing properties as well as build new ones." },
            { q: "Do you handle e-commerce tracking?", a: "Yes — product views, add-to-carts and purchases are configured so organic revenue is measurable." },
          ],
        },
        {
          slug: "keyword-ranking-tracking",
          title: "Keyword Ranking Tracking",
          desc: "Accurate, location-aware rank tracking that shows real movement — not vanity averages.",
          features: ["Daily rank tracking", "Geo-grid local tracking", "Competitor rank monitoring", "SERP feature tracking", "Custom rank dashboards", "Movement alerts"],
          faqs: [
            { q: "How often are rankings checked?", a: "Daily for tracked terms, with weekly and monthly trend reporting showing movement in context." },
            { q: "Do you track rankings by city?", a: "Yes — especially for local businesses, where geo-grid tracking shows how you rank across your service area." },
          ],
        },
        {
          slug: "organic-traffic-analysis",
          title: "Organic Traffic Analysis",
          desc: "Understand where organic traffic comes from, what it does and where it leaks — then fix it.",
          features: ["Traffic segmentation analysis", "Landing page performance", "User behavior review", "Funnel & conversion analysis", "Anomaly investigation", "Growth opportunity mapping"],
          faqs: [
            { q: "What's included in a traffic analysis?", a: "Channel trends, landing page performance, engagement patterns and conversion paths — with clear explanations of what changed and why." },
            { q: "Do you analyze traffic beyond Google?", a: "Yes — Bing, AI assistants and referral sources are included where relevant to your business." },
          ],
        },
        {
          slug: "seo-performance-reporting",
          title: "SEO Performance Reporting",
          desc: "Reports that answer the question 'is it working?' — clear, honest and tied to business goals.",
          features: ["Custom KPI dashboards", "Monthly performance reports", "Executive summaries", "Progress against roadmap", "ROI & conversion tracking", "Quarterly strategy reviews"],
          faqs: [
            { q: "What does the monthly report cover?", a: "Rankings, traffic, conversions, completed work, next-month priorities and any risks — in plain language." },
            { q: "Can reports be branded?", a: "Yes — white-label reporting is available for agencies and partners." },
          ],
        },
        {
          slug: "conversion-tracking",
          title: "Conversion Tracking",
          desc: "Track every lead, call and sale back to the search that started it.",
          features: ["Goal & event configuration", "Call tracking integration", "Form & lead tracking", "Attribution modeling", "Cross-device tracking", "Dashboard integration"],
          faqs: [
            { q: "Why aren't our conversions showing in analytics?", a: "Usually missing or broken tracking configuration. We audit the full conversion path and repair the gaps." },
            { q: "Can you track phone calls from SEO?", a: "Yes — dynamic call tracking can attribute phone leads to their search source." },
          ],
        },
      ],
    },
  ],
};
