/**
 * Careers — openings and benefits (demonstration content).
 * Edit or extend openings here; the careers page reads from this file.
 */

export interface JobOpening {
  id: string;
  title: string;
  department: string;
  location: string;
  type: string;
  summary: string;
  responsibilities: string[];
  requirements: string[];
}

export const jobOpenings: JobOpening[] = [
  {
    id: "seo-specialist",
    title: "SEO Specialist",
    department: "Organic Growth",
    location: "Lahore, Pakistan · Hybrid",
    type: "Full-time",
    summary:
      "Join our organic growth team to run technical audits, build content strategies and drive measurable search performance for international clients.",
    responsibilities: [
      "Plan and execute SEO strategies across technical, on-page and off-page",
      "Run audits, keyword research and competitor analysis",
      "Collaborate with content and web teams on implementation",
      "Report on rankings, traffic and conversions with clear insights",
    ],
    requirements: [
      "2+ years of hands-on SEO experience",
      "Strong command of Search Console, GA4 and SEO tooling",
      "Excellent analytical and communication skills",
      "Experience with international or multi-market SEO is a plus",
    ],
  },
  {
    id: "performance-marketing-analyst",
    title: "Performance Marketing Analyst",
    department: "Paid Media",
    location: "Lahore, Pakistan · Hybrid",
    type: "Full-time",
    summary:
      "Manage and optimize paid campaigns across Google and Meta for brands worldwide — with a relentless focus on profitable growth.",
    responsibilities: [
      "Build, manage and optimize search and social campaigns",
      "Analyze performance data and run creative and audience tests",
      "Collaborate with designers and copywriters on ad creative",
      "Prepare transparent weekly and monthly performance reports",
    ],
    requirements: [
      "2+ years managing Google Ads and/or Meta Ads accounts",
      "Comfort with analytics, tagging and conversion tracking",
      "Spreadsheet-native and numerically rigorous",
      "Google Ads or Meta certification is a plus",
    ],
  },
  {
    id: "frontend-developer",
    title: "Frontend Developer (Next.js)",
    department: "Web & Experience",
    location: "Remote · PK timezone overlap",
    type: "Full-time",
    summary:
      "Build fast, accessible, conversion-focused websites with Next.js and React as part of our web engineering team.",
    responsibilities: [
      "Develop high-performance marketing sites and web apps",
      "Implement animations and interactive experiences with care for performance",
      "Collaborate with designers on component systems",
      "Own technical SEO and Core Web Vitals in builds",
    ],
    requirements: [
      "Strong React and Next.js experience (App Router)",
      "TypeScript and modern CSS (Tailwind) proficiency",
      "An eye for detail, motion and accessibility",
      "Experience with headless CMS platforms is a plus",
    ],
  },
  {
    id: "content-strategist",
    title: "Content Strategist",
    department: "Content & Creative",
    location: "Lahore, Pakistan · Hybrid",
    type: "Full-time",
    summary:
      "Turn audience insight into editorial strategy and content that earns rankings, trust and demand for our clients.",
    responsibilities: [
      "Develop content strategies and editorial calendars",
      "Brief and edit specialist writers",
      "Optimize content for search and AI answer engines",
      "Report on content performance and iterate",
    ],
    requirements: [
      "3+ years in content strategy or editorial roles",
      "Strong SEO content fundamentals",
      "Exceptional writing, editing and briefing skills",
      "B2B technology or SaaS experience is a plus",
    ],
  },
];

export const benefits = [
  {
    title: "Learn relentlessly",
    description: "Certifications, conferences and tooling budgets — we invest in people who want to master their craft.",
  },
  {
    title: "Work that matters",
    description: "Own meaningful projects for international brands, with real responsibility from day one.",
  },
  {
    title: "Flexible & hybrid",
    description: "Hybrid working in Lahore and remote-friendly roles with sensible collaboration hours.",
  },
  {
    title: "Grow with us",
    description: "Clear progression paths, mentorship and a culture that promotes from within.",
  },
  {
    title: "Competitive rewards",
    description: "Market-competitive salaries, performance bonuses and regular reviews.",
  },
  {
    title: "A team, not a factory",
    description: "Small senior teams, low ego, high standards — and people who genuinely help each other.",
  },
];
