/**
 * AI Hub capabilities — drives the AI solutions pages and homepage AI section.
 */

export interface AiCapability {
  num: string;
  title: string;
  description: string;
  href: string;
  useCases: string[];
}

export const aiCapabilities: AiCapability[] = [
  {
    num: "01",
    title: "AI-Powered Marketing",
    description:
      "Use AI to improve targeting, content planning and campaign decisions — helping your team move faster while keeping people in control.",
    href: "/ai-solutions",
    useCases: ["Audience insight synthesis", "Creative variant generation", "Campaign planning assist"],
  },
  {
    num: "02",
    title: "Generative Engine Optimization",
    description:
      "Structure and strengthen your content so ChatGPT, Gemini and AI search assistants can understand, cite and recommend your business.",
    href: "/ai-solutions/geo",
    useCases: ["AI visibility audits", "Entity & schema structuring", "Citation-worthy content"],
  },
  {
    num: "03",
    title: "Intelligent Automation",
    description:
      "Automate repetitive marketing and operational tasks, connect systems, and give your team more time for work that needs human attention.",
    href: "/marketing-automation",
    useCases: ["Workflow automation", "Report generation", "Data sync between tools"],
  },
  {
    num: "04",
    title: "Conversational AI",
    description:
      "Intelligent chat and WhatsApp agents that answer questions, capture lead details and hand off to your team with full context — around the clock.",
    href: "/ai-solutions/conversational-ai",
    useCases: ["Website chat agents", "WhatsApp Business bots", "Lead qualification flows"],
  },
  {
    num: "05",
    title: "Campaign Intelligence",
    description:
      "Forecast results before you spend, plan budget splits and catch problems early — with specialists making the final decisions.",
    href: "/performance-marketing",
    useCases: ["Spend forecasting", "Anomaly detection", "Budget pacing models"],
  },
  {
    num: "06",
    title: "AI-Ready Websites",
    description:
      "Websites that personalize content, surface live business data and use a structure that search engines and supported AI systems can read.",
    href: "/web-development",
    useCases: ["Semantic site architecture", "Dynamic personalization", "Structured data systems"],
  },
  {
    num: "07",
    title: "Content Operations at Scale",
    description:
      "AI-assisted research, briefing and versioning pipelines that multiply your content team's output without diluting quality.",
    href: "/content-marketing",
    useCases: ["Research synthesis", "Brief generation", "Localization workflows"],
  },
  {
    num: "08",
    title: "Analytics & Insight Copilots",
    description:
      "Ask your marketing data questions in plain language and get trustworthy answers, sourced from your own dashboards and reports.",
    href: "/marketing-automation",
    useCases: ["Natural-language reporting", "Insight summaries", "Automated weekly digests"],
  },
];
