import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CheckCircle2, Target, Eye, Heart, Lightbulb, ArrowUpRight } from "lucide-react";
import { PageHeader } from "@/components/ui/page-header";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/animations/reveal";
import { Counter } from "@/components/animations/counter";
import { DemoPill } from "@/components/ui/badges";
import { CtaBand } from "@/components/layout/cta-band";
import { siteConfig } from "@/data/site-config";
import { team } from "@/data/team";

export const metadata: Metadata = {
  title: "About Us — Our Mission, Vision & Team",
  description:
    "More Visible is an international digital marketing agency from Pakistan. Learn about our mission, our 360° approach and the specialists behind the strategy.",
  alternates: { canonical: "/about" },
};

const values = [
  {
    icon: Target,
    title: "Results Over Activity",
    text: "We measure success in enquiries, sales and revenue — not impressions, meetings or busywork.",
  },
  {
    icon: Eye,
    title: "Radical Transparency",
    text: "Clear reporting, honest timelines and direct communication. You always know what we're doing and why.",
  },
  {
    icon: Lightbulb,
    title: "Strategy Before Tactics",
    text: "Every channel, campaign and asset ladders up to one commercial plan. Ideas earn their place with evidence.",
  },
  {
    icon: Heart,
    title: "Partnership, Not Vendorship",
    text: "We build long-term relationships where your goals become our scoreboard — 95% of clients stay with us.",
  },
];

const approach = [
  {
    step: "01",
    title: "Listen & Diagnose",
    text: "We start with your business: goals, margins, customers and constraints — plus an honest audit of your current digital performance.",
  },
  {
    step: "02",
    title: "Design the Strategy",
    text: "A clear, prioritized roadmap connects channels to outcomes, with budgets, timelines and success metrics agreed up front.",
  },
  {
    step: "03",
    title: "Execute with Craft",
    text: "Specialist teams deliver — SEO, web development, graphic design and video editing working as one, with quality standards on every asset.",
  },
  {
    step: "04",
    title: "Measure & Adapt",
    text: "Continuous optimization against real commercial data. What works gets scaled; what doesn't gets changed without ego.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About More Visible"
        title="The Growth Partner Behind Ambitious Brands"
        highlight="Ambitious Brands"
        description="We are strategists, creatives and technologists who believe digital marketing should be accountable, transparent and genuinely transformative for the businesses we serve."
        crumbs={[{ label: "About Us" }]}
        highlights={["Founded in Pakistan", "Serving clients worldwide", "360° digital expertise"]}
      />

      {/* Mission / vision */}
      <section className="relative overflow-hidden bg-card py-20 lg:py-28">
        <div className="container-x">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
            <div>
              <SectionHeading
                eyebrow="Our Mission"
                title="Make Great Businesses *Impossible to Overlook*"
              />
              <Reveal delay={0.1}>
                <p className="mt-6 text-base leading-relaxed text-fg/65">
                  Our mission is simple: help outstanding businesses get the visibility they
                  deserve. We combine proven digital expertise with focused execution to turn
                  marketing investment into measurable growth — qualified leads, stronger
                  brands and durable competitive advantage.
                </p>
              </Reveal>
              <Reveal delay={0.18}>
                <p className="mt-4 text-base leading-relaxed text-fg/65">
                  From our base in {siteConfig.address.city}, {siteConfig.address.country}, we
                  work as an extension of teams across the world — bringing structure,
                  accountability and senior judgment to every engagement.
                </p>
              </Reveal>
            </div>
            <div>
              <SectionHeading eyebrow="Our Vision" title="A World Where Marketing *Actually Pays Off*" />
              <Reveal delay={0.12}>
                <p className="mt-6 text-base leading-relaxed text-fg/65">
                  We envision a market where businesses of any size can access enterprise-grade
                  digital strategy — where every campaign is traceable to revenue, every agency
                  relationship is built on trust, and modern tools make marketing smarter without making
                  it impersonal.
                </p>
              </Reveal>
              <Reveal delay={0.2}>
                <ul className="mt-7 flex flex-col gap-3">
                  {[
                    "Enterprise-grade expertise, accessible to growing brands",
                    "Every decision connected to commercial outcomes",
                    "Technology in service of people — never the reverse",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand-red-dark" />
                      <span className="text-[15px] font-medium text-fg/80">{item}</span>
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>
          </div>

          {/* stats */}
          <div className="mt-16 grid gap-px overflow-hidden rounded-2xl bg-surface/8 sm:grid-cols-2 lg:grid-cols-4">
            {siteConfig.stats.map((stat) => (
              <div key={stat.label} className="bg-surface/60 p-8">
                <p className="font-display text-4xl font-bold leading-none text-fg">
                  <Counter value={stat.value} suffix={stat.suffix} />
                </p>
                <p className="mt-3 text-sm font-semibold text-fg/75">{stat.label}</p>
                <p className="mt-1 text-xs text-fg/45">{stat.detail}</p>
              </div>
            ))}
          </div>
          <div className="mt-6">
            <DemoPill label="Demonstration figures" />
          </div>
        </div>
      </section>

      {/* Visual band */}
      <section className="relative overflow-hidden bg-surface py-20 lg:py-24">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="relative aspect-[16/11] overflow-hidden rounded-[28px]">
            <Image
              src="/images/about-team.jpg"
              alt="The More Visible team at work"
              fill
              sizes="(max-width: 1024px) 90vw, 42vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-brand-ink/50 via-transparent to-transparent" />
          </div>
          <div>
            <SectionHeading
              eyebrow="Why We Exist"
              title="Built for the Way *Modern Growth* Works"
              description="Attention is fragmented, buyers self-educate, and AI is rewriting discovery. More Visible exists to help ambitious brands navigate that complexity with clarity — one integrated team, one growth plan, complete transparency."
            />
            <Reveal delay={0.15}>
              <Link
                href="/careers"
                className="mv-fill mv-fill-deep group mt-8 inline-flex items-center gap-2.5 rounded-[6px] bg-brand-red px-7 py-3.5 text-sm font-bold text-white transition-transform duration-300 hover:-translate-y-1"
              >
                Join Our Team
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-surface py-20 lg:py-28">
        <div className="container-x">
          <SectionHeading
            eyebrow="Our Values"
            title="Principles That Shape *Every Engagement*"
            className="max-w-2xl"
          />
          <StaggerGroup className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v) => (
              <StaggerItem key={v.title}>
                <div className="group h-full rounded-[6px] border border-line bg-card p-7 transition-all duration-500 hover:-translate-y-2 hover:border-brand-red">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-red/12 text-brand-red-dark transition-colors duration-500 group-hover:bg-brand-red group-hover:text-white">
                    <v.icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-5 font-display text-lg font-bold text-fg">{v.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-fg/60">{v.text}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* Approach */}
      <section className="bg-card py-20 lg:py-28">
        <div className="container-x">
          <SectionHeading
            eyebrow="Our Approach"
            title="How We Turn Strategy *Into Growth*"
            description="A disciplined, repeatable process refined across hundreds of engagements."
            className="max-w-2xl"
          />
          <div className="mt-14 grid gap-6 lg:grid-cols-4">
            {approach.map((a, i) => (
              <Reveal key={a.step} delay={i * 0.08}>
                <div className="relative h-full rounded-2xl bg-surface p-7">
                  <span className="font-display text-3xl font-bold text-brand-red">{a.step}</span>
                  <h3 className="mt-4 font-display text-lg font-bold text-fg">{a.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-fg/60">{a.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="bg-surface py-20 lg:py-28">
        <div className="container-x">
          <div className="flex flex-wrap items-end justify-between gap-8">
            <SectionHeading
              eyebrow="The Team"
              title="Specialists, Not *Generalists*"
              description="Senior practitioners across every discipline — working as one team on your growth."
              className="max-w-2xl"
            />
            <DemoPill label="Demo team profiles" />
          </div>
          <StaggerGroup className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {team.map((member) => (
              <StaggerItem key={member.name}>
                <div className="group flex h-full flex-col rounded-[6px] border border-line bg-card p-7 transition-all duration-500 hover:-translate-y-2 hover:border-brand-red">
                  <div className="flex items-center gap-4">
                    <span className="flex h-14 w-14 items-center justify-center rounded-full bg-surface font-display text-lg font-bold text-brand-red">
                      {member.initials}
                    </span>
                    <div>
                      <h3 className="font-display text-lg font-bold text-fg">{member.name}</h3>
                      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-brand-red-dark">
                        {member.role}
                      </p>
                    </div>
                  </div>
                  <p className="mt-5 flex-1 text-sm leading-relaxed text-fg/60">{member.bio}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      <CtaBand
        title="Let's Write Your *Growth Story*"
        text="Whether you're an SME ready to scale or an enterprise with complex requirements — we have the team and the playbook."
      />
    </>
  );
}
