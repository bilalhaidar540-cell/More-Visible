"use client";

/**
 * ─────────────────────────────────────────────────────────────
 *  Premium service card — the shared card design for the
 *  services, AI and industries sections.
 *
 *  Two-column card: left = category label, large bold heading
 *  with selected words in brand red, "KNOW MORE →" link; right =
 *  short description on top and key features in two columns.
 *
 *  Scroll reveal: the card fades up first, then the heading, then
 *  the description + feature list (staggered). Hover: gentle lift,
 *  animated red accent line, red border glow and a subtle 3D tilt
 *  (fine pointers only). All motion respects prefers-reduced-motion.
 * ─────────────────────────────────────────────────────────────
 */
import { useEffect, useRef, type ReactNode } from "react";
import Link from "next/link";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";

const EASE = [0.16, 1, 0.3, 1] as const;

const cardV = {
  hidden: { opacity: 0, y: 34 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: EASE, delayChildren: 0.12, staggerChildren: 0.1 },
  },
};

const itemV = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: EASE } },
};

export interface ServiceCardProps {
  category: string;
  title: string;
  /** Substring of `title` rendered in brand red */
  highlight?: string;
  description: string;
  features: string[];
  href: string;
  ctaLabel?: string;
  /** Index used for the stagger between consecutive cards */
  index?: number;
  /** "wide" = full-width two-column card; "grid" = compact card */
  layout?: "wide" | "grid";
}

function HighlightedTitle({ title, highlight }: { title: string; highlight?: string }) {
  if (!highlight || !title.includes(highlight)) return <>{title}</>;
  const i = title.indexOf(highlight);
  return (
    <>
      {title.slice(0, i)}
      <span className="text-brand-red">{highlight}</span>
      {title.slice(i + highlight.length)}
    </>
  );
}

export function ServiceCard({
  category,
  title,
  highlight,
  description,
  features,
  href,
  ctaLabel = "Know More",
  index = 0,
  layout = "wide",
}: ServiceCardProps) {
  const reduce = useReducedMotion();
  const fineRef = useRef(false);
  const ref = useRef<HTMLDivElement>(null);
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const srx = useSpring(rx, { stiffness: 160, damping: 18, mass: 0.4 });
  const sry = useSpring(ry, { stiffness: 160, damping: 18, mass: 0.4 });

  useEffect(() => {
    fineRef.current = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  }, []);

  const onMove = (e: React.PointerEvent) => {
    if (!fineRef.current || reduce) return;
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    ry.set(((e.clientX - r.left) / r.width - 0.5) * 6.4);
    rx.set(-((e.clientY - r.top) / r.height - 0.5) * 5.2);
  };
  const onLeave = () => {
    rx.set(0);
    ry.set(0);
  };

  const wide = layout === "wide";
  const delay = Math.min(index * 0.09, 0.36);

  return (
    <motion.article
      ref={ref}
      variants={cardV}
      initial={reduce ? "show" : "hidden"}
      whileInView="show"
      viewport={{ once: true, margin: "-80px" }}
      transition={{ delay }}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      style={{ rotateX: srx, rotateY: sry, transformPerspective: 1200 }}
      className={`svc-card group relative overflow-hidden rounded-[16px] border border-white/[0.08] bg-[#171717] transition-[border-color,box-shadow,translate] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5 hover:border-brand-red/45 hover:shadow-[0_28px_70px_-20px_rgba(227,38,54,0.35)] ${
        wide ? "p-8 lg:p-11" : "p-7 lg:p-8"
      }`}
    >
      {/* animated red accent line */}
      <span
        aria-hidden
        className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 bg-brand-red transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100"
      />

      <div
        className={
          wide
            ? "grid items-start gap-9 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.12fr)] lg:gap-12"
            : "flex h-full flex-col"
        }
      >
        {/* ── left: category, heading, KNOW MORE ── */}
        <div className={wide ? "" : "flex h-full flex-col"}>
          <motion.p
            variants={itemV}
            className="text-[11px] font-semibold uppercase tracking-[0.22em] text-brand-red"
          >
            {category}
          </motion.p>
          <motion.h3
            variants={itemV}
            className={`mt-3 font-display font-bold tracking-tight text-white ${
              wide
                ? "text-[clamp(26px,3.1vw,40px)] leading-[1.08]"
                : "text-[clamp(20px,2vw,25px)] leading-[1.15]"
            }`}
          >
            <HighlightedTitle title={title} highlight={highlight} />
          </motion.h3>

          <motion.div variants={itemV} className={wide ? "mt-8" : "mt-6 lg:mt-auto lg:pt-6"}>
            <Link
              href={href}
              className="relative z-10 inline-flex items-center gap-2.5 text-[12px] font-bold uppercase tracking-[0.2em] text-white after:absolute after:inset-0 after:content-['']"
            >
              {ctaLabel}
              <ArrowRight className="h-4 w-4 text-brand-red transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1.5" />
            </Link>
          </motion.div>
        </div>

        {/* ── right: description + features ── */}
        <motion.div variants={itemV} className={wide ? "" : "mt-7"}>
          <p
            className={`leading-relaxed text-white/55 ${wide ? "text-[15px]" : "text-[13.5px]"}`}
          >
            {description}
          </p>
          <ul className="mt-6 grid grid-cols-1 gap-x-8 gap-y-3 sm:grid-cols-2">
            {features.map((f) => (
              <li key={f} className="flex items-start gap-2.5">
                <Check className="mt-[3px] h-3.5 w-3.5 shrink-0 text-brand-red" strokeWidth={2.5} />
                <span className={`leading-snug text-white/60 ${wide ? "text-[13.5px]" : "text-[12.5px]"}`}>
                  {f}
                </span>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </motion.article>
  );
}

/** Title → red-highlight substring map for the service catalogue. */
export const serviceTitleHighlights: Record<string, string> = {
  seo: "Optimization",
  "performance-marketing": "Performance",
  "ai-solutions": "AI",
  "social-media-marketing": "Social Media",
  "web-development": "Design & Development",
  "lead-generation": "Generation",
  "video-marketing": "Video",
  "content-marketing": "Content",
  "conversion-rate-optimization": "Conversion Rate",
  "marketing-automation": "Automation",
};

export type { ReactNode };
