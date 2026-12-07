import type { Metadata } from "next";
import { ServicePageTemplate } from "@/components/services/service-page-template";
import { getServiceBySlug } from "@/data/services";

const service = getServiceBySlug("social-media-marketing")!;

export const metadata: Metadata = {
  title: "Social Media Marketing — Strategy, Content & Paid Social",
  description: service.metaDescription,
  alternates: { canonical: "/social-media-marketing" },
  openGraph: {
    title: "Social Media Marketing | More Visible",
    description: service.metaDescription,
    url: "/social-media-marketing",
  },
};

export default function SocialMediaMarketingPage() {
  return <ServicePageTemplate slug="social-media-marketing" />;
}
