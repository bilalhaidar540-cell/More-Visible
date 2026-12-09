/**
 * Portfolio — client projects for the four service categories.
 * Featured client work (confirmed SEO engagements) is presented with
 * authentic logos and images from each client's official website.
 * Categories without confirmed client engagements show the service
 * line itself — no invented project work is ever displayed.
 */
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { PageHeader } from "@/components/ui/page-header";
import { SectionHeading } from "@/components/ui/section-heading";
import { CtaBand } from "@/components/layout/cta-band";
import { StaggerGroup, StaggerItem, Reveal } from "@/components/animations/reveal";
import { clientProjects } from "@/data/projects";
import { serviceCategories, allServices } from "@/data/services";

export const metadata: Metadata = {
  title: "Portfolio — Client Projects | More Visible",
  description:
    "Explore More Visible's client work: SEO projects for Secure Glaze, AyeshTech, ProHandymanNow and Window Price Online — plus our web development, graphic design and video editing service lines.",
};

/** Capability tiles for categories without confirmed client work. */
function CapabilityShowcase({ categorySlug }: { categorySlug: string }) {
  const category = serviceCategories.find((c) => c.slug === categorySlug)!;
  const items = allServices()
    .filter((s) => s.category.slug === categorySlug)
    .slice(0, 6);
  return (
    <Reveal>
      <div className="rounded-[16px] border border-line bg-card p-8 lg:p-10">
        <p className="text-sm leading-relaxed text-fg/70">
          Featured client case studies in {category.shortTitle.toLowerCase()} are published here as
          engagements are confirmed — we never present unconfirmed work as client projects. Here is
          what the service line covers:
        </p>
        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((s) => (
            <Link
              key={s.service.slug}
              href={s.path}
              className="group rounded-[6px] border border-line bg-bg p-4 transition-colors duration-300 hover:border-brand-red/50"
            >
              <span className="text-xs font-semibold uppercase tracking-wider text-brand-red">
                Service capability
              </span>
              <p className="mt-1.5 text-sm font-semibold text-fg transition-colors duration-300 group-hover:text-brand-red">
                {s.service.title}
              </p>
            </Link>
          ))}
        </div>
        <Link
          href={`/services/${category.slug}`}
          className="mv-fill group mt-8 inline-flex items-center gap-2.5 rounded-[6px] border-2 border-fg px-7 py-3.5 text-sm font-bold text-fg"
        >
          Explore {category.shortTitle}
          <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
        </Link>
      </div>
    </Reveal>
  );
}

export default function PortfolioPage() {
  return (
    <>
      <PageHeader
        eyebrow="Our Work"
        title="The Portfolio"
        highlight="Portfolio"
        description="Real client engagements across the UK, UAE and USA — presented with authentic brand assets and honest, verifiable detail."
        crumbs={[{ label: "Portfolio" }]}
      />

      {/* SEO Projects — featured client work */}
      <section className="dark bg-[#0a0a0b] py-20 lg:py-28">
        <div className="container-x">
          <SectionHeading
            eyebrow="Category 01"
            title="SEO *Projects*"
            description="Confirmed SEO and digital marketing engagements — the work, the strategy and the context, without invented numbers."
            theme="dark"
          />
          <StaggerGroup className="mt-12 grid gap-6 lg:grid-cols-2">
            {clientProjects.map((project) => (
              <StaggerItem key={project.slug}>
                <div className="group h-full overflow-hidden rounded-[16px] border border-white/[0.08] bg-[#171717] transition-all duration-500 hover:-translate-y-1.5 hover:border-brand-red/45 hover:shadow-[0_28px_70px_-20px_rgba(227,38,54,0.35)]">
                  <div className="relative aspect-[16/9] overflow-hidden">
                    <Image
                      src={project.image}
                      alt={project.imageAlt}
                      fill
                      sizes="(max-width: 1024px) 90vw, 45vw"
                      className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#171717] via-[#171717]/25 to-transparent" />
                    <div className="absolute bottom-4 left-5 flex items-center gap-3">
                      <span className="inline-flex h-12 items-center rounded-[6px] bg-white/95 px-3 py-2">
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
                  <div className="p-7">
                    <h3 className="font-display text-xl font-bold tracking-tight text-white lg:text-2xl">
                      {project.client}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-white/65">{project.summary}</p>
                    <div className="mt-4">
                      <p className="text-xs font-semibold uppercase tracking-wider text-white/45">
                        Services delivered
                      </p>
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {project.services.map((s) => (
                          <span
                            key={s}
                            className="rounded-full border border-white/12 bg-white/6 px-3 py-1 text-xs font-semibold text-white/75"
                          >
                            {s}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="mt-6 flex flex-wrap items-center gap-3">
                      <Link
                        href={project.caseStudyUrl}
                        className="mv-fill group inline-flex items-center gap-2 rounded-[6px] bg-brand-red px-5 py-2.5 text-sm font-bold text-white"
                      >
                        View Case Study
                        <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </Link>
                      <a
                        href={project.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-[6px] border border-white/15 px-5 py-2.5 text-sm font-semibold text-white/80 transition-colors duration-300 hover:border-brand-red hover:text-white"
                      >
                        Visit Website
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* Web Development Projects */}
      <section className="bg-bg py-20 lg:py-24">
        <div className="container-x">
          <SectionHeading
            eyebrow="Category 02"
            title="Web Development *Projects*"
            description="Our web development service line — CMS builds, e-commerce stores, landing pages and redesigns."
          />
          <div className="mt-10">
            <CapabilityShowcase categorySlug="web-development" />
          </div>
        </div>
      </section>

      {/* Graphic Design Projects */}
      <section className="bg-surface py-20 lg:py-24">
        <div className="container-x">
          <SectionHeading
            eyebrow="Category 03"
            title="Graphic Design *Projects*"
            description="Logos, brand identity and creative systems from our graphic designing service line."
          />
          <div className="mt-10">
            <CapabilityShowcase categorySlug="graphic-designing" />
          </div>
        </div>
      </section>

      {/* Video Editing Projects */}
      <section className="bg-bg py-20 lg:py-24">
        <div className="container-x">
          <SectionHeading
            eyebrow="Category 04"
            title="Video Editing *Projects*"
            description="Social-first editing — YouTube, Reels, TikTok, podcasts and captions — from our video editing service line."
          />
          <div className="mt-10">
            <CapabilityShowcase categorySlug="video-editing" />
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
