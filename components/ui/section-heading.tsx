"use client";

/**
 * Section heading with eyebrow label, animated heading and optional description.
 */
import { MaskedLines } from "@/components/animations/reveal";
import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  /** Words wrapped in *asterisks* render with the brand-yellow highlight */
  description?: string;
  align?: "left" | "center";
  theme?: "light" | "dark";
  className?: string;
  children?: ReactNode;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  theme = "light",
  className = "",
  children,
}: SectionHeadingProps) {
  const reduced = useReducedMotion();
  const isDark = theme === "dark";
  const alignCls = align === "center" ? "text-center items-center" : "text-left items-start";

  // Parse *highlighted* words
  const parts = title.split(/(\*[^*]+\*)/g).filter(Boolean);
  const lines: ReactNode[] = [];
  parts.forEach((part, i) => {
    if (part.startsWith("*") && part.endsWith("*")) {
      lines.push(
        <span key={i} className="text-brand-yellow">
          {part.slice(1, -1)}
        </span>,
      );
    } else {
      lines.push(<span key={i}>{part}</span>);
    }
  });

  return (
    <div className={`flex flex-col ${alignCls} ${className}`}>
      {eyebrow && (
        <motion.p
          initial={reduced ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className={`mb-4 inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.24em] ${isDark ? "text-brand-yellow" : "text-brand-gold"}`}
        >
          <span className={`h-px w-8 ${isDark ? "bg-brand-yellow" : "bg-brand-gold"}`} />
          {eyebrow}
        </motion.p>
      )}
      <h2
        className={`font-display text-[clamp(2rem,4.5vw,3.5rem)] font-bold leading-[1.05] tracking-tight ${
          isDark ? "text-white" : "text-brand-ink"
        }`}
      >
        <MaskedLines lines={lines} active />
      </h2>
      {description && (
        <motion.p
          initial={reduced ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className={`mt-6 max-w-2xl text-base leading-relaxed sm:text-lg ${
            isDark ? "text-white/70" : "text-brand-ink/65"
          } ${align === "center" ? "mx-auto" : ""}`}
        >
          {description}
        </motion.p>
      )}
      {children}
    </div>
  );
}
