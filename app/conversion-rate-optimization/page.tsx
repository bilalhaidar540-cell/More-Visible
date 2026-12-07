import type { Metadata } from "next";
import { ServicePageTemplate } from "@/components/services/service-page-template";
import { getServiceBySlug } from "@/data/services";

const service = getServiceBySlug("conversion-rate-optimization")!;

export const metadata: Metadata = {
  title: "Conversion Rate Optimization — CRO, A/B Testing & Landing Pages",
  description: service.metaDescription,
  alternates: { canonical: "/conversion-rate-optimization" },
  openGraph: {
    title: "Conversion Rate Optimization | More Visible",
    description: service.metaDescription,
    url: "/conversion-rate-optimization",
  },
};

export default function ConversionRateOptimizationPage() {
  return <ServicePageTemplate slug="conversion-rate-optimization" />;
}
