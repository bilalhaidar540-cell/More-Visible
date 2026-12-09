"use client";

/**
 * Industries section — premium dark service cards (shared card
 * design and animation style).
 */
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { ServiceCard } from "@/components/ui/service-card";
import { industries } from "@/data/industries";

const industryHighlights: Record<string, string> = {
  healthcare: "Healthcare",
  "ecommerce-retail": "Ecommerce",
  "real-estate": "Real Estate",
  logistics: "Logistics",
  hospitality: "Hospitality",
  education: "Education",
  "technology-saas": "Technology",
};

export function IndustriesSection() {
  return (
    <section className="dark relative overflow-hidden bg-[#0a0a0b] py-24 lg:py-32">
      <div className="container-x">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <SectionHeading
            eyebrow="Industries"
            title="Digital Marketing Built Around *Your Business*"
            description="Sector experience means faster strategy, sharper messaging and fewer lessons learned on your budget."
            className="max-w-2xl"
            theme="dark"
          />
          <Link
            href="/industries"
            className="mv-fill group inline-flex items-center gap-2.5 rounded-[6px] border-2 border-white/85 px-7 py-3.5 text-sm font-bold text-white transition-colors duration-300 hover:border-brand-red hover:bg-brand-red hover:text-white"
          >
            All Industries
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
          </Link>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          {industries.slice(0, 6).map((industry, i) => (
            <ServiceCard
              key={industry.slug}
              index={i}
              layout="grid"
              category={`Industry · ${industry.num}`}
              title={industry.title}
              highlight={industryHighlights[industry.slug]}
              description={industry.tagline}
              features={industry.solutions.slice(0, 6).map((s) => s.title)}
              href={`/industries/${industry.slug}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
