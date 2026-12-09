/**
 * Homepage services — the four approved service lines as premium
 * full-width cards, driven by the service catalogue in data/services.
 */
import { ServiceCard, serviceTitleHighlights } from "@/components/ui/service-card";
import { SectionHeading } from "@/components/ui/section-heading";
import { serviceCategories } from "@/data/services";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function ServicesOverview() {
  return (
    <section id="services" className="dark bg-[#0a0a0b] py-24 lg:py-32">
      <div className="container-x">
        <SectionHeading
          eyebrow="What we do"
          title="Four service lines. *Complete* visibility."
          description="SEO, web development, graphic designing and video editing — the focused mix that makes growing businesses impossible to overlook."
          theme="dark"
        />

        <div className="mt-14 flex flex-col gap-6">
          {serviceCategories.map((cat, i) => {
            const allServices = cat.subCategories
              ? cat.subCategories.flatMap((s) => s.services)
              : cat.services ?? [];
            return (
              <ServiceCard
                key={cat.slug}
                index={i}
                category={`Service Line 0${i + 1}`}
                title={cat.title}
                highlight={serviceTitleHighlights[cat.slug] ?? cat.title.split(" ")[0]}
                description={cat.intro}
                features={allServices.slice(0, 6).map((s) => s.title)}
                href={`/services/${cat.slug}`}
                ctaLabel="Explore Services"
                layout="wide"
              />
            );
          })}
        </div>

        <div className="mt-12 text-center">
          <Link
            href="/services"
            className="mv-fill group inline-flex items-center gap-2.5 rounded-[6px] border-2 border-white/85 px-7 py-3.5 text-sm font-bold text-white"
          >
            View All Services
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}
