/**
 * Service detail & sub-category page template.
 * Renders both /services/[category]/[slug] page kinds from catalogue data.
 */
import Link from "next/link";
import { ArrowRight, CheckCircle2, Layers } from "lucide-react";
import { PageHeader } from "@/components/ui/page-header";
import { SectionHeading } from "@/components/ui/section-heading";
import { Accordion, type AccordionItemData } from "@/components/ui/accordion";
import { CtaBand } from "@/components/layout/cta-band";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/animations/reveal";
import { sectionServices, serviceHref, type ResolvedServicePage } from "@/data/services";

const PROCESS: Record<string, { step: string; title: string; body: string }[]> = {
  seo: [
    { step: "01", title: "Discover", body: "We audit your site, market and competitors to find the fastest routes to organic growth." },
    { step: "02", title: "Plan", body: "A prioritized roadmap — the right keywords, fixes and content mapped to business goals." },
    { step: "03", title: "Execute", body: "Implementation with clean documentation, whether we work solo or alongside your team." },
    { step: "04", title: "Measure", body: "Transparent reporting on rankings, traffic and conversions — with the next moves clear." },
  ],
  "web-development": [
    { step: "01", title: "Scope", body: "Goals, audience, content and functionality defined before any pixels are placed." },
    { step: "02", title: "Design", body: "Wireframes to polished UI — every screen designed for clarity and conversion." },
    { step: "03", title: "Build", body: "Clean, fast, accessible development with your team involved at every milestone." },
    { step: "04", title: "Launch", body: "Tested, SEO-safe launch with training and support so you stay in control." },
  ],
  "graphic-designing": [
    { step: "01", title: "Brief", body: "We learn your brand, audience and goals — the foundation of design that works." },
    { step: "02", title: "Concept", body: "Distinct design directions presented clearly, so choices are easy to make." },
    { step: "03", title: "Refine", body: "Your chosen direction polished to perfection with focused revision rounds." },
    { step: "04", title: "Deliver", body: "Production-ready files in every format you need, with usage guidance." },
  ],
  "video-editing": [
    { step: "01", title: "Send", body: "Upload footage with simple notes — brand assets and preferences if you have them." },
    { step: "02", title: "Edit", body: "Cuts, pacing, audio and graphics shaped into a clean, engaging first cut." },
    { step: "03", title: "Review", body: "One clear feedback round to dial in the details before final export." },
    { step: "04", title: "Deliver", body: "Platform-ready exports in every aspect ratio your channels need." },
  ],
};

export function ServiceDetail({ page }: { page: ResolvedServicePage }) {
  const { category, sub, service, kind } = page;
  const isService = kind === "service";
  const title = isService ? service!.title : sub!.title;
  const desc = isService ? service!.desc : sub!.intro;
  const highlight = title.split(" ").slice(-1).join("");
  const sections = isService ? [] : sectionServices(category, sub!.slug);
  const sectionSlugs = new Set(sections.map((item) => item.slug));
  const faqs: AccordionItemData[] = isService
    ? service!.faqs.map((f) => ({ question: f.q, answer: f.a }))
    : sub!.services
        .filter((item) => !sectionSlugs.has(item.slug))
        .slice(0, 3)
        .flatMap((s) => s.faqs.slice(0, 1))
        .map((f) => ({ question: f.q, answer: f.a }));
  const steps = PROCESS[category.slug] ?? PROCESS.seo;
  const crumbs = [
    { label: "Services", href: "/services" },
    { label: category.title, href: `/services/${category.slug}` },
    ...(sub && isService
      ? [{ label: sub.title, href: `/services/${category.slug}/${sub.slug}` }]
      : []),
    ...(isService ? [{ label: service!.title }] : [{ label: sub!.title }]),
  ];

  const related = isService
    ? (page.siblings.filter((s) => s.slug !== service!.slug).slice(0, 4))
    : sub!.services.filter((item) => !sectionSlugs.has(item.slug)).slice(0, 4);

  return (
    <>
      <PageHeader
        eyebrow={isService ? `${category.shortTitle}${sub ? ` · ${sub.title}` : ""}` : category.shortTitle}
        title={title}
        highlight={title.includes(highlight) ? highlight : undefined}
        description={desc}
        crumbs={crumbs}
      />

      {/* Overview + what's included */}
      <section className="relative bg-bg py-20 lg:py-28">
        <div className="container-x">
          <div className="grid gap-14 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
            <div>
              <SectionHeading
                eyebrow="Overview"
                title={isService ? `What ${service!.title} *Delivers*` : `Inside ${sub!.title}`}
                description={
                  isService
                    ? `${service!.title} by More Visible is built for businesses that want measurable progress, not vanity metrics. Part of our ${category.title.toLowerCase()} offering, this service combines hands-on execution with clear communication and honest reporting.`
                    : `${sub!.intro} Every engagement is delivered by the More Visible team with the same focus on clarity, quality and results.`
                }
              />
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/contact"
                  className="mv-fill mv-fill-deep group inline-flex items-center gap-2.5 rounded-[6px] bg-brand-red px-7 py-3.5 text-sm font-bold text-white"
                >
                  Get a Free Consultation
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
                <Link
                  href={`/services/${category.slug}`}
                  className="mv-fill group inline-flex items-center gap-2.5 rounded-[6px] border-2 border-fg px-7 py-3.5 text-sm font-bold text-fg"
                >
                  All {category.shortTitle}
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </div>
            </div>

            <div>
              <h3 className="font-display text-xl font-bold tracking-tight text-fg">
                {isService ? "What's included" : "Services in this category"}
              </h3>
              {isService ? (
                <StaggerGroup className="mt-6 grid gap-3 sm:grid-cols-2">
                  {service!.features.map((f) => (
                    <StaggerItem key={f}>
                      <div className="flex items-start gap-3 rounded-[6px] border border-line bg-card p-4">
                        <CheckCircle2 className="mt-0.5 h-4.5 w-4.5 shrink-0 text-brand-red" />
                        <span className="text-sm font-medium leading-relaxed text-fg">{f}</span>
                      </div>
                    </StaggerItem>
                  ))}
                </StaggerGroup>
              ) : (
                <StaggerGroup className="mt-6 grid gap-3 sm:grid-cols-2">
                  {sub!.services.map((s) => (
                    <StaggerItem key={s.slug}>
                      <Link
                        href={serviceHref(category, s, category.subCategories?.find((group) => group.services.includes(s)))}
                        className="group flex items-start gap-3 rounded-[6px] border border-line bg-card p-4 transition-colors duration-300 hover:border-brand-red/50"
                      >
                        <Layers className="mt-0.5 h-4.5 w-4.5 shrink-0 text-brand-red" />
                        <span>
                          <span className="block text-sm font-semibold text-fg transition-colors duration-300 group-hover:text-brand-red">
                            {s.title}
                          </span>
                          {!sectionSlugs.has(s.slug) && <span className="mt-1 block text-xs leading-relaxed text-muted">{s.desc}</span>}
                        </span>
                      </Link>
                    </StaggerItem>
                  ))}
                </StaggerGroup>
              )}
            </div>
          </div>
        </div>
      </section>

      {sections.length > 0 && (
        <section className="bg-surface py-20 lg:py-24">
          <div className="container-x">
            <SectionHeading eyebrow="Specialist support" title={`Explore ${title} *services*`} description="Explore the scope, deliverables and answers for each service." />
            <div className="mt-10 grid gap-6 lg:grid-cols-2">
              {sections.map((item) => (
                <Reveal key={item.slug}>
                  <article id={`service-${item.slug}`} className="scroll-mt-28 h-full rounded-[6px] border border-line bg-card p-6 transition-[border-color,box-shadow] duration-300 hover:border-brand-red/45 hover:shadow-[0_20px_50px_-24px_rgba(227,38,54,0.3)] sm:p-8">
                    <h2 className="font-display text-xl font-bold text-fg">{item.title}</h2>
                    <p className="mt-3 text-sm leading-relaxed text-muted">{item.desc}</p>
                    <h3 className="mt-6 text-sm font-semibold text-fg">What&apos;s included</h3>
                    <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                      {item.features.map((feature) => <li key={feature} className="flex items-start gap-2 text-sm text-fg/75"><CheckCircle2 aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-brand-red" />{feature}</li>)}
                    </ul>
                    <div className="mt-6 border-t border-line pt-4">
                      {item.faqs.map((faq) => <details key={faq.q} className="group/faq border-b border-line py-3 last:border-0"><summary className="cursor-pointer text-sm font-semibold text-fg transition-colors hover:text-brand-red">{faq.q}</summary><p className="mt-2 text-sm leading-relaxed text-muted">{faq.a}</p></details>)}
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Process */}
      <section className="dark bg-[#0a0a0b] py-20 lg:py-28">
        <div className="container-x">
          <SectionHeading
            eyebrow="How we work"
            title="A simple process, *professionally* run"
            description="Clear stages, clear communication and no surprises — from first conversation to final delivery."
            theme="dark"
          />
          <StaggerGroup className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((p) => (
              <StaggerItem key={p.step}>
                <div className="h-full rounded-[16px] border border-white/[0.08] bg-[#171717] p-7">
                  <span className="font-display text-sm font-bold text-brand-red">{p.step}</span>
                  <h3 className="mt-3 font-display text-lg font-bold tracking-tight text-white">{p.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/65">{p.body}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* FAQs */}
      <section className="bg-bg py-20 lg:py-28">
        <div className="container-x max-w-3xl">
          <SectionHeading
            eyebrow="FAQs"
            title={`Your ${title} questions, *answered*`}
            description="Straight answers about scope, process and results."
          />
          <Reveal className="mt-10">
            <Accordion items={faqs} theme="light" />
          </Reveal>
        </div>
      </section>

      {/* Related services */}
      <section className="bg-surface py-20 lg:py-24">
        <div className="container-x">
          <SectionHeading
            eyebrow="Keep exploring"
            title={`More from ${category.shortTitle}`}
            description="Related services that pair well with this one."
          />
          <StaggerGroup className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((s) => (
              <StaggerItem key={s.slug}>
                <Link
                  href={serviceHref(category, s, category.subCategories?.find((group) => group.services.includes(s)))}
                  className="group flex h-full flex-col rounded-[16px] border border-line bg-card p-6 transition-all duration-500 hover:-translate-y-1.5 hover:border-brand-red/45 hover:shadow-[0_28px_70px_-20px_rgba(227,38,54,0.25)]"
                >
                  <h3 className="font-display text-base font-bold tracking-tight text-fg transition-colors duration-300 group-hover:text-brand-red">
                    {s.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{s.desc}</p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-brand-red">
                    Learn more
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                </Link>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
