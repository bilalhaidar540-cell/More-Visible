import type { Metadata } from "next";
import { ServicePageTemplate } from "@/components/services/service-page-template";
import { getServiceBySlug } from "@/data/services";

const service = getServiceBySlug("ai-solutions")!;

export const metadata: Metadata = {
  title: "AI Solutions — AI Marketing, Automation & GEO",
  description: service.metaDescription,
  alternates: { canonical: "/ai-solutions" },
  openGraph: {
    title: "AI Solutions | More Visible",
    description: service.metaDescription,
    url: "/ai-solutions",
  },
};

export default function AiSolutionsPage() {
  return <ServicePageTemplate slug="ai-solutions" />;
}
