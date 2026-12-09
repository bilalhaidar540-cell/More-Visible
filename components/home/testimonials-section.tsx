"use client";

/**
 * Testimonials — premium sample-quote cards, clearly labeled as sample
 * copy until verified client feedback replaces them.
 */
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Quote, Sparkles } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { testimonials, testimonialNotice } from "@/data/testimonials";

export function TestimonialsSection() {
  return (
    <section className="relative overflow-hidden bg-card py-24 lg:py-32">
      <div aria-hidden className="pointer-events-none absolute -left-24 top-16 h-[380px] w-[380px] rounded-[6px] bg-brand-red/8 blur-[120px]" />
      <div className="container-x relative">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <SectionHeading
            eyebrow="Client Voices"
            title="What Our *Clients* Say"
            description="Business-focused feedback on how we communicate, deliver and add value across SEO, web development, graphic designing and video editing."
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

        {/* sample-copy notice */}
        <p className="mt-8 flex items-start gap-2.5 rounded-[6px] border border-line bg-surface px-4 py-3 text-xs leading-relaxed text-muted">
          <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-red" />
          {testimonialNotice}
        </p>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: (i % 3) * 0.09, ease: [0.16, 1, 0.3, 1] }}
              className="group relative flex h-full flex-col rounded-[16px] border border-line bg-bg p-8 transition-all duration-500 hover:-translate-y-1.5 hover:border-brand-red/40 hover:shadow-[0_28px_70px_-20px_rgba(227,38,54,0.2)]"
            >
              <div className="flex items-start justify-between gap-3">
                <Quote className="h-8 w-8 text-brand-red/25" />
                <span className="rounded-full border border-brand-red/30 bg-brand-red/8 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-brand-red">
                  Sample
                </span>
              </div>
              <p className="mt-4 flex-1 text-[15px] leading-[1.8] text-fg/75">{t.quote}</p>
              <div className="mt-6 border-t border-line pt-5">
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-brand-red">{t.service}</p>
                <p className="mt-1.5 text-xs leading-relaxed text-muted">{t.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
