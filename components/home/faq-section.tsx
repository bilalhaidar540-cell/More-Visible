"use client";

/**
 * Homepage FAQ — interactive accordion with big "?" motif.
 */
import { Accordion } from "@/components/ui/accordion";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/animations/reveal";
import { generalFaqs } from "@/data/faq";
import { Button, ArrowIcon } from "@/components/ui/button";

export function FaqSection() {
  return (
    <section className="relative overflow-hidden bg-white py-24 lg:py-32">
      <div aria-hidden className="pointer-events-none absolute -right-24 top-10 select-none font-display text-[22rem] font-bold leading-none text-brand-yellow/8">
        ?
      </div>
      <div className="container-x relative">
        <div className="grid gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHeading
              eyebrow="FAQ"
              title="Questions, *Answered*"
              description="Everything you need to know about working with More Visible — the international digital marketing agency built for growth."
            />
            <Reveal delay={0.2}>
              <div className="mt-9">
                <Button href="/contact" variant="dark" icon={<ArrowIcon />}>
                  Still have questions? Contact us
                </Button>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.12}>
            <Accordion items={generalFaqs.slice(0, 8)} defaultOpen={0} />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
