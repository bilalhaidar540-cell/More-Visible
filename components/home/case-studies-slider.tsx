"use client";

/**
 * Featured case studies — auto-advancing, draggable horizontal slider
 * with stats-rich cards. "Moves on its own, or drag."
 */
import Link from "next/link";
import Image from "next/image";
import {
  motion,
  useMotionValue,
  useReducedMotion,
} from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, GripHorizontal, Play, Pause } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { DemoPill } from "@/components/ui/badges";
import { caseStudies } from "@/data/projects";

const AUTO_MS = 5200;

export function CaseStudiesSlider() {
  const reduced = useReducedMotion();
  const trackRef = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [dragging, setDragging] = useState(false);
  const x = useMotionValue(0);
  const featured = caseStudies.slice(0, 6);

  const go = useCallback(
    (dir: 1 | -1) => {
      setIndex((i) => (i + dir + featured.length) % featured.length);
    },
    [featured.length],
  );

  // Auto-advance
  useEffect(() => {
    if (!playing || dragging || reduced) return;
    const t = window.setInterval(() => go(1), AUTO_MS);
    return () => window.clearInterval(t);
  }, [playing, dragging, reduced, go]);

  // Sync scroll position to index
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const child = track.children[index] as HTMLElement | undefined;
    if (child) {
      track.scrollTo({ left: child.offsetLeft - 24, behavior: reduced ? "auto" : "smooth" });
    }
  }, [index, reduced]);

  // Drag to scroll
  const onDragStart = () => setDragging(true);
  const onDragEnd = () => {
    setDragging(false);
    const track = trackRef.current;
    if (!track) return;
    // snap to nearest card
    const children = Array.from(track.children) as HTMLElement[];
    const center = track.scrollLeft + track.clientWidth / 3;
    let nearest = 0;
    let min = Infinity;
    children.forEach((c, i) => {
      const d = Math.abs(c.offsetLeft + c.clientWidth / 2 - center);
      if (d < min) {
        min = d;
        nearest = i;
      }
    });
    setIndex(nearest);
  };

  return (
    <section className="relative overflow-hidden bg-brand-ink py-24 lg:py-32">
      <div aria-hidden className="pointer-events-none absolute -right-20 top-10 h-[400px] w-[400px] rounded-full bg-brand-yellow/8 blur-[130px]" />
      <div className="container-x relative">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <SectionHeading
            eyebrow="The Proof — Demonstration Stories"
            title="Featured *Case Studies*"
            description="Illustrative client stories showing how our full-funnel approach performs. Demonstration content — replace with your real results in /data/projects.ts."
            theme="dark"
            className="max-w-2xl"
          />
          <div className="flex items-center gap-3">
            <DemoPill />
            <button
              type="button"
              onClick={() => setPlaying((p) => !p)}
              aria-label={playing ? "Pause auto-advance" : "Play auto-advance"}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-white/70 transition-colors hover:border-brand-yellow hover:text-brand-yellow"
            >
              {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
            </button>
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="Previous case study"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-white/70 transition-colors hover:border-brand-yellow hover:text-brand-yellow"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label="Next case study"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-white/70 transition-colors hover:border-brand-yellow hover:text-brand-yellow"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* slider track */}
      <motion.div
        ref={trackRef}
        className="mt-12 flex snap-x snap-mandatory gap-6 overflow-x-auto px-6 pb-6 pt-2 [scrollbar-width:none] lg:px-[max(2.5rem,calc((100vw-82rem)/2+2.5rem))] [&::-webkit-scrollbar]:hidden"
        style={{ x }}
        drag={reduced ? false : "x"}
        dragConstraints={{ left: 0, right: 0 }}
        dragElastic={0.08}
        onDragStart={onDragStart}
        onDragEnd={onDragEnd}
      >
        {featured.map((cs, i) => (
          <motion.article
            key={cs.slug}
            initial={reduced ? false : { opacity: 0, y: 34 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.7, delay: (i % 3) * 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="group relative w-[82vw] max-w-[26rem] shrink-0 snap-start overflow-hidden rounded-3xl border border-white/10 bg-white/[0.045] transition-all duration-500 hover:-translate-y-2 hover:border-brand-yellow/40 sm:w-[24rem]"
          >
            <Link href={`/case-studies/${cs.slug}`} className="flex h-full flex-col">
              <div className="relative h-48 overflow-hidden">
                <Image
                  src={cs.image}
                  alt={`${cs.client} case study`}
                  fill
                  sizes="24rem"
                  className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-108"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-ink via-brand-ink/25 to-transparent" />
                <span className="absolute left-4 top-4 rounded-full bg-brand-yellow px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-brand-ink">
                  {cs.industry}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-yellow">
                  {cs.client}
                </p>
                <h3 className="mt-2 font-display text-lg font-bold leading-snug tracking-tight text-white">
                  {cs.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-white/55">{cs.summary}</p>

                <div className="mt-5 grid grid-cols-2 gap-3">
                  {cs.stats.slice(0, 4).map((stat) => (
                    <div key={stat.label} className="rounded-xl bg-white/5 p-3">
                      <p className="font-display text-lg font-bold text-brand-yellow">{stat.value}</p>
                      <p className="mt-0.5 text-[10px] leading-tight text-white/50">{stat.label}</p>
                    </div>
                  ))}
                </div>

                <div className="mt-6 flex items-center gap-2 text-sm font-semibold text-brand-yellow">
                  Read the case study
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                </div>
              </div>
            </Link>
          </motion.article>
        ))}
      </motion.div>

      {/* drag hint + progress dots */}
      <div className="container-x mt-6 flex items-center justify-between">
        <p className="flex items-center gap-2 text-xs text-white/40">
          <GripHorizontal className="h-4 w-4" />
          Moves on its own, or drag
        </p>
        <div className="flex items-center gap-2">
          {featured.map((cs, i) => (
            <button
              key={cs.slug}
              type="button"
              aria-label={`Go to case study ${i + 1}`}
              onClick={() => setIndex(i)}
              className={`h-1.5 rounded-full transition-all duration-500 ${
                i === index ? "w-8 bg-brand-yellow" : "w-3 bg-white/20 hover:bg-white/40"
              }`}
            />
          ))}
        </div>
      </div>

      <div className="container-x mt-12 text-center">
        <Link
          href="/case-studies"
          className="group inline-flex items-center gap-2.5 rounded-full border-2 border-white/18 px-8 py-4 text-sm font-bold text-white transition-all duration-300 hover:border-brand-yellow hover:text-brand-yellow"
        >
          View All Case Studies
          <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
        </Link>
      </div>
    </section>
  );
}
