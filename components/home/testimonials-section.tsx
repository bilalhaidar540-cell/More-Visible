"use client";

/**
 * Testimonials — clean client cards. Approved placeholders only:
 * genuine client feedback is added verbatim as it is collected.
 */
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Quote } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { testimonials } from "@/data/testimonials";

export function TestimonialsSection() {
  return (
    <section className="relative overflow-hidden bg-card py-24 lg:py-32">
      <div aria-hidden className="pointer-events-none absolute -left-24 top-16 h-[380px] w-[380px] rounded-[6px] bg-brand-red/8 blur-[120px]" />
      <div className="container-x relative">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <SectionHeading
            eyebrow="Client Voices"
            title="What Our *Clients* Say"
            description="Verified client feedback is published here exactly as provided. Where a testimonial is pending, we show an approved placeholder — never fabricated praise."
            className="max-w-2xl"
          />
          <Link
            href="/testimonials"
            className="mv-fill group inline-flex items-center gap-2.5 rounded-[6px] border-2 border-fg px-7 py-3.5 text-sm font-bold text-fg"
          >
            All Testimonials
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
          </Link>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: (i % 2) * 0.09, ease: [0.16, 1, 0.3, 1] }}
              className="relative flex h-full flex-col rounded-[16px] border border-line bg-bg p-8 transition-all duration-500 hover:-translate-y-1.5 hover:border-brand-red/40 hover:shadow-[0_28px_70px_-20px_rgba(227,38,54,0.2)]"
            >
              <Quote className="h-8 w-8 text-brand-red/25" />
              <p className="mt-4 flex-1 text-base leading-relaxed text-fg/75 italic">{t.quote}</p>
              <div className="mt-6 flex items-center gap-4 border-t border-line pt-5">
                {t.logo ? (
                  <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-[6px] border border-line bg-white p-1.5">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={t.logo} alt={`${t.company} logo`} className="h-full w-auto object-contain" />
                  </span>
                ) : (
                  <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-[6px] bg-brand-red/10 font-display text-lg font-bold text-brand-red">
                    {t.company.slice(0, 2).toUpperCase()}
                  </span>
                )}
                <div>
                  <p className="text-sm font-bold text-fg">{t.name}</p>
                  <p className="text-xs text-muted">{t.role}</p>
                  <p className="mt-0.5 text-xs font-semibold text-brand-red">{t.service}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
