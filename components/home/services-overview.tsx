"use client";

/**
 * Homepage services showcase — premium full-width service cards
 * with scroll-reveal choreography and interactive hover effects.
 */
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { ServiceCard, serviceTitleHighlights } from "@/components/ui/service-card";
import { services } from "@/data/services";

export function ServicesOverview() {
  return (
    <section className="dark relative overflow-hidden bg-[#0a0a0b] py-24 lg:py-32">
      <div aria-hidden className="pointer-events-none absolute right-0 top-20 h-[420px] w-[420px] rounded-[6px] bg-brand-red/8 blur-[130px]" />
      <div className="container-x relative">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="The Craft"
            title="Performance-Led *Digital Marketing* Services"
            description="One integrated team across search, media, creative, web and AI — connected around your business goals, from first touch to loyal customer."
            className="max-w-2xl"
            theme="dark"
          />
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Link
              href="/services"
              className="mv-fill group inline-flex items-center gap-2.5 rounded-[6px] border-2 border-white/85 px-7 py-3.5 text-sm font-bold text-white transition-colors duration-300 hover:border-brand-red hover:bg-brand-red hover:text-white"
            >
              View All Services
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
            </Link>
          </motion.div>
        </div>

        <div className="mt-14 flex flex-col gap-6">
          {services.map((service, i) => (
            <ServiceCard
              key={service.slug}
              index={i}
              category={service.category}
              title={service.title}
              highlight={serviceTitleHighlights[service.slug]}
              description={service.metaDescription}
              features={service.deliverables}
              href={service.path}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
