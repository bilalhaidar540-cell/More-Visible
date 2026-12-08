"use client";

/**
 * Portfolio preview — featured client work cards linking to case studies.
 * Client logos and project images are authentic assets from each
 * client's official website.
 */
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { clientProjects } from "@/data/projects";

export function PortfolioPreview() {
  return (
    <section className="relative overflow-hidden bg-card py-24 lg:py-32">
      <div className="container-x">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <SectionHeading
            eyebrow="Our Work"
            title="Client *Projects*"
            description="Real businesses, real engagements — SEO and digital marketing work delivered for clients across the UK, UAE and USA."
            className="max-w-2xl"
          />
          <Link
            href="/portfolio"
            className="mv-fill group inline-flex items-center gap-2.5 rounded-[6px] bg-fg px-7 py-3.5 text-sm font-bold text-bg"
          >
            Full Portfolio
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
          </Link>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2">
          {clientProjects.map((project, i) => (
            <motion.div
              key={project.slug}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.65, delay: (i % 2) * 0.09, ease: [0.16, 1, 0.3, 1] }}
              className="group relative overflow-hidden rounded-2xl border border-line bg-bg transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_28px_70px_-20px_rgba(227,38,54,0.25)]"
            >
              <Link href={project.caseStudyUrl} className="block h-full">
                <div className="relative aspect-[16/9] overflow-hidden">
                  <Image
                    src={project.image}
                    alt={project.imageAlt}
                    fill
                    sizes="(max-width: 640px) 90vw, 45vw"
                    className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-ink/80 via-brand-ink/10 to-transparent" />
                  <div className="absolute bottom-3 left-4 flex items-center gap-3">
                    <span className="inline-flex h-11 w-auto max-w-[150px] items-center justify-center rounded-[6px] bg-white/95 px-2.5 py-1.5">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={project.logo.src}
                        alt={`${project.client} logo`}
                        className="h-7 w-auto object-contain"
                        style={{ aspectRatio: project.logo.ratio }}
                      />
                    </span>
                    <span className="text-xs font-semibold uppercase tracking-wider text-white/85">
                      {project.industry}
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="font-display text-xl font-bold tracking-tight text-fg transition-colors duration-300 group-hover:text-brand-red">
                    {project.client}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{project.summary}</p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {project.services.map((s) => (
                      <span key={s} className="rounded-full border border-line px-2.5 py-1 text-[11px] font-semibold text-fg/70">
                        {s}
                      </span>
                    ))}
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-brand-red">
                    View Case Study
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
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
