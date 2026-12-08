import type { Metadata } from "next";
import { Quote, Sparkles } from "lucide-react";
import { PageHeader } from "@/components/ui/page-header";
import { SectionHeading } from "@/components/ui/section-heading";
import { StaggerGroup, StaggerItem } from "@/components/animations/reveal";
import { CtaBand } from "@/components/layout/cta-band";
import { testimonials, testimonialNotice } from "@/data/testimonials";

export const metadata: Metadata = {
  title: "Testimonials — Client Feedback | More Visible",
  description:
    "Sample client testimonial copy covering SEO services, web development, graphic designing and video editing — clearly labeled until verified client feedback is published.",
  alternates: { canonical: "/testimonials" },
};

export default function TestimonialsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Testimonials"
        title="The Voices That Matter Most"
        highlight="Matter Most"
        description="Business-focused feedback on what it's like to work with More Visible — communication, service quality and the value we deliver across every service line."
        crumbs={[{ label: "Testimonials" }]}
        highlights={["SEO Services", "Web Development", "Graphic Designing", "Video Editing"]}
      />

      {/* sample-copy notice */}
      <section className="border-b border-line bg-surface py-6">
        <div className="container-x">
          <p className="flex items-start gap-2.5 text-xs leading-relaxed text-fg/55">
            <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-red" />
            <span>
              <strong className="text-fg/75">Sample testimonial copy.</strong> {testimonialNotice}
            </span>
          </p>
        </div>
      </section>

      <section className="bg-card py-16 lg:py-24">
        <div className="container-x">
          <SectionHeading
            eyebrow="In Their Words"
            title="Partnerships Built on *Trust & Results*"
            description="Concise, honest reflections on working with our SEO, web development, design and video teams."
            className="max-w-2xl"
          />

          <StaggerGroup className="mt-12 grid gap-6 sm:grid-cols-2">
            {testimonials.map((t) => (
              <StaggerItem key={t.id}>
                <figure className="group relative flex h-full flex-col rounded-[16px] border border-line bg-bg p-8 transition-all duration-500 hover:-translate-y-1.5 hover:border-brand-red/40 hover:shadow-[0_28px_70px_-20px_rgba(227,38,54,0.2)]">
                  <div className="flex items-start justify-between gap-3">
                    <Quote className="h-8 w-8 text-brand-red/25" />
                    <span className="rounded-full border border-brand-red/30 bg-brand-red/8 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-brand-red">
                      Sample
                    </span>
                  </div>
                  <blockquote className="mt-4 flex-1 text-[15px] leading-[1.85] text-fg/75">
                    &ldquo;{t.quote}&rdquo;
                  </blockquote>
                  <figcaption className="mt-6 border-t border-line pt-5">
                    <p className="text-xs font-bold uppercase tracking-[0.14em] text-brand-red">{t.service}</p>
                    <p className="mt-1.5 text-xs leading-relaxed text-muted">{t.role}</p>
                  </figcaption>
                </figure>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
