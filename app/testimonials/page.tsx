import type { Metadata } from "next";
import { Star, Quote } from "lucide-react";
import { PageHeader } from "@/components/ui/page-header";
import { SectionHeading } from "@/components/ui/section-heading";
import { StaggerGroup, StaggerItem } from "@/components/animations/reveal";
import { DemoPill } from "@/components/ui/badges";
import { CtaBand } from "@/components/layout/cta-band";
import { testimonials } from "@/data/testimonials";
import { siteConfig } from "@/data/site-config";

export const metadata: Metadata = {
  title: "Testimonials — What Clients Say | More Visible",
  description:
    "Read demonstration testimonials from the brands More Visible partners with — transparent, results-focused digital marketing experiences. Replace with real client feedback anytime.",
  alternates: { canonical: "/testimonials" },
};

export default function TestimonialsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Testimonials"
        title="The Voices That Matter Most"
        highlight="Matter Most"
        description="Honest feedback from the businesses we partner with — the clearest measure of what it's like to work with More Visible."
        crumbs={[{ label: "Testimonials" }]}
        highlights={["SEO Services", "Web Development", "Graphic Designing", "Video Editing"]}
      />

      <section className="bg-surface py-12">
        <div className="container-x flex flex-wrap items-center justify-between gap-4">
          <p className="max-w-2xl text-sm leading-relaxed text-fg/60">
            <strong className="text-fg">Demonstration notice:</strong> {siteConfig.demoNotice}
          </p>
          <DemoPill label="Demo testimonials" />
        </div>
      </section>

      <section className="bg-card py-16 lg:py-24">
        <div className="container-x">
          <SectionHeading
            eyebrow="In Their Words"
            title="Partnerships Built on *Trust & Results*"
            className="max-w-2xl"
          />
          <StaggerGroup className="mt-14 grid gap-6 lg:grid-cols-2">
            {testimonials.map((t) => (
              <StaggerItem key={t.id}>
                <figure className="relative flex h-full flex-col overflow-hidden rounded-[6px] border border-line bg-surface/50 p-8 transition-all duration-500 hover:-translate-y-2 hover:border-brand-red hover:bg-card hover:shadow-[0_28px_70px_rgba(23,23,23,0.1)]">
                  <Quote className="absolute right-6 top-6 h-12 w-12 text-brand-red/20" aria-hidden />
                  {typeof t.rating === "number" ? (
                    <div className="flex gap-1" aria-label={`${t.rating} out of 5 stars`}>
                      {Array.from({ length: t.rating }).map((_, s) => (
                        <Star key={s} className="h-4 w-4 fill-brand-red text-brand-red" />
                      ))}
                    </div>
                  ) : (
                    <div className="flex gap-1">
                      <span className="rounded-full border border-line px-2.5 py-0.5 text-[11px] font-semibold text-muted">
                        Awaiting verified client feedback
                      </span>
                    </div>
                  )}
                  <blockquote className="mt-5 flex-1 font-display text-lg font-medium leading-relaxed tracking-tight text-fg">
                    &ldquo;{t.quote}&rdquo;
                  </blockquote>
                  <figcaption className="mt-7 flex items-center gap-4 border-t border-line pt-6">
                    <span className="flex h-12 w-12 items-center justify-center rounded-full bg-surface font-display text-sm font-bold text-brand-red">
                      {t.name
                        .split(" ")
                        .map((w) => w[0])
                        .join("")}
                    </span>
                    <div>
                      <p className="text-sm font-bold text-fg">{t.name}</p>
                      <p className="text-xs text-fg/55">
                        {t.role} — {t.company}
                      </p>
                    </div>
                    <span className="ml-auto rounded-[6px] bg-brand-red/15 px-3.5 py-1.5 text-[11px] font-semibold text-brand-red-dark">
                      {t.service}
                    </span>
                  </figcaption>
                </figure>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      <CtaBand
        title="Experience the *More Visible* Difference"
        text="Join the brands that measure marketing by results. Your free consultation is one click away."
        secondaryLabel="See Our Case Studies"
        secondaryHref="/case-studies"
      />
    </>
  );
}
