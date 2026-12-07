import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, Bot, FileSearch, Quote, Sparkles } from "lucide-react";
import { PageHeader } from "@/components/ui/page-header";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/animations/reveal";
import { Counter } from "@/components/animations/counter";
import { Accordion } from "@/components/ui/accordion";
import { CtaBand } from "@/components/layout/cta-band";
import { Button, ArrowIcon } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Generative Engine Optimization (GEO) — Get Cited by AI Assistants",
  description:
    "Generative Engine Optimization services that make your business understandable, citable and recommended by ChatGPT, Gemini and AI search assistants.",
  alternates: { canonical: "/ai-solutions/geo" },
  openGraph: {
    title: "Generative Engine Optimization | More Visible",
    description:
      "Get cited by ChatGPT, Gemini and AI search. GEO audits, entity structuring and citation-worthy content.",
    url: "/ai-solutions/geo",
  },
};

const deliverables = [
  {
    title: "AI Visibility Audit",
    text: "We map the prompts your buyers ask AI assistants and document where you appear — and where competitors own the answer.",
  },
  {
    title: "Entity & Knowledge Structuring",
    text: "Clear, consistent facts about who you are, what you do and where you operate — marked up so machines never guess.",
  },
  {
    title: "Citation-Worthy Content",
    text: "Original data, comparisons, FAQs and expert commentary — the source material AI engines quote with confidence.",
  },
  {
    title: "Technical Accessibility",
    text: "Server-rendered, fast, semantically clean pages that AI crawlers can parse without JavaScript gymnastics.",
  },
  {
    title: "Third-Party Authority",
    text: "Earned mentions and citations across the directories, review platforms and publications AI models trust.",
  },
  {
    title: "Ongoing AI Visibility Tracking",
    text: "Prompt-level monitoring over time — the GEO equivalent of rank tracking — with quarterly strategy reviews.",
  },
];

const faqs = [
  {
    question: "What is Generative Engine Optimization?",
    answer:
      "GEO is the practice of making your business understandable and citable to AI answer engines like ChatGPT, Gemini and Perplexity. It combines structured content, entity clarity, authoritative third-party sources and technical accessibility so AI assistants accurately recommend you.",
  },
  {
    question: "How is GEO different from traditional SEO?",
    answer:
      "SEO optimizes for ranked lists of links; GEO optimizes for synthesized answers. Many fundamentals overlap — technical quality, relevance, authority — but GEO adds entity structuring, answer-ready content formats and monitoring across AI platforms. The two compound: good GEO makes you better at SEO.",
  },
  {
    question: "How do you measure GEO results?",
    answer:
      "We track a portfolio of buyer prompts across major AI assistants and monitor whether your brand is mentioned, cited and recommended — plus referral traffic from AI platforms and branded search demand. Visibility per prompt is reviewed monthly.",
  },
  {
    question: "How long does GEO take to show impact?",
    answer:
      "Technical and content fixes can shift AI visibility within weeks, since assistants refresh their sources continuously. Authority-building efforts compound over 2–6 months. We set baselines first so progress is measurable from day one.",
  },
];

const stats = [
  { value: 32, suffix: "", label: "Priority prompts tracked per program" },
  { value: 4, suffix: "", label: "Major AI assistants monitored" },
  { value: 3, suffix: "x", label: "Sources — site, PR and third-party citations" },
  { value: 100, suffix: "%", label: "Human-reviewed, fact-checked content" },
];

export default function GeoPage() {
  return (
    <>
      <PageHeader
        eyebrow="AI Solutions · Generative Engine Optimization"
        title="Get Cited by AI. Get Chosen by Buyers."
        highlight="Cited by AI"
        description="Your future customers are asking ChatGPT, Gemini and Perplexity before they ever open a search tab. We make your business part of the answer."
        crumbs={[
          { label: "Services", href: "/services" },
          { label: "AI Solutions", href: "/ai-solutions" },
          { label: "Generative Engine Optimization" },
        ]}
        highlights={["AI visibility audits", "Entity structuring", "Citation strategy", "Prompt tracking"]}
      />

      <section className="bg-white py-20 lg:py-28">
        <div className="container-x grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <SectionHeading
              eyebrow="The Shift"
              title="Search Behavior Is *Changing*"
              description="AI assistants are the new research layer. Increasingly, buyers ask a model before they visit a single website — and the brands absent from those answers are the new invisible."
            />
            <Reveal delay={0.12}>
              <p className="mt-6 text-base leading-relaxed text-brand-ink/65">
                Generative Engine Optimization makes your business understandable, credible and
                citable to these systems. It&apos;s not a trick or a hack — it&apos;s disciplined
                structuring of your expertise so machines represent you accurately.
              </p>
            </Reveal>
            <Reveal delay={0.2}>
              <ul className="mt-7 flex flex-col gap-3">
                {[
                  "Buyers increasingly start research inside AI chats",
                  "AI answers cite a small set of trusted sources",
                  "Structured, evidence-rich content wins citations",
                  "GEO and SEO compound — invest once, win twice",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand-gold" />
                    <span className="text-[15px] font-medium text-brand-ink/80">{item}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={0.28}>
              <div className="mt-9">
                <Button href="/contact" variant="dark" icon={<ArrowIcon />}>
                  Request a GEO Audit
                </Button>
              </div>
            </Reveal>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {[
              { icon: Bot, label: "Conversational AI answers", desc: "ChatGPT · Gemini · Perplexity" },
              { icon: FileSearch, label: "AI Overviews", desc: "Search generative results" },
              { icon: Quote, label: "Trusted citations", desc: "PR, reviews and publications" },
              { icon: Sparkles, label: "Brand accuracy", desc: "Consistent facts everywhere" },
            ].map((item, i) => (
              <Reveal key={item.label} delay={i * 0.08}>
                <div className="flex h-full flex-col rounded-2xl border border-brand-ink/8 bg-brand-mist p-6">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-yellow text-brand-ink">
                    <item.icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 font-display text-base font-bold text-brand-ink">{item.label}</h3>
                  <p className="mt-1 text-xs text-brand-ink/55">{item.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-brand-mist py-20 lg:py-28">
        <div className="container-x">
          <SectionHeading
            eyebrow="What's Included"
            title="A Complete *GEO Program*"
            className="max-w-2xl"
          />
          <StaggerGroup className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {deliverables.map((d) => (
              <StaggerItem key={d.title}>
                <div className="h-full rounded-2xl border border-brand-ink/8 bg-white p-7 transition-all duration-500 hover:-translate-y-2 hover:border-brand-yellow">
                  <h3 className="font-display text-lg font-bold text-brand-ink">{d.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-brand-ink/60">{d.text}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      <section className="bg-brand-ink py-16 lg:py-20">
        <div className="container-x">
          <div className="grid gap-px overflow-hidden rounded-2xl bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label} className="bg-brand-ink p-8">
                <p className="font-display text-4xl font-bold leading-none text-brand-yellow">
                  <Counter value={stat.value} suffix={stat.suffix} />
                </p>
                <p className="mt-3 text-sm text-white/60">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-20 lg:py-28">
        <div className="container-x grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <div>
            <SectionHeading eyebrow="FAQ" title="GEO — *Questions, Answered*" />
            <Reveal delay={0.15}>
              <div className="mt-8 rounded-2xl border border-brand-ink/8 bg-brand-mist p-7">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-gold">
                  Related services
                </p>
                <div className="mt-4 flex flex-col gap-2.5">
                  <Link href="/ai-solutions" className="link-underline text-sm font-semibold text-brand-ink">
                    All AI Solutions
                  </Link>
                  <Link href="/seo" className="link-underline text-sm font-semibold text-brand-ink">
                    SEO Services
                  </Link>
                  <Link href="/content-marketing" className="link-underline text-sm font-semibold text-brand-ink">
                    Content Marketing
                  </Link>
                </div>
              </div>
            </Reveal>
          </div>
          <Accordion items={faqs} defaultOpen={0} />
        </div>
      </section>

      <CtaBand
        title="Be the Answer *AI Gives*"
        text="Request a GEO audit and see exactly how AI assistants describe your business today — and how to shape what they say tomorrow."
        secondaryLabel="Explore AI Solutions"
        secondaryHref="/ai-solutions"
      />
    </>
  );
}
