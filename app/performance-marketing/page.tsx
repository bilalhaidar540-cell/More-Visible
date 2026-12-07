import type { Metadata } from "next";
import { ServicePageTemplate } from "@/components/services/service-page-template";
import { getServiceBySlug } from "@/data/services";

const service = getServiceBySlug("performance-marketing")!;

export const metadata: Metadata = {
  title: "Performance Marketing — Google Ads, Meta Ads & PPC Management",
  description: service.metaDescription,
  alternates: { canonical: "/performance-marketing" },
  openGraph: {
    title: "Performance Marketing | More Visible",
    description: service.metaDescription,
    url: "/performance-marketing",
  },
};

export default function PerformanceMarketingPage() {
  return <ServicePageTemplate slug="performance-marketing" />;
}
