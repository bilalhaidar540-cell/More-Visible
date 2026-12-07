import type { Metadata } from "next";
import { ServicePageTemplate } from "@/components/services/service-page-template";
import { getServiceBySlug } from "@/data/services";

const service = getServiceBySlug("seo")!;

export const metadata: Metadata = {
  title: "SEO Services — Technical, On-Page, Off-Page & Local SEO",
  description: service.metaDescription,
  alternates: { canonical: "/seo" },
  openGraph: {
    title: "SEO Services | More Visible",
    description: service.metaDescription,
    url: "/seo",
  },
};

export default function SeoPage() {
  return <ServicePageTemplate slug="seo" />;
}
