"use client";

/**
 * Shared CTA band used across inner pages.
 */
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Mail, Phone } from "lucide-react";
import { siteConfig } from "@/data/site-config";
import { Marquee } from "@/components/ui/marquee";

export function CtaBand({
  title = "Ready to become *more visible*?",
  text = "Book a free consultation with our strategists and discover where your next stage of growth is hiding.",
  primaryLabel = "Get a Free Consultation",
  primaryHref = "/contact",
  secondaryLabel = "View Our Services",
  secondaryHref = "/services",
}: {
  title?: string;
  text?: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
}) {
  const reduced = useReducedMotion();
  const titleParts = title.split(/(\*[^*]+\*)/g).filter(Boolean);

  return (
    <section className="relative overflow-hidden bg-brand-ink">
      <div aria-hidden className="pointer-events-none absolute -left-20 top-0 h-[400px] w-[400px] rounded-full bg-brand-yellow/10 blur-[130px]" />
      <div aria-hidden className="pointer-events-none absolute -right-20 bottom-0 h-[360px] w-[360px] rounded-full bg-brand-gold/10 blur-[120px]" />

      <div className="container-x relative py-20 lg:py-28">
        <div className="flex flex-col items-start gap-10 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h2 className="max-w-3xl font-display text-[clamp(2.2rem,5vw,3.9rem)] font-bold leading-[1.03] tracking-tight text-white">
              {titleParts.map((part, i) =>
                part.startsWith("*") && part.endsWith("*") ? (
                  <span key={i} className="text-brand-yellow">
                    {part.slice(1, -1)}
                  </span>
                ) : (
                  <span key={i}>{part}</span>
                ),
              )}
            </h2>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-white/60">{text}</p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href={primaryHref}
                className="group/cta inline-flex items-center gap-2.5 rounded-full bg-brand-yellow px-8 py-4 text-[15px] font-bold text-brand-ink transition-transform duration-300 hover:-translate-y-1"
              >
                {primaryLabel}
                <ArrowUpRight className="h-5 w-5 transition-transform duration-300 group-hover/cta:translate-x-1 group-hover/cta:-translate-y-1" />
              </Link>
              <Link
                href={secondaryHref}
                className="group/cta2 inline-flex items-center gap-2.5 rounded-full border-2 border-white/18 px-8 py-4 text-[15px] font-bold text-white transition-all duration-300 hover:border-brand-yellow hover:text-brand-yellow"
              >
                {secondaryLabel}
              </Link>
            </div>
          </div>

          <motion.div
            initial={reduced ? false : { opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col gap-3.5 rounded-2xl border border-white/10 bg-white/5 p-6"
          >
            <a
              href={`mailto:${siteConfig.email}`}
              className="flex items-center gap-3 text-white/80 transition-colors hover:text-brand-yellow"
            >
              <Mail className="h-4 w-4 text-brand-yellow" />
              <span className="text-sm font-semibold">{siteConfig.email}</span>
            </a>
            <a
              href={`tel:${siteConfig.phone}`}
              className="flex items-center gap-3 text-white/80 transition-colors hover:text-brand-yellow"
            >
              <Phone className="h-4 w-4 text-brand-yellow" />
              <span className="text-sm font-semibold">{siteConfig.phoneDisplay}</span>
            </a>
          </motion.div>
        </div>
      </div>

      <div className="border-t border-white/8 py-4">
        <Marquee
          items={["Let's Grow Together", "Boost Your Online Presence", "More Visible", "Results That Matter"]}
          separator={<span className="text-brand-yellow">✦</span>}
          className="font-display text-xs font-semibold uppercase tracking-[0.3em] text-white/40"
          speed="slow"
        />
      </div>
    </section>
  );
}
