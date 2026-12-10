import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { PageHeader } from "@/components/ui/page-header";
import { SectionHeading } from "@/components/ui/section-heading";
import { CtaBand } from "@/components/layout/cta-band";
import { StaggerGroup, StaggerItem } from "@/components/animations/reveal";
import { serviceCategories, getCategory, serviceHref } from "@/data/services";
import { siteConfig } from "@/data/site-config";

interface Params {
  category: string;
}

export function generateStaticParams(): Params[] {
  return serviceCategories.map((c) => ({ category: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { category: slug } = await params;
  const category = getCategory(slug);
  if (!category) return {};
  return {
    title: { absolute: category.metaTitle },
    description: category.metaDescription,
    alternates: { canonical: `/services/${category.slug}` },
    openGraph: { title: category.metaTitle, description: category.metaDescription, url: `/services/${category.slug}` },
  };
}

export default async function ServiceCategoryPage({ params }: { params: Promise<Params> }) {
  const { category: slug } = await params;
  const category = getCategory(slug);
  if (!category) notFound();

  const serviceCount =
    (category.services?.length ?? 0) +
    (category.subCategories?.reduce((n, s) => n + s.services.length, 0) ?? 0);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: category.title,
        description: category.metaDescription,
        provider: { "@type": "Organization", name: siteConfig.name, url: siteConfig.url },
        areaServed: "Worldwide",
        serviceType: category.title,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "/" },
          { "@type": "ListItem", position: 2, name: "Services", item: "/services" },
          { "@type": "ListItem", position: 3, name: category.title, item: `/services/${category.slug}` },
        ],
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <PageHeader
        eyebrow="Services"
        title={category.title}
        highlight={category.title.split(" ").slice(-1)[0]}
        description={`${category.intro} ${serviceCount} specialist services available.`}
        crumbs={[{ label: "Services", href: "/services" }, { label: category.title }]}
      />

      {/* Sub-categories */}
      {category.subCategories && (
        <section className="dark bg-[#0a0a0b] py-20 lg:py-28">
          <div className="container-x">
            <SectionHeading
              eyebrow="Explore the category"
              title={`Specialist ${category.shortTitle.toLowerCase()} *tracks*`}
              description="Each track groups the services that naturally work together."
              theme="dark"
            />
            <StaggerGroup className="mt-12 grid gap-6 sm:grid-cols-2">
              {category.subCategories.map((sub) => (
                <StaggerItem key={sub.slug}>
                  <Link
                    href={`/services/${category.slug}/${sub.slug}`}
                    className="group relative block h-full overflow-hidden rounded-[16px] border border-white/[0.08] bg-[#171717] p-8 transition-all duration-500 hover:-translate-y-1.5 hover:border-brand-red/45 hover:shadow-[0_28px_70px_-20px_rgba(227,38,54,0.35)]"
                  >
                    <span
                      aria-hidden
                      className="absolute left-0 top-0 h-[3px] w-full origin-left scale-x-0 bg-brand-red transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100"
                    />
                    <h3 className="font-display text-xl font-bold tracking-tight text-white">
                      {sub.title}
                      <span className="ml-2 text-xs font-semibold text-brand-red">{sub.services.length} services</span>
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-white/65">{sub.intro}</p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {sub.services.slice(0, 5).map((s) => (
                        <span key={s.slug} className="rounded-full border border-white/12 bg-white/6 px-3 py-1 text-xs font-semibold text-white/70">
                          {s.title}
                        </span>
                      ))}
                    </div>
                    <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-brand-red">
                      Explore
                      <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                    </span>
                  </Link>
                </StaggerItem>
              ))}
            </StaggerGroup>
          </div>
        </section>
      )}

      {/* All services in category */}
      <section className="bg-bg py-20 lg:py-28">
        <div className="container-x">
          <SectionHeading
            eyebrow="Every service"
            title={`All ${category.shortTitle.toLowerCase()} *services*`}
            description="Explore our specialist services, with dedicated pages and detailed service sections."
          />
          <StaggerGroup className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {(category.subCategories
              ? category.subCategories.flatMap((sc) =>
                  sc.services.map((s) => ({ s, sub: sc })),
                )
              : (category.services ?? []).map((s) => ({ s, sub: undefined }))
            ).map(({ s, sub }) => (
              <StaggerItem key={s.slug}>
                <Link
                  href={serviceHref(category, s, sub)}
                  className="group flex h-full flex-col rounded-[16px] border border-line bg-card p-6 transition-all duration-500 hover:-translate-y-1.5 hover:border-brand-red/45 hover:shadow-[0_28px_70px_-20px_rgba(227,38,54,0.25)]"
                >
                  {sub && (
                    <span className="text-xs font-semibold uppercase tracking-wider text-brand-red">{sub.title}</span>
                  )}
                  <h3 className="mt-2 font-display text-lg font-bold tracking-tight text-fg transition-colors duration-300 group-hover:text-brand-red">
                    {s.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{s.desc}</p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-brand-red">
                    Know more
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                </Link>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
