"use client";

/**
 * Portfolio preview — hover-zoom grid linking to the full portfolio.
 */
import Link from "next/link";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { DemoPill } from "@/components/ui/badges";
import { portfolioItems } from "@/data/projects";

export function PortfolioPreview() {
  const reduced = useReducedMotion();

  return (
    <section className="relative overflow-hidden bg-white py-24 lg:py-32">
      <div className="container-x">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <SectionHeading
            eyebrow="Our Work"
            title="A Glimpse of the *Portfolio*"
            description="Selected projects across industries and disciplines — demonstration entries ready to be replaced with your real work."
            className="max-w-2xl"
          />
          <div className="flex items-center gap-4">
            <DemoPill />
            <Link
              href="/portfolio"
              className="group inline-flex items-center gap-2.5 rounded-full bg-brand-ink px-7 py-3.5 text-sm font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-brand-yellow hover:text-brand-ink"
            >
              Full Portfolio
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
            </Link>
          </div>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {portfolioItems.slice(0, 8).map((item, i) => (
            <motion.div
              key={item.slug}
              initial={reduced ? false : { opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.65, delay: (i % 4) * 0.09, ease: [0.16, 1, 0.3, 1] }}
              className={`group relative overflow-hidden rounded-2xl ${
                i % 5 === 0 ? "lg:col-span-2 lg:row-span-1" : ""
              }`}
            >
              <Link href="/portfolio" className="block h-full">
                <div className={`relative overflow-hidden ${i % 5 === 0 ? "aspect-[16/10]" : "aspect-[4/4.2]"}`}>
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes={i % 5 === 0 ? "(max-width: 1024px) 90vw, 44vw" : "(max-width: 640px) 90vw, 22vw"}
                    className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-ink/85 via-brand-ink/15 to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-95" />

                  <div className="absolute inset-x-0 bottom-0 p-5">
                    <span className="inline-flex rounded-full bg-brand-yellow px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-brand-ink">
                      {item.category}
                    </span>
                    <h3 className="mt-2.5 font-display text-lg font-bold text-white">{item.title}</h3>
                    <p className="mt-1 text-xs text-white/65 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                      {item.description}
                    </p>
                  </div>

                  <span className="absolute right-4 top-4 flex h-10 w-10 translate-y-2 items-center justify-center rounded-full bg-brand-yellow text-brand-ink opacity-0 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0 group-hover:opacity-100">
                    <ArrowUpRight className="h-4.5 w-4.5" />
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
