"use client";

/**
 * Latest insights / blog preview cards.
 */
import Link from "next/link";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Calendar, Clock } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { blogPosts } from "@/data/blog";
import { formatDate } from "@/lib/utils";

export function InsightsSection() {
  const reduced = useReducedMotion();
  const latest = blogPosts.slice(0, 3);

  return (
    <section className="relative overflow-hidden bg-brand-mist py-24 lg:py-32">
      <div className="container-x">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <SectionHeading
            eyebrow="Our Insights"
            title="Ideas Worth *Implementing*"
            description="Practical thinking on SEO, performance media, AI and growth — written by the specialists who do the work."
            className="max-w-2xl"
          />
          <Link
            href="/blog"
            className="group inline-flex items-center gap-2.5 rounded-full border-2 border-brand-ink px-7 py-3.5 text-sm font-bold text-brand-ink transition-colors duration-300 hover:bg-brand-ink hover:text-white"
          >
            All Insights
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
          </Link>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {latest.map((post, i) => (
            <motion.article
              key={post.slug}
              initial={reduced ? false : { opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.65, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="group flex flex-col overflow-hidden rounded-2xl border border-brand-ink/8 bg-white transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_28px_70px_rgba(23,23,23,0.12)]"
            >
              <Link href={`/blog/${post.slug}`} className="flex h-full flex-col">
                <div className="relative h-52 overflow-hidden">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    sizes="(max-width: 1024px) 90vw, 28vw"
                    className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-107"
                  />
                  <span className="absolute left-4 top-4 rounded-full bg-brand-yellow px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-brand-ink">
                    {post.category}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] font-medium text-brand-ink/45">
                    <span className="flex items-center gap-1.5">
                      <Calendar className="h-3 w-3" />
                      {formatDate(post.date)}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Clock className="h-3 w-3" />
                      {post.readTime}
                    </span>
                  </div>
                  <h3 className="mt-3 font-display text-lg font-bold leading-snug tracking-tight text-brand-ink transition-colors duration-300 group-hover:text-brand-gold">
                    {post.title}
                  </h3>
                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-brand-ink/55">{post.excerpt}</p>
                  <div className="mt-5 flex items-center gap-2 text-sm font-semibold text-brand-ink">
                    Read article
                    <ArrowUpRight className="h-4 w-4 text-brand-gold transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                  </div>
                </div>
              </Link>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
