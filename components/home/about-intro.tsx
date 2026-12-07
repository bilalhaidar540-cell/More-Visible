"use client";

/**
 * Agency introduction ("The story") — image + copy + checklist + CTA.
 */
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/animations/reveal";

const points = [
  "Strategy-first: every channel works from one growth plan",
  "Transparent reporting tied to leads, sales and revenue",
  "Senior specialists — no hand-offs to junior teams",
  "You own every account, asset and piece of data",
];

export function AboutIntro() {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], reduced ? ["0%", "0%"] : ["-6%", "6%"]);

  return (
    <section ref={ref} className="relative overflow-hidden bg-brand-mist py-24 lg:py-32">
      <div className="container-x">
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          {/* visual */}
          <div className="relative">
            <motion.div
              initial={reduced ? false : { opacity: 0, clipPath: "inset(8% 8% 8% 8% round 24px)" }}
              whileInView={{ opacity: 1, clipPath: "inset(0% 0% 0% 0% round 24px)" }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
              className="relative aspect-[4/4.4] overflow-hidden rounded-[28px]"
            >
              <motion.div style={{ y }} className="absolute inset-[-8%]">
                <Image
                  src="/images/about-team.jpg"
                  alt="More Visible strategists collaborating on a campaign"
                  fill
                  sizes="(max-width: 1024px) 90vw, 42vw"
                  className="object-cover"
                />
              </motion.div>
              <div className="absolute inset-0 bg-gradient-to-t from-brand-ink/45 via-transparent to-transparent" />
            </motion.div>

            {/* experience badge */}
            <motion.div
              initial={reduced ? false : { opacity: 0, scale: 0.8, y: 24 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="absolute -bottom-7 -right-2 rounded-2xl bg-brand-yellow p-6 shadow-[0_24px_60px_rgba(255,196,0,0.35)] lg:right-8"
            >
              <p className="font-display text-4xl font-bold leading-none text-brand-ink">
                10<span className="text-2xl">+</span>
              </p>
              <p className="mt-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-brand-ink/70">
                Years of combined
                <br />
                experience
              </p>
            </motion.div>

            {/* decorative frame */}
            <div aria-hidden className="absolute -left-5 -top-5 h-28 w-28 rounded-2xl border-2 border-brand-gold/25 lg:-left-8 lg:-top-8" />
          </div>

          {/* copy */}
          <div>
            <SectionHeading
              eyebrow="The Story"
              title="A Digital Marketing Agency Built Around *Your* Growth"
            />
            <Reveal delay={0.1}>
              <p className="mt-6 text-base leading-relaxed text-brand-ink/65">
                More Visible brings together strategists, SEO specialists, media buyers,
                creatives, engineers and AI practitioners with one shared obsession: turning
                digital visibility into measurable business growth. From our home in Pakistan,
                we partner with ambitious brands across the world.
              </p>
            </Reveal>
            <Reveal delay={0.18}>
              <p className="mt-4 text-base leading-relaxed text-brand-ink/65">
                We understand that no two businesses share the same audience, competitive
                landscape or commercial priorities. Our 360° approach connects the right
                capabilities around your objectives — then refines the strategy with data,
                month after month.
              </p>
            </Reveal>

            <ul className="mt-8 flex flex-col gap-3.5">
              {points.map((point, i) => (
                <motion.li
                  key={point}
                  initial={reduced ? false : { opacity: 0, x: -22 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.55, delay: 0.1 + i * 0.09, ease: [0.16, 1, 0.3, 1] }}
                  className="flex items-start gap-3"
                >
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand-gold" />
                  <span className="text-[15px] font-medium text-brand-ink/80">{point}</span>
                </motion.li>
              ))}
            </ul>

            <Reveal delay={0.3}>
              <div className="mt-9 flex flex-wrap items-center gap-4">
                <Link
                  href="/about"
                  className="group inline-flex items-center gap-2.5 rounded-full bg-brand-ink px-7 py-3.5 text-sm font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-brand-yellow hover:text-brand-ink"
                >
                  More About Us
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                </Link>
                <Link
                  href="/careers"
                  className="link-underline text-sm font-semibold text-brand-ink/70 hover:text-brand-ink"
                >
                  Join the team
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
