/**
 * Service page template — composes the PageHeader + section stack
 * for a given service slug. Each service route stays a thin,
 * dedicated page.tsx with its own metadata.
 */
import { PageHeader } from "@/components/ui/page-header";
import { ServiceSections } from "@/components/services/service-sections";
import { getServiceBySlug } from "@/data/services";
import { notFound } from "next/navigation";

export function ServicePageTemplate({ slug }: { slug: string }) {
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  // Highlight the closing phrase of the title (never the whole title)
  const words = service.title.split(" ");
  const highlight =
    words.length > 2
      ? words.slice(-2).join(" ").replace(/^&\s*/, "")
      : words[words.length - 1];

  return (
    <>
      <PageHeader
        eyebrow={service.category}
        title={service.title}
        highlight={highlight}
        description={`${service.tagline} ${service.metaDescription}`}
        crumbs={[
          { label: "Services", href: "/services" },
          { label: service.shortTitle },
        ]}
        highlights={service.heroPoints}
      />
      <ServiceSections slug={slug} />
    </>
  );
}
