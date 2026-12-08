"use client";

/**
 * Full-width brand-red marquee transition — oversized outlined
 * typography drifting right-to-left in a seamless loop. Leads
 * from the cinematic intro into the existing homepage content.
 */
import { Marquee } from "@/components/ui/marquee";

const WORDS = [
  "DIGITAL",
  "CREATIVE",
  "STRATEGY",
  "GROWTH",
  "ABOUT",
  "RESULTS",
  "MARKETING",
  "VISIBLE",
];

export function MarqueeBand() {
  return (
    <section
      aria-label="About More Visible"
      className="relative overflow-hidden bg-brand-red py-12 md:py-16"
    >
      <Marquee
        items={WORDS}
        speed="slow"
        separator={<span className="text-[0.55em] text-white/60">◆</span>}
        className="mv-outline font-display text-[clamp(3.2rem,9vw,8.5rem)] font-bold uppercase leading-none tracking-tight"
      />
    </section>
  );
}
