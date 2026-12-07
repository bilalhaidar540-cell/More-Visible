import type { Metadata } from "next";
import { ServicePageTemplate } from "@/components/services/service-page-template";
import { getServiceBySlug } from "@/data/services";

const service = getServiceBySlug("marketing-automation")!;

export const metadata: Metadata = {
  title: "Marketing Automation — Lifecycle Email, CRM & Workflow Automation",
  description: service.metaDescription,
  alternates: { canonical: "/marketing-automation" },
  openGraph: {
    title: "Marketing Automation | More Visible",
    description: service.metaDescription,
    url: "/marketing-automation",
  },
};

export default function MarketingAutomationPage() {
  return <ServicePageTemplate slug="marketing-automation" />;
}
