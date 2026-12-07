"use client";

/**
 * Homepage contact section — details + full enquiry form.
 */
import { Mail, Phone, MapPin, MessageCircle, Clock } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/animations/reveal";
import { ContactForm } from "@/components/forms/contact-form";
import { siteConfig } from "@/data/site-config";
import { Marquee } from "@/components/ui/marquee";

export function ContactCta() {
  return (
    <section id="contact" className="relative overflow-hidden bg-brand-mist">
      {/* marquee above */}
      <div className="border-y border-brand-ink/8 bg-brand-ink py-4">
        <Marquee
          items={[
            "Boost Your Online Presence",
            "Free Consultation",
            "Let's Grow Together",
            "More Visible",
          ]}
          separator={<span className="text-brand-yellow">✦</span>}
          className="font-display text-sm font-semibold uppercase tracking-[0.3em] text-white/60"
          reverse
        />
      </div>

      <div className="container-x py-24 lg:py-28">
        <div className="grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          {/* left — details */}
          <div>
            <SectionHeading
              eyebrow="Let's Talk"
              title="Let's Explore New Heights, *Together*"
              description="Book a free consultation with our strategists. We'll review your digital presence and show you where growth is hiding."
            />

            <div className="mt-10 flex flex-col gap-4">
              <Reveal delay={0.1}>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="group flex items-center gap-4 rounded-2xl border border-brand-ink/8 bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:border-brand-yellow hover:shadow-[0_18px_46px_rgba(23,23,23,0.09)]"
                >
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-yellow text-brand-ink">
                    <Mail className="h-5 w-5" />
                  </span>
                  <span>
                    <span className="block text-xs font-semibold uppercase tracking-[0.16em] text-brand-ink/45">
                      Email
                    </span>
                    <span className="block text-[15px] font-bold text-brand-ink">{siteConfig.email}</span>
                  </span>
                </a>
              </Reveal>

              <Reveal delay={0.16}>
                <a
                  href={`tel:${siteConfig.phone}`}
                  className="group flex items-center gap-4 rounded-2xl border border-brand-ink/8 bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:border-brand-yellow hover:shadow-[0_18px_46px_rgba(23,23,23,0.09)]"
                >
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-yellow text-brand-ink">
                    <Phone className="h-5 w-5" />
                  </span>
                  <span>
                    <span className="block text-xs font-semibold uppercase tracking-[0.16em] text-brand-ink/45">
                      Phone
                    </span>
                    <span className="block text-[15px] font-bold text-brand-ink">{siteConfig.phoneDisplay}</span>
                  </span>
                </a>
              </Reveal>

              <Reveal delay={0.22}>
                <a
                  href={siteConfig.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-4 rounded-2xl border border-brand-ink/8 bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:border-brand-yellow hover:shadow-[0_18px_46px_rgba(23,23,23,0.09)]"
                >
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-yellow text-brand-ink">
                    <MessageCircle className="h-5 w-5" />
                  </span>
                  <span>
                    <span className="block text-xs font-semibold uppercase tracking-[0.16em] text-brand-ink/45">
                      WhatsApp
                    </span>
                    <span className="block text-[15px] font-bold text-brand-ink">Live chat — connect now</span>
                  </span>
                </a>
              </Reveal>

              <Reveal delay={0.28}>
                <a
                  href={siteConfig.address.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-start gap-4 rounded-2xl border border-brand-ink/8 bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:border-brand-yellow hover:shadow-[0_18px_46px_rgba(23,23,23,0.09)]"
                >
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand-yellow text-brand-ink">
                    <MapPin className="h-5 w-5" />
                  </span>
                  <span>
                    <span className="block text-xs font-semibold uppercase tracking-[0.16em] text-brand-ink/45">
                      Office
                    </span>
                    <span className="block text-[15px] font-bold leading-relaxed text-brand-ink">
                      {siteConfig.address.line1}, {siteConfig.address.line2}
                      <br />
                      {siteConfig.address.city}, {siteConfig.address.country}
                    </span>
                  </span>
                </a>
              </Reveal>

              <Reveal delay={0.32}>
                <p className="flex items-center gap-2.5 px-2 text-xs text-brand-ink/50">
                  <Clock className="h-3.5 w-3.5" />
                  {siteConfig.hours}
                </p>
              </Reveal>
            </div>
          </div>

          {/* right — form */}
          <Reveal delay={0.15}>
            <div className="rounded-[28px] border border-brand-ink/8 bg-white p-7 shadow-[0_30px_80px_rgba(23,23,23,0.08)] sm:p-10">
              <h3 className="font-display text-2xl font-bold tracking-tight text-brand-ink">
                Book a free digital marketing consultation
              </h3>
              <p className="mt-2 text-sm text-brand-ink/55">
                Fields marked with <span className="text-brand-gold">*</span> are required.
              </p>
              <div className="mt-8">
                <ContactForm />
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
