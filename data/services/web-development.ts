import type { ServiceCategory } from "./types";

export const webDevelopmentCategory: ServiceCategory = {
  slug: "web-development",
  title: "Web Development Services",
  shortTitle: "Web Development",
  intro:
    "Websites engineered to look sharp, load fast and convert visitors. From WordPress and Shopify builds to landing pages, no-code platforms, redesigns and ongoing maintenance — More Visible builds web experiences that support real business goals.",
  metaTitle: "Web Development Services — WordPress, Shopify & More | More Visible",
  metaDescription:
    "Professional web development: CMS websites, e-commerce stores, business sites, landing pages, no-code development, redesign, speed optimization, maintenance and support.",
  subCategories: [
    {
      slug: "cms-development",
      title: "CMS Website Development",
      intro:
        "The right content management system, built the right way. We develop easy-to-manage websites on WordPress, Webflow, Wix and Squarespace — so your team stays in control after launch.",
      services: [
        {
          slug: "wordpress-development",
          title: "WordPress Development",
          desc: "Custom WordPress websites and themes — fast, secure and effortless to manage.",
          features: ["Custom theme development", "Gutenberg & editor setup", "Plugin configuration", "Speed optimization", "Security hardening", "Training & handover"],
          faqs: [
            { q: "Is WordPress secure?", a: "Yes — with proper configuration, hardening and maintenance. We build on clean foundations and keep everything updated." },
            { q: "Can we edit the site ourselves?", a: "Absolutely. We set up intuitive editing tools and include training so your team can manage content confidently." },
          ],
        },
        {
          slug: "webflow-development",
          title: "Webflow Development",
          desc: "Pixel-precise Webflow builds with clean structure, smooth interactions and visual CMS management.",
          features: ["Visual development", "CMS collections setup", "Interaction & animation design", "SEO structure", "Responsive perfection", "Editor training"],
          faqs: [
            { q: "Why choose Webflow?", a: "Webflow gives design precision, fast hosting and a visual CMS — ideal for marketing sites that need frequent updates." },
            { q: "Can Webflow handle a blog?", a: "Yes — Webflow CMS collections power blogs, case studies and any structured content your site needs." },
          ],
        },
        {
          slug: "wix-development",
          title: "Wix Development",
          desc: "Professional Wix websites configured properly — business-ready, discoverable and easy to run.",
          features: ["Custom Wix design", "Wix Editor & Velo setup", "SEO configuration", "Bookings & store apps", "Mobile optimization", "Editor handover"],
          faqs: [
            { q: "Is Wix good for business websites?", a: "For small businesses, yes — with professional configuration it performs well and is very easy to maintain." },
            { q: "Can you improve our existing Wix site?", a: "Yes — redesign, SEO and speed improvements on existing Wix sites are common projects for us." },
          ],
        },
        {
          slug: "squarespace-development",
          title: "Squarespace Development",
          desc: "Elegant Squarespace sites with custom styling beyond the templates — polished and on-brand.",
          features: ["Template customization", "Custom CSS & code blocks", "Scheduling & commerce setup", "SEO foundations", "Responsive refinement", "Training included"],
          faqs: [
            { q: "Can Squarespace sites be customized?", a: "Yes — with custom code injection and CSS we go well beyond template defaults while keeping the platform's simplicity." },
            { q: "Do you migrate sites to Squarespace?", a: "Yes — content migration and rebuilds onto Squarespace are included in this service." },
          ],
        },
      ],
    },
    {
      slug: "ecommerce-development",
      title: "E-commerce Development",
      intro:
        "Online stores built to sell — smooth shopping experiences, reliable checkout flows and the tools your business needs to grow revenue online.",
      services: [
        {
          slug: "shopify-development",
          title: "Shopify Development",
          desc: "Shopify stores built for conversion — custom themes, apps and checkout experiences that sell.",
          features: ["Custom theme development", "App integration & setup", "Conversion-focused UX", "Product & collection setup", "Payment & shipping config", "Store training"],
          faqs: [
            { q: "How long does a Shopify build take?", a: "Typical stores launch in 3–6 weeks depending on catalog size, customization and content readiness." },
            { q: "Can you migrate from WooCommerce to Shopify?", a: "Yes — we handle product, customer and order data migration with SEO-safe redirects." },
          ],
        },
        {
          slug: "woocommerce-development",
          title: "WooCommerce Development",
          desc: "Flexible WooCommerce stores on WordPress — customized, optimized and easy to manage.",
          features: ["Custom WooCommerce builds", "Plugin & payment setup", "Performance optimization", "Custom product types", "Subscription & booking extensions", "Admin training"],
          faqs: [
            { q: "Is WooCommerce scalable?", a: "Yes — with proper hosting and optimization WooCommerce runs everything from boutique shops to large catalogs." },
            { q: "Do you provide ongoing support?", a: "Yes — maintenance and support plans keep your store updated, backed up and secure." },
          ],
        },
        {
          slug: "magento-development",
          title: "Magento Development",
          desc: "Powerful Magento (Adobe Commerce) development for complex catalogs and serious volume.",
          features: ["Magento 2 development", "Custom module development", "Multi-store setup", "Performance tuning", "ERP & API integrations", "Upgrade support"],
          faqs: [
            { q: "When should we choose Magento?", a: "When you need deep customization, complex catalogs or multi-store management that simpler platforms can't handle." },
            { q: "Do you support existing Magento stores?", a: "Yes — audits, optimization, upgrades and module development for existing stores are all covered." },
          ],
        },
        {
          slug: "dropshipping-store-development",
          title: "Dropshipping Store Development",
          desc: "Launch-ready dropshipping stores — product sourcing setup, automated fulfillment and clean UX.",
          features: ["Store design & setup", "Supplier app integration", "Product import systems", "Automated order flow", "Trust & policy pages", "Launch checklists"],
          faqs: [
            { q: "Which platform do you use for dropshipping?", a: "Shopify and WooCommerce are our standard platforms — chosen based on your goals and supplier tooling." },
            { q: "Do you help with product selection?", a: "We advise on store structure and merchandising strategy, and integrate the sourcing tools you choose." },
          ],
        },
        {
          slug: "ecommerce-store-customization",
          title: "E-commerce Store Customization",
          desc: "Tailor your existing store to your exact needs — features, flows and design that fit your business.",
          features: ["Custom feature development", "Checkout customization", "Theme modifications", "Third-party integrations", "UX improvements", "QA & testing"],
          faqs: [
            { q: "Can you work with our existing store?", a: "Yes — most of our e-commerce work is customization and improvement of live stores." },
            { q: "Will custom changes survive platform updates?", a: "We build on supported extension points and document everything so your store stays maintainable." },
          ],
        },
      ],
    },
    {
      slug: "business-websites",
      title: "Business Website Development",
      intro:
        "Your website is your first impression. We build professional business websites that establish credibility instantly and guide visitors toward action.",
      services: [
        {
          slug: "business-websites",
          title: "Business Websites",
          desc: "Professional websites for growing businesses — clear messaging, clean design and built-in enquiry capture.",
          features: ["Custom design & build", "Service & lead pages", "Contact & inquiry flows", "SEO foundations", "Analytics setup", "Content support"],
          faqs: [
            { q: "How long does a business website take?", a: "Most business sites launch in 3–5 weeks from kickoff, depending on content readiness and page count." },
            { q: "Do you write the website content?", a: "Yes — professional copywriting is available, or we optimize content you provide." },
          ],
        },
        {
          slug: "corporate-websites",
          title: "Corporate Websites",
          desc: "Enterprise-grade corporate websites — scalable, accessible and built for stakeholder scrutiny.",
          features: ["Information architecture", "Design system development", "Multi-language support", "Governance & roles", "Compliance & accessibility", "Stakeholder-ready QA"],
          faqs: [
            { q: "Can you handle multi-stakeholder projects?", a: "Yes — structured review cycles and clear documentation keep corporate projects moving." },
            { q: "Do you meet accessibility standards?", a: "Accessibility is built into our process, and we can target WCAG compliance levels on request." },
          ],
        },
        {
          slug: "agency-websites",
          title: "Agency Websites",
          desc: "Showcase websites for agencies that win business — distinctive design, fast performance and case-study storytelling.",
          features: ["Portfolio & case study systems", "Distinctive art direction", "CMS-driven content", "Speed optimization", "Lead capture flows", "Easy team editing"],
          faqs: [
            { q: "Can the site grow with our portfolio?", a: "Yes — case studies, services and team pages are CMS-driven so your site evolves without developers." },
            { q: "Do you design custom animations?", a: "Yes — tasteful, performance-conscious interactions that elevate the experience without slowing it down." },
          ],
        },
        {
          slug: "portfolio-websites",
          title: "Portfolio Websites",
          desc: "Portfolio sites that put your work front and center — fast, beautiful and easy to update.",
          features: ["Project showcase systems", "Image optimization", "Filterable galleries", "Custom typography", "Contact & booking links", "Mobile-first design"],
          faqs: [
            { q: "How many projects can we showcase?", a: "Unlimited — portfolio systems are built to scale as your body of work grows." },
            { q: "Will large images slow the site down?", a: "No — automated image optimization keeps visual portfolios fast on every device." },
          ],
        },
        {
          slug: "personal-branding-websites",
          title: "Personal Branding Websites",
          desc: "A digital home for your personal brand — positioning, content and conversion in one clean site.",
          features: ["Brand-led design", "About & story pages", "Content & newsletter integration", "Speaking & media pages", "Lead magnet funnels", "SEO foundations"],
          faqs: [
            { q: "What pages does a personal brand site need?", a: "Home, about, services or offers, content, social proof and contact — built to tell your story and capture opportunities." },
            { q: "Can it integrate with my newsletter?", a: "Yes — email platform integration and lead magnets are standard." },
          ],
        },
      ],
    },
    {
      slug: "specialized-websites",
      title: "Specialized Website Development",
      intro:
        "Industry-specific websites with the features that sector actually needs — bookings, listings, courses and more.",
      services: [
        {
          slug: "real-estate-websites",
          title: "Real Estate Websites",
          desc: "Property websites with powerful search, listing management and lead capture built in.",
          features: ["MLS & listing integration", "Property search & filters", "Agent & agency pages", "Lead capture forms", "Map & neighborhood pages", "SEO for property searches"],
          faqs: [
            { q: "Can buyers search listings on the site?", a: "Yes — property search with filters for location, price, type and features is core to these builds." },
            { q: "Do you integrate with property portals?", a: "We integrate feeds and IDX/MLS options where available, plus manual listing management." },
          ],
        },
        {
          slug: "restaurant-websites",
          title: "Restaurant Websites",
          desc: "Restaurant sites that make mouths water — menus, reservations and mobile ordering that just work.",
          features: ["Menu management", "Reservation integration", "Location & hours pages", "Mobile ordering links", "Gallery & atmosphere design", "Local SEO setup"],
          faqs: [
            { q: "Can we update the menu ourselves?", a: "Yes — menus are CMS-driven so daily specials and price changes take seconds." },
            { q: "Do you integrate reservation systems?", a: "Yes — OpenTable, SevenRooms and similar platforms integrate cleanly." },
          ],
        },
        {
          slug: "booking-appointment-websites",
          title: "Booking & Appointment Websites",
          desc: "Let customers book themselves — scheduling, reminders and payments wired into your website.",
          features: ["Online booking systems", "Calendar & staff scheduling", "Automated reminders", "Deposit & payment collection", "Client management", "Mobile booking flows"],
          faqs: [
            { q: "Which booking tools do you support?", a: "Calendly, Acuity, Booksy, custom solutions and more — we match the tool to your workflow." },
            { q: "Can clients pay when booking?", a: "Yes — deposit and full-payment collection can be built into the booking flow." },
          ],
        },
        {
          slug: "directory-listing-websites",
          title: "Directory & Listing Websites",
          desc: "Directories that attract listings and traffic — searchable, monetizable and built to scale.",
          features: ["Listing & profile systems", "Search & filter architecture", "Membership & paid listings", "Review & rating systems", "Map integrations", "Submission workflows"],
          faqs: [
            { q: "Can we charge for listings?", a: "Yes — paid listings, featured placements and subscriptions are all supported." },
            { q: "How do directories get traffic?", a: "Built-in SEO structure for listing and category pages is a core part of every directory build." },
          ],
        },
        {
          slug: "membership-websites",
          title: "Membership Websites",
          desc: "Gated content and member experiences that build recurring revenue and community.",
          features: ["Membership tiers & access", "Payment & subscription setup", "Member dashboards", "Protected content systems", "Community integrations", "Onboarding flows"],
          faqs: [
            { q: "Which platforms handle memberships?", a: "WordPress with member plugins, Memberstack, or custom solutions depending on your scale and needs." },
            { q: "Can we drip content over time?", a: "Yes — scheduled content release and tier-based access are standard features." },
          ],
        },
        {
          slug: "lms-online-course-websites",
          title: "LMS / Online Course Websites",
          desc: "Learning platforms that deliver great courses — lessons, quizzes, certificates and student management.",
          features: ["Course & curriculum builders", "Video lesson hosting", "Quizzes & certificates", "Student dashboards", "Payment & enrollment", "Progress tracking"],
          faqs: [
            { q: "Which LMS platforms do you build on?", a: "LearnDash, Tutor LMS, Teachable-style setups and custom builds depending on requirements." },
            { q: "Can courses be sold as bundles?", a: "Yes — bundles, memberships, subscriptions and one-time purchases are all supported." },
          ],
        },
      ],
    },
    {
      slug: "landing-pages",
      title: "Landing Page Development",
      intro:
        "Single pages with a single job: convert. Every section is designed and tested to move visitors toward the action that matters.",
      services: [
        {
          slug: "lead-generation-landing-pages",
          title: "Lead Generation Landing Pages",
          desc: "Pages engineered for form fills — compelling offers, friction-free forms and trust built in.",
          features: ["Offer-focused layouts", "Optimized form design", "Trust & proof sections", "A/B test-ready builds", "CRM & webhook integration", "Speed optimization"],
          faqs: [
            { q: "What makes a landing page convert?", a: "Message match with the ad, one clear offer, minimal friction and strong proof — all built into our page templates." },
            { q: "Do you set up the form integrations?", a: "Yes — forms connect to your CRM, email platform or webhook of choice." },
          ],
        },
        {
          slug: "sales-landing-pages",
          title: "Sales Landing Pages",
          desc: "Long-form sales pages that build desire and close — storytelling, proof and smart persuasion.",
          features: ["Persuasive page architecture", "Story-driven copy structure", "Objection-handling sections", "Pricing & offer blocks", "Guarantee & CTA design", "Mobile-first layouts"],
          faqs: [
            { q: "Do you write the sales copy?", a: "Yes — conversion copywriting is available, or we structure and optimize your existing copy." },
            { q: "How long should a sales page be?", a: "As long as the decision requires. High-consideration offers need more persuasion than simple ones." },
          ],
        },
        {
          slug: "product-landing-pages",
          title: "Product Landing Pages",
          desc: "Product pages that sell — benefit-led design, feature storytelling and conversion-focused details.",
          features: ["Benefit-led hero sections", "Feature storytelling blocks", "Spec & comparison tables", "Social proof integration", "Pricing modules", "Upsell placements"],
          faqs: [
            { q: "Do you handle product photography?", a: "We art-direct and optimize your product visuals, and coordinate with your photography resources." },
            { q: "Can this integrate with our store?", a: "Yes — product landing pages connect to Shopify, WooCommerce and custom checkout flows." },
          ],
        },
        {
          slug: "conversion-focused-landing-pages",
          title: "Conversion-focused Landing Pages",
          desc: "Data-informed landing pages with testing built in — continuous improvement, continuous growth.",
          features: ["Research-informed design", "Analytics & heatmaps", "A/B test implementation", "Iterative optimization", "Funnel integration", "Performance reporting"],
          faqs: [
            { q: "Do you run ongoing optimization?", a: "Yes — after launch we analyze behavior and test improvements to keep conversion rates climbing." },
            { q: "What do you test first?", a: "Headlines, offers, form friction and CTA placement — the highest-leverage elements typically move first." },
          ],
        },
      ],
    },
    {
      slug: "no-code-development",
      title: "No-Code Development",
      intro:
        "Launch faster with modern no-code platforms — production-quality builds without the traditional development timeline.",
      services: [
        {
          slug: "framer-development",
          title: "Framer Development",
          desc: "Stunning Framer websites with rich interactions — designed and built in one seamless workflow.",
          features: ["Framer design & build", "Motion & interaction design", "CMS setup", "SEO configuration", "Localization setup", "Handover & training"],
          faqs: [
            { q: "Is Framer good for production sites?", a: "Yes — Framer hosts fast, ranks well and supports serious marketing sites with CMS and animations." },
            { q: "Can Framer sites be migrated later?", a: "Yes — content is exportable, and we design with clean structure so future moves are straightforward." },
          ],
        },
        {
          slug: "bubble-development",
          title: "Bubble Development",
          desc: "Powerful web applications built on Bubble — dashboards, marketplaces and SaaS without traditional code.",
          features: ["App architecture & design", "Database & workflow setup", "User accounts & permissions", "Payment integration", "Responsive app design", "Scaling guidance"],
          faqs: [
            { q: "What kind of apps can Bubble build?", a: "Marketplaces, SaaS tools, internal systems and community platforms — anything with user accounts and workflows." },
            { q: "Can Bubble apps scale?", a: "Yes with proper architecture. We build with growth in mind from day one." },
          ],
        },
        {
          slug: "softr-development",
          title: "Softr Development",
          desc: "Client portals and business tools on Softr — powered by your Airtable or SmartSuite data.",
          features: ["Portal & app design", "Airtable/SmartSuite integration", "User permissions & gating", "Payment & membership", "Workflow automation setup", "Training & support"],
          faqs: [
            { q: "What is Softr best for?", a: "Client portals, internal tools and lightweight marketplaces where your data already lives in Airtable or similar." },
            { q: "Do you set up the database too?", a: "Yes — data modeling and automation setup is part of every Softr project." },
          ],
        },
      ],
    },
    {
      slug: "redesign-optimization",
      title: "Website Redesign & Optimization",
      intro:
        "Your website should get better with age. Redesign and optimization services modernize the experience, sharpen the message and remove everything that costs you conversions.",
      services: [
        {
          slug: "website-redesign",
          title: "Website Redesign",
          desc: "Modern redesigns that keep your SEO equity — fresh experience, same rankings.",
          features: ["UX & visual redesign", "Content restructuring", "SEO-safe migration", "Mobile-first rebuilds", "Performance upgrades", "Staged launch planning"],
          faqs: [
            { q: "Will a redesign hurt our rankings?", a: "Not with proper migration. We preserve URLs, redirects and on-page equity so rankings carry over — often improving." },
            { q: "Can we redesign in stages?", a: "Yes — phased redesigns let you modernize priority pages first and spread the investment." },
          ],
        },
        {
          slug: "responsive-design",
          title: "Responsive Design",
          desc: "Flawless experiences on every screen — responsive design that respects mobile users.",
          features: ["Mobile-first layouts", "Cross-device testing", "Touch-friendly interactions", "Responsive typography", "Image & asset optimization", "Tablet refinement"],
          faqs: [
            { q: "What does responsive design mean?", a: "One website that adapts beautifully to every screen size — phones, tablets, laptops and large displays." },
            { q: "Do you test on real devices?", a: "Yes — emulators plus real-device testing across popular screen sizes." },
          ],
        },
        {
          slug: "mobile-optimization",
          title: "Mobile Optimization",
          desc: "Make your mobile experience as strong as your desktop — speed, usability and conversion on phones.",
          features: ["Mobile speed optimization", "Mobile UX improvements", "Tap target & form fixes", "Mobile conversion tuning", "Core Web Vitals fixes", "Mobile-first content hierarchy"],
          faqs: [
            { q: "Why is mobile optimization so important?", a: "Most traffic is mobile, and Google primarily ranks the mobile version of your site. Weak mobile experiences cost both." },
            { q: "How do you measure mobile improvements?", a: "Core Web Vitals, mobile engagement and mobile conversion rates tracked before and after." },
          ],
        },
        {
          slug: "website-speed-optimization",
          title: "Website Speed Optimization",
          desc: "Fast websites win — performance tuning that improves rankings, user experience and revenue.",
          features: ["Core Web Vitals optimization", "Image & asset compression", "Caching & CDN setup", "Code & script optimization", "Database & server tuning", "Speed monitoring"],
          faqs: [
            { q: "How fast should our website be?", a: "Under 2–3 seconds for a full load and passing Core Web Vitals — faster sites measurably convert better." },
            { q: "What results can we expect?", a: "We baseline your current speed and show clear before/after numbers after optimization." },
          ],
        },
        {
          slug: "ui-ux-improvements",
          title: "UI/UX Improvements",
          desc: "Sharpen your interface and user journeys — usability improvements that remove friction and build trust.",
          features: ["UX audit & recommendations", "Navigation improvements", "Form & checkout optimization", "Visual hierarchy refinement", "Design system updates", "Usability testing"],
          faqs: [
            { q: "How do you decide what to improve?", a: "Analytics data, user behavior and UX best practices combine to prioritize the changes with the biggest impact." },
            { q: "Do we need a full redesign?", a: "Often not. Targeted UI/UX improvements deliver outsized gains without a rebuild." },
          ],
        },
        {
          slug: "conversion-rate-optimization",
          title: "Conversion Rate Optimization",
          desc: "Turn more of your existing traffic into leads and sales — systematic, evidence-based optimization.",
          features: ["Funnel & behavior analysis", "A/B & split testing", "CRO audit programs", "Landing page optimization", "Checkout optimization", "Results dashboards"],
          faqs: [
            { q: "What is a good conversion rate?", a: "It varies by industry and traffic source — what matters is continuous, measurable improvement over your baseline." },
            { q: "How does the testing process work?", a: "We form hypotheses from data, test them properly, and keep the winners — building conversion gains month over month." },
          ],
        },
      ],
    },
    {
      slug: "maintenance-support",
      title: "Website Maintenance & Support",
      intro:
        "Websites need care. Maintenance and support keeps your site secure, updated, backed up and running smoothly — so you can focus on the business.",
      services: [
        {
          slug: "website-maintenance",
          title: "Website Maintenance",
          desc: "Ongoing care for your website — updates, monitoring and fixes handled proactively.",
          features: ["Core & plugin updates", "Uptime monitoring", "Security monitoring", "Content updates", "Monthly health reports", "Priority support"],
          faqs: [
            { q: "What's included in a maintenance plan?", a: "Updates, backups, security monitoring, uptime checks, small content changes and a monthly report — with support hours included." },
            { q: "Do you support sites you didn't build?", a: "Yes — we onboard and audit existing sites before starting maintenance." },
          ],
        },
        {
          slug: "website-security",
          title: "Website Security",
          desc: "Protect your website and your customers — hardening, monitoring and rapid response.",
          features: ["Security hardening", "Malware scanning", "SSL & firewall setup", "Login protection", "Security monitoring", "Incident response support"],
          faqs: [
            { q: "How do we know if our site is secure?", a: "Our security audit scans for malware, vulnerabilities and misconfigurations, then we fix what's found." },
            { q: "What if our site gets hacked?", a: "We offer emergency cleanup and then harden the site so it doesn't happen again." },
          ],
        },
        {
          slug: "bug-fixing",
          title: "Bug Fixing",
          desc: "Broken things, fixed fast — layout bugs, errors, forms and features that stopped working.",
          features: ["Error diagnosis", "Layout & display fixes", "Form & integration repairs", "Cross-browser fixes", "Mobile bug resolution", "Root-cause reporting"],
          faqs: [
            { q: "How quickly can you fix a bug?", a: "Critical issues get same-day attention on active support plans; most standard fixes land within 24–72 hours." },
            { q: "Do you guarantee the fix?", a: "Yes — we verify the fix across browsers and devices before closing the ticket." },
          ],
        },
        {
          slug: "backup-recovery",
          title: "Backup & Recovery",
          desc: "Never lose your website — automated backups and fast recovery when the worst happens.",
          features: ["Automated backup setup", "Offsite storage", "Recovery testing", "One-click restore points", "Migration-grade backups", "Disaster recovery planning"],
          faqs: [
            { q: "How often should a site be backed up?", a: "Daily for active sites, with real-time database backups for stores and high-change content." },
            { q: "How fast can you restore?", a: "With tested restore points, most sites recover within hours — sometimes minutes." },
          ],
        },
        {
          slug: "website-migration",
          title: "Website Migration",
          desc: "Move hosts, platforms or domains without losing traffic — careful migration with zero drama.",
          features: ["Host & platform migrations", "SEO-safe redirect mapping", "Data & content transfer", "Email & DNS management", "Post-migration testing", "Rollback safety planning"],
          faqs: [
            { q: "Will migration affect our SEO?", a: "Properly executed migrations preserve rankings. We map every URL, implement redirects and monitor closely after launch." },
            { q: "Can you move WordPress to Shopify?", a: "Yes — cross-platform migrations including content, products and customer data are routine for us." },
          ],
        },
        {
          slug: "plugin-theme-updates",
          title: "Plugin & Theme Updates",
          desc: "Keep your CMS, plugins and themes current — safely, tested and without breaking anything.",
          features: ["Staged update testing", "Plugin & theme updates", "Conflict resolution", "Version rollback safety", "Compatibility checks", "Update reporting"],
          faqs: [
            { q: "Why not just click update?", a: "Updates occasionally conflict with each other. We test on staging first so your live site never pays the price." },
            { q: "How often should updates run?", a: "Monthly at minimum for most sites; weekly for stores or high-security environments." },
          ],
        },
      ],
    },
  ],
};
