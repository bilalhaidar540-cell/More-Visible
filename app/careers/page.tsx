import type { Metadata } from "next";
import { Briefcase, GraduationCap, HeartHandshake, Laptop, Rocket, Coins, MapPin, Clock } from "lucide-react";
import { PageHeader } from "@/components/ui/page-header";
import { SectionHeading } from "@/components/ui/section-heading";
import { StaggerGroup, StaggerItem, Reveal } from "@/components/animations/reveal";
import { DemoPill } from "@/components/ui/badges";
import { CtaBand } from "@/components/layout/cta-band";
import { Button, ArrowIcon } from "@/components/ui/button";
import { jobOpenings, benefits } from "@/data/careers";

export const metadata: Metadata = {
  title: "Careers — Join the More Visible Team",
  description:
    "Explore open roles at More Visible: SEO, performance marketing, web development, content and design. Hybrid and remote-friendly opportunities based in Lahore, Pakistan.",
  alternates: { canonical: "/careers" },
};

const benefitIcons = [GraduationCap, Rocket, Laptop, HeartHandshake, Coins, Briefcase];

export default function CareersPage() {
  return (
    <>
      <PageHeader
        eyebrow="Careers"
        title="Do the Best Work of Your Career"
        highlight="Best Work"
        description="Join a team of specialists who take craft seriously, help each other grow and build digital marketing that actually delivers — for brands around the world."
        crumbs={[{ label: "Careers" }]}
        highlights={["Hybrid working", "Learning budgets", "Real responsibility"]}
      />

      {/* benefits */}
      <section className="bg-white py-20 lg:py-24">
        <div className="container-x">
          <SectionHeading
            eyebrow="Why More Visible"
            title="A Place to *Do Great Work*"
            description="We invest in people who want to master their craft — and we build an environment where that's possible."
            className="max-w-2xl"
          />
          <StaggerGroup className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {benefits.map((benefit, i) => {
              const Icon = benefitIcons[i % benefitIcons.length];
              return (
                <StaggerItem key={benefit.title}>
                  <div className="group h-full rounded-2xl border border-brand-ink/8 bg-brand-mist/60 p-7 transition-all duration-500 hover:-translate-y-2 hover:border-brand-yellow hover:bg-white">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-yellow/12 text-brand-gold transition-colors duration-500 group-hover:bg-brand-yellow group-hover:text-brand-ink">
                      <Icon className="h-5 w-5" />
                    </span>
                    <h3 className="mt-5 font-display text-lg font-bold text-brand-ink">{benefit.title}</h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-brand-ink/60">{benefit.description}</p>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerGroup>
        </div>
      </section>

      {/* openings */}
      <section className="bg-brand-ink py-20 lg:py-28">
        <div className="container-x">
          <div className="flex flex-wrap items-end justify-between gap-8">
            <SectionHeading
              eyebrow="Open Positions"
              title="Current *Opportunities*"
              theme="dark"
              description="Don't see your role? Send us a speculative application — great people are always worth meeting."
            />
            <DemoPill label="Demo openings — edit in /data/careers.ts" />
          </div>

          <div className="mt-12 flex flex-col gap-5">
            {jobOpenings.map((job, i) => (
              <Reveal key={job.id} delay={i * 0.07}>
                <details className="group overflow-hidden rounded-2xl border border-white/10 bg-white/[0.045] transition-colors duration-500 open:border-brand-yellow/40">
                  <summary className="flex cursor-pointer list-none items-start gap-5 p-6 sm:p-8 [&::-webkit-details-marker]:hidden">
                    <div className="flex-1">
                      <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                        <h3 className="font-display text-xl font-bold text-white sm:text-2xl">{job.title}</h3>
                        <span className="rounded-full bg-brand-yellow/15 px-3 py-1 text-[11px] font-semibold text-brand-yellow">
                          {job.type}
                        </span>
                      </div>
                      <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-1.5 text-xs text-white/55">
                        <span className="flex items-center gap-1.5">
                          <Briefcase className="h-3.5 w-3.5 text-brand-yellow" />
                          {job.department}
                        </span>
                        <span className="flex items-center gap-1.5">
                          <MapPin className="h-3.5 w-3.5 text-brand-yellow" />
                          {job.location}
                        </span>
                        <span className="flex items-center gap-1.5">
                          <Clock className="h-3.5 w-3.5 text-brand-yellow" />
                          {job.type}
                        </span>
                      </div>
                    </div>
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/15 text-white transition-all duration-500 group-open:rotate-45 group-open:border-brand-yellow group-open:bg-brand-yellow group-open:text-brand-ink">
                      +
                    </span>
                  </summary>
                  <div className="border-t border-white/8 px-6 pb-8 pt-6 sm:px-8">
                    <p className="max-w-3xl text-sm leading-relaxed text-white/65">{job.summary}</p>
                    <div className="mt-6 grid gap-8 lg:grid-cols-2">
                      <div>
                        <h4 className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-yellow">
                          What you&apos;ll do
                        </h4>
                        <ul className="mt-3.5 flex flex-col gap-2">
                          {job.responsibilities.map((r) => (
                            <li key={r} className="flex items-start gap-2.5 text-sm text-white/65">
                              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-yellow" />
                              {r}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h4 className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-yellow">
                          What you&apos;ll bring
                        </h4>
                        <ul className="mt-3.5 flex flex-col gap-2">
                          {job.requirements.map((r) => (
                            <li key={r} className="flex items-start gap-2.5 text-sm text-white/65">
                              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-yellow" />
                              {r}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                    <div className="mt-8">
                      <Button href="/contact" variant="primary" size="sm" icon={<ArrowIcon />}>
                        Apply for this role
                      </Button>
                    </div>
                  </div>
                </details>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* culture note */}
      <section className="bg-brand-mist py-16">
        <div className="container-x max-w-3xl text-center">
          <SectionHeading
            eyebrow="Our Culture"
            title="Low Ego. High Standards. *Real Support.*"
            description="We're building the kind of agency talented people are proud to call home — where quality is everyone's job and nobody succeeds alone."
            align="center"
          />
          <Reveal delay={0.2}>
            <div className="mt-9 flex justify-center">
              <Button href="/contact" variant="dark" icon={<ArrowIcon />}>
                Send a Speculative Application
              </Button>
            </div>
          </Reveal>
        </div>
      </section>

      <CtaBand
        title="Your Next Chapter Starts *Here*"
        text="Tell us what you're great at — and what you want to get great at next."
        secondaryLabel="About More Visible"
        secondaryHref="/about"
      />
    </>
  );
}
