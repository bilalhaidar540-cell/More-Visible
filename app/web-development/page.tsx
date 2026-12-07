import type { Metadata } from "next";
import { ServicePageTemplate } from "@/components/services/service-page-template";
import { getServiceBySlug } from "@/data/services";

const service = getServiceBySlug("web-development")!;

export const metadata: Metadata = {
  title: "Web Design & Development — SEO-Friendly, Conversion-Focused Websites",
  description: service.metaDescription,
  alternates: { canonical: "/web-development" },
  openGraph: {
    title: "Web Development | More Visible",
    description: service.metaDescription,
    url: "/web-development",
  },
};

export default function WebDevelopmentPage() {
  return <ServicePageTemplate slug="web-development" />;
}
