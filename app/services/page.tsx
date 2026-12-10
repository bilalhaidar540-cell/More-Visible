import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Search, Code2, Palette, Clapperboard } from "lucide-react";
import { PageHeader } from "@/components/ui/page-header";
import { SectionHeading } from "@/components/ui/section-heading";
import { CtaBand } from "@/components/layout/cta-band";
import { StaggerGroup, StaggerItem } from "@/components/animations/reveal";
import { serviceCategories, allServices, serviceHref } from "@/data/services";

export const metadata: Metadata = {
  title: { absolute: "Services — SEO, Web Development, Graphic Design & Video Editing | More Visible" },
  alternates: { canonical: "/services" },
  description:
    "More Visible delivers four focused service lines: SEO services, web development, graphic designing and basic video editing. Explore every service and find the right fit for your business.",
};

const ICONS: Record<string, React.ReactNode> = {
  seo: <Search className="h-6 w-6" />,
  "web-development": <Code2 className="h-6 w-6" />,
  "graphic-designing": <Palette className="h-6 w-6" />,
  "video-editing": <Clapperboard className="h-6 w-6" />,
};

export default function ServicesPage() {
  const total = allServices().length;
  return (
    <>
      <PageHeader
        eyebrow="What we do"
        title="Services built for growth"
        highlight="growth"
        description={`Four focused service lines — SEO, web development, graphic designing and basic video editing — covering ${total}+ specialist services. Everything your business needs to get more visible.`}
        crumbs={[{ label: "Services" }]}
      />

      <section className="dark bg-[#0a0a0b] py-20 lg:py-28">
        <div className="container-x">
          <SectionHeading
            eyebrow="Our services"
            title="Four ways we make you *more visible*"
            description="Pick a service line to explore every specialist service inside it."
            theme="dark"
          />
          <StaggerGroup className="mt-12 grid gap-6 sm:grid-cols-2">
            {serviceCategories.map((cat) => (
              <StaggerItem key={cat.slug}>
                <Link
                  href={`/services/${cat.slug}`}
                  className="group relative block h-full overflow-hidden rounded-[16px] border border-white/[0.08] bg-[#171717] p-8 transition-all duration-500 hover:-translate-y-1.5 hover:border-brand-red/45 hover:shadow-[0_28px_70px_-20px_rgba(227,38,54,0.35)] lg:p-10"
                >
                  <span
                    aria-hidden
                    className="absolute left-0 top-0 h-[3px] w-full origin-left scale-x-0 bg-brand-red transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100"
                  />
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-[6px] bg-brand-red/12 text-brand-red">
                    {ICONS[cat.slug]}
                  </span>
                  <h2 className="mt-5 font-display text-2xl font-bold tracking-tight text-white lg:text-[26px]">
                    {cat.title}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-white/65">{cat.intro}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {(cat.subCategories ?? []).map((sc) => (
                      <span key={sc.slug} className="rounded-full border border-white/12 bg-white/6 px-3 py-1 text-xs font-semibold text-white/70">
                        {sc.title}
                      </span>
                    ))}
                    {!cat.subCategories && (cat.services ?? []).slice(0, 4).map((s) => (
                      <span key={s.slug} className="rounded-full border border-white/12 bg-white/6 px-3 py-1 text-xs font-semibold text-white/70">
                        {s.title}
                      </span>
                    ))}
                  </div>
                  <span className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-brand-red">
                    Explore {cat.shortTitle}
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                </Link>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* all services index */}
      <section className="bg-bg py-20 lg:py-24">
        <div className="container-x">
          {serviceCategories.map((cat) => {
            const items = cat.subCategories
              ? cat.subCategories.flatMap((sc) =>
                  sc.services.map((s) => ({ ...s, path: serviceHref(cat, s, sc), sub: sc.title })),
                )
              : (cat.services ?? []).map((s) => ({ ...s, path: serviceHref(cat, s), sub: "" }));
            return (
              <div key={cat.slug} className="mb-14 last:mb-0">
                <div className="flex flex-wrap items-baseline justify-between gap-4">
                  <h2 className="font-display text-2xl font-bold tracking-tight text-fg">
                    <Link href={`/services/${cat.slug}`} className="transition-colors duration-300 hover:text-brand-red">
                      {cat.title}
                    </Link>
                  </h2>
                  <Link href={`/services/${cat.slug}`} className="link-underline text-sm font-semibold text-brand-red">
                    View category page
                  </Link>
                </div>
                <div className="mt-6 grid gap-x-6 gap-y-2.5 sm:grid-cols-2 lg:grid-cols-3">
                  {items.map((s) => (
                    <Link
                      key={s.path}
                      href={s.path}
                      className="group flex items-center gap-2.5 rounded-[6px] px-2 py-2 text-sm font-medium text-fg/80 transition-colors duration-300 hover:bg-surface hover:text-brand-red"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-brand-red/70" />
                      {s.title}
                    </Link>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <CtaBand />
    </>
  );
}
