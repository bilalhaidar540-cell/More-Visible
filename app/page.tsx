import type { Metadata } from "next";
import { CinematicIntro } from "@/components/home/cinematic-intro";
import { Hero } from "@/components/home/hero";
import { ServicesOverview } from "@/components/home/services-overview";
import { StatsBand } from "@/components/home/stats-band";
import { AboutIntro } from "@/components/home/about-intro";
import { CaseStudiesSlider } from "@/components/home/case-studies-slider";
import { WhyChoose } from "@/components/home/why-choose";
import { IndustriesSection } from "@/components/home/industries-section";
import { TestimonialsSection } from "@/components/home/testimonials-section";
import { PortfolioPreview } from "@/components/home/portfolio-preview";
import { InsightsSection } from "@/components/home/insights-section";
import { FaqSection } from "@/components/home/faq-section";
import { ContactCta } from "@/components/home/contact-cta";

export const metadata: Metadata = {
  title: "MV",
  description:
    "More Visible is a digital agency with 2 years of experience delivering SEO services, web development, graphic designing and basic video editing for brands worldwide.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "More Visible — Digital Marketing Agency | Boost Your Online Presence",
    description:
      "SEO services, web development, graphic designing and video editing — strategy-led digital growth for ambitious brands worldwide.",
    url: "/",
  },
};

export default function HomePage() {
  return (
    <>
      <CinematicIntro />
      <Hero />
      <ServicesOverview />
      <StatsBand />
      <AboutIntro />
      <CaseStudiesSlider />
      <WhyChoose />
      <IndustriesSection />
      <TestimonialsSection />
      <PortfolioPreview />
      <InsightsSection />
      <FaqSection />
      <ContactCta />
    </>
  );
}
