import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ServiceDetail } from "@/components/services/service-detail";
import { allServicePageParams, resolveServicePage, sectionServices } from "@/data/services";
import { siteConfig } from "@/data/site-config";

interface Params {
  category: string;
  slug: string;
}

export function generateStaticParams(): Params[] {
  return allServicePageParams();
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { category: catSlug, slug } = await params;
  const page = resolveServicePage(catSlug, slug);
  if (!page) return {};
  const title = page.kind === "service" ? page.service!.title : page.sub!.title;
  const description = page.kind === "service" ? page.service!.desc : page.sub!.intro;
  return {
    title: { absolute: `${title} — ${page.category.shortTitle} | More Visible` },
    description: `${description} Delivered by More Visible — 2 years of hands-on experience in ${page.category.shortTitle.toLowerCase()}.`,
    alternates: { canonical: page.path },
    openGraph: { title: `${title} | More Visible`, description, url: page.path },
  };
}

export default async function ServiceSlugPage({ params }: { params: Promise<Params> }) {
  const { category: catSlug, slug } = await params;
  const page = resolveServicePage(catSlug, slug);
  if (!page) notFound();

  const { category, sub, service, kind } = page;
  const title = kind === "service" ? service!.title : sub!.title;
  const description = kind === "service" ? service!.desc : sub!.intro;

  const sectionSlugs = new Set(kind === "sub" ? sectionServices(category, sub!.slug).map((item) => item.slug) : []);
  const faqs = kind === "service" ? service!.faqs : sub!.services.filter((item) => !sectionSlugs.has(item.slug)).slice(0, 3).flatMap((s) => s.faqs.slice(0, 1));

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: title,
        description,
        provider: { "@type": "Organization", name: siteConfig.name, url: siteConfig.url },
        serviceType: category.title,
        areaServed: "Worldwide",
      },
      {
        "@type": "FAQPage",
        mainEntity: faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "/" },
          { "@type": "ListItem", position: 2, name: "Services", item: "/services" },
          { "@type": "ListItem", position: 3, name: category.title, item: `/services/${category.slug}` },
          ...(kind === "service" && sub
            ? [{ "@type": "ListItem", position: 4, name: sub.title, item: `/services/${category.slug}/${sub.slug}` }]
            : []),
          { "@type": "ListItem", position: kind === "service" && sub ? 5 : 4, name: title, item: page.path },
        ],
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <ServiceDetail page={page} />
    </>
  );
}
