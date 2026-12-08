import type { Metadata } from "next";
import { CinematicIntro } from "@/components/home/cinematic-intro";
import { MarqueeBand } from "@/components/home/marquee-band";
import { Hero } from "@/components/home/hero";
import { ServicesOverview } from "@/components/home/services-overview";
import { StatsBand } from "@/components/home/stats-band";
import { AboutIntro } from "@/components/home/about-intro";
import { CaseStudiesSlider } from "@/components/home/case-studies-slider";
import { WhyChoose } from "@/components/home/why-choose";
import { IndustriesSection } from "@/components/home/industries-section";
import { AiSection } from "@/components/home/ai-section";
import { TestimonialsSection } from "@/components/home/testimonials-section";
import { PortfolioPreview } from "@/components/home/portfolio-preview";
import { InsightsSection } from "@/components/home/insights-section";
import { FaqSection } from "@/components/home/faq-section";
import { ContactCta } from "@/components/home/contact-cta";

export const metadata: Metadata = {
  title: "More Visible — Digital Marketing Agency | Boost Your Online Presence",
  description:
    "More Visible is an international digital marketing agency delivering SEO, performance marketing, social media, web development, AI marketing, lead generation and video marketing for brands worldwide.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "More Visible — Digital Marketing Agency | Boost Your Online Presence",
    description:
      "SEO, performance marketing, social media, web development, AI marketing and more — strategy-led digital growth for ambitious brands worldwide.",
    url: "/",
  },
};

export default function HomePage() {
  return (
    <>
      <CinematicIntro />
      <MarqueeBand />
      <Hero />
      <ServicesOverview />
      <StatsBand />
      <AboutIntro />
      <CaseStudiesSlider />
      <WhyChoose />
      <IndustriesSection />
      <AiSection />
      <TestimonialsSection />
      <PortfolioPreview />
      <InsightsSection />
      <FaqSection />
      <ContactCta />
    </>
  );
}
