"use client";

/**
 * Featured case studies — auto-advancing, draggable horizontal slider
 * with stats-rich cards. "Moves on its own, or drag."
 */
import Link from "next/link";
import Image from "next/image";
import { useReducedMotion } from "framer-motion";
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
  const [interaction, setInteraction] = useState(0);
  const [ready, setReady] = useState(false);
  const featured = caseStudies;
  const count = featured.length;
  // Three copies permit a smooth transition across either end. The viewport is
  // silently returned to the identical middle copy after scrolling settles.
  const cards = [...featured, ...featured, ...featured];
  const slotRef = useRef(count);
  const settleTimer = useRef(0);
  const draggingRef = useRef(false);
  const pointerRef = useRef<{ x: number; scroll: number; moved: boolean } | null>(null);
  const suppressClick = useRef(false);

  const positionFor = useCallback((slot: number) => {
    const track = trackRef.current;
    const card = track?.children[slot] as HTMLElement | undefined;
    if (!track || !card) return 0;
    const padding = parseFloat(getComputedStyle(track).paddingLeft) || 0;
    return track.scrollLeft + card.getBoundingClientRect().left - track.getBoundingClientRect().left - padding;
  }, []);

  const scrollToSlot = useCallback((slot: number, smooth = true) => {
    const track = trackRef.current;
    if (!track) return;
    slotRef.current = slot;
    setIndex(((slot % count) + count) % count);
    track.scrollTo({ left: positionFor(slot), behavior: smooth && !reduced ? "smooth" : "instant" });
  }, [count, positionFor, reduced]);

  const settle = useCallback(() => {
    const track = trackRef.current;
    if (!track || draggingRef.current) return;
    const padding = parseFloat(getComputedStyle(track).paddingLeft) || 0;
    const left = track.getBoundingClientRect().left + padding;
    let nearest = 0;
    let distance = Infinity;
    Array.from(track.children).forEach((child, i) => {
      const next = Math.abs(child.getBoundingClientRect().left - left);
      if (next < distance) { nearest = i; distance = next; }
    });
    const normalized = count + (nearest % count);
    slotRef.current = normalized;
    setIndex(nearest % count);
    if (nearest !== normalized) track.scrollTo({ left: positionFor(normalized), behavior: "instant" });
  }, [count, positionFor]);

  const scheduleSettle = useCallback(() => {
    window.clearTimeout(settleTimer.current);
    settleTimer.current = window.setTimeout(settle, 180);
  }, [settle]);

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      scrollToSlot(count, false);
      setReady(true);
    });
    return () => { cancelAnimationFrame(frame); window.clearTimeout(settleTimer.current); };
  }, [count, scrollToSlot]);

  useEffect(() => {
    const onResize = () => {
      if (!draggingRef.current) scrollToSlot(slotRef.current, false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [scrollToSlot]);

  const go = useCallback((dir: 1 | -1) => {
    window.clearTimeout(settleTimer.current);
    // Normalize before a second quick click can run beyond the cloned track.
    let current = slotRef.current;
    if (current + dir < 0 || current + dir >= count * 3) {
      current = count + ((current % count) + count) % count;
      scrollToSlot(current, false);
    }
    scrollToSlot(current + dir);
    setInteraction((value) => value + 1);
    scheduleSettle();
  }, [count, scheduleSettle, scrollToSlot]);

  useEffect(() => {
    if (!playing || dragging || reduced || !ready || count < 2) return;
    const timer = window.setTimeout(() => go(1), AUTO_MS);
    return () => window.clearTimeout(timer);
  }, [playing, dragging, reduced, ready, count, go, interaction]);

  const pauseOrPlay = () => {
    if (playing) {
      const track = trackRef.current;
      if (track) track.scrollTo({ left: track.scrollLeft, behavior: "instant" });
      scheduleSettle();
    }
    setPlaying((value) => !value);
    setInteraction((value) => value + 1);
  };

  const finishDrag = () => {
    if (!draggingRef.current) return;
    draggingRef.current = false;
    pointerRef.current = null;
    setDragging(false);
    setInteraction((value) => value + 1);
    scheduleSettle();
  };

  return (
    <section className="relative overflow-hidden bg-surface py-24 lg:py-32">
      <div aria-hidden className="pointer-events-none absolute -right-20 top-10 h-[400px] w-[400px] rounded-[6px] bg-brand-red/8 blur-[130px]" />
      <div className="container-x relative">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <SectionHeading
            eyebrow="The Proof — Demonstration Stories"
            title="Featured *Case Studies*"
            description="Qualitative stories of confirmed work — strategy and approach, without invented numbers. Verified figures are added only when publicly available."
            className="max-w-2xl"
          />
          <div className="flex items-center gap-3">
            <DemoPill />

          </div>
        </div>
      </div>

      {/* slider track */}
      <div
        ref={trackRef}
        aria-label="Case studies carousel"
        className={`mt-12 flex gap-6 overflow-x-auto px-6 pb-6 pt-2 [scrollbar-width:none] scroll-pl-6 lg:px-[max(2.5rem,calc((100vw-82rem)/2+2.5rem))] lg:scroll-pl-[max(2.5rem,calc((100vw-82rem)/2+2.5rem))] [&::-webkit-scrollbar]:hidden ${dragging ? "cursor-grabbing select-none" : "snap-x snap-mandatory"}`}
        onScroll={scheduleSettle}
        onTouchStart={() => { draggingRef.current = true; setDragging(true); }}
        onTouchEnd={finishDrag}
        onTouchCancel={finishDrag}
        onPointerDown={(event) => {
          if (event.pointerType !== "mouse" || event.button !== 0) return;
          suppressClick.current = false;
          pointerRef.current = { x: event.clientX, scroll: event.currentTarget.scrollLeft, moved: false };
          draggingRef.current = true;
          setDragging(true);
        }}
        onPointerMove={(event) => {
          const pointer = pointerRef.current;
          if (!pointer || event.pointerType !== "mouse") return;
          const delta = event.clientX - pointer.x;
          if (Math.abs(delta) > 6 && !pointer.moved) {
            pointer.moved = true;
            event.currentTarget.setPointerCapture(event.pointerId);
          }
          if (pointer.moved) {
            event.preventDefault();
            event.currentTarget.scrollLeft = pointer.scroll - delta;
          }
        }}
        onPointerUp={(event) => {
          if (event.pointerType !== "mouse") return;
          suppressClick.current = !!pointerRef.current?.moved;
          finishDrag();
        }}
        onPointerLeave={(event) => { if (event.pointerType === "mouse" && !pointerRef.current?.moved) finishDrag(); }}
        onPointerCancel={finishDrag}
        onClickCapture={(event) => {
          if (suppressClick.current) { event.preventDefault(); event.stopPropagation(); suppressClick.current = false; }
        }}
      >
        {cards.map((cs, i) => (
          <article
            key={`${cs.slug}-${Math.floor(i / count)}`}
            aria-hidden={i < count || i >= count * 2 ? true : undefined}
            className="group relative w-[82vw] max-w-[26rem] shrink-0 snap-start overflow-hidden rounded-[6px] border border-line bg-fg/[0.045] transition-all duration-500 hover:-translate-y-2 hover:border-brand-red/40 sm:w-[24rem]"
          >
            <Link href={`/case-studies/${cs.slug}`} tabIndex={i < count || i >= count * 2 ? -1 : undefined} className="flex h-full flex-col" draggable={false}>
              <div className="relative h-48 overflow-hidden">
                <Image
                  src={cs.image}
                  alt={`${cs.client} case study`}
                  fill
                  sizes="24rem"
                  className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-108"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-ink via-brand-ink/25 to-transparent" />
                <span className="absolute left-4 top-4 rounded-[6px] bg-brand-red px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-white">
                  {cs.industry}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-red">
                  {cs.client}
                </p>
                <h3 className="mt-2 font-display text-lg font-bold leading-snug tracking-tight text-fg">
                  {cs.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-muted">{cs.summary}</p>

                <div className="mt-5 grid grid-cols-2 gap-3">
                  {cs.stats.slice(0, 4).map((stat) => (
                    <div key={stat.label} className="rounded-xl bg-fg/10 p-3">
                      <p className="font-display text-lg font-bold text-brand-red">{stat.value}</p>
                      <p className="mt-0.5 text-[10px] leading-tight text-muted">{stat.label}</p>
                    </div>
                  ))}
                </div>

                <div className="mt-6 flex items-center gap-2 text-sm font-semibold text-brand-red">
                  Read the case study
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                </div>
              </div>
            </Link>
          </article>
        ))}
      </div>

      {/* Carousel controls */}
      <div className="container-x mt-3 flex items-center justify-center gap-3" aria-label="Case study controls">
        <button type="button" onClick={pauseOrPlay} disabled={!!reduced} aria-label={reduced ? "Autoplay unavailable with reduced motion" : playing ? "Pause auto-advance" : "Play auto-advance"} className="flex h-11 w-11 items-center justify-center rounded-[6px] border border-line text-fg transition-[background-color,border-color,color,transform] duration-300 hover:scale-105 hover:border-brand-red hover:bg-brand-red hover:text-white focus-visible:border-brand-red disabled:cursor-not-allowed disabled:opacity-50 motion-reduce:transform-none">
          {playing && !reduced ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
        </button>
        <button type="button" onClick={() => go(-1)} aria-label="Previous case study" className="flex h-11 w-11 items-center justify-center rounded-[6px] border border-line text-fg transition-[background-color,border-color,color,transform] duration-300 hover:scale-105 hover:border-brand-red hover:bg-brand-red hover:text-white focus-visible:border-brand-red motion-reduce:transform-none"><ArrowLeft className="h-4 w-4" /></button>
        <button type="button" onClick={() => go(1)} aria-label="Next case study" className="flex h-11 w-11 items-center justify-center rounded-[6px] border border-line text-fg transition-[background-color,border-color,color,transform] duration-300 hover:scale-105 hover:border-brand-red hover:bg-brand-red hover:text-white focus-visible:border-brand-red motion-reduce:transform-none"><ArrowRight className="h-4 w-4" /></button>
      </div>

      {/* drag hint + progress dots */}
      <div className="container-x mt-6 flex items-center justify-between">
        <p className="flex items-center gap-2 text-xs text-muted">
          <GripHorizontal className="h-4 w-4" />
          {reduced ? "Swipe or drag to explore" : playing ? "Moves on its own, or drag" : "Paused — swipe or drag to explore"}
        </p>
        <div className="flex items-center gap-2">
          {featured.map((cs, i) => (
            <button
              key={cs.slug}
              type="button"
              aria-label={`Go to case study ${i + 1}`}
              onClick={() => { scrollToSlot(count + i); setInteraction((value) => value + 1); scheduleSettle(); }}
              className={`h-1.5 rounded-full transition-all duration-500 ${
                i === index ? "w-8 bg-brand-red" : "w-3 bg-fg/20 hover:bg-fg/40"
              }`}
            />
          ))}
        </div>
      </div>

      <div className="container-x mt-12 text-center">
        <Link
          href="/case-studies"
          className="mv-fill group inline-flex items-center gap-2.5 rounded-[6px] border-2 border-line px-8 py-4 text-sm font-bold text-fg transition-all duration-300 hover:border-brand-red hover:text-brand-red"
        >
          View All Case Studies
          <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
        </Link>
      </div>
    </section>
  );
}
