import type { Metadata } from "next";
import { ServicePageTemplate } from "@/components/services/service-page-template";
import { getServiceBySlug } from "@/data/services";

const service = getServiceBySlug("lead-generation")!;

export const metadata: Metadata = {
  title: "Lead Generation — Demand Generation & Pipeline Growth",
  description: service.metaDescription,
  alternates: { canonical: "/lead-generation" },
  openGraph: {
    title: "Lead Generation | More Visible",
    description: service.metaDescription,
    url: "/lead-generation",
  },
};

export default function LeadGenerationPage() {
  return <ServicePageTemplate slug="lead-generation" />;
}
