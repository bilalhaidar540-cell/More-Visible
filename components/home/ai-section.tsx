"use client";

/**
 * AI solutions section — premium dark service cards with the
 * shared card design and animation style.
 */
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { ServiceCard } from "@/components/ui/service-card";
import { aiCapabilities } from "@/data/ai-solutions";

const aiHighlights: Record<string, string> = {
  "AI-Powered Marketing": "AI-Powered",
  "Generative Engine Optimization": "Generative Engine",
  "Intelligent Automation": "Automation",
  "Conversational AI": "AI",
  "Campaign Intelligence": "Intelligence",
  "AI-Ready Websites": "AI-Ready",
  "Content Operations at Scale": "Content Operations",
  "Analytics & Insight Copilots": "Copilots",
};

export function AiSection() {
  return (
    <section className="dark relative overflow-hidden bg-[#0a0a0b] py-24 lg:py-32">
      {/* decorative */}
      <div aria-hidden className="pointer-events-none absolute left-1/2 top-0 h-[420px] w-[820px] -translate-x-1/2 rounded-[6px] bg-brand-red/8 blur-[150px]" />

      <div className="container-x relative">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <SectionHeading
            eyebrow="Explore New Heights"
            title="Make *AI Useful* for Your Business"
            description="AI works best when it solves a clear business problem. We apply it across marketing, search, automation and customer journeys — improving efficiency and supporting better decisions, with people in control."
            className="max-w-3xl"
            theme="dark"
          />
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Link
              href="/ai-solutions"
              className="mv-fill mv-fill-deep group inline-flex items-center gap-2.5 rounded-[6px] bg-brand-red px-7 py-3.5 text-sm font-bold text-white transition-transform duration-300 hover:-translate-y-1"
            >
              Explore Our AI Hub
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
            </Link>
          </motion.div>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          {aiCapabilities.map((cap, i) => (
            <ServiceCard
              key={cap.num}
              index={i}
              layout="grid"
              category={`Applied AI · ${cap.num}`}
              title={cap.title}
              highlight={aiHighlights[cap.title]}
              description={cap.description}
              features={cap.useCases}
              href={cap.href}
            />
          ))}
        </div>

        <p className="mt-10 text-center text-xs uppercase tracking-[0.22em] text-white/45">
          8 practical places AI helps — with humans in control
        </p>
      </div>
    </section>
  );
}
