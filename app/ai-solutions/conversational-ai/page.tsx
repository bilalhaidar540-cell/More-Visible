import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, MessageCircle, Workflow, ShieldCheck, Clock } from "lucide-react";
import { PageHeader } from "@/components/ui/page-header";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/animations/reveal";
import { Counter } from "@/components/animations/counter";
import { Accordion } from "@/components/ui/accordion";
import { CtaBand } from "@/components/layout/cta-band";
import { Button, ArrowIcon } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Conversational AI — Intelligent Chat & WhatsApp Agents",
  description:
    "Conversational AI services: intelligent website chat and WhatsApp agents that answer questions, qualify leads and hand off to your team 24/7.",
  alternates: { canonical: "/ai-solutions/conversational-ai" },
  openGraph: {
    title: "Conversational AI | More Visible",
    description:
      "Chat and WhatsApp AI agents that answer questions, capture leads and hand off to your team with full context.",
    url: "/ai-solutions/conversational-ai",
  },
};

const features = [
  {
    title: "Website Chat Agents",
    text: "Trained on your content and offers, they answer product questions instantly and guide visitors toward the next step.",
  },
  {
    title: "WhatsApp Business Agents",
    text: "Meet customers on their preferred channel — capture details, answer FAQs and route conversations to your team.",
  },
  {
    title: "Lead Qualification Flows",
    text: "Smart questions that capture budget, timeline and needs — so sales only spends time on conversations worth having.",
  },
  {
    title: "Seamless Human Handoff",
    text: "When a person is needed, the agent passes the full conversation context — no repeating, no starting over.",
  },
  {
    title: "CRM & Calendar Integration",
    text: "Captured leads flow straight into your CRM; qualified prospects book meetings directly inside the chat.",
  },
  {
    title: "Analytics & Improvement",
    text: "Conversation transcripts, containment rates and conversion tracking drive continuous refinement.",
  },
];

const stats = [
  { value: 24, suffix: "/7", label: "Response availability" },
  { value: 3, suffix: "x", label: "More after-hours leads captured" },
  { value: 60, suffix: "%+", label: "Of routine questions resolved automatically" },
  { value: 1, suffix: "", label: "Seamless handoff to your human team" },
];

const faqs = [
  {
    question: "Will customers know they're talking to an AI?",
    answer:
      "Yes — we design agents that are transparently virtual assistants, with clear escalation to humans whenever needed. Honest, helpful conversations build trust; gimmicks don't.",
  },
  {
    question: "What happens when the agent doesn't know an answer?",
    answer:
      "It's trained to say so gracefully, collect contact details and route the conversation to your team with the full transcript. Guardrails keep it on-topic and on-brand.",
  },
  {
    question: "Which platforms do you build on?",
    answer:
      "We work with the WhatsApp Business Platform, Intercom, Tidio, Drift, Dialogflow, OpenAI and custom LLM stacks — choosing the right fit for your website, volume and budget.",
  },
  {
    question: "How long does implementation take?",
    answer:
      "Focused chat agents typically go live in 2–4 weeks: discovery, conversation design, build, testing and launch. We then review transcripts weekly and expand coverage over time.",
  },
];

export default function ConversationalAiPage() {
  return (
    <>
      <PageHeader
        eyebrow="AI Solutions · Conversational AI"
        title="Conversations That Convert, Around the Clock"
        highlight="Convert"
        description="Intelligent chat and WhatsApp agents that answer questions, capture leads and hand off to your team with full context — 24 hours a day."
        crumbs={[
          { label: "Services", href: "/services" },
          { label: "AI Solutions", href: "/ai-solutions" },
          { label: "Conversational AI" },
        ]}
        highlights={["Website chat agents", "WhatsApp bots", "Lead qualification", "Human handoff"]}
      />

      <section className="bg-white py-20 lg:py-28">
        <div className="container-x grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <SectionHeading
              eyebrow="Always On"
              title="Every Question Answered. *Every Lead Captured.*"
              description="Most website visitors have questions at the moment they're ready to decide — and most leave without asking. Conversational AI closes that gap instantly, politely and profitably."
            />
            <Reveal delay={0.12}>
              <p className="mt-6 text-base leading-relaxed text-brand-ink/65">
                We design agents that sound like your brand, know your offerings and respect
                your customers&apos; time. Routine questions resolved instantly; valuable
                conversations handed to your team with full context.
              </p>
            </Reveal>
            <Reveal delay={0.2}>
              <ul className="mt-7 flex flex-col gap-3">
                {[
                  "Transparently virtual — no deceptive 'fakes'",
                  "Grounded in your content — no hallucinated answers",
                  "GDPR-aware data handling and consent flows",
                  "Continuous improvement from real transcripts",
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
                  Discuss Your AI Agent
                </Button>
              </div>
            </Reveal>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {[
              { icon: MessageCircle, label: "Natural conversations", desc: "Understands intent, not just keywords" },
              { icon: Workflow, label: "Connected workflows", desc: "CRM, calendar and ticketing" },
              { icon: ShieldCheck, label: "Guardrailed & on-brand", desc: "Quality control built in" },
              { icon: Clock, label: "Zero wait time", desc: "Instant answers at any hour" },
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
          <SectionHeading eyebrow="Capabilities" title="What Our Agents *Do*" className="max-w-2xl" />
          <StaggerGroup className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((f) => (
              <StaggerItem key={f.title}>
                <div className="h-full rounded-2xl border border-brand-ink/8 bg-white p-7 transition-all duration-500 hover:-translate-y-2 hover:border-brand-yellow">
                  <h3 className="font-display text-lg font-bold text-brand-ink">{f.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-brand-ink/60">{f.text}</p>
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
            <SectionHeading eyebrow="FAQ" title="Conversational AI — *Questions, Answered*" />
            <Reveal delay={0.15}>
              <div className="mt-8 rounded-2xl border border-brand-ink/8 bg-brand-mist p-7">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-gold">
                  Related services
                </p>
                <div className="mt-4 flex flex-col gap-2.5">
                  <Link href="/ai-solutions" className="link-underline text-sm font-semibold text-brand-ink">
                    All AI Solutions
                  </Link>
                  <Link href="/lead-generation" className="link-underline text-sm font-semibold text-brand-ink">
                    Lead Generation
                  </Link>
                  <Link href="/marketing-automation" className="link-underline text-sm font-semibold text-brand-ink">
                    Marketing Automation
                  </Link>
                </div>
              </div>
            </Reveal>
          </div>
          <Accordion items={faqs} defaultOpen={0} />
        </div>
      </section>

      <CtaBand
        title="Never Miss a *Conversation* Again"
        text="See how an AI agent would handle your most common customer conversations — request a live demo on your own website."
        secondaryLabel="Explore AI Solutions"
        secondaryHref="/ai-solutions"
      />
    </>
  );
}
