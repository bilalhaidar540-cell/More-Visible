import type { Metadata } from "next";
import { ServicePageTemplate } from "@/components/services/service-page-template";
import { getServiceBySlug } from "@/data/services";

const service = getServiceBySlug("video-marketing")!;

export const metadata: Metadata = {
  title: "Video Marketing — Brand Films, Explainers & Video Advertising",
  description: service.metaDescription,
  alternates: { canonical: "/video-marketing" },
  openGraph: {
    title: "Video Marketing | More Visible",
    description: service.metaDescription,
    url: "/video-marketing",
  },
};

export default function VideoMarketingPage() {
  return <ServicePageTemplate slug="video-marketing" />;
}
