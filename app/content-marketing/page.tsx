import type { Metadata } from "next";
import { ServicePageTemplate } from "@/components/services/service-page-template";
import { getServiceBySlug } from "@/data/services";

const service = getServiceBySlug("content-marketing")!;

export const metadata: Metadata = {
  title: "Content Marketing — SEO Content, Thought Leadership & Digital PR",
  description: service.metaDescription,
  alternates: { canonical: "/content-marketing" },
  openGraph: {
    title: "Content Marketing | More Visible",
    description: service.metaDescription,
    url: "/content-marketing",
  },
};

export default function ContentMarketingPage() {
  return <ServicePageTemplate slug="content-marketing" />;
}
