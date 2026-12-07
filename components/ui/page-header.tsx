"use client";

/**
 * Inner-page hero header — dark band with breadcrumbs, animated
 * title, description and optional highlights/visuals.
 */
import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";
import { Breadcrumbs, type Crumb } from "@/components/layout/breadcrumbs";

const EASE = [0.16, 1, 0.3, 1] as const;

export function PageHeader({
  eyebrow,
  title,
  highlight,
  description,
  crumbs,
  highlights,
  children,
  compact = false,
}: {
  eyebrow?: string;
  title: string;
  /** Word/phrase rendered in brand red */
  highlight?: string;
  description?: string;
  crumbs: Crumb[];
  highlights?: string[];
  children?: ReactNode;
  compact?: boolean;
}) {
  const reduced = useReducedMotion();

  // Split title around the highlighted phrase
  const parts = highlight && title.includes(highlight) ? title.split(highlight) : [title];
  const hasHighlight = Boolean(highlight && title.includes(highlight));

  return (
    <section
      className={`relative overflow-hidden bg-surface text-fg ${
        compact ? "pb-16 pt-32 lg:pb-20 lg:pt-40" : "pb-20 pt-32 lg:pb-28 lg:pt-44"
      }`}
    >
      {/* atmosphere */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute -left-32 top-0 h-[420px] w-[420px] rounded-[6px] bg-brand-red/8 blur-[130px]" />
        <div className="absolute -right-20 bottom-0 h-[360px] w-[360px] rounded-[6px] bg-brand-red-dark/8 blur-[120px]" />
        <div
          className="absolute inset-0 opacity-[0.05]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(227,38,54,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(227,38,54,0.5) 1px, transparent 1px)",
            backgroundSize: "64px 64px",
            maskImage: "radial-gradient(ellipse 80% 70% at 50% 20%, black 20%, transparent 75%)",
          }}
        />
      </div>

      <div className="container-x relative">
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: EASE }}
        >
          <Breadcrumbs items={crumbs} className="mb-7" />
        </motion.div>

        {eyebrow && (
          <motion.p
            initial={reduced ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.08, ease: EASE }}
            className="mb-4 inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.24em] text-brand-red"
          >
            <span className="h-px w-8 bg-brand-red" />
            {eyebrow}
          </motion.p>
        )}

        <h1 className="max-w-4xl font-display text-[clamp(2.5rem,6vw,4.6rem)] font-bold leading-[1.02] tracking-tight">
          {hasHighlight ? (
            <>
              <span className="line-mask">
                <motion.span
                  className="block"
                  initial={reduced ? false : { y: "112%" }}
                  animate={{ y: "0%" }}
                  transition={{ duration: 0.95, delay: 0.15, ease: EASE }}
                >
                  {parts[0]}
                  <span className="text-brand-red">{highlight}</span>
                  {parts[1]}
                </motion.span>
              </span>
            </>
          ) : (
            <span className="line-mask">
              <motion.span
                className="block"
                initial={reduced ? false : { y: "112%" }}
                animate={{ y: "0%" }}
                transition={{ duration: 0.95, delay: 0.15, ease: EASE }}
              >
                {title}
              </motion.span>
            </span>
          )}
        </h1>

        {description && (
          <motion.p
            initial={reduced ? false : { opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.32, ease: EASE }}
            className="mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-lg"
          >
            {description}
          </motion.p>
        )}

        {highlights && highlights.length > 0 && (
          <motion.ul
            initial={reduced ? false : { opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.42, ease: EASE }}
            className="mt-8 flex flex-wrap gap-2.5"
          >
            {highlights.map((h) => (
              <li
                key={h}
                className="inline-flex items-center gap-2 rounded-full border border-line bg-fg/5 px-4 py-2 text-xs font-semibold text-muted"
              >
                <span className="h-1.5 w-1.5 rounded-[6px] bg-brand-red" />
                {h}
              </li>
            ))}
          </motion.ul>
        )}

        {children && (
          <motion.div
            initial={reduced ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5, ease: EASE }}
            className="mt-10"
          >
            {children}
          </motion.div>
        )}
      </div>
    </section>
  );
}
