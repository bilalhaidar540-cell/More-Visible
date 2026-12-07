import type { Metadata } from "next";
import { Mail, Phone, MapPin, MessageCircle, Clock, Globe2 } from "lucide-react";
import { PageHeader } from "@/components/ui/page-header";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/animations/reveal";
import { Accordion } from "@/components/ui/accordion";
import { ContactForm } from "@/components/forms/contact-form";
import { siteConfig } from "@/data/site-config";
import { generalFaqs } from "@/data/faq";

export const metadata: Metadata = {
  title: "Contact Us — Free Digital Marketing Consultation",
  description:
    "Talk to More Visible's strategists about SEO, performance marketing, web development, AI solutions and more. Free consultation for brands worldwide.",
  alternates: { canonical: "/contact" },
};

const contactJsonLd = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  name: "Contact More Visible",
  url: "https://www.morevisible.com/contact",
  mainEntity: {
    "@type": "Organization",
    name: siteConfig.name,
    telephone: siteConfig.phone,
    email: siteConfig.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: `${siteConfig.address.line1}, ${siteConfig.address.line2}`,
      addressLocality: siteConfig.address.city,
      addressCountry: siteConfig.address.countryCode,
    },
  },
};

export default function ContactPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactJsonLd) }}
      />

      <PageHeader
        eyebrow="Contact Us"
        title="Let's Explore New Heights, Together"
        highlight="Together"
        description="Book a free consultation with our strategists. We'll review your digital presence, identify the biggest opportunities and outline exactly how we'd approach them."
        crumbs={[{ label: "Contact" }]}
        highlights={["Free consultation", "Response within 1 business day", "No obligations"]}
        compact
      />

      {/* contact cards */}
      <section className="bg-white pb-4 pt-16 lg:pt-20">
        <div className="container-x">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: Mail,
                label: "Email Us",
                value: siteConfig.email,
                href: `mailto:${siteConfig.email}`,
              },
              {
                icon: Phone,
                label: "Call Us",
                value: siteConfig.phoneDisplay,
                href: `tel:${siteConfig.phone}`,
              },
              {
                icon: MessageCircle,
                label: "WhatsApp",
                value: "Live chat — connect now",
                href: siteConfig.whatsapp,
              },
              {
                icon: MapPin,
                label: "Visit Us",
                value: `${siteConfig.address.line2}, ${siteConfig.address.city}`,
                href: siteConfig.address.mapsUrl,
              },
            ].map((card, i) => (
              <Reveal key={card.label} delay={i * 0.07}>
                <a
                  href={card.href}
                  target={card.href.startsWith("http") ? "_blank" : undefined}
                  rel={card.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="group flex h-full flex-col rounded-2xl border border-brand-ink/8 bg-brand-mist/60 p-6 transition-all duration-500 hover:-translate-y-2 hover:border-brand-yellow hover:bg-white hover:shadow-[0_24px_60px_rgba(23,23,23,0.1)]"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-yellow text-brand-ink">
                    <card.icon className="h-5 w-5" />
                  </span>
                  <p className="mt-4 text-xs font-semibold uppercase tracking-[0.16em] text-brand-ink/45">
                    {card.label}
                  </p>
                  <p className="mt-1.5 text-[15px] font-bold text-brand-ink">{card.value}</p>
                </a>
              </Reveal>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-2 text-xs text-brand-ink/50">
            <span className="flex items-center gap-2">
              <Clock className="h-3.5 w-3.5 text-brand-gold" />
              {siteConfig.hours}
            </span>
            <span className="flex items-center gap-2">
              <Globe2 className="h-3.5 w-3.5 text-brand-gold" />
              Serving clients worldwide
            </span>
          </div>
        </div>
      </section>

      {/* form + map */}
      <section className="bg-white py-16 lg:py-20">
        <div className="container-x grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          <Reveal>
            <div className="rounded-[28px] border border-brand-ink/8 bg-brand-mist/50 p-7 sm:p-10">
              <h2 className="font-display text-[clamp(1.7rem,3vw,2.3rem)] font-bold leading-tight tracking-tight text-brand-ink">
                Book a free digital marketing consultation
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-brand-ink/55">
                Tell us where you want to grow. Fields marked with{" "}
                <span className="text-brand-gold">*</span> are required.
              </p>
              <div className="mt-8">
                <ContactForm />
              </div>
            </div>
          </Reveal>

          <div className="flex flex-col gap-8">
            <Reveal delay={0.1}>
              <div>
                <SectionHeading eyebrow="Our Office" title="Headquartered in *Pakistan*. Built for the World." />
                <p className="mt-5 text-sm leading-relaxed text-brand-ink/60">
                  {siteConfig.address.line1}
                  <br />
                  {siteConfig.address.line2}
                  <br />
                  {siteConfig.address.city}, {siteConfig.address.region}{" "}
                  {siteConfig.address.postalCode}
                  <br />
                  {siteConfig.address.country}
                </p>
                <a
                  href={siteConfig.address.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-brand-gold underline underline-offset-4"
                >
                  Open in Google Maps →
                </a>
              </div>
            </Reveal>

            <Reveal delay={0.18}>
              <div className="overflow-hidden rounded-2xl border border-brand-ink/8 bg-brand-mist">
                <iframe
                  title="More Visible office location"
                  src="https://maps.google.com/maps?q=Gulberg%20III%20Lahore&t=&z=14&ie=UTF8&iwloc=&output=embed"
                  className="h-72 w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-brand-mist py-16 lg:py-24">
        <div className="container-x grid gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div>
            <SectionHeading eyebrow="Before You Ask" title="Quick *Answers*" />
          </div>
          <Accordion items={generalFaqs.slice(0, 6)} defaultOpen={0} />
        </div>
      </section>
    </>
  );
}
